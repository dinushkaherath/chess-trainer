/* Openings data: curated subset of lichess-org/chess-openings
 * (https://github.com/lichess-org/chess-openings), dedicated to the
 * public domain under CC0 1.0. Eco/name/pgn lines are from that
 * dataset; family grouping and `ideas` text are original to this
 * project (template-generated, see data/build-openings.py and
 * data/README-openings.md). Fields: {eco, name, pgn, moves (SAN),
 * family, ideas}. Lines are 4-14 ply, deduped by move sequence. */
var OPENINGS_DATA = [
 {
  "eco": "A02",
  "name": "Bird Opening: Siegener Gambit",
  "pgn": "1. f4 e5 2. d4 exd4 3. Nf3 c5 4. c3",
  "moves": [
   "f4",
   "e5",
   "d4",
   "exd4",
   "Nf3",
   "c5",
   "c3"
  ],
  "family": "Bird Opening",
  "ideas": "f4 controls e5, a reversed Dutch. White aims for a kingside attack or Leningrad-style fianchetto, watching the e3/g1 diagonal weakness. A pawn is offered for development and open lines; the accepting side must return it or defend accurately."
 },
 {
  "eco": "A02",
  "name": "Bird Opening: Swiss Gambit",
  "pgn": "1. f4 f5 2. e4 fxe4 3. Nc3 Nf6 4. g4",
  "moves": [
   "f4",
   "f5",
   "e4",
   "fxe4",
   "Nc3",
   "Nf6",
   "g4"
  ],
  "family": "Bird Opening",
  "ideas": "f4 controls e5, a reversed Dutch. White aims for a kingside attack or Leningrad-style fianchetto, watching the e3/g1 diagonal weakness. A pawn is offered for development and open lines; the accepting side must return it or defend accurately."
 },
 {
  "eco": "A02",
  "name": "Bird Opening: From's Gambit, Lasker Variation",
  "pgn": "1. f4 e5 2. fxe5 d6 3. exd6 Bxd6 4. Nf3 g5",
  "moves": [
   "f4",
   "e5",
   "fxe5",
   "d6",
   "exd6",
   "Bxd6",
   "Nf3",
   "g5"
  ],
  "family": "Bird Opening",
  "ideas": "f4 controls e5, a reversed Dutch. White aims for a kingside attack or Leningrad-style fianchetto, watching the e3/g1 diagonal weakness. A pawn is offered for development and open lines; the accepting side must return it or defend accurately."
 },
 {
  "eco": "A02",
  "name": "Bird Opening: From's Gambit, Lipke Variation",
  "pgn": "1. f4 e5 2. fxe5 d6 3. exd6 Bxd6 4. Nf3 Nh6 5. d4",
  "moves": [
   "f4",
   "e5",
   "fxe5",
   "d6",
   "exd6",
   "Bxd6",
   "Nf3",
   "Nh6",
   "d4"
  ],
  "family": "Bird Opening",
  "ideas": "f4 controls e5, a reversed Dutch. White aims for a kingside attack or Leningrad-style fianchetto, watching the e3/g1 diagonal weakness. A pawn is offered for development and open lines; the accepting side must return it or defend accurately."
 },
 {
  "eco": "A03",
  "name": "Bird Opening: Lasker Variation",
  "pgn": "1. f4 d5 2. Nf3 Nf6 3. e3 c5",
  "moves": [
   "f4",
   "d5",
   "Nf3",
   "Nf6",
   "e3",
   "c5"
  ],
  "family": "Bird Opening",
  "ideas": "f4 controls e5, a reversed Dutch. White aims for a kingside attack or Leningrad-style fianchetto, watching the e3/g1 diagonal weakness. The open centre rewards faster development and piece activity."
 },
 {
  "eco": "A03",
  "name": "Bird Opening: Williams Gambit",
  "pgn": "1. f4 d5 2. e4 dxe4 3. Nc3 Nf6 4. Qe2",
  "moves": [
   "f4",
   "d5",
   "e4",
   "dxe4",
   "Nc3",
   "Nf6",
   "Qe2"
  ],
  "family": "Bird Opening",
  "ideas": "f4 controls e5, a reversed Dutch. White aims for a kingside attack or Leningrad-style fianchetto, watching the e3/g1 diagonal weakness. A pawn is offered for development and open lines; the accepting side must return it or defend accurately."
 },
 {
  "eco": "A03",
  "name": "Bird Opening: Thomas Gambit",
  "pgn": "1. f4 d5 2. b3 Nf6 3. Bb2 d4 4. Nf3 c5 5. e3",
  "moves": [
   "f4",
   "d5",
   "b3",
   "Nf6",
   "Bb2",
   "d4",
   "Nf3",
   "c5",
   "e3"
  ],
  "family": "Bird Opening",
  "ideas": "f4 controls e5, a reversed Dutch. White aims for a kingside attack or Leningrad-style fianchetto, watching the e3/g1 diagonal weakness. A pawn is offered for development and open lines; the accepting side must return it or defend accurately."
 },
 {
  "eco": "A04",
  "name": "Zukertort Opening: The Walrus",
  "pgn": "1. Nf3 e5 2. Nxe5 Nc6 3. Nxc6 dxc6",
  "moves": [
   "Nf3",
   "e5",
   "Nxe5",
   "Nc6",
   "Nxc6",
   "dxc6"
  ],
  "family": "Zukertort Opening",
  "ideas": "Nf3 keeps every option open: c4, d4, or g3 setups chosen after seeing Black's reply."
 },
 {
  "eco": "A04",
  "name": "Colle System: Rhamphorhynchus Variation",
  "pgn": "1. Nf3 c5 2. e3 g6 3. d4 Bg7 4. dxc5 Qa5+",
  "moves": [
   "Nf3",
   "c5",
   "e3",
   "g6",
   "d4",
   "Bg7",
   "dxc5",
   "Qa5+"
  ],
  "family": "Colle System",
  "ideas": "A d4/Nf3/e3/Bd3 system aiming for the e4 break and a kingside attack once development is complete."
 },
 {
  "eco": "A05",
  "name": "King's Indian Attack: Symmetrical Defense",
  "pgn": "1. Nf3 Nf6 2. g3 g6",
  "moves": [
   "Nf3",
   "Nf6",
   "g3",
   "g6"
  ],
  "family": "King's Indian Attack",
  "ideas": "A Nf3/g3/Bg2/e4 system used against French and Sicilian structures, aiming for e5 and a kingside attack."
 },
 {
  "eco": "A05",
  "name": "Zukertort Opening",
  "pgn": "1. Nf3 Nf6 2. Nc3 Nc6",
  "moves": [
   "Nf3",
   "Nf6",
   "Nc3",
   "Nc6"
  ],
  "family": "Zukertort Opening",
  "ideas": "Nf3 keeps every option open: c4, d4, or g3 setups chosen after seeing Black's reply."
 },
 {
  "eco": "A05",
  "name": "Zukertort Opening: Double Fianchetto Attack",
  "pgn": "1. Nf3 Nf6 2. g3 g6 3. b3 Bg7 4. Bb2 O-O 5. Bg2 d6 6. O-O",
  "moves": [
   "Nf3",
   "Nf6",
   "g3",
   "g6",
   "b3",
   "Bg7",
   "Bb2",
   "O-O",
   "Bg2",
   "d6",
   "O-O"
  ],
  "family": "Zukertort Opening",
  "ideas": "Nf3 keeps every option open: c4, d4, or g3 setups chosen after seeing Black's reply. The fianchettoed bishop pressures the long diagonal and supports central breaks."
 },
 {
  "eco": "A07",
  "name": "King's Indian Attack: Double Fianchetto",
  "pgn": "1. Nf3 d5 2. g3 g6",
  "moves": [
   "Nf3",
   "d5",
   "g3",
   "g6"
  ],
  "family": "King's Indian Attack",
  "ideas": "A Nf3/g3/Bg2/e4 system used against French and Sicilian structures, aiming for e5 and a kingside attack. The fianchettoed bishop pressures the long diagonal and supports central breaks."
 },
 {
  "eco": "A07",
  "name": "King's Indian Attack: Yugoslav Variation",
  "pgn": "1. c4 e6 2. Nf3 d5 3. g3 Nf6 4. Bg2 b6 5. O-O",
  "moves": [
   "c4",
   "e6",
   "Nf3",
   "d5",
   "g3",
   "Nf6",
   "Bg2",
   "b6",
   "O-O"
  ],
  "family": "King's Indian Attack",
  "ideas": "A Nf3/g3/Bg2/e4 system used against French and Sicilian structures, aiming for e5 and a kingside attack."
 },
 {
  "eco": "A07",
  "name": "King's Indian Attack, with Bf5",
  "pgn": "1. Nf3 Nf6 2. g3 d5 3. Bg2 c6 4. O-O Bf5 5. d3 e6 6. Nbd2",
  "moves": [
   "Nf3",
   "Nf6",
   "g3",
   "d5",
   "Bg2",
   "c6",
   "O-O",
   "Bf5",
   "d3",
   "e6",
   "Nbd2"
  ],
  "family": "King's Indian Attack",
  "ideas": "A Nf3/g3/Bg2/e4 system used against French and Sicilian structures, aiming for e5 and a kingside attack."
 },
 {
  "eco": "A08",
  "name": "Zukertort Opening: Reversed Grünfeld",
  "pgn": "1. Nf3 d5 2. g3 c5 3. Bg2 Nc6 4. d4 Nf6 5. O-O",
  "moves": [
   "Nf3",
   "d5",
   "g3",
   "c5",
   "Bg2",
   "Nc6",
   "d4",
   "Nf6",
   "O-O"
  ],
  "family": "Zukertort Opening",
  "ideas": "Nf3 keeps every option open: c4, d4, or g3 setups chosen after seeing Black's reply."
 },
 {
  "eco": "A09",
  "name": "Réti Opening: Advance Variation",
  "pgn": "1. Nf3 d5 2. c4 d4",
  "moves": [
   "Nf3",
   "d5",
   "c4",
   "d4"
  ],
  "family": "Réti Opening",
  "ideas": "Nf3, c4 and g3 pressure d5 from the flank with fianchettoed bishops, transposing toward English or Catalan structures. The advanced pawn gains space and cramps the opponent, who should challenge the chain at its base."
 },
 {
  "eco": "A09",
  "name": "Réti Opening: Réti Accepted",
  "pgn": "1. Nf3 d5 2. c4 dxc4",
  "moves": [
   "Nf3",
   "d5",
   "c4",
   "dxc4"
  ],
  "family": "Réti Opening",
  "ideas": "Nf3, c4 and g3 pressure d5 from the flank with fianchettoed bishops, transposing toward English or Catalan structures. The open centre rewards faster development and piece activity."
 },
 {
  "eco": "A09",
  "name": "Réti Opening: Zilbermints Gambit",
  "pgn": "1. Nf3 d5 2. c4 b5",
  "moves": [
   "Nf3",
   "d5",
   "c4",
   "b5"
  ],
  "family": "Réti Opening",
  "ideas": "Nf3, c4 and g3 pressure d5 from the flank with fianchettoed bishops, transposing toward English or Catalan structures. A pawn is offered for development and open lines; the accepting side must return it or defend accurately."
 },
 {
  "eco": "A09",
  "name": "Réti Opening: Penguin Variation",
  "pgn": "1. Nf3 d5 2. c4 d4 3. Rg1",
  "moves": [
   "Nf3",
   "d5",
   "c4",
   "d4",
   "Rg1"
  ],
  "family": "Réti Opening",
  "ideas": "Nf3, c4 and g3 pressure d5 from the flank with fianchettoed bishops, transposing toward English or Catalan structures. The open centre rewards faster development and piece activity."
 },
 {
  "eco": "A09",
  "name": "Réti Opening: Réti Gambit, Keres Variation",
  "pgn": "1. Nf3 d5 2. c4 dxc4 3. e3 Be6",
  "moves": [
   "Nf3",
   "d5",
   "c4",
   "dxc4",
   "e3",
   "Be6"
  ],
  "family": "Réti Opening",
  "ideas": "Nf3, c4 and g3 pressure d5 from the flank with fianchettoed bishops, transposing toward English or Catalan structures. A pawn is offered for development and open lines; the accepting side must return it or defend accurately."
 },
 {
  "eco": "A09",
  "name": "Réti Opening: Reversed Blumenfeld Gambit",
  "pgn": "1. Nf3 d5 2. c4 d4 3. e3 c5 4. b4",
  "moves": [
   "Nf3",
   "d5",
   "c4",
   "d4",
   "e3",
   "c5",
   "b4"
  ],
  "family": "Réti Opening",
  "ideas": "Nf3, c4 and g3 pressure d5 from the flank with fianchettoed bishops, transposing toward English or Catalan structures. A pawn is offered for development and open lines; the accepting side must return it or defend accurately."
 },
 {
  "eco": "A10",
  "name": "English Opening: Adorjan Defense",
  "pgn": "1. c4 g6 2. e4 e5",
  "moves": [
   "c4",
   "g6",
   "e4",
   "e5"
  ],
  "family": "English Opening",
  "ideas": "Flank control of d5 with flexible transpositions, fianchetto development, and queenside expansion. Black answers symmetrically or with reversed-Sicilian structures. The open centre rewards faster development and piece activity."
 },
 {
  "eco": "A10",
  "name": "English Opening: Porcupine Variation",
  "pgn": "1. c4 f5 2. Nc3 Nf6 3. e4 fxe4 4. g4",
  "moves": [
   "c4",
   "f5",
   "Nc3",
   "Nf6",
   "e4",
   "fxe4",
   "g4"
  ],
  "family": "English Opening",
  "ideas": "Flank control of d5 with flexible transpositions, fianchetto development, and queenside expansion. Black answers symmetrically or with reversed-Sicilian structures. The open centre rewards faster development and piece activity."
 },
 {
  "eco": "A11",
  "name": "Réti Opening: Anglo-Slav Variation, with g3",
  "pgn": "1. c4 c6 2. Nf3 d5 3. g3 Nf6 4. Bg2 Bf5 5. O-O e6 6. d3",
  "moves": [
   "c4",
   "c6",
   "Nf3",
   "d5",
   "g3",
   "Nf6",
   "Bg2",
   "Bf5",
   "O-O",
   "e6",
   "d3"
  ],
  "family": "Réti Opening",
  "ideas": "Nf3, c4 and g3 pressure d5 from the flank with fianchettoed bishops, transposing toward English or Catalan structures. The open centre rewards faster development and piece activity."
 },
 {
  "eco": "A13",
  "name": "English Opening: Neo-Catalan Declined",
  "pgn": "1. c4 e6 2. Nf3 d5 3. g3 Nf6 4. Bg2 Be7",
  "moves": [
   "c4",
   "e6",
   "Nf3",
   "d5",
   "g3",
   "Nf6",
   "Bg2",
   "Be7"
  ],
  "family": "English Opening",
  "ideas": "Flank control of d5 with flexible transpositions, fianchetto development, and queenside expansion. Black answers symmetrically or with reversed-Sicilian structures. The open centre rewards faster development and piece activity."
 },
 {
  "eco": "A13",
  "name": "English Opening: Romanishin Gambit",
  "pgn": "1. c4 Nf6 2. Nf3 e6 3. g3 a6 4. Bg2 b5",
  "moves": [
   "c4",
   "Nf6",
   "Nf3",
   "e6",
   "g3",
   "a6",
   "Bg2",
   "b5"
  ],
  "family": "English Opening",
  "ideas": "Flank control of d5 with flexible transpositions, fianchetto development, and queenside expansion. Black answers symmetrically or with reversed-Sicilian structures. A pawn is offered for development and open lines; the accepting side must return it or defend accurately."
 },
 {
  "eco": "A13",
  "name": "English Opening: Agincourt Defense",
  "pgn": "1. c4 e6 2. Nf3 d5 3. b3 Nf6 4. Bb2 Be7 5. e3 O-O 6. d4",
  "moves": [
   "c4",
   "e6",
   "Nf3",
   "d5",
   "b3",
   "Nf6",
   "Bb2",
   "Be7",
   "e3",
   "O-O",
   "d4"
  ],
  "family": "English Opening",
  "ideas": "Flank control of d5 with flexible transpositions, fianchetto development, and queenside expansion. Black answers symmetrically or with reversed-Sicilian structures. The open centre rewards faster development and piece activity."
 },
 {
  "eco": "A14",
  "name": "English Opening: Agincourt Defense, Neo-Catalan Declined",
  "pgn": "1. c4 e6 2. Nf3 d5 3. g3 Nf6 4. Bg2 Be7 5. O-O O-O 6. b3",
  "moves": [
   "c4",
   "e6",
   "Nf3",
   "d5",
   "g3",
   "Nf6",
   "Bg2",
   "Be7",
   "O-O",
   "O-O",
   "b3"
  ],
  "family": "English Opening",
  "ideas": "Flank control of d5 with flexible transpositions, fianchetto development, and queenside expansion. Black answers symmetrically or with reversed-Sicilian structures. The open centre rewards faster development and piece activity."
 },
 {
  "eco": "A14",
  "name": "Réti Opening: Anglo-Slav Variation",
  "pgn": "1. Nf3 d5 2. c4 c6 3. g3 Nf6 4. Bg2 e6 5. b3 Be7 6. Bb2",
  "moves": [
   "Nf3",
   "d5",
   "c4",
   "c6",
   "g3",
   "Nf6",
   "Bg2",
   "e6",
   "b3",
   "Be7",
   "Bb2"
  ],
  "family": "Réti Opening",
  "ideas": "Nf3, c4 and g3 pressure d5 from the flank with fianchettoed bishops, transposing toward English or Catalan structures. The open centre rewards faster development and piece activity."
 },
 {
  "eco": "A16",
  "name": "English Opening: Anglo-Indian Defense, Anglo-Grünfeld Variation",
  "pgn": "1. c4 Nf6 2. Nc3 d5 3. cxd5 Nxd5 4. g3 g6 5. Bg2 Nb6",
  "moves": [
   "c4",
   "Nf6",
   "Nc3",
   "d5",
   "cxd5",
   "Nxd5",
   "g3",
   "g6",
   "Bg2",
   "Nb6"
  ],
  "family": "English Opening",
  "ideas": "Flank control of d5 with flexible transpositions, fianchetto development, and queenside expansion. Black answers symmetrically or with reversed-Sicilian structures. The open centre rewards faster development and piece activity."
 },
 {
  "eco": "A16",
  "name": "English Opening: Anglo-Grünfeld Defense, Korchnoi Variation",
  "pgn": "1. c4 Nf6 2. Nc3 d5 3. cxd5 Nxd5 4. Nf3 g6 5. g3 Bg7 6. Bg2 e5",
  "moves": [
   "c4",
   "Nf6",
   "Nc3",
   "d5",
   "cxd5",
   "Nxd5",
   "Nf3",
   "g6",
   "g3",
   "Bg7",
   "Bg2",
   "e5"
  ],
  "family": "English Opening",
  "ideas": "Flank control of d5 with flexible transpositions, fianchetto development, and queenside expansion. Black answers symmetrically or with reversed-Sicilian structures. The open centre rewards faster development and piece activity."
 },
 {
  "eco": "A17",
  "name": "English Opening: Anglo-Indian Defense",
  "pgn": "1. c4 Nf6 2. Nc3 d5 3. cxd5 Nxd5 4. Nf3 c5 5. e3 e6",
  "moves": [
   "c4",
   "Nf6",
   "Nc3",
   "d5",
   "cxd5",
   "Nxd5",
   "Nf3",
   "c5",
   "e3",
   "e6"
  ],
  "family": "English Opening",
  "ideas": "Flank control of d5 with flexible transpositions, fianchetto development, and queenside expansion. Black answers symmetrically or with reversed-Sicilian structures. The open centre rewards faster development and piece activity."
 },
 {
  "eco": "A18",
  "name": "English Opening: Mikenas-Carls Variation",
  "pgn": "1. c4 e6 2. Nc3 Nf6 3. e4 d5 4. e5",
  "moves": [
   "c4",
   "e6",
   "Nc3",
   "Nf6",
   "e4",
   "d5",
   "e5"
  ],
  "family": "English Opening",
  "ideas": "Flank control of d5 with flexible transpositions, fianchetto development, and queenside expansion. Black answers symmetrically or with reversed-Sicilian structures. The open centre rewards faster development and piece activity."
 },
 {
  "eco": "A19",
  "name": "English Opening: Mikenas-Carls, Sicilian",
  "pgn": "1. c4 e6 2. Nc3 Nf6 3. e4 c5",
  "moves": [
   "c4",
   "e6",
   "Nc3",
   "Nf6",
   "e4",
   "c5"
  ],
  "family": "English Opening",
  "ideas": "Flank control of d5 with flexible transpositions, fianchetto development, and queenside expansion. Black answers symmetrically or with reversed-Sicilian structures. The open centre rewards faster development and piece activity."
 },
 {
  "eco": "A20",
  "name": "English Opening: Drill Variation",
  "pgn": "1. c4 e5 2. g3 h5",
  "moves": [
   "c4",
   "e5",
   "g3",
   "h5"
  ],
  "family": "English Opening",
  "ideas": "Flank control of d5 with flexible transpositions, fianchetto development, and queenside expansion. Black answers symmetrically or with reversed-Sicilian structures. The open centre rewards faster development and piece activity."
 },
 {
  "eco": "A22",
  "name": "English Opening: Carls-Bremen System",
  "pgn": "1. c4 e5 2. Nc3 Nf6 3. g3",
  "moves": [
   "c4",
   "e5",
   "Nc3",
   "Nf6",
   "g3"
  ],
  "family": "English Opening",
  "ideas": "Flank control of d5 with flexible transpositions, fianchetto development, and queenside expansion. Black answers symmetrically or with reversed-Sicilian structures. The open centre rewards faster development and piece activity."
 },
 {
  "eco": "A25",
  "name": "English Opening: King's English Variation, Reversed Closed Sicilian",
  "pgn": "1. c4 e5 2. Nc3 Nf6 3. g3 Bb4 4. e4 O-O 5. Nge2 Nc6 6. Bg2",
  "moves": [
   "c4",
   "e5",
   "Nc3",
   "Nf6",
   "g3",
   "Bb4",
   "e4",
   "O-O",
   "Nge2",
   "Nc6",
   "Bg2"
  ],
  "family": "English Opening",
  "ideas": "Flank control of d5 with flexible transpositions, fianchetto development, and queenside expansion. Black answers symmetrically or with reversed-Sicilian structures. The closed centre favours manoeuvring and wing pawn breaks over direct tactics."
 },
 {
  "eco": "A25",
  "name": "English Opening: Closed, Taimanov Variation",
  "pgn": "1. c4 e5 2. Nc3 Nc6 3. g3 g6 4. Bg2 Bg7 5. e3 d6 6. Nge2 Nh6",
  "moves": [
   "c4",
   "e5",
   "Nc3",
   "Nc6",
   "g3",
   "g6",
   "Bg2",
   "Bg7",
   "e3",
   "d6",
   "Nge2",
   "Nh6"
  ],
  "family": "English Opening",
  "ideas": "Flank control of d5 with flexible transpositions, fianchetto development, and queenside expansion. Black answers symmetrically or with reversed-Sicilian structures. The closed centre favours manoeuvring and wing pawn breaks over direct tactics."
 },
 {
  "eco": "A26",
  "name": "English Opening: King's English Variation, Botvinnik System",
  "pgn": "1. c4 e5 2. Nc3 Nc6 3. g3 g6 4. Bg2 Bg7 5. d3 d6 6. e4",
  "moves": [
   "c4",
   "e5",
   "Nc3",
   "Nc6",
   "g3",
   "g6",
   "Bg2",
   "Bg7",
   "d3",
   "d6",
   "e4"
  ],
  "family": "English Opening",
  "ideas": "Flank control of d5 with flexible transpositions, fianchetto development, and queenside expansion. Black answers symmetrically or with reversed-Sicilian structures. The open centre rewards faster development and piece activity."
 },
 {
  "eco": "A28",
  "name": "English Opening: Four Knights System, Nimzowitsch Variation",
  "pgn": "1. c4 e5 2. Nc3 Nf6 3. Nf3 Nc6 4. e4",
  "moves": [
   "c4",
   "e5",
   "Nc3",
   "Nf6",
   "Nf3",
   "Nc6",
   "e4"
  ],
  "family": "English Opening",
  "ideas": "Flank control of d5 with flexible transpositions, fianchetto development, and queenside expansion. Black answers symmetrically or with reversed-Sicilian structures. The open centre rewards faster development and piece activity."
 },
 {
  "eco": "A30",
  "name": "English Opening: Symmetrical Variation, Hedgehog Defense",
  "pgn": "1. c4 e6 2. Nf3 Nf6 3. Nc3 c5 4. g3 b6 5. Bg2 Bb7 6. O-O Be7",
  "moves": [
   "c4",
   "e6",
   "Nf3",
   "Nf6",
   "Nc3",
   "c5",
   "g3",
   "b6",
   "Bg2",
   "Bb7",
   "O-O",
   "Be7"
  ],
  "family": "English Opening",
  "ideas": "Flank control of d5 with flexible transpositions, fianchetto development, and queenside expansion. Black answers symmetrically or with reversed-Sicilian structures. The open centre rewards faster development and piece activity."
 },
 {
  "eco": "A34",
  "name": "English Opening: Symmetrical Variation",
  "pgn": "1. c4 c5 2. Nf3 Nf6 3. Nc3 Nc6 4. g3 d5 5. d4 cxd4",
  "moves": [
   "c4",
   "c5",
   "Nf3",
   "Nf6",
   "Nc3",
   "Nc6",
   "g3",
   "d5",
   "d4",
   "cxd4"
  ],
  "family": "English Opening",
  "ideas": "Flank control of d5 with flexible transpositions, fianchetto development, and queenside expansion. Black answers symmetrically or with reversed-Sicilian structures. The open centre rewards faster development and piece activity."
 },
 {
  "eco": "A40",
  "name": "Queen's Pawn Game: Anglo-Slav Opening",
  "pgn": "1. d4 c6 2. c4 d6",
  "moves": [
   "d4",
   "c6",
   "c4",
   "d6"
  ],
  "family": "Queen's Pawn Game",
  "ideas": "d4 systems against ...d5: develop both bishops, then break with c4 or e4 depending on Black's setup. The open centre rewards faster development and piece activity."
 },
 {
  "eco": "A40",
  "name": "Colle System: Pterodactyl Variation",
  "pgn": "1. d4 g6 2. Nf3 Bg7 3. e3 c5 4. Bd3 Qa5+",
  "moves": [
   "d4",
   "g6",
   "Nf3",
   "Bg7",
   "e3",
   "c5",
   "Bd3",
   "Qa5+"
  ],
  "family": "Colle System",
  "ideas": "A d4/Nf3/e3/Bd3 system aiming for the e4 break and a kingside attack once development is complete."
 },
 {
  "eco": "A40",
  "name": "Colle System: Siroccopteryx Variation",
  "pgn": "1. d4 g6 2. Nf3 Bg7 3. e3 c5 4. Bd3 cxd4 5. Nxd4 Qa5+",
  "moves": [
   "d4",
   "g6",
   "Nf3",
   "Bg7",
   "e3",
   "c5",
   "Bd3",
   "cxd4",
   "Nxd4",
   "Qa5+"
  ],
  "family": "Colle System",
  "ideas": "A d4/Nf3/e3/Bd3 system aiming for the e4 break and a kingside attack once development is complete."
 },
 {
  "eco": "A40",
  "name": "Modern Defense: Beefeater Variation",
  "pgn": "1. d4 g6 2. c4 Bg7 3. Nc3 c5 4. d5 Bxc3+ 5. bxc3 f5",
  "moves": [
   "d4",
   "g6",
   "c4",
   "Bg7",
   "Nc3",
   "c5",
   "d5",
   "Bxc3+",
   "bxc3",
   "f5"
  ],
  "family": "Modern Defense",
  "ideas": "...g6 and ...Bg7 with delayed ...Nf6 keep options open. Black counters the centre with ...c5 or ...e5 and often transposes to Pirc structures."
 },
 {
  "eco": "A41",
  "name": "Queen's Pawn Game: Rossolimo Variation",
  "pgn": "1. d4 d6 2. Nf3 g6",
  "moves": [
   "d4",
   "d6",
   "Nf3",
   "g6"
  ],
  "family": "Queen's Pawn Game",
  "ideas": "d4 systems against ...d5: develop both bishops, then break with c4 or e4 depending on Black's setup."
 },
 {
  "eco": "A41",
  "name": "Modern Defense",
  "pgn": "1. d4 g6 2. c4 Bg7 3. Nc3 d6",
  "moves": [
   "d4",
   "g6",
   "c4",
   "Bg7",
   "Nc3",
   "d6"
  ],
  "family": "Modern Defense",
  "ideas": "...g6 and ...Bg7 with delayed ...Nf6 keep options open. Black counters the centre with ...c5 or ...e5 and often transposes to Pirc structures."
 },
 {
  "eco": "A42",
  "name": "Modern Defense: Averbakh System",
  "pgn": "1. d4 g6 2. c4 Bg7 3. Nc3 d6 4. e4",
  "moves": [
   "d4",
   "g6",
   "c4",
   "Bg7",
   "Nc3",
   "d6",
   "e4"
  ],
  "family": "Modern Defense",
  "ideas": "...g6 and ...Bg7 with delayed ...Nf6 keep options open. Black counters the centre with ...c5 or ...e5 and often transposes to Pirc structures."
 },
 {
  "eco": "A43",
  "name": "Benoni Defense: Benoni-Staunton Gambit",
  "pgn": "1. d4 c5 2. d5 f5 3. e4",
  "moves": [
   "d4",
   "c5",
   "d5",
   "f5",
   "e4"
  ],
  "family": "Benoni Defense",
  "ideas": "After ...c5 and ...d6, White's d5 pawn is a space wedge. Black plays for the queenside majority and ...b5 break; White attacks with e4-f4 on the kingside."
 },
 {
  "eco": "A43",
  "name": "Indian Defense: Pseudo-Benko",
  "pgn": "1. d4 Nf6 2. Nf3 c5 3. d5 b5",
  "moves": [
   "d4",
   "Nf6",
   "Nf3",
   "c5",
   "d5",
   "b5"
  ],
  "family": "Indian Defense",
  "ideas": "Flexible ...Nf6 delays committing the centre pawns, transposing toward King's Indian, Nimzo-Indian, or London structures."
 },
 {
  "eco": "A45",
  "name": "Indian Defense: Reversed Chigorin Defense",
  "pgn": "1. d4 Nf6 2. Nc3 c5",
  "moves": [
   "d4",
   "Nf6",
   "Nc3",
   "c5"
  ],
  "family": "Indian Defense",
  "ideas": "Flexible ...Nf6 delays committing the centre pawns, transposing toward King's Indian, Nimzo-Indian, or London structures."
 },
 {
  "eco": "A45",
  "name": "Queen's Pawn Game: Chigorin Variation",
  "pgn": "1. d4 Nf6 2. Nc3 d5",
  "moves": [
   "d4",
   "Nf6",
   "Nc3",
   "d5"
  ],
  "family": "Queen's Pawn Game",
  "ideas": "d4 systems against ...d5: develop both bishops, then break with c4 or e4 depending on Black's setup."
 },
 {
  "eco": "A45",
  "name": "Trompowsky Attack: Classical Defense",
  "pgn": "1. d4 Nf6 2. Bg5 e6",
  "moves": [
   "d4",
   "Nf6",
   "Bg5",
   "e6"
  ],
  "family": "Trompowsky Attack",
  "ideas": "Bg5 attacks the f6-knight before Black settles; Bxf6 doubles pawns, while ...Ne4 chases the bishop with tempo."
 },
 {
  "eco": "A45",
  "name": "Trompowsky Attack: Raptor Variation",
  "pgn": "1. d4 Nf6 2. Bg5 Ne4 3. h4",
  "moves": [
   "d4",
   "Nf6",
   "Bg5",
   "Ne4",
   "h4"
  ],
  "family": "Trompowsky Attack",
  "ideas": "Bg5 attacks the f6-knight before Black settles; Bxf6 doubles pawns, while ...Ne4 chases the bishop with tempo."
 },
 {
  "eco": "A45",
  "name": "Trompowsky Attack: Borg Variation",
  "pgn": "1. d4 Nf6 2. Bg5 Ne4 3. Bf4 g5",
  "moves": [
   "d4",
   "Nf6",
   "Bg5",
   "Ne4",
   "Bf4",
   "g5"
  ],
  "family": "Trompowsky Attack",
  "ideas": "Bg5 attacks the f6-knight before Black settles; Bxf6 doubles pawns, while ...Ne4 chases the bishop with tempo."
 },
 {
  "eco": "A45",
  "name": "Trompowsky Attack: Poisoned Pawn Variation",
  "pgn": "1. d4 Nf6 2. Bg5 c5 3. d5 Qb6 4. Nc3",
  "moves": [
   "d4",
   "Nf6",
   "Bg5",
   "c5",
   "d5",
   "Qb6",
   "Nc3"
  ],
  "family": "Trompowsky Attack",
  "ideas": "Bg5 attacks the f6-knight before Black settles; Bxf6 doubles pawns, while ...Ne4 chases the bishop with tempo."
 },
 {
  "eco": "A46",
  "name": "Indian Defense: Wade-Tartakower Defense",
  "pgn": "1. d4 Nf6 2. Nf3 d6",
  "moves": [
   "d4",
   "Nf6",
   "Nf3",
   "d6"
  ],
  "family": "Indian Defense",
  "ideas": "Flexible ...Nf6 delays committing the centre pawns, transposing toward King's Indian, Nimzo-Indian, or London structures."
 },
 {
  "eco": "A46",
  "name": "Indian Defense: London System",
  "pgn": "1. d4 Nf6 2. Nf3 e6 3. Bf4",
  "moves": [
   "d4",
   "Nf6",
   "Nf3",
   "e6",
   "Bf4"
  ],
  "family": "London System",
  "ideas": "A system setup: Bf4, e3, Nf3, c3 forming a solid pyramid, then Bd3/Qc2/Ne5 aiming at h7. Black breaks with ...c5 and ...Qb6 pressure on b2 and d4."
 },
 {
  "eco": "A46",
  "name": "Torre Attack: Classical Defense, Nimzowitsch Variation",
  "pgn": "1. d4 Nf6 2. Nf3 e6 3. Bg5 h6",
  "moves": [
   "d4",
   "Nf6",
   "Nf3",
   "e6",
   "Bg5",
   "h6"
  ],
  "family": "Torre Attack",
  "ideas": "Bg5 pins the f6-knight, with e3, c3 and Nbd2 supporting a Ne5 outpost and kingside buildup."
 },
 {
  "eco": "A46",
  "name": "Torre Attack: Classical Defense, Petrosian Gambit",
  "pgn": "1. d4 Nf6 2. Nf3 e6 3. Bg5 c5 4. e3 b6 5. d5",
  "moves": [
   "d4",
   "Nf6",
   "Nf3",
   "e6",
   "Bg5",
   "c5",
   "e3",
   "b6",
   "d5"
  ],
  "family": "Torre Attack",
  "ideas": "Bg5 pins the f6-knight, with e3, c3 and Nbd2 supporting a Ne5 outpost and kingside buildup. A pawn is offered for development and open lines; the accepting side must return it or defend accurately."
 },
 {
  "eco": "A48",
  "name": "London System",
  "pgn": "1. d4 Nf6 2. Nf3 g6 3. Bf4 Bg7 4. e3",
  "moves": [
   "d4",
   "Nf6",
   "Nf3",
   "g6",
   "Bf4",
   "Bg7",
   "e3"
  ],
  "family": "London System",
  "ideas": "A system setup: Bf4, e3, Nf3, c3 forming a solid pyramid, then Bd3/Qc2/Ne5 aiming at h7. Black breaks with ...c5 and ...Qb6 pressure on b2 and d4."
 },
 {
  "eco": "A48",
  "name": "London System",
  "pgn": "1. d4 Nf6 2. Nf3 g6 3. Bf4 Bg7 4. e3 d6",
  "moves": [
   "d4",
   "Nf6",
   "Nf3",
   "g6",
   "Bf4",
   "Bg7",
   "e3",
   "d6"
  ],
  "family": "London System",
  "ideas": "A system setup: Bf4, e3, Nf3, c3 forming a solid pyramid, then Bd3/Qc2/Ne5 aiming at h7. Black breaks with ...c5 and ...Qb6 pressure on b2 and d4."
 },
 {
  "eco": "A48",
  "name": "Torre Attack: Fianchetto Defense, Euwe Variation",
  "pgn": "1. d4 Nf6 2. Nf3 g6 3. Bg5 Bg7 4. Nbd2 c5",
  "moves": [
   "d4",
   "Nf6",
   "Nf3",
   "g6",
   "Bg5",
   "Bg7",
   "Nbd2",
   "c5"
  ],
  "family": "Torre Attack",
  "ideas": "Bg5 pins the f6-knight, with e3, c3 and Nbd2 supporting a Ne5 outpost and kingside buildup. The fianchettoed bishop pressures the long diagonal and supports central breaks."
 },
 {
  "eco": "A48",
  "name": "London System, with Be2",
  "pgn": "1. d4 Nf6 2. Nf3 g6 3. Bf4 Bg7 4. e3 d6 5. Be2 O-O",
  "moves": [
   "d4",
   "Nf6",
   "Nf3",
   "g6",
   "Bf4",
   "Bg7",
   "e3",
   "d6",
   "Be2",
   "O-O"
  ],
  "family": "London System",
  "ideas": "A system setup: Bf4, e3, Nf3, c3 forming a solid pyramid, then Bd3/Qc2/Ne5 aiming at h7. Black breaks with ...c5 and ...Qb6 pressure on b2 and d4."
 },
 {
  "eco": "A48",
  "name": "London System, with Be2",
  "pgn": "1. d4 Nf6 2. Nf3 g6 3. Bf4 Bg7 4. e3 d6 5. h3 c5 6. Be2",
  "moves": [
   "d4",
   "Nf6",
   "Nf3",
   "g6",
   "Bf4",
   "Bg7",
   "e3",
   "d6",
   "h3",
   "c5",
   "Be2"
  ],
  "family": "London System",
  "ideas": "A system setup: Bf4, e3, Nf3, c3 forming a solid pyramid, then Bd3/Qc2/Ne5 aiming at h7. Black breaks with ...c5 and ...Qb6 pressure on b2 and d4."
 },
 {
  "eco": "A54",
  "name": "Old Indian Defense: Tartakower-Indian",
  "pgn": "1. d4 Nf6 2. c4 d6 3. Nf3 Bg4",
  "moves": [
   "d4",
   "Nf6",
   "c4",
   "d6",
   "Nf3",
   "Bg4"
  ],
  "family": "Old Indian Defense",
  "ideas": "...d6, ...e5 and ...Nbd7 form a solid King's-Indian-like structure without the fianchetto, breaking with ...c6 or ...exd4."
 },
 {
  "eco": "A54",
  "name": "Old Indian Defense: Two Knights Variation",
  "pgn": "1. d4 Nf6 2. c4 d6 3. Nc3 e5 4. Nf3",
  "moves": [
   "d4",
   "Nf6",
   "c4",
   "d6",
   "Nc3",
   "e5",
   "Nf3"
  ],
  "family": "Old Indian Defense",
  "ideas": "...d6, ...e5 and ...Nbd7 form a solid King's-Indian-like structure without the fianchetto, breaking with ...c6 or ...exd4."
 },
 {
  "eco": "A55",
  "name": "Old Indian Defense: Normal Variation",
  "pgn": "1. d4 Nf6 2. c4 d6 3. Nc3 Nbd7 4. e4 e5 5. Nf3",
  "moves": [
   "d4",
   "Nf6",
   "c4",
   "d6",
   "Nc3",
   "Nbd7",
   "e4",
   "e5",
   "Nf3"
  ],
  "family": "Old Indian Defense",
  "ideas": "...d6, ...e5 and ...Nbd7 form a solid King's-Indian-like structure without the fianchetto, breaking with ...c6 or ...exd4."
 },
 {
  "eco": "A56",
  "name": "Benoni Defense: King's Indian System",
  "pgn": "1. d4 Nf6 2. c4 c5 3. d5 e5 4. Nc3 d6 5. e4 g6",
  "moves": [
   "d4",
   "Nf6",
   "c4",
   "c5",
   "d5",
   "e5",
   "Nc3",
   "d6",
   "e4",
   "g6"
  ],
  "family": "Benoni Defense",
  "ideas": "After ...c5 and ...d6, White's d5 pawn is a space wedge. Black plays for the queenside majority and ...b5 break; White attacks with e4-f4 on the kingside."
 },
 {
  "eco": "A57",
  "name": "Benko Gambit Declined: Main Line",
  "pgn": "1. d4 Nf6 2. c4 c5 3. d5 b5 4. Nf3",
  "moves": [
   "d4",
   "Nf6",
   "c4",
   "c5",
   "d5",
   "b5",
   "Nf3"
  ],
  "family": "Benko Gambit",
  "ideas": "Black sacrifices a pawn with ...b5 and ...a6 to open the a- and b-files for lasting rook and queen pressure on the queenside."
 },
 {
  "eco": "A57",
  "name": "Benko Gambit Declined: Pseudo-Sämisch",
  "pgn": "1. d4 Nf6 2. c4 c5 3. d5 b5 4. f3",
  "moves": [
   "d4",
   "Nf6",
   "c4",
   "c5",
   "d5",
   "b5",
   "f3"
  ],
  "family": "Benko Gambit",
  "ideas": "Black sacrifices a pawn with ...b5 and ...a6 to open the a- and b-files for lasting rook and queen pressure on the queenside."
 },
 {
  "eco": "A57",
  "name": "Benko Gambit Accepted: Modern Variation",
  "pgn": "1. d4 Nf6 2. c4 c5 3. d5 b5 4. cxb5 a6 5. e3",
  "moves": [
   "d4",
   "Nf6",
   "c4",
   "c5",
   "d5",
   "b5",
   "cxb5",
   "a6",
   "e3"
  ],
  "family": "Benko Gambit",
  "ideas": "Black sacrifices a pawn with ...b5 and ...a6 to open the a- and b-files for lasting rook and queen pressure on the queenside."
 },
 {
  "eco": "A57",
  "name": "Benko Gambit: Zaitsev System",
  "pgn": "1. d4 Nf6 2. c4 c5 3. d5 b5 4. cxb5 a6 5. Nc3",
  "moves": [
   "d4",
   "Nf6",
   "c4",
   "c5",
   "d5",
   "b5",
   "cxb5",
   "a6",
   "Nc3"
  ],
  "family": "Benko Gambit",
  "ideas": "Black sacrifices a pawn with ...b5 and ...a6 to open the a- and b-files for lasting rook and queen pressure on the queenside."
 },
 {
  "eco": "A59",
  "name": "Benko Gambit Accepted: Yugoslav",
  "pgn": "1. d4 Nf6 2. c4 c5 3. d5 b5 4. cxb5 a6 5. bxa6 Bxa6 6. Nc3 d6 7. e4",
  "moves": [
   "d4",
   "Nf6",
   "c4",
   "c5",
   "d5",
   "b5",
   "cxb5",
   "a6",
   "bxa6",
   "Bxa6",
   "Nc3",
   "d6",
   "e4"
  ],
  "family": "Benko Gambit",
  "ideas": "Black sacrifices a pawn with ...b5 and ...a6 to open the a- and b-files for lasting rook and queen pressure on the queenside."
 },
 {
  "eco": "A60",
  "name": "Benoni Defense: Modern Variation",
  "pgn": "1. d4 Nf6 2. c4 c5 3. d5 e6",
  "moves": [
   "d4",
   "Nf6",
   "c4",
   "c5",
   "d5",
   "e6"
  ],
  "family": "Benoni Defense",
  "ideas": "After ...c5 and ...d6, White's d5 pawn is a space wedge. Black plays for the queenside majority and ...b5 break; White attacks with e4-f4 on the kingside."
 },
 {
  "eco": "A61",
  "name": "Benoni Defense",
  "pgn": "1. d4 Nf6 2. c4 e6 3. Nf3 c5 4. d5 exd5 5. cxd5 d6 6. Nc3 g6",
  "moves": [
   "d4",
   "Nf6",
   "c4",
   "e6",
   "Nf3",
   "c5",
   "d5",
   "exd5",
   "cxd5",
   "d6",
   "Nc3",
   "g6"
  ],
  "family": "Benoni Defense",
  "ideas": "After ...c5 and ...d6, White's d5 pawn is a space wedge. Black plays for the queenside majority and ...b5 break; White attacks with e4-f4 on the kingside."
 },
 {
  "eco": "A61",
  "name": "Benoni Defense: Fianchetto Variation",
  "pgn": "1. d4 Nf6 2. c4 e6 3. Nf3 c5 4. d5 exd5 5. cxd5 d6 6. Nc3 g6 7. g3",
  "moves": [
   "d4",
   "Nf6",
   "c4",
   "e6",
   "Nf3",
   "c5",
   "d5",
   "exd5",
   "cxd5",
   "d6",
   "Nc3",
   "g6",
   "g3"
  ],
  "family": "Benoni Defense",
  "ideas": "After ...c5 and ...d6, White's d5 pawn is a space wedge. Black plays for the queenside majority and ...b5 break; White attacks with e4-f4 on the kingside. The fianchettoed bishop pressures the long diagonal and supports central breaks."
 },
 {
  "eco": "A61",
  "name": "Benoni Defense: Uhlmann Variation",
  "pgn": "1. d4 Nf6 2. c4 e6 3. Nf3 c5 4. d5 exd5 5. cxd5 d6 6. Nc3 g6 7. Bg5",
  "moves": [
   "d4",
   "Nf6",
   "c4",
   "e6",
   "Nf3",
   "c5",
   "d5",
   "exd5",
   "cxd5",
   "d6",
   "Nc3",
   "g6",
   "Bg5"
  ],
  "family": "Benoni Defense",
  "ideas": "After ...c5 and ...d6, White's d5 pawn is a space wedge. Black plays for the queenside majority and ...b5 break; White attacks with e4-f4 on the kingside."
 },
 {
  "eco": "A65",
  "name": "Benoni Defense: King's Pawn Line",
  "pgn": "1. d4 Nf6 2. c4 c5 3. d5 e6 4. Nc3 exd5 5. cxd5 d6 6. e4",
  "moves": [
   "d4",
   "Nf6",
   "c4",
   "c5",
   "d5",
   "e6",
   "Nc3",
   "exd5",
   "cxd5",
   "d6",
   "e4"
  ],
  "family": "Benoni Defense",
  "ideas": "After ...c5 and ...d6, White's d5 pawn is a space wedge. Black plays for the queenside majority and ...b5 break; White attacks with e4-f4 on the kingside."
 },
 {
  "eco": "A70",
  "name": "Benoni Defense: Classical Variation",
  "pgn": "1. d4 Nf6 2. c4 e6 3. Nf3 c5 4. d5 exd5 5. cxd5 d6 6. Nc3 g6 7. e4",
  "moves": [
   "d4",
   "Nf6",
   "c4",
   "e6",
   "Nf3",
   "c5",
   "d5",
   "exd5",
   "cxd5",
   "d6",
   "Nc3",
   "g6",
   "e4"
  ],
  "family": "Benoni Defense",
  "ideas": "After ...c5 and ...d6, White's d5 pawn is a space wedge. Black plays for the queenside majority and ...b5 break; White attacks with e4-f4 on the kingside."
 },
 {
  "eco": "A81",
  "name": "Dutch Defense: Semi-Leningrad Variation",
  "pgn": "1. d4 f5 2. g3 Nf6 3. Bg2 g6",
  "moves": [
   "d4",
   "f5",
   "g3",
   "Nf6",
   "Bg2",
   "g6"
  ],
  "family": "Dutch Defense",
  "ideas": "...f5 grabs e4 and offers kingside attacking chances, at the cost of e6 and dark-square weaknesses. Leningrad fianchetto and Stonewall setups are the main structures."
 },
 {
  "eco": "A81",
  "name": "Dutch Defense: Blackburne Variation",
  "pgn": "1. d4 f5 2. g3 Nf6 3. Bg2 e6 4. Nh3",
  "moves": [
   "d4",
   "f5",
   "g3",
   "Nf6",
   "Bg2",
   "e6",
   "Nh3"
  ],
  "family": "Dutch Defense",
  "ideas": "...f5 grabs e4 and offers kingside attacking chances, at the cost of e6 and dark-square weaknesses. Leningrad fianchetto and Stonewall setups are the main structures."
 },
 {
  "eco": "A81",
  "name": "Dutch Defense: Leningrad, Basman System",
  "pgn": "1. d4 f5 2. g3 c6 3. Bg2 g6 4. Nf3 Bg7 5. O-O Nh6",
  "moves": [
   "d4",
   "f5",
   "g3",
   "c6",
   "Bg2",
   "g6",
   "Nf3",
   "Bg7",
   "O-O",
   "Nh6"
  ],
  "family": "Dutch Defense",
  "ideas": "...f5 grabs e4 and offers kingside attacking chances, at the cost of e6 and dark-square weaknesses. Leningrad fianchetto and Stonewall setups are the main structures."
 },
 {
  "eco": "A83",
  "name": "Dutch Defense: Staunton Gambit",
  "pgn": "1. d4 f5 2. e4 fxe4 3. Nc3 Nf6 4. Bg5",
  "moves": [
   "d4",
   "f5",
   "e4",
   "fxe4",
   "Nc3",
   "Nf6",
   "Bg5"
  ],
  "family": "Dutch Defense",
  "ideas": "...f5 grabs e4 and offers kingside attacking chances, at the cost of e6 and dark-square weaknesses. Leningrad fianchetto and Stonewall setups are the main structures. A pawn is offered for development and open lines; the accepting side must return it or defend accurately."
 },
 {
  "eco": "A86",
  "name": "Dutch Defense: Hort-Antoshin System",
  "pgn": "1. d4 f5 2. c4 Nf6 3. g3 d6 4. Bg2 c6 5. Nc3 Qc7",
  "moves": [
   "d4",
   "f5",
   "c4",
   "Nf6",
   "g3",
   "d6",
   "Bg2",
   "c6",
   "Nc3",
   "Qc7"
  ],
  "family": "Dutch Defense",
  "ideas": "...f5 grabs e4 and offers kingside attacking chances, at the cost of e6 and dark-square weaknesses. Leningrad fianchetto and Stonewall setups are the main structures."
 },
 {
  "eco": "A87",
  "name": "Dutch Defense: Leningrad Variation",
  "pgn": "1. d4 f5 2. c4 Nf6 3. g3 g6 4. Bg2 Bg7 5. Nf3",
  "moves": [
   "d4",
   "f5",
   "c4",
   "Nf6",
   "g3",
   "g6",
   "Bg2",
   "Bg7",
   "Nf3"
  ],
  "family": "Dutch Defense",
  "ideas": "...f5 grabs e4 and offers kingside attacking chances, at the cost of e6 and dark-square weaknesses. Leningrad fianchetto and Stonewall setups are the main structures."
 },
 {
  "eco": "A90",
  "name": "Dutch Defense: Stonewall Variation, Modern Variation",
  "pgn": "1. d4 f5 2. c4 e6 3. Nf3 Nf6 4. g3 c6 5. Bg2 d5 6. O-O Bd6",
  "moves": [
   "d4",
   "f5",
   "c4",
   "e6",
   "Nf3",
   "Nf6",
   "g3",
   "c6",
   "Bg2",
   "d5",
   "O-O",
   "Bd6"
  ],
  "family": "Dutch Defense",
  "ideas": "...f5 grabs e4 and offers kingside attacking chances, at the cost of e6 and dark-square weaknesses. Leningrad fianchetto and Stonewall setups are the main structures."
 },
 {
  "eco": "A91",
  "name": "Dutch Defense: Classical Variation, Blackburne Attack",
  "pgn": "1. d4 f5 2. c4 Nf6 3. g3 e6 4. Bg2 Be7 5. Nh3",
  "moves": [
   "d4",
   "f5",
   "c4",
   "Nf6",
   "g3",
   "e6",
   "Bg2",
   "Be7",
   "Nh3"
  ],
  "family": "Dutch Defense",
  "ideas": "...f5 grabs e4 and offers kingside attacking chances, at the cost of e6 and dark-square weaknesses. Leningrad fianchetto and Stonewall setups are the main structures."
 },
 {
  "eco": "A92",
  "name": "Dutch Defense: Classical Variation",
  "pgn": "1. d4 f5 2. c4 Nf6 3. g3 e6 4. Bg2 Be7 5. Nf3 O-O",
  "moves": [
   "d4",
   "f5",
   "c4",
   "Nf6",
   "g3",
   "e6",
   "Bg2",
   "Be7",
   "Nf3",
   "O-O"
  ],
  "family": "Dutch Defense",
  "ideas": "...f5 grabs e4 and offers kingside attacking chances, at the cost of e6 and dark-square weaknesses. Leningrad fianchetto and Stonewall setups are the main structures."
 },
 {
  "eco": "A92",
  "name": "Dutch Defense: Stonewall Variation",
  "pgn": "1. d4 f5 2. c4 Nf6 3. g3 e6 4. Bg2 Be7 5. Nf3 O-O 6. O-O d5",
  "moves": [
   "d4",
   "f5",
   "c4",
   "Nf6",
   "g3",
   "e6",
   "Bg2",
   "Be7",
   "Nf3",
   "O-O",
   "O-O",
   "d5"
  ],
  "family": "Dutch Defense",
  "ideas": "...f5 grabs e4 and offers kingside attacking chances, at the cost of e6 and dark-square weaknesses. Leningrad fianchetto and Stonewall setups are the main structures."
 },
 {
  "eco": "B00",
  "name": "Owen Defense: Guatemala Defense",
  "pgn": "1. e4 b6 2. d4 Ba6",
  "moves": [
   "e4",
   "b6",
   "d4",
   "Ba6"
  ],
  "family": "Owen Defense",
  "ideas": "...b6 and ...Bb7 pressure e4 along the long diagonal. White answers with a broad d4/c4 centre and space."
 },
 {
  "eco": "B00",
  "name": "Owen Defense: Hekili-Loa Gambit",
  "pgn": "1. e4 b6 2. d4 c5 3. dxc5 Nc6",
  "moves": [
   "e4",
   "b6",
   "d4",
   "c5",
   "dxc5",
   "Nc6"
  ],
  "family": "Owen Defense",
  "ideas": "...b6 and ...Bb7 pressure e4 along the long diagonal. White answers with a broad d4/c4 centre and space. A pawn is offered for development and open lines; the accepting side must return it or defend accurately."
 },
 {
  "eco": "B00",
  "name": "Owen Defense: Unicorn Variation",
  "pgn": "1. e4 f6 2. d4 b6 3. c4 Bb7",
  "moves": [
   "e4",
   "f6",
   "d4",
   "b6",
   "c4",
   "Bb7"
  ],
  "family": "Owen Defense",
  "ideas": "...b6 and ...Bb7 pressure e4 along the long diagonal. White answers with a broad d4/c4 centre and space."
 },
 {
  "eco": "B00",
  "name": "Owen Defense: Wind Gambit",
  "pgn": "1. e4 b6 2. d4 Bb7 3. f3 e5",
  "moves": [
   "e4",
   "b6",
   "d4",
   "Bb7",
   "f3",
   "e5"
  ],
  "family": "Owen Defense",
  "ideas": "...b6 and ...Bb7 pressure e4 along the long diagonal. White answers with a broad d4/c4 centre and space. A pawn is offered for development and open lines; the accepting side must return it or defend accurately."
 },
 {
  "eco": "B00",
  "name": "Owen Defense: Matovinsky Gambit",
  "pgn": "1. e4 b6 2. d4 Bb7 3. Bd3 f5 4. exf5 Bxg2 5. Qh5+ g6",
  "moves": [
   "e4",
   "b6",
   "d4",
   "Bb7",
   "Bd3",
   "f5",
   "exf5",
   "Bxg2",
   "Qh5+",
   "g6"
  ],
  "family": "Owen Defense",
  "ideas": "...b6 and ...Bb7 pressure e4 along the long diagonal. White answers with a broad d4/c4 centre and space. A pawn is offered for development and open lines; the accepting side must return it or defend accurately."
 },
 {
  "eco": "B01",
  "name": "Scandinavian Defense: Blackburne Gambit",
  "pgn": "1. e4 d5 2. exd5 c6 3. dxc6 Nxc6",
  "moves": [
   "e4",
   "d5",
   "exd5",
   "c6",
   "dxc6",
   "Nxc6"
  ],
  "family": "Scandinavian Defense",
  "ideas": "Early ...d5 forces an exchange and a queen sortie to a5 or d6. Black develops freely while White gains tempo and a centre. A pawn is offered for development and open lines; the accepting side must return it or defend accurately."
 },
 {
  "eco": "B01",
  "name": "Scandinavian Defense: Main Line",
  "pgn": "1. e4 d5 2. exd5 Qxd5 3. Nc3 Qa5",
  "moves": [
   "e4",
   "d5",
   "exd5",
   "Qxd5",
   "Nc3",
   "Qa5"
  ],
  "family": "Scandinavian Defense",
  "ideas": "Early ...d5 forces an exchange and a queen sortie to a5 or d6. Black develops freely while White gains tempo and a centre."
 },
 {
  "eco": "B01",
  "name": "Scandinavian Defense: Marshall Variation",
  "pgn": "1. e4 d5 2. exd5 Nf6 3. d4 Nxd5",
  "moves": [
   "e4",
   "d5",
   "exd5",
   "Nf6",
   "d4",
   "Nxd5"
  ],
  "family": "Scandinavian Defense",
  "ideas": "Early ...d5 forces an exchange and a queen sortie to a5 or d6. Black develops freely while White gains tempo and a centre."
 },
 {
  "eco": "B01",
  "name": "Scandinavian Defense: Panov Transfer",
  "pgn": "1. e4 d5 2. exd5 Nf6 3. c4 c6",
  "moves": [
   "e4",
   "d5",
   "exd5",
   "Nf6",
   "c4",
   "c6"
  ],
  "family": "Scandinavian Defense",
  "ideas": "Early ...d5 forces an exchange and a queen sortie to a5 or d6. Black develops freely while White gains tempo and a centre."
 },
 {
  "eco": "B01",
  "name": "Scandinavian Defense: Portuguese Gambit",
  "pgn": "1. e4 d5 2. exd5 Nf6 3. d4 Bg4",
  "moves": [
   "e4",
   "d5",
   "exd5",
   "Nf6",
   "d4",
   "Bg4"
  ],
  "family": "Scandinavian Defense",
  "ideas": "Early ...d5 forces an exchange and a queen sortie to a5 or d6. Black develops freely while White gains tempo and a centre. A pawn is offered for development and open lines; the accepting side must return it or defend accurately."
 },
 {
  "eco": "B01",
  "name": "Scandinavian Defense: Modern Variation, Gipslis Variation",
  "pgn": "1. e4 d5 2. exd5 Nf6 3. d4 Nxd5 4. Nf3 Bg4",
  "moves": [
   "e4",
   "d5",
   "exd5",
   "Nf6",
   "d4",
   "Nxd5",
   "Nf3",
   "Bg4"
  ],
  "family": "Scandinavian Defense",
  "ideas": "Early ...d5 forces an exchange and a queen sortie to a5 or d6. Black develops freely while White gains tempo and a centre."
 },
 {
  "eco": "B01",
  "name": "Scandinavian Defense: Classical Variation",
  "pgn": "1. e4 d5 2. exd5 Qxd5 3. Nc3 Qa5 4. d4 Nf6 5. Nf3 Bf5",
  "moves": [
   "e4",
   "d5",
   "exd5",
   "Qxd5",
   "Nc3",
   "Qa5",
   "d4",
   "Nf6",
   "Nf3",
   "Bf5"
  ],
  "family": "Scandinavian Defense",
  "ideas": "Early ...d5 forces an exchange and a queen sortie to a5 or d6. Black develops freely while White gains tempo and a centre."
 },
 {
  "eco": "B01",
  "name": "Scandinavian Defense: Lasker Variation",
  "pgn": "1. e4 d5 2. exd5 Qxd5 3. Nc3 Qa5 4. d4 Nf6 5. Nf3 Bg4 6. h3",
  "moves": [
   "e4",
   "d5",
   "exd5",
   "Qxd5",
   "Nc3",
   "Qa5",
   "d4",
   "Nf6",
   "Nf3",
   "Bg4",
   "h3"
  ],
  "family": "Scandinavian Defense",
  "ideas": "Early ...d5 forces an exchange and a queen sortie to a5 or d6. Black develops freely while White gains tempo and a centre."
 },
 {
  "eco": "B02",
  "name": "Alekhine Defense: Normal Variation",
  "pgn": "1. e4 Nf6 2. e5 Nd5",
  "moves": [
   "e4",
   "Nf6",
   "e5",
   "Nd5"
  ],
  "family": "Alekhine Defense",
  "ideas": "Black provokes e5, then attacks the overextended centre with ...d6 and ...c5 while the knight tours to safety."
 },
 {
  "eco": "B02",
  "name": "Alekhine Defense: Sämisch Attack",
  "pgn": "1. e4 Nf6 2. e5 Nd5 3. Nc3",
  "moves": [
   "e4",
   "Nf6",
   "e5",
   "Nd5",
   "Nc3"
  ],
  "family": "Alekhine Defense",
  "ideas": "Black provokes e5, then attacks the overextended centre with ...d6 and ...c5 while the knight tours to safety."
 },
 {
  "eco": "B02",
  "name": "Alekhine Defense: Two Pawns Attack, Mikenas Variation",
  "pgn": "1. e4 Nf6 2. e5 Nd5 3. c4 Nb6 4. c5 Nd5 5. Bc4 e6 6. Nc3 d6",
  "moves": [
   "e4",
   "Nf6",
   "e5",
   "Nd5",
   "c4",
   "Nb6",
   "c5",
   "Nd5",
   "Bc4",
   "e6",
   "Nc3",
   "d6"
  ],
  "family": "Alekhine Defense",
  "ideas": "Black provokes e5, then attacks the overextended centre with ...d6 and ...c5 while the knight tours to safety."
 },
 {
  "eco": "B03",
  "name": "Alekhine Defense",
  "pgn": "1. e4 Nf6 2. e5 Nd5 3. d4 d6 4. c4",
  "moves": [
   "e4",
   "Nf6",
   "e5",
   "Nd5",
   "d4",
   "d6",
   "c4"
  ],
  "family": "Alekhine Defense",
  "ideas": "Black provokes e5, then attacks the overextended centre with ...d6 and ...c5 while the knight tours to safety."
 },
 {
  "eco": "B03",
  "name": "Alekhine Defense: Exchange Variation",
  "pgn": "1. e4 Nf6 2. e5 Nd5 3. d4 d6 4. c4 Nb6 5. exd6",
  "moves": [
   "e4",
   "Nf6",
   "e5",
   "Nd5",
   "d4",
   "d6",
   "c4",
   "Nb6",
   "exd6"
  ],
  "family": "Alekhine Defense",
  "ideas": "Black provokes e5, then attacks the overextended centre with ...d6 and ...c5 while the knight tours to safety. The early exchange clarifies the pawn structure; play for the resulting majority and outposts."
 },
 {
  "eco": "B03",
  "name": "Alekhine Defense: Four Pawns Attack",
  "pgn": "1. e4 Nf6 2. e5 Nd5 3. d4 d6 4. c4 Nb6 5. f4",
  "moves": [
   "e4",
   "Nf6",
   "e5",
   "Nd5",
   "d4",
   "d6",
   "c4",
   "Nb6",
   "f4"
  ],
  "family": "Alekhine Defense",
  "ideas": "Black provokes e5, then attacks the overextended centre with ...d6 and ...c5 while the knight tours to safety."
 },
 {
  "eco": "B03",
  "name": "Alekhine Defense: Modern Variation, Alekhine Gambit",
  "pgn": "1. e4 Nf6 2. e5 Nd5 3. d4 d6 4. c4 Nb6 5. Nf3 Bg4 6. Be2",
  "moves": [
   "e4",
   "Nf6",
   "e5",
   "Nd5",
   "d4",
   "d6",
   "c4",
   "Nb6",
   "Nf3",
   "Bg4",
   "Be2"
  ],
  "family": "Alekhine Defense",
  "ideas": "Black provokes e5, then attacks the overextended centre with ...d6 and ...c5 while the knight tours to safety. A pawn is offered for development and open lines; the accepting side must return it or defend accurately."
 },
 {
  "eco": "B04",
  "name": "Alekhine Defense: Modern Variation",
  "pgn": "1. e4 Nf6 2. e5 Nd5 3. d4 d6 4. Nf3",
  "moves": [
   "e4",
   "Nf6",
   "e5",
   "Nd5",
   "d4",
   "d6",
   "Nf3"
  ],
  "family": "Alekhine Defense",
  "ideas": "Black provokes e5, then attacks the overextended centre with ...d6 and ...c5 while the knight tours to safety."
 },
 {
  "eco": "B06",
  "name": "Modern Defense: Pseudo-Austrian Attack",
  "pgn": "1. e4 g6 2. d4 Bg7 3. Nc3 d6 4. f4",
  "moves": [
   "e4",
   "g6",
   "d4",
   "Bg7",
   "Nc3",
   "d6",
   "f4"
  ],
  "family": "Modern Defense",
  "ideas": "...g6 and ...Bg7 with delayed ...Nf6 keep options open. Black counters the centre with ...c5 or ...e5 and often transposes to Pirc structures."
 },
 {
  "eco": "B06",
  "name": "Modern Defense: Two Knights Variation",
  "pgn": "1. e4 g6 2. d4 Bg7 3. Nc3 d6 4. Nf3",
  "moves": [
   "e4",
   "g6",
   "d4",
   "Bg7",
   "Nc3",
   "d6",
   "Nf3"
  ],
  "family": "Modern Defense",
  "ideas": "...g6 and ...Bg7 with delayed ...Nf6 keep options open. Black counters the centre with ...c5 or ...e5 and often transposes to Pirc structures."
 },
 {
  "eco": "B06",
  "name": "Modern Defense: Dunworthy Variation",
  "pgn": "1. e4 g6 2. d4 Bg7 3. c4 d5 4. exd5 c6 5. dxc6 Bxd4",
  "moves": [
   "e4",
   "g6",
   "d4",
   "Bg7",
   "c4",
   "d5",
   "exd5",
   "c6",
   "dxc6",
   "Bxd4"
  ],
  "family": "Modern Defense",
  "ideas": "...g6 and ...Bg7 with delayed ...Nf6 keep options open. Black counters the centre with ...c5 or ...e5 and often transposes to Pirc structures."
 },
 {
  "eco": "B06",
  "name": "Modern Defense: Gurgenidze Defense",
  "pgn": "1. e4 g6 2. d4 Bg7 3. Nc3 c6 4. f4 d5 5. e5 h5",
  "moves": [
   "e4",
   "g6",
   "d4",
   "Bg7",
   "Nc3",
   "c6",
   "f4",
   "d5",
   "e5",
   "h5"
  ],
  "family": "Modern Defense",
  "ideas": "...g6 and ...Bg7 with delayed ...Nf6 keep options open. Black counters the centre with ...c5 or ...e5 and often transposes to Pirc structures."
 },
 {
  "eco": "B07",
  "name": "Pirc Defense",
  "pgn": "1. e4 d6 2. d4 Nf6 3. Nc3 g6",
  "moves": [
   "e4",
   "d6",
   "d4",
   "Nf6",
   "Nc3",
   "g6"
  ],
  "family": "Pirc Defense",
  "ideas": "Hypermodern ...d6, ...Nf6, ...g6 and ...Bg7 concede the centre, then break with ...e5 or ...c5. White can storm with the Austrian f4."
 },
 {
  "eco": "B07",
  "name": "Pirc Defense: Sveshnikov System",
  "pgn": "1. e4 d6 2. d4 Nf6 3. Nc3 g6 4. g3",
  "moves": [
   "e4",
   "d6",
   "d4",
   "Nf6",
   "Nc3",
   "g6",
   "g3"
  ],
  "family": "Pirc Defense",
  "ideas": "Hypermodern ...d6, ...Nf6, ...g6 and ...Bg7 concede the centre, then break with ...e5 or ...c5. White can storm with the Austrian f4."
 },
 {
  "eco": "B07",
  "name": "Pirc Defense: 150 Attack",
  "pgn": "1. e4 d6 2. d4 Nf6 3. Nc3 g6 4. Be3 c6 5. Qd2",
  "moves": [
   "e4",
   "d6",
   "d4",
   "Nf6",
   "Nc3",
   "g6",
   "Be3",
   "c6",
   "Qd2"
  ],
  "family": "Pirc Defense",
  "ideas": "Hypermodern ...d6, ...Nf6, ...g6 and ...Bg7 concede the centre, then break with ...e5 or ...c5. White can storm with the Austrian f4."
 },
 {
  "eco": "B07",
  "name": "Pirc Defense: 150 Attack, Sveshnikov-Jansa Attack",
  "pgn": "1. e4 d6 2. d4 Nf6 3. Nc3 g6 4. Be3 c6 5. h3",
  "moves": [
   "e4",
   "d6",
   "d4",
   "Nf6",
   "Nc3",
   "g6",
   "Be3",
   "c6",
   "h3"
  ],
  "family": "Pirc Defense",
  "ideas": "Hypermodern ...d6, ...Nf6, ...g6 and ...Bg7 concede the centre, then break with ...e5 or ...c5. White can storm with the Austrian f4."
 },
 {
  "eco": "B08",
  "name": "Pirc Defense: Classical Variation",
  "pgn": "1. e4 d6 2. d4 Nf6 3. Nc3 g6 4. Nf3 Bg7",
  "moves": [
   "e4",
   "d6",
   "d4",
   "Nf6",
   "Nc3",
   "g6",
   "Nf3",
   "Bg7"
  ],
  "family": "Pirc Defense",
  "ideas": "Hypermodern ...d6, ...Nf6, ...g6 and ...Bg7 concede the centre, then break with ...e5 or ...c5. White can storm with the Austrian f4."
 },
 {
  "eco": "B09",
  "name": "Pirc Defense: Austrian Attack, Ljubojevic Variation",
  "pgn": "1. e4 d6 2. d4 Nf6 3. Nc3 g6 4. f4 Bg7 5. Bc4",
  "moves": [
   "e4",
   "d6",
   "d4",
   "Nf6",
   "Nc3",
   "g6",
   "f4",
   "Bg7",
   "Bc4"
  ],
  "family": "Pirc Defense",
  "ideas": "Hypermodern ...d6, ...Nf6, ...g6 and ...Bg7 concede the centre, then break with ...e5 or ...c5. White can storm with the Austrian f4."
 },
 {
  "eco": "B09",
  "name": "Pirc Defense: Austrian Attack",
  "pgn": "1. e4 d6 2. d4 Nf6 3. Nc3 g6 4. f4 Bg7 5. Nf3 O-O",
  "moves": [
   "e4",
   "d6",
   "d4",
   "Nf6",
   "Nc3",
   "g6",
   "f4",
   "Bg7",
   "Nf3",
   "O-O"
  ],
  "family": "Pirc Defense",
  "ideas": "Hypermodern ...d6, ...Nf6, ...g6 and ...Bg7 concede the centre, then break with ...e5 or ...c5. White can storm with the Austrian f4."
 },
 {
  "eco": "B10",
  "name": "Caro-Kann Defense: Two Knights Attack",
  "pgn": "1. e4 c6 2. Nc3 d5 3. Nf3",
  "moves": [
   "e4",
   "c6",
   "Nc3",
   "d5",
   "Nf3"
  ],
  "family": "Caro-Kann Defense",
  "ideas": "Solid ...c6 and ...d5, with Black developing the light-squared bishop outside the chain before ...e6. White plays for space and attack, or an isolated-queen-pawn structure with the Panov."
 },
 {
  "eco": "B10",
  "name": "Caro-Kann Defense: Accelerated Panov Attack, Modern Variation",
  "pgn": "1. e4 c6 2. c4 d5 3. exd5 cxd5 4. cxd5 Nf6",
  "moves": [
   "e4",
   "c6",
   "c4",
   "d5",
   "exd5",
   "cxd5",
   "cxd5",
   "Nf6"
  ],
  "family": "Caro-Kann Defense",
  "ideas": "Solid ...c6 and ...d5, with Black developing the light-squared bishop outside the chain before ...e6. White plays for space and attack, or an isolated-queen-pawn structure with the Panov."
 },
 {
  "eco": "B10",
  "name": "Caro-Kann Defense: Accelerated Panov Attack, Pseudo-Scandinavian",
  "pgn": "1. e4 c6 2. c4 d5 3. exd5 cxd5 4. cxd5 Qxd5",
  "moves": [
   "e4",
   "c6",
   "c4",
   "d5",
   "exd5",
   "cxd5",
   "cxd5",
   "Qxd5"
  ],
  "family": "Caro-Kann Defense",
  "ideas": "Solid ...c6 and ...d5, with Black developing the light-squared bishop outside the chain before ...e6. White plays for space and attack, or an isolated-queen-pawn structure with the Panov."
 },
 {
  "eco": "B12",
  "name": "Caro-Kann Defense: Modern Variation",
  "pgn": "1. e4 c6 2. d4 d5 3. Nd2",
  "moves": [
   "e4",
   "c6",
   "d4",
   "d5",
   "Nd2"
  ],
  "family": "Caro-Kann Defense",
  "ideas": "Solid ...c6 and ...d5, with Black developing the light-squared bishop outside the chain before ...e6. White plays for space and attack, or an isolated-queen-pawn structure with the Panov."
 },
 {
  "eco": "B12",
  "name": "Caro-Kann Defense: Advance Variation, Prins Attack",
  "pgn": "1. e4 c6 2. d4 d5 3. e5 Bf5 4. b4",
  "moves": [
   "e4",
   "c6",
   "d4",
   "d5",
   "e5",
   "Bf5",
   "b4"
  ],
  "family": "Caro-Kann Defense",
  "ideas": "Solid ...c6 and ...d5, with Black developing the light-squared bishop outside the chain before ...e6. White plays for space and attack, or an isolated-queen-pawn structure with the Panov. The advanced pawn gains space and cramps the opponent, who should challenge the chain at its base."
 },
 {
  "eco": "B12",
  "name": "Caro-Kann Defense: Advance, Short Variation",
  "pgn": "1. e4 c6 2. d4 d5 3. e5 Bf5 4. c3 e6 5. Be2",
  "moves": [
   "e4",
   "c6",
   "d4",
   "d5",
   "e5",
   "Bf5",
   "c3",
   "e6",
   "Be2"
  ],
  "family": "Caro-Kann Defense",
  "ideas": "Solid ...c6 and ...d5, with Black developing the light-squared bishop outside the chain before ...e6. White plays for space and attack, or an isolated-queen-pawn structure with the Panov. The advanced pawn gains space and cramps the opponent, who should challenge the chain at its base."
 },
 {
  "eco": "B12",
  "name": "Caro-Kann Defense: Mieses Attack, Landau Gambit",
  "pgn": "1. e4 c6 2. d4 d5 3. Bd3 Nf6 4. e5 Nfd7 5. e6",
  "moves": [
   "e4",
   "c6",
   "d4",
   "d5",
   "Bd3",
   "Nf6",
   "e5",
   "Nfd7",
   "e6"
  ],
  "family": "Caro-Kann Defense",
  "ideas": "Solid ...c6 and ...d5, with Black developing the light-squared bishop outside the chain before ...e6. White plays for space and attack, or an isolated-queen-pawn structure with the Panov."
 },
 {
  "eco": "B12",
  "name": "Caro-Kann Defense: Advance Variation, Van der Wiel Attack",
  "pgn": "1. e4 c6 2. d4 d5 3. e5 Bf5 4. Nc3 e6 5. g4 Bg6 6. Nge2 c5 7. h4",
  "moves": [
   "e4",
   "c6",
   "d4",
   "d5",
   "e5",
   "Bf5",
   "Nc3",
   "e6",
   "g4",
   "Bg6",
   "Nge2",
   "c5",
   "h4"
  ],
  "family": "Caro-Kann Defense",
  "ideas": "Solid ...c6 and ...d5, with Black developing the light-squared bishop outside the chain before ...e6. White plays for space and attack, or an isolated-queen-pawn structure with the Panov. The advanced pawn gains space and cramps the opponent, who should challenge the chain at its base."
 },
 {
  "eco": "B13",
  "name": "Caro-Kann Defense: Exchange Variation",
  "pgn": "1. e4 c6 2. d4 d5 3. exd5 cxd5 4. Nf3 Nc6",
  "moves": [
   "e4",
   "c6",
   "d4",
   "d5",
   "exd5",
   "cxd5",
   "Nf3",
   "Nc6"
  ],
  "family": "Caro-Kann Defense",
  "ideas": "Solid ...c6 and ...d5, with Black developing the light-squared bishop outside the chain before ...e6. White plays for space and attack, or an isolated-queen-pawn structure with the Panov. The early exchange clarifies the pawn structure; play for the resulting majority and outposts."
 },
 {
  "eco": "B13",
  "name": "Caro-Kann Defense: Panov Attack, Modern Defense",
  "pgn": "1. e4 c6 2. d4 d5 3. exd5 cxd5 4. c4 Nf6 5. Nc3 Nc6",
  "moves": [
   "e4",
   "c6",
   "d4",
   "d5",
   "exd5",
   "cxd5",
   "c4",
   "Nf6",
   "Nc3",
   "Nc6"
  ],
  "family": "Caro-Kann Defense",
  "ideas": "Solid ...c6 and ...d5, with Black developing the light-squared bishop outside the chain before ...e6. White plays for space and attack, or an isolated-queen-pawn structure with the Panov."
 },
 {
  "eco": "B13",
  "name": "Caro-Kann Defense: Exchange Variation, Rubinstein Variation",
  "pgn": "1. e4 c6 2. d4 d5 3. exd5 cxd5 4. Bd3 Nc6 5. c3 Nf6 6. Bf4",
  "moves": [
   "e4",
   "c6",
   "d4",
   "d5",
   "exd5",
   "cxd5",
   "Bd3",
   "Nc6",
   "c3",
   "Nf6",
   "Bf4"
  ],
  "family": "Caro-Kann Defense",
  "ideas": "Solid ...c6 and ...d5, with Black developing the light-squared bishop outside the chain before ...e6. White plays for space and attack, or an isolated-queen-pawn structure with the Panov. The early exchange clarifies the pawn structure; play for the resulting majority and outposts."
 },
 {
  "eco": "B13",
  "name": "Caro-Kann Defense: Panov-Botvinnik, Herzog Defense",
  "pgn": "1. e4 c6 2. d4 d5 3. exd5 cxd5 4. c4 Nf6 5. Nc3 Nc6 6. Bg5 dxc4 7. d5 Na5",
  "moves": [
   "e4",
   "c6",
   "d4",
   "d5",
   "exd5",
   "cxd5",
   "c4",
   "Nf6",
   "Nc3",
   "Nc6",
   "Bg5",
   "dxc4",
   "d5",
   "Na5"
  ],
  "family": "Caro-Kann Defense",
  "ideas": "Solid ...c6 and ...d5, with Black developing the light-squared bishop outside the chain before ...e6. White plays for space and attack, or an isolated-queen-pawn structure with the Panov."
 },
 {
  "eco": "B14",
  "name": "Caro-Kann Defense: Panov Attack",
  "pgn": "1. e4 c6 2. d4 d5 3. exd5 cxd5 4. c4 Nf6 5. Nc3 e6",
  "moves": [
   "e4",
   "c6",
   "d4",
   "d5",
   "exd5",
   "cxd5",
   "c4",
   "Nf6",
   "Nc3",
   "e6"
  ],
  "family": "Caro-Kann Defense",
  "ideas": "Solid ...c6 and ...d5, with Black developing the light-squared bishop outside the chain before ...e6. White plays for space and attack, or an isolated-queen-pawn structure with the Panov."
 },
 {
  "eco": "B15",
  "name": "Caro-Kann Defense",
  "pgn": "1. e4 c6 2. d4 d5 3. Nc3 dxe4",
  "moves": [
   "e4",
   "c6",
   "d4",
   "d5",
   "Nc3",
   "dxe4"
  ],
  "family": "Caro-Kann Defense",
  "ideas": "Solid ...c6 and ...d5, with Black developing the light-squared bishop outside the chain before ...e6. White plays for space and attack, or an isolated-queen-pawn structure with the Panov."
 },
 {
  "eco": "B15",
  "name": "Caro-Kann Defense: Main Line",
  "pgn": "1. e4 c6 2. d4 d5 3. Nd2 dxe4 4. Nxe4",
  "moves": [
   "e4",
   "c6",
   "d4",
   "d5",
   "Nd2",
   "dxe4",
   "Nxe4"
  ],
  "family": "Caro-Kann Defense",
  "ideas": "Solid ...c6 and ...d5, with Black developing the light-squared bishop outside the chain before ...e6. White plays for space and attack, or an isolated-queen-pawn structure with the Panov."
 },
 {
  "eco": "B15",
  "name": "Caro-Kann Defense: Tartakower Variation",
  "pgn": "1. e4 c6 2. d4 d5 3. Nc3 dxe4 4. Nxe4 Nf6 5. Nxf6+ exf6",
  "moves": [
   "e4",
   "c6",
   "d4",
   "d5",
   "Nc3",
   "dxe4",
   "Nxe4",
   "Nf6",
   "Nxf6+",
   "exf6"
  ],
  "family": "Caro-Kann Defense",
  "ideas": "Solid ...c6 and ...d5, with Black developing the light-squared bishop outside the chain before ...e6. White plays for space and attack, or an isolated-queen-pawn structure with the Panov."
 },
 {
  "eco": "B15",
  "name": "Caro-Kann Defense: Forgacs Variation",
  "pgn": "1. e4 c6 2. d4 d5 3. Nc3 dxe4 4. Nxe4 Nf6 5. Nxf6+ exf6 6. Bc4",
  "moves": [
   "e4",
   "c6",
   "d4",
   "d5",
   "Nc3",
   "dxe4",
   "Nxe4",
   "Nf6",
   "Nxf6+",
   "exf6",
   "Bc4"
  ],
  "family": "Caro-Kann Defense",
  "ideas": "Solid ...c6 and ...d5, with Black developing the light-squared bishop outside the chain before ...e6. White plays for space and attack, or an isolated-queen-pawn structure with the Panov."
 },
 {
  "eco": "B18",
  "name": "Caro-Kann Defense: Classical Variation",
  "pgn": "1. e4 c6 2. d4 d5 3. Nd2 dxe4 4. Nxe4 Bf5",
  "moves": [
   "e4",
   "c6",
   "d4",
   "d5",
   "Nd2",
   "dxe4",
   "Nxe4",
   "Bf5"
  ],
  "family": "Caro-Kann Defense",
  "ideas": "Solid ...c6 and ...d5, with Black developing the light-squared bishop outside the chain before ...e6. White plays for space and attack, or an isolated-queen-pawn structure with the Panov."
 },
 {
  "eco": "B21",
  "name": "Sicilian Defense: Smith-Morra Gambit Accepted",
  "pgn": "1. e4 c5 2. d4 cxd4 3. c3 dxc3",
  "moves": [
   "e4",
   "c5",
   "d4",
   "cxd4",
   "c3",
   "dxc3"
  ],
  "family": "Sicilian Defense",
  "ideas": "Black fights for the centre asymmetrically with ...c5. White often opens it with d4, trading a centre pawn for development and kingside chances, while Black aims for the ...d5 break and queenside counterplay."
 },
 {
  "eco": "B22",
  "name": "Sicilian Defense: Delayed Alapin Variation",
  "pgn": "1. e4 c5 2. Nf3 e6 3. c3 d5 4. exd5 Qxd5 5. d4 Nf6",
  "moves": [
   "e4",
   "c5",
   "Nf3",
   "e6",
   "c3",
   "d5",
   "exd5",
   "Qxd5",
   "d4",
   "Nf6"
  ],
  "family": "Sicilian Defense",
  "ideas": "Black fights for the centre asymmetrically with ...c5. White often opens it with d4, trading a centre pawn for development and kingside chances, while Black aims for the ...d5 break and queenside counterplay."
 },
 {
  "eco": "B22",
  "name": "Sicilian Defense: Alapin Variation, Stoltz Attack",
  "pgn": "1. e4 c5 2. c3 Nf6 3. e5 Nd5 4. Nf3 Nc6 5. Bc4 Nb6 6. Bb3",
  "moves": [
   "e4",
   "c5",
   "c3",
   "Nf6",
   "e5",
   "Nd5",
   "Nf3",
   "Nc6",
   "Bc4",
   "Nb6",
   "Bb3"
  ],
  "family": "Sicilian Defense",
  "ideas": "Black fights for the centre asymmetrically with ...c5. White often opens it with d4, trading a centre pawn for development and kingside chances, while Black aims for the ...d5 break and queenside counterplay."
 },
 {
  "eco": "B23",
  "name": "Sicilian Defense: Closed, Carlsen Variation",
  "pgn": "1. e4 c5 2. Nc3 d6 3. d4 cxd4 4. Qxd4 Nc6 5. Qd2",
  "moves": [
   "e4",
   "c5",
   "Nc3",
   "d6",
   "d4",
   "cxd4",
   "Qxd4",
   "Nc6",
   "Qd2"
  ],
  "family": "Sicilian Defense",
  "ideas": "Black fights for the centre asymmetrically with ...c5. White often opens it with d4, trading a centre pawn for development and kingside chances, while Black aims for the ...d5 break and queenside counterplay. The closed centre favours manoeuvring and wing pawn breaks over direct tactics."
 },
 {
  "eco": "B23",
  "name": "Sicilian Defense: Grand Prix Attack, Schofman Variation",
  "pgn": "1. e4 c5 2. Nc3 Nc6 3. f4 g6 4. Nf3 Bg7 5. Bc4 e6 6. f5",
  "moves": [
   "e4",
   "c5",
   "Nc3",
   "Nc6",
   "f4",
   "g6",
   "Nf3",
   "Bg7",
   "Bc4",
   "e6",
   "f5"
  ],
  "family": "Sicilian Defense",
  "ideas": "Black fights for the centre asymmetrically with ...c5. White often opens it with d4, trading a centre pawn for development and kingside chances, while Black aims for the ...d5 break and queenside counterplay."
 },
 {
  "eco": "B25",
  "name": "Sicilian Defense: Closed",
  "pgn": "1. e4 c5 2. Nc3 Nc6 3. g3 g6 4. Bg2 Bg7 5. d3 d6 6. f4",
  "moves": [
   "e4",
   "c5",
   "Nc3",
   "Nc6",
   "g3",
   "g6",
   "Bg2",
   "Bg7",
   "d3",
   "d6",
   "f4"
  ],
  "family": "Sicilian Defense",
  "ideas": "Black fights for the centre asymmetrically with ...c5. White often opens it with d4, trading a centre pawn for development and kingside chances, while Black aims for the ...d5 break and queenside counterplay. The closed centre favours manoeuvring and wing pawn breaks over direct tactics."
 },
 {
  "eco": "B31",
  "name": "Sicilian Defense: Nyezhmetdinov-Rossolimo Attack, Gurgenidze Variation",
  "pgn": "1. e4 c5 2. Nf3 Nc6 3. Bb5 g6 4. O-O Bg7 5. Re1 e5 6. b4",
  "moves": [
   "e4",
   "c5",
   "Nf3",
   "Nc6",
   "Bb5",
   "g6",
   "O-O",
   "Bg7",
   "Re1",
   "e5",
   "b4"
  ],
  "family": "Sicilian Defense",
  "ideas": "Black fights for the centre asymmetrically with ...c5. White often opens it with d4, trading a centre pawn for development and kingside chances, while Black aims for the ...d5 break and queenside counterplay."
 },
 {
  "eco": "B32",
  "name": "Sicilian Defense: Accelerated Dragon",
  "pgn": "1. e4 c5 2. Nf3 Nc6 3. d4 cxd4 4. Nxd4 g6",
  "moves": [
   "e4",
   "c5",
   "Nf3",
   "Nc6",
   "d4",
   "cxd4",
   "Nxd4",
   "g6"
  ],
  "family": "Sicilian Defense",
  "ideas": "Black fights for the centre asymmetrically with ...c5. White often opens it with d4, trading a centre pawn for development and kingside chances, while Black aims for the ...d5 break and queenside counterplay."
 },
 {
  "eco": "B32",
  "name": "Sicilian Defense: Kalashnikov Variation",
  "pgn": "1. e4 c5 2. Nf3 Nc6 3. d4 cxd4 4. Nxd4 e5 5. Nb5 d6",
  "moves": [
   "e4",
   "c5",
   "Nf3",
   "Nc6",
   "d4",
   "cxd4",
   "Nxd4",
   "e5",
   "Nb5",
   "d6"
  ],
  "family": "Sicilian Defense",
  "ideas": "Black fights for the centre asymmetrically with ...c5. White often opens it with d4, trading a centre pawn for development and kingside chances, while Black aims for the ...d5 break and queenside counterplay."
 },
 {
  "eco": "B33",
  "name": "Sicilian Defense: Open",
  "pgn": "1. e4 c5 2. Nf3 Nc6 3. d4 cxd4 4. Nxd4 Nf6",
  "moves": [
   "e4",
   "c5",
   "Nf3",
   "Nc6",
   "d4",
   "cxd4",
   "Nxd4",
   "Nf6"
  ],
  "family": "Sicilian Defense",
  "ideas": "Black fights for the centre asymmetrically with ...c5. White often opens it with d4, trading a centre pawn for development and kingside chances, while Black aims for the ...d5 break and queenside counterplay."
 },
 {
  "eco": "B33",
  "name": "Sicilian Defense: Lasker-Pelikan Variation",
  "pgn": "1. e4 c5 2. Nf3 Nc6 3. d4 cxd4 4. Nxd4 Nf6 5. Nc3 e5",
  "moves": [
   "e4",
   "c5",
   "Nf3",
   "Nc6",
   "d4",
   "cxd4",
   "Nxd4",
   "Nf6",
   "Nc3",
   "e5"
  ],
  "family": "Sicilian Defense",
  "ideas": "Black fights for the centre asymmetrically with ...c5. White often opens it with d4, trading a centre pawn for development and kingside chances, while Black aims for the ...d5 break and queenside counterplay."
 },
 {
  "eco": "B40",
  "name": "Sicilian Defense: Marshall Counterattack",
  "pgn": "1. e4 c5 2. Nf3 e6 3. d4 d5",
  "moves": [
   "e4",
   "c5",
   "Nf3",
   "e6",
   "d4",
   "d5"
  ],
  "family": "Sicilian Defense",
  "ideas": "Black fights for the centre asymmetrically with ...c5. White often opens it with d4, trading a centre pawn for development and kingside chances, while Black aims for the ...d5 break and queenside counterplay."
 },
 {
  "eco": "B40",
  "name": "Sicilian Defense: Smith-Morra Gambit Deferred",
  "pgn": "1. e4 c5 2. Nf3 e6 3. d4 cxd4 4. c3",
  "moves": [
   "e4",
   "c5",
   "Nf3",
   "e6",
   "d4",
   "cxd4",
   "c3"
  ],
  "family": "Sicilian Defense",
  "ideas": "Black fights for the centre asymmetrically with ...c5. White often opens it with d4, trading a centre pawn for development and kingside chances, while Black aims for the ...d5 break and queenside counterplay."
 },
 {
  "eco": "B40",
  "name": "Sicilian Defense: Paulsen-Basman Defense",
  "pgn": "1. e4 c5 2. Nf3 e6 3. d4 cxd4 4. Nxd4 Bc5",
  "moves": [
   "e4",
   "c5",
   "Nf3",
   "e6",
   "d4",
   "cxd4",
   "Nxd4",
   "Bc5"
  ],
  "family": "Sicilian Defense",
  "ideas": "Black fights for the centre asymmetrically with ...c5. White often opens it with d4, trading a centre pawn for development and kingside chances, while Black aims for the ...d5 break and queenside counterplay."
 },
 {
  "eco": "B40",
  "name": "Sicilian Defense: Alapin Variation, Sherzer Variation",
  "pgn": "1. e4 c5 2. Nf3 e6 3. c3 Nf6 4. e5 Nd5 5. d4 Nc6",
  "moves": [
   "e4",
   "c5",
   "Nf3",
   "e6",
   "c3",
   "Nf6",
   "e5",
   "Nd5",
   "d4",
   "Nc6"
  ],
  "family": "Sicilian Defense",
  "ideas": "Black fights for the centre asymmetrically with ...c5. White often opens it with d4, trading a centre pawn for development and kingside chances, while Black aims for the ...d5 break and queenside counterplay."
 },
 {
  "eco": "B41",
  "name": "Sicilian Defense: Kan Variation",
  "pgn": "1. e4 c5 2. Nf3 e6 3. d4 cxd4 4. Nxd4 a6",
  "moves": [
   "e4",
   "c5",
   "Nf3",
   "e6",
   "d4",
   "cxd4",
   "Nxd4",
   "a6"
  ],
  "family": "Sicilian Defense",
  "ideas": "Black fights for the centre asymmetrically with ...c5. White often opens it with d4, trading a centre pawn for development and kingside chances, while Black aims for the ...d5 break and queenside counterplay."
 },
 {
  "eco": "B46",
  "name": "Sicilian Defense: Taimanov Variation",
  "pgn": "1. e4 c5 2. Nf3 e6 3. d4 cxd4 4. Nxd4 Nc6 5. Nc3 a6",
  "moves": [
   "e4",
   "c5",
   "Nf3",
   "e6",
   "d4",
   "cxd4",
   "Nxd4",
   "Nc6",
   "Nc3",
   "a6"
  ],
  "family": "Sicilian Defense",
  "ideas": "Black fights for the centre asymmetrically with ...c5. White often opens it with d4, trading a centre pawn for development and kingside chances, while Black aims for the ...d5 break and queenside counterplay."
 },
 {
  "eco": "B47",
  "name": "Sicilian Defense: Taimanov Variation, Bastrikov Variation",
  "pgn": "1. e4 c5 2. Nf3 e6 3. d4 cxd4 4. Nxd4 Nc6 5. Nc3 Qc7",
  "moves": [
   "e4",
   "c5",
   "Nf3",
   "e6",
   "d4",
   "cxd4",
   "Nxd4",
   "Nc6",
   "Nc3",
   "Qc7"
  ],
  "family": "Sicilian Defense",
  "ideas": "Black fights for the centre asymmetrically with ...c5. White often opens it with d4, trading a centre pawn for development and kingside chances, while Black aims for the ...d5 break and queenside counterplay."
 },
 {
  "eco": "B50",
  "name": "Sicilian Defense",
  "pgn": "1. e4 c5 2. Nf3 d6 3. d4 cxd4",
  "moves": [
   "e4",
   "c5",
   "Nf3",
   "d6",
   "d4",
   "cxd4"
  ],
  "family": "Sicilian Defense",
  "ideas": "Black fights for the centre asymmetrically with ...c5. White often opens it with d4, trading a centre pawn for development and kingside chances, while Black aims for the ...d5 break and queenside counterplay."
 },
 {
  "eco": "B50",
  "name": "Sicilian Defense: Modern Variations, Tartakower",
  "pgn": "1. e4 c5 2. Nf3 d6 3. d4 cxd4 4. c3",
  "moves": [
   "e4",
   "c5",
   "Nf3",
   "d6",
   "d4",
   "cxd4",
   "c3"
  ],
  "family": "Sicilian Defense",
  "ideas": "Black fights for the centre asymmetrically with ...c5. White often opens it with d4, trading a centre pawn for development and kingside chances, while Black aims for the ...d5 break and queenside counterplay."
 },
 {
  "eco": "B51",
  "name": "Sicilian Defense: Moscow Variation, Dorfman Gambit",
  "pgn": "1. e4 c5 2. Nf3 d6 3. Bb5+ Nc6 4. O-O Bd7 5. Qe2 g6 6. e5",
  "moves": [
   "e4",
   "c5",
   "Nf3",
   "d6",
   "Bb5+",
   "Nc6",
   "O-O",
   "Bd7",
   "Qe2",
   "g6",
   "e5"
  ],
  "family": "Sicilian Defense",
  "ideas": "Black fights for the centre asymmetrically with ...c5. White often opens it with d4, trading a centre pawn for development and kingside chances, while Black aims for the ...d5 break and queenside counterplay."
 },
 {
  "eco": "B54",
  "name": "Sicilian Defense: Modern Variations, Main Line",
  "pgn": "1. e4 c5 2. Nf3 d6 3. d4 cxd4 4. Nxd4 Nf6",
  "moves": [
   "e4",
   "c5",
   "Nf3",
   "d6",
   "d4",
   "cxd4",
   "Nxd4",
   "Nf6"
  ],
  "family": "Sicilian Defense",
  "ideas": "Black fights for the centre asymmetrically with ...c5. White often opens it with d4, trading a centre pawn for development and kingside chances, while Black aims for the ...d5 break and queenside counterplay."
 },
 {
  "eco": "B57",
  "name": "Sicilian Defense: Classical Variation, Sozin Attack",
  "pgn": "1. e4 c5 2. Nf3 d6 3. d4 cxd4 4. Nxd4 Nf6 5. Nc3 Nc6 6. Bc4",
  "moves": [
   "e4",
   "c5",
   "Nf3",
   "d6",
   "d4",
   "cxd4",
   "Nxd4",
   "Nf6",
   "Nc3",
   "Nc6",
   "Bc4"
  ],
  "family": "Sicilian Defense",
  "ideas": "Black fights for the centre asymmetrically with ...c5. White often opens it with d4, trading a centre pawn for development and kingside chances, while Black aims for the ...d5 break and queenside counterplay."
 },
 {
  "eco": "B58",
  "name": "Sicilian Defense: Classical Variation",
  "pgn": "1. e4 c5 2. Nf3 d6 3. d4 cxd4 4. Nxd4 Nf6 5. Nc3 Nc6 6. Be2",
  "moves": [
   "e4",
   "c5",
   "Nf3",
   "d6",
   "d4",
   "cxd4",
   "Nxd4",
   "Nf6",
   "Nc3",
   "Nc6",
   "Be2"
  ],
  "family": "Sicilian Defense",
  "ideas": "Black fights for the centre asymmetrically with ...c5. White often opens it with d4, trading a centre pawn for development and kingside chances, while Black aims for the ...d5 break and queenside counterplay."
 },
 {
  "eco": "B58",
  "name": "Sicilian Defense: Boleslavsky Variation",
  "pgn": "1. e4 c5 2. Nf3 d6 3. d4 cxd4 4. Nxd4 Nf6 5. Nc3 Nc6 6. Be2 e5",
  "moves": [
   "e4",
   "c5",
   "Nf3",
   "d6",
   "d4",
   "cxd4",
   "Nxd4",
   "Nf6",
   "Nc3",
   "Nc6",
   "Be2",
   "e5"
  ],
  "family": "Sicilian Defense",
  "ideas": "Black fights for the centre asymmetrically with ...c5. White often opens it with d4, trading a centre pawn for development and kingside chances, while Black aims for the ...d5 break and queenside counterplay."
 },
 {
  "eco": "B58",
  "name": "Sicilian Defense: Boleslavsky Variation, Louma Variation",
  "pgn": "1. e4 c5 2. Nf3 Nc6 3. d4 cxd4 4. Nxd4 Nf6 5. Nc3 d6 6. Be2 e5 7. Nxc6",
  "moves": [
   "e4",
   "c5",
   "Nf3",
   "Nc6",
   "d4",
   "cxd4",
   "Nxd4",
   "Nf6",
   "Nc3",
   "d6",
   "Be2",
   "e5",
   "Nxc6"
  ],
  "family": "Sicilian Defense",
  "ideas": "Black fights for the centre asymmetrically with ...c5. White often opens it with d4, trading a centre pawn for development and kingside chances, while Black aims for the ...d5 break and queenside counterplay."
 },
 {
  "eco": "B60",
  "name": "Sicilian Defense: Richter-Rauzer Variation",
  "pgn": "1. e4 c5 2. Nf3 d6 3. d4 cxd4 4. Nxd4 Nf6 5. Nc3 Nc6 6. Bg5",
  "moves": [
   "e4",
   "c5",
   "Nf3",
   "d6",
   "d4",
   "cxd4",
   "Nxd4",
   "Nf6",
   "Nc3",
   "Nc6",
   "Bg5"
  ],
  "family": "Sicilian Defense",
  "ideas": "Black fights for the centre asymmetrically with ...c5. White often opens it with d4, trading a centre pawn for development and kingside chances, while Black aims for the ...d5 break and queenside counterplay."
 },
 {
  "eco": "B60",
  "name": "Sicilian Defense: Richter-Rauzer Variation, Dragon Variation",
  "pgn": "1. e4 c5 2. Nf3 Nc6 3. d4 cxd4 4. Nxd4 Nf6 5. Nc3 d6 6. Bg5 g6",
  "moves": [
   "e4",
   "c5",
   "Nf3",
   "Nc6",
   "d4",
   "cxd4",
   "Nxd4",
   "Nf6",
   "Nc3",
   "d6",
   "Bg5",
   "g6"
  ],
  "family": "Sicilian Defense",
  "ideas": "Black fights for the centre asymmetrically with ...c5. White often opens it with d4, trading a centre pawn for development and kingside chances, while Black aims for the ...d5 break and queenside counterplay."
 },
 {
  "eco": "B70",
  "name": "Sicilian Defense: Dragon Variation, Classical Variation",
  "pgn": "1. e4 c5 2. Nf3 d6 3. d4 cxd4 4. Nxd4 Nf6 5. Nc3 g6 6. Be2",
  "moves": [
   "e4",
   "c5",
   "Nf3",
   "d6",
   "d4",
   "cxd4",
   "Nxd4",
   "Nf6",
   "Nc3",
   "g6",
   "Be2"
  ],
  "family": "Sicilian Defense",
  "ideas": "Black fights for the centre asymmetrically with ...c5. White often opens it with d4, trading a centre pawn for development and kingside chances, while Black aims for the ...d5 break and queenside counterplay."
 },
 {
  "eco": "B72",
  "name": "Sicilian Defense: Dragon Variation",
  "pgn": "1. e4 c5 2. Nf3 d6 3. d4 cxd4 4. Nxd4 Nf6 5. Nc3 g6 6. Be3",
  "moves": [
   "e4",
   "c5",
   "Nf3",
   "d6",
   "d4",
   "cxd4",
   "Nxd4",
   "Nf6",
   "Nc3",
   "g6",
   "Be3"
  ],
  "family": "Sicilian Defense",
  "ideas": "Black fights for the centre asymmetrically with ...c5. White often opens it with d4, trading a centre pawn for development and kingside chances, while Black aims for the ...d5 break and queenside counterplay."
 },
 {
  "eco": "B80",
  "name": "Sicilian Defense: Scheveningen Variation",
  "pgn": "1. e4 c5 2. Nf3 e6 3. d4 cxd4 4. Nxd4 Nf6 5. Nc3 d6",
  "moves": [
   "e4",
   "c5",
   "Nf3",
   "e6",
   "d4",
   "cxd4",
   "Nxd4",
   "Nf6",
   "Nc3",
   "d6"
  ],
  "family": "Sicilian Defense",
  "ideas": "Black fights for the centre asymmetrically with ...c5. White often opens it with d4, trading a centre pawn for development and kingside chances, while Black aims for the ...d5 break and queenside counterplay."
 },
 {
  "eco": "B83",
  "name": "Sicilian Defense: Scheveningen Variation, Modern Variation",
  "pgn": "1. e4 c5 2. Nf3 e6 3. d4 cxd4 4. Nxd4 Nc6 5. Nc3 d6 6. Be2 Nf6",
  "moves": [
   "e4",
   "c5",
   "Nf3",
   "e6",
   "d4",
   "cxd4",
   "Nxd4",
   "Nc6",
   "Nc3",
   "d6",
   "Be2",
   "Nf6"
  ],
  "family": "Sicilian Defense",
  "ideas": "Black fights for the centre asymmetrically with ...c5. White often opens it with d4, trading a centre pawn for development and kingside chances, while Black aims for the ...d5 break and queenside counterplay."
 },
 {
  "eco": "B86",
  "name": "Sicilian Defense: Sozin Attack",
  "pgn": "1. e4 c5 2. Nf3 e6 3. d4 cxd4 4. Nxd4 Nf6 5. Nc3 d6 6. Bc4",
  "moves": [
   "e4",
   "c5",
   "Nf3",
   "e6",
   "d4",
   "cxd4",
   "Nxd4",
   "Nf6",
   "Nc3",
   "d6",
   "Bc4"
  ],
  "family": "Sicilian Defense",
  "ideas": "Black fights for the centre asymmetrically with ...c5. White often opens it with d4, trading a centre pawn for development and kingside chances, while Black aims for the ...d5 break and queenside counterplay."
 },
 {
  "eco": "B89",
  "name": "Sicilian Defense: Sozin Attack, Main Line",
  "pgn": "1. e4 c5 2. Nf3 Nc6 3. d4 cxd4 4. Nxd4 Nf6 5. Nc3 d6 6. Bc4 e6 7. Be3",
  "moves": [
   "e4",
   "c5",
   "Nf3",
   "Nc6",
   "d4",
   "cxd4",
   "Nxd4",
   "Nf6",
   "Nc3",
   "d6",
   "Bc4",
   "e6",
   "Be3"
  ],
  "family": "Sicilian Defense",
  "ideas": "Black fights for the centre asymmetrically with ...c5. White often opens it with d4, trading a centre pawn for development and kingside chances, while Black aims for the ...d5 break and queenside counterplay."
 },
 {
  "eco": "B90",
  "name": "Sicilian Defense: Najdorf Variation, Adams Attack",
  "pgn": "1. e4 c5 2. Nf3 d6 3. d4 cxd4 4. Nxd4 Nf6 5. Nc3 a6 6. h3",
  "moves": [
   "e4",
   "c5",
   "Nf3",
   "d6",
   "d4",
   "cxd4",
   "Nxd4",
   "Nf6",
   "Nc3",
   "a6",
   "h3"
  ],
  "family": "Sicilian Defense",
  "ideas": "Black fights for the centre asymmetrically with ...c5. White often opens it with d4, trading a centre pawn for development and kingside chances, while Black aims for the ...d5 break and queenside counterplay."
 },
 {
  "eco": "B94",
  "name": "Sicilian Defense: Najdorf Variation",
  "pgn": "1. e4 c5 2. Nf3 d6 3. d4 cxd4 4. Nxd4 Nf6 5. Nc3 a6 6. Bg5",
  "moves": [
   "e4",
   "c5",
   "Nf3",
   "d6",
   "d4",
   "cxd4",
   "Nxd4",
   "Nf6",
   "Nc3",
   "a6",
   "Bg5"
  ],
  "family": "Sicilian Defense",
  "ideas": "Black fights for the centre asymmetrically with ...c5. White often opens it with d4, trading a centre pawn for development and kingside chances, while Black aims for the ...d5 break and queenside counterplay."
 },
 {
  "eco": "C00",
  "name": "French Defense: Pelikan Variation",
  "pgn": "1. e4 e6 2. Nc3 d5 3. f4",
  "moves": [
   "e4",
   "e6",
   "Nc3",
   "d5",
   "f4"
  ],
  "family": "French Defense",
  "ideas": "Black's e6/d5 chain challenges the centre; White gains space with e5 or exchanges. Black breaks with ...c5 and ...f6, and freeing the light-squared bishop is the key problem."
 },
 {
  "eco": "C00",
  "name": "French Defense: Schlechter Variation",
  "pgn": "1. e4 e6 2. d4 d5 3. Bd3",
  "moves": [
   "e4",
   "e6",
   "d4",
   "d5",
   "Bd3"
  ],
  "family": "French Defense",
  "ideas": "Black's e6/d5 chain challenges the centre; White gains space with e5 or exchanges. Black breaks with ...c5 and ...f6, and freeing the light-squared bishop is the key problem."
 },
 {
  "eco": "C00",
  "name": "French Defense: Two Knights Variation",
  "pgn": "1. e4 e6 2. Nf3 d5 3. Nc3",
  "moves": [
   "e4",
   "e6",
   "Nf3",
   "d5",
   "Nc3"
  ],
  "family": "French Defense",
  "ideas": "Black's e6/d5 chain challenges the centre; White gains space with e5 or exchanges. Black breaks with ...c5 and ...f6, and freeing the light-squared bishop is the key problem."
 },
 {
  "eco": "C01",
  "name": "French Defense: Exchange Variation",
  "pgn": "1. e4 e6 2. d4 d5 3. exd5 exd5 4. Nc3",
  "moves": [
   "e4",
   "e6",
   "d4",
   "d5",
   "exd5",
   "exd5",
   "Nc3"
  ],
  "family": "French Defense",
  "ideas": "Black's e6/d5 chain challenges the centre; White gains space with e5 or exchanges. Black breaks with ...c5 and ...f6, and freeing the light-squared bishop is the key problem. The early exchange clarifies the pawn structure; play for the resulting majority and outposts."
 },
 {
  "eco": "C01",
  "name": "French Defense: Exchange Variation, Svenonius Variation",
  "pgn": "1. e4 e6 2. d4 d5 3. Nc3 Nf6 4. exd5 exd5 5. Bg5",
  "moves": [
   "e4",
   "e6",
   "d4",
   "d5",
   "Nc3",
   "Nf6",
   "exd5",
   "exd5",
   "Bg5"
  ],
  "family": "French Defense",
  "ideas": "Black's e6/d5 chain challenges the centre; White gains space with e5 or exchanges. Black breaks with ...c5 and ...f6, and freeing the light-squared bishop is the key problem. The early exchange clarifies the pawn structure; play for the resulting majority and outposts."
 },
 {
  "eco": "C02",
  "name": "French Defense: Advance Variation",
  "pgn": "1. e4 e6 2. d4 d5 3. e5 c5 4. c3 Nc6",
  "moves": [
   "e4",
   "e6",
   "d4",
   "d5",
   "e5",
   "c5",
   "c3",
   "Nc6"
  ],
  "family": "French Defense",
  "ideas": "Black's e6/d5 chain challenges the centre; White gains space with e5 or exchanges. Black breaks with ...c5 and ...f6, and freeing the light-squared bishop is the key problem. The advanced pawn gains space and cramps the opponent, who should challenge the chain at its base."
 },
 {
  "eco": "C02",
  "name": "French Defense: Advance Variation, Wade Variation",
  "pgn": "1. e4 e6 2. d4 d5 3. e5 c5 4. c3 Qb6 5. Nf3 Bd7",
  "moves": [
   "e4",
   "e6",
   "d4",
   "d5",
   "e5",
   "c5",
   "c3",
   "Qb6",
   "Nf3",
   "Bd7"
  ],
  "family": "French Defense",
  "ideas": "Black's e6/d5 chain challenges the centre; White gains space with e5 or exchanges. Black breaks with ...c5 and ...f6, and freeing the light-squared bishop is the key problem. The advanced pawn gains space and cramps the opponent, who should challenge the chain at its base."
 },
 {
  "eco": "C05",
  "name": "French Defense: Tarrasch Variation, Botvinnik Variation",
  "pgn": "1. e4 e6 2. d4 d5 3. Nd2 Nf6 4. e5 Nfd7 5. Bd3 c5 6. c3 b6",
  "moves": [
   "e4",
   "e6",
   "d4",
   "d5",
   "Nd2",
   "Nf6",
   "e5",
   "Nfd7",
   "Bd3",
   "c5",
   "c3",
   "b6"
  ],
  "family": "French Defense",
  "ideas": "Black's e6/d5 chain challenges the centre; White gains space with e5 or exchanges. Black breaks with ...c5 and ...f6, and freeing the light-squared bishop is the key problem."
 },
 {
  "eco": "C05",
  "name": "French Defense: Tarrasch Variation, Closed Variation",
  "pgn": "1. e4 e6 2. d4 d5 3. Nd2 Nf6 4. e5 Nfd7 5. Bd3 c5 6. c3 Nc6",
  "moves": [
   "e4",
   "e6",
   "d4",
   "d5",
   "Nd2",
   "Nf6",
   "e5",
   "Nfd7",
   "Bd3",
   "c5",
   "c3",
   "Nc6"
  ],
  "family": "French Defense",
  "ideas": "Black's e6/d5 chain challenges the centre; White gains space with e5 or exchanges. Black breaks with ...c5 and ...f6, and freeing the light-squared bishop is the key problem. The closed centre favours manoeuvring and wing pawn breaks over direct tactics."
 },
 {
  "eco": "C10",
  "name": "French Defense: Paulsen Variation",
  "pgn": "1. e4 e6 2. d4 d5 3. Nc3",
  "moves": [
   "e4",
   "e6",
   "d4",
   "d5",
   "Nc3"
  ],
  "family": "French Defense",
  "ideas": "Black's e6/d5 chain challenges the centre; White gains space with e5 or exchanges. Black breaks with ...c5 and ...f6, and freeing the light-squared bishop is the key problem."
 },
 {
  "eco": "C10",
  "name": "French Defense: Marshall Gambit",
  "pgn": "1. e4 e6 2. d4 d5 3. Nc3 c5",
  "moves": [
   "e4",
   "e6",
   "d4",
   "d5",
   "Nc3",
   "c5"
  ],
  "family": "French Defense",
  "ideas": "Black's e6/d5 chain challenges the centre; White gains space with e5 or exchanges. Black breaks with ...c5 and ...f6, and freeing the light-squared bishop is the key problem. A pawn is offered for development and open lines; the accepting side must return it or defend accurately."
 },
 {
  "eco": "C10",
  "name": "French Defense: Rubinstein Variation",
  "pgn": "1. e4 e6 2. d4 d5 3. Nc3 dxe4",
  "moves": [
   "e4",
   "e6",
   "d4",
   "d5",
   "Nc3",
   "dxe4"
  ],
  "family": "French Defense",
  "ideas": "Black's e6/d5 chain challenges the centre; White gains space with e5 or exchanges. Black breaks with ...c5 and ...f6, and freeing the light-squared bishop is the key problem."
 },
 {
  "eco": "C10",
  "name": "French Defense: Rubinstein Variation, Kasparov Attack",
  "pgn": "1. e4 e6 2. d4 d5 3. Nd2 dxe4 4. Nxe4 Nd7 5. Nf3 Ngf6 6. Nxf6+ Nxf6 7. c3",
  "moves": [
   "e4",
   "e6",
   "d4",
   "d5",
   "Nd2",
   "dxe4",
   "Nxe4",
   "Nd7",
   "Nf3",
   "Ngf6",
   "Nxf6+",
   "Nxf6",
   "c3"
  ],
  "family": "French Defense",
  "ideas": "Black's e6/d5 chain challenges the centre; White gains space with e5 or exchanges. Black breaks with ...c5 and ...f6, and freeing the light-squared bishop is the key problem."
 },
 {
  "eco": "C11",
  "name": "French Defense: Steinitz Variation, Gledhill Attack",
  "pgn": "1. e4 e6 2. d4 d5 3. Nc3 Nf6 4. e5 Nfd7 5. Qg4",
  "moves": [
   "e4",
   "e6",
   "d4",
   "d5",
   "Nc3",
   "Nf6",
   "e5",
   "Nfd7",
   "Qg4"
  ],
  "family": "French Defense",
  "ideas": "Black's e6/d5 chain challenges the centre; White gains space with e5 or exchanges. Black breaks with ...c5 and ...f6, and freeing the light-squared bishop is the key problem."
 },
 {
  "eco": "C11",
  "name": "French Defense: Steinitz Variation",
  "pgn": "1. e4 e6 2. d4 d5 3. Nc3 Nf6 4. e5 Nfd7 5. f4 c5 6. Nf3",
  "moves": [
   "e4",
   "e6",
   "d4",
   "d5",
   "Nc3",
   "Nf6",
   "e5",
   "Nfd7",
   "f4",
   "c5",
   "Nf3"
  ],
  "family": "French Defense",
  "ideas": "Black's e6/d5 chain challenges the centre; White gains space with e5 or exchanges. Black breaks with ...c5 and ...f6, and freeing the light-squared bishop is the key problem."
 },
 {
  "eco": "C12",
  "name": "French Defense: Classical, 4. Bg5",
  "pgn": "1. e4 e6 2. d4 d5 3. Nc3 Nf6 4. Bg5",
  "moves": [
   "e4",
   "e6",
   "d4",
   "d5",
   "Nc3",
   "Nf6",
   "Bg5"
  ],
  "family": "French Defense",
  "ideas": "Black's e6/d5 chain challenges the centre; White gains space with e5 or exchanges. Black breaks with ...c5 and ...f6, and freeing the light-squared bishop is the key problem."
 },
 {
  "eco": "C12",
  "name": "French Defense: McCutcheon Variation",
  "pgn": "1. e4 e6 2. d4 d5 3. Nc3 Nf6 4. Bg5 Bb4",
  "moves": [
   "e4",
   "e6",
   "d4",
   "d5",
   "Nc3",
   "Nf6",
   "Bg5",
   "Bb4"
  ],
  "family": "French Defense",
  "ideas": "Black's e6/d5 chain challenges the centre; White gains space with e5 or exchanges. Black breaks with ...c5 and ...f6, and freeing the light-squared bishop is the key problem."
 },
 {
  "eco": "C13",
  "name": "French Defense: Alekhine-Chatard Attack",
  "pgn": "1. e4 e6 2. d4 d5 3. Nc3 Nf6 4. Bg5 Be7 5. e5 Nfd7 6. h4",
  "moves": [
   "e4",
   "e6",
   "d4",
   "d5",
   "Nc3",
   "Nf6",
   "Bg5",
   "Be7",
   "e5",
   "Nfd7",
   "h4"
  ],
  "family": "French Defense",
  "ideas": "Black's e6/d5 chain challenges the centre; White gains space with e5 or exchanges. Black breaks with ...c5 and ...f6, and freeing the light-squared bishop is the key problem."
 },
 {
  "eco": "C13",
  "name": "French Defense: Classical Variation, Frankfurt Variation",
  "pgn": "1. e4 e6 2. d4 d5 3. Nc3 Nf6 4. Bg5 Be7 5. e5 Ng8 6. Be3 b6",
  "moves": [
   "e4",
   "e6",
   "d4",
   "d5",
   "Nc3",
   "Nf6",
   "Bg5",
   "Be7",
   "e5",
   "Ng8",
   "Be3",
   "b6"
  ],
  "family": "French Defense",
  "ideas": "Black's e6/d5 chain challenges the centre; White gains space with e5 or exchanges. Black breaks with ...c5 and ...f6, and freeing the light-squared bishop is the key problem."
 },
 {
  "eco": "C14",
  "name": "French Defense: Classical Variation",
  "pgn": "1. e4 e6 2. d4 d5 3. Nc3 a6 4. Nf3 Nf6 5. e5 Nfd7 6. Bg5",
  "moves": [
   "e4",
   "e6",
   "d4",
   "d5",
   "Nc3",
   "a6",
   "Nf3",
   "Nf6",
   "e5",
   "Nfd7",
   "Bg5"
  ],
  "family": "French Defense",
  "ideas": "Black's e6/d5 chain challenges the centre; White gains space with e5 or exchanges. Black breaks with ...c5 and ...f6, and freeing the light-squared bishop is the key problem."
 },
 {
  "eco": "C15",
  "name": "French Defense: Winawer Variation",
  "pgn": "1. e4 e6 2. d4 d5 3. Nc3 Bb4",
  "moves": [
   "e4",
   "e6",
   "d4",
   "d5",
   "Nc3",
   "Bb4"
  ],
  "family": "French Defense",
  "ideas": "Black's e6/d5 chain challenges the centre; White gains space with e5 or exchanges. Black breaks with ...c5 and ...f6, and freeing the light-squared bishop is the key problem."
 },
 {
  "eco": "C15",
  "name": "French Defense: McCutcheon Variation, Wolf Gambit",
  "pgn": "1. e4 e6 2. d4 d5 3. Nc3 Bb4 4. Ne2 Nf6 5. Bg5",
  "moves": [
   "e4",
   "e6",
   "d4",
   "d5",
   "Nc3",
   "Bb4",
   "Ne2",
   "Nf6",
   "Bg5"
  ],
  "family": "French Defense",
  "ideas": "Black's e6/d5 chain challenges the centre; White gains space with e5 or exchanges. Black breaks with ...c5 and ...f6, and freeing the light-squared bishop is the key problem. A pawn is offered for development and open lines; the accepting side must return it or defend accurately."
 },
 {
  "eco": "C21",
  "name": "Center Game: Kieseritzky Variation",
  "pgn": "1. e4 e5 2. d4 exd4 3. Nf3 c5 4. Bc4",
  "moves": [
   "e4",
   "e5",
   "d4",
   "exd4",
   "Nf3",
   "c5",
   "Bc4"
  ],
  "family": "Center Game",
  "ideas": "Early d4 and Qxd4 bring the queen out; White trades queen tempo loss for a development lead and open lines."
 },
 {
  "eco": "C22",
  "name": "Center Game: Normal Variation",
  "pgn": "1. e4 e5 2. d4 exd4 3. Qxd4 Nc6",
  "moves": [
   "e4",
   "e5",
   "d4",
   "exd4",
   "Qxd4",
   "Nc6"
  ],
  "family": "Center Game",
  "ideas": "Early d4 and Qxd4 bring the queen out; White trades queen tempo loss for a development lead and open lines."
 },
 {
  "eco": "C22",
  "name": "Center Game: Paulsen Attack Variation",
  "pgn": "1. e4 e5 2. d4 exd4 3. Qxd4 Nc6 4. Qe3",
  "moves": [
   "e4",
   "e5",
   "d4",
   "exd4",
   "Qxd4",
   "Nc6",
   "Qe3"
  ],
  "family": "Center Game",
  "ideas": "Early d4 and Qxd4 bring the queen out; White trades queen tempo loss for a development lead and open lines."
 },
 {
  "eco": "C23",
  "name": "Bishop's Opening: Lewis Countergambit",
  "pgn": "1. e4 e5 2. Bc4 Bc5 3. c3 d5 4. Bxd5 Nf6",
  "moves": [
   "e4",
   "e5",
   "Bc4",
   "Bc5",
   "c3",
   "d5",
   "Bxd5",
   "Nf6"
  ],
  "family": "Bishop's Opening",
  "ideas": "Bc4 pressures f7 and prepares c3/d4, often transposing to Italian or Vienna structures. Watch early queen-sortie traps. A pawn is offered for development and open lines; the accepting side must return it or defend accurately."
 },
 {
  "eco": "C23",
  "name": "Bishop's Opening: Pratt Variation",
  "pgn": "1. e4 e5 2. Bc4 Bc5 3. c3 Nf6 4. d4 exd4 5. e5 d5 6. exf6 dxc4 7. Qh5 O-O",
  "moves": [
   "e4",
   "e5",
   "Bc4",
   "Bc5",
   "c3",
   "Nf6",
   "d4",
   "exd4",
   "e5",
   "d5",
   "exf6",
   "dxc4",
   "Qh5",
   "O-O"
  ],
  "family": "Bishop's Opening",
  "ideas": "Bc4 pressures f7 and prepares c3/d4, often transposing to Italian or Vienna structures. Watch early queen-sortie traps. The open centre rewards faster development and piece activity."
 },
 {
  "eco": "C24",
  "name": "Bishop's Opening: Paulsen Defense",
  "pgn": "1. e4 e5 2. Bc4 Nf6 3. d3 c6",
  "moves": [
   "e4",
   "e5",
   "Bc4",
   "Nf6",
   "d3",
   "c6"
  ],
  "family": "Bishop's Opening",
  "ideas": "Bc4 pressures f7 and prepares c3/d4, often transposing to Italian or Vienna structures. Watch early queen-sortie traps. The open centre rewards faster development and piece activity."
 },
 {
  "eco": "C24",
  "name": "Bishop's Opening: Vienna Hybrid",
  "pgn": "1. e4 e5 2. Bc4 Nf6 3. d3 Nc6 4. Nc3",
  "moves": [
   "e4",
   "e5",
   "Bc4",
   "Nf6",
   "d3",
   "Nc6",
   "Nc3"
  ],
  "family": "Bishop's Opening",
  "ideas": "Bc4 pressures f7 and prepares c3/d4, often transposing to Italian or Vienna structures. Watch early queen-sortie traps. The open centre rewards faster development and piece activity."
 },
 {
  "eco": "C24",
  "name": "Bishop's Opening: Kitchener Folly",
  "pgn": "1. e4 e5 2. Bc4 Nf6 3. d3 Be7 4. Nf3 O-O",
  "moves": [
   "e4",
   "e5",
   "Bc4",
   "Nf6",
   "d3",
   "Be7",
   "Nf3",
   "O-O"
  ],
  "family": "Bishop's Opening",
  "ideas": "Bc4 pressures f7 and prepares c3/d4, often transposing to Italian or Vienna structures. Watch early queen-sortie traps. The open centre rewards faster development and piece activity."
 },
 {
  "eco": "C25",
  "name": "Vienna Game: Paulsen Variation",
  "pgn": "1. e4 e5 2. Nc3 Nc6 3. g3 Nf6 4. Bg2 Bc5 5. Nge2 d5",
  "moves": [
   "e4",
   "e5",
   "Nc3",
   "Nc6",
   "g3",
   "Nf6",
   "Bg2",
   "Bc5",
   "Nge2",
   "d5"
  ],
  "family": "Vienna Game",
  "ideas": "Nc3 supports the f4 break or a quiet g3/Bc4 buildup. In gambit lines Black counters in the centre with ...d5."
 },
 {
  "eco": "C25",
  "name": "Vienna Game: Hamppe-Muzio Gambit",
  "pgn": "1. e4 e5 2. Nc3 Nc6 3. f4 exf4 4. Nf3 g5 5. Bc4 g4 6. O-O",
  "moves": [
   "e4",
   "e5",
   "Nc3",
   "Nc6",
   "f4",
   "exf4",
   "Nf3",
   "g5",
   "Bc4",
   "g4",
   "O-O"
  ],
  "family": "Vienna Game",
  "ideas": "Nc3 supports the f4 break or a quiet g3/Bc4 buildup. In gambit lines Black counters in the centre with ...d5. A pawn is offered for development and open lines; the accepting side must return it or defend accurately."
 },
 {
  "eco": "C26",
  "name": "Vienna Game: Falkbeer Variation",
  "pgn": "1. e4 e5 2. Nc3 Nf6",
  "moves": [
   "e4",
   "e5",
   "Nc3",
   "Nf6"
  ],
  "family": "Vienna Game",
  "ideas": "Nc3 supports the f4 break or a quiet g3/Bc4 buildup. In gambit lines Black counters in the centre with ...d5."
 },
 {
  "eco": "C26",
  "name": "Vienna Game: Mieses Variation, Erben Gambit",
  "pgn": "1. e4 e5 2. Nc3 Nf6 3. g3 d5 4. exd5 c6",
  "moves": [
   "e4",
   "e5",
   "Nc3",
   "Nf6",
   "g3",
   "d5",
   "exd5",
   "c6"
  ],
  "family": "Vienna Game",
  "ideas": "Nc3 supports the f4 break or a quiet g3/Bc4 buildup. In gambit lines Black counters in the centre with ...d5. A pawn is offered for development and open lines; the accepting side must return it or defend accurately."
 },
 {
  "eco": "C26",
  "name": "Vienna Game: Paulsen Variation, Pollock Gambit",
  "pgn": "1. e4 e5 2. Nc3 Nf6 3. g3 Bc5 4. Bg2 Nc6 5. Nge2 d5 6. exd5",
  "moves": [
   "e4",
   "e5",
   "Nc3",
   "Nf6",
   "g3",
   "Bc5",
   "Bg2",
   "Nc6",
   "Nge2",
   "d5",
   "exd5"
  ],
  "family": "Vienna Game",
  "ideas": "Nc3 supports the f4 break or a quiet g3/Bc4 buildup. In gambit lines Black counters in the centre with ...d5. A pawn is offered for development and open lines; the accepting side must return it or defend accurately."
 },
 {
  "eco": "C27",
  "name": "Vienna Game: Stanley Variation, Alekhine Variation",
  "pgn": "1. e4 e5 2. Nc3 Nf6 3. Bc4 Nxe4 4. Qh5 Nd6 5. Bb3 Be7 6. Nf3 Nc6 7. Nxe5",
  "moves": [
   "e4",
   "e5",
   "Nc3",
   "Nf6",
   "Bc4",
   "Nxe4",
   "Qh5",
   "Nd6",
   "Bb3",
   "Be7",
   "Nf3",
   "Nc6",
   "Nxe5"
  ],
  "family": "Vienna Game",
  "ideas": "Nc3 supports the f4 break or a quiet g3/Bc4 buildup. In gambit lines Black counters in the centre with ...d5."
 },
 {
  "eco": "C28",
  "name": "Vienna Game: Stanley Variation, Bronstein Gambit",
  "pgn": "1. e4 e5 2. Nc3 Nc6 3. Bc4 Nf6 4. f4 Nxe4 5. Nf3",
  "moves": [
   "e4",
   "e5",
   "Nc3",
   "Nc6",
   "Bc4",
   "Nf6",
   "f4",
   "Nxe4",
   "Nf3"
  ],
  "family": "Vienna Game",
  "ideas": "Nc3 supports the f4 break or a quiet g3/Bc4 buildup. In gambit lines Black counters in the centre with ...d5. A pawn is offered for development and open lines; the accepting side must return it or defend accurately."
 },
 {
  "eco": "C29",
  "name": "Vienna Game: Vienna Gambit, Breyer Variation",
  "pgn": "1. e4 e5 2. Nc3 Nf6 3. f4 d5 4. fxe5 Nxe4 5. Nf3 Be7",
  "moves": [
   "e4",
   "e5",
   "Nc3",
   "Nf6",
   "f4",
   "d5",
   "fxe5",
   "Nxe4",
   "Nf3",
   "Be7"
  ],
  "family": "Vienna Game",
  "ideas": "Nc3 supports the f4 break or a quiet g3/Bc4 buildup. In gambit lines Black counters in the centre with ...d5. A pawn is offered for development and open lines; the accepting side must return it or defend accurately."
 },
 {
  "eco": "C30",
  "name": "King's Gambit Declined: Classical Variation",
  "pgn": "1. e4 e5 2. f4 Bc5 3. Nf3 d6 4. c3",
  "moves": [
   "e4",
   "e5",
   "f4",
   "Bc5",
   "Nf3",
   "d6",
   "c3"
  ],
  "family": "King's Gambit Declined",
  "ideas": "Black declines with ...Bc5 or ...d6 and pressures e4, while White builds an f4 centre. A pawn is offered for development and open lines; the accepting side must return it or defend accurately."
 },
 {
  "eco": "C30",
  "name": "King's Gambit Declined: Classical, Hanham Variation",
  "pgn": "1. e4 e5 2. f4 Bc5 3. Nf3 d6 4. Nc3 Nd7",
  "moves": [
   "e4",
   "e5",
   "f4",
   "Bc5",
   "Nf3",
   "d6",
   "Nc3",
   "Nd7"
  ],
  "family": "King's Gambit Declined",
  "ideas": "Black declines with ...Bc5 or ...d6 and pressures e4, while White builds an f4 centre. A pawn is offered for development and open lines; the accepting side must return it or defend accurately."
 },
 {
  "eco": "C30",
  "name": "King's Gambit Declined: Classical, Réti Variation",
  "pgn": "1. e4 e5 2. f4 Bc5 3. Nf3 d6 4. c3 f5 5. fxe5 dxe5 6. d4 exd4 7. Bc4",
  "moves": [
   "e4",
   "e5",
   "f4",
   "Bc5",
   "Nf3",
   "d6",
   "c3",
   "f5",
   "fxe5",
   "dxe5",
   "d4",
   "exd4",
   "Bc4"
  ],
  "family": "King's Gambit Declined",
  "ideas": "Black declines with ...Bc5 or ...d6 and pressures e4, while White builds an f4 centre. A pawn is offered for development and open lines; the accepting side must return it or defend accurately."
 },
 {
  "eco": "C31",
  "name": "King's Gambit Declined: Falkbeer Countergambit, Rubinstein Variation",
  "pgn": "1. e4 e5 2. f4 d5 3. exd5 e4 4. Nc3 Nf6 5. Qe2",
  "moves": [
   "e4",
   "e5",
   "f4",
   "d5",
   "exd5",
   "e4",
   "Nc3",
   "Nf6",
   "Qe2"
  ],
  "family": "King's Gambit Declined",
  "ideas": "Black declines with ...Bc5 or ...d6 and pressures e4, while White builds an f4 centre. A pawn is offered for development and open lines; the accepting side must return it or defend accurately."
 },
 {
  "eco": "C32",
  "name": "King's Gambit Declined: Falkbeer Countergambit, Charousek Gambit",
  "pgn": "1. e4 e5 2. f4 d5 3. exd5 e4 4. d3 Nf6 5. dxe4 Nxe4 6. Qe2",
  "moves": [
   "e4",
   "e5",
   "f4",
   "d5",
   "exd5",
   "e4",
   "d3",
   "Nf6",
   "dxe4",
   "Nxe4",
   "Qe2"
  ],
  "family": "King's Gambit Declined",
  "ideas": "Black declines with ...Bc5 or ...d6 and pressures e4, while White builds an f4 centre. A pawn is offered for development and open lines; the accepting side must return it or defend accurately."
 },
 {
  "eco": "C35",
  "name": "King's Gambit Accepted: Cunningham Defense",
  "pgn": "1. e4 e5 2. f4 exf4 3. Nf3 Be7",
  "moves": [
   "e4",
   "e5",
   "f4",
   "exf4",
   "Nf3",
   "Be7"
  ],
  "family": "King's Gambit Accepted",
  "ideas": "White sacrifices the f-pawn to open the f-file and the diagonal toward f7 for rapid development and attack. Black holds the pawn with ...g5 or returns it for development."
 },
 {
  "eco": "C36",
  "name": "King's Gambit Accepted: Modern Defense",
  "pgn": "1. e4 e5 2. f4 exf4 3. Nf3 d5 4. exd5",
  "moves": [
   "e4",
   "e5",
   "f4",
   "exf4",
   "Nf3",
   "d5",
   "exd5"
  ],
  "family": "King's Gambit Accepted",
  "ideas": "White sacrifices the f-pawn to open the f-file and the diagonal toward f7 for rapid development and attack. Black holds the pawn with ...g5 or returns it for development."
 },
 {
  "eco": "C37",
  "name": "King's Gambit Accepted: Muzio Gambit, Sarratt Defense",
  "pgn": "1. e4 e5 2. f4 exf4 3. Nf3 g5 4. Bc4 g4 5. O-O gxf3 6. Qxf3 Qf6",
  "moves": [
   "e4",
   "e5",
   "f4",
   "exf4",
   "Nf3",
   "g5",
   "Bc4",
   "g4",
   "O-O",
   "gxf3",
   "Qxf3",
   "Qf6"
  ],
  "family": "King's Gambit Accepted",
  "ideas": "White sacrifices the f-pawn to open the f-file and the diagonal toward f7 for rapid development and attack. Black holds the pawn with ...g5 or returns it for development."
 },
 {
  "eco": "C39",
  "name": "King's Gambit Accepted: Allgaier Gambit",
  "pgn": "1. e4 e5 2. f4 exf4 3. Nf3 g5 4. h4 g4 5. Ng5",
  "moves": [
   "e4",
   "e5",
   "f4",
   "exf4",
   "Nf3",
   "g5",
   "h4",
   "g4",
   "Ng5"
  ],
  "family": "King's Gambit Accepted",
  "ideas": "White sacrifices the f-pawn to open the f-file and the diagonal toward f7 for rapid development and attack. Black holds the pawn with ...g5 or returns it for development."
 },
 {
  "eco": "C39",
  "name": "King's Gambit Accepted: Kieseritzky Gambit",
  "pgn": "1. e4 e5 2. f4 exf4 3. Nf3 g5 4. h4 g4 5. Ne5",
  "moves": [
   "e4",
   "e5",
   "f4",
   "exf4",
   "Nf3",
   "g5",
   "h4",
   "g4",
   "Ne5"
  ],
  "family": "King's Gambit Accepted",
  "ideas": "White sacrifices the f-pawn to open the f-file and the diagonal toward f7 for rapid development and attack. Black holds the pawn with ...g5 or returns it for development."
 },
 {
  "eco": "C39",
  "name": "King's Gambit Accepted: Allgaier, Schlechter Defense",
  "pgn": "1. e4 e5 2. f4 exf4 3. Nf3 g5 4. h4 g4 5. Ng5 Nf6",
  "moves": [
   "e4",
   "e5",
   "f4",
   "exf4",
   "Nf3",
   "g5",
   "h4",
   "g4",
   "Ng5",
   "Nf6"
  ],
  "family": "King's Gambit Accepted",
  "ideas": "White sacrifices the f-pawn to open the f-file and the diagonal toward f7 for rapid development and attack. Black holds the pawn with ...g5 or returns it for development."
 },
 {
  "eco": "C39",
  "name": "King's Gambit Accepted: Kieseritzky, Polerio Defense",
  "pgn": "1. e4 e5 2. f4 exf4 3. Nf3 g5 4. h4 g4 5. Ne5 Be7",
  "moves": [
   "e4",
   "e5",
   "f4",
   "exf4",
   "Nf3",
   "g5",
   "h4",
   "g4",
   "Ne5",
   "Be7"
  ],
  "family": "King's Gambit Accepted",
  "ideas": "White sacrifices the f-pawn to open the f-file and the diagonal toward f7 for rapid development and attack. Black holds the pawn with ...g5 or returns it for development."
 },
 {
  "eco": "C39",
  "name": "King's Gambit Accepted: Kieseritzky Gambit, Cotter Gambit",
  "pgn": "1. e4 e5 2. f4 exf4 3. Nf3 g5 4. h4 g4 5. Ng5 h6 6. Nxf7",
  "moves": [
   "e4",
   "e5",
   "f4",
   "exf4",
   "Nf3",
   "g5",
   "h4",
   "g4",
   "Ng5",
   "h6",
   "Nxf7"
  ],
  "family": "King's Gambit Accepted",
  "ideas": "White sacrifices the f-pawn to open the f-file and the diagonal toward f7 for rapid development and attack. Black holds the pawn with ...g5 or returns it for development."
 },
 {
  "eco": "C41",
  "name": "Philidor Defense",
  "pgn": "1. e4 e5 2. Nf3 d6 3. Bc4 Be7",
  "moves": [
   "e4",
   "e5",
   "Nf3",
   "d6",
   "Bc4",
   "Be7"
  ],
  "family": "Philidor Defense",
  "ideas": "...d6 supports e5 solidly but cramps Black, who looks for ...exd4 or ...f5 breaks to free the pieces."
 },
 {
  "eco": "C41",
  "name": "Philidor Defense: Hanham Variation",
  "pgn": "1. e4 e5 2. Nf3 d6 3. d4 Nd7",
  "moves": [
   "e4",
   "e5",
   "Nf3",
   "d6",
   "d4",
   "Nd7"
  ],
  "family": "Philidor Defense",
  "ideas": "...d6 supports e5 solidly but cramps Black, who looks for ...exd4 or ...f5 breaks to free the pieces."
 },
 {
  "eco": "C41",
  "name": "Philidor Defense: Steinitz Variation",
  "pgn": "1. e4 e5 2. Nf3 d6 3. Bc4 Be7 4. c3",
  "moves": [
   "e4",
   "e5",
   "Nf3",
   "d6",
   "Bc4",
   "Be7",
   "c3"
  ],
  "family": "Philidor Defense",
  "ideas": "...d6 supports e5 solidly but cramps Black, who looks for ...exd4 or ...f5 breaks to free the pieces."
 },
 {
  "eco": "C41",
  "name": "Philidor Defense: Exchange Variation",
  "pgn": "1. e4 e5 2. Nf3 d6 3. d4 exd4 4. Nxd4 Nf6",
  "moves": [
   "e4",
   "e5",
   "Nf3",
   "d6",
   "d4",
   "exd4",
   "Nxd4",
   "Nf6"
  ],
  "family": "Philidor Defense",
  "ideas": "...d6 supports e5 solidly but cramps Black, who looks for ...exd4 or ...f5 breaks to free the pieces. The early exchange clarifies the pawn structure; play for the resulting majority and outposts."
 },
 {
  "eco": "C41",
  "name": "Philidor Defense: Hanham, Kmoch Variation",
  "pgn": "1. e4 e5 2. Nf3 d6 3. d4 Nd7 4. Bc4 c6 5. Ng5",
  "moves": [
   "e4",
   "e5",
   "Nf3",
   "d6",
   "d4",
   "Nd7",
   "Bc4",
   "c6",
   "Ng5"
  ],
  "family": "Philidor Defense",
  "ideas": "...d6 supports e5 solidly but cramps Black, who looks for ...exd4 or ...f5 breaks to free the pieces."
 },
 {
  "eco": "C41",
  "name": "Philidor Defense: Paulsen Attack",
  "pgn": "1. e4 e5 2. Nf3 d6 3. d4 exd4 4. Nxd4 d5 5. exd5",
  "moves": [
   "e4",
   "e5",
   "Nf3",
   "d6",
   "d4",
   "exd4",
   "Nxd4",
   "d5",
   "exd5"
  ],
  "family": "Philidor Defense",
  "ideas": "...d6 supports e5 solidly but cramps Black, who looks for ...exd4 or ...f5 breaks to free the pieces."
 },
 {
  "eco": "C42",
  "name": "Petrov's Defense: Italian Variation",
  "pgn": "1. e4 e5 2. Nf3 Nf6 3. Bc4",
  "moves": [
   "e4",
   "e5",
   "Nf3",
   "Nf6",
   "Bc4"
  ],
  "family": "Petrov's Defense",
  "ideas": "Symmetrical counterattack on e4 leading to solid, often endgame-leaning structures. Both sides must avoid the e5/f7 tactical traps."
 },
 {
  "eco": "C42",
  "name": "Petrov's Defense: Paulsen Attack",
  "pgn": "1. e4 e5 2. Nf3 Nf6 3. Nxe5 d6 4. Nc4",
  "moves": [
   "e4",
   "e5",
   "Nf3",
   "Nf6",
   "Nxe5",
   "d6",
   "Nc4"
  ],
  "family": "Petrov's Defense",
  "ideas": "Symmetrical counterattack on e4 leading to solid, often endgame-leaning structures. Both sides must avoid the e5/f7 tactical traps."
 },
 {
  "eco": "C42",
  "name": "Petrov's Defense",
  "pgn": "1. e4 e5 2. Nf3 Nf6 3. Nxe5 d6 4. Nf3 Nxe4",
  "moves": [
   "e4",
   "e5",
   "Nf3",
   "Nf6",
   "Nxe5",
   "d6",
   "Nf3",
   "Nxe4"
  ],
  "family": "Petrov's Defense",
  "ideas": "Symmetrical counterattack on e4 leading to solid, often endgame-leaning structures. Both sides must avoid the e5/f7 tactical traps."
 },
 {
  "eco": "C42",
  "name": "Petrov's Defense: Classical Attack",
  "pgn": "1. e4 e5 2. Nf3 Nf6 3. Nxe5 d6 4. Nf3 Nxe4 5. d4",
  "moves": [
   "e4",
   "e5",
   "Nf3",
   "Nf6",
   "Nxe5",
   "d6",
   "Nf3",
   "Nxe4",
   "d4"
  ],
  "family": "Petrov's Defense",
  "ideas": "Symmetrical counterattack on e4 leading to solid, often endgame-leaning structures. Both sides must avoid the e5/f7 tactical traps."
 },
 {
  "eco": "C42",
  "name": "Petrov's Defense: Cozio Attack",
  "pgn": "1. e4 e5 2. Nf3 Nf6 3. Nxe5 d6 4. Nf3 Nxe4 5. Qe2",
  "moves": [
   "e4",
   "e5",
   "Nf3",
   "Nf6",
   "Nxe5",
   "d6",
   "Nf3",
   "Nxe4",
   "Qe2"
  ],
  "family": "Petrov's Defense",
  "ideas": "Symmetrical counterattack on e4 leading to solid, often endgame-leaning structures. Both sides must avoid the e5/f7 tactical traps."
 },
 {
  "eco": "C42",
  "name": "Petrov's Defense: Stafford Gambit Accepted",
  "pgn": "1. e4 e5 2. Nf3 Nf6 3. Nxe5 Nc6 4. Nxc6 dxc6 5. Nc3 Bc5",
  "moves": [
   "e4",
   "e5",
   "Nf3",
   "Nf6",
   "Nxe5",
   "Nc6",
   "Nxc6",
   "dxc6",
   "Nc3",
   "Bc5"
  ],
  "family": "Petrov's Defense",
  "ideas": "Symmetrical counterattack on e4 leading to solid, often endgame-leaning structures. Both sides must avoid the e5/f7 tactical traps. A pawn is offered for development and open lines; the accepting side must return it or defend accurately."
 },
 {
  "eco": "C43",
  "name": "Petrov's Defense: Modern Attack",
  "pgn": "1. e4 e5 2. Nf3 Nf6 3. d4 exd4",
  "moves": [
   "e4",
   "e5",
   "Nf3",
   "Nf6",
   "d4",
   "exd4"
  ],
  "family": "Petrov's Defense",
  "ideas": "Symmetrical counterattack on e4 leading to solid, often endgame-leaning structures. Both sides must avoid the e5/f7 tactical traps."
 },
 {
  "eco": "C43",
  "name": "Petrov's Defense: Modern Attack, Murrey Variation",
  "pgn": "1. e4 e5 2. Nf3 Nf6 3. d4 Nxe4 4. Bd3 Nc6",
  "moves": [
   "e4",
   "e5",
   "Nf3",
   "Nf6",
   "d4",
   "Nxe4",
   "Bd3",
   "Nc6"
  ],
  "family": "Petrov's Defense",
  "ideas": "Symmetrical counterattack on e4 leading to solid, often endgame-leaning structures. Both sides must avoid the e5/f7 tactical traps."
 },
 {
  "eco": "C44",
  "name": "Ponziani Opening",
  "pgn": "1. e4 e5 2. Nf3 Nc6 3. c3",
  "moves": [
   "e4",
   "e5",
   "Nf3",
   "Nc6",
   "c3"
  ],
  "family": "Ponziani Opening",
  "ideas": "c3 prepares d4 while keeping a pawn centre; Black counters with ...d5 or ...Nf6 pressure on e4. The open centre rewards faster development and piece activity."
 },
 {
  "eco": "C44",
  "name": "Ponziani Opening: Spanish Variation",
  "pgn": "1. e4 e5 2. Nf3 Nc6 3. c3 d5 4. Bb5",
  "moves": [
   "e4",
   "e5",
   "Nf3",
   "Nc6",
   "c3",
   "d5",
   "Bb5"
  ],
  "family": "Ponziani Opening",
  "ideas": "c3 prepares d4 while keeping a pawn centre; Black counters with ...d5 or ...Nf6 pressure on e4. The open centre rewards faster development and piece activity."
 },
 {
  "eco": "C44",
  "name": "Scotch Game: Göring Gambit",
  "pgn": "1. e4 e5 2. Nf3 Nc6 3. d4 exd4 4. c3",
  "moves": [
   "e4",
   "e5",
   "Nf3",
   "Nc6",
   "d4",
   "exd4",
   "c3"
  ],
  "family": "Scotch Game",
  "ideas": "Early d4 opens the centre at once. White gets piece activity while Black develops with ...Bc5 or ...Nf6 and pressures e4. A pawn is offered for development and open lines; the accepting side must return it or defend accurately."
 },
 {
  "eco": "C44",
  "name": "Ponziani Opening: Steinitz Variation",
  "pgn": "1. e4 e5 2. Nf3 Nc6 3. c3 d5 4. Qa4 f6",
  "moves": [
   "e4",
   "e5",
   "Nf3",
   "Nc6",
   "c3",
   "d5",
   "Qa4",
   "f6"
  ],
  "family": "Ponziani Opening",
  "ideas": "c3 prepares d4 while keeping a pawn centre; Black counters with ...d5 or ...Nf6 pressure on e4. The open centre rewards faster development and piece activity."
 },
 {
  "eco": "C45",
  "name": "Scotch Game: Classical Variation",
  "pgn": "1. e4 e5 2. Nf3 Nc6 3. d4 exd4 4. Nxd4 Bc5",
  "moves": [
   "e4",
   "e5",
   "Nf3",
   "Nc6",
   "d4",
   "exd4",
   "Nxd4",
   "Bc5"
  ],
  "family": "Scotch Game",
  "ideas": "Early d4 opens the centre at once. White gets piece activity while Black develops with ...Bc5 or ...Nf6 and pressures e4."
 },
 {
  "eco": "C45",
  "name": "Scotch Game: Malaniuk Variation",
  "pgn": "1. e4 e5 2. Nf3 Nc6 3. d4 exd4 4. Nxd4 Bb4+",
  "moves": [
   "e4",
   "e5",
   "Nf3",
   "Nc6",
   "d4",
   "exd4",
   "Nxd4",
   "Bb4+"
  ],
  "family": "Scotch Game",
  "ideas": "Early d4 opens the centre at once. White gets piece activity while Black develops with ...Bc5 or ...Nf6 and pressures e4."
 },
 {
  "eco": "C45",
  "name": "Scotch Game: Paulsen Variation",
  "pgn": "1. e4 e5 2. Nf3 Nc6 3. d4 exd4 4. Nxd4 Qh4 5. Nf5",
  "moves": [
   "e4",
   "e5",
   "Nf3",
   "Nc6",
   "d4",
   "exd4",
   "Nxd4",
   "Qh4",
   "Nf5"
  ],
  "family": "Scotch Game",
  "ideas": "Early d4 opens the centre at once. White gets piece activity while Black develops with ...Bc5 or ...Nf6 and pressures e4."
 },
 {
  "eco": "C45",
  "name": "Scotch Game: Steinitz Variation",
  "pgn": "1. e4 e5 2. Nf3 Nc6 3. d4 exd4 4. Nxd4 Qh4 5. Nc3",
  "moves": [
   "e4",
   "e5",
   "Nf3",
   "Nc6",
   "d4",
   "exd4",
   "Nxd4",
   "Qh4",
   "Nc3"
  ],
  "family": "Scotch Game",
  "ideas": "Early d4 opens the centre at once. White gets piece activity while Black develops with ...Bc5 or ...Nf6 and pressures e4."
 },
 {
  "eco": "C45",
  "name": "Scotch Game: Modern Defense",
  "pgn": "1. e4 e5 2. Nf3 Nc6 3. d4 exd4 4. Nxd4 Qh4 5. Nc3 Bb4",
  "moves": [
   "e4",
   "e5",
   "Nf3",
   "Nc6",
   "d4",
   "exd4",
   "Nxd4",
   "Qh4",
   "Nc3",
   "Bb4"
  ],
  "family": "Scotch Game",
  "ideas": "Early d4 opens the centre at once. White gets piece activity while Black develops with ...Bc5 or ...Nf6 and pressures e4."
 },
 {
  "eco": "C45",
  "name": "Scotch Game",
  "pgn": "1. e4 e5 2. Nf3 Nc6 3. d4 exd4 4. Nxd4 Qh4 5. Nb5 Bb4+ 6. Bd2",
  "moves": [
   "e4",
   "e5",
   "Nf3",
   "Nc6",
   "d4",
   "exd4",
   "Nxd4",
   "Qh4",
   "Nb5",
   "Bb4+",
   "Bd2"
  ],
  "family": "Scotch Game",
  "ideas": "Early d4 opens the centre at once. White gets piece activity while Black develops with ...Bc5 or ...Nf6 and pressures e4."
 },
 {
  "eco": "C45",
  "name": "Scotch Game: Mieses Variation",
  "pgn": "1. e4 e5 2. Nf3 Nc6 3. d4 exd4 4. Nxd4 Nf6 5. Nxc6 bxc6 6. e5",
  "moves": [
   "e4",
   "e5",
   "Nf3",
   "Nc6",
   "d4",
   "exd4",
   "Nxd4",
   "Nf6",
   "Nxc6",
   "bxc6",
   "e5"
  ],
  "family": "Scotch Game",
  "ideas": "Early d4 opens the centre at once. White gets piece activity while Black develops with ...Bc5 or ...Nf6 and pressures e4."
 },
 {
  "eco": "C45",
  "name": "Scotch Game: Tartakower Variation",
  "pgn": "1. e4 e5 2. Nf3 Nc6 3. d4 exd4 4. Nxd4 Nf6 5. Nxc6 bxc6 6. Nd2",
  "moves": [
   "e4",
   "e5",
   "Nf3",
   "Nc6",
   "d4",
   "exd4",
   "Nxd4",
   "Nf6",
   "Nxc6",
   "bxc6",
   "Nd2"
  ],
  "family": "Scotch Game",
  "ideas": "Early d4 opens the centre at once. White gets piece activity while Black develops with ...Bc5 or ...Nf6 and pressures e4."
 },
 {
  "eco": "C45",
  "name": "Scotch Game: Paulsen Attack",
  "pgn": "1. e4 e5 2. Nf3 Nc6 3. d4 exd4 4. Nxd4 Bc5 5. Be3 Qf6 6. c3 Nge7 7. Bb5",
  "moves": [
   "e4",
   "e5",
   "Nf3",
   "Nc6",
   "d4",
   "exd4",
   "Nxd4",
   "Bc5",
   "Be3",
   "Qf6",
   "c3",
   "Nge7",
   "Bb5"
  ],
  "family": "Scotch Game",
  "ideas": "Early d4 opens the centre at once. White gets piece activity while Black develops with ...Bc5 or ...Nf6 and pressures e4."
 },
 {
  "eco": "C47",
  "name": "Four Knights Game",
  "pgn": "1. e4 e5 2. Nf3 Nc6 3. Nc3 Nf6",
  "moves": [
   "e4",
   "e5",
   "Nf3",
   "Nc6",
   "Nc3",
   "Nf6"
  ],
  "family": "Four Knights Game",
  "ideas": "Symmetrical, natural development in Spanish or Italian flavours; the timing of the d4 break decides the character."
 },
 {
  "eco": "C47",
  "name": "Four Knights Game: Scotch Variation Accepted",
  "pgn": "1. e4 e5 2. Nf3 Nc6 3. Nc3 Nf6 4. d4 exd4",
  "moves": [
   "e4",
   "e5",
   "Nf3",
   "Nc6",
   "Nc3",
   "Nf6",
   "d4",
   "exd4"
  ],
  "family": "Four Knights Game",
  "ideas": "Symmetrical, natural development in Spanish or Italian flavours; the timing of the d4 break decides the character."
 },
 {
  "eco": "C47",
  "name": "Four Knights Game: Italian Variation, Noa Gambit",
  "pgn": "1. e4 e5 2. Nf3 Nc6 3. Bc4 Nf6 4. Nc3 Nxe4 5. Bxf7+",
  "moves": [
   "e4",
   "e5",
   "Nf3",
   "Nc6",
   "Bc4",
   "Nf6",
   "Nc3",
   "Nxe4",
   "Bxf7+"
  ],
  "family": "Four Knights Game",
  "ideas": "Symmetrical, natural development in Spanish or Italian flavours; the timing of the d4 break decides the character. A pawn is offered for development and open lines; the accepting side must return it or defend accurately."
 },
 {
  "eco": "C47",
  "name": "Four Knights Game: Scotch Variation, Oxford Gambit",
  "pgn": "1. e4 e5 2. Nf3 Nc6 3. Nc3 Nf6 4. d4 Bb4 5. d5 Nd4",
  "moves": [
   "e4",
   "e5",
   "Nf3",
   "Nc6",
   "Nc3",
   "Nf6",
   "d4",
   "Bb4",
   "d5",
   "Nd4"
  ],
  "family": "Four Knights Game",
  "ideas": "Symmetrical, natural development in Spanish or Italian flavours; the timing of the d4 break decides the character. A pawn is offered for development and open lines; the accepting side must return it or defend accurately."
 },
 {
  "eco": "C48",
  "name": "Four Knights Game: Spanish Variation, Rubinstein Variation",
  "pgn": "1. e4 e5 2. Nf3 Nf6 3. Nc3 Nc6 4. Bb5 Nd4 5. Nxe5 Qe7 6. f4",
  "moves": [
   "e4",
   "e5",
   "Nf3",
   "Nf6",
   "Nc3",
   "Nc6",
   "Bb5",
   "Nd4",
   "Nxe5",
   "Qe7",
   "f4"
  ],
  "family": "Four Knights Game",
  "ideas": "Symmetrical, natural development in Spanish or Italian flavours; the timing of the d4 break decides the character."
 },
 {
  "eco": "C49",
  "name": "Four Knights Game: Spanish Variation",
  "pgn": "1. e4 e5 2. Nf3 Nc6 3. Nc3 Nf6 4. Bb5 Bb4 5. O-O O-O 6. d3 Bxc3",
  "moves": [
   "e4",
   "e5",
   "Nf3",
   "Nc6",
   "Nc3",
   "Nf6",
   "Bb5",
   "Bb4",
   "O-O",
   "O-O",
   "d3",
   "Bxc3"
  ],
  "family": "Four Knights Game",
  "ideas": "Symmetrical, natural development in Spanish or Italian flavours; the timing of the d4 break decides the character."
 },
 {
  "eco": "C50",
  "name": "Italian Game",
  "pgn": "1. e4 e5 2. Nf3 Nc6 3. Bc4",
  "moves": [
   "e4",
   "e5",
   "Nf3",
   "Nc6",
   "Bc4"
  ],
  "family": "Italian Game",
  "ideas": "Bc4 targets f7. White builds quietly with c3/d3 or breaks sharply with d4, castles, and manoeuvres knights toward the kingside."
 },
 {
  "eco": "C50",
  "name": "Italian Game: Anti-Fried Liver Defense",
  "pgn": "1. e4 e5 2. Nf3 Nc6 3. Bc4 h6",
  "moves": [
   "e4",
   "e5",
   "Nf3",
   "Nc6",
   "Bc4",
   "h6"
  ],
  "family": "Italian Game",
  "ideas": "Bc4 targets f7. White builds quietly with c3/d3 or breaks sharply with d4, castles, and manoeuvres knights toward the kingside."
 },
 {
  "eco": "C50",
  "name": "Italian Game: Blackburne-Kostić Gambit",
  "pgn": "1. e4 e5 2. Nf3 Nc6 3. Bc4 Nd4",
  "moves": [
   "e4",
   "e5",
   "Nf3",
   "Nc6",
   "Bc4",
   "Nd4"
  ],
  "family": "Italian Game",
  "ideas": "Bc4 targets f7. White builds quietly with c3/d3 or breaks sharply with d4, castles, and manoeuvres knights toward the kingside. A pawn is offered for development and open lines; the accepting side must return it or defend accurately."
 },
 {
  "eco": "C50",
  "name": "Italian Game: Giuoco Piano",
  "pgn": "1. e4 e5 2. Nf3 Nc6 3. Bc4 Bc5",
  "moves": [
   "e4",
   "e5",
   "Nf3",
   "Nc6",
   "Bc4",
   "Bc5"
  ],
  "family": "Italian Game",
  "ideas": "Bc4 targets f7. White builds quietly with c3/d3 or breaks sharply with d4, castles, and manoeuvres knights toward the kingside."
 },
 {
  "eco": "C50",
  "name": "Italian Game: Hungarian Defense",
  "pgn": "1. e4 e5 2. Nf3 Nc6 3. Bc4 Be7",
  "moves": [
   "e4",
   "e5",
   "Nf3",
   "Nc6",
   "Bc4",
   "Be7"
  ],
  "family": "Italian Game",
  "ideas": "Bc4 targets f7. White builds quietly with c3/d3 or breaks sharply with d4, castles, and manoeuvres knights toward the kingside."
 },
 {
  "eco": "C50",
  "name": "Italian Game: Paris Defense",
  "pgn": "1. e4 e5 2. Nf3 Nc6 3. Bc4 d6",
  "moves": [
   "e4",
   "e5",
   "Nf3",
   "Nc6",
   "Bc4",
   "d6"
  ],
  "family": "Italian Game",
  "ideas": "Bc4 targets f7. White builds quietly with c3/d3 or breaks sharply with d4, castles, and manoeuvres knights toward the kingside."
 },
 {
  "eco": "C50",
  "name": "Italian Game: Jerome Gambit",
  "pgn": "1. e4 e5 2. Nf3 Nc6 3. Bc4 Bc5 4. Bxf7+",
  "moves": [
   "e4",
   "e5",
   "Nf3",
   "Nc6",
   "Bc4",
   "Bc5",
   "Bxf7+"
  ],
  "family": "Italian Game",
  "ideas": "Bc4 targets f7. White builds quietly with c3/d3 or breaks sharply with d4, castles, and manoeuvres knights toward the kingside. A pawn is offered for development and open lines; the accepting side must return it or defend accurately."
 },
 {
  "eco": "C50",
  "name": "Italian Game: Rosentreter Gambit",
  "pgn": "1. e4 e5 2. Nf3 Nc6 3. Bc4 Bc5 4. d4",
  "moves": [
   "e4",
   "e5",
   "Nf3",
   "Nc6",
   "Bc4",
   "Bc5",
   "d4"
  ],
  "family": "Italian Game",
  "ideas": "Bc4 targets f7. White builds quietly with c3/d3 or breaks sharply with d4, castles, and manoeuvres knights toward the kingside. A pawn is offered for development and open lines; the accepting side must return it or defend accurately."
 },
 {
  "eco": "C50",
  "name": "Four Knights Game: Italian Variation",
  "pgn": "1. e4 e5 2. Nf3 Nc6 3. Bc4 Bc5 4. Nc3 Nf6",
  "moves": [
   "e4",
   "e5",
   "Nf3",
   "Nc6",
   "Bc4",
   "Bc5",
   "Nc3",
   "Nf6"
  ],
  "family": "Four Knights Game",
  "ideas": "Symmetrical, natural development in Spanish or Italian flavours; the timing of the d4 break decides the character."
 },
 {
  "eco": "C50",
  "name": "Italian Game: Deutz Gambit",
  "pgn": "1. e4 e5 2. Nf3 Nc6 3. Bc4 Bc5 4. O-O Nf6 5. d4",
  "moves": [
   "e4",
   "e5",
   "Nf3",
   "Nc6",
   "Bc4",
   "Bc5",
   "O-O",
   "Nf6",
   "d4"
  ],
  "family": "Italian Game",
  "ideas": "Bc4 targets f7. White builds quietly with c3/d3 or breaks sharply with d4, castles, and manoeuvres knights toward the kingside. A pawn is offered for development and open lines; the accepting side must return it or defend accurately."
 },
 {
  "eco": "C50",
  "name": "Italian Game: Giuoco Pianissimo",
  "pgn": "1. e4 e5 2. Nf3 Nc6 3. Bc4 Bc5 4. Nc3 Nf6 5. O-O O-O 6. d3",
  "moves": [
   "e4",
   "e5",
   "Nf3",
   "Nc6",
   "Bc4",
   "Bc5",
   "Nc3",
   "Nf6",
   "O-O",
   "O-O",
   "d3"
  ],
  "family": "Italian Game",
  "ideas": "Bc4 targets f7. White builds quietly with c3/d3 or breaks sharply with d4, castles, and manoeuvres knights toward the kingside."
 },
 {
  "eco": "C50",
  "name": "Italian Game: Giuoco Pianissimo, Canal Variation",
  "pgn": "1. e4 e5 2. Nf3 Nc6 3. Bc4 Bc5 4. d3 Nf6 5. Nc3 d6 6. Bg5",
  "moves": [
   "e4",
   "e5",
   "Nf3",
   "Nc6",
   "Bc4",
   "Bc5",
   "d3",
   "Nf6",
   "Nc3",
   "d6",
   "Bg5"
  ],
  "family": "Italian Game",
  "ideas": "Bc4 targets f7. White builds quietly with c3/d3 or breaks sharply with d4, castles, and manoeuvres knights toward the kingside."
 },
 {
  "eco": "C51",
  "name": "Italian Game: Evans Gambit Declined",
  "pgn": "1. e4 e5 2. Nf3 Nc6 3. Bc4 Bc5 4. b4 Bb6 5. a4",
  "moves": [
   "e4",
   "e5",
   "Nf3",
   "Nc6",
   "Bc4",
   "Bc5",
   "b4",
   "Bb6",
   "a4"
  ],
  "family": "Italian Game",
  "ideas": "Bc4 targets f7. White builds quietly with c3/d3 or breaks sharply with d4, castles, and manoeuvres knights toward the kingside. A pawn is offered for development and open lines; the accepting side must return it or defend accurately."
 },
 {
  "eco": "C52",
  "name": "Italian Game: Evans Gambit",
  "pgn": "1. e4 e5 2. Nf3 Nc6 3. Bc4 Bc5 4. b4 Bxb4 5. c3 Ba5 6. O-O d6",
  "moves": [
   "e4",
   "e5",
   "Nf3",
   "Nc6",
   "Bc4",
   "Bc5",
   "b4",
   "Bxb4",
   "c3",
   "Ba5",
   "O-O",
   "d6"
  ],
  "family": "Italian Game",
  "ideas": "Bc4 targets f7. White builds quietly with c3/d3 or breaks sharply with d4, castles, and manoeuvres knights toward the kingside. A pawn is offered for development and open lines; the accepting side must return it or defend accurately."
 },
 {
  "eco": "C53",
  "name": "Italian Game: Bird's Attack",
  "pgn": "1. e4 e5 2. Nf3 Nc6 3. Bc4 Bc5 4. c3 Nf6 5. b4",
  "moves": [
   "e4",
   "e5",
   "Nf3",
   "Nc6",
   "Bc4",
   "Bc5",
   "c3",
   "Nf6",
   "b4"
  ],
  "family": "Italian Game",
  "ideas": "Bc4 targets f7. White builds quietly with c3/d3 or breaks sharply with d4, castles, and manoeuvres knights toward the kingside."
 },
 {
  "eco": "C53",
  "name": "Italian Game: Classical Variation, Mestel Variation",
  "pgn": "1. e4 e5 2. Nf3 Nc6 3. Bc4 Bc5 4. c3 Qe7 5. d4 Bb6 6. Bg5",
  "moves": [
   "e4",
   "e5",
   "Nf3",
   "Nc6",
   "Bc4",
   "Bc5",
   "c3",
   "Qe7",
   "d4",
   "Bb6",
   "Bg5"
  ],
  "family": "Italian Game",
  "ideas": "Bc4 targets f7. White builds quietly with c3/d3 or breaks sharply with d4, castles, and manoeuvres knights toward the kingside."
 },
 {
  "eco": "C54",
  "name": "Italian Game: Classical Variation",
  "pgn": "1. e4 e5 2. Nf3 Nc6 3. Bc4 Bc5 4. c3 Nf6",
  "moves": [
   "e4",
   "e5",
   "Nf3",
   "Nc6",
   "Bc4",
   "Bc5",
   "c3",
   "Nf6"
  ],
  "family": "Italian Game",
  "ideas": "Bc4 targets f7. White builds quietly with c3/d3 or breaks sharply with d4, castles, and manoeuvres knights toward the kingside."
 },
 {
  "eco": "C55",
  "name": "Italian Game: Two Knights Defense",
  "pgn": "1. e4 e5 2. Nf3 Nc6 3. Bc4 Nf6 4. Nc3 Nxe4 5. Nxe4 d5",
  "moves": [
   "e4",
   "e5",
   "Nf3",
   "Nc6",
   "Bc4",
   "Nf6",
   "Nc3",
   "Nxe4",
   "Nxe4",
   "d5"
  ],
  "family": "Italian Game",
  "ideas": "Bc4 targets f7. White builds quietly with c3/d3 or breaks sharply with d4, castles, and manoeuvres knights toward the kingside."
 },
 {
  "eco": "C56",
  "name": "Italian Game: Scotch Invitation Declined",
  "pgn": "1. e4 e5 2. Nf3 Nc6 3. Bc4 Nf6 4. d4 d6",
  "moves": [
   "e4",
   "e5",
   "Nf3",
   "Nc6",
   "Bc4",
   "Nf6",
   "d4",
   "d6"
  ],
  "family": "Italian Game",
  "ideas": "Bc4 targets f7. White builds quietly with c3/d3 or breaks sharply with d4, castles, and manoeuvres knights toward the kingside."
 },
 {
  "eco": "C56",
  "name": "Italian Game: Scotch Gambit",
  "pgn": "1. e4 e5 2. Nf3 Nc6 3. Bc4 Nf6 4. d4 exd4 5. O-O",
  "moves": [
   "e4",
   "e5",
   "Nf3",
   "Nc6",
   "Bc4",
   "Nf6",
   "d4",
   "exd4",
   "O-O"
  ],
  "family": "Italian Game",
  "ideas": "Bc4 targets f7. White builds quietly with c3/d3 or breaks sharply with d4, castles, and manoeuvres knights toward the kingside. A pawn is offered for development and open lines; the accepting side must return it or defend accurately."
 },
 {
  "eco": "C56",
  "name": "Italian Game: Scotch Gambit, Walbrodt-Baird Gambit",
  "pgn": "1. e4 e5 2. Nf3 Nc6 3. Bc4 Bc5 4. c3 Nf6 5. d4 exd4 6. O-O",
  "moves": [
   "e4",
   "e5",
   "Nf3",
   "Nc6",
   "Bc4",
   "Bc5",
   "c3",
   "Nf6",
   "d4",
   "exd4",
   "O-O"
  ],
  "family": "Italian Game",
  "ideas": "Bc4 targets f7. White builds quietly with c3/d3 or breaks sharply with d4, castles, and manoeuvres knights toward the kingside. A pawn is offered for development and open lines; the accepting side must return it or defend accurately."
 },
 {
  "eco": "C57",
  "name": "Italian Game: Two Knights Defense, Lolli Attack",
  "pgn": "1. e4 e5 2. Nf3 Nc6 3. Bc4 Nf6 4. Ng5 d5 5. exd5 Nxd5 6. d4",
  "moves": [
   "e4",
   "e5",
   "Nf3",
   "Nc6",
   "Bc4",
   "Nf6",
   "Ng5",
   "d5",
   "exd5",
   "Nxd5",
   "d4"
  ],
  "family": "Italian Game",
  "ideas": "Bc4 targets f7. White builds quietly with c3/d3 or breaks sharply with d4, castles, and manoeuvres knights toward the kingside."
 },
 {
  "eco": "C60",
  "name": "Ruy Lopez",
  "pgn": "1. e4 e5 2. Nf3 Nc6 3. Bb5",
  "moves": [
   "e4",
   "e5",
   "Nf3",
   "Nc6",
   "Bb5"
  ],
  "family": "Ruy Lopez",
  "ideas": "Bb5 pressures e5 indirectly and prepares c3/d4 to build a centre. Black seeks the ...d5 break or queenside expansion with ...b5 and active piece play."
 },
 {
  "eco": "C60",
  "name": "Ruy Lopez: Alapin Defense",
  "pgn": "1. e4 e5 2. Nf3 Nc6 3. Bb5 Bb4",
  "moves": [
   "e4",
   "e5",
   "Nf3",
   "Nc6",
   "Bb5",
   "Bb4"
  ],
  "family": "Ruy Lopez",
  "ideas": "Bb5 pressures e5 indirectly and prepares c3/d4 to build a centre. Black seeks the ...d5 break or queenside expansion with ...b5 and active piece play."
 },
 {
  "eco": "C60",
  "name": "Ruy Lopez: Cozio Defense",
  "pgn": "1. e4 e5 2. Nf3 Nc6 3. Bb5 Nge7",
  "moves": [
   "e4",
   "e5",
   "Nf3",
   "Nc6",
   "Bb5",
   "Nge7"
  ],
  "family": "Ruy Lopez",
  "ideas": "Bb5 pressures e5 indirectly and prepares c3/d4 to build a centre. Black seeks the ...d5 break or queenside expansion with ...b5 and active piece play."
 },
 {
  "eco": "C60",
  "name": "Ruy Lopez: Fianchetto Defense",
  "pgn": "1. e4 e5 2. Nf3 Nc6 3. Bb5 g6",
  "moves": [
   "e4",
   "e5",
   "Nf3",
   "Nc6",
   "Bb5",
   "g6"
  ],
  "family": "Ruy Lopez",
  "ideas": "Bb5 pressures e5 indirectly and prepares c3/d4 to build a centre. Black seeks the ...d5 break or queenside expansion with ...b5 and active piece play. The fianchettoed bishop pressures the long diagonal and supports central breaks."
 },
 {
  "eco": "C61",
  "name": "Ruy Lopez: Bird Variation, Paulsen Variation",
  "pgn": "1. e4 e5 2. Nf3 Nc6 3. Bb5 Nd4 4. Nxd4 exd4 5. O-O Ne7",
  "moves": [
   "e4",
   "e5",
   "Nf3",
   "Nc6",
   "Bb5",
   "Nd4",
   "Nxd4",
   "exd4",
   "O-O",
   "Ne7"
  ],
  "family": "Ruy Lopez",
  "ideas": "Bb5 pressures e5 indirectly and prepares c3/d4 to build a centre. Black seeks the ...d5 break or queenside expansion with ...b5 and active piece play."
 },
 {
  "eco": "C62",
  "name": "Ruy Lopez: Steinitz Defense",
  "pgn": "1. e4 e5 2. Nf3 Nc6 3. Bb5 d6 4. d4",
  "moves": [
   "e4",
   "e5",
   "Nf3",
   "Nc6",
   "Bb5",
   "d6",
   "d4"
  ],
  "family": "Ruy Lopez",
  "ideas": "Bb5 pressures e5 indirectly and prepares c3/d4 to build a centre. Black seeks the ...d5 break or queenside expansion with ...b5 and active piece play."
 },
 {
  "eco": "C63",
  "name": "Ruy Lopez: Schliemann Defense",
  "pgn": "1. e4 e5 2. Nf3 Nc6 3. Bb5 f5",
  "moves": [
   "e4",
   "e5",
   "Nf3",
   "Nc6",
   "Bb5",
   "f5"
  ],
  "family": "Ruy Lopez",
  "ideas": "Bb5 pressures e5 indirectly and prepares c3/d4 to build a centre. Black seeks the ...d5 break or queenside expansion with ...b5 and active piece play."
 },
 {
  "eco": "C64",
  "name": "Ruy Lopez: Classical Variation",
  "pgn": "1. e4 e5 2. Nf3 Nc6 3. Bb5 Bc5",
  "moves": [
   "e4",
   "e5",
   "Nf3",
   "Nc6",
   "Bb5",
   "Bc5"
  ],
  "family": "Ruy Lopez",
  "ideas": "Bb5 pressures e5 indirectly and prepares c3/d4 to build a centre. Black seeks the ...d5 break or queenside expansion with ...b5 and active piece play."
 },
 {
  "eco": "C64",
  "name": "Ruy Lopez: Classical Defense, Zaitsev Variation",
  "pgn": "1. e4 e5 2. Nf3 Nc6 3. Bb5 Bc5 4. O-O Nd4 5. b4",
  "moves": [
   "e4",
   "e5",
   "Nf3",
   "Nc6",
   "Bb5",
   "Bc5",
   "O-O",
   "Nd4",
   "b4"
  ],
  "family": "Ruy Lopez",
  "ideas": "Bb5 pressures e5 indirectly and prepares c3/d4 to build a centre. Black seeks the ...d5 break or queenside expansion with ...b5 and active piece play."
 },
 {
  "eco": "C64",
  "name": "Ruy Lopez: Classical Defense, Benelux Variation",
  "pgn": "1. e4 e5 2. Nf3 Nc6 3. Bb5 Nf6 4. O-O Bc5 5. c3 O-O 6. d4 Bb6",
  "moves": [
   "e4",
   "e5",
   "Nf3",
   "Nc6",
   "Bb5",
   "Nf6",
   "O-O",
   "Bc5",
   "c3",
   "O-O",
   "d4",
   "Bb6"
  ],
  "family": "Ruy Lopez",
  "ideas": "Bb5 pressures e5 indirectly and prepares c3/d4 to build a centre. Black seeks the ...d5 break or queenside expansion with ...b5 and active piece play."
 },
 {
  "eco": "C64",
  "name": "Ruy Lopez: Classical Variation, Modern Main Line",
  "pgn": "1. e4 e5 2. Nf3 Nc6 3. Bb5 Nf6 4. O-O Bc5 5. c3 O-O 6. d4 Bb6 7. Bg5",
  "moves": [
   "e4",
   "e5",
   "Nf3",
   "Nc6",
   "Bb5",
   "Nf6",
   "O-O",
   "Bc5",
   "c3",
   "O-O",
   "d4",
   "Bb6",
   "Bg5"
  ],
  "family": "Ruy Lopez",
  "ideas": "Bb5 pressures e5 indirectly and prepares c3/d4 to build a centre. Black seeks the ...d5 break or queenside expansion with ...b5 and active piece play."
 },
 {
  "eco": "C65",
  "name": "Ruy Lopez: Berlin Defense",
  "pgn": "1. e4 e5 2. Nf3 Nc6 3. Bb5 Nf6 4. O-O",
  "moves": [
   "e4",
   "e5",
   "Nf3",
   "Nc6",
   "Bb5",
   "Nf6",
   "O-O"
  ],
  "family": "Ruy Lopez",
  "ideas": "Bb5 pressures e5 indirectly and prepares c3/d4 to build a centre. Black seeks the ...d5 break or queenside expansion with ...b5 and active piece play."
 },
 {
  "eco": "C65",
  "name": "Ruy Lopez: Berlin Defense, Nyholm Attack",
  "pgn": "1. e4 e5 2. Nf3 Nc6 3. Bb5 Nf6 4. d4 exd4 5. O-O",
  "moves": [
   "e4",
   "e5",
   "Nf3",
   "Nc6",
   "Bb5",
   "Nf6",
   "d4",
   "exd4",
   "O-O"
  ],
  "family": "Ruy Lopez",
  "ideas": "Bb5 pressures e5 indirectly and prepares c3/d4 to build a centre. Black seeks the ...d5 break or queenside expansion with ...b5 and active piece play."
 },
 {
  "eco": "C66",
  "name": "Ruy Lopez: Closed Berlin Defense, Chigorin Variation",
  "pgn": "1. e4 e5 2. Nf3 Nc6 3. Bb5 Nf6 4. O-O d6 5. d4 Nd7",
  "moves": [
   "e4",
   "e5",
   "Nf3",
   "Nc6",
   "Bb5",
   "Nf6",
   "O-O",
   "d6",
   "d4",
   "Nd7"
  ],
  "family": "Ruy Lopez",
  "ideas": "Bb5 pressures e5 indirectly and prepares c3/d4 to build a centre. Black seeks the ...d5 break or queenside expansion with ...b5 and active piece play. The closed centre favours manoeuvring and wing pawn breaks over direct tactics."
 },
 {
  "eco": "C67",
  "name": "Ruy Lopez: Open Berlin Defense, Showalter Variation",
  "pgn": "1. e4 e5 2. Nf3 Nc6 3. Bb5 Nf6 4. O-O Nxe4 5. d4 Nd6 6. Ba4",
  "moves": [
   "e4",
   "e5",
   "Nf3",
   "Nc6",
   "Bb5",
   "Nf6",
   "O-O",
   "Nxe4",
   "d4",
   "Nd6",
   "Ba4"
  ],
  "family": "Ruy Lopez",
  "ideas": "Bb5 pressures e5 indirectly and prepares c3/d4 to build a centre. Black seeks the ...d5 break or queenside expansion with ...b5 and active piece play. The open centre rewards faster development and piece activity."
 },
 {
  "eco": "C67",
  "name": "Ruy Lopez: Open Berlin Defense, l'Hermet Variation",
  "pgn": "1. e4 e5 2. Nf3 Nc6 3. Bb5 Nf6 4. O-O Nxe4 5. d4 Nd6 6. dxe5",
  "moves": [
   "e4",
   "e5",
   "Nf3",
   "Nc6",
   "Bb5",
   "Nf6",
   "O-O",
   "Nxe4",
   "d4",
   "Nd6",
   "dxe5"
  ],
  "family": "Ruy Lopez",
  "ideas": "Bb5 pressures e5 indirectly and prepares c3/d4 to build a centre. Black seeks the ...d5 break or queenside expansion with ...b5 and active piece play. The open centre rewards faster development and piece activity."
 },
 {
  "eco": "C68",
  "name": "Ruy Lopez: Exchange Variation",
  "pgn": "1. e4 e5 2. Nf3 Nc6 3. Bb5 a6 4. Bxc6",
  "moves": [
   "e4",
   "e5",
   "Nf3",
   "Nc6",
   "Bb5",
   "a6",
   "Bxc6"
  ],
  "family": "Ruy Lopez",
  "ideas": "Bb5 pressures e5 indirectly and prepares c3/d4 to build a centre. Black seeks the ...d5 break or queenside expansion with ...b5 and active piece play. The early exchange clarifies the pawn structure; play for the resulting majority and outposts."
 },
 {
  "eco": "C68",
  "name": "Ruy Lopez: Exchange, Alekhine Variation",
  "pgn": "1. e4 e5 2. Nf3 Nc6 3. Bb5 a6 4. Bxc6 dxc6 5. d4 exd4 6. Qxd4 Qxd4 7. Nxd4 Bd7",
  "moves": [
   "e4",
   "e5",
   "Nf3",
   "Nc6",
   "Bb5",
   "a6",
   "Bxc6",
   "dxc6",
   "d4",
   "exd4",
   "Qxd4",
   "Qxd4",
   "Nxd4",
   "Bd7"
  ],
  "family": "Ruy Lopez",
  "ideas": "Bb5 pressures e5 indirectly and prepares c3/d4 to build a centre. Black seeks the ...d5 break or queenside expansion with ...b5 and active piece play. The early exchange clarifies the pawn structure; play for the resulting majority and outposts."
 },
 {
  "eco": "C77",
  "name": "Ruy Lopez: Morphy Defense, Duras Variation",
  "pgn": "1. e4 e5 2. Nf3 Nc6 3. Bb5 a6 4. Ba4 Nf6 5. d3 d6 6. c4",
  "moves": [
   "e4",
   "e5",
   "Nf3",
   "Nc6",
   "Bb5",
   "a6",
   "Ba4",
   "Nf6",
   "d3",
   "d6",
   "c4"
  ],
  "family": "Ruy Lopez",
  "ideas": "Bb5 pressures e5 indirectly and prepares c3/d4 to build a centre. Black seeks the ...d5 break or queenside expansion with ...b5 and active piece play."
 },
 {
  "eco": "C78",
  "name": "Ruy Lopez: Brix Variation",
  "pgn": "1. e4 e5 2. Nf3 Nc6 3. Bb5 a6 4. Ba4 Nf6 5. O-O g6",
  "moves": [
   "e4",
   "e5",
   "Nf3",
   "Nc6",
   "Bb5",
   "a6",
   "Ba4",
   "Nf6",
   "O-O",
   "g6"
  ],
  "family": "Ruy Lopez",
  "ideas": "Bb5 pressures e5 indirectly and prepares c3/d4 to build a centre. Black seeks the ...d5 break or queenside expansion with ...b5 and active piece play."
 },
 {
  "eco": "C78",
  "name": "Ruy Lopez: Central Countergambit",
  "pgn": "1. e4 e5 2. Nf3 Nc6 3. Bb5 a6 4. Ba4 Nf6 5. O-O d5",
  "moves": [
   "e4",
   "e5",
   "Nf3",
   "Nc6",
   "Bb5",
   "a6",
   "Ba4",
   "Nf6",
   "O-O",
   "d5"
  ],
  "family": "Ruy Lopez",
  "ideas": "Bb5 pressures e5 indirectly and prepares c3/d4 to build a centre. Black seeks the ...d5 break or queenside expansion with ...b5 and active piece play. A pawn is offered for development and open lines; the accepting side must return it or defend accurately."
 },
 {
  "eco": "C78",
  "name": "Ruy Lopez: Morphy Defense",
  "pgn": "1. e4 e5 2. Nf3 Nc6 3. Bb5 a6 4. Ba4 Nf6 5. O-O b5 6. Bb3 d6",
  "moves": [
   "e4",
   "e5",
   "Nf3",
   "Nc6",
   "Bb5",
   "a6",
   "Ba4",
   "Nf6",
   "O-O",
   "b5",
   "Bb3",
   "d6"
  ],
  "family": "Ruy Lopez",
  "ideas": "Bb5 pressures e5 indirectly and prepares c3/d4 to build a centre. Black seeks the ...d5 break or queenside expansion with ...b5 and active piece play."
 },
 {
  "eco": "C79",
  "name": "Ruy Lopez: Steinitz Defense Deferred, Lipnitsky Variation",
  "pgn": "1. e4 e5 2. Nf3 Nc6 3. Bb5 a6 4. Ba4 Nf6 5. O-O d6 6. Bxc6+ bxc6 7. d4 Bg4",
  "moves": [
   "e4",
   "e5",
   "Nf3",
   "Nc6",
   "Bb5",
   "a6",
   "Ba4",
   "Nf6",
   "O-O",
   "d6",
   "Bxc6+",
   "bxc6",
   "d4",
   "Bg4"
  ],
  "family": "Ruy Lopez",
  "ideas": "Bb5 pressures e5 indirectly and prepares c3/d4 to build a centre. Black seeks the ...d5 break or queenside expansion with ...b5 and active piece play."
 },
 {
  "eco": "C80",
  "name": "Ruy Lopez: Open",
  "pgn": "1. e4 e5 2. Nf3 Nc6 3. Bb5 a6 4. Ba4 Nf6 5. O-O Nxe4 6. d4",
  "moves": [
   "e4",
   "e5",
   "Nf3",
   "Nc6",
   "Bb5",
   "a6",
   "Ba4",
   "Nf6",
   "O-O",
   "Nxe4",
   "d4"
  ],
  "family": "Ruy Lopez",
  "ideas": "Bb5 pressures e5 indirectly and prepares c3/d4 to build a centre. Black seeks the ...d5 break or queenside expansion with ...b5 and active piece play. The open centre rewards faster development and piece activity."
 },
 {
  "eco": "C80",
  "name": "Ruy Lopez: Open, Knorre Variation",
  "pgn": "1. e4 e5 2. Nf3 Nc6 3. Bb5 a6 4. Ba4 Nf6 5. O-O Nxe4 6. Nc3",
  "moves": [
   "e4",
   "e5",
   "Nf3",
   "Nc6",
   "Bb5",
   "a6",
   "Ba4",
   "Nf6",
   "O-O",
   "Nxe4",
   "Nc3"
  ],
  "family": "Ruy Lopez",
  "ideas": "Bb5 pressures e5 indirectly and prepares c3/d4 to build a centre. Black seeks the ...d5 break or queenside expansion with ...b5 and active piece play. The open centre rewards faster development and piece activity."
 },
 {
  "eco": "C84",
  "name": "Ruy Lopez: Closed",
  "pgn": "1. e4 e5 2. Nf3 Nc6 3. Bb5 a6 4. Ba4 Nf6 5. O-O Be7",
  "moves": [
   "e4",
   "e5",
   "Nf3",
   "Nc6",
   "Bb5",
   "a6",
   "Ba4",
   "Nf6",
   "O-O",
   "Be7"
  ],
  "family": "Ruy Lopez",
  "ideas": "Bb5 pressures e5 indirectly and prepares c3/d4 to build a centre. Black seeks the ...d5 break or queenside expansion with ...b5 and active piece play. The closed centre favours manoeuvring and wing pawn breaks over direct tactics."
 },
 {
  "eco": "D00",
  "name": "Queen's Pawn Game: Accelerated London System, Steinitz Countergambit",
  "pgn": "1. d4 d5 2. Bf4 c5",
  "moves": [
   "d4",
   "d5",
   "Bf4",
   "c5"
  ],
  "family": "London System",
  "ideas": "A system setup: Bf4, e3, Nf3, c3 forming a solid pyramid, then Bd3/Qc2/Ne5 aiming at h7. Black breaks with ...c5 and ...Qb6 pressure on b2 and d4. A pawn is offered for development and open lines; the accepting side must return it or defend accurately."
 },
 {
  "eco": "D00",
  "name": "Queen's Pawn Game: Stonewall Attack",
  "pgn": "1. d4 d5 2. e3 Nf6 3. Bd3",
  "moves": [
   "d4",
   "d5",
   "e3",
   "Nf6",
   "Bd3"
  ],
  "family": "Queen's Pawn Game",
  "ideas": "d4 systems against ...d5: develop both bishops, then break with c4 or e4 depending on Black's setup. The stonewall pawns grip e4/d5 but leave dark-square holes behind them."
 },
 {
  "eco": "D02",
  "name": "Queen's Pawn Game: London System, with e6",
  "pgn": "1. d4 d5 2. Nf3 e6 3. Bf4 Nf6",
  "moves": [
   "d4",
   "d5",
   "Nf3",
   "e6",
   "Bf4",
   "Nf6"
  ],
  "family": "London System",
  "ideas": "A system setup: Bf4, e3, Nf3, c3 forming a solid pyramid, then Bd3/Qc2/Ne5 aiming at h7. Black breaks with ...c5 and ...Qb6 pressure on b2 and d4."
 },
 {
  "eco": "D02",
  "name": "London System: Poisoned Pawn Variation",
  "pgn": "1. d4 Nf6 2. Nf3 d5 3. Bf4 c5 4. e3 Qb6 5. Nc3",
  "moves": [
   "d4",
   "Nf6",
   "Nf3",
   "d5",
   "Bf4",
   "c5",
   "e3",
   "Qb6",
   "Nc3"
  ],
  "family": "London System",
  "ideas": "A system setup: Bf4, e3, Nf3, c3 forming a solid pyramid, then Bd3/Qc2/Ne5 aiming at h7. Black breaks with ...c5 and ...Qb6 pressure on b2 and d4."
 },
 {
  "eco": "D02",
  "name": "Queen's Pawn Game: London System, Pterodactyl Variation",
  "pgn": "1. d4 g6 2. Nf3 Bg7 3. Bf4 c5 4. c3 cxd4 5. cxd4 Qa5+",
  "moves": [
   "d4",
   "g6",
   "Nf3",
   "Bg7",
   "Bf4",
   "c5",
   "c3",
   "cxd4",
   "cxd4",
   "Qa5+"
  ],
  "family": "London System",
  "ideas": "A system setup: Bf4, e3, Nf3, c3 forming a solid pyramid, then Bd3/Qc2/Ne5 aiming at h7. Black breaks with ...c5 and ...Qb6 pressure on b2 and d4."
 },
 {
  "eco": "D02",
  "name": "Queen's Pawn Game: Symmetrical Variation, Pseudo-Catalan",
  "pgn": "1. Nf3 d5 2. g3 c6 3. Bg2 Nf6 4. O-O Bg4 5. d4 e6",
  "moves": [
   "Nf3",
   "d5",
   "g3",
   "c6",
   "Bg2",
   "Nf6",
   "O-O",
   "Bg4",
   "d4",
   "e6"
  ],
  "family": "Queen's Pawn Game",
  "ideas": "d4 systems against ...d5: develop both bishops, then break with c4 or e4 depending on Black's setup."
 },
 {
  "eco": "D02",
  "name": "Queen's Pawn Game: London System",
  "pgn": "1. d4 d5 2. Nf3 Nf6 3. Bf4 c5 4. e3 Nc6 5. Nbd2 e6 6. c3",
  "moves": [
   "d4",
   "d5",
   "Nf3",
   "Nf6",
   "Bf4",
   "c5",
   "e3",
   "Nc6",
   "Nbd2",
   "e6",
   "c3"
  ],
  "family": "London System",
  "ideas": "A system setup: Bf4, e3, Nf3, c3 forming a solid pyramid, then Bd3/Qc2/Ne5 aiming at h7. Black breaks with ...c5 and ...Qb6 pressure on b2 and d4."
 },
 {
  "eco": "D07",
  "name": "Queen's Gambit Declined: Chigorin Defense",
  "pgn": "1. d4 d5 2. c4 Nc6 3. Nc3 e6 4. Nf3 Nf6 5. a3",
  "moves": [
   "d4",
   "d5",
   "c4",
   "Nc6",
   "Nc3",
   "e6",
   "Nf3",
   "Nf6",
   "a3"
  ],
  "family": "Queen's Gambit Declined",
  "ideas": "Black holds d5 with ...e6 and develops behind the pawn chain, freeing the game with ...c5 or ...e5. White uses space, pressure on d5, and a possible minority attack."
 },
 {
  "eco": "D10",
  "name": "Slav Defense",
  "pgn": "1. d4 d5 2. c4 c6 3. Nc3 dxc4",
  "moves": [
   "d4",
   "d5",
   "c4",
   "c6",
   "Nc3",
   "dxc4"
  ],
  "family": "Slav Defense",
  "ideas": "...c6 supports d5 while keeping the c8-bishop's diagonal open for ...Bf5 or ...Bg4. White pressures c4/d5; exchanges tend toward symmetry."
 },
 {
  "eco": "D10",
  "name": "Slav Defense: Winawer Countergambit",
  "pgn": "1. d4 d5 2. c4 c6 3. Nc3 e5",
  "moves": [
   "d4",
   "d5",
   "c4",
   "c6",
   "Nc3",
   "e5"
  ],
  "family": "Slav Defense",
  "ideas": "...c6 supports d5 while keeping the c8-bishop's diagonal open for ...Bf5 or ...Bg4. White pressures c4/d5; exchanges tend toward symmetry. A pawn is offered for development and open lines; the accepting side must return it or defend accurately."
 },
 {
  "eco": "D11",
  "name": "Slav Defense: Breyer Variation",
  "pgn": "1. d4 d5 2. c4 c6 3. Nf3 Nf6 4. Nbd2",
  "moves": [
   "d4",
   "d5",
   "c4",
   "c6",
   "Nf3",
   "Nf6",
   "Nbd2"
  ],
  "family": "Slav Defense",
  "ideas": "...c6 supports d5 while keeping the c8-bishop's diagonal open for ...Bf5 or ...Bg4. White pressures c4/d5; exchanges tend toward symmetry."
 },
 {
  "eco": "D11",
  "name": "Slav Defense: Quiet Variation",
  "pgn": "1. d4 d5 2. c4 c6 3. Nf3 Nf6 4. e3",
  "moves": [
   "d4",
   "d5",
   "c4",
   "c6",
   "Nf3",
   "Nf6",
   "e3"
  ],
  "family": "Slav Defense",
  "ideas": "...c6 supports d5 while keeping the c8-bishop's diagonal open for ...Bf5 or ...Bg4. White pressures c4/d5; exchanges tend toward symmetry."
 },
 {
  "eco": "D11",
  "name": "Slav Defense: Modern Line",
  "pgn": "1. d4 d5 2. Nf3 Nf6 3. g3 c6 4. Bg2 Bg4 5. O-O Nbd7 6. c4",
  "moves": [
   "d4",
   "d5",
   "Nf3",
   "Nf6",
   "g3",
   "c6",
   "Bg2",
   "Bg4",
   "O-O",
   "Nbd7",
   "c4"
  ],
  "family": "Slav Defense",
  "ideas": "...c6 supports d5 while keeping the c8-bishop's diagonal open for ...Bf5 or ...Bg4. White pressures c4/d5; exchanges tend toward symmetry."
 },
 {
  "eco": "D13",
  "name": "Slav Defense: Exchange Variation",
  "pgn": "1. d4 d5 2. c4 c6 3. Nf3 Nf6 4. cxd5 cxd5",
  "moves": [
   "d4",
   "d5",
   "c4",
   "c6",
   "Nf3",
   "Nf6",
   "cxd5",
   "cxd5"
  ],
  "family": "Slav Defense",
  "ideas": "...c6 supports d5 while keeping the c8-bishop's diagonal open for ...Bf5 or ...Bg4. White pressures c4/d5; exchanges tend toward symmetry. The early exchange clarifies the pawn structure; play for the resulting majority and outposts."
 },
 {
  "eco": "D15",
  "name": "Slav Defense: Schlechter Variation",
  "pgn": "1. d4 d5 2. c4 c6 3. Nf3 Nf6 4. Nc3 g6",
  "moves": [
   "d4",
   "d5",
   "c4",
   "c6",
   "Nf3",
   "Nf6",
   "Nc3",
   "g6"
  ],
  "family": "Slav Defense",
  "ideas": "...c6 supports d5 while keeping the c8-bishop's diagonal open for ...Bf5 or ...Bg4. White pressures c4/d5; exchanges tend toward symmetry."
 },
 {
  "eco": "D15",
  "name": "Slav Defense: Two Knights Attack",
  "pgn": "1. d4 d5 2. c4 c6 3. Nf3 Nf6 4. Nc3 dxc4",
  "moves": [
   "d4",
   "d5",
   "c4",
   "c6",
   "Nf3",
   "Nf6",
   "Nc3",
   "dxc4"
  ],
  "family": "Slav Defense",
  "ideas": "...c6 supports d5 while keeping the c8-bishop's diagonal open for ...Bf5 or ...Bg4. White pressures c4/d5; exchanges tend toward symmetry."
 },
 {
  "eco": "D15",
  "name": "Slav Defense: Chebanenko Variation",
  "pgn": "1. d4 d5 2. c4 c6 3. Nf3 Nf6 4. Nc3 a6 5. e3 Bf5",
  "moves": [
   "d4",
   "d5",
   "c4",
   "c6",
   "Nf3",
   "Nf6",
   "Nc3",
   "a6",
   "e3",
   "Bf5"
  ],
  "family": "Slav Defense",
  "ideas": "...c6 supports d5 while keeping the c8-bishop's diagonal open for ...Bf5 or ...Bg4. White pressures c4/d5; exchanges tend toward symmetry."
 },
 {
  "eco": "D16",
  "name": "Slav Defense: Alapin Variation",
  "pgn": "1. d4 d5 2. c4 c6 3. Nf3 Nf6 4. Nc3 dxc4 5. a4",
  "moves": [
   "d4",
   "d5",
   "c4",
   "c6",
   "Nf3",
   "Nf6",
   "Nc3",
   "dxc4",
   "a4"
  ],
  "family": "Slav Defense",
  "ideas": "...c6 supports d5 while keeping the c8-bishop's diagonal open for ...Bf5 or ...Bg4. White pressures c4/d5; exchanges tend toward symmetry."
 },
 {
  "eco": "D20",
  "name": "Queen's Gambit Accepted: Linares Variation",
  "pgn": "1. d4 d5 2. c4 dxc4 3. e4 c5 4. d5 Nf6 5. Nc3 b5",
  "moves": [
   "d4",
   "d5",
   "c4",
   "dxc4",
   "e4",
   "c5",
   "d5",
   "Nf6",
   "Nc3",
   "b5"
  ],
  "family": "Queen's Gambit Accepted",
  "ideas": "Black takes the c4 pawn only temporarily. White regains it while building a centre with e3/e4 and fast development; Black counters with ...c5 instead of clinging to the pawn."
 },
 {
  "eco": "D23",
  "name": "Queen's Gambit Accepted: Mannheim Variation",
  "pgn": "1. d4 d5 2. c4 dxc4 3. Nf3 Nf6 4. Qa4+ c6 5. Qxc4 e6 6. Qc2",
  "moves": [
   "d4",
   "d5",
   "c4",
   "dxc4",
   "Nf3",
   "Nf6",
   "Qa4+",
   "c6",
   "Qxc4",
   "e6",
   "Qc2"
  ],
  "family": "Queen's Gambit Accepted",
  "ideas": "Black takes the c4 pawn only temporarily. White regains it while building a centre with e3/e4 and fast development; Black counters with ...c5 instead of clinging to the pawn."
 },
 {
  "eco": "D24",
  "name": "Queen's Gambit Accepted",
  "pgn": "1. d4 d5 2. c4 e6 3. Nf3 Nf6 4. Nc3 dxc4 5. Bg5",
  "moves": [
   "d4",
   "d5",
   "c4",
   "e6",
   "Nf3",
   "Nf6",
   "Nc3",
   "dxc4",
   "Bg5"
  ],
  "family": "Queen's Gambit Accepted",
  "ideas": "Black takes the c4 pawn only temporarily. White regains it while building a centre with e3/e4 and fast development; Black counters with ...c5 instead of clinging to the pawn."
 },
 {
  "eco": "D24",
  "name": "Queen's Gambit Accepted: Bogoljubow Defense",
  "pgn": "1. d4 d5 2. c4 dxc4 3. Nf3 Nf6 4. Nc3 a6 5. e4",
  "moves": [
   "d4",
   "d5",
   "c4",
   "dxc4",
   "Nf3",
   "Nf6",
   "Nc3",
   "a6",
   "e4"
  ],
  "family": "Queen's Gambit Accepted",
  "ideas": "Black takes the c4 pawn only temporarily. White regains it while building a centre with e3/e4 and fast development; Black counters with ...c5 instead of clinging to the pawn."
 },
 {
  "eco": "D25",
  "name": "Queen's Gambit Accepted: Normal Variation",
  "pgn": "1. d4 d5 2. c4 dxc4 3. Nf3 Nf6 4. e3",
  "moves": [
   "d4",
   "d5",
   "c4",
   "dxc4",
   "Nf3",
   "Nf6",
   "e3"
  ],
  "family": "Queen's Gambit Accepted",
  "ideas": "Black takes the c4 pawn only temporarily. White regains it while building a centre with e3/e4 and fast development; Black counters with ...c5 instead of clinging to the pawn."
 },
 {
  "eco": "D25",
  "name": "Queen's Gambit Accepted: Winawer Defense",
  "pgn": "1. d4 d5 2. c4 dxc4 3. Nf3 Nf6 4. e3 Be6",
  "moves": [
   "d4",
   "d5",
   "c4",
   "dxc4",
   "Nf3",
   "Nf6",
   "e3",
   "Be6"
  ],
  "family": "Queen's Gambit Accepted",
  "ideas": "Black takes the c4 pawn only temporarily. White regains it while building a centre with e3/e4 and fast development; Black counters with ...c5 instead of clinging to the pawn."
 },
 {
  "eco": "D26",
  "name": "Queen's Gambit Accepted: Classical Defense",
  "pgn": "1. d4 d5 2. c4 dxc4 3. Nf3 Nf6 4. e3 e6 5. Bxc4 c5",
  "moves": [
   "d4",
   "d5",
   "c4",
   "dxc4",
   "Nf3",
   "Nf6",
   "e3",
   "e6",
   "Bxc4",
   "c5"
  ],
  "family": "Queen's Gambit Accepted",
  "ideas": "Black takes the c4 pawn only temporarily. White regains it while building a centre with e3/e4 and fast development; Black counters with ...c5 instead of clinging to the pawn."
 },
 {
  "eco": "D27",
  "name": "Queen's Gambit Accepted: Classical Defense, Russian Gambit",
  "pgn": "1. d4 d5 2. c4 dxc4 3. e3 Nf6 4. Bxc4 e6 5. Nf3 c5 6. O-O a6 7. e4",
  "moves": [
   "d4",
   "d5",
   "c4",
   "dxc4",
   "e3",
   "Nf6",
   "Bxc4",
   "e6",
   "Nf3",
   "c5",
   "O-O",
   "a6",
   "e4"
  ],
  "family": "Queen's Gambit Accepted",
  "ideas": "Black takes the c4 pawn only temporarily. White regains it while building a centre with e3/e4 and fast development; Black counters with ...c5 instead of clinging to the pawn."
 },
 {
  "eco": "D30",
  "name": "Queen's Gambit Declined: Vienna Variation",
  "pgn": "1. d4 Nf6 2. c4 e6 3. Nf3 d5 4. Bg5 Bb4+",
  "moves": [
   "d4",
   "Nf6",
   "c4",
   "e6",
   "Nf3",
   "d5",
   "Bg5",
   "Bb4+"
  ],
  "family": "Queen's Gambit Declined",
  "ideas": "Black holds d5 with ...e6 and develops behind the pawn chain, freeing the game with ...c5 or ...e5. White uses space, pressure on d5, and a possible minority attack."
 },
 {
  "eco": "D30",
  "name": "Semi-Slav Defense: Quiet Variation",
  "pgn": "1. d4 d5 2. c4 c6 3. Nf3 Nf6 4. e3 e6 5. Nbd2 Nbd7",
  "moves": [
   "d4",
   "d5",
   "c4",
   "c6",
   "Nf3",
   "Nf6",
   "e3",
   "e6",
   "Nbd2",
   "Nbd7"
  ],
  "family": "Semi-Slav Defense",
  "ideas": "The c6/d5/e6 triangle is solid but delays the c8-bishop. Play revolves around Meran and anti-Meran pawn breaks in the centre."
 },
 {
  "eco": "D30",
  "name": "Queen's Gambit Declined",
  "pgn": "1. d4 d5 2. c4 e6 3. Nf3 c6 4. Qc2 dxc4 5. Qxc4 Nf6 6. g3",
  "moves": [
   "d4",
   "d5",
   "c4",
   "e6",
   "Nf3",
   "c6",
   "Qc2",
   "dxc4",
   "Qxc4",
   "Nf6",
   "g3"
  ],
  "family": "Queen's Gambit Declined",
  "ideas": "Black holds d5 with ...e6 and develops behind the pawn chain, freeing the game with ...c5 or ...e5. White uses space, pressure on d5, and a possible minority attack."
 },
 {
  "eco": "D30",
  "name": "Queen's Gambit Declined: Stonewall Variation",
  "pgn": "1. d4 d5 2. c4 c6 3. Nf3 Nf6 4. e3 e6 5. Nbd2 Ne4 6. Bd3 f5",
  "moves": [
   "d4",
   "d5",
   "c4",
   "c6",
   "Nf3",
   "Nf6",
   "e3",
   "e6",
   "Nbd2",
   "Ne4",
   "Bd3",
   "f5"
  ],
  "family": "Queen's Gambit Declined",
  "ideas": "Black holds d5 with ...e6 and develops behind the pawn chain, freeing the game with ...c5 or ...e5. White uses space, pressure on d5, and a possible minority attack. The stonewall pawns grip e4/d5 but leave dark-square holes behind them."
 },
 {
  "eco": "D31",
  "name": "Queen's Gambit Declined: Alapin Variation",
  "pgn": "1. d4 e6 2. c4 b6 3. Nc3 d5",
  "moves": [
   "d4",
   "e6",
   "c4",
   "b6",
   "Nc3",
   "d5"
  ],
  "family": "Queen's Gambit Declined",
  "ideas": "Black holds d5 with ...e6 and develops behind the pawn chain, freeing the game with ...c5 or ...e5. White uses space, pressure on d5, and a possible minority attack."
 },
 {
  "eco": "D32",
  "name": "Tarrasch Defense",
  "pgn": "1. d4 d5 2. c4 e6 3. Nc3 c5",
  "moves": [
   "d4",
   "d5",
   "c4",
   "e6",
   "Nc3",
   "c5"
  ],
  "family": "Tarrasch Defense",
  "ideas": "...c5 counters the Queen's Gambit at once, accepting an isolated d-pawn in return for active piece play against White's blockade."
 },
 {
  "eco": "D32",
  "name": "Tarrasch Defense: Marshall Gambit",
  "pgn": "1. d4 d5 2. c4 e6 3. Nc3 c5 4. cxd5 exd5 5. e4",
  "moves": [
   "d4",
   "d5",
   "c4",
   "e6",
   "Nc3",
   "c5",
   "cxd5",
   "exd5",
   "e4"
  ],
  "family": "Tarrasch Defense",
  "ideas": "...c5 counters the Queen's Gambit at once, accepting an isolated d-pawn in return for active piece play against White's blockade."
 },
 {
  "eco": "D32",
  "name": "Tarrasch Defense: Two Knights Variation",
  "pgn": "1. d4 d5 2. c4 e6 3. Nc3 c5 4. cxd5 exd5 5. Nf3",
  "moves": [
   "d4",
   "d5",
   "c4",
   "e6",
   "Nc3",
   "c5",
   "cxd5",
   "exd5",
   "Nf3"
  ],
  "family": "Tarrasch Defense",
  "ideas": "...c5 counters the Queen's Gambit at once, accepting an isolated d-pawn in return for active piece play against White's blockade."
 },
 {
  "eco": "D32",
  "name": "Queen's Gambit Declined: Tarrasch Defense",
  "pgn": "1. d4 d5 2. c4 e6 3. Nc3 c5 4. cxd5 exd5 5. Nf3 Nc6 6. Bg5 Be7",
  "moves": [
   "d4",
   "d5",
   "c4",
   "e6",
   "Nc3",
   "c5",
   "cxd5",
   "exd5",
   "Nf3",
   "Nc6",
   "Bg5",
   "Be7"
  ],
  "family": "Queen's Gambit Declined",
  "ideas": "Black holds d5 with ...e6 and develops behind the pawn chain, freeing the game with ...c5 or ...e5. White uses space, pressure on d5, and a possible minority attack."
 },
 {
  "eco": "D32",
  "name": "Tarrasch Defense: Symmetrical Variation",
  "pgn": "1. c4 c5 2. Nf3 Nc6 3. Nc3 Nf6 4. e3 e6 5. d4 d5 6. cxd5 exd5",
  "moves": [
   "c4",
   "c5",
   "Nf3",
   "Nc6",
   "Nc3",
   "Nf6",
   "e3",
   "e6",
   "d4",
   "d5",
   "cxd5",
   "exd5"
  ],
  "family": "Tarrasch Defense",
  "ideas": "...c5 counters the Queen's Gambit at once, accepting an isolated d-pawn in return for active piece play against White's blockade."
 },
 {
  "eco": "D33",
  "name": "Tarrasch Defense: Rubinstein System",
  "pgn": "1. d4 d5 2. c4 e6 3. Nc3 c5 4. cxd5 exd5 5. Nf3 Nc6 6. g3",
  "moves": [
   "d4",
   "d5",
   "c4",
   "e6",
   "Nc3",
   "c5",
   "cxd5",
   "exd5",
   "Nf3",
   "Nc6",
   "g3"
  ],
  "family": "Tarrasch Defense",
  "ideas": "...c5 counters the Queen's Gambit at once, accepting an isolated d-pawn in return for active piece play against White's blockade."
 },
 {
  "eco": "D35",
  "name": "Queen's Gambit Declined: Normal Defense",
  "pgn": "1. d4 d5 2. c4 e6 3. Nc3 Nf6",
  "moves": [
   "d4",
   "d5",
   "c4",
   "e6",
   "Nc3",
   "Nf6"
  ],
  "family": "Queen's Gambit Declined",
  "ideas": "Black holds d5 with ...e6 and develops behind the pawn chain, freeing the game with ...c5 or ...e5. White uses space, pressure on d5, and a possible minority attack."
 },
 {
  "eco": "D35",
  "name": "Queen's Gambit Declined: Exchange Variation",
  "pgn": "1. d4 Nf6 2. c4 e6 3. Nf3 d5 4. e3 b6 5. Nc3 Bd6 6. cxd5 exd5",
  "moves": [
   "d4",
   "Nf6",
   "c4",
   "e6",
   "Nf3",
   "d5",
   "e3",
   "b6",
   "Nc3",
   "Bd6",
   "cxd5",
   "exd5"
  ],
  "family": "Queen's Gambit Declined",
  "ideas": "Black holds d5 with ...e6 and develops behind the pawn chain, freeing the game with ...c5 or ...e5. White uses space, pressure on d5, and a possible minority attack. The early exchange clarifies the pawn structure; play for the resulting majority and outposts."
 },
 {
  "eco": "D38",
  "name": "Queen's Gambit Declined: Ragozin Defense",
  "pgn": "1. d4 Nf6 2. c4 e6 3. Nf3 d5 4. Nc3 Bb4",
  "moves": [
   "d4",
   "Nf6",
   "c4",
   "e6",
   "Nf3",
   "d5",
   "Nc3",
   "Bb4"
  ],
  "family": "Queen's Gambit Declined",
  "ideas": "Black holds d5 with ...e6 and develops behind the pawn chain, freeing the game with ...c5 or ...e5. White uses space, pressure on d5, and a possible minority attack."
 },
 {
  "eco": "D40",
  "name": "Queen's Gambit Declined: Semi-Tarrasch Defense, with e3",
  "pgn": "1. d4 d5 2. c4 c5 3. Nf3 Nf6 4. Nc3 e6 5. e3 Nc6 6. Bd3",
  "moves": [
   "d4",
   "d5",
   "c4",
   "c5",
   "Nf3",
   "Nf6",
   "Nc3",
   "e6",
   "e3",
   "Nc6",
   "Bd3"
  ],
  "family": "Queen's Gambit Declined",
  "ideas": "Black holds d5 with ...e6 and develops behind the pawn chain, freeing the game with ...c5 or ...e5. White uses space, pressure on d5, and a possible minority attack."
 },
 {
  "eco": "D41",
  "name": "Queen's Gambit Declined: Semi-Tarrasch Defense",
  "pgn": "1. d4 Nf6 2. c4 e6 3. Nf3 d5 4. Nc3 c5 5. cxd5 Nxd5 6. g3",
  "moves": [
   "d4",
   "Nf6",
   "c4",
   "e6",
   "Nf3",
   "d5",
   "Nc3",
   "c5",
   "cxd5",
   "Nxd5",
   "g3"
  ],
  "family": "Queen's Gambit Declined",
  "ideas": "Black holds d5 with ...e6 and develops behind the pawn chain, freeing the game with ...c5 or ...e5. White uses space, pressure on d5, and a possible minority attack."
 },
 {
  "eco": "D43",
  "name": "Semi-Slav Defense: Moscow Variation",
  "pgn": "1. d4 d5 2. c4 c6 3. Nf3 Nf6 4. Nc3 e6 5. Bg5 h6 6. Bxf6 Qxf6",
  "moves": [
   "d4",
   "d5",
   "c4",
   "c6",
   "Nf3",
   "Nf6",
   "Nc3",
   "e6",
   "Bg5",
   "h6",
   "Bxf6",
   "Qxf6"
  ],
  "family": "Semi-Slav Defense",
  "ideas": "The c6/d5/e6 triangle is solid but delays the c8-bishop. Play revolves around Meran and anti-Meran pawn breaks in the centre."
 },
 {
  "eco": "D44",
  "name": "Semi-Slav Defense: Botvinnik Variation",
  "pgn": "1. d4 d5 2. c4 c6 3. Nf3 Nf6 4. Nc3 e6 5. Bg5 dxc4 6. e4",
  "moves": [
   "d4",
   "d5",
   "c4",
   "c6",
   "Nf3",
   "Nf6",
   "Nc3",
   "e6",
   "Bg5",
   "dxc4",
   "e4"
  ],
  "family": "Semi-Slav Defense",
  "ideas": "The c6/d5/e6 triangle is solid but delays the c8-bishop. Play revolves around Meran and anti-Meran pawn breaks in the centre."
 },
 {
  "eco": "D45",
  "name": "Semi-Slav Defense: Accelerated Meran Variation",
  "pgn": "1. d4 d5 2. c4 c6 3. Nc3 Nf6 4. e3 e6 5. Nf3 a6",
  "moves": [
   "d4",
   "d5",
   "c4",
   "c6",
   "Nc3",
   "Nf6",
   "e3",
   "e6",
   "Nf3",
   "a6"
  ],
  "family": "Semi-Slav Defense",
  "ideas": "The c6/d5/e6 triangle is solid but delays the c8-bishop. Play revolves around Meran and anti-Meran pawn breaks in the centre."
 },
 {
  "eco": "D45",
  "name": "Semi-Slav Defense: Normal Variation",
  "pgn": "1. d4 d5 2. c4 c6 3. Nc3 Nf6 4. e3 e6 5. Nf3 Nbd7",
  "moves": [
   "d4",
   "d5",
   "c4",
   "c6",
   "Nc3",
   "Nf6",
   "e3",
   "e6",
   "Nf3",
   "Nbd7"
  ],
  "family": "Semi-Slav Defense",
  "ideas": "The c6/d5/e6 triangle is solid but delays the c8-bishop. Play revolves around Meran and anti-Meran pawn breaks in the centre."
 },
 {
  "eco": "D45",
  "name": "Semi-Slav Defense: Rubinstein System",
  "pgn": "1. d4 d5 2. c4 e6 3. Nc3 c6 4. Nf3 Nf6 5. e3 Nbd7 6. Ne5",
  "moves": [
   "d4",
   "d5",
   "c4",
   "e6",
   "Nc3",
   "c6",
   "Nf3",
   "Nf6",
   "e3",
   "Nbd7",
   "Ne5"
  ],
  "family": "Semi-Slav Defense",
  "ideas": "The c6/d5/e6 triangle is solid but delays the c8-bishop. Play revolves around Meran and anti-Meran pawn breaks in the centre."
 },
 {
  "eco": "D45",
  "name": "Semi-Slav Defense: Stonewall Defense",
  "pgn": "1. d4 d5 2. Nf3 Nf6 3. c4 c6 4. Nc3 e6 5. e3 Ne4 6. Bd3 f5",
  "moves": [
   "d4",
   "d5",
   "Nf3",
   "Nf6",
   "c4",
   "c6",
   "Nc3",
   "e6",
   "e3",
   "Ne4",
   "Bd3",
   "f5"
  ],
  "family": "Semi-Slav Defense",
  "ideas": "The c6/d5/e6 triangle is solid but delays the c8-bishop. Play revolves around Meran and anti-Meran pawn breaks in the centre. The stonewall pawns grip e4/d5 but leave dark-square holes behind them."
 },
 {
  "eco": "D46",
  "name": "Semi-Slav Defense: Main Line",
  "pgn": "1. d4 d5 2. c4 c6 3. Nc3 Nf6 4. e3 e6 5. Nf3 Nbd7 6. Bd3",
  "moves": [
   "d4",
   "d5",
   "c4",
   "c6",
   "Nc3",
   "Nf6",
   "e3",
   "e6",
   "Nf3",
   "Nbd7",
   "Bd3"
  ],
  "family": "Semi-Slav Defense",
  "ideas": "The c6/d5/e6 triangle is solid but delays the c8-bishop. Play revolves around Meran and anti-Meran pawn breaks in the centre."
 },
 {
  "eco": "D46",
  "name": "Semi-Slav Defense: Chigorin Defense",
  "pgn": "1. d4 d5 2. c4 c6 3. Nc3 Nf6 4. e3 e6 5. Nf3 Nbd7 6. Bd3 Bd6",
  "moves": [
   "d4",
   "d5",
   "c4",
   "c6",
   "Nc3",
   "Nf6",
   "e3",
   "e6",
   "Nf3",
   "Nbd7",
   "Bd3",
   "Bd6"
  ],
  "family": "Semi-Slav Defense",
  "ideas": "The c6/d5/e6 triangle is solid but delays the c8-bishop. Play revolves around Meran and anti-Meran pawn breaks in the centre."
 },
 {
  "eco": "D47",
  "name": "Semi-Slav Defense: Semi-Meran Variation",
  "pgn": "1. d4 d5 2. c4 c6 3. Nc3 Nf6 4. e3 e6 5. Nf3 Nbd7 6. Bd3 dxc4 7. Bxc4",
  "moves": [
   "d4",
   "d5",
   "c4",
   "c6",
   "Nc3",
   "Nf6",
   "e3",
   "e6",
   "Nf3",
   "Nbd7",
   "Bd3",
   "dxc4",
   "Bxc4"
  ],
  "family": "Semi-Slav Defense",
  "ideas": "The c6/d5/e6 triangle is solid but delays the c8-bishop. Play revolves around Meran and anti-Meran pawn breaks in the centre."
 },
 {
  "eco": "D50",
  "name": "Queen's Gambit Declined: Modern Variation",
  "pgn": "1. d4 d5 2. c4 e6 3. Nc3 Nf6 4. Bg5",
  "moves": [
   "d4",
   "d5",
   "c4",
   "e6",
   "Nc3",
   "Nf6",
   "Bg5"
  ],
  "family": "Queen's Gambit Declined",
  "ideas": "Black holds d5 with ...e6 and develops behind the pawn chain, freeing the game with ...c5 or ...e5. White uses space, pressure on d5, and a possible minority attack."
 },
 {
  "eco": "D50",
  "name": "Queen's Gambit Declined: Pseudo-Tarrasch Variation",
  "pgn": "1. d4 d5 2. c4 e6 3. Nc3 Nf6 4. Bg5 c5 5. cxd5",
  "moves": [
   "d4",
   "d5",
   "c4",
   "e6",
   "Nc3",
   "Nf6",
   "Bg5",
   "c5",
   "cxd5"
  ],
  "family": "Queen's Gambit Declined",
  "ideas": "Black holds d5 with ...e6 and develops behind the pawn chain, freeing the game with ...c5 or ...e5. White uses space, pressure on d5, and a possible minority attack."
 },
 {
  "eco": "D52",
  "name": "Queen's Gambit Declined: Cambridge Springs Defense",
  "pgn": "1. d4 d5 2. c4 c6 3. Nf3 Nf6 4. Nc3 e6 5. Bg5 Nbd7 6. e3 Qa5",
  "moves": [
   "d4",
   "d5",
   "c4",
   "c6",
   "Nf3",
   "Nf6",
   "Nc3",
   "e6",
   "Bg5",
   "Nbd7",
   "e3",
   "Qa5"
  ],
  "family": "Queen's Gambit Declined",
  "ideas": "Black holds d5 with ...e6 and develops behind the pawn chain, freeing the game with ...c5 or ...e5. White uses space, pressure on d5, and a possible minority attack."
 },
 {
  "eco": "D53",
  "name": "Queen's Gambit Declined: Lasker Defense",
  "pgn": "1. d4 Nf6 2. c4 e6 3. Nc3 d5 4. Bg5 Be7 5. e3 Ne4",
  "moves": [
   "d4",
   "Nf6",
   "c4",
   "e6",
   "Nc3",
   "d5",
   "Bg5",
   "Be7",
   "e3",
   "Ne4"
  ],
  "family": "Queen's Gambit Declined",
  "ideas": "Black holds d5 with ...e6 and develops behind the pawn chain, freeing the game with ...c5 or ...e5. White uses space, pressure on d5, and a possible minority attack."
 },
 {
  "eco": "D54",
  "name": "Queen's Gambit Declined: Neo-Orthodox Variation",
  "pgn": "1. d4 Nf6 2. c4 e6 3. Nc3 d5 4. Bg5 Be7 5. e3 O-O 6. Rc1",
  "moves": [
   "d4",
   "Nf6",
   "c4",
   "e6",
   "Nc3",
   "d5",
   "Bg5",
   "Be7",
   "e3",
   "O-O",
   "Rc1"
  ],
  "family": "Queen's Gambit Declined",
  "ideas": "Black holds d5 with ...e6 and develops behind the pawn chain, freeing the game with ...c5 or ...e5. White uses space, pressure on d5, and a possible minority attack."
 },
 {
  "eco": "D55",
  "name": "Queen's Gambit Declined: Modern Variation, Normal Line",
  "pgn": "1. d4 Nf6 2. c4 e6 3. Nf3 d5 4. Nc3 Be7 5. Bg5 O-O 6. e3",
  "moves": [
   "d4",
   "Nf6",
   "c4",
   "e6",
   "Nf3",
   "d5",
   "Nc3",
   "Be7",
   "Bg5",
   "O-O",
   "e3"
  ],
  "family": "Queen's Gambit Declined",
  "ideas": "Black holds d5 with ...e6 and develops behind the pawn chain, freeing the game with ...c5 or ...e5. White uses space, pressure on d5, and a possible minority attack."
 },
 {
  "eco": "D55",
  "name": "Queen's Gambit Declined: Anti-Tartakower Variation",
  "pgn": "1. d4 Nf6 2. c4 e6 3. Nf3 d5 4. Nc3 Be7 5. Bg5 O-O 6. e3 h6 7. Bxf6",
  "moves": [
   "d4",
   "Nf6",
   "c4",
   "e6",
   "Nf3",
   "d5",
   "Nc3",
   "Be7",
   "Bg5",
   "O-O",
   "e3",
   "h6",
   "Bxf6"
  ],
  "family": "Queen's Gambit Declined",
  "ideas": "Black holds d5 with ...e6 and develops behind the pawn chain, freeing the game with ...c5 or ...e5. White uses space, pressure on d5, and a possible minority attack."
 },
 {
  "eco": "D58",
  "name": "Queen's Gambit Declined: Tartakower Defense",
  "pgn": "1. d4 Nf6 2. c4 e6 3. Nf3 d5 4. Nc3 Be7 5. Bg5 h6 6. Bh4 O-O 7. e3 b6",
  "moves": [
   "d4",
   "Nf6",
   "c4",
   "e6",
   "Nf3",
   "d5",
   "Nc3",
   "Be7",
   "Bg5",
   "h6",
   "Bh4",
   "O-O",
   "e3",
   "b6"
  ],
  "family": "Queen's Gambit Declined",
  "ideas": "Black holds d5 with ...e6 and develops behind the pawn chain, freeing the game with ...c5 or ...e5. White uses space, pressure on d5, and a possible minority attack."
 },
 {
  "eco": "D60",
  "name": "Queen's Gambit Declined: Orthodox Defense",
  "pgn": "1. d4 Nf6 2. c4 e6 3. Nf3 d5 4. Nc3 Be7 5. Bg5 O-O 6. e3 Nbd7",
  "moves": [
   "d4",
   "Nf6",
   "c4",
   "e6",
   "Nf3",
   "d5",
   "Nc3",
   "Be7",
   "Bg5",
   "O-O",
   "e3",
   "Nbd7"
  ],
  "family": "Queen's Gambit Declined",
  "ideas": "Black holds d5 with ...e6 and develops behind the pawn chain, freeing the game with ...c5 or ...e5. White uses space, pressure on d5, and a possible minority attack."
 },
 {
  "eco": "D71",
  "name": "Neo-Grünfeld Defense: Exchange Variation",
  "pgn": "1. c4 Nf6 2. g3 g6 3. Bg2 Bg7 4. d4 d5 5. cxd5 Nxd5 6. Nf3",
  "moves": [
   "c4",
   "Nf6",
   "g3",
   "g6",
   "Bg2",
   "Bg7",
   "d4",
   "d5",
   "cxd5",
   "Nxd5",
   "Nf3"
  ],
  "family": "Grünfeld Defense",
  "ideas": "Black invites a big White centre, then attacks it with ...c5, the g7-bishop, and ...Nc6/Qa5 pressure on d4. The early exchange clarifies the pawn structure; play for the resulting majority and outposts."
 },
 {
  "eco": "D74",
  "name": "Neo-Grünfeld Defense: Delayed Exchange Variation",
  "pgn": "1. d4 Nf6 2. c4 g6 3. Nf3 Bg7 4. g3 O-O 5. Bg2 d5 6. cxd5 Nxd5 7. O-O",
  "moves": [
   "d4",
   "Nf6",
   "c4",
   "g6",
   "Nf3",
   "Bg7",
   "g3",
   "O-O",
   "Bg2",
   "d5",
   "cxd5",
   "Nxd5",
   "O-O"
  ],
  "family": "Grünfeld Defense",
  "ideas": "Black invites a big White centre, then attacks it with ...c5, the g7-bishop, and ...Nc6/Qa5 pressure on d4. The early exchange clarifies the pawn structure; play for the resulting majority and outposts."
 },
 {
  "eco": "D77",
  "name": "Neo-Grünfeld Defense: Classical Variation",
  "pgn": "1. d4 Nf6 2. Nf3 g6 3. g3 Bg7 4. Bg2 O-O 5. O-O d5 6. c4",
  "moves": [
   "d4",
   "Nf6",
   "Nf3",
   "g6",
   "g3",
   "Bg7",
   "Bg2",
   "O-O",
   "O-O",
   "d5",
   "c4"
  ],
  "family": "Grünfeld Defense",
  "ideas": "Black invites a big White centre, then attacks it with ...c5, the g7-bishop, and ...Nc6/Qa5 pressure on d4."
 },
 {
  "eco": "D78",
  "name": "Neo-Grünfeld Defense: Classical Variation, Original Defense",
  "pgn": "1. d4 Nf6 2. c4 g6 3. Nf3 Bg7 4. g3 O-O 5. Bg2 c6 6. O-O d5",
  "moves": [
   "d4",
   "Nf6",
   "c4",
   "g6",
   "Nf3",
   "Bg7",
   "g3",
   "O-O",
   "Bg2",
   "c6",
   "O-O",
   "d5"
  ],
  "family": "Grünfeld Defense",
  "ideas": "Black invites a big White centre, then attacks it with ...c5, the g7-bishop, and ...Nc6/Qa5 pressure on d4."
 },
 {
  "eco": "D80",
  "name": "Grünfeld Defense",
  "pgn": "1. d4 Nf6 2. c4 g6 3. Nc3 d5",
  "moves": [
   "d4",
   "Nf6",
   "c4",
   "g6",
   "Nc3",
   "d5"
  ],
  "family": "Grünfeld Defense",
  "ideas": "Black invites a big White centre, then attacks it with ...c5, the g7-bishop, and ...Nc6/Qa5 pressure on d4."
 },
 {
  "eco": "D80",
  "name": "Grünfeld Defense: Zaitsev Gambit",
  "pgn": "1. d4 Nf6 2. c4 g6 3. Nc3 d5 4. h4",
  "moves": [
   "d4",
   "Nf6",
   "c4",
   "g6",
   "Nc3",
   "d5",
   "h4"
  ],
  "family": "Grünfeld Defense",
  "ideas": "Black invites a big White centre, then attacks it with ...c5, the g7-bishop, and ...Nc6/Qa5 pressure on d4. A pawn is offered for development and open lines; the accepting side must return it or defend accurately."
 },
 {
  "eco": "D81",
  "name": "Grünfeld Defense: Russian Variation, Accelerated Variation",
  "pgn": "1. d4 Nf6 2. c4 g6 3. Nc3 d5 4. Qb3",
  "moves": [
   "d4",
   "Nf6",
   "c4",
   "g6",
   "Nc3",
   "d5",
   "Qb3"
  ],
  "family": "Grünfeld Defense",
  "ideas": "Black invites a big White centre, then attacks it with ...c5, the g7-bishop, and ...Nc6/Qa5 pressure on d4."
 },
 {
  "eco": "D85",
  "name": "Grünfeld Defense: Exchange Variation",
  "pgn": "1. d4 Nf6 2. c4 g6 3. Nc3 d5 4. cxd5 Nxd5",
  "moves": [
   "d4",
   "Nf6",
   "c4",
   "g6",
   "Nc3",
   "d5",
   "cxd5",
   "Nxd5"
  ],
  "family": "Grünfeld Defense",
  "ideas": "Black invites a big White centre, then attacks it with ...c5, the g7-bishop, and ...Nc6/Qa5 pressure on d4. The early exchange clarifies the pawn structure; play for the resulting majority and outposts."
 },
 {
  "eco": "D95",
  "name": "Grünfeld Defense: Botvinnik Variation",
  "pgn": "1. d4 Nf6 2. c4 g6 3. Nc3 d5 4. Nf3 Bg7 5. e3 O-O 6. Qb3 e6",
  "moves": [
   "d4",
   "Nf6",
   "c4",
   "g6",
   "Nc3",
   "d5",
   "Nf3",
   "Bg7",
   "e3",
   "O-O",
   "Qb3",
   "e6"
  ],
  "family": "Grünfeld Defense",
  "ideas": "Black invites a big White centre, then attacks it with ...c5, the g7-bishop, and ...Nc6/Qa5 pressure on d4."
 },
 {
  "eco": "D96",
  "name": "Grünfeld Defense: Russian Variation",
  "pgn": "1. d4 Nf6 2. c4 g6 3. Nc3 d5 4. Nf3 Bg7 5. Qb3",
  "moves": [
   "d4",
   "Nf6",
   "c4",
   "g6",
   "Nc3",
   "d5",
   "Nf3",
   "Bg7",
   "Qb3"
  ],
  "family": "Grünfeld Defense",
  "ideas": "Black invites a big White centre, then attacks it with ...c5, the g7-bishop, and ...Nc6/Qa5 pressure on d4."
 },
 {
  "eco": "E00",
  "name": "Indian Defense",
  "pgn": "1. d4 Nf6 2. c4 e6 3. Qb3",
  "moves": [
   "d4",
   "Nf6",
   "c4",
   "e6",
   "Qb3"
  ],
  "family": "Indian Defense",
  "ideas": "Flexible ...Nf6 delays committing the centre pawns, transposing toward King's Indian, Nimzo-Indian, or London structures."
 },
 {
  "eco": "E00",
  "name": "Catalan Opening",
  "pgn": "1. d4 Nf6 2. c4 e6 3. g3 d5",
  "moves": [
   "d4",
   "Nf6",
   "c4",
   "e6",
   "g3",
   "d5"
  ],
  "family": "Catalan Opening",
  "ideas": "g3 and Bg2 pressure d5 and b7 along the long diagonal. White usually recovers the c4 pawn with positional pressure; Black holds it or breaks with ...c5/...b5. The open centre rewards faster development and piece activity."
 },
 {
  "eco": "E00",
  "name": "Catalan Opening: Hungarian Gambit",
  "pgn": "1. d4 Nf6 2. c4 e6 3. g3 e5",
  "moves": [
   "d4",
   "Nf6",
   "c4",
   "e6",
   "g3",
   "e5"
  ],
  "family": "Catalan Opening",
  "ideas": "g3 and Bg2 pressure d5 and b7 along the long diagonal. White usually recovers the c4 pawn with positional pressure; Black holds it or breaks with ...c5/...b5. The open centre rewards faster development and piece activity."
 },
 {
  "eco": "E01",
  "name": "Catalan Opening: Tarrasch Defense",
  "pgn": "1. d4 Nf6 2. c4 e6 3. g3 d5 4. Bg2 c5 5. Nf3 Nc6",
  "moves": [
   "d4",
   "Nf6",
   "c4",
   "e6",
   "g3",
   "d5",
   "Bg2",
   "c5",
   "Nf3",
   "Nc6"
  ],
  "family": "Catalan Opening",
  "ideas": "g3 and Bg2 pressure d5 and b7 along the long diagonal. White usually recovers the c4 pawn with positional pressure; Black holds it or breaks with ...c5/...b5. The open centre rewards faster development and piece activity."
 },
 {
  "eco": "E03",
  "name": "Catalan Opening: Open Defense",
  "pgn": "1. d4 Nf6 2. c4 e6 3. g3 d5 4. Bg2 dxc4 5. Qa4+ Nbd7 6. Qxc4",
  "moves": [
   "d4",
   "Nf6",
   "c4",
   "e6",
   "g3",
   "d5",
   "Bg2",
   "dxc4",
   "Qa4+",
   "Nbd7",
   "Qxc4"
  ],
  "family": "Catalan Opening",
  "ideas": "g3 and Bg2 pressure d5 and b7 along the long diagonal. White usually recovers the c4 pawn with positional pressure; Black holds it or breaks with ...c5/...b5. The open centre rewards faster development and piece activity."
 },
 {
  "eco": "E04",
  "name": "Catalan Opening: Open Defense, Modern Sharp Variation",
  "pgn": "1. d4 Nf6 2. c4 e6 3. g3 d5 4. Bg2 dxc4 5. Nf3 Nc6 6. Qa4 Bb4+",
  "moves": [
   "d4",
   "Nf6",
   "c4",
   "e6",
   "g3",
   "d5",
   "Bg2",
   "dxc4",
   "Nf3",
   "Nc6",
   "Qa4",
   "Bb4+"
  ],
  "family": "Catalan Opening",
  "ideas": "g3 and Bg2 pressure d5 and b7 along the long diagonal. White usually recovers the c4 pawn with positional pressure; Black holds it or breaks with ...c5/...b5. The open centre rewards faster development and piece activity."
 },
 {
  "eco": "E05",
  "name": "Catalan Opening: Open Defense, Classical Line",
  "pgn": "1. d4 Nf6 2. c4 e6 3. Nf3 d5 4. g3 Be7 5. Bg2 O-O 6. O-O dxc4",
  "moves": [
   "d4",
   "Nf6",
   "c4",
   "e6",
   "Nf3",
   "d5",
   "g3",
   "Be7",
   "Bg2",
   "O-O",
   "O-O",
   "dxc4"
  ],
  "family": "Catalan Opening",
  "ideas": "g3 and Bg2 pressure d5 and b7 along the long diagonal. White usually recovers the c4 pawn with positional pressure; Black holds it or breaks with ...c5/...b5. The open centre rewards faster development and piece activity."
 },
 {
  "eco": "E06",
  "name": "Catalan Opening: Closed",
  "pgn": "1. c4 e6 2. Nf3 d5 3. g3 Nf6 4. Bg2 Be7 5. d4 O-O 6. O-O c6",
  "moves": [
   "c4",
   "e6",
   "Nf3",
   "d5",
   "g3",
   "Nf6",
   "Bg2",
   "Be7",
   "d4",
   "O-O",
   "O-O",
   "c6"
  ],
  "family": "Catalan Opening",
  "ideas": "g3 and Bg2 pressure d5 and b7 along the long diagonal. White usually recovers the c4 pawn with positional pressure; Black holds it or breaks with ...c5/...b5. The closed centre favours manoeuvring and wing pawn breaks over direct tactics."
 },
 {
  "eco": "E07",
  "name": "Catalan Opening: Closed",
  "pgn": "1. d4 Nf6 2. c4 e6 3. g3 d5 4. Bg2 Be7 5. Nf3 O-O 6. O-O Nbd7",
  "moves": [
   "d4",
   "Nf6",
   "c4",
   "e6",
   "g3",
   "d5",
   "Bg2",
   "Be7",
   "Nf3",
   "O-O",
   "O-O",
   "Nbd7"
  ],
  "family": "Catalan Opening",
  "ideas": "g3 and Bg2 pressure d5 and b7 along the long diagonal. White usually recovers the c4 pawn with positional pressure; Black holds it or breaks with ...c5/...b5. The closed centre favours manoeuvring and wing pawn breaks over direct tactics."
 },
 {
  "eco": "E11",
  "name": "Bogo-Indian Defense",
  "pgn": "1. d4 Nf6 2. c4 e6 3. Nf3 Bb4+",
  "moves": [
   "d4",
   "Nf6",
   "c4",
   "e6",
   "Nf3",
   "Bb4+"
  ],
  "family": "Bogo-Indian Defense",
  "ideas": "...Bb4+ forces White to block with Bd2, Nbd2, or c3, after which Black builds with ...d5 or ...b6 structures."
 },
 {
  "eco": "E11",
  "name": "Bogo-Indian Defense: Exchange Variation",
  "pgn": "1. d4 Nf6 2. c4 e6 3. Nf3 Bb4+ 4. Bd2 Bxd2+",
  "moves": [
   "d4",
   "Nf6",
   "c4",
   "e6",
   "Nf3",
   "Bb4+",
   "Bd2",
   "Bxd2+"
  ],
  "family": "Bogo-Indian Defense",
  "ideas": "...Bb4+ forces White to block with Bd2, Nbd2, or c3, after which Black builds with ...d5 or ...b6 structures. The early exchange clarifies the pawn structure; play for the resulting majority and outposts."
 },
 {
  "eco": "E11",
  "name": "Bogo-Indian Defense: Haiti Variation",
  "pgn": "1. d4 Nf6 2. c4 e6 3. Nf3 Bb4+ 4. Bd2 Nc6",
  "moves": [
   "d4",
   "Nf6",
   "c4",
   "e6",
   "Nf3",
   "Bb4+",
   "Bd2",
   "Nc6"
  ],
  "family": "Bogo-Indian Defense",
  "ideas": "...Bb4+ forces White to block with Bd2, Nbd2, or c3, after which Black builds with ...d5 or ...b6 structures."
 },
 {
  "eco": "E11",
  "name": "Bogo-Indian Defense: Retreat Variation",
  "pgn": "1. d4 Nf6 2. c4 e6 3. g3 Bb4+ 4. Bd2 Be7 5. Bg2 d5 6. Nf3",
  "moves": [
   "d4",
   "Nf6",
   "c4",
   "e6",
   "g3",
   "Bb4+",
   "Bd2",
   "Be7",
   "Bg2",
   "d5",
   "Nf3"
  ],
  "family": "Bogo-Indian Defense",
  "ideas": "...Bb4+ forces White to block with Bd2, Nbd2, or c3, after which Black builds with ...d5 or ...b6 structures."
 },
 {
  "eco": "E12",
  "name": "Queen's Indian Defense",
  "pgn": "1. d4 Nf6 2. c4 e6 3. Nf3 b6",
  "moves": [
   "d4",
   "Nf6",
   "c4",
   "e6",
   "Nf3",
   "b6"
  ],
  "family": "Queen's Indian Defense",
  "ideas": "...b6 and ...Bb7 control e4 along the long diagonal. Black stays flexible for ...d5 or ...c5 breaks while White tries to push e4."
 },
 {
  "eco": "E12",
  "name": "Queen's Indian Defense: Petrosian Variation",
  "pgn": "1. d4 Nf6 2. c4 e6 3. Nf3 b6 4. a3",
  "moves": [
   "d4",
   "Nf6",
   "c4",
   "e6",
   "Nf3",
   "b6",
   "a3"
  ],
  "family": "Queen's Indian Defense",
  "ideas": "...b6 and ...Bb7 control e4 along the long diagonal. Black stays flexible for ...d5 or ...c5 breaks while White tries to push e4."
 },
 {
  "eco": "E12",
  "name": "Queen's Indian Defense: Kasparov-Petrosian Variation",
  "pgn": "1. d4 Nf6 2. c4 e6 3. Nf3 b6 4. a3 Bb7 5. Nc3",
  "moves": [
   "d4",
   "Nf6",
   "c4",
   "e6",
   "Nf3",
   "b6",
   "a3",
   "Bb7",
   "Nc3"
  ],
  "family": "Queen's Indian Defense",
  "ideas": "...b6 and ...Bb7 control e4 along the long diagonal. Black stays flexible for ...d5 or ...c5 breaks while White tries to push e4."
 },
 {
  "eco": "E12",
  "name": "Queen's Indian Defense: Kasparov-Petrosian Variation, Polovodin Gambit",
  "pgn": "1. d4 Nf6 2. c4 e6 3. Nf3 b6 4. Nc3 Bb7 5. a3 d5 6. cxd5 Nxd5 7. e4",
  "moves": [
   "d4",
   "Nf6",
   "c4",
   "e6",
   "Nf3",
   "b6",
   "Nc3",
   "Bb7",
   "a3",
   "d5",
   "cxd5",
   "Nxd5",
   "e4"
  ],
  "family": "Queen's Indian Defense",
  "ideas": "...b6 and ...Bb7 control e4 along the long diagonal. Black stays flexible for ...d5 or ...c5 breaks while White tries to push e4. A pawn is offered for development and open lines; the accepting side must return it or defend accurately."
 },
 {
  "eco": "E14",
  "name": "Queen's Indian Defense: Spassky System",
  "pgn": "1. d4 Nf6 2. c4 e6 3. Nf3 b6 4. e3 Bb7 5. Bd3 d5",
  "moves": [
   "d4",
   "Nf6",
   "c4",
   "e6",
   "Nf3",
   "b6",
   "e3",
   "Bb7",
   "Bd3",
   "d5"
  ],
  "family": "Queen's Indian Defense",
  "ideas": "...b6 and ...Bb7 control e4 along the long diagonal. Black stays flexible for ...d5 or ...c5 breaks while White tries to push e4."
 },
 {
  "eco": "E14",
  "name": "Queen's Indian Defense, with e3",
  "pgn": "1. d4 Nf6 2. Nf3 e6 3. e3 b6 4. Bd3 Bb7 5. O-O c5 6. c4",
  "moves": [
   "d4",
   "Nf6",
   "Nf3",
   "e6",
   "e3",
   "b6",
   "Bd3",
   "Bb7",
   "O-O",
   "c5",
   "c4"
  ],
  "family": "Queen's Indian Defense",
  "ideas": "...b6 and ...Bb7 control e4 along the long diagonal. Black stays flexible for ...d5 or ...c5 breaks while White tries to push e4."
 },
 {
  "eco": "E15",
  "name": "Queen's Indian Defense: Fianchetto Variation",
  "pgn": "1. d4 Nf6 2. c4 e6 3. Nf3 b6 4. g3",
  "moves": [
   "d4",
   "Nf6",
   "c4",
   "e6",
   "Nf3",
   "b6",
   "g3"
  ],
  "family": "Queen's Indian Defense",
  "ideas": "...b6 and ...Bb7 control e4 along the long diagonal. Black stays flexible for ...d5 or ...c5 breaks while White tries to push e4. The fianchettoed bishop pressures the long diagonal and supports central breaks."
 },
 {
  "eco": "E17",
  "name": "Queen's Indian Defense: Classical Variation",
  "pgn": "1. d4 Nf6 2. c4 e6 3. Nf3 b6 4. g3 Bb7 5. Bg2 Be7 6. O-O",
  "moves": [
   "d4",
   "Nf6",
   "c4",
   "e6",
   "Nf3",
   "b6",
   "g3",
   "Bb7",
   "Bg2",
   "Be7",
   "O-O"
  ],
  "family": "Queen's Indian Defense",
  "ideas": "...b6 and ...Bb7 control e4 along the long diagonal. Black stays flexible for ...d5 or ...c5 breaks while White tries to push e4."
 },
 {
  "eco": "E20",
  "name": "Nimzo-Indian Defense: Mikenas Attack",
  "pgn": "1. d4 Nf6 2. c4 e6 3. Nc3 Bb4 4. Qd3",
  "moves": [
   "d4",
   "Nf6",
   "c4",
   "e6",
   "Nc3",
   "Bb4",
   "Qd3"
  ],
  "family": "Nimzo-Indian Defense",
  "ideas": "...Bb4 pins the c3-knight, doubling White's c-pawns or provoking e3/Qc2. Black fights for e4 and breaks with ...c5 or ...d5."
 },
 {
  "eco": "E20",
  "name": "Nimzo-Indian Defense: Romanishin Variation",
  "pgn": "1. d4 Nf6 2. c4 e6 3. Nc3 Bb4 4. Nf3 c5 5. g3 O-O 6. Bg2",
  "moves": [
   "d4",
   "Nf6",
   "c4",
   "e6",
   "Nc3",
   "Bb4",
   "Nf3",
   "c5",
   "g3",
   "O-O",
   "Bg2"
  ],
  "family": "Nimzo-Indian Defense",
  "ideas": "...Bb4 pins the c3-knight, doubling White's c-pawns or provoking e3/Qc2. Black fights for e4 and breaks with ...c5 or ...d5."
 },
 {
  "eco": "E26",
  "name": "Nimzo-Indian Defense: Sämisch Variation",
  "pgn": "1. d4 Nf6 2. c4 e6 3. Nc3 Bb4 4. a3 Bxc3+ 5. bxc3 c5 6. e3",
  "moves": [
   "d4",
   "Nf6",
   "c4",
   "e6",
   "Nc3",
   "Bb4",
   "a3",
   "Bxc3+",
   "bxc3",
   "c5",
   "e3"
  ],
  "family": "Nimzo-Indian Defense",
  "ideas": "...Bb4 pins the c3-knight, doubling White's c-pawns or provoking e3/Qc2. Black fights for e4 and breaks with ...c5 or ...d5."
 },
 {
  "eco": "E30",
  "name": "Nimzo-Indian Defense: Leningrad Variation",
  "pgn": "1. d4 Nf6 2. c4 e6 3. Nc3 Bb4 4. Bg5",
  "moves": [
   "d4",
   "Nf6",
   "c4",
   "e6",
   "Nc3",
   "Bb4",
   "Bg5"
  ],
  "family": "Nimzo-Indian Defense",
  "ideas": "...Bb4 pins the c3-knight, doubling White's c-pawns or provoking e3/Qc2. Black fights for e4 and breaks with ...c5 or ...d5. The Leningrad fianchetto supports the ...e5 break and kingside play."
 },
 {
  "eco": "E32",
  "name": "Nimzo-Indian Defense: Classical Variation",
  "pgn": "1. d4 Nf6 2. c4 e6 3. Nc3 Bb4 4. Qc2",
  "moves": [
   "d4",
   "Nf6",
   "c4",
   "e6",
   "Nc3",
   "Bb4",
   "Qc2"
  ],
  "family": "Nimzo-Indian Defense",
  "ideas": "...Bb4 pins the c3-knight, doubling White's c-pawns or provoking e3/Qc2. Black fights for e4 and breaks with ...c5 or ...d5."
 },
 {
  "eco": "E40",
  "name": "Nimzo-Indian Defense: Rubinstein System, Taimanov Variation",
  "pgn": "1. d4 Nf6 2. c4 e6 3. Nc3 Bb4 4. e3 Nc6",
  "moves": [
   "d4",
   "Nf6",
   "c4",
   "e6",
   "Nc3",
   "Bb4",
   "e3",
   "Nc6"
  ],
  "family": "Nimzo-Indian Defense",
  "ideas": "...Bb4 pins the c3-knight, doubling White's c-pawns or provoking e3/Qc2. Black fights for e4 and breaks with ...c5 or ...d5."
 },
 {
  "eco": "E41",
  "name": "Nimzo-Indian Defense: Rubinstein System",
  "pgn": "1. d4 Nf6 2. c4 e6 3. Nc3 Bb4 4. e3 c5",
  "moves": [
   "d4",
   "Nf6",
   "c4",
   "e6",
   "Nc3",
   "Bb4",
   "e3",
   "c5"
  ],
  "family": "Nimzo-Indian Defense",
  "ideas": "...Bb4 pins the c3-knight, doubling White's c-pawns or provoking e3/Qc2. Black fights for e4 and breaks with ...c5 or ...d5."
 },
 {
  "eco": "E43",
  "name": "Nimzo-Indian Defense: St. Petersburg Variation",
  "pgn": "1. d4 Nf6 2. c4 e6 3. Nc3 Bb4 4. Nf3 b6 5. e3 Ne4 6. Qc2",
  "moves": [
   "d4",
   "Nf6",
   "c4",
   "e6",
   "Nc3",
   "Bb4",
   "Nf3",
   "b6",
   "e3",
   "Ne4",
   "Qc2"
  ],
  "family": "Nimzo-Indian Defense",
  "ideas": "...Bb4 pins the c3-knight, doubling White's c-pawns or provoking e3/Qc2. Black fights for e4 and breaks with ...c5 or ...d5."
 },
 {
  "eco": "E46",
  "name": "Nimzo-Indian Defense: Simagin Variation",
  "pgn": "1. d4 Nf6 2. c4 e6 3. Nc3 Bb4 4. e3 O-O 5. Ne2 d5 6. a3 Bd6",
  "moves": [
   "d4",
   "Nf6",
   "c4",
   "e6",
   "Nc3",
   "Bb4",
   "e3",
   "O-O",
   "Ne2",
   "d5",
   "a3",
   "Bd6"
  ],
  "family": "Nimzo-Indian Defense",
  "ideas": "...Bb4 pins the c3-knight, doubling White's c-pawns or provoking e3/Qc2. Black fights for e4 and breaks with ...c5 or ...d5."
 },
 {
  "eco": "E47",
  "name": "Nimzo-Indian Defense: Normal Variation",
  "pgn": "1. d4 Nf6 2. c4 e6 3. Nc3 Bb4 4. e3 O-O 5. Bd3",
  "moves": [
   "d4",
   "Nf6",
   "c4",
   "e6",
   "Nc3",
   "Bb4",
   "e3",
   "O-O",
   "Bd3"
  ],
  "family": "Nimzo-Indian Defense",
  "ideas": "...Bb4 pins the c3-knight, doubling White's c-pawns or provoking e3/Qc2. Black fights for e4 and breaks with ...c5 or ...d5."
 },
 {
  "eco": "E48",
  "name": "Nimzo-Indian Defense: Ragozin Defense",
  "pgn": "1. d4 Nf6 2. c4 e6 3. Nc3 Bb4 4. e3 O-O 5. Bd3 d5 6. Nf3 Nc6 7. O-O",
  "moves": [
   "d4",
   "Nf6",
   "c4",
   "e6",
   "Nc3",
   "Bb4",
   "e3",
   "O-O",
   "Bd3",
   "d5",
   "Nf3",
   "Nc6",
   "O-O"
  ],
  "family": "Nimzo-Indian Defense",
  "ideas": "...Bb4 pins the c3-knight, doubling White's c-pawns or provoking e3/Qc2. Black fights for e4 and breaks with ...c5 or ...d5."
 },
 {
  "eco": "E50",
  "name": "Nimzo-Indian Defense",
  "pgn": "1. d4 Nf6 2. c4 e6 3. Nc3 Bb4 4. e3 O-O 5. Nf3",
  "moves": [
   "d4",
   "Nf6",
   "c4",
   "e6",
   "Nc3",
   "Bb4",
   "e3",
   "O-O",
   "Nf3"
  ],
  "family": "Nimzo-Indian Defense",
  "ideas": "...Bb4 pins the c3-knight, doubling White's c-pawns or provoking e3/Qc2. Black fights for e4 and breaks with ...c5 or ...d5."
 },
 {
  "eco": "E51",
  "name": "Nimzo-Indian Defense: Normal Variation, Sämisch Deferred",
  "pgn": "1. d4 Nf6 2. c4 e6 3. Nc3 Bb4 4. e3 O-O 5. Nf3 d5 6. a3",
  "moves": [
   "d4",
   "Nf6",
   "c4",
   "e6",
   "Nc3",
   "Bb4",
   "e3",
   "O-O",
   "Nf3",
   "d5",
   "a3"
  ],
  "family": "Nimzo-Indian Defense",
  "ideas": "...Bb4 pins the c3-knight, doubling White's c-pawns or provoking e3/Qc2. Black fights for e4 and breaks with ...c5 or ...d5."
 },
 {
  "eco": "E51",
  "name": "Nimzo-Indian Defense: Ragozin Variation",
  "pgn": "1. d4 Nf6 2. c4 e6 3. Nc3 Bb4 4. e3 O-O 5. Bd3 d5 6. Nf3 Nc6 7. O-O dxc4",
  "moves": [
   "d4",
   "Nf6",
   "c4",
   "e6",
   "Nc3",
   "Bb4",
   "e3",
   "O-O",
   "Bd3",
   "d5",
   "Nf3",
   "Nc6",
   "O-O",
   "dxc4"
  ],
  "family": "Nimzo-Indian Defense",
  "ideas": "...Bb4 pins the c3-knight, doubling White's c-pawns or provoking e3/Qc2. Black fights for e4 and breaks with ...c5 or ...d5."
 },
 {
  "eco": "E60",
  "name": "King's Indian Defense: Fianchetto Variation",
  "pgn": "1. d4 Nf6 2. c4 g6 3. Nf3 Bg7 4. g3",
  "moves": [
   "d4",
   "Nf6",
   "c4",
   "g6",
   "Nf3",
   "Bg7",
   "g3"
  ],
  "family": "King's Indian Defense",
  "ideas": "Black concedes the centre, fianchettoes on g7, then strikes with ...e5 or ...c5 and a kingside pawn storm. White uses central space and queenside expansion with c5. The fianchettoed bishop pressures the long diagonal and supports central breaks."
 },
 {
  "eco": "E60",
  "name": "King's Indian Defense: Semi-Classical Variation, Hollywood Variation",
  "pgn": "1. d4 Nf6 2. Nf3 g6 3. c4 Bg7 4. Nc3 O-O 5. e3 d6 6. Be2 Nc6",
  "moves": [
   "d4",
   "Nf6",
   "Nf3",
   "g6",
   "c4",
   "Bg7",
   "Nc3",
   "O-O",
   "e3",
   "d6",
   "Be2",
   "Nc6"
  ],
  "family": "King's Indian Defense",
  "ideas": "Black concedes the centre, fianchettoes on g7, then strikes with ...e5 or ...c5 and a kingside pawn storm. White uses central space and queenside expansion with c5."
 },
 {
  "eco": "E61",
  "name": "King's Indian Defense",
  "pgn": "1. d4 Nf6 2. c4 g6 3. Nc3",
  "moves": [
   "d4",
   "Nf6",
   "c4",
   "g6",
   "Nc3"
  ],
  "family": "King's Indian Defense",
  "ideas": "Black concedes the centre, fianchettoes on g7, then strikes with ...e5 or ...c5 and a kingside pawn storm. White uses central space and queenside expansion with c5."
 },
 {
  "eco": "E61",
  "name": "King's Indian Defense: Semi-Classical Variation",
  "pgn": "1. d4 Nf6 2. c4 g6 3. Nc3 Bg7 4. Nf3 O-O 5. e3 d6 6. Be2",
  "moves": [
   "d4",
   "Nf6",
   "c4",
   "g6",
   "Nc3",
   "Bg7",
   "Nf3",
   "O-O",
   "e3",
   "d6",
   "Be2"
  ],
  "family": "King's Indian Defense",
  "ideas": "Black concedes the centre, fianchettoes on g7, then strikes with ...e5 or ...c5 and a kingside pawn storm. White uses central space and queenside expansion with c5."
 },
 {
  "eco": "E67",
  "name": "King's Indian Defense: Fianchetto Variation, Debrecen Defense",
  "pgn": "1. d4 Nf6 2. c4 g6 3. g3 Bg7 4. Bg2 O-O 5. Nc3 d6 6. Nf3 Nbd7",
  "moves": [
   "d4",
   "Nf6",
   "c4",
   "g6",
   "g3",
   "Bg7",
   "Bg2",
   "O-O",
   "Nc3",
   "d6",
   "Nf3",
   "Nbd7"
  ],
  "family": "King's Indian Defense",
  "ideas": "Black concedes the centre, fianchettoes on g7, then strikes with ...e5 or ...c5 and a kingside pawn storm. White uses central space and queenside expansion with c5. The fianchettoed bishop pressures the long diagonal and supports central breaks."
 },
 {
  "eco": "E70",
  "name": "King's Indian Defense: Normal Variation",
  "pgn": "1. d4 Nf6 2. c4 g6 3. Nc3 Bg7 4. e4 d6",
  "moves": [
   "d4",
   "Nf6",
   "c4",
   "g6",
   "Nc3",
   "Bg7",
   "e4",
   "d6"
  ],
  "family": "King's Indian Defense",
  "ideas": "Black concedes the centre, fianchettoes on g7, then strikes with ...e5 or ...c5 and a kingside pawn storm. White uses central space and queenside expansion with c5."
 },
 {
  "eco": "E70",
  "name": "King's Indian Defense: Accelerated Averbakh Variation",
  "pgn": "1. d4 Nf6 2. c4 g6 3. Nc3 Bg7 4. e4 d6 5. Bg5",
  "moves": [
   "d4",
   "Nf6",
   "c4",
   "g6",
   "Nc3",
   "Bg7",
   "e4",
   "d6",
   "Bg5"
  ],
  "family": "King's Indian Defense",
  "ideas": "Black concedes the centre, fianchettoes on g7, then strikes with ...e5 or ...c5 and a kingside pawn storm. White uses central space and queenside expansion with c5."
 },
 {
  "eco": "E71",
  "name": "King's Indian Defense: Karpov System",
  "pgn": "1. d4 Nf6 2. c4 g6 3. Nc3 Bg7 4. e4 d6 5. h3 O-O 6. Be3",
  "moves": [
   "d4",
   "Nf6",
   "c4",
   "g6",
   "Nc3",
   "Bg7",
   "e4",
   "d6",
   "h3",
   "O-O",
   "Be3"
  ],
  "family": "King's Indian Defense",
  "ideas": "Black concedes the centre, fianchettoes on g7, then strikes with ...e5 or ...c5 and a kingside pawn storm. White uses central space and queenside expansion with c5."
 },
 {
  "eco": "E73",
  "name": "King's Indian Defense: Averbakh Variation",
  "pgn": "1. d4 Nf6 2. c4 g6 3. Nc3 Bg7 4. e4 d6 5. Be2 O-O 6. Bg5",
  "moves": [
   "d4",
   "Nf6",
   "c4",
   "g6",
   "Nc3",
   "Bg7",
   "e4",
   "d6",
   "Be2",
   "O-O",
   "Bg5"
  ],
  "family": "King's Indian Defense",
  "ideas": "Black concedes the centre, fianchettoes on g7, then strikes with ...e5 or ...c5 and a kingside pawn storm. White uses central space and queenside expansion with c5."
 },
 {
  "eco": "E73",
  "name": "King's Indian Defense: Semi-Averbakh System",
  "pgn": "1. d4 Nf6 2. c4 g6 3. Nc3 Bg7 4. e4 d6 5. Be2 O-O 6. Be3",
  "moves": [
   "d4",
   "Nf6",
   "c4",
   "g6",
   "Nc3",
   "Bg7",
   "e4",
   "d6",
   "Be2",
   "O-O",
   "Be3"
  ],
  "family": "King's Indian Defense",
  "ideas": "Black concedes the centre, fianchettoes on g7, then strikes with ...e5 or ...c5 and a kingside pawn storm. White uses central space and queenside expansion with c5."
 },
 {
  "eco": "E76",
  "name": "King's Indian Defense: Four Pawns Attack, Modern Defense",
  "pgn": "1. d4 Nf6 2. c4 g6 3. Nc3 Bg7 4. e4 d6 5. f4 Na6",
  "moves": [
   "d4",
   "Nf6",
   "c4",
   "g6",
   "Nc3",
   "Bg7",
   "e4",
   "d6",
   "f4",
   "Na6"
  ],
  "family": "King's Indian Defense",
  "ideas": "Black concedes the centre, fianchettoes on g7, then strikes with ...e5 or ...c5 and a kingside pawn storm. White uses central space and queenside expansion with c5."
 },
 {
  "eco": "E77",
  "name": "King's Indian Defense: Four Pawns Attack",
  "pgn": "1. d4 Nf6 2. c4 g6 3. Nc3 Bg7 4. e4 d6 5. Be2 O-O 6. f4",
  "moves": [
   "d4",
   "Nf6",
   "c4",
   "g6",
   "Nc3",
   "Bg7",
   "e4",
   "d6",
   "Be2",
   "O-O",
   "f4"
  ],
  "family": "King's Indian Defense",
  "ideas": "Black concedes the centre, fianchettoes on g7, then strikes with ...e5 or ...c5 and a kingside pawn storm. White uses central space and queenside expansion with c5."
 },
 {
  "eco": "E80",
  "name": "King's Indian Defense: Sämisch Variation",
  "pgn": "1. d4 Nf6 2. c4 g6 3. Nc3 Bg7 4. e4 d6 5. f3",
  "moves": [
   "d4",
   "Nf6",
   "c4",
   "g6",
   "Nc3",
   "Bg7",
   "e4",
   "d6",
   "f3"
  ],
  "family": "King's Indian Defense",
  "ideas": "Black concedes the centre, fianchettoes on g7, then strikes with ...e5 or ...c5 and a kingside pawn storm. White uses central space and queenside expansion with c5."
 },
 {
  "eco": "E81",
  "name": "King's Indian Defense: Steiner Attack",
  "pgn": "1. d4 Nf6 2. c4 g6 3. Nc3 Bg7 4. e4 d6 5. f3 O-O 6. Bg5",
  "moves": [
   "d4",
   "Nf6",
   "c4",
   "g6",
   "Nc3",
   "Bg7",
   "e4",
   "d6",
   "f3",
   "O-O",
   "Bg5"
  ],
  "family": "King's Indian Defense",
  "ideas": "Black concedes the centre, fianchettoes on g7, then strikes with ...e5 or ...c5 and a kingside pawn storm. White uses central space and queenside expansion with c5."
 },
 {
  "eco": "E91",
  "name": "King's Indian Defense: Orthodox Variation",
  "pgn": "1. d4 Nf6 2. c4 g6 3. Nc3 Bg7 4. e4 d6 5. Nf3 O-O 6. Be2",
  "moves": [
   "d4",
   "Nf6",
   "c4",
   "g6",
   "Nc3",
   "Bg7",
   "e4",
   "d6",
   "Nf3",
   "O-O",
   "Be2"
  ],
  "family": "King's Indian Defense",
  "ideas": "Black concedes the centre, fianchettoes on g7, then strikes with ...e5 or ...c5 and a kingside pawn storm. White uses central space and queenside expansion with c5."
 },
 {
  "eco": "E92",
  "name": "King's Indian Defense: Exchange Variation",
  "pgn": "1. d4 Nf6 2. c4 g6 3. Nc3 Bg7 4. e4 d6 5. Nf3 O-O 6. Be2 e5 7. dxe5",
  "moves": [
   "d4",
   "Nf6",
   "c4",
   "g6",
   "Nc3",
   "Bg7",
   "e4",
   "d6",
   "Nf3",
   "O-O",
   "Be2",
   "e5",
   "dxe5"
  ],
  "family": "King's Indian Defense",
  "ideas": "Black concedes the centre, fianchettoes on g7, then strikes with ...e5 or ...c5 and a kingside pawn storm. White uses central space and queenside expansion with c5. The early exchange clarifies the pawn structure; play for the resulting majority and outposts."
 },
 {
  "eco": "E92",
  "name": "King's Indian Defense: Petrosian Variation",
  "pgn": "1. d4 Nf6 2. c4 g6 3. Nc3 Bg7 4. e4 d6 5. Nf3 O-O 6. Be2 e5 7. d5",
  "moves": [
   "d4",
   "Nf6",
   "c4",
   "g6",
   "Nc3",
   "Bg7",
   "e4",
   "d6",
   "Nf3",
   "O-O",
   "Be2",
   "e5",
   "d5"
  ],
  "family": "King's Indian Defense",
  "ideas": "Black concedes the centre, fianchettoes on g7, then strikes with ...e5 or ...c5 and a kingside pawn storm. White uses central space and queenside expansion with c5."
 },
 {
  "eco": "E94",
  "name": "King's Indian Defense: Orthodox Variation, Positional Defense",
  "pgn": "1. d4 Nf6 2. c4 d6 3. Nc3 Nbd7 4. e4 e5 5. Nf3 g6 6. Be2 Bg7 7. O-O O-O",
  "moves": [
   "d4",
   "Nf6",
   "c4",
   "d6",
   "Nc3",
   "Nbd7",
   "e4",
   "e5",
   "Nf3",
   "g6",
   "Be2",
   "Bg7",
   "O-O",
   "O-O"
  ],
  "family": "King's Indian Defense",
  "ideas": "Black concedes the centre, fianchettoes on g7, then strikes with ...e5 or ...c5 and a kingside pawn storm. White uses central space and queenside expansion with c5."
 }
];
if (typeof module !== 'undefined' && module.exports) {
  module.exports = OPENINGS_DATA;
  module.exports.OPENINGS_DATA = OPENINGS_DATA;
}
