'use strict';
const { test } = require('node:test');
const assert = require('node:assert/strict');
const { Chess, START_FEN } = require('../js/chess.js');

const KIWIPETE = 'r3k2r/p1ppqpb1/bn2pnp1/3PN3/1p2P3/2N2Q1p/PPPBBPPP/R3K2R w KQkq - 0 1';

test('perft: start position', () => {
  const c = new Chess();
  assert.equal(c.perft(1), 20);
  assert.equal(c.perft(2), 400);
  assert.equal(c.perft(3), 8902);
  assert.equal(c.fen(), START_FEN); // perft leaves position untouched
});

test('perft: kiwipete (castling, pins, promotions nearby)', () => {
  const c = new Chess(KIWIPETE);
  assert.equal(c.perft(1), 48);
  assert.equal(c.perft(2), 2039);
  assert.equal(c.perft(3), 97862);
});

test('perft: en-passant / pin position', () => {
  // CPW position 3: en-passant captures that expose the king must be illegal.
  const c = new Chess('8/2p5/3p4/KP5r/1R3p1k/8/4P1P1/8 w - - 0 1');
  assert.equal(c.perft(1), 14);
  assert.equal(c.perft(2), 191);
  assert.equal(c.perft(3), 2812);
});

test('FEN roundtrip', () => {
  const fens = [
    START_FEN,
    KIWIPETE,
    '8/2p5/3p4/KP5r/1R3p1k/8/4P1P1/8 w - - 0 1',
    'rnbqkbnr/pp1ppppp/8/2p5/4P3/8/PPPP1PPP/RNBQKBNR w KQkq c6 0 2',
    '4k3/8/8/8/8/8/4P3/4K3 b - - 37 62',
    'r3k2r/8/8/8/8/8/8/R3K2R b KQkq - 5 9'
  ];
  for (const fen of fens) assert.equal(new Chess(fen).fen(), fen);
});

test('invalid FEN: constructor throws, load() returns false unchanged', () => {
  assert.throws(() => new Chess('not a fen'));
  assert.throws(() => new Chess('8/8/8/8/8/8/8/8 w - - 0 1')); // no kings
  const c = new Chess();
  c.move('e4');
  const before = c.fen();
  assert.equal(c.load('garbage'), false);
  assert.equal(c.fen(), before);
  assert.equal(c.load(KIWIPETE), true);
  assert.equal(c.fen(), KIWIPETE);
});

test('board(), get(), turn(), squareColor()', () => {
  const c = new Chess();
  assert.equal(c.turn(), 'w');
  assert.deepEqual(c.get('e1'), { type: 'k', color: 'w' });
  assert.deepEqual(c.get('d8'), { type: 'q', color: 'b' });
  assert.equal(c.get('e4'), null);
  assert.equal(c.get('zz'), null);
  const board = c.board();
  assert.equal(board.length, 8);
  assert.equal(board[0][0].square, 'a8');
  assert.deepEqual(board[0][4], { square: 'e8', type: 'k', color: 'b' });
  assert.deepEqual(board[7][4], { square: 'e1', type: 'k', color: 'w' });
  assert.equal(board[3][3], null);
  assert.equal(c.squareColor('a1'), 'dark');
  assert.equal(c.squareColor('h1'), 'light');
  assert.equal(c.squareColor('a8'), 'light');
});

test('moves(): SAN list, verbose objects, square filter', () => {
  const c = new Chess();
  const sans = c.moves();
  assert.equal(sans.length, 20);
  assert.ok(sans.includes('e4') && sans.includes('Nf3'));
  assert.deepEqual(c.moves({ square: 'e2' }).sort(), ['e3', 'e4']);
  assert.deepEqual(c.moves({ square: 'e7' }), []); // not black's turn
  const verbose = c.moves({ square: 'g1', verbose: true });
  assert.equal(verbose.length, 2);
  const nf3 = verbose.find((m) => m.san === 'Nf3');
  assert.deepEqual(
    { from: nf3.from, to: nf3.to, uci: nf3.uci, piece: nf3.piece,
      captured: nf3.captured, promotion: nf3.promotion, color: nf3.color },
    { from: 'g1', to: 'f3', uci: 'g1f3', piece: 'n',
      captured: null, promotion: null, color: 'w' });
});

test('move() accepts SAN, UCI and objects; rejects illegal moves', () => {
  const c = new Chess();
  assert.equal(c.move('e4').uci, 'e2e4');
  assert.equal(c.move('e7e5').san, 'e5');
  assert.equal(c.move({ from: 'g1', to: 'f3' }).san, 'Nf3');
  assert.equal(c.turn(), 'b');
  const before = c.fen();
  assert.equal(c.move('Ke2'), null);      // blocked by own pawn structure/king path
  assert.equal(c.move('e2e4'), null);     // no pawn there anymore
  assert.equal(c.move('nonsense'), null);
  assert.equal(c.move(null), null);
  assert.equal(c.fen(), before);
  assert.deepEqual(c.history(), ['e4', 'e5', 'Nf3']);
  const verbose = c.history({ verbose: true });
  assert.equal(verbose[0].moveNumber, 1);
  assert.equal(verbose[2].fenBefore.split(' ')[1], 'w');
});

test('undo() restores position, hash and history', () => {
  const c = new Chess();
  const startHash = c.hash();
  c.move('e4'); c.move('c5'); c.move('Nf3');
  assert.equal(c.undo().san, 'Nf3');
  assert.equal(c.undo().san, 'c5');
  assert.equal(c.undo().san, 'e4');
  assert.equal(c.undo(), null);
  assert.equal(c.fen(), START_FEN);
  assert.equal(c.hash(), startHash);
  assert.deepEqual(c.history(), []);
});

test('hash: transpositions agree, different positions differ', () => {
  const a = new Chess(); ['Nf3', 'd5', 'd4', 'Nf6'].forEach((m) => a.move(m));
  const b = new Chess(); ['d4', 'd5', 'Nf3', 'Nf6'].forEach((m) => b.move(m));
  assert.equal(a.hash(), b.hash());
  const c = new Chess(); c.move('e4');
  assert.notEqual(c.hash(), new Chess().hash());
});

test('clone() is independent', () => {
  const c = new Chess();
  c.move('e4');
  const copy = c.clone();
  copy.move('e5');
  copy.undo();
  copy.move('c5');
  assert.equal(c.fen().split(' ')[1], 'b');
  assert.deepEqual(c.history(), ['e4']);
  assert.deepEqual(copy.history(), ['e4', 'c5']);
});

test('castling: both sides, SAN, rook placement, rights removed', () => {
  const c = new Chess('r3k2r/8/8/8/8/8/8/R3K2R w KQkq - 0 1');
  assert.ok(c.moves().includes('O-O'));
  assert.ok(c.moves().includes('O-O-O'));
  const m = c.move('O-O');
  assert.equal(m.flags, 'k');
  assert.equal(c.fen(), 'r3k2r/8/8/8/8/8/8/R4RK1 b kq - 1 1');
  assert.equal(c.move('0-0-0').san, 'O-O-O'); // zeros accepted
  assert.equal(c.fen(), '2kr3r/8/8/8/8/8/8/R4RK1 w - - 2 2');
  c.undo(); c.undo();
  assert.equal(c.fen(), 'r3k2r/8/8/8/8/8/8/R3K2R w KQkq - 0 1');
});

test('castling: not through check, not out of check, b-file may be attacked', () => {
  // Black rook on f8 covers f1: kingside castle passes through check.
  const through = new Chess('k4r2/8/8/8/8/8/8/4K2R w K - 0 1');
  assert.ok(!through.moves().includes('O-O'));
  assert.equal(through.move('O-O'), null);
  // In check from e8 rook: no castling at all.
  const inCheck = new Chess('k3r3/8/8/8/8/8/8/R3K2R w KQ - 0 1');
  assert.ok(inCheck.inCheck());
  assert.ok(!inCheck.moves().includes('O-O'));
  assert.ok(!inCheck.moves().includes('O-O-O'));
  // Queenside: b1 attacked is fine (king never crosses b1).
  const bAttacked = new Chess('kr6/8/8/8/8/8/8/R3K3 w Q - 0 1');
  assert.ok(bAttacked.moves().includes('O-O-O'));
  // Pieces between king and rook block castling.
  const blocked = new Chess();
  assert.ok(!blocked.moves().includes('O-O'));
});

test('castling rights lost by rook move and rook capture', () => {
  const c = new Chess('r3k2r/8/8/8/8/8/8/R3K2R w KQkq - 0 1');
  c.move('Rxa8+'); // rook leaves a1 and captures a8 rook: Q and q rights go
  assert.equal(c.fen().split(' ')[2], 'Kk');
});

test('en passant: legal capture removes the pawn', () => {
  const c = new Chess();
  ['e4', 'a6', 'e5', 'd5'].forEach((m) => c.move(m));
  assert.equal(c.fen().split(' ')[3], 'd6');
  const m = c.move('exd6');
  assert.equal(m.captured, 'p');
  assert.ok(m.flags.includes('e'));
  assert.equal(c.get('d5'), null);
  assert.deepEqual(c.get('d6'), { type: 'p', color: 'w' });
  c.undo();
  assert.deepEqual(c.get('d5'), { type: 'p', color: 'b' });
});

test('en passant: illegal when it exposes the king (pin)', () => {
  // Black king a4, black pawn d4, white pawn e4 (just played e2-e4),
  // white rook h4: dxe3 e.p. removes both pawns from the 4th rank and
  // uncovers the rook's attack on the king.
  const c = new Chess('8/8/8/8/k2pP2R/8/8/4K3 b - e3 0 1');
  assert.ok(!c.moves().includes('dxe3'));
  assert.equal(c.move('d4e3'), null);
  assert.ok(c.moves().includes('d3')); // ordinary push still fine
});

test('promotion: all four pieces, capture-promotion, underpromotion', () => {
  const c = new Chess('1r2k3/P7/8/8/8/8/8/4K3 w - - 0 1');
  const sans = c.moves({ square: 'a7' }).sort();
  assert.deepEqual(sans, ['a8=B', 'a8=N', 'a8=Q', 'a8=R',
                          'axb8=B', 'axb8=N', 'axb8=Q+', 'axb8=R+'].sort());
  const m = c.move('axb8=N');
  assert.equal(m.promotion, 'n');
  assert.equal(m.captured, 'r');
  assert.deepEqual(c.get('b8'), { type: 'n', color: 'w' });
  c.undo();
  assert.equal(c.move('a7a8q').san, 'a8=Q');       // UCI
  c.undo();
  assert.equal(c.move('a8Q').san, 'a8=Q');          // SAN without '='
  c.undo();
  assert.equal(c.move({ from: 'a7', to: 'a8' }).promotion, 'q'); // default queen
});

test('check, checkmate, stalemate, result, outcome', () => {
  const fools = new Chess();
  ['f3', 'e5', 'g4'].forEach((m) => fools.move(m));
  assert.equal(fools.move('Qh4#').san, 'Qh4#');
  assert.ok(fools.inCheck());
  assert.ok(fools.isCheckmate());
  assert.ok(fools.isGameOver());
  assert.equal(fools.result(), '0-1');
  assert.deepEqual(fools.outcome(), { over: true, result: '0-1', reason: 'checkmate' });
  assert.deepEqual(fools.moves(), []);

  const stale = new Chess('7k/5Q2/6K1/8/8/8/8/8 b - - 0 1');
  assert.ok(!stale.inCheck());
  assert.ok(stale.isStalemate());
  assert.equal(stale.result(), '1/2-1/2');
  assert.equal(stale.outcome().reason, 'stalemate');
});

test('draws: insufficient material, fifty-move, threefold', () => {
  assert.ok(new Chess('8/8/4k3/8/8/3NK3/8/8 w - - 0 1').isInsufficientMaterial());
  assert.ok(new Chess('8/8/4k3/8/8/3BK3/8/8 w - - 0 1').isDraw());
  // K+B vs K+B with bishops on the same color (Bd3 and Be8 are both light):
  assert.ok(new Chess('4b3/8/4k3/8/8/3BK3/8/8 w - - 0 1').isInsufficientMaterial());
  // Opposite-colored bishops (Bd3 light, Bf8 dark) can still mate:
  assert.ok(!new Chess('5b2/8/4k3/8/8/3BK3/8/8 w - - 0 1').isInsufficientMaterial());
  assert.ok(!new Chess('8/8/4k3/8/8/3RK3/8/8 w - - 0 1').isDraw());

  const fifty = new Chess('8/8/4k3/8/8/3RK3/8/8 w - - 100 60');
  assert.ok(fifty.isDraw());
  assert.equal(fifty.outcome().reason, 'fifty-move');

  const c = new Chess();
  const shuffle = ['Nf3', 'Nf6', 'Ng1', 'Ng8'];
  shuffle.forEach((m) => c.move(m));
  assert.ok(!c.isThreefoldRepetition()); // start position seen twice
  shuffle.forEach((m) => c.move(m));
  assert.ok(c.isThreefoldRepetition());
  assert.ok(c.isDraw());
  assert.equal(c.outcome().reason, 'threefold-repetition');
  c.undo();
  assert.ok(!c.isThreefoldRepetition());
});

test('SAN disambiguation by file and by rank', () => {
  // Knights on d2 and f2 can both reach e4: file disambiguation.
  const byFile = new Chess('4k3/8/8/8/8/8/3N1N2/4K3 w - - 0 1');
  const sans = byFile.moves();
  assert.ok(sans.includes('Nde4') && sans.includes('Nfe4'));
  assert.equal(byFile.move('Ne4'), null); // ambiguous
  assert.equal(byFile.move('Nde4').from, 'd2');
  // Knights on d2 and d6 can both reach e4: rank disambiguation.
  const byRank = new Chess('k7/8/3N4/8/8/8/3N4/4K3 w - - 0 1');
  const sans2 = byRank.moves();
  assert.ok(sans2.includes('N2e4') && sans2.includes('N6e4'));
});

test('SAN parsing variants: missing x, check suffix optional', () => {
  const c = new Chess();
  ['e4', 'd5'].forEach((m) => c.move(m));
  assert.equal(c.move('ed5').san, 'exd5');
  const d = new Chess('6k1/5ppp/8/8/8/8/8/R6K w - - 0 1');
  assert.equal(d.move('Ra8').san, 'Ra8#'); // suffix generated, not required
});

test('PGN export/import roundtrip with headers', () => {
  const c = new Chess();
  c.header('Event', 'Training game');
  c.header('White', 'Ada');
  c.header('Black', 'Grace');
  ['e4', 'e5', 'Nf3', 'Nc6', 'Bb5', 'a6', 'Ba4', 'Nf6', 'O-O', 'Be7']
    .forEach((m) => c.move(m));
  const pgn = c.pgn();
  assert.ok(pgn.includes('[Event "Training game"]'));
  assert.ok(pgn.includes('1. e4 e5 2. Nf3 Nc6 3. Bb5 a6'));
  assert.ok(pgn.trimEnd().endsWith('*'));
  const back = new Chess();
  assert.equal(back.loadPgn(pgn), true);
  assert.equal(back.fen(), c.fen());
  assert.deepEqual(back.history(), c.history());
  assert.equal(back.header('White'), 'Ada');
});

test('PGN import strips comments, variations and NAGs', () => {
  const pgn = [
    '[Event "Casual"]',
    '',
    '1. e4 {best by test} e5 $1 2. Nf3 (2. Bc4 Bc5) Nc6 ; a comment',
    '3. Bb5 a6 1/2-1/2'
  ].join('\n');
  const c = new Chess();
  assert.equal(c.loadPgn(pgn), true);
  assert.deepEqual(c.history(), ['e4', 'e5', 'Nf3', 'Nc6', 'Bb5', 'a6']);
  assert.equal(c.header('Result'), '1/2-1/2');
});

test('PGN with FEN start (black to move) roundtrips', () => {
  const start = 'r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R b KQkq - 2 2';
  const c = new Chess(start);
  c.move('Nf6');
  c.move('d4');
  const pgn = c.pgn();
  assert.ok(pgn.includes('[SetUp "1"]'));
  assert.ok(pgn.includes('[FEN "' + start + '"]'));
  assert.ok(pgn.includes('2... Nf6 3. d4'));
  const back = new Chess();
  assert.equal(back.loadPgn(pgn), true);
  assert.equal(back.fen(), c.fen());
  assert.deepEqual(back.history(), ['Nf6', 'd4']);
});

test('loadPgn failure leaves position unchanged', () => {
  const c = new Chess();
  c.move('d4');
  const before = c.fen();
  assert.equal(c.loadPgn('1. e4 e5 2. Ke3'), false);
  assert.equal(c.fen(), before);
  assert.equal(c.loadPgn(42), false);
});

test('startFen remembers custom start for replay/review', () => {
  const fen='r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq - 2 3';
  const c=new Chess(fen); c.move('f1b5');
  assert.equal(c.startFen(),fen);
  const replay=new Chess(c.startFen()); assert.ok(replay.move(c.history()[0]));
  assert.equal(replay.fen(),c.fen());
});
