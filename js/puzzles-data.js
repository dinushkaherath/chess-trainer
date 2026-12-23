/* Puzzles data: 24 original, hand-constructed tactical puzzles
 * (mate in 1/2, fork, pin, skewer, back rank, smothered mate,
 * discovered attack/check). Positions were constructed for this project
 * and each solution was verified for legality; mate-in-2 keys were
 * checked against every legal reply. No third-party puzzle content.
 *
 * Future import path: the Lichess puzzle database is CC0 and can be
 * imported at scale from https://database.lichess.org/#puzzles
 * (documented in the project README); map its FEN/Moves/Rating/Themes
 * fields onto {id, fen, solution (UCI), theme, rating, hint} here.
 *
 * Fields: {id, fen, solution: [UCI moves, alternating sides],
 *          theme, rating, hint}. Side to move is in the FEN. */
var PUZZLES_DATA = [
  { id: "back-rank-1", fen: "6k1/5ppp/8/8/8/8/5PPP/3R2K1 w - - 0 1",
    solution: ["d1d8"], theme: "back-rank mate in 1", rating: 800,
    hint: "The king's own pawns close every escape square." },
  { id: "scholars-mate", fen: "r1bqkb1r/pppp1ppp/2n2n2/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR w KQkq - 0 1",
    solution: ["h5f7"], theme: "mate in 1", rating: 700,
    hint: "Queen and bishop both aim at the pawn beside the king." },
  { id: "smothered-1", fen: "6rk/6pp/7N/8/8/8/8/6K1 w - - 0 1",
    solution: ["h6f7"], theme: "smothered mate in 1", rating: 1000,
    hint: "A knight check cannot be blocked; look at the corner." },
  { id: "back-rank-black", fen: "3r2k1/5ppp/8/8/8/8/5PPP/6K1 b - - 0 1",
    solution: ["d8d1"], theme: "back-rank mate in 1", rating: 800,
    hint: "Black to move: the white king is trapped by its own pawns." },
  { id: "arabian-mate", fen: "7k/8/5N2/8/8/8/8/6RK w - - 0 1",
    solution: ["g1g8"], theme: "mate in 1", rating: 900,
    hint: "The knight covers the corner king's flight squares." },
  { id: "promotion-mate", fen: "7k/5Ppp/8/8/8/8/8/6K1 w - - 0 1",
    solution: ["f7f8q"], theme: "promotion mate in 1", rating: 850,
    hint: "Promote with check along the back rank." },
  { id: "discovered-check-mate-1", fen: "3rkr2/3p1p2/8/8/4B3/8/8/4R1K1 w - - 0 1",
    solution: ["e4g6"], theme: "discovered check mate in 1", rating: 1200,
    hint: "Move the bishop off the e-file; capturing it does not stop the rook." },
  { id: "smothered-2", fen: "5r1k/6pp/8/4N3/8/1Q6/B7/6K1 w - - 0 1",
    solution: ["b3g8", "f8g8", "e5f7"], theme: "smothered mate in 2", rating: 1500,
    hint: "Sacrifice the queen in the corner so the rook smothers its own king." },
  { id: "back-rank-deflection", fen: "3r2k1/2b2ppp/8/8/8/8/3Q1PPP/3R2K1 w - - 0 1",
    solution: ["d2d8", "c7d8", "d1d8"], theme: "back-rank mate in 2", rating: 1100,
    hint: "The bishop defends the back rank; deflect it with the queen." },
  { id: "bodens-mate", fen: "2k5/1p6/2p1P3/1B6/4QB2/8/8/3R2K1 w - - 0 1",
    solution: ["e4c6", "b7c6", "b5a6"], theme: "mate in 2", rating: 1500,
    hint: "Sacrifice on c6 to open the a6-c8 diagonal for the bishop." },
  { id: "discovered-mate-2", fen: "4k3/2p3P1/2P5/8/4B3/8/8/4R1K1 w - - 0 1",
    solution: ["e4g6", "e8d8", "e1e8"], theme: "discovered check mate in 2", rating: 1400,
    hint: "Uncover the rook; the pawns cover the king's side escapes." },
  { id: "queen-sac-back-rank", fen: "5rk1/5ppp/8/5N2/8/Q7/8/3R2K1 w - - 0 1",
    solution: ["a3f8", "g8f8", "d1d8"], theme: "back-rank mate in 2", rating: 1300,
    hint: "Draw the king onto f8, where the knight covers e7." },
  { id: "rook-sac-mate-2", fen: "7k/6pp/4BP2/4N3/8/8/8/3Q2KR w - - 0 1",
    solution: ["h1h7", "h8h7", "d1h5"], theme: "mate in 2", rating: 1450,
    hint: "Pull the king out with the rook, then check down the h-file." },
  { id: "knight-royal-fork", fen: "4k3/3ppp2/4N3/3q4/8/8/8/4K3 w - - 0 1",
    solution: ["e6c7", "e8d8", "c7d5"], theme: "knight fork", rating: 1100,
    hint: "Check the king and attack the queen with the same knight move." },
  { id: "knight-fork-queen-rook", fen: "3q2kr/8/3NP3/8/8/8/8/6K1 w - - 0 1",
    solution: ["d6f7", "d8e7", "f7h8"], theme: "knight fork", rating: 1200,
    hint: "Attack queen and rook at once; the pawn guards the knight." },
  { id: "pawn-fork", fen: "4k3/8/2n1q3/8/3P4/2N5/8/6K1 w - - 0 1",
    solution: ["d4d5", "e6e7", "d5c6"], theme: "pawn fork", rating: 1000,
    hint: "One pawn step attacks both the knight and the queen." },
  { id: "knight-fork-black", fen: "4k3/8/8/8/3Q4/4n3/3PPP2/4K3 b - - 0 1",
    solution: ["e3c2", "e1d1", "c2d4"], theme: "knight fork", rating: 1100,
    hint: "Black to move: check the king and attack the queen together." },
  { id: "pin-knight", fen: "4k3/8/2n5/1B6/3P4/8/8/4K3 w - - 0 1",
    solution: ["d4d5", "e8e7", "d5c6"], theme: "pin", rating: 1050,
    hint: "The knight is pinned to the king by the bishop; attack it with the pawn." },
  { id: "pin-bishop", fen: "4k3/8/4b3/8/8/8/6N1/4R1K1 w - - 0 1",
    solution: ["g2f4", "e8d7", "f4e6"], theme: "pin", rating: 1150,
    hint: "The bishop cannot leave the e-file; add a knight attacker." },
  { id: "pin-queen", fen: "4k3/3q4/8/1B2N3/8/2N5/8/R5K1 w - - 0 1",
    solution: ["a1d1", "e8d8", "d1d7"], theme: "pin", rating: 1400,
    hint: "The queen is pinned on the diagonal and c6 is covered by the knight; double the attack." },
  { id: "rook-skewer", fen: "4q3/8/4k3/8/8/8/8/R5K1 w - - 0 1",
    solution: ["a1e1", "e6d5", "e1e8"], theme: "skewer", rating: 1000,
    hint: "Check the king with the queen directly behind it on the file." },
  { id: "bishop-skewer", fen: "8/5r2/8/3k4/8/8/2B5/6K1 w - - 0 1",
    solution: ["c2b3", "d5c6", "b3f7"], theme: "skewer", rating: 1150,
    hint: "Check along the diagonal with the rook behind the king." },
  { id: "rook-skewer-black", fen: "r5k1/8/8/8/8/4K3/8/4Q3 b - - 0 1",
    solution: ["a8e8", "e3d4", "e8e1"], theme: "skewer", rating: 1050,
    hint: "Black to move: check the king with the queen behind it." },
  { id: "discovered-attack", fen: "4k3/7q/8/8/4N3/8/2B5/4K3 w - - 0 1",
    solution: ["e4d6", "e8d8", "c2h7"], theme: "discovered attack", rating: 1250,
    hint: "Move the knight with check and uncover the bishop on the queen." }
];
if (typeof module !== 'undefined' && module.exports) {
  module.exports = PUZZLES_DATA;
  module.exports.PUZZLES_DATA = PUZZLES_DATA;
}
