/*
 * engine.js — Chess Trainer engine (original implementation, MIT License).
 * No external chess code or dependencies; uses js/chess.js for move rules.
 *
 * Browser: exposes global `ChessEngine` (load chess.js first).
 * Node:    const ChessEngine = require('./engine.js');
 *
 * Search: negamax alpha-beta with iterative deepening, quiescence search
 * (captures + check evasions), transposition table, null-move pruning,
 * late-move reductions, PVS, and MVV-LVA / killer / history move ordering.
 * Evaluation: material + piece-square tables (tapered king) + mobility +
 * pawn structure + bishop pair + rook files + king shelter, in centipawns.
 *
 * Score convention: `scoreCp` in search results is ALWAYS from White's
 * perspective (positive = White better), regardless of side to move.
 * `mateIn` is likewise signed from White's perspective: +3 means White
 * mates in 3 moves, -2 means Black mates in 2. It is null when no forced
 * mate was found. Lines are sorted best-first FOR THE SIDE TO MOVE, so with
 * Black to move their white-perspective scores are ascending.
 */
(function (root, factory) {
  'use strict';
  var core;
  if (typeof module !== 'undefined' && module.exports) {
    core = require('./chess.js');
    module.exports = factory(core);
  } else {
    root.ChessEngine = factory(root.ChessCore);
  }
})(typeof self !== 'undefined' ? self : this, function (ChessCore) {
  'use strict';
  if (!ChessCore) throw new Error('ChessEngine requires ChessCore (load chess.js first)');
  var Chess = ChessCore.Chess;
  var isAttacked = ChessCore._isAttacked;
  var KNIGHT_ATTACKS = ChessCore._KNIGHT_ATTACKS;
  var RAYS = ChessCore._RAYS;

  var MATE = 100000;
  var MATE_THRESHOLD = MATE - 1000;
  var INF = 1000000;
  var VALUES = { p: 100, n: 320, b: 330, r: 500, q: 1000, k: 0 };

  // Piece-square tables from White's perspective, written rank 8 -> rank 1.
  // Black mirrors vertically. Values are centipawn bonuses on top of material.
  var PST = {
    p: [
       0,  0,  0,  0,  0,  0,  0,  0,
      45, 45, 45, 45, 45, 45, 45, 45,
      12, 12, 18, 28, 28, 18, 12, 12,
       4,  6, 12, 24, 24, 12,  6,  4,
       0,  2,  6, 18, 18,  6,  2,  0,
       2, -2, -4,  4,  4, -4, -2,  2,
       4,  8,  8,-12,-12,  8,  8,  4,
       0,  0,  0,  0,  0,  0,  0,  0],
    n: [
      -45,-35,-25,-25,-25,-25,-35,-45,
      -35,-15,  0,  4,  4,  0,-15,-35,
      -25,  2, 14, 18, 18, 14,  2,-25,
      -25,  4, 16, 24, 24, 16,  4,-25,
      -25,  2, 14, 22, 22, 14,  2,-25,
      -25,  0, 10, 14, 14, 10,  0,-25,
      -35,-18, -2,  2,  2, -2,-18,-35,
      -45,-35,-25,-20,-20,-25,-35,-45],
    b: [
      -18,-10,-10,-10,-10,-10,-10,-18,
      -10,  6,  0,  0,  0,  0,  6,-10,
      -10, 10, 12, 12, 12, 12, 10,-10,
      -10,  2, 12, 16, 16, 12,  2,-10,
      -10,  4,  8, 16, 16,  8,  4,-10,
      -10,  2,  6,  8,  8,  6,  2,-10,
      -10,  0,  2,  0,  0,  2,  0,-10,
      -18,-10,-12,-10,-10,-12,-10,-18],
    r: [
        4,  6,  8, 12, 12,  8,  6,  4,
       14, 18, 18, 18, 18, 18, 18, 14,
       -2,  0,  2,  4,  4,  2,  0, -2,
       -4,  0,  2,  4,  4,  2,  0, -4,
       -4,  0,  2,  4,  4,  2,  0, -4,
       -4,  0,  2,  4,  4,  2,  0, -4,
       -4,  0,  2,  4,  4,  2,  0, -4,
        2,  4,  6, 10, 10,  6,  4,  2],
    q: [
      -12, -6, -6, -4, -4, -6, -6,-12,
       -6,  2,  4,  4,  4,  4,  2, -6,
       -6,  4,  8, 10, 10,  8,  4, -6,
       -4,  4, 10, 12, 12, 10,  4, -4,
       -4,  4, 10, 12, 12, 10,  4, -4,
       -6,  2,  6,  8,  8,  6,  2, -6,
       -6,  0,  2,  2,  2,  0,  0, -6,
      -12, -8, -6, -4, -4, -6, -8,-12],
    kMg: [
      -35,-45,-45,-55,-55,-45,-45,-35,
      -35,-45,-45,-55,-55,-45,-45,-35,
      -35,-45,-45,-55,-55,-45,-45,-35,
      -35,-45,-45,-55,-55,-45,-45,-35,
      -30,-40,-40,-50,-50,-40,-40,-30,
      -18,-28,-28,-38,-38,-28,-28,-18,
       12, 18, -6, -18,-18, -6, 18, 12,
       24, 34, 12,   0,  0, 12, 34, 24],
    kEg: [
      -45,-30,-20,-10,-10,-20,-30,-45,
      -30,-12,  0,  6,  6,  0,-12,-30,
      -20,  0, 14, 20, 20, 14,  0,-20,
      -10,  6, 20, 28, 28, 20,  6,-10,
      -10,  6, 20, 28, 28, 20,  6,-10,
      -20,  0, 14, 20, 20, 14,  0,-20,
      -30,-12,  0,  6,  6,  0,-12,-30,
      -45,-30,-20,-10,-10,-20,-30,-45]
  };
  var PASSED_BONUS = [0, 0, 6, 12, 24, 44, 78, 0]; // by relative rank index
  var MOBILITY = { n: 4, b: 3, r: 2, q: 1 };

  function pstValue(type, sq, white, phase) {
    var file = sq & 7, rank = sq >> 3;
    var idx = white ? (7 - rank) * 8 + file : rank * 8 + file;
    if (type === 'k') {
      return Math.round(PST.kMg[idx] * phase + PST.kEg[idx] * (1 - phase));
    }
    return PST[type][idx];
  }

  /**
   * Static evaluation in centipawns from White's perspective.
   * `chess` is a Chess instance; reads its internal board directly.
   */
  function evalWhite(chess) {
    var board = chess._board;
    var score = 0;
    var phaseUnits = 0; // N/B=1, R=2, Q=4; 24 at the start
    var bishopCount = { w: 0, b: 0 };
    var pawnFiles = { w: [0,0,0,0,0,0,0,0], b: [0,0,0,0,0,0,0,0] };
    var pawns = { w: [], b: [] };
    var rooks = [];
    var nonKingMaterial = { w: 0, b: 0 };
    var i, sq, piece, type, white, sign;

    for (sq = 0; sq < 64; sq++) {
      piece = board[sq];
      if (!piece) continue;
      white = piece >= 'A' && piece <= 'Z';
      type = piece.toLowerCase();
      if (type === 'n' || type === 'b') phaseUnits += 1;
      else if (type === 'r') phaseUnits += 2;
      else if (type === 'q') phaseUnits += 4;
    }
    var phase = Math.min(24, phaseUnits) / 24; // 1 = middlegame, 0 = endgame

    for (sq = 0; sq < 64; sq++) {
      piece = board[sq];
      if (!piece) continue;
      white = piece >= 'A' && piece <= 'Z';
      type = piece.toLowerCase();
      sign = white ? 1 : -1;
      score += sign * (VALUES[type] + pstValue(type, sq, white, phase));
      if (type !== 'k') nonKingMaterial[white ? 'w' : 'b'] += VALUES[type];

      if (type === 'p') {
        pawnFiles[white ? 'w' : 'b'][sq & 7]++;
        pawns[white ? 'w' : 'b'].push(sq);
      } else if (type === 'b') {
        bishopCount[white ? 'w' : 'b']++;
        score += sign * MOBILITY.b * slidingMobility(board, sq, white, 4, 8);
      } else if (type === 'n') {
        var attacks = KNIGHT_ATTACKS[sq], mob = 0;
        for (i = 0; i < attacks.length; i++) {
          var t = board[attacks[i]];
          if (!t || (t >= 'A' && t <= 'Z') !== white) mob++;
        }
        score += sign * MOBILITY.n * mob;
      } else if (type === 'r') {
        rooks.push({ sq: sq, white: white });
        score += sign * MOBILITY.r * slidingMobility(board, sq, white, 0, 4);
      } else if (type === 'q') {
        score += sign * MOBILITY.q * slidingMobility(board, sq, white, 0, 8);
      }
    }

    if (bishopCount.w >= 2) score += 30;
    if (bishopCount.b >= 2) score -= 30;

    // Rooks on open / semi-open files.
    for (i = 0; i < rooks.length; i++) {
      var rf = rooks[i].sq & 7;
      var own = pawnFiles[rooks[i].white ? 'w' : 'b'][rf];
      var enemy = pawnFiles[rooks[i].white ? 'b' : 'w'][rf];
      var bonus = own === 0 ? (enemy === 0 ? 18 : 9) : 0;
      score += (rooks[i].white ? 1 : -1) * bonus;
    }

    // Pawn structure: doubled, isolated, passed.
    score += pawnStructure(pawns.w, pawns.b, pawnFiles.w, true);
    score -= pawnStructure(pawns.b, pawns.w, pawnFiles.b, false);

    // King pawn shelter (middlegame only, scaled by phase).
    if (phase > 0.25) {
      score += Math.round(phase * (shelter(board, chess._kingSq.w, true) -
                                    shelter(board, chess._kingSq.b, false)));
    }

    // Mop-up: drive a lone king to the edge and approach with our king.
    if (nonKingMaterial.b === 0 && nonKingMaterial.w > 0) {
      score += mopUp(chess._kingSq.b, chess._kingSq.w);
    } else if (nonKingMaterial.w === 0 && nonKingMaterial.b > 0) {
      score -= mopUp(chess._kingSq.w, chess._kingSq.b);
    }

    score += chess._turn === 'w' ? 8 : -8; // tempo
    return score;
  }

  function slidingMobility(board, sq, white, dirStart, dirEnd) {
    var mob = 0;
    for (var d = dirStart; d < dirEnd; d++) {
      var ray = RAYS[sq][d];
      for (var j = 0; j < ray.length; j++) {
        var t = board[ray[j]];
        if (!t) { mob++; continue; }
        if ((t >= 'A' && t <= 'Z') !== white) mob++; // capture square counts
        break;
      }
    }
    return mob;
  }

  function pawnStructure(ownPawns, enemyPawns, ownFiles, white) {
    var score = 0, i, j;
    for (var f = 0; f < 8; f++) {
      if (ownFiles[f] > 1) score -= 12 * (ownFiles[f] - 1); // doubled
      if (ownFiles[f] > 0 &&
          (f === 0 || ownFiles[f - 1] === 0) &&
          (f === 7 || ownFiles[f + 1] === 0)) {
        score -= 10 * ownFiles[f]; // isolated
      }
    }
    for (i = 0; i < ownPawns.length; i++) {
      var sq = ownPawns[i], file = sq & 7, rank = sq >> 3;
      var passed = true;
      for (j = 0; j < enemyPawns.length; j++) {
        var e = enemyPawns[j];
        if (Math.abs((e & 7) - file) <= 1 &&
            (white ? (e >> 3) > rank : (e >> 3) < rank)) { passed = false; break; }
      }
      if (passed) score += PASSED_BONUS[white ? rank : 7 - rank];
    }
    return score;
  }

  function shelter(board, kingSq, white) {
    var file = kingSq & 7, rank = kingSq >> 3;
    var pawn = white ? 'P' : 'p';
    var score = 0;
    for (var df = -1; df <= 1; df++) {
      var f = file + df;
      if (f < 0 || f > 7) continue;
      var r1 = rank + (white ? 1 : -1);
      var r2 = rank + (white ? 2 : -2);
      if (r1 >= 0 && r1 < 8 && board[r1 * 8 + f] === pawn) score += 11;
      else if (r2 >= 0 && r2 < 8 && board[r2 * 8 + f] === pawn) score += 5;
    }
    return score;
  }

  function mopUp(loneKingSq, ownKingSq) {
    var lf = loneKingSq & 7, lr = loneKingSq >> 3;
    var of = ownKingSq & 7, orr = ownKingSq >> 3;
    var centerDist = Math.abs(2 * lf - 7) + Math.abs(2 * lr - 7); // 2..14
    var kingDist = Math.abs(lf - of) + Math.abs(lr - orr);
    return centerDist * 6 + (14 - kingDist) * 4;
  }

  function evalSideToMove(chess) {
    var s = evalWhite(chess);
    return chess._turn === 'w' ? s : -s;
  }

  // ---- Search -------------------------------------------------------------------
  var TIMEOUT = { timeout: true }; // thrown sentinel, caught in search()
  var PROMO_CODE = { q: 1, r: 2, b: 3, n: 4 };

  function moveKey(m) {
    return (m.from << 6) | m.to | ((m.promotion ? PROMO_CODE[m.promotion] : 0) << 12);
  }
  function uciOf(m) {
    return ChessCore.squareName(m.from) + ChessCore.squareName(m.to) + (m.promotion || '');
  }
  function hasNonPawnMaterial(chess, white) {
    var board = chess._board;
    for (var sq = 0; sq < 64; sq++) {
      var p = board[sq];
      if (!p || (p >= 'A' && p <= 'Z') !== white) continue;
      var t = p.toLowerCase();
      if (t === 'n' || t === 'b' || t === 'r' || t === 'q') return true;
    }
    return false;
  }

  function Searcher(chess, deadline) {
    this.chess = chess;
    this.deadline = deadline; // ms epoch, or Infinity
    this.nodes = 0;
    this.tt = new Map(); // hash -> {depth, score, flag:0 exact|1 lower|2 upper, key}
    this.killers = [];   // ply -> [key, key]
    for (var i = 0; i < 128; i++) this.killers.push([0, 0]);
    this.history = [new Int32Array(64 * 64), new Int32Array(64 * 64)]; // [color][from*64+to]
  }

  Searcher.prototype.checkTime = function () {
    if ((this.nodes & 1023) === 0 && Date.now() > this.deadline) throw TIMEOUT;
  };

  Searcher.prototype.orderMoves = function (moves, ply, ttKey) {
    var killers = this.killers[Math.min(ply, 127)];
    var hist = this.history[this.chess._turn === 'w' ? 0 : 1];
    for (var i = 0; i < moves.length; i++) {
      var m = moves[i], key = moveKey(m), score;
      if (key === ttKey) score = 10000000;
      else if (m.captured) {
        // MVV-LVA: most valuable victim, least valuable attacker.
        score = 1000000 + VALUES[m.captured.toLowerCase()] * 10 -
                VALUES[m.piece.toLowerCase()] / 10;
        if (m.promotion) score += VALUES[m.promotion];
      } else if (m.promotion) score = 900000 + VALUES[m.promotion];
      else if (key === killers[0]) score = 800000;
      else if (key === killers[1]) score = 700000;
      else score = hist[m.from * 64 + m.to];
      m._ord = score;
    }
    moves.sort(function (a, b) { return b._ord - a._ord; });
  };

  Searcher.prototype.qsearch = function (alpha, beta, ply) {
    this.nodes++;
    this.checkTime();
    var chess = this.chess;
    if (ply >= 48) return evalSideToMove(chess);
    if (chess._halfmove >= 100) return 0;
    if (chess._pieceCount <= 4 && chess.isInsufficientMaterial()) return 0;

    var inCheck = chess.inCheck();
    var legal = chess._legalMoves();
    if (legal.length === 0) return inCheck ? -MATE + ply : 0; // mate / stalemate

    var best = -INF;
    if (!inCheck) {
      var standPat = evalSideToMove(chess);
      if (standPat >= beta) return standPat;
      if (standPat > alpha) alpha = standPat;
      best = standPat;
    }

    var candidates = inCheck ? legal : legal.filter(function (m) {
      return !!m.captured || m.promotion === 'q';
    });
    this.orderMoves(candidates, ply, 0);

    for (var i = 0; i < candidates.length; i++) {
      var m = candidates[i];
      // Delta pruning: even winning the captured piece cannot raise alpha.
      if (!inCheck && m.captured && !m.promotion &&
          best + VALUES[m.captured.toLowerCase()] + 200 < alpha) continue;
      chess._makeInternal(m);
      var score = -this.qsearch(-beta, -alpha, ply + 1);
      chess._undoInternal(m);
      if (score > best) best = score;
      if (score > alpha) alpha = score;
      if (alpha >= beta) break;
    }
    return best;
  };

  Searcher.prototype.negamax = function (depth, alpha, beta, ply) {
    this.nodes++;
    this.checkTime();
    var chess = this.chess;
    if (ply > 0) {
      if (chess._halfmove >= 100) return 0;
      if (chess._pieceCount <= 4 && chess.isInsufficientMaterial()) return 0;
      if (ply >= 96) return evalSideToMove(chess);
    }
    if (depth <= 0) return this.qsearch(alpha, beta, ply);

    var alphaOrig = alpha;
    var ttEntry = this.tt.get(chess._hash);
    var ttKey = 0;
    if (ttEntry) {
      ttKey = ttEntry.key;
      if (ply > 0 && ttEntry.depth >= depth) {
        var ttScore = ttEntry.score;
        if (ttScore > MATE_THRESHOLD) ttScore -= ply;
        else if (ttScore < -MATE_THRESHOLD) ttScore += ply;
        if (ttEntry.flag === 0) return ttScore;
        if (ttEntry.flag === 1 && ttScore > alpha) alpha = ttScore;
        else if (ttEntry.flag === 2 && ttScore < beta) beta = ttScore;
        if (alpha >= beta) return ttScore;
      }
    }

    var inCheck = chess.inCheck();
    var legal = chess._legalMoves();
    if (legal.length === 0) return inCheck ? -MATE + ply : 0;

    // Null-move pruning (not in check, not in a mate-score window, and the
    // side to move must have a piece so zugzwang is unlikely to bite).
    if (depth >= 3 && ply > 0 && !inCheck && beta < MATE_THRESHOLD &&
        hasNonPawnMaterial(chess, chess._turn === 'w') &&
        evalSideToMove(chess) >= beta) {
      var token = chess._makeNull();
      var nullScore = -this.negamax(depth - 3, -beta, -beta + 1, ply + 1);
      chess._undoNull(token);
      if (nullScore >= beta) return beta;
    }

    this.orderMoves(legal, ply, ttKey);
    var best = -INF, bestKey = 0;
    var colorIdx = chess._turn === 'w' ? 0 : 1;

    for (var i = 0; i < legal.length; i++) {
      var m = legal[i];
      chess._makeInternal(m);
      var score;
      if (i === 0) {
        score = -this.negamax(depth - 1, -beta, -alpha, ply + 1);
      } else {
        // PVS + late-move reduction for late quiet moves.
        var reduction = 0;
        if (depth >= 3 && i >= 4 && !inCheck && !m.captured && !m.promotion &&
            !chess.inCheck()) {
          reduction = 1;
        }
        score = -this.negamax(depth - 1 - reduction, -alpha - 1, -alpha, ply + 1);
        if (score > alpha && score < beta) {
          score = -this.negamax(depth - 1, -beta, -alpha, ply + 1);
        }
      }
      chess._undoInternal(m);

      if (score > best) { best = score; bestKey = moveKey(m); }
      if (score > alpha) alpha = score;
      if (alpha >= beta) {
        if (!m.captured && !m.promotion) {
          var killers = this.killers[Math.min(ply, 127)];
          var key = moveKey(m);
          if (killers[0] !== key) { killers[1] = killers[0]; killers[0] = key; }
          this.history[colorIdx][m.from * 64 + m.to] += depth * depth;
        }
        break;
      }
    }

    var flag = best <= alphaOrig ? 2 : (best >= beta ? 1 : 0);
    var stored = best;
    if (stored > MATE_THRESHOLD) stored += ply;
    else if (stored < -MATE_THRESHOLD) stored -= ply;
    var prev = this.tt.get(chess._hash);
    if (!prev || depth >= prev.depth) {
      this.tt.set(chess._hash, { depth: depth, score: stored, flag: flag, key: bestKey });
    }
    return best;
  };

  // Follow transposition-table best moves from the current position to build
  // a principal variation (array of UCI strings). Leaves position unchanged.
  Searcher.prototype.extractPv = function (firstMove, maxLength) {
    var chess = this.chess;
    var pv = [uciOf(firstMove)];
    var played = [firstMove];
    var seen = {};
    seen[chess._hash] = true;
    chess._makeInternal(firstMove);
    while (pv.length < maxLength) {
      if (seen[chess._hash]) break;
      seen[chess._hash] = true;
      var entry = this.tt.get(chess._hash);
      if (!entry || !entry.key) break;
      var legal = chess._legalMoves();
      var next = null;
      for (var i = 0; i < legal.length; i++) {
        if (moveKey(legal[i]) === entry.key) { next = legal[i]; break; }
      }
      if (!next) break;
      pv.push(uciOf(next));
      played.push(next);
      chess._makeInternal(next);
    }
    for (var j = played.length - 1; j >= 0; j--) chess._undoInternal(played[j]);
    return pv;
  };

  // ---- Skill levels ---------------------------------------------------------------
  // Approximate human Elo for each level (rough mapping for a trainer UI;
  // not measured against rated opposition). `blunderRate` is the probability
  // of deliberately picking a weaker move from the top `pickTopN` lines
  // within `windowCp` of the best; depth/movetime caps limit search strength.
  var LEVELS = [
    { skill: 1,  name: 'Beginner',     elo: 400,  depth: 1, movetimeMs: 100,  blunderRate: 0.45, pickTopN: 8, windowCp: 600 },
    { skill: 2,  name: 'Casual',       elo: 650,  depth: 1, movetimeMs: 150,  blunderRate: 0.35, pickTopN: 6, windowCp: 450 },
    { skill: 3,  name: 'Novice',       elo: 900,  depth: 2, movetimeMs: 200,  blunderRate: 0.28, pickTopN: 5, windowCp: 350 },
    { skill: 4,  name: 'Club D',       elo: 1150, depth: 2, movetimeMs: 300,  blunderRate: 0.20, pickTopN: 5, windowCp: 250 },
    { skill: 5,  name: 'Club C',       elo: 1400, depth: 3, movetimeMs: 500,  blunderRate: 0.14, pickTopN: 4, windowCp: 180 },
    { skill: 6,  name: 'Club B',       elo: 1650, depth: 3, movetimeMs: 800,  blunderRate: 0.09, pickTopN: 4, windowCp: 120 },
    { skill: 7,  name: 'Club A',       elo: 1900, depth: 4, movetimeMs: 1200, blunderRate: 0.05, pickTopN: 3, windowCp: 80 },
    { skill: 8,  name: 'Expert',       elo: 2100, depth: 4, movetimeMs: 2000, blunderRate: 0.025, pickTopN: 3, windowCp: 50 },
    { skill: 9,  name: 'Master',       elo: 2300, depth: 5, movetimeMs: 3000, blunderRate: 0.01, pickTopN: 2, windowCp: 30 },
    { skill: 10, name: 'Full strength', elo: 2450, depth: 6, movetimeMs: 5000, blunderRate: 0, pickTopN: 1, windowCp: 0 }
  ];
  LEVELS.forEach(function (l) { Object.freeze(l); });
  Object.freeze(LEVELS);

  function resolveSkill(skill) {
    if (skill === undefined || skill === null) return null;
    if (typeof skill === 'object') return skill; // a LEVELS entry / custom
    if (typeof skill === 'string') {
      for (var i = 0; i < LEVELS.length; i++) {
        if (LEVELS[i].name.toLowerCase() === skill.toLowerCase()) return LEVELS[i];
      }
      var n = parseInt(skill, 10);
      if (!isNaN(n)) skill = n; else return null;
    }
    if (typeof skill === 'number') {
      var idx = Math.max(1, Math.min(LEVELS.length, Math.round(skill)));
      return LEVELS[idx - 1];
    }
    return null;
  }

  function mulberry32(seed) {
    var state = seed | 0;
    return function () {
      state = (state + 0x6d2b79f5) | 0;
      var t = state;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  // ---- Root search ------------------------------------------------------------------
  // One iterative-deepening iteration. Returns exact-scored lines for the top
  // `multiPv` root moves (side-to-move scores), plus bound scores for the
  // rest used only to order the next iteration.
  Searcher.prototype.searchRoot = function (depth, multiPv, prevScores) {
    var chess = this.chess;
    var legal = chess._legalMoves();
    this.orderMoves(legal, 0, 0);
    if (prevScores) {
      legal.sort(function (a, b) {
        var sa = prevScores[uciOf(a)], sb = prevScores[uciOf(b)];
        return (sb === undefined ? -INF : sb) - (sa === undefined ? -INF : sa);
      });
    }
    var exact = [];   // {move, score} with exact scores
    var allScores = {}; // uci -> score (exact or upper bound), for ordering
    var threshold = -INF; // Nth-best exact score so far; later moves must beat it
    for (var i = 0; i < legal.length; i++) {
      var m = legal[i];
      chess._makeInternal(m);
      // Window (threshold, +INF) at the root: a result above threshold is
      // exact; at/below it is only an upper bound and cannot enter the top N.
      var score = -this.negamax(depth - 1, -INF, -threshold, 1);
      chess._undoInternal(m);
      allScores[uciOf(m)] = score;
      if (exact.length < multiPv || score > threshold) {
        exact.push({ move: m, score: score });
        if (exact.length >= multiPv) {
          var sorted = exact.map(function (e) { return e.score; })
                            .sort(function (a, b) { return b - a; });
          threshold = sorted[multiPv - 1];
        }
      }
    }
    exact.sort(function (a, b) { return b.score - a.score; });
    return { lines: exact.slice(0, multiPv), allScores: allScores };
  };

  function buildLines(searcher, rootLines, depth, fen, whiteToMove) {
    return rootLines.map(function (entry) {
      var pv = searcher.extractPv(entry.move, depth + 16);
      // SAN for the PV by replaying it on a scratch position.
      var scratch = new Chess(fen);
      var pvSan = [];
      for (var i = 0; i < pv.length; i++) {
        var played = scratch.move(pv[i]);
        if (!played) break;
        pvSan.push(played.san);
      }
      var scoreCp = whiteToMove ? entry.score : -entry.score;
      var mateIn = null;
      if (Math.abs(entry.score) > MATE_THRESHOLD) {
        var plies = MATE - Math.abs(entry.score);
        var moves = Math.ceil(plies / 2);
        mateIn = (entry.score > 0) === whiteToMove ? moves : -moves;
        if (mateIn === 0) mateIn = entry.score > 0 === whiteToMove ? 1 : -1;
      }
      return {
        move: pv[0],
        uci: pv[0],
        san: pvSan[0] || pv[0],
        scoreCp: scoreCp,
        mateIn: mateIn,
        pv: pv,
        pvSan: pvSan,
        depth: depth
      };
    });
  }

  // Static-eval fallback lines if even depth 1 cannot finish in the budget.
  function fallbackLines(fen, multiPv, whiteToMove) {
    var chess = new Chess(fen);
    var legal = chess._legalMoves();
    var scored = legal.map(function (m) {
      chess._makeInternal(m);
      var s = -evalSideToMove(chess); // back to mover's perspective
      chess._undoInternal(m);
      return { move: m, score: s };
    }).sort(function (a, b) { return b.score - a.score; });
    var searcher = new Searcher(chess, Infinity);
    return buildLines(searcher, scored.slice(0, multiPv), 0, fen, whiteToMove);
  }

  /**
   * Search a position.
   *   search(fenOrChess, {
   *     depth,        // max iterative-deepening depth
   *     movetimeMs,   // time budget; search stops at the last completed depth
   *     multiPv,      // number of lines to return (default 1)
   *     skill,        // 1..10 or a LEVELS name; caps depth/time and may pick
   *                   // a weaker move (see LEVELS). Explicit depth/movetimeMs
   *                   // override the level's caps.
   *     blunderRate,  // override the level's blunder probability (0..1)
   *     seed          // deterministic RNG seed for blunder selection
   *   })
   * Defaults: depth 3 when neither depth, movetimeMs, nor skill is given;
   * with only movetimeMs, depth is effectively unbounded (time-capped).
   *
   * Returns { bestmove, lines, depth, nodes, timeMs, skill, chosenIndex }
   * where bestmove is a UCI string (the move to play — may differ from
   * lines[0] when a skill blunder is injected) or null if the game is over,
   * and each line is {move, uci, san, scoreCp, mateIn, pv, pvSan, depth}
   * with scoreCp/mateIn from White's perspective and pv as UCI strings.
   * Lines are sorted best-first for the side to move. When skill/blunder
   * selection needs more candidates than multiPv, extra lines are returned
   * so the chosen move is always present in `lines`.
   * Throws on an invalid FEN.
   */
  function search(fenOrChess, options) {
    options = options || {};
    var started = Date.now();
    var root = (fenOrChess instanceof Chess) ? fenOrChess.clone()
                                             : new Chess(fenOrChess);
    var fen = root.fen();
    var whiteToMove = root._turn === 'w';
    var level = resolveSkill(options.skill);

    var maxDepth = options.depth !== undefined ? options.depth
      : (level ? level.depth
      : (options.movetimeMs !== undefined ? 32 : 3));
    var movetimeMs = options.movetimeMs !== undefined ? options.movetimeMs
      : (level ? level.movetimeMs : null);
    maxDepth = Math.max(1, Math.floor(maxDepth));

    var blunderRate = options.blunderRate !== undefined ? options.blunderRate
      : (level ? level.blunderRate : 0);
    var pickTopN = level ? level.pickTopN : 5;
    var windowCp = level ? level.windowCp : 300;
    var wantCandidates = blunderRate > 0 ? pickTopN : 1;
    var multiPv = Math.max(1, Math.floor(options.multiPv || 1), wantCandidates);

    var legalCount = root._legalMoves().length;
    if (legalCount === 0) {
      return {
        bestmove: null, lines: [], depth: 0, nodes: 0,
        timeMs: Date.now() - started, skill: level, chosenIndex: -1,
        checkmate: root.inCheck(), stalemate: !root.inCheck()
      };
    }
    multiPv = Math.min(multiPv, legalCount);

    var deadline = movetimeMs === null ? Infinity : started + movetimeMs;
    var searcher = new Searcher(root, deadline);
    var lines = null, completedDepth = 0, prevScores = null;

    for (var depth = 1; depth <= maxDepth; depth++) {
      var result;
      try {
        result = searcher.searchRoot(depth, multiPv, prevScores);
      } catch (e) {
        if (e !== TIMEOUT) throw e;
        break; // keep the last completed iteration; `root` may be mid-move
      }
      lines = buildLines(searcher, result.lines, depth, fen, whiteToMove);
      prevScores = result.allScores;
      completedDepth = depth;
      if (Date.now() >= deadline) break;
      // Stop early once a forced mate is fully resolved.
      var bestScore = whiteToMove ? lines[0].scoreCp : -lines[0].scoreCp;
      if (Math.abs(bestScore) > MATE_THRESHOLD &&
          MATE - Math.abs(bestScore) <= depth) break;
    }
    if (!lines) {
      lines = fallbackLines(fen, multiPv, whiteToMove);
      completedDepth = 0;
    }

    // Skill / blunder move selection among the candidate lines.
    var chosenIndex = 0;
    if (blunderRate > 0 && lines.length > 1) {
      var rng = mulberry32(options.seed !== undefined
        ? options.seed : (Math.random() * 0xffffffff) | 0);
      if (rng() < blunderRate) {
        var bestCp = lines[0].scoreCp;
        var pool = [];
        for (var i = 1; i < Math.min(pickTopN, lines.length); i++) {
          var drop = whiteToMove ? bestCp - lines[i].scoreCp
                                 : lines[i].scoreCp - bestCp;
          if (drop <= windowCp) pool.push(i);
        }
        if (pool.length === 0) {
          // Honor the blunder even when only the best move is within the
          // window: fall back to the next-best candidates.
          for (var j = 1; j < Math.min(pickTopN, lines.length); j++) pool.push(j);
        }
        if (pool.length) {
          // Weight toward the better moves in the pool.
          var weights = pool.map(function (idx) { return 1 / idx; });
          var total = weights.reduce(function (a, b) { return a + b; }, 0);
          var roll = rng() * total;
          chosenIndex = pool[pool.length - 1];
          for (var k = 0; k < pool.length; k++) {
            roll -= weights[k];
            if (roll <= 0) { chosenIndex = pool[k]; break; }
          }
        }
      }
    }

    return {
      bestmove: lines[chosenIndex].uci,
      lines: lines,
      depth: completedDepth,
      nodes: searcher.nodes,
      timeMs: Date.now() - started,
      skill: level,
      chosenIndex: chosenIndex
    };
  }

  /**
   * Static evaluation of a FEN or Chess instance, centipawns from White's
   * perspective. Checkmate returns +/-100000, stalemate/draw 0.
   */
  function evaluate(fenOrChess) {
    var chess = (fenOrChess instanceof Chess) ? fenOrChess : new Chess(fenOrChess);
    if (chess.isCheckmate()) return chess._turn === 'w' ? -MATE : MATE;
    if (chess.isStalemate() || chess.isDraw()) return 0;
    return evalWhite(chess);
  }

  return {
    search: search,
    evaluate: evaluate,
    LEVELS: LEVELS,
    MATE_SCORE: MATE,
    VALUES: VALUES
  };
});
