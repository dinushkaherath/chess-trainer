#!/usr/bin/env python3
"""Build js/openings-data.js from the lichess-org/chess-openings CC0 TSVs.

Data only: downloads {a,b,c,d,e}.tsv (eco, name, pgn) from
https://raw.githubusercontent.com/lichess-org/chess-openings/master/
(or reads them from a local directory given as argv[1]), then selects a
curated subset of well-known lines, 4-14 ply, deduped by move sequence.

Selection is deterministic: per-family quotas favouring the main openings,
scored toward well-known variation names, clean/short names, and 8-12 ply
depth, with caps per variation stem and no prefix-nested duplicates in the
first pass. `ideas` text is original, template-generated from the family
map below plus a variation-keyword clause. No third-party prose is copied.

Usage: python3 data/build-openings.py [local-tsv-dir]
"""
import csv
import collections
import io
import json
import pathlib
import re
import sys
import urllib.request

ROOT = pathlib.Path(__file__).resolve().parent.parent
BASE = "https://raw.githubusercontent.com/lichess-org/chess-openings/master"
SAN_RE = re.compile(
    r"^(O-O(?:-O)?|[KQRBN](?:[a-h]|[1-8]|[a-h][1-8])?x?[a-h][1-8]"
    r"|[a-h](?:x[a-h])?[1-8](?:=[QRBN])?)[+#]?$"
)

# Per-family quotas: the well-known main openings get the most lines.
QUOTAS = {
    "Sicilian Defense": 36, "Ruy Lopez": 26, "Italian Game": 21,
    "French Defense": 22, "Caro-Kann Defense": 18,
    "Queen's Gambit Declined": 20, "Queen's Gambit Accepted": 8,
    "English Opening": 19, "King's Indian Defense": 18,
    "Nimzo-Indian Defense": 14, "Queen's Indian Defense": 8,
    "Grünfeld Defense": 10, "Slav Defense": 10, "Semi-Slav Defense": 10,
    "Dutch Defense": 10, "London System": 10, "Scotch Game": 10,
    "Vienna Game": 8, "Petrov's Defense": 8, "Scandinavian Defense": 8,
    "Pirc Defense": 7, "Catalan Opening": 8, "Benoni Defense": 8,
    "Benko Gambit": 5, "Alekhine Defense": 8, "Modern Defense": 7,
    "Owen Defense": 5, "Bird Opening": 7, "Réti Opening": 8,
    "King's Gambit Accepted": 8, "King's Gambit Declined": 5,
    "Four Knights Game": 7, "Bishop's Opening": 5, "Philidor Defense": 6,
    "Tarrasch Defense": 5, "Trompowsky Attack": 4, "Colle System": 3,
    "Torre Attack": 3, "Queen's Pawn Game": 5, "Indian Defense": 4,
    "Zukertort Opening": 4, "King's Indian Attack": 4,
    "Bogo-Indian Defense": 4, "Old Indian Defense": 3, "Center Game": 3,
    "Ponziani Opening": 3,
}

# Original one/two-sentence ideas per family: centre, development, structure.
IDEAS = {
    "Sicilian Defense": "Black fights for the centre asymmetrically with ...c5. White often opens it with d4, trading a centre pawn for development and kingside chances, while Black aims for the ...d5 break and queenside counterplay.",
    "Ruy Lopez": "Bb5 pressures e5 indirectly and prepares c3/d4 to build a centre. Black seeks the ...d5 break or queenside expansion with ...b5 and active piece play.",
    "Italian Game": "Bc4 targets f7. White builds quietly with c3/d3 or breaks sharply with d4, castles, and manoeuvres knights toward the kingside.",
    "French Defense": "Black's e6/d5 chain challenges the centre; White gains space with e5 or exchanges. Black breaks with ...c5 and ...f6, and freeing the light-squared bishop is the key problem.",
    "Caro-Kann Defense": "Solid ...c6 and ...d5, with Black developing the light-squared bishop outside the chain before ...e6. White plays for space and attack, or an isolated-queen-pawn structure with the Panov.",
    "Queen's Gambit Declined": "Black holds d5 with ...e6 and develops behind the pawn chain, freeing the game with ...c5 or ...e5. White uses space, pressure on d5, and a possible minority attack.",
    "Queen's Gambit Accepted": "Black takes the c4 pawn only temporarily. White regains it while building a centre with e3/e4 and fast development; Black counters with ...c5 instead of clinging to the pawn.",
    "English Opening": "Flank control of d5 with flexible transpositions, fianchetto development, and queenside expansion. Black answers symmetrically or with reversed-Sicilian structures.",
    "King's Indian Defense": "Black concedes the centre, fianchettoes on g7, then strikes with ...e5 or ...c5 and a kingside pawn storm. White uses central space and queenside expansion with c5.",
    "Nimzo-Indian Defense": "...Bb4 pins the c3-knight, doubling White's c-pawns or provoking e3/Qc2. Black fights for e4 and breaks with ...c5 or ...d5.",
    "Queen's Indian Defense": "...b6 and ...Bb7 control e4 along the long diagonal. Black stays flexible for ...d5 or ...c5 breaks while White tries to push e4.",
    "Grünfeld Defense": "Black invites a big White centre, then attacks it with ...c5, the g7-bishop, and ...Nc6/Qa5 pressure on d4.",
    "Slav Defense": "...c6 supports d5 while keeping the c8-bishop's diagonal open for ...Bf5 or ...Bg4. White pressures c4/d5; exchanges tend toward symmetry.",
    "Semi-Slav Defense": "The c6/d5/e6 triangle is solid but delays the c8-bishop. Play revolves around Meran and anti-Meran pawn breaks in the centre.",
    "Dutch Defense": "...f5 grabs e4 and offers kingside attacking chances, at the cost of e6 and dark-square weaknesses. Leningrad fianchetto and Stonewall setups are the main structures.",
    "London System": "A system setup: Bf4, e3, Nf3, c3 forming a solid pyramid, then Bd3/Qc2/Ne5 aiming at h7. Black breaks with ...c5 and ...Qb6 pressure on b2 and d4.",
    "Scotch Game": "Early d4 opens the centre at once. White gets piece activity while Black develops with ...Bc5 or ...Nf6 and pressures e4.",
    "Vienna Game": "Nc3 supports the f4 break or a quiet g3/Bc4 buildup. In gambit lines Black counters in the centre with ...d5.",
    "Petrov's Defense": "Symmetrical counterattack on e4 leading to solid, often endgame-leaning structures. Both sides must avoid the e5/f7 tactical traps.",
    "Scandinavian Defense": "Early ...d5 forces an exchange and a queen sortie to a5 or d6. Black develops freely while White gains tempo and a centre.",
    "Pirc Defense": "Hypermodern ...d6, ...Nf6, ...g6 and ...Bg7 concede the centre, then break with ...e5 or ...c5. White can storm with the Austrian f4.",
    "Catalan Opening": "g3 and Bg2 pressure d5 and b7 along the long diagonal. White usually recovers the c4 pawn with positional pressure; Black holds it or breaks with ...c5/...b5.",
    "Benoni Defense": "After ...c5 and ...d6, White's d5 pawn is a space wedge. Black plays for the queenside majority and ...b5 break; White attacks with e4-f4 on the kingside.",
    "Benko Gambit": "Black sacrifices a pawn with ...b5 and ...a6 to open the a- and b-files for lasting rook and queen pressure on the queenside.",
    "Alekhine Defense": "Black provokes e5, then attacks the overextended centre with ...d6 and ...c5 while the knight tours to safety.",
    "Modern Defense": "...g6 and ...Bg7 with delayed ...Nf6 keep options open. Black counters the centre with ...c5 or ...e5 and often transposes to Pirc structures.",
    "Owen Defense": "...b6 and ...Bb7 pressure e4 along the long diagonal. White answers with a broad d4/c4 centre and space.",
    "Bird Opening": "f4 controls e5, a reversed Dutch. White aims for a kingside attack or Leningrad-style fianchetto, watching the e3/g1 diagonal weakness.",
    "Réti Opening": "Nf3, c4 and g3 pressure d5 from the flank with fianchettoed bishops, transposing toward English or Catalan structures.",
    "King's Gambit Accepted": "White sacrifices the f-pawn to open the f-file and the diagonal toward f7 for rapid development and attack. Black holds the pawn with ...g5 or returns it for development.",
    "King's Gambit Declined": "Black declines with ...Bc5 or ...d6 and pressures e4, while White builds an f4 centre.",
    "Four Knights Game": "Symmetrical, natural development in Spanish or Italian flavours; the timing of the d4 break decides the character.",
    "Bishop's Opening": "Bc4 pressures f7 and prepares c3/d4, often transposing to Italian or Vienna structures. Watch early queen-sortie traps.",
    "Philidor Defense": "...d6 supports e5 solidly but cramps Black, who looks for ...exd4 or ...f5 breaks to free the pieces.",
    "Tarrasch Defense": "...c5 counters the Queen's Gambit at once, accepting an isolated d-pawn in return for active piece play against White's blockade.",
    "Trompowsky Attack": "Bg5 attacks the f6-knight before Black settles; Bxf6 doubles pawns, while ...Ne4 chases the bishop with tempo.",
    "Colle System": "A d4/Nf3/e3/Bd3 system aiming for the e4 break and a kingside attack once development is complete.",
    "Torre Attack": "Bg5 pins the f6-knight, with e3, c3 and Nbd2 supporting a Ne5 outpost and kingside buildup.",
    "Queen's Pawn Game": "d4 systems against ...d5: develop both bishops, then break with c4 or e4 depending on Black's setup.",
    "Indian Defense": "Flexible ...Nf6 delays committing the centre pawns, transposing toward King's Indian, Nimzo-Indian, or London structures.",
    "Zukertort Opening": "Nf3 keeps every option open: c4, d4, or g3 setups chosen after seeing Black's reply.",
    "King's Indian Attack": "A Nf3/g3/Bg2/e4 system used against French and Sicilian structures, aiming for e5 and a kingside attack.",
    "Bogo-Indian Defense": "...Bb4+ forces White to block with Bd2, Nbd2, or c3, after which Black builds with ...d5 or ...b6 structures.",
    "Old Indian Defense": "...d6, ...e5 and ...Nbd7 form a solid King's-Indian-like structure without the fianchetto, breaking with ...c6 or ...exd4.",
    "Center Game": "Early d4 and Qxd4 bring the queen out; White trades queen tempo loss for a development lead and open lines.",
    "Ponziani Opening": "c3 prepares d4 while keeping a pawn centre; Black counters with ...d5 or ...Nf6 pressure on e4.",
}
GENERIC_IDEA = ("Develop pieces toward the centre, castle, and connect the rooks; "
                "then play for the pawn break that challenges the opponent's centre.")
# One extra clause when the variation name signals a clear theme.
CLAUSES = [
    ("Poisoned Pawn", "Grabbing the poisoned pawn wins material at the cost of development and king safety."),
    ("Stonewall", "The stonewall pawns grip e4/d5 but leave dark-square holes behind them."),
    ("Leningrad", "The Leningrad fianchetto supports the ...e5 break and kingside play."),
    ("Advance", "The advanced pawn gains space and cramps the opponent, who should challenge the chain at its base."),
    ("Exchange", "The early exchange clarifies the pawn structure; play for the resulting majority and outposts."),
    ("Fianchetto", "The fianchettoed bishop pressures the long diagonal and supports central breaks."),
    ("Gambit", "A pawn is offered for development and open lines; the accepting side must return it or defend accurately."),
    ("Closed", "The closed centre favours manoeuvring and wing pawn breaks over direct tactics."),
    ("Open", "The open centre rewards faster development and piece activity."),
]

WELL_KNOWN = [
    "Najdorf", "Dragon", "Sveshnikov", "Kalashnikov", "Alapin", "Smith-Morra",
    "Grand Prix", "Accelerated Dragon", "Scheveningen", "Rossolimo", "Moscow",
    "Morphy", "Berlin", "Marshall", "Chigorin", "Zaitsev", "Breyer", "Arkhangelsk",
    "Giuoco Pianissimo", "Giuoco Piano", "Evans Gambit", "Two Knights",
    "Winawer", "McCutcheon", "Burn", "Panov", "Fantasy",
    "Orthodox", "Cambridge Springs", "Lasker", "Tartakower", "Ragozin", "Vienna Variation",
    "Symmetrical", "Reversed Sicilian", "Agincourt", "Anglo-Indian", "Anglo-Slav", "Mikenas",
    "Sämisch", "Averbakh", "Makagonov", "Petrosian", "Four Pawns",
    "Leningrad", "Stonewall", "Staunton", "Chebanenko", "Schlechter", "Meran", "Anti-Meran",
    "Botvinnik", "Noteboom", "Poisoned Pawn", "Mieses", "Göring", "Malaniuk",
    "Falkbeer", "Paulsen", "Stanley", "Classical Attack", "Stafford",
    "Portuguese", "Austrian", "150 Attack", "Modern Benoni", "Taimanov",
    "From's Gambit", "Kieseritzky", "Muzio", "Allgaier", "Cunningham",
    "Spanish Variation", "Italian Variation", "Scotch Variation", "Belgrade",
    "Urusov", "Antoshin", "Hanham", "Raptor", "Kan Variation", "Sozin", "Rauzer",
    "Boleslavsky", "Pelikan", "Russian Variation", "Yugoslav", "Schliemann", "Cozio", "Hungarian Defense",
    "Paris Defense", "Chatard", "Main Line", "Classical",
    "Exchange", "Advance", "Fianchetto", "Closed", "Open", "Rubinstein",
    "Steinitz", "Tarrasch", "Modern", "Normal", "Quiet",
]
OBSCURE = [
    "Pterodactyl", "Rhamphorhynchus", "Siroccopteryx", "Frankenstein", "Monster",
    "Hyperaccelerated", "Transfer", "Formation", "Morris Countergambit", "Boor",
    "Jerome", "Rousseau", "Dubois", "Lucchini", "Rosentreter", "Hergert",
    "Valencian", "Zagoryansky", "Sokolsky", "Rabinovich", "Delayed",
]


def family_of(name):
    if "London System" in name:
        return "London System"
    fam = name.split(":")[0].strip()
    fam = re.sub(r", with .*$", "", fam)
    return {
        "Vienna Gambit": "Vienna Game",
        "Vienna Gambit, with Max Lange Defense": "Vienna Game",
        "Benko Gambit Accepted": "Benko Gambit",
        "Benko Gambit Declined": "Benko Gambit",
        "Neo-Grünfeld Defense": "Grünfeld Defense",
    }.get(fam, fam)


def parse_moves(pgn):
    return [t for t in re.split(r"\s+", pgn.strip())
            if t and not re.fullmatch(r"\d+\.+", t)]


def score(c):
    name, ply = c["name"], len(c["moves"])
    stem = name.split(",")[0]
    s = -abs(ply - 11) * 1.4
    if ply < 6:
        s -= 6
    if name == c["family"]:
        s += 8
    if ":" not in name:
        s += 4
    s -= max(0, len(name) - 38) * 0.22
    s -= name.count(",") * 5
    hits = [b for b in WELL_KNOWN if b.lower() in stem.lower()]
    s += 12 if hits else 0
    s += 4 if len(hits) > 1 else 0
    s += 2 if any(b.lower() in name.lower() for b in WELL_KNOWN) and not hits else 0
    if ":" in name and not any(b.lower() in name.lower() for b in WELL_KNOWN):
        s -= 6  # unknown sideline name: fill only after recognised variations
    for o in OBSCURE:
        if o.lower() in name.lower():
            s -= 8
    if "Gambit" in name and not any(
            k in name for k in ("Evans", "Smith-Morra", "Staunton", "Benko",
                                "From's", "Falkbeer", "Göring", "Scotch Gambit",
                                "King's Gambit", "Vienna Gambit", "Marshall Gambit")):
        s -= 4
    return s


def ideas_for(c):
    text = IDEAS.get(c["family"], GENERIC_IDEA)
    for key, clause in CLAUSES:
        if key.lower() in c["name"].lower() and clause.split()[1].lower() not in text.lower():
            return text + " " + clause
    return text


def load_rows(local_dir):
    rows = []
    for letter in "abcde":
        if local_dir:
            text = (pathlib.Path(local_dir) / f"{letter}.tsv").read_text(encoding="utf-8")
        else:
            with urllib.request.urlopen(f"{BASE}/{letter}.tsv", timeout=30) as r:
                text = r.read().decode("utf-8")
        rows.extend(csv.DictReader(io.StringIO(text), delimiter="\t"))
    return rows


def main():
    rows = load_rows(sys.argv[1] if len(sys.argv) > 1 else None)
    by_pgn, invalid = {}, []
    for r in rows:
        moves = parse_moves(r["pgn"])
        if not 4 <= len(moves) <= 14:
            continue
        if not all(SAN_RE.match(m) for m in moves):
            invalid.append(r)
            continue
        cand = {"eco": r["eco"], "name": r["name"], "pgn": r["pgn"],
                "moves": moves, "family": family_of(r["name"])}
        key = " ".join(moves)
        if key not in by_pgn or len(cand["name"]) < len(by_pgn[key]["name"]):
            by_pgn[key] = cand
    assert not invalid, f"SAN sanity check failed: {invalid[:3]}"
    cands = list(by_pgn.values())

    selected = []
    for fam, quota in QUOTAS.items():
        pool = sorted((c for c in cands if c["family"] == fam),
                      key=lambda c: (-score(c), c["eco"], c["name"], c["pgn"]))
        def stem_of(c):
            stem = c["name"].split(",")[0]
            return re.sub(r" (Accepted|Declined|Deferred)$", "", stem)
        chosen, stems, names = [], collections.Counter(), collections.Counter()
        # Passes relax caps gradually. Prefix-nesting is only blocked within
        # the same variation stem: a plain family line must not block the
        # deeper main lines that extend it (e.g. Sicilian -> Najdorf).
        for stem_cap, name_cap, block_nested in ((2, 1, True), (3, 1, True),
                                                 (4, 2, False), (99, 99, False)):
            for c in pool:
                if len(chosen) >= quota:
                    break
                if c in chosen:
                    continue
                stem = stem_of(c)
                if stems[stem] >= stem_cap or names[c["name"]] >= name_cap:
                    continue
                if block_nested and any(
                        stem_of(ch) == stem and
                        c["moves"][:min(len(c["moves"]), len(ch["moves"]))]
                        == ch["moves"][:min(len(c["moves"]), len(ch["moves"]))]
                        for ch in chosen):
                    continue
                chosen.append(c)
                stems[stem] += 1
                names[c["name"]] += 1
        selected.extend(chosen)
        print(f"{fam}: {len(chosen)}/{quota} (pool {len(pool)})")

    # Stable presentation order: ECO, then depth, then name.
    selected.sort(key=lambda c: (c["eco"], len(c["moves"]), c["name"]))
    out = [{**c, "ideas": ideas_for(c)} for c in selected]
    # Reorder fields as documented.
    out = [{"eco": c["eco"], "name": c["name"], "pgn": c["pgn"],
            "moves": c["moves"], "family": c["family"], "ideas": c["ideas"]}
           for c in out]
    assert len({c["pgn"] for c in out}) == len(out)
    assert all(4 <= len(c["moves"]) <= 14 for c in out)

    header = (
        "/* Openings data: curated subset of lichess-org/chess-openings\n"
        " * (https://github.com/lichess-org/chess-openings), dedicated to the\n"
        " * public domain under CC0 1.0. Eco/name/pgn lines are from that\n"
        " * dataset; family grouping and `ideas` text are original to this\n"
        " * project (template-generated, see data/build-openings.py and\n"
        " * data/README-openings.md). Fields: {eco, name, pgn, moves (SAN),\n"
        " * family, ideas}. Lines are 4-14 ply, deduped by move sequence. */\n"
    )
    body = json.dumps(out, ensure_ascii=False, indent=1)
    js = (header
          + f"var OPENINGS_DATA = {body};\n"
          + "if (typeof module !== 'undefined' && module.exports) {\n"
          + "  module.exports = OPENINGS_DATA;\n"
          + "  module.exports.OPENINGS_DATA = OPENINGS_DATA;\n"
          + "}\n")
    dest = ROOT / "js" / "openings-data.js"
    dest.write_text(js, encoding="utf-8")
    print(f"TOTAL {len(out)} lines, {len(QUOTAS)} families -> {dest} "
          f"({dest.stat().st_size} bytes)")


if __name__ == "__main__":
    main()
