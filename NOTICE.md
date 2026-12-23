# Notices

- App code, chess rules core, and engine in this repository: original work, MIT (see LICENSE).
- Opening names/lines (`js/openings-data.js`): derived from lichess-org/chess-openings, dedicated to the public domain under CC0 1.0. Source: https://github.com/lichess-org/chess-openings
- Puzzles (`js/puzzles-lichess.js`): a selected subset of the Lichess puzzle database, dedicated to the public domain under CC0 1.0. Source: https://database.lichess.org/#puzzles (file: https://database.lichess.org/lichess_db_puzzle.csv.zst). Selection, primary-theme labels, and the post-setup FEN conversion are original to this project; see `data/README-puzzles.md`. The hand-constructed puzzles in `js/puzzles-data.js` are original work, MIT.
- No Stockfish or other GPL engine code is included. The engine (`js/engine.js`) is a clean-room original implementation, so the whole repository can be distributed under MIT.
- Move-classification labels (Brilliant/Great/Best/…) are inspired by common chess-review terminology; thresholds and code are original.
