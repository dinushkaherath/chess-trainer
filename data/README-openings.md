# Openings data

`js/openings-data.js` contains **433 opening lines across 46 families**,
exposed as the browser global `OPENINGS_DATA` (and as a Node export).
Each entry is `{eco, name, pgn, moves, family, ideas}`, where `moves`
is the SAN move list parsed from `pgn`.

## Source and licence (CC0)

The `eco`, `name`, and `pgn` fields come from the
[lichess-org/chess-openings](https://github.com/lichess-org/chess-openings)
dataset, which is dedicated to the public domain under
[CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/).
The five source files were downloaded as data only:

- https://raw.githubusercontent.com/lichess-org/chess-openings/master/a.tsv
- https://raw.githubusercontent.com/lichess-org/chess-openings/master/b.tsv
- https://raw.githubusercontent.com/lichess-org/chess-openings/master/c.tsv
- https://raw.githubusercontent.com/lichess-org/chess-openings/master/d.tsv
- https://raw.githubusercontent.com/lichess-org/chess-openings/master/e.tsv

(3,865 rows total: `eco`, `name`, `pgn`.) Attribution is not required
under CC0, but the source is credited here and in the generated file's
header. The `family` grouping and the `ideas` text are original to this
project: `ideas` is template-generated from a per-family map (centre,
development, and pawn-structure themes) plus a variation-keyword clause
(gambit, exchange, advance, fianchetto, …). No third-party prose is copied.

## How the subset was curated

`data/build-openings.py` regenerates the file deterministically:

```sh
python3 data/build-openings.py            # download the TSVs, then build
python3 data/build-openings.py /path/dir  # or read a.tsv..e.tsv locally
```

Selection rules:

- Depth **4–14 ply** (average 8.9 ply), deduped by move sequence.
- Per-family quotas favouring the well-known main openings (Italian,
  Ruy Lopez, Sicilian including Najdorf/Dragon/Scheveningen/Kan/Taimanov,
  French, Caro-Kann, Queen's Gambit Accepted/Declined, London, King's
  Indian, English, Scotch, Vienna, Petrov, Scandinavian, Pirc, Dutch,
  Slav, Semi-Slav, Catalan, Nimzo-/Queen's Indian, Grünfeld, Benoni,
  Benko, Alekhine, Modern, Owen, Bird, Réti, King's Gambit, and more).
- Within a family, lines are scored toward recognised variation names,
  clean/short names, and 8–12 ply depth, with caps per variation stem
  so one variation cannot crowd out the rest, and no prefix-nested
  duplicates within the same stem.
- London System lines are grouped under that family even when the
  source files them under Queen's Pawn Game / Indian Defense; likewise
  Neo-Grünfeld lines sit under Grünfeld Defense and Benko
  Accepted/Declined under Benko Gambit. The original `name` is kept.
- Every SAN token was validated against a SAN regex, and every selected
  `(eco, name, pgn)` triple was cross-checked against the source TSVs.

Note on the depth cap: a few famous lines only acquire their name past
14 ply in the source (e.g. the Ruy Lopez Marshall Attack at 16 ply and
the Sicilian Sveshnikov at 16 ply), so the included lines stop at their
parent positions (Ruy Lopez Closed/Open, Lasker-Pelikan) instead.

## Families

| Family | Lines |
|---|---:|
| Sicilian Defense | 36 |
| Ruy Lopez | 26 |
| French Defense | 22 |
| Italian Game | 21 |
| Queen's Gambit Declined | 20 |
| English Opening | 19 |
| Caro-Kann Defense | 18 |
| King's Indian Defense | 18 |
| Nimzo-Indian Defense | 14 |
| Dutch Defense | 10 |
| Grünfeld Defense | 10 |
| London System | 10 |
| Scotch Game | 10 |
| Semi-Slav Defense | 10 |
| Slav Defense | 10 |
| Alekhine Defense | 8 |
| Benoni Defense | 8 |
| Catalan Opening | 8 |
| King's Gambit Accepted | 8 |
| Petrov's Defense | 8 |
| Queen's Gambit Accepted | 8 |
| Queen's Indian Defense | 8 |
| Réti Opening | 8 |
| Scandinavian Defense | 8 |
| Vienna Game | 8 |
| Bird Opening | 7 |
| Four Knights Game | 7 |
| Modern Defense | 7 |
| Pirc Defense | 7 |
| Philidor Defense | 6 |
| Benko Gambit | 5 |
| Bishop's Opening | 5 |
| King's Gambit Declined | 5 |
| Owen Defense | 5 |
| Queen's Pawn Game | 5 |
| Tarrasch Defense | 5 |
| Bogo-Indian Defense | 4 |
| Indian Defense | 4 |
| King's Indian Attack | 4 |
| Trompowsky Attack | 4 |
| Zukertort Opening | 4 |
| Center Game | 3 |
| Colle System | 3 |
| Old Indian Defense | 3 |
| Ponziani Opening | 3 |
| Torre Attack | 3 |

## Puzzles

`js/puzzles-data.js` (`PUZZLES_DATA`, 24 puzzles) is separate: original,
hand-constructed positions with verified solutions, documented in that
file's header, including the future CC0 Lichess puzzle-database import
path (https://database.lichess.org/#puzzles).
