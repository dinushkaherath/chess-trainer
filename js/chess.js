/*
 * chess.js — Chess Trainer core rules library.
 * Copyright (c) Chess Trainer contributors. MIT License.
 * Original implementation; no external chess code or dependencies.
 *
 * Browser: exposes global `ChessCore` ({ Chess, START_FEN, ... }).
 * Node:    const { Chess } = require('./chess.js');
 *
 * Squares are algebraic strings ("e4"). Colors are 'w' | 'b'.
 * Piece types are lowercase letters: 'p','n','b','r','q','k'.
 *
 * Internal board index: 0 = a1, 7 = h1, 56 = a8, 63 = h8
 * (index = rank * 8 + file, rank 0 = rank 1). Board cells hold a piece
 * character ('P'..'K' white, 'p'..'k' black) or null.
 */
(function (root, factory) {
  'use strict';
  var api = factory();
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  } else {
    root.ChessCore = api;
  }
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  var START_FEN = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1';
  var FILES = 'abcdefgh';
  var CASTLE_K = 1, CASTLE_Q = 2, CASTLE_k = 4, CASTLE_q = 8;

  function fileOf(sq) { return sq & 7; }
  function rankOf(sq) { return sq >> 3; }
  function sqIndex(file, rank) { return rank * 8 + file; }
  function squareName(sq) { return FILES[fileOf(sq)] + (rankOf(sq) + 1); }
  function parseSquare(name) {
    if (typeof name !== 'string' || name.length !== 2) return -1;
    var f = FILES.indexOf(name[0]);
    var r = name.charCodeAt(1) - 49; // '1' -> 0
    if (f < 0 || r < 0 || r > 7) return -1;
    return sqIndex(f, r);
  }
  function isWhitePiece(p) { return p >= 'A' && p <= 'Z'; }
  function pieceType(p) { return p.toLowerCase(); }
  function pieceColor(p) { return isWhitePiece(p) ? 'w' : 'b'; }

  // ---- Precomputed attack tables -------------------------------------------
  var KNIGHT_ATTACKS = [], KING_ATTACKS = [], RAYS = [];
  // Directions: 0..3 orthogonal (N,S,E,W), 4..7 diagonal (NE,NW,SE,SW).
  var DIRS = [[0, 1], [0, -1], [1, 0], [-1, 0], [1, 1], [-1, 1], [1, -1], [-1, -1]];
  (function buildTables() {
    var knightD = [[1, 2], [2, 1], [2, -1], [1, -2], [-1, -2], [-2, -1], [-2, 1], [-1, 2]];
    for (var sq = 0; sq < 64; sq++) {
      var f = fileOf(sq), r = rankOf(sq), i, nf, nr;
      KNIGHT_ATTACKS[sq] = [];
      for (i = 0; i < 8; i++) {
        nf = f + knightD[i][0]; nr = r + knightD[i][1];
        if (nf >= 0 && nf < 8 && nr >= 0 && nr < 8) KNIGHT_ATTACKS[sq].push(sqIndex(nf, nr));
      }
      KING_ATTACKS[sq] = [];
      RAYS[sq] = [];
      for (i = 0; i < 8; i++) {
        nf = f + DIRS[i][0]; nr = r + DIRS[i][1];
        if (nf >= 0 && nf < 8 && nr >= 0 && nr < 8) KING_ATTACKS[sq].push(sqIndex(nf, nr));
        var ray = [];
        nf = f; nr = r;
        for (;;) {
          nf += DIRS[i][0]; nr += DIRS[i][1];
          if (nf < 0 || nf > 7 || nr < 0 || nr > 7) break;
          ray.push(sqIndex(nf, nr));
        }
        RAYS[sq][i] = ray;
      }
    }
  })();

  // ---- Zobrist hashing (deterministic PRNG, 32-bit keys) --------------------
  var PIECE_INDEX = { P: 0, N: 1, B: 2, R: 3, Q: 4, K: 5, p: 6, n: 7, b: 8, r: 9, q: 10, k: 11 };
  var Z_PIECE = [], Z_CASTLE = [], Z_EP = [], Z_SIDE = 0;
  (function buildZobrist() {
    var state = 0x9e3779b9;
    function rand32() { // mulberry32
      state = (state + 0x6d2b79f5) | 0;
      var t = state;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return (t ^ (t >>> 14)) | 0;
    }
    for (var p = 0; p < 12; p++) {
      Z_PIECE[p] = [];
      for (var sq = 0; sq < 64; sq++) Z_PIECE[p][sq] = rand32();
    }
    for (var c = 0; c < 16; c++) Z_CASTLE[c] = rand32();
    for (var e = 0; e < 8; e++) Z_EP[e] = rand32();
    Z_SIDE = rand32();
  })();

  /**
   * Is `sq` attacked by the given color on `board`?
   * Exported (as _isAttacked) for the engine; also used internally.
   */
  function isAttacked(board, sq, byWhite) {
    var f = fileOf(sq), i, j, p, ray;
    // Pawns: a white pawn attacking sq sits one rank below it, etc.
    if (byWhite) {
      if (f > 0 && board[sq - 9] === 'P') return true;
      if (f < 7 && board[sq - 7] === 'P') return true;
    } else {
      if (f > 0 && board[sq + 7] === 'p') return true;
      if (f < 7 && board[sq + 9] === 'p') return true;
    }
    var knight = byWhite ? 'N' : 'n';
    var ka = KNIGHT_ATTACKS[sq];
    for (i = 0; i < ka.length; i++) if (board[ka[i]] === knight) return true;
    var king = byWhite ? 'K' : 'k';
    var ga = KING_ATTACKS[sq];
    for (i = 0; i < ga.length; i++) if (board[ga[i]] === king) return true;
    var rook = byWhite ? 'R' : 'r', bishop = byWhite ? 'B' : 'b', queen = byWhite ? 'Q' : 'q';
    for (i = 0; i < 4; i++) { // orthogonal: rook / queen
      ray = RAYS[sq][i];
      for (j = 0; j < ray.length; j++) {
        p = board[ray[j]];
        if (p) { if (p === rook || p === queen) return true; break; }
      }
    }
    for (i = 4; i < 8; i++) { // diagonal: bishop / queen
      ray = RAYS[sq][i];
      for (j = 0; j < ray.length; j++) {
        p = board[ray[j]];
        if (p) { if (p === bishop || p === queen) return true; break; }
      }
    }
    return false;
  }

  // ==========================================================================
  // Chess
  // ==========================================================================
  function Chess(fen) {
    this._headers = {};
    this._headerOrder = [];
    this._history = [];      // public move records (with hidden _move)
    this._positionCounts = Object.create(null); // position key -> occurrences
    this._loadFen(fen || START_FEN); // throws on invalid FEN
    this._startFen = this.fen();
  }

  // ---- FEN ------------------------------------------------------------------
  Chess.prototype._loadFen = function (fen) {
    if (typeof fen !== 'string') throw new Error('FEN must be a string');
    var parts = fen.trim().split(/\s+/);
    if (parts.length < 2) throw new Error('Invalid FEN: ' + fen);
    var rows = parts[0].split('/');
    if (rows.length !== 8) throw new Error('Invalid FEN board: ' + fen);
    var board = new Array(64).fill(null);
    var kings = { w: -1, b: -1 };
    var pieceCount = 0;
    for (var ri = 0; ri < 8; ri++) {
      var rank = 7 - ri, file = 0, row = rows[ri];
      for (var ci = 0; ci < row.length; ci++) {
        var ch = row[ci];
        if (ch >= '1' && ch <= '8') {
          file += ch.charCodeAt(0) - 48;
        } else if ('PNBRQKpnbrqk'.indexOf(ch) !== -1) {
          if (file > 7) throw new Error('Invalid FEN row: ' + row);
          // Pawns may not sit on the first/last rank in a legal position.
          if ((ch === 'P' || ch === 'p') && (rank === 0 || rank === 7)) {
            throw new Error('Invalid FEN: pawn on back rank');
          }
          var sq = sqIndex(file, rank);
          board[sq] = ch;
          pieceCount++;
          if (ch === 'K') { if (kings.w !== -1) throw new Error('Invalid FEN: two white kings'); kings.w = sq; }
          if (ch === 'k') { if (kings.b !== -1) throw new Error('Invalid FEN: two black kings'); kings.b = sq; }
          file++;
        } else {
          throw new Error('Invalid FEN character: ' + ch);
        }
      }
      if (file !== 8) throw new Error('Invalid FEN row width: ' + row);
    }
    if (kings.w === -1 || kings.b === -1) throw new Error('Invalid FEN: missing king');
    var turn = parts[1];
    if (turn !== 'w' && turn !== 'b') throw new Error('Invalid FEN side to move: ' + turn);

    var castling = 0;
    var castlingStr = parts[2] || '-';
    if (castlingStr !== '-') {
      for (var i = 0; i < castlingStr.length; i++) {
        var c = castlingStr[i];
        if (c === 'K') castling |= CASTLE_K;
        else if (c === 'Q') castling |= CASTLE_Q;
        else if (c === 'k') castling |= CASTLE_k;
        else if (c === 'q') castling |= CASTLE_q;
        else throw new Error('Invalid FEN castling: ' + castlingStr);
      }
    }
    var ep = -1;
    var epStr = parts[3] || '-';
    if (epStr !== '-') {
      ep = parseSquare(epStr);
      if (ep === -1) throw new Error('Invalid FEN en passant square: ' + epStr);
    }
    var halfmove = parts.length > 4 ? parseInt(parts[4], 10) : 0;
    var fullmove = parts.length > 5 ? parseInt(parts[5], 10) : 1;
    if (!(halfmove >= 0)) halfmove = 0;
    if (!(fullmove >= 1)) fullmove = 1;

    this._board = board;
    this._turn = turn;
    this._castling = castling;
    this._ep = ep;
    this._halfmove = halfmove;
    this._fullmove = fullmove;
    this._kingSq = kings;
    this._pieceCount = pieceCount;
    this._hash = this._computeHash();
    this._history = [];
    this._positionCounts = Object.create(null);
    this._positionCounts[this._positionKey()] = 1;
    this._startFen = this.fen();
  };

  /** Load a FEN. Returns true on success; on failure returns false and
   *  leaves the current position unchanged. */
  Chess.prototype.load = function (fen) {
    var saved = this.clone();
    try {
      this._headers = {}; this._headerOrder = [];
      this._loadFen(fen);
      return true;
    } catch (e) {
      this._adopt(saved);
      return false;
    }
  };

  Chess.prototype._computeHash = function () {
    var h = 0;
    for (var sq = 0; sq < 64; sq++) {
      var p = this._board[sq];
      if (p) h ^= Z_PIECE[PIECE_INDEX[p]][sq];
    }
    if (this._turn === 'b') h ^= Z_SIDE;
    h ^= Z_CASTLE[this._castling];
    if (this._ep !== -1) h ^= Z_EP[fileOf(this._ep)];
    return h;
  };

  /** Zobrist hash of the current position (32-bit integer). */
  Chess.prototype.hash = function () { return this._hash; };

  // Repetition key: board + turn + castling + ep (no move counters).
  Chess.prototype._positionKey = function () {
    return this.fen().split(' ').slice(0, 4).join(' ');
  };

  Chess.prototype.fen = function () {
    var out = '';
    for (var rank = 7; rank >= 0; rank--) {
      var empty = 0;
      for (var file = 0; file < 8; file++) {
        var p = this._board[sqIndex(file, rank)];
        if (!p) { empty++; continue; }
        if (empty) { out += empty; empty = 0; }
        out += p;
      }
      if (empty) out += empty;
      if (rank > 0) out += '/';
    }
    var castling = '';
    if (this._castling & CASTLE_K) castling += 'K';
    if (this._castling & CASTLE_Q) castling += 'Q';
    if (this._castling & CASTLE_k) castling += 'k';
    if (this._castling & CASTLE_q) castling += 'q';
    out += ' ' + this._turn + ' ' + (castling || '-') + ' ' +
      (this._ep === -1 ? '-' : squareName(this._ep)) + ' ' +
      this._halfmove + ' ' + this._fullmove;
    return out;
  };

  // ---- Move generation --------------------------------------------------------
  // Internal move: {from,to,piece,captured,promotion,flags}
  //   from/to: square indices; piece: board char ('P','n',...);
  //   captured: board char or null; promotion: 'q'|'r'|'b'|'n' or null;
  //   flags: string containing any of
  //     'n' normal, 'b' pawn double push, 'e' en-passant capture,
  //     'c' capture, 'p' promotion, 'k' kingside castle, 'q' queenside castle.
  // Undo state is stashed on the move object itself by _makeInternal
  // (_prevCastling/_prevEp/_prevHalfmove/_prevFullmove/_prevHash), so internal
  // moves must not be shared between two live positions.

  Chess.prototype._pseudoMoves = function () {
    var board = this._board;
    var white = this._turn === 'w';
    var moves = [];
    for (var sq = 0; sq < 64; sq++) {
      var piece = board[sq];
      if (!piece || isWhitePiece(piece) !== white) continue;
      var type = pieceType(piece);
      var f = fileOf(sq), r = rankOf(sq), i, j, to, target;
      if (type === 'p') {
        var dir = white ? 8 : -8;
        var startRank = white ? 1 : 6;
        var promoRank = white ? 7 : 0;
        to = sq + dir;
        if (to >= 0 && to < 64 && !board[to]) {
          if (rankOf(to) === promoRank) {
            moves.push(mkMove(sq, to, piece, null, 'q', 'p'));
            moves.push(mkMove(sq, to, piece, null, 'r', 'p'));
            moves.push(mkMove(sq, to, piece, null, 'b', 'p'));
            moves.push(mkMove(sq, to, piece, null, 'n', 'p'));
          } else {
            moves.push(mkMove(sq, to, piece, null, null, 'n'));
            if (r === startRank) {
              var to2 = sq + dir * 2;
              if (!board[to2]) moves.push(mkMove(sq, to2, piece, null, null, 'b'));
            }
          }
        }
        for (i = -1; i <= 1; i += 2) {
          var nf = f + i;
          if (nf < 0 || nf > 7) continue;
          to = sq + dir + i;
          if (to < 0 || to > 63) continue;
          target = board[to];
          if (target && isWhitePiece(target) !== white && pieceType(target) !== 'k') {
            if (rankOf(to) === promoRank) {
              moves.push(mkMove(sq, to, piece, target, 'q', 'cp'));
              moves.push(mkMove(sq, to, piece, target, 'r', 'cp'));
              moves.push(mkMove(sq, to, piece, target, 'b', 'cp'));
              moves.push(mkMove(sq, to, piece, target, 'n', 'cp'));
            } else {
              moves.push(mkMove(sq, to, piece, target, null, 'c'));
            }
          } else if (!target && to === this._ep) {
            // En passant: captured pawn sits beside the mover. Its removal
            // (and any discovered check / pin it creates) is handled by the
            // legality filter, which actually makes the move.
            var capSq = to - dir;
            var capPiece = board[capSq];
            if (capPiece === (white ? 'p' : 'P')) {
              moves.push(mkMove(sq, to, piece, capPiece, null, 'ce'));
            }
          }
        }
      } else if (type === 'n' || type === 'k') {
        var attacks = type === 'n' ? KNIGHT_ATTACKS[sq] : KING_ATTACKS[sq];
        for (i = 0; i < attacks.length; i++) {
          to = attacks[i];
          target = board[to];
          if (!target) moves.push(mkMove(sq, to, piece, null, null, 'n'));
          else if (isWhitePiece(target) !== white && pieceType(target) !== 'k') {
            moves.push(mkMove(sq, to, piece, target, null, 'c'));
          }
        }
        if (type === 'k') this._castleMoves(moves, sq, white);
      } else {
        var dirStart = type === 'b' ? 4 : 0;
        var dirEnd = type === 'r' ? 4 : 8;
        for (i = dirStart; i < dirEnd; i++) {
          var ray = RAYS[sq][i];
          for (j = 0; j < ray.length; j++) {
            to = ray[j];
            target = board[to];
            if (!target) {
              moves.push(mkMove(sq, to, piece, null, null, 'n'));
            } else {
              if (isWhitePiece(target) !== white && pieceType(target) !== 'k') {
                moves.push(mkMove(sq, to, piece, target, null, 'c'));
              }
              break;
            }
          }
        }
      }
    }
    return moves;
  };

  function mkMove(from, to, piece, captured, promotion, flags) {
    return { from: from, to: to, piece: piece, captured: captured, promotion: promotion, flags: flags };
  }

  Chess.prototype._castleMoves = function (moves, kingSq, white) {
    var board = this._board;
    var enemyWhite = !white;
    if (white && kingSq === 4) { // e1
      if ((this._castling & CASTLE_K) && board[7] === 'R' && !board[5] && !board[6] &&
          !isAttacked(board, 4, enemyWhite) && !isAttacked(board, 5, enemyWhite) &&
          !isAttacked(board, 6, enemyWhite)) {
        moves.push(mkMove(4, 6, 'K', null, null, 'k'));
      }
      if ((this._castling & CASTLE_Q) && board[0] === 'R' && !board[3] && !board[2] && !board[1] &&
          !isAttacked(board, 4, enemyWhite) && !isAttacked(board, 3, enemyWhite) &&
          !isAttacked(board, 2, enemyWhite)) {
        moves.push(mkMove(4, 2, 'K', null, null, 'q'));
      }
    } else if (!white && kingSq === 60) { // e8
      if ((this._castling & CASTLE_k) && board[63] === 'r' && !board[61] && !board[62] &&
          !isAttacked(board, 60, enemyWhite) && !isAttacked(board, 61, enemyWhite) &&
          !isAttacked(board, 62, enemyWhite)) {
        moves.push(mkMove(60, 62, 'k', null, null, 'k'));
      }
      if ((this._castling & CASTLE_q) && board[56] === 'r' && !board[59] && !board[58] && !board[57] &&
          !isAttacked(board, 60, enemyWhite) && !isAttacked(board, 59, enemyWhite) &&
          !isAttacked(board, 58, enemyWhite)) {
        moves.push(mkMove(60, 58, 'k', null, null, 'q'));
      }
    }
  };

  /** All fully legal internal moves for the side to move. */
  Chess.prototype._legalMoves = function () {
    var pseudo = this._pseudoMoves();
    var legal = [];
    var moverWhite = this._turn === 'w';
    for (var i = 0; i < pseudo.length; i++) {
      var m = pseudo[i];
      this._makeInternal(m);
      var kingSq = moverWhite ? this._kingSq.w : this._kingSq.b;
      if (!isAttacked(this._board, kingSq, !moverWhite)) legal.push(m);
      this._undoInternal(m);
    }
    return legal;
  };

  Chess.prototype._hasLegalMove = function () {
    var pseudo = this._pseudoMoves();
    var moverWhite = this._turn === 'w';
    for (var i = 0; i < pseudo.length; i++) {
      var m = pseudo[i];
      this._makeInternal(m);
      var kingSq = moverWhite ? this._kingSq.w : this._kingSq.b;
      var ok = !isAttacked(this._board, kingSq, !moverWhite);
      this._undoInternal(m);
      if (ok) return true;
    }
    return false;
  };

  // ---- Make / undo (internal, no SAN / history bookkeeping) -------------------
  Chess.prototype._makeInternal = function (m) {
    var board = this._board;
    var white = this._turn === 'w';
    m._prevCastling = this._castling;
    m._prevEp = this._ep;
    m._prevHalfmove = this._halfmove;
    m._prevFullmove = this._fullmove;
    m._prevHash = this._hash;

    var h = this._hash ^ Z_SIDE ^ Z_CASTLE[this._castling];
    if (this._ep !== -1) h ^= Z_EP[fileOf(this._ep)];

    var capturedSq = m.to;
    if (m.flags.indexOf('e') !== -1) capturedSq = m.to + (white ? -8 : 8);
    m._capturedSq = capturedSq;

    h ^= Z_PIECE[PIECE_INDEX[m.piece]][m.from];
    if (m.captured) {
      h ^= Z_PIECE[PIECE_INDEX[m.captured]][capturedSq];
      board[capturedSq] = null;
      this._pieceCount--;
    }
    board[m.from] = null;
    var placed = m.promotion
      ? (white ? m.promotion.toUpperCase() : m.promotion)
      : m.piece;
    board[m.to] = placed;
    h ^= Z_PIECE[PIECE_INDEX[placed]][m.to];

    if (m.piece === 'K') this._kingSq.w = m.to;
    else if (m.piece === 'k') this._kingSq.b = m.to;

    if (m.flags === 'k' || m.flags === 'q') { // castling: move the rook too
      var rookFrom, rookTo;
      if (m.to === 6) { rookFrom = 7; rookTo = 5; }
      else if (m.to === 2) { rookFrom = 0; rookTo = 3; }
      else if (m.to === 62) { rookFrom = 63; rookTo = 61; }
      else { rookFrom = 56; rookTo = 59; }
      var rook = board[rookFrom];
      board[rookFrom] = null;
      board[rookTo] = rook;
      if (rook) {
        h ^= Z_PIECE[PIECE_INDEX[rook]][rookFrom];
        h ^= Z_PIECE[PIECE_INDEX[rook]][rookTo];
      }
      m._rookFrom = rookFrom; m._rookTo = rookTo;
    }

    // Castling rights: king move, rook move from, or rook captured on a
    // corner square removes the matching right.
    var castling = this._castling;
    if (m.piece === 'K') castling &= ~(CASTLE_K | CASTLE_Q);
    else if (m.piece === 'k') castling &= ~(CASTLE_k | CASTLE_q);
    if (m.from === 7 || capturedSq === 7) castling &= ~CASTLE_K;
    if (m.from === 0 || capturedSq === 0) castling &= ~CASTLE_Q;
    if (m.from === 63 || capturedSq === 63) castling &= ~CASTLE_k;
    if (m.from === 56 || capturedSq === 56) castling &= ~CASTLE_q;
    this._castling = castling;

    this._ep = m.flags.indexOf('b') !== -1 ? (m.from + m.to) / 2 : -1;
    this._halfmove = (pieceType(m.piece) === 'p' || m.captured) ? 0 : this._halfmove + 1;
    if (!white) this._fullmove++;
    this._turn = white ? 'b' : 'w';

    h ^= Z_CASTLE[castling];
    if (this._ep !== -1) h ^= Z_EP[fileOf(this._ep)];
    this._hash = h;
  };

  Chess.prototype._undoInternal = function (m) {
    var board = this._board;
    // After the move it is the opponent's turn; the mover is the other color.
    var moverWhite = this._turn === 'b';
    this._turn = moverWhite ? 'w' : 'b';
    this._castling = m._prevCastling;
    this._ep = m._prevEp;
    this._halfmove = m._prevHalfmove;
    this._fullmove = m._prevFullmove;
    this._hash = m._prevHash;

    if (m.flags === 'k' || m.flags === 'q') {
      board[m._rookFrom] = board[m._rookTo];
      board[m._rookTo] = null;
    }
    board[m.from] = m.piece;
    board[m.to] = null;
    if (m.captured) {
      board[m._capturedSq] = m.captured;
      this._pieceCount++;
    }
    if (m.piece === 'K') this._kingSq.w = m.from;
    else if (m.piece === 'k') this._kingSq.b = m.from;
  };

  /** Null move (pass) for engine search. Returns a token for _undoNull. */
  Chess.prototype._makeNull = function () {
    var token = { ep: this._ep, halfmove: this._halfmove, hash: this._hash };
    var h = this._hash ^ Z_SIDE;
    if (this._ep !== -1) h ^= Z_EP[fileOf(this._ep)];
    this._ep = -1;
    this._halfmove++;
    this._turn = this._turn === 'w' ? 'b' : 'w';
    this._hash = h;
    return token;
  };
  Chess.prototype._undoNull = function (token) {
    this._turn = this._turn === 'w' ? 'b' : 'w';
    this._ep = token.ep;
    this._halfmove = token.halfmove;
    this._hash = token.hash;
  };

  /** Count leaf nodes of the legal move tree (for testing / validation). */
  Chess.prototype.perft = function (depth) {
    if (depth <= 0) return 1;
    var moves = this._legalMoves();
    if (depth === 1) return moves.length;
    var nodes = 0;
    for (var i = 0; i < moves.length; i++) {
      this._makeInternal(moves[i]);
      nodes += this.perft(depth - 1);
      this._undoInternal(moves[i]);
    }
    return nodes;
  };

  // ---- SAN --------------------------------------------------------------------
  // SAN without the check/mate suffix. `legal` is the legal move list the
  // move was drawn from (needed for disambiguation).
  Chess.prototype._sanCore = function (m, legal) {
    if (m.flags === 'k') return 'O-O';
    if (m.flags === 'q') return 'O-O-O';
    var type = pieceType(m.piece);
    var dest = squareName(m.to);
    var capture = !!m.captured;
    if (type === 'p') {
      var san = capture ? FILES[fileOf(m.from)] + 'x' + dest : dest;
      if (m.promotion) san += '=' + m.promotion.toUpperCase();
      return san;
    }
    var disambig = '';
    var others = [];
    for (var i = 0; i < legal.length; i++) {
      var o = legal[i];
      if (o !== m && o.to === m.to && o.piece === m.piece && o.from !== m.from) others.push(o);
    }
    if (others.length) {
      var sameFile = others.some(function (o) { return fileOf(o.from) === fileOf(m.from); });
      var sameRank = others.some(function (o) { return rankOf(o.from) === rankOf(m.from); });
      if (!sameFile) disambig = FILES[fileOf(m.from)];
      else if (!sameRank) disambig = String(rankOf(m.from) + 1);
      else disambig = squareName(m.from);
    }
    return type.toUpperCase() + disambig + (capture ? 'x' : '') + dest;
  };

  // Full SAN including '+' / '#'. Makes and undoes the move.
  Chess.prototype._san = function (m, legal) {
    var san = this._sanCore(m, legal);
    this._makeInternal(m);
    if (this.inCheck()) san += this._hasLegalMove() ? '+' : '#';
    this._undoInternal(m);
    return san;
  };

  function uciOf(m) {
    return squareName(m.from) + squareName(m.to) + (m.promotion || '');
  }

  function publicMove(chess, m, legal, san) {
    return {
      from: squareName(m.from),
      to: squareName(m.to),
      san: san !== undefined ? san : chess._san(m, legal),
      uci: uciOf(m),
      piece: pieceType(m.piece),
      captured: m.captured ? pieceType(m.captured) : null,
      promotion: m.promotion || null,
      flags: m.flags,
      color: pieceColor(m.piece)
    };
  }

  // ---- Public state accessors -------------------------------------------------
  Chess.prototype.turn = function () { return this._turn; };
  Chess.prototype.moveNumber = function () { return this._fullmove; };
  Chess.prototype.halfmoveClock = function () { return this._halfmove; };

  /** Piece on a square: {type:'p'..'k', color:'w'|'b'} or null. */
  Chess.prototype.get = function (square) {
    var sq = parseSquare(square);
    if (sq === -1) return null;
    var p = this._board[sq];
    return p ? { type: pieceType(p), color: pieceColor(p) } : null;
  };

  /** 8x8 array, rank 8 first; cells are {square,type,color} or null. */
  Chess.prototype.board = function () {
    var rows = [];
    for (var rank = 7; rank >= 0; rank--) {
      var row = [];
      for (var file = 0; file < 8; file++) {
        var sq = sqIndex(file, rank);
        var p = this._board[sq];
        row.push(p ? { square: squareName(sq), type: pieceType(p), color: pieceColor(p) } : null);
      }
      rows.push(row);
    }
    return rows;
  };

  /** 'light' | 'dark' for a square name, or null if invalid. a1 is dark. */
  Chess.prototype.squareColor = function (square) {
    var sq = parseSquare(square);
    if (sq === -1) return null;
    return ((fileOf(sq) + rankOf(sq)) % 2 === 0) ? 'dark' : 'light';
  };

  Chess.prototype.ascii = function () {
    var lines = [];
    for (var rank = 7; rank >= 0; rank--) {
      var cells = [];
      for (var file = 0; file < 8; file++) {
        cells.push(this._board[sqIndex(file, rank)] || '.');
      }
      lines.push((rank + 1) + ' ' + cells.join(' '));
    }
    lines.push('  a b c d e f g h');
    return lines.join('\n');
  };

  Chess.prototype.clone = function () {
    var c = Object.create(Chess.prototype);
    c._board = this._board.slice();
    c._turn = this._turn;
    c._castling = this._castling;
    c._ep = this._ep;
    c._halfmove = this._halfmove;
    c._fullmove = this._fullmove;
    c._kingSq = { w: this._kingSq.w, b: this._kingSq.b };
    c._pieceCount = this._pieceCount;
    c._hash = this._hash;
    c._startFen = this._startFen;
    c._headers = Object.assign({}, this._headers);
    c._headerOrder = this._headerOrder.slice();
    // History records are copied; their hidden internal moves are copied too
    // so undo() on the clone cannot corrupt this position.
    c._history = this._history.map(function (rec) {
      var copy = Object.assign({}, rec);
      copy._move = Object.assign({}, rec._move);
      return copy;
    });
    c._positionCounts = Object.assign(Object.create(null), this._positionCounts);
    return c;
  };

  Chess.prototype._adopt = function (other) {
    var keys = Object.keys(other);
    for (var i = 0; i < keys.length; i++) this[keys[i]] = other[keys[i]];
  };

  // ---- Game status --------------------------------------------------------------
  /** Is `color` (default: side to move) in check? */
  Chess.prototype.inCheck = function (color) {
    var c = color || this._turn;
    var kingSq = c === 'w' ? this._kingSq.w : this._kingSq.b;
    return isAttacked(this._board, kingSq, c !== 'w');
  };

  Chess.prototype.isCheckmate = function () {
    return this.inCheck() && !this._hasLegalMove();
  };
  Chess.prototype.isStalemate = function () {
    return !this.inCheck() && !this._hasLegalMove();
  };

  Chess.prototype.isInsufficientMaterial = function () {
    var minors = [];
    for (var sq = 0; sq < 64; sq++) {
      var p = this._board[sq];
      if (!p) continue;
      var t = pieceType(p);
      if (t === 'k') continue;
      if (t === 'p' || t === 'r' || t === 'q') return false;
      minors.push({ type: t, color: pieceColor(p), sqColor: (fileOf(sq) + rankOf(sq)) % 2 });
    }
    if (minors.length <= 1) return true; // K vs K, K+minor vs K
    // Only bishops, all on the same square color: mate is impossible.
    var allBishops = minors.every(function (m) { return m.type === 'b'; });
    if (allBishops) {
      var c0 = minors[0].sqColor;
      return minors.every(function (m) { return m.sqColor === c0; });
    }
    return false;
  };

  Chess.prototype.isThreefoldRepetition = function () {
    return (this._positionCounts[this._positionKey()] || 0) >= 3;
  };

  /** Draw by fifty-move rule, insufficient material, or threefold repetition.
   *  (Stalemate is reported separately by isStalemate.) */
  Chess.prototype.isDraw = function () {
    return this._halfmove >= 100 ||
      this.isInsufficientMaterial() ||
      this.isThreefoldRepetition();
  };

  Chess.prototype.isGameOver = function () {
    return this.isCheckmate() || this.isStalemate() || this.isDraw();
  };

  /** '1-0' | '0-1' | '1/2-1/2' | '*' (game in progress). */
  Chess.prototype.result = function () {
    if (this.isCheckmate()) return this._turn === 'w' ? '0-1' : '1-0';
    if (this.isStalemate() || this.isDraw()) return '1/2-1/2';
    return '*';
  };

  /** {over, result, reason} — reason: 'checkmate'|'stalemate'|'fifty-move'|
   *  'insufficient-material'|'threefold-repetition'|null. */
  Chess.prototype.outcome = function () {
    var reason = null;
    if (this.isCheckmate()) reason = 'checkmate';
    else if (this.isStalemate()) reason = 'stalemate';
    else if (this._halfmove >= 100) reason = 'fifty-move';
    else if (this.isInsufficientMaterial()) reason = 'insufficient-material';
    else if (this.isThreefoldRepetition()) reason = 'threefold-repetition';
    return { over: reason !== null, result: this.result(), reason: reason };
  };

  // ---- Moves (public) -----------------------------------------------------------
  /**
   * Legal moves. Options: {square: 'e2'} to filter by origin square,
   * {verbose: true} for move objects; otherwise returns SAN strings.
   * Verbose move: {from,to,san,uci,piece,captured,promotion,flags,color}
   * with piece/captured/promotion as lowercase type letters (or null).
   */
  Chess.prototype.moves = function (options) {
    options = options || {};
    var legal = this._legalMoves();
    if (options.square) {
      var sq = parseSquare(options.square);
      legal = legal.filter(function (m) { return m.from === sq; });
    }
    var self = this;
    // SAN disambiguation must consider all legal moves, not just filtered
    // ones, so compute against the unfiltered list when filtering.
    var allLegal = options.square ? this._legalMoves() : legal;
    return legal.map(function (m) {
      var san = self._san(m, allLegal);
      return options.verbose ? publicMove(self, m, allLegal, san) : san;
    });
  };

  function normalizeSanInput(s) {
    return s.trim()
      .replace(/[!?]+$/g, '')
      .replace(/[+#]+$/g, '')
      .replace(/0-0-0/g, 'O-O-O')
      .replace(/0-0/g, 'O-O')
      .replace(/=/g, '')
      .replace(/x/g, '')
      .replace(/-/g, '');
  }

  // Resolve user input (SAN string, UCI string, or {from,to,promotion})
  // to a legal internal move. Returns {move, legal} or null.
  Chess.prototype._resolveMove = function (input) {
    var legal = this._legalMoves();
    var i, m;
    if (input && typeof input === 'object') {
      var from = parseSquare(input.from);
      var to = parseSquare(input.to);
      if (from === -1 || to === -1) return null;
      var promo = input.promotion ? String(input.promotion).toLowerCase() : null;
      var matches = legal.filter(function (mv) {
        return mv.from === from && mv.to === to &&
          (mv.promotion ? (promo ? mv.promotion === promo : mv.promotion === 'q') : !promo);
      });
      return matches.length === 1 ? { move: matches[0], legal: legal } : null;
    }
    if (typeof input !== 'string') return null;
    var s = input.trim();
    // UCI: e2e4, e7e8q (promotion defaults to queen when omitted).
    var uci = /^([a-h][1-8])([a-h][1-8])([qrbnQRBN])?$/.exec(s);
    if (uci) {
      var uFrom = parseSquare(uci[1]), uTo = parseSquare(uci[2]);
      var uPromo = uci[3] ? uci[3].toLowerCase() : null;
      var uMatches = legal.filter(function (mv) {
        return mv.from === uFrom && mv.to === uTo &&
          (mv.promotion ? (uPromo ? mv.promotion === uPromo : mv.promotion === 'q') : !uPromo);
      });
      if (uMatches.length === 1) return { move: uMatches[0], legal: legal };
      // Fall through: a 4-char string could still be SAN (e.g. "Qh4e"? no,
      // but be permissive) — SAN matching below decides.
    }
    // SAN: compare against generated SAN cores, ignoring 'x', '=', '+', '#',
    // and accepting 0-0 for O-O. This accepts e.g. "exd5", "ed5", "e8Q",
    // "Nf3", "O-O" and rejects ambiguous/illegal input.
    var wanted = normalizeSanInput(s);
    var exact = [], folded = [];
    for (i = 0; i < legal.length; i++) {
      m = legal[i];
      var core = normalizeSanInput(this._sanCore(m, legal));
      if (core === wanted) exact.push(m);
      else if (core.toLowerCase() === wanted.toLowerCase()) folded.push(m);
    }
    var chosen = exact.length ? exact : folded;
    return chosen.length === 1 ? { move: chosen[0], legal: legal } : null;
  };

  /**
   * Play a move given as SAN ("Nf3", "exd8=Q", "O-O"), UCI ("g1f3",
   * "e7e8q"), or {from:'g1', to:'f3', promotion:'q'}.
   * Returns the move object {from,to,san,uci,piece,captured,promotion,
   * flags,color}, or null (position unchanged) if illegal/ambiguous.
   */
  Chess.prototype.move = function (input) {
    var resolved = this._resolveMove(input);
    if (!resolved) return null;
    var m = resolved.move;
    var san = this._san(m, resolved.legal);
    var record = publicMove(this, m, resolved.legal, san);
    record.moveNumber = this._fullmove;
    record._move = m;
    record.fenBefore = this.fen();
    this._makeInternal(m);
    record.fenAfter = this.fen();
    this._history.push(record);
    var key = this._positionKey();
    this._positionCounts[key] = (this._positionCounts[key] || 0) + 1;
    var out = Object.assign({}, record);
    delete out._move;
    return out;
  };

  /** Take back the last played move. Returns its move object, or null. */
  Chess.prototype.undo = function () {
    var record = this._history.pop();
    if (!record) return null;
    var key = this._positionKey();
    if (this._positionCounts[key] > 1) this._positionCounts[key]--;
    else delete this._positionCounts[key];
    this._undoInternal(record._move);
    var out = Object.assign({}, record);
    delete out._move;
    return out;
  };

  /**
   * Move history. Default: array of SAN strings.
   * {verbose:true}: array of move objects (with moveNumber, fenBefore,
   * fenAfter). Returned objects are copies.
   */
  Chess.prototype.startFen = function () { return this._startFen; };
  Chess.prototype.history = function (options) {
    if (options && options.verbose) {
      return this._history.map(function (rec) {
        var copy = Object.assign({}, rec);
        delete copy._move;
        return copy;
      });
    }
    return this._history.map(function (rec) { return rec.san; });
  };

  // ---- PGN ----------------------------------------------------------------------
  /** Get a header, or set it when `value` is given. */
  Chess.prototype.header = function (key, value) {
    if (value === undefined) return this._headers[key];
    if (!(key in this._headers)) this._headerOrder.push(key);
    this._headers[key] = String(value);
    return this._headers[key];
  };
  Chess.prototype.headers = function () {
    return Object.assign({}, this._headers);
  };

  /**
   * Export PGN. Options: {headers: false} to omit the header block,
   * {maxWidth: 80} to wrap movetext (0 = no wrap).
   * A non-standard start position adds SetUp/FEN headers automatically.
   */
  Chess.prototype.pgn = function (options) {
    options = options || {};
    var parts = [];
    if (options.headers !== false) {
      var headers = Object.assign({}, this._headers);
      var order = this._headerOrder.slice();
      if (this._startFen !== START_FEN) {
        if (!('SetUp' in headers)) { headers.SetUp = '1'; order.push('SetUp'); }
        if (!('FEN' in headers)) { headers.FEN = this._startFen; order.push('FEN'); }
      }
      // Conventional ordering first, then any extras in insertion order.
      var preferred = ['Event', 'Site', 'Date', 'Round', 'White', 'Black', 'Result', 'SetUp', 'FEN'];
      var seen = {};
      var lines = [];
      preferred.concat(order).forEach(function (key) {
        if (seen[key] || !(key in headers)) return;
        seen[key] = true;
        lines.push('[' + key + ' "' + String(headers[key]).replace(/"/g, '\\"') + '"]');
      });
      if (lines.length) parts.push(lines.join('\n'));
    }
    var tokens = [];
    for (var i = 0; i < this._history.length; i++) {
      var rec = this._history[i];
      if (rec.color === 'w') tokens.push(rec.moveNumber + '.');
      else if (i === 0) tokens.push(rec.moveNumber + '...');
      tokens.push(rec.san);
    }
    tokens.push(this._headers.Result || this.result());
    var movetext = tokens.join(' ');
    var maxWidth = options.maxWidth === undefined ? 80 : options.maxWidth;
    if (maxWidth > 0 && movetext.length > maxWidth) {
      var wrapped = [], line = '';
      tokens.forEach(function (tok) {
        if (line && line.length + 1 + tok.length > maxWidth) {
          wrapped.push(line); line = tok;
        } else {
          line = line ? line + ' ' + tok : tok;
        }
      });
      if (line) wrapped.push(line);
      movetext = wrapped.join('\n');
    }
    parts.push(movetext);
    return parts.join('\n\n');
  };

  /**
   * Import PGN: headers (including SetUp/FEN), comments {..} and ;..,
   * variations (..), NAGs ($1) and move numbers are handled/stripped.
   * Returns true on success. On failure returns false and leaves this
   * position unchanged (the import is validated on a scratch copy first).
   */
  Chess.prototype.loadPgn = function (pgn) {
    if (typeof pgn !== 'string') return false;
    try {
      var headers = {};
      var order = [];
      var body = pgn.replace(/\[(\w+)\s+"((?:[^"\\]|\\.)*)"\]/g, function (_, key, value) {
        if (!(key in headers)) order.push(key);
        headers[key] = value.replace(/\\"/g, '"');
        return ' ';
      });
      var scratch = new Chess(headers.FEN || START_FEN);
      // Strip comments, variations (nested), NAGs.
      body = body.replace(/\{[^}]*\}/g, ' ');
      body = body.replace(/;[^\n]*/g, ' ');
      var cleaned = '', depth = 0;
      for (var i = 0; i < body.length; i++) {
        var ch = body[i];
        if (ch === '(') depth++;
        else if (ch === ')') depth = Math.max(0, depth - 1);
        else if (depth === 0) cleaned += ch;
      }
      cleaned = cleaned.replace(/\$\d+/g, ' ');
      var tokens = cleaned.split(/\s+/).filter(Boolean);
      var resultToken = null;
      for (var t = 0; t < tokens.length; t++) {
        var tok = tokens[t];
        if (tok === '1-0' || tok === '0-1' || tok === '1/2-1/2' || tok === '*') {
          resultToken = tok;
          continue;
        }
        tok = tok.replace(/^\d+\.(\.\.)?/, ''); // "12." / "12..." prefix
        if (!tok) continue;
        // A token like "12.e4" was handled above; "12...e5" likewise.
        if (!scratch.move(tok)) return false;
      }
      if (resultToken && !headers.Result) {
        headers.Result = resultToken;
        order.push('Result');
      }
      scratch._headers = headers;
      scratch._headerOrder = order;
      this._adopt(scratch);
      return true;
    } catch (e) {
      return false;
    }
  };

  // ---- Exports ------------------------------------------------------------------
  return {
    Chess: Chess,
    START_FEN: START_FEN,
    // Helpers (also handy for UI code):
    squareName: squareName,
    parseSquare: parseSquare,
    fileOf: fileOf,
    rankOf: rankOf,
    // Internal hooks for the engine in this project:
    _isAttacked: isAttacked,
    _KNIGHT_ATTACKS: KNIGHT_ATTACKS,
    _KING_ATTACKS: KING_ATTACKS,
    _RAYS: RAYS
  };
});
