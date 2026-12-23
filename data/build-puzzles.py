#!/usr/bin/env python3
"""Build js/puzzles-lichess.js from the Lichess puzzle database (CC0).

Source: https://database.lichess.org/lichess_db_puzzle.csv.zst
(~311 MB compressed / several million rows at last check; the raw database
is streamed and never written into this repository).

Usage:
    python3 data/build-puzzles.py                  # stream-download + build
    python3 data/build-puzzles.py /path/db.csv.zst # or a local .csv.zst/.csv
    python3 data/build-puzzles.py --target 8000 --no-validate

Requires the `zstd` command-line tool (or the `zstandard` Python module)
to decompress the stream, and Node.js for the legality validation pass
(--no-validate skips it).

Lichess semantics (important): the CSV `FEN` is the position BEFORE the
opponent's setup move, and `Moves[0]` is that opponent move. The player
to move in the puzzle is therefore the opposite colour of the FEN side
to move, and the player's solution is `Moves[1:]`, alternating
player / opponent reply / player ...

Output representation (chosen so it drops into the existing puzzle shape
`{fen, solution, theme, rating}` used by js/puzzles-data.js):

    { id,              Lichess PuzzleId, e.g. "00008"
      fen,             position AFTER the opponent setup move;
                       side to move = the player
      fenBeforeSetup,  original Lichess FEN, before the setup move
      setup,           opponent setup move (UCI), already applied in `fen`
      solution,        UCI array, player move first, then opponent replies
      theme,           primary theme, human-readable, e.g. "Back-rank mate"
      themes,          all Lichess theme tags, original order
      rating,          Lichess puzzle rating
      hint }           original one-line hint for the primary theme

An integrator that does not care about animating the setup move can use
`fen` + `solution` exactly like PUZZLES_DATA. One that wants the lichess
"opponent just played X" animation starts from `fenBeforeSetup`, plays
`setup`, then hands over at `fen`.

Selection (deterministic given the same database snapshot):
  * Rating 400-2800 in twelve 200-point bands with fixed band quotas
    (core 800-2200 heaviest, tails guaranteed a share; unfillable tail
    quota is redistributed to bands that still have candidates).
  * Quality floor: Popularity / NbPlays / RatingDeviation thresholds,
    relaxed in the scarce tail bands; within a bucket the highest
    quality-score puzzles win (popularity, log plays, rating deviation,
    daily-puzzle bonus, solution-length preference).
  * Solution length: 1-6 player moves (Moves length 2-12 ply).
  * Theme balance: candidates are retained per (rating band x primary
    theme) bucket, then a greedy pass per band adds a diminishing
    coverage bonus for under-represented themes (fork, pin, skewer,
    mate, backRankMate, discoveredAttack, deflection, attraction,
    sacrifice, quietMove, endgame, opening, middlegame, ...) and a
    matching penalty once a theme passes its target share.
  * Deduped by pre-setup FEN.

Validation: after writing, every selected puzzle is replayed through
this repo's own js/chess.js under Node: `setup` must be legal from
`fenBeforeSetup`, the resulting FEN must equal `fen`, every `solution`
move must be legal in turn, and `mate`-tagged puzzles must end in
checkmate. The build fails if any puzzle does not validate.
"""
import argparse
import collections
import csv
import heapq
import io
import json
import math
import pathlib
import shutil
import subprocess
import sys
import urllib.request

ROOT = pathlib.Path(__file__).resolve().parent.parent
OUT = ROOT / "js" / "puzzles-lichess.js"
URL = "https://database.lichess.org/lichess_db_puzzle.csv.zst"

# --- Rating bands: (low, quota weight). Bands are 200 wide, last to 2800.
BANDS = [
    (400, 0.35), (600, 0.70), (800, 1.00), (1000, 1.15),
    (1200, 1.25), (1400, 1.25), (1600, 1.20), (1800, 1.10),
    (2000, 1.00), (2200, 0.85), (2400, 0.60), (2600, 0.40),
]

# Primary-theme priority: specific mate patterns, then tactical motifs
# (rarer/more instructive first), then generic mate, endgame types, phase,
# outcome. The first theme in this list present on a puzzle is its primary.
PRIMARY_PRIORITY = [
    "smotheredMate", "backRankMate", "anastasiaMate", "arabianMate",
    "bodenMate", "doubleBishopMate", "dovetailMate", "hookMate",
    "killBoxMate", "operaMate", "pillsburysMate", "epauletteMate",
    "morphysMate", "cornerMate", "blindSwineMate", "triangleMate",
    "swallowstailMate", "vukovicMate", "balestraMate",
    "discoveredAttack", "discoveredCheck", "doubleCheck", "deflection",
    "attraction", "clearance", "interference", "collinearMove",
    "intermezzo", "xRayAttack",
    "capturingDefender", "fork", "pin", "skewer", "quietMove",
    "zugzwang", "sacrifice", "defensiveMove", "trappedPiece",
    "hangingPiece", "advancedPawn", "promotion", "underPromotion",
    "enPassant", "castling", "attackingF2F7", "exposedKing",
    "kingsideAttack", "queensideAttack",
    "mate",
    "rookEndgame", "queenEndgame", "queenRookEndgame", "bishopEndgame",
    "knightEndgame", "pawnEndgame",
    "endgame", "opening", "middlegame",
    "crushing", "advantage", "equality",
]
PRIORITY_INDEX = {t: i for i, t in enumerate(PRIMARY_PRIORITY)}

HUMAN_THEME = {
    "advancedPawn": "Advanced pawn", "advantage": "Advantage",
    "anastasiaMate": "Anastasia's mate", "arabianMate": "Arabian mate",
    "attackingF2F7": "Attacking f2/f7", "attraction": "Attraction",
    "backRankMate": "Back-rank mate", "bishopEndgame": "Bishop endgame",
    "bodenMate": "Boden's mate", "castling": "Castling",
    "capturingDefender": "Capturing the defender",
    "clearance": "Clearance", "crushing": "Crushing",
    "defensiveMove": "Defensive move", "deflection": "Deflection",
    "discoveredAttack": "Discovered attack",
    "doubleBishopMate": "Double bishop mate", "doubleCheck": "Double check",
    "dovetailMate": "Dovetail mate", "enPassant": "En passant",
    "endgame": "Endgame", "equality": "Equality",
    "exposedKing": "Exposed king", "fork": "Fork",
    "hangingPiece": "Hanging piece", "hookMate": "Hook mate",
    "interference": "Interference", "intermezzo": "Intermezzo",
    "killBoxMate": "Kill box mate", "kingsideAttack": "Kingside attack",
    "knightEndgame": "Knight endgame", "long": "Long",
    "mate": "Mate", "mateIn1": "Mate in 1", "mateIn2": "Mate in 2",
    "mateIn3": "Mate in 3", "mateIn4": "Mate in 4", "mateIn5": "Mate in 5",
    "middlegame": "Middlegame", "oneMove": "One move", "opening": "Opening",
    "pawnEndgame": "Pawn endgame", "pin": "Pin", "promotion": "Promotion",
    "queenEndgame": "Queen endgame",
    "queenRookEndgame": "Queen and rook endgame",
    "queensideAttack": "Queenside attack", "quietMove": "Quiet move",
    "rookEndgame": "Rook endgame", "sacrifice": "Sacrifice",
    "short": "Short", "skewer": "Skewer", "smotheredMate": "Smothered mate",
    "trappedPiece": "Trapped piece", "underPromotion": "Underpromotion",
    "veryLong": "Very long", "xRayAttack": "X-ray attack",
    "zugzwang": "Zugzwang",
    "operaMate": "Opera mate", "pillsburysMate": "Pillsbury's mate",
    "epauletteMate": "Epaulette mate", "morphysMate": "Morphy's mate",
    "cornerMate": "Corner mate", "blindSwineMate": "Blind swine mate",
    "triangleMate": "Triangle mate",
    "swallowstailMate": "Swallow's tail mate",
    "vukovicMate": "Vukovic mate", "balestraMate": "Balestra mate",
    "discoveredCheck": "Discovered check",
    "collinearMove": "Collinear move",
    "master": "Master game", "masterVsMaster": "Master vs master",
    "superGM": "Super GM game",
    # Not a Lichess tag (attraction is the equivalent motif); mapped in
    # case it ever appears upstream.
    "decoy": "Decoy",
}

# Original one-line hint per primary theme, so entries carry the same
# `hint` field as the hand-constructed puzzles in js/puzzles-data.js.
HINTS = {
    "fork": "One move attacks two targets at once.",
    "pin": "A piece cannot move without exposing something behind it.",
    "skewer": "Check the king with a valuable piece directly behind it.",
    "backRankMate": "The king's own pieces close every escape square.",
    "smotheredMate": "A knight check cannot be blocked; look at the corner.",
    "discoveredAttack": "Move one piece to uncover an attack from another.",
    "doubleCheck": "Two pieces give check at once; the king must move.",
    "deflection": "Force a defender away from the square it guards.",
    "attraction": "Lure the king or a piece onto a fatal square.",
    "clearance": "Vacate a square or line with tempo for another piece.",
    "interference": "Block the line between a defender and its target.",
    "intermezzo": "Insert a forcing move before the obvious recapture.",
    "xRayAttack": "Attack through a piece to what stands behind it.",
    "capturingDefender": "Remove the piece that defends the target.",
    "quietMove": "The winning move is not a check or a capture.",
    "zugzwang": "Every legal reply makes the position worse.",
    "sacrifice": "Give up material to force a decisive follow-up.",
    "defensiveMove": "Find the only move that holds the position.",
    "trappedPiece": "A piece has wandered in with no way back out.",
    "hangingPiece": "Something is undefended; take it with tempo.",
    "advancedPawn": "The far-advanced pawn is the main character.",
    "promotion": "Push the pawn through to promotion.",
    "underPromotion": "Promoting to a queen is not the best choice here.",
    "enPassant": "An en passant capture changes the picture.",
    "castling": "Castling is part of the tactic.",
    "attackingF2F7": "The pawn beside the king is the weak point.",
    "exposedKing": "The king is exposed; keep checking with purpose.",
    "kingsideAttack": "Build the attack against the kingside.",
    "queensideAttack": "Build the attack against the queenside.",
    "mate": "Force checkmate.",
    "mateIn1": "Mate in one. Find the finishing move.",
    "mateIn2": "Mate in two. Start with a forcing move.",
    "mateIn3": "Mate in three. Calculate the forcing line.",
    "mateIn4": "Mate in four. Calculate the forcing line.",
    "mateIn5": "Mate in five. Calculate the forcing line.",
    "discoveredCheck": "Move one piece to uncover check from another.",
    "collinearMove": "Move along the line to deflect or decoy a defender.",
    "operaMate": "Rook and bishop mate the king on the back rank.",
    "pillsburysMate": "Rook mates with the bishop covering flights.",
    "epauletteMate": "The king's own rooks block its escape squares.",
    "morphysMate": "Bishop mates with the rook covering the rank.",
    "cornerMate": "Knight and bishop mate the cornered king.",
    "blindSwineMate": "Two rooks mate on the seventh rank.",
    "triangleMate": "Queen and rook form the mating triangle.",
    "swallowstailMate": "The queen mates beside the king, covering flights.",
    "vukovicMate": "Rook mates with a knight covering flights.",
    "balestraMate": "Queen and bishop mate on crossing diagonals.",
    "anastasiaMate": "Knight and rook combine against the cornered king.",
    "arabianMate": "Knight and rook combine against the cornered king.",
    "bodenMate": "Two bishops criss-cross the king's escape squares.",
    "doubleBishopMate": "Two bishops criss-cross the king's escape squares.",
    "dovetailMate": "The queen mates beside the king, covering flights.",
    "hookMate": "Rook, knight and pawn form the mating net.",
    "killBoxMate": "Rook and queen shrink the king's box to nothing.",
    "rookEndgame": "Rook endgame technique decides this.",
    "queenEndgame": "Queen endgame technique decides this.",
    "queenRookEndgame": "Heavy-piece endgame technique decides this.",
    "bishopEndgame": "Bishop endgame technique decides this.",
    "knightEndgame": "Knight endgame technique decides this.",
    "pawnEndgame": "Pawn endgame technique decides this.",
    "endgame": "Endgame technique decides this.",
    "opening": "Punish the opening mistake before it is repaired.",
    "middlegame": "Look for the forcing tactical sequence.",
    "crushing": "A crushing continuation is available.",
    "advantage": "A forcing sequence wins a clear advantage.",
    "equality": "Find the sequence that holds equality.",
}

# Coverage targets: desired occurrences of each theme in the final set's
# `themes` arrays (at the default target of 8000; scaled with --target).
# The greedy bonus is proportional to the remaining deficit fraction and
# turns into a penalty past the target, which caps dominant themes.
THEME_TARGETS = {
    "fork": 550, "pin": 450, "skewer": 320, "mate": 1300,
    "backRankMate": 280, "discoveredAttack": 330, "deflection": 280,
    "attraction": 220, "sacrifice": 650, "quietMove": 170,
    "endgame": 1700, "opening": 600, "middlegame": 3200,
    "hangingPiece": 650, "advancedPawn": 320, "promotion": 220,
    "kingsideAttack": 450, "queensideAttack": 220, "trappedPiece": 170,
    "capturingDefender": 220, "clearance": 120, "interference": 90,
    "intermezzo": 90, "xRayAttack": 90, "zugzwang": 70,
    "defensiveMove": 170, "exposedKing": 220, "doubleCheck": 120,
    "rookEndgame": 550, "pawnEndgame": 220, "queenEndgame": 120,
    "bishopEndgame": 90, "knightEndgame": 90, "smotheredMate": 60,
    "mateIn1": 400, "discoveredCheck": 220,
    "attackingF2F7": 120, "castling": 60, "enPassant": 40,
    "underPromotion": 40, "advantage": 900, "crushing": 900,
}
# Desired primary-theme counts (same scaling). Default for unlisted: 120.
PRIMARY_TARGETS = {
    "fork": 480, "pin": 380, "skewer": 280, "mate": 750,
    "backRankMate": 240, "discoveredAttack": 300, "deflection": 240,
    "attraction": 200, "sacrifice": 520, "quietMove": 150,
    "hangingPiece": 480, "advancedPawn": 270, "promotion": 200,
    "kingsideAttack": 380, "queensideAttack": 200, "trappedPiece": 150,
    "capturingDefender": 200, "exposedKing": 200, "defensiveMove": 150,
    "endgame": 380, "opening": 170, "middlegame": 220,
    "rookEndgame": 320, "advantage": 220, "crushing": 220,
    "mateIn1": 110,
}

KEEP_PER_BUCKET = 70    # retained per (band, primary theme, length class)
GREEDY_POOL = 1600      # per-band candidates considered by the greedy pass


def band_of(rating):
    for i, (low, _w) in enumerate(BANDS):
        if low <= rating < low + 200 or (i == len(BANDS) - 1 and rating == 2800):
            return i
    return None


def primary_theme(themes):
    best, best_i = None, len(PRIMARY_PRIORITY) + 1
    for t in themes:
        i = PRIORITY_INDEX.get(t)
        if i is not None and i < best_i:
            best, best_i = t, i
    if best is None:  # only length/outcome tags we do not prioritise
        best = themes[0] if themes else "middlegame"
    # A bare "mate" primary reads better with its distance.
    if best == "mate":
        for t in themes:
            if t.startswith("mateIn"):
                return t
    return best


def quality_score(row, rating, player_moves):
    """Higher is better. Roughly 0-95 for eligible puzzles."""
    pop = row["pop"]
    score = pop * 0.55
    score += min(22.0, math.log10(max(1, row["plays"])) * 4.5)
    score -= max(0, row["rd"] - 70) * 0.45
    if row["daily"]:
        score += 5.0  # was a Lichess daily puzzle: extra curation
    score += {1: 0.0, 2: 2.0, 3: 3.0, 4: 3.0, 5: 1.0, 6: -2.0}[player_moves]
    if rating < 1200 and player_moves == 1:
        score += 3.0  # mate-in-1s are core beginner material
    if rating >= 2000 and player_moves == 1:
        score -= 6.0  # one-move puzzles are trivial at high rating
    if rating < 900 and player_moves >= 5:
        score -= 4.0
    return score


def eligible(row, rating, band):
    if not (400 <= rating <= 2800):
        return False
    # Scarce tails get a relaxed quality floor; the per-bucket top-K
    # still picks the best available there.
    tail = band <= 1 or band >= 10
    min_pop, min_plays, max_rd = (60, 100, 110) if tail else (72, 300, 95)
    return (row["pop"] >= min_pop and row["plays"] >= min_plays
            and row["rd"] <= max_rd)


# --- Minimal FEN move application (setup move only) ---------------------
# The result is cross-checked against js/chess.js for every puzzle in the
# validation pass, so a bug here fails the build rather than shipping.

def apply_uci_to_fen(fen, uci):
    parts = fen.split()
    rows = parts[0].split("/")
    board = []
    for row in rows:
        cells = []
        for ch in row:
            if ch.isdigit():
                cells.extend([None] * int(ch))
            else:
                cells.append(ch)
        board.append(cells)  # board[0] = rank 8
    side, castling, ep = parts[1], parts[2], parts[3]
    halfmove, fullmove = int(parts[4]), int(parts[5])

    def sq(name):
        return 8 - int(name[1]), ord(name[0]) - ord("a")  # (row, file)

    fr, ff = sq(uci[0:2])
    tr, tf = sq(uci[2:4])
    promo = uci[4] if len(uci) > 4 else None
    piece = board[fr][ff]
    captured = board[tr][tf]
    is_pawn = piece in ("P", "p")

    # En passant capture: pawn moves diagonally onto the empty ep square.
    if is_pawn and ff != tf and captured is None and uci[2:4] == ep:
        board[fr][tf] = None
        captured = "p" if piece == "P" else "P"
    board[fr][ff] = None
    if promo:
        piece = promo.upper() if piece.isupper() else promo.lower()
    board[tr][tf] = piece

    # Castling: king moves two files, rook follows.
    if piece in ("K", "k") and abs(tf - ff) == 2:
        rook_from, rook_to = (7, 5) if tf == 6 else (0, 3)
        board[tr][rook_to] = board[tr][rook_from]
        board[tr][rook_from] = None

    # Castling rights.
    rights = "" if castling == "-" else castling
    if piece == "K":
        rights = rights.replace("K", "").replace("Q", "")
    elif piece == "k":
        rights = rights.replace("k", "").replace("q", "")
    for square, right in (("a1", "Q"), ("h1", "K"), ("a8", "q"), ("h8", "k")):
        if uci[0:2] == square or uci[2:4] == square:
            rights = rights.replace(right, "")

    # New en passant square only on a double pawn push.
    new_ep = "-"
    if is_pawn and abs(tr - fr) == 2:
        new_ep = uci[0] + str((int(uci[1]) + int(uci[3])) // 2)

    halfmove = 0 if (is_pawn or captured) else halfmove + 1
    if side == "b":
        fullmove += 1
    out_rows = []
    for cells in board:
        s, empty = "", 0
        for c in cells:
            if c is None:
                empty += 1
            else:
                if empty:
                    s += str(empty)
                    empty = 0
                s += c
        if empty:
            s += str(empty)
        out_rows.append(s)
    return "%s %s %s %s %d %d" % (
        "/".join(out_rows), "b" if side == "w" else "w",
        rights or "-", new_ep, halfmove, fullmove)


# --- Streaming input -----------------------------------------------------

def open_csv_stream(source):
    """Return a text stream of CSV rows from a URL or local path.

    The .zst is decompressed on the fly (zstd CLI, else zstandard module);
    the raw database is never stored in the repo.
    """
    if source is None:
        print("streaming %s ..." % URL, file=sys.stderr)
        raw = urllib.request.urlopen(URL)
        is_zst = True
    else:
        raw = open(source, "rb")
        is_zst = source.endswith(".zst")
    if not is_zst:
        return io.TextIOWrapper(raw, encoding="utf-8", newline="")
    if shutil.which("zstd"):
        proc = subprocess.Popen(
            ["zstd", "-dc"], stdin=subprocess.PIPE, stdout=subprocess.PIPE)
        # Pump the download into zstd from a thread so neither side blocks.
        import threading

        def pump():
            try:
                shutil.copyfileobj(raw, proc.stdin, 1024 * 256)
            except (BrokenPipeError, OSError):
                pass
            finally:
                try:
                    proc.stdin.close()
                except OSError:
                    pass
                raw.close()

        threading.Thread(target=pump, daemon=True).start()
        return io.TextIOWrapper(proc.stdout, encoding="utf-8", newline="")
    try:
        import zstandard
    except ImportError:
        sys.exit("need the `zstd` CLI or `pip install zstandard` "
                 "to decompress the puzzle database")
    reader = zstandard.ZstdDecompressor().stream_reader(raw)
    return io.TextIOWrapper(reader, encoding="utf-8", newline="")


def scan(source):
    """One streaming pass; retain top-K candidates per (band, primary)."""
    buckets = collections.defaultdict(list)  # (band, primary) -> heap
    stats = collections.Counter()
    theme_counts = collections.Counter()
    stream = open_csv_stream(source)
    reader = csv.DictReader(stream)
    for row in reader:
        stats["rows"] += 1
        if stats["rows"] % 1000000 == 0:
            print("  ...%d rows scanned" % stats["rows"], file=sys.stderr)
        try:
            rating = int(row["Rating"])
            moves = row["Moves"].split()
            themes = row["Themes"].split()
            parsed = {
                "pop": int(row["Popularity"]),
                "plays": int(row["NbPlays"]),
                "rd": int(row["RatingDeviation"]),
                "daily": bool(row["DailyDate"]),
            }
        except (KeyError, ValueError, AttributeError):
            stats["malformed"] += 1
            continue
        for t in themes:
            theme_counts[t] += 1
        band = band_of(rating)
        if band is None or not (2 <= len(moves) <= 12) or not themes:
            stats["out_of_scope"] += 1
            continue
        if not eligible(parsed, rating, band):
            stats["below_quality_floor"] += 1
            continue
        stats["eligible"] += 1
        player_moves = (len(moves)) // 2  # setup + alternating, player last
        # len(moves) is even in Lichess data (setup, then pairs ending
        # with a player move); guard anyway.
        if len(moves) % 2 != 0:
            stats["odd_move_count"] += 1
            continue
        primary = primary_theme(themes)
        score = quality_score(parsed, rating, player_moves)
        cand = {
            "id": row["PuzzleId"], "fenBeforeSetup": row["FEN"],
            "setup": moves[0], "solution": moves[1:],
            "themes": themes, "primary": primary, "rating": rating,
            "band": band, "score": score, "playerMoves": player_moves,
        }
        heap = buckets[(band, primary, min(player_moves, 4))]
        entry = (score, cand["id"], cand)
        if len(heap) < KEEP_PER_BUCKET:
            heapq.heappush(heap, entry)
        elif score > heap[0][0]:
            heapq.heapreplace(heap, entry)
    stats["retained"] = sum(len(h) for h in buckets.values())
    return buckets, stats, theme_counts


def select(buckets, target):
    """Greedy per-band selection with diminishing theme-coverage bonus."""
    scale = target / 8000.0
    theme_target = {t: n * scale for t, n in THEME_TARGETS.items()}
    primary_target = {t: n * scale for t, n in PRIMARY_TARGETS.items()}
    total_weight = sum(w for _low, w in BANDS)
    quotas = [round(target * w / total_weight) for _low, w in BANDS]
    quotas[quotas.index(max(quotas))] += target - sum(quotas)

    pools = []
    for band in range(len(BANDS)):
        pool = []
        for (b, _primary, _lc), heap in buckets.items():
            if b == band:
                pool.extend(entry[2] for entry in heap)
        pool.sort(key=lambda c: (-c["score"], c["id"]))
        chosen_pool = pool[:GREEDY_POOL]
        in_pool = {c["id"] for c in chosen_pool}
        # Guarantee length diversity in the greedy pool even where one
        # length class dominates the quality ranking.
        for lc in (1, 2, 3, 4, 5, 6):
            extra = [c for c in pool
                     if c["playerMoves"] == lc and c["id"] not in in_pool]
            for c in extra[:300]:
                chosen_pool.append(c)
                in_pool.add(c["id"])
        pools.append(chosen_pool)

    chosen, chosen_ids, seen_fens = [], set(), set()
    theme_count = collections.Counter()
    primary_count = collections.Counter()
    length_count = collections.Counter()
    # Desired solution-length mix (player moves), scaled with target.
    length_target = {1: 400, 2: 2800, 3: 2800, 4: 1400, 5: 450, 6: 150}
    length_target = {k: v * scale for k, v in length_target.items()}

    def bonus(cand):
        b = 0.0
        for t in cand["themes"]:
            tgt = theme_target.get(t)
            if tgt:
                b += 6.0 * (1.0 - theme_count[t] / tgt)
        tgt = primary_target.get(cand["primary"], 120 * scale)
        b += 9.0 * (1.0 - primary_count[cand["primary"]] / tgt)
        lt = length_target[cand["playerMoves"]]
        b += 12.0 * (1.0 - length_count[cand["playerMoves"]] / lt)
        return b

    def take(cand):
        chosen.append(cand)
        chosen_ids.add(cand["id"])
        seen_fens.add(cand["fenBeforeSetup"])
        theme_count.update(cand["themes"])
        primary_count[cand["primary"]] += 1
        length_count[cand["playerMoves"]] += 1

    # Round-robin across bands so coverage bonuses are shared evenly
    # instead of the first band grabbing every rare theme.
    remaining = quotas[:]
    while sum(remaining) > 0:
        progressed = False
        for band in range(len(BANDS)):
            if remaining[band] <= 0:
                continue
            best, best_value = None, None
            for cand in pools[band]:
                if cand["id"] in chosen_ids or \
                        cand["fenBeforeSetup"] in seen_fens:
                    continue
                value = cand["score"] + bonus(cand)
                if best_value is None or value > best_value:
                    best, best_value = cand, value
            if best is not None:
                take(best)
                remaining[band] -= 1
                progressed = True
        if not progressed:
            break  # every band pool exhausted

    # Redistribute any unfilled quota (scarce tails) to bands with
    # candidates left, best value first regardless of band.
    deficit = target - len(chosen)
    if deficit > 0:
        leftovers = [c for pool in pools for c in pool
                     if c["id"] not in chosen_ids
                     and c["fenBeforeSetup"] not in seen_fens]
        while deficit > 0 and leftovers:
            best = max(leftovers, key=lambda c: c["score"] + bonus(c))
            leftovers.remove(best)
            if best["fenBeforeSetup"] in seen_fens:
                continue
            take(best)
            deficit -= 1
    return chosen, quotas


def write_output(chosen, stats):
    chosen.sort(key=lambda c: (c["rating"], c["id"]))
    lines = [
        "/* Lichess puzzles: %d puzzles selected from the Lichess puzzle" % len(chosen),
        " * database (https://database.lichess.org/#puzzles), dedicated to",
        " * the public domain under CC0 1.0. Generated by",
        " * data/build-puzzles.py -- do not edit by hand. See",
        " * data/README-puzzles.md for selection rules and attribution.",
        " *",
        " * Lichess semantics: the source FEN is before the opponent's",
        " * setup move (Moves[0]). Here `fen` is the position AFTER that",
        " * setup move, so the side to move is the player and `solution`",
        " * is player-first, alternating with opponent replies -- the same",
        " * shape as js/puzzles-data.js. `fenBeforeSetup` + `setup` are",
        " * kept so the UI can animate the opponent's setup move.",
        " *",
        " * Fields: {id, fen, fenBeforeSetup, setup, solution: [UCI...],",
        " *          theme (primary, human-readable), themes: [Lichess",
        " *          tags], rating, hint}. Sorted by rating, then id.",
        " * Lazy-loadable: this file is not needed at first paint; load it",
        " * on demand (script tag / dynamic import of the global) when the",
        " * player first opens Puzzles. */",
        "var PUZZLES_LICHESS = [",
    ]
    for c in chosen:
        entry = {
            "id": c["id"],
            "fen": apply_uci_to_fen(c["fenBeforeSetup"], c["setup"]),
            "fenBeforeSetup": c["fenBeforeSetup"],
            "setup": c["setup"],
            "solution": c["solution"],
            "theme": HUMAN_THEME.get(c["primary"], c["primary"]),
            "themes": c["themes"],
            "rating": c["rating"],
            "hint": HINTS.get(c["primary"],
                              "Look for the forcing tactical sequence."),
        }
        lines.append(json.dumps(entry, separators=(",", ":")) + ",")
    lines.append("];")
    lines.append("if (typeof module !== 'undefined' && module.exports) {")
    lines.append("  module.exports = PUZZLES_LICHESS;")
    lines.append("  module.exports.PUZZLES_LICHESS = PUZZLES_LICHESS;")
    lines.append("}")
    OUT.write_text("\n".join(lines) + "\n", encoding="utf-8")
    return OUT.stat().st_size


VALIDATE_JS = r"""
const { Chess } = require(process.argv[1]);
const puzzles = require(process.argv[2]);
let failures = 0, mateChecked = 0;
const fail = (id, msg) => { if (++failures <= 20) console.error(id + ': ' + msg); };
const ids = new Set();
for (const pz of puzzles) {
  if (ids.has(pz.id)) fail(pz.id, 'duplicate id');
  ids.add(pz.id);
  if (!pz.solution.length || pz.solution.length % 2 === 0)
    fail(pz.id, 'solution must be odd length (player moves last)');
  const g = new Chess(pz.fenBeforeSetup);
  if (!g.move(pz.setup)) { fail(pz.id, 'setup illegal: ' + pz.setup); continue; }
  if (g.fen() !== pz.fen)
    fail(pz.id, 'fen mismatch: chess.js ' + g.fen() + ' vs stored ' + pz.fen);
  let ok = true;
  for (const uci of pz.solution) {
    if (!g.move(uci)) { fail(pz.id, 'solution illegal: ' + uci); ok = false; break; }
  }
  if (ok && pz.themes.includes('mate')) {
    mateChecked++;
    if (!g.isCheckmate()) fail(pz.id, 'mate-tagged but final position is not checkmate');
  }
}
console.log(JSON.stringify({ count: puzzles.length, mateChecked, failures }));
process.exit(failures ? 1 : 0);
"""


def validate():
    node = shutil.which("node")
    if not node:
        sys.exit("node not found; rerun with --no-validate to skip "
                 "the js/chess.js legality check")
    proc = subprocess.run(
        [node, "-e", VALIDATE_JS,
         str(ROOT / "js" / "chess.js"), str(OUT)],
        capture_output=True, text=True)
    sys.stdout.write(proc.stdout)
    sys.stderr.write(proc.stderr)
    if proc.returncode != 0:
        sys.exit("VALIDATION FAILED -- output left in place for inspection")
    print("validation: all puzzles legal via js/chess.js")


def report(chosen, quotas, stats, theme_counts, size):
    import gzip
    gz = len(gzip.compress(OUT.read_bytes(), compresslevel=9))
    print("\nscanned rows: %d  eligible: %d  retained: %d  selected: %d"
          % (stats["rows"], stats["eligible"], stats["retained"], len(chosen)))
    print("skipped: out_of_scope=%d below_quality_floor=%d malformed=%d "
          "odd_move_count=%d" % (stats["out_of_scope"],
                                 stats["below_quality_floor"],
                                 stats["malformed"], stats["odd_move_count"]))
    print("file size: %d bytes (%.2f MB), gzip-9: %d bytes (%.2f MB)"
          % (size, size / 1e6, gz, gz / 1e6))
    print("\nrating bands (quota -> selected):")
    band_count = collections.Counter(c["band"] for c in chosen)
    for i, (low, _w) in enumerate(BANDS):
        print("  %4d-%4d  %4d -> %4d" % (low, low + 199 if i < 11 else 2800,
                                         quotas[i], band_count[i]))
    ratings = sorted(c["rating"] for c in chosen)
    print("rating min/median/max: %d / %d / %d"
          % (ratings[0], ratings[len(ratings) // 2], ratings[-1]))
    print("\nprimary themes:")
    for theme, n in collections.Counter(
            c["primary"] for c in chosen).most_common():
        print("  %-22s %4d" % (theme, n))
    print("\ntheme coverage (occurrences in themes arrays):")
    cover = collections.Counter()
    for c in chosen:
        cover.update(c["themes"])
    for theme, n in cover.most_common():
        print("  %-22s %4d" % (theme, n))
    print("\nsolution length (player moves):")
    for n, count in sorted(collections.Counter(
            (len(c["solution"]) + 1) // 2 for c in chosen).items()):
        print("  %d: %d" % (n, count))
    print("\nplayer colour: %s" % dict(collections.Counter(
        "white" if apply_uci_to_fen(c["fenBeforeSetup"], c["setup"])
        .split()[1] == "w" else "black" for c in chosen)))
    print("distinct themes in source DB: %d (%s)"
          % (len(theme_counts), ", ".join(sorted(theme_counts))))


def main():
    ap = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    ap.add_argument("source", nargs="?",
                    help="local lichess_db_puzzle.csv[.zst] (default: stream "
                         "from database.lichess.org)")
    ap.add_argument("--target", type=int, default=8000,
                    help="number of puzzles to select (default 8000)")
    ap.add_argument("--no-validate", action="store_true",
                    help="skip the Node/js/chess.js legality validation")
    args = ap.parse_args()

    buckets, stats, theme_counts = scan(args.source)
    chosen, quotas = select(buckets, args.target)
    if len(chosen) < args.target:
        print("WARNING: only %d candidates available for target %d"
              % (len(chosen), args.target), file=sys.stderr)
    size = write_output(chosen, stats)
    if not args.no_validate:
        validate()
    report(chosen, quotas, stats, theme_counts, size)


if __name__ == "__main__":
    main()
