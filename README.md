# ♞ Chess Trainer

Open-source chess trainer that runs entirely in your browser: learn real
openings, play a local engine at your level, and get every move ranked
**Brilliant !! · Great ! · Best ★ · Excellent · Good · Book 📖 ·
Inaccuracy ?! · Mistake ? · Blunder ??** — then drill your own mistakes
until they stick.


## Features

- **Play vs local AI** — 10 levels, Beginner (~400) to Full strength (~2450),
  as White/Black/random. Skill is depth + candidate-pool + blunder injection,
  so weak levels make human-like mistakes instead of playing perfect chess slowly.
- **Move ranks after every move**, chess.com-style: Brilliant = near-best move
  that sacrifices material and holds; Great = essentially the only move;
  Book = known opening theory; the rest by centipawn/win-probability loss.
  Eval bar, MultiPV engine lines, hint, takeback, flip, promotion picker.
- **Suggestion mode** — Off / Hints only (default) / Top 3 always, in Play
  and analysis: top-3 engine moves with eval (White's side), rank label
  (Best/Book/Excellent/…), principal line, and colour-coded arrows on the
  board. Tap a card to preview its line, ▶ Play to move it. Showing
  suggestions in a game marks it **assisted**: the result still counts in
  W/D/L and the daily plan, but estimated rating does not move.
- **Bot pacing + animation** — bot replies land after a short human beat
  (~450–900ms by level, search time included; Fast ≈150–280ms) and the
  piece slides in ~200ms (castling rook, promotion and captures included).
  Applies to engine games, opening-bot, quiz/learn replies, puzzles and
  endgames; input locks during the slide; reduced-motion turns it off.
- **Opening courses by rating** — curated repertoires per band, each with
  White options plus Black answers to 1.e4 and 1.d4, main/sideline/trap
  lessons with specific plans, pawn breaks and common mistakes:
  Beginner <1000 (London, Italian, Scandinavian, Slav) ·
  Improving 1000–1400 (Scotch, Queen's Gambit, Caro-Kann, QGD) ·
  Intermediate 1400–1800 (Ruy Lopez, anti-system toolkit, Najdorf,
  King's Indian, Catalan) · Advanced 1800+ (English, deep Ruy,
  deep Najdorf, Nimzo/QID, Grünfeld). 54 lessons, quiz gate
  (pass with ≤2 wrong to unlock the next), mastery + review scheduling
  (4h → 1/3/7/14/30/90/180 days, MoveTrainer-style ladder), one-click **adopt as my repertoire**, and the
  daily plan points at your next lesson / review due. Recommendation
  follows your estimated rating and weakest opening family.
- **Openings trainer** — 433 named lines / 46 families (Sicilian, Ruy Lopez,
  Italian, London, Caro-Kann, French, QGD, KID, English, …) with ECO codes and
  the ideas behind each. **Learn** step-by-step, **Quiz** as White or Black
  (play the book moves from memory), save a **repertoire**, and get
  **spaced-repetition drills** when a line is due.
- **Play opening vs bot (stay in book)** — from any course lesson or
  opening: the bot plays book replies, sidelines/traps from the same
  course unit, and occasionally leaves book like a real opponent.
  The moment you deviate, play pauses with the move number, the book
  move and why — retry from the deviation, play the book move, or
  continue anyway. Adherence % scored per session (Progress tab).
  Learn mode also asks you to **guess your next move before
  revealing it** (active recall). Methods + sources:
  [docs/OPENING-LEARNING-RESEARCH.md](docs/OPENING-LEARNING-RESEARCH.md).
- **Repertoire check in game review** — first deviation from your
  adopted course/repertoire (yours or the opponent's), book
  alternative, why, and a one-tap drill of that position. Due drills
  are **interleaved** across openings/families, not blocked.
- **Game review** — accuracy %, classification counts, key moments; tap a
  mistake to **retry the position** and find the better move.
- **Mistake notebook + drills** — your mistakes/blunders are saved and
  resurface as retry drills (SM-2-style scheduling).
- **Puzzles** — **8,024 tactics**: 24 curated + 8,000 from the Lichess
  puzzle database (CC0), rating-adaptive selection near your puzzle rating,
  theme filter (fork, pin, deflection, sacrifice, endgame…), daily puzzle,
  opponent setup-move animation, hints, Elo-style puzzle rating.
- **Today — daily training plan** — goal minutes (10/20/30), plan
  (puzzles → opening drill → mistake retry → endgame → game+review),
  streak, and a **coach** that picks your next drill from your actual
  error patterns. Curriculum topics by rating band.
- **Weakness dashboard** — serious-error rate by phase
  (opening/middlegame/endgame), weakest puzzle theme and opening family,
  blunder rate. Today's plan targets your weakest area automatically.
- **Endgame trainer** — 10 basic endgames vs the engine with lessons:
  K+Q/K+R/two-bishop mates, opposition, pawn square, Lucena, Philidor,
  rook-pawn draw, queen vs pawn, breakthrough.
- **Review explanations** — key moments say *why* (en prise, missed mate,
  early queen, passive king…) and end with a coach next step.
- **Progress** — estimated rating, recommended opponent level (play
  slightly above you), W/D/L, quiz accuracy, lifetime move ranks.
  Export your data as JSON.
- **PGN/FEN** import & export, analysis mode (move either side with live
  engine lines), keyboard ←/→/F.
- **Offline & private** — no account, no tracking, no network at runtime.
  Service worker caches the app after first load; progress lives in
  localStorage only.
- **Board & piece appearance** — pick on the Today tab, with a live
  mini-board preview; saved in localStorage (`ct:appearance`) and applied
  everywhere, including the promotion picker. Coordinates, move dots/rings
  and selection/last-move/hint/check highlights adapt per theme.
  - Board themes: Classic brown (default), Green, Blue, Dark slate,
    Marble and Wood (pure CSS gradients, no images), High contrast.
  - Piece styles: Unicode outline (default), Unicode filled, SVG
    geometric, and Letters (K Q R B N P on colour chips). The SVG set is
    original geometric artwork drawn in `js/app.js` for this app (MIT) —
    no cburnett/lichess piece artwork is bundled, so no extra licence
    applies.

## Run it

No build step, no dependencies.

```bash
# any static server, or just open index.html
python3 -m http.server 8000
# → http://localhost:8000
```

Tests (Node ≥ 18):

```bash
npm test            # rules perft, engine, classification, openings/puzzles legality
npm run test:browser  # headless Chrome smoke (needs Chrome/Chromium)
```

Deploy: push to GitHub and enable **Settings → Pages → Deploy from branch**
(root). That's it — it's a static site.

## Architecture

| File | What |
|---|---|
| `js/chess.js` | Original chess rules core: legal move gen (perft-verified), FEN, SAN, PGN |
| `js/engine.js` | Original clean-room engine: alpha-beta + quiescence + TT + null-move/LMR/PVS, MultiPV, skill levels |
| `js/engine-worker.js` | Web Worker wrapper (main-thread fallback) |
| `js/classify.js` | Move classification + accuracy |
| `js/openings-data.js` | 433 opening lines (see data notes) |
| `js/puzzles-data.js` | 24 curated tactical puzzles |
| `js/puzzles-lichess.js` | 8,000 Lichess puzzles (CC0, lazy-loaded, offline-cached) |
| `data/build-puzzles.py` | Regenerates puzzle subset from Lichess DB |
| `js/training.js` | Daily plan, weakness tracking, coach, endgames, explanations |
| `js/courses.js` | Opening courses by rating band: repertoires, lessons, mastery/review logic |
| `docs/LEARNING-AUDIT.md` | Honest audit vs chess.com/lichess + roadmap |
| `js/app.js` | UI: board, play/openings/puzzles/progress, review, SRS drills |
| `data/build-openings.py` | Regenerates openings data from source |

### Why not Stockfish?

Stockfish is GPL-3.0. Bundling its WASM would make distribution of this repo
subject to GPL obligations for the combined work. Instead the engine here is
an original MIT implementation (~2000–2300 strength at full depth in fast
play, plenty for training and move classification) — so the whole repository
stays cleanly MIT and works offline with zero downloads. If you want
Stockfish-strength analysis later, it can be added as an optional,
separately-licensed engine worker; the UCI-style search API in
`js/engine.js` is the seam.

## Data & licenses

- Code: **MIT** (see `LICENSE`, `NOTICE.md`).
- Openings: derived from
  [lichess-org/chess-openings](https://github.com/lichess-org/chess-openings),
  **CC0** (public domain). Family grouping and "ideas" text are original.
  See `data/README-openings.md`.
- Puzzles: 24 original hand-constructed positions plus 8,000 selected from
  the [Lichess puzzle database](https://database.lichess.org/#puzzles),
  **CC0** (public domain). Selection rules in `data/README-puzzles.md`;
  every solution verified legal in tests.

## Roadmap ideas

- Optional Stockfish WASM worker (separately licensed) for deeper analysis
- Clock modes + time-trouble weakness, opening explorer stats, username import (lichess/chess.com), blunder-guard mode
- Drag-and-drop pieces (click-to-move works everywhere today)
