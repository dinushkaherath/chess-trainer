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
- **Openings trainer** — 433 named lines / 46 families (Sicilian, Ruy Lopez,
  Italian, London, Caro-Kann, French, QGD, KID, English, …) with ECO codes and
  the ideas behind each. **Learn** step-by-step, **Quiz** as White or Black
  (play the book moves from memory), save a **repertoire**, and get
  **spaced-repetition drills** when a line is due.
- **Game review** — accuracy %, classification counts, key moments; tap a
  mistake to **retry the position** and find the better move.
- **Mistake notebook + drills** — your mistakes/blunders are saved and
  resurface as retry drills (SM-2-style scheduling).
- **Puzzles** — daily + random tactics (mate, fork, pin, skewer, back rank,
  smothered mate…), hints, puzzle rating.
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
| `js/training.js` | Daily plan, weakness tracking, coach, endgames, explanations |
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
- Puzzles: original hand-constructed positions, verified legal/mating.
  The [Lichess puzzle database](https://database.lichess.org/#puzzles) is CC0
  and can be imported at scale into the same `{fen, solution, theme, rating,
  hint}` shape.

## Roadmap ideas

- Import a Lichess puzzle subset (CC0) for thousands of puzzles
- Optional Stockfish WASM worker (separately licensed) for deeper analysis
- Clock modes + time-trouble weakness, opening explorer stats, username import (lichess/chess.com), blunder-guard mode
- Drag-and-drop pieces (click-to-move works everywhere today)
