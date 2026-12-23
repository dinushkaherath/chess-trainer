# Puzzles data (Lichess import)

`js/puzzles-lichess.js` contains **8,000 puzzles** selected from the
Lichess puzzle database, exposed as the browser global `PUZZLES_LICHESS`
(and as a Node export, like `js/puzzles-data.js`). It is a separate,
lazy-loadable file: nothing at first paint needs it, so load it on demand
when the player first opens Puzzles, e.g.

```js
let puzzlesPromise = null;
function loadLichessPuzzles() {
  if (window.PUZZLES_LICHESS) return Promise.resolve(window.PUZZLES_LICHESS);
  puzzlesPromise ??= new Promise((resolve, reject) => {
    const s = document.createElement('script');
    s.src = 'js/puzzles-lichess.js';
    s.onload = () => resolve(window.PUZZLES_LICHESS);
    s.onerror = reject;
    document.head.appendChild(s);
  });
  return puzzlesPromise;
}
```

(If the service worker precaches the app shell, add the file to its cache
list only if offline puzzles are wanted on first open; it is 2.95 MB,
0.61 MB gzipped. Otherwise it caches on first fetch like any asset.)

## Source and licence (CC0)

The puzzles come from the
[Lichess puzzle database](https://database.lichess.org/#puzzles)
(file: `https://database.lichess.org/lichess_db_puzzle.csv.zst`,
311,006,374 bytes compressed when downloaded on 2026-12-22, last modified
2026-12-01), dedicated to the public domain under
[CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/).
Attribution is not required under CC0, but the source is credited here,
in `NOTICE.md`, and in the generated file's header. The raw database is
streamed by the build script and is never committed to this repository
(it is also covered by `.gitignore`). The primary-theme choice, human
theme labels, hints, selection, and post-setup FEN conversion are
original to this project. The 24 hand-constructed puzzles in
`js/puzzles-data.js` are separate and remain as they were.

## Format — read this before integrating

Lichess semantics: in the source CSV, `FEN` is the position **before**
the opponent's setup move and `Moves[0]` is that opponent move; the
player is the opposite colour of the FEN side to move.

Each entry here is already converted so it drops into the existing
puzzle shape (`{fen, solution, theme, rating, hint}`):

```js
{ id: "00008",              // Lichess PuzzleId
  fen: "...",               // position AFTER the opponent setup move;
                            // side to move = the player
  fenBeforeSetup: "...",    // original Lichess FEN, before the setup
  setup: "f2g3",            // opponent setup move (UCI), already
                            // applied in `fen`
  solution: ["e6e7", ...],  // UCI, player move first, then opponent
                            // replies alternating; player moves last
  theme: "Hanging piece",   // primary theme, human-readable
  themes: ["crushing", "hangingPiece", "long", "middlegame"],
  rating: 1866,             // Lichess puzzle rating
  hint: "Something is undefended; take it with tempo." }
```

So `startPuzzle(pz)`-style code that loads `pz.fen` and expects
`pz.solution[0]` from the player works unchanged. To animate the
lichess-style "opponent just played …" intro, start from
`fenBeforeSetup`, play `setup`, then hand over at `fen`. Entries are
sorted by rating, then id. There is no `decoy` theme: Lichess does not
tag one — `attraction` is its equivalent motif and is well covered.

## How the subset was selected

`data/build-puzzles.py` regenerates the file deterministically from the
same database snapshot (the upstream database is refreshed periodically,
so a later rebuild may select a slightly different set):

```sh
python3 data/build-puzzles.py                    # stream-download + build
python3 data/build-puzzles.py /path/db.csv.zst   # or a local copy
python3 data/build-puzzles.py --target 8000      # subset size
```

Needs the `zstd` CLI (or the `zstandard` Python module) and Node.js for
the validation pass. Selection rules:

- **Rating bands:** 400–2800 in twelve 200-point bands with fixed quotas
  (core 800–2200 heaviest, tails guaranteed a share; any tail quota that
  cannot be filled is redistributed to bands with candidates left).
- **Quality floor:** Popularity ≥ 72, NbPlays ≥ 300, RatingDeviation ≤ 95
  (relaxed to 60 / 100 / 110 in the scarce 400–799 and 2400–2800 bands).
  Within a bucket, puzzles rank by a quality score: popularity, log
  plays, rating deviation, a bonus for former daily puzzles, and a
  solution-length preference.
- **Solution length:** 1–6 player moves, with a target mix
  (roughly 400 / 2,800 / 2,800 / 1,400 / 450 / 150 for 1–6 player moves)
  enforced by the same diminishing-bonus mechanism.
- **Theme balance:** candidates are retained per (rating band × primary
  theme) bucket, then a greedy pass adds a diminishing coverage bonus
  for under-represented themes and a penalty past each theme's target
  share, so fork/pin/skewer/mate/back-rank/discovered attack/deflection/
  attraction/sacrifice/quiet move and the opening/middlegame/endgame
  phases are all substantially covered without one theme dominating.
  The primary theme is the most instructive tag present (specific mate
  patterns first, then tactical motifs, then generic mate, endgame
  types, phase, outcome).
- **Deduped** by pre-setup FEN; ids are unique.

## Validation

The build replays every selected puzzle through this repo's own
`js/chess.js` under Node and fails if any check fails: `setup` is legal
from `fenBeforeSetup`, the resulting FEN equals the stored `fen`, every
`solution` move is legal in turn, the solution ends with a player move,
and every `mate`-tagged puzzle ends in checkmate.

## The current selection (built 2026-12-22)

Scanned 6,217,718 source rows; 3,619,584 passed the quality floor;
8,000 selected. File size 2,954,198 bytes (2.95 MB), 613,195 bytes
gzipped. Selected quality: popularity median 96 (min 84), plays median
17,671, rating deviation median 75. Player to move: 4,357 White /
3,643 Black. Solution length in player moves: 1×505, 2×2,753, 3×2,936,
4×1,361, 5×377, 6×68.

Rating bands (every quota filled exactly; rating min/median/max
482 / 1,553 / 2,785):

| Band | Puzzles | Band | Puzzles |
|---|---:|---|---:|
| 400–599 | 258 | 1600–1799 | 885 |
| 600–799 | 516 | 1800–1999 | 811 |
| 800–999 | 737 | 2000–2199 | 737 |
| 1000–1199 | 848 | 2200–2399 | 627 |
| 1200–1399 | 922 | 2400–2599 | 442 |
| 1400–1599 | 922 | 2600–2800 | 295 |

Theme coverage (occurrences in `themes`; primary-theme counts in
parentheses where notable): middlegame 4,322, mate 3,238, endgame
2,864, sacrifice 1,023, opening 814, fork 773 (470 primary), pin 631
(357), hangingPiece 587, advancedPawn 462, discoveredAttack 417 (316),
attraction 345, skewer 373 (274), deflection 371 (238), quietMove 230
(136), backRankMate 253 (253), plus every other Lichess theme present
in the source except `equality` (the rarest in the set are castling 18,
underPromotion 16, superGM 13). 59 distinct primary themes, from fork
(470) down to castling (9); no single primary theme exceeds 6% of the
set. All 3,238 mate-tagged puzzles were verified to end in checkmate.
