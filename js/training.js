/* Daily training system: plan, weakness tracking, coach tips, endgames,
 * opening guides, move explanations. Pure logic + data, MIT.
 * Browser global `ChessTraining` + Node export. No network. */
(function (root, factory) {
  const api = factory();
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  root.ChessTraining = api;
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';
  const VAL = { p: 100, n: 320, b: 330, r: 500, q: 900, k: 0 };

  /* ---------- phases & weakness ---------- */
  function phaseOf(fen, ply) {
    // material-based phase: queens off / low material = endgame
    const board = (fen || '').split(' ')[0] || '';
    let mat = 0, queens = 0;
    for (const ch of board) {
      const t = ch.toLowerCase();
      if (VAL[t]) mat += VAL[t];
      if (t === 'q') queens++;
    }
    if (mat <= 2600 || (queens === 0 && mat <= 4200)) return 'endgame';
    if ((ply != null && ply < 20) || mat >= 5600) return 'opening';
    return 'middlegame';
  }
  const PHASES = ['opening', 'middlegame', 'endgame'];
  function emptyWeak() {
    return { phase: { opening: { bad: 0, total: 0 }, middlegame: { bad: 0, total: 0 }, endgame: { bad: 0, total: 0 } },
             theme: {}, openingFamily: {} };
  }
  function recordWeak(weak, ev) {
    weak = weak || emptyWeak();
    if (ev.phase && weak.phase[ev.phase]) {
      weak.phase[ev.phase].total++;
      if (ev.bad) weak.phase[ev.phase].bad++;
    }
    const bucket = (obj, key) => { if (!key) return; obj[key] = obj[key] || { right: 0, wrong: 0 }; obj[key][ev.bad ? 'wrong' : 'right']++; };
    bucket(weak.theme, ev.theme);
    bucket(weak.openingFamily, ev.openingFamily);
    return weak;
  }
  function worstPhase(weak) {
    if (!weak || !weak.phase) return null;
    let best = null;
    for (const p of PHASES) {
      const s = weak.phase[p];
      if (!s || s.total < 8) continue;
      const rate = s.bad / s.total;
      if (!best || rate > best.rate) best = { phase: p, rate, bad: s.bad, total: s.total };
    }
    return best;
  }
  function weakestKey(obj, min) {
    let best = null;
    for (const [k, v] of Object.entries(obj || {})) {
      const n = v.right + v.wrong;
      if (n < (min || 3)) continue;
      const rate = v.wrong / n;
      if (!best || rate > best.rate) best = { key: k, rate, right: v.right, wrong: v.wrong };
    }
    return best;
  }
  function weaknessSummary(weak, stats) {
    const out = [];
    const wp = worstPhase(weak);
    if (wp) out.push({ area: wp.phase, label: cap(wp.phase) + ' errors', detail: wp.bad + ' serious errors in ' + wp.total + ' tracked ' + wp.phase + ' moves (' + Math.round(wp.rate * 100) + '%)',
                       drill: wp.phase === 'endgame' ? 'endgame' : wp.phase === 'opening' ? 'opening' : 'puzzles' });
    const wt = weakestKey(weak && weak.theme);
    if (wt && wt.rate >= 0.34) out.push({ area: 'tactics', label: 'Tactic: ' + wt.key, detail: wt.wrong + ' wrong / ' + (wt.right + wt.wrong) + ' attempts', drill: 'puzzles', theme: wt.key });
    const wo = weakestKey(weak && weak.openingFamily);
    if (wo && wo.rate >= 0.34) out.push({ area: 'opening', label: 'Opening: ' + wo.key, detail: wo.wrong + ' wrong / ' + (wo.right + wo.wrong) + ' quiz moves', drill: 'opening', family: wo.key });
    const cls = (stats && stats.cls) || {};
    const total = Object.values(cls).reduce((a, b) => a + b, 0);
    const blunders = cls.blunder || 0;
    if (total >= 30 && blunders / total > 0.04)
      out.push({ area: 'blunders', label: 'Blunder rate', detail: blunders + ' blunders in ' + total + ' classified moves — slow down and run a blunder check (checks, captures, threats) before moving', drill: 'mistakes' });
    return out;
  }
  const cap = s => s.charAt(0).toUpperCase() + s.slice(1);

  /* ---------- coach ---------- */
  function coachTip(ctx) {
    // ctx: {weak, stats, mistakesDue, drillsDue, repertoireCount, lastReview}
    const w = weaknessSummary(ctx.weak, ctx.stats);
    if (ctx.lastReview && ctx.lastReview.blunders >= 2)
      return { title: 'Coach: fix the blunders first', text: 'That game had ' + ctx.lastReview.blunders + ' blunders. Retry each key moment now while it is fresh, then do 5 puzzles before the next game.', action: 'mistakes' };
    if (ctx.mistakesDue > 0)
      return { title: 'Coach: mistake drills are due', text: ctx.mistakesDue + ' of your own mistakes are ready to retry. Your own errors are the highest-value drills you have.', action: 'mistakes' };
    if (w.length) {
      const top = w[0];
      return { title: 'Coach: work on your ' + top.label.toLowerCase(), text: top.detail + '. Today\'s plan targets exactly this.', action: top.drill, theme: top.theme, family: top.family };
    }
    if (!ctx.repertoireCount)
      return { title: 'Coach: build a small repertoire', text: 'Save one White opening and one defense against 1.e4 and 1.d4. Depth in 3 lines beats shallow knowledge of 30.', action: 'opening' };
    if ((ctx.stats && ctx.stats.puzzlesSolved || 0) < 20)
      return { title: 'Coach: tactics are the fastest rating lever', text: 'Below ~1400 most games are decided by one-move tactics. Do today\'s puzzle set slowly — calculate the full line before touching a piece.', action: 'puzzles' };
    return { title: 'Coach: play, review, drill — in that order', text: 'One game at a level slightly above you, review every mistake, retry them tomorrow. That loop is the whole system.', action: 'game' };
  }
  function recommendedLevel(estRating, levels) {
    // play slightly above yourself: first level rated >= est+50
    const target = (estRating || 900) + 50;
    for (const L of levels) if (L.elo >= target) return L.skill;
    return levels[levels.length - 1].skill;
  }

  /* ---------- daily plan ---------- */
  const PLAN_ITEMS = [
    { id: 'puzzles', icon: '🧩', label: 'Puzzle set', minutes: 6, detail: 'Solve 5 puzzles slowly — full calculation before moving' },
    { id: 'opening', icon: '📖', label: 'Opening drill', minutes: 4, detail: 'Quiz one repertoire line (or the drill that is due)' },
    { id: 'mistakes', icon: '📓', label: 'Mistake retry', minutes: 4, detail: 'Retry your due mistakes until the best move is automatic' },
    { id: 'endgame', icon: '👑', label: 'Endgame drill', minutes: 5, detail: 'One basic endgame vs the engine' },
    { id: 'game', icon: '♞', label: 'One game + review', minutes: 12, detail: 'Play slightly above your level, then review every mistake' }
  ];
  function planFor(goalMinutes) {
    const goal = goalMinutes || 20;
    if (goal <= 10) return PLAN_ITEMS.filter(i => ['puzzles', 'mistakes', 'opening'].includes(i.id));
    if (goal <= 20) return PLAN_ITEMS.filter(i => i.id !== 'endgame');
    return PLAN_ITEMS.slice();
  }
  function todayKey(d) {
    d = d || new Date();
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  }
  function rollDaily(daily, now) {
    now = now || new Date();
    const key = todayKey(now);
    daily = daily || { date: key, done: {}, minutes: 0, streak: 0, lastDoneDate: null, goal: 20, history: {} };
    if (daily.date !== key) {
      daily.history = daily.history || {};
      if (Object.keys(daily.done || {}).length) daily.history[daily.date] = { done: daily.done, minutes: daily.minutes };
      daily.date = key; daily.done = {}; daily.minutes = 0;
    }
    return daily;
  }
  function completePlanItem(daily, id, now) {
    now = now || new Date();
    daily = rollDaily(daily, now);
    if (!daily.done[id]) {
      const item = PLAN_ITEMS.find(i => i.id === id);
      daily.done[id] = true;
      daily.minutes += item ? item.minutes : 3;
      const key = todayKey(now);
      if (daily.lastDoneDate !== key) {
        const y = new Date(now); y.setDate(y.getDate() - 1);
        daily.streak = daily.lastDoneDate === todayKey(y) ? (daily.streak || 0) + 1 : 1;
        daily.lastDoneDate = key;
      }
    }
    return daily;
  }
  function planProgress(daily) {
    const items = planFor(daily && daily.goal);
    const done = items.filter(i => daily && daily.done && daily.done[i.id]).length;
    return { done, total: items.length, minutes: (daily && daily.minutes) || 0, goal: (daily && daily.goal) || 20,
             streak: (daily && daily.streak) || 0, complete: done === items.length };
  }

  /* ---------- curriculum by rating band ---------- */
  const CURRICULUM = [
    { band: 'Under 800', topics: ['Piece values & hanging pieces', 'Mate in 1 patterns (back rank, scholar\'s)', 'Opening principles: centre, develop, castle', 'K+Q and K+R mates'] },
    { band: '800–1100', topics: ['Forks, pins, skewers', 'Blunder check: checks/captures/threats', 'One White opening + two defenses', 'K+P opposition & promotion'] },
    { band: '1100–1400', topics: ['Discovered attacks & deflection', 'Pawn breaks in your openings', 'Rook endgames: Lucena & Philidor ideas', 'Convert a material lead: trade pieces, not pawns'] },
    { band: '1400–1700', topics: ['Calculation: candidate moves & forcing lines', 'Weak squares & outposts', 'Queen vs pawn, rook-pawn draws', 'Review every game: name the concept you missed'] },
    { band: '1700+', topics: ['Prophylaxis & worst-piece improvement', 'Deep repertoire + sidelines', 'Theoretical endgames & tablebase patterns', 'Engine-check your own analysis, not instead of it'] }
  ];
  function curriculumFor(estRating) {
    const r = estRating || 900;
    const i = r < 800 ? 0 : r < 1100 ? 1 : r < 1400 ? 2 : r < 1700 ? 3 : 4;
    return CURRICULUM[i];
  }

  /* ---------- endgame trainer ---------- */
  // goal: 'mate' (mate the engine), 'win' (promote / win material decisively),
  // 'draw' (hold the draw for the move limit). Player is side to move unless noted.
  const ENDGAMES = [
    { id: 'kq-mate', name: 'King + Queen mate', fen: '8/8/4k3/8/8/3K4/8/3Q4 w - - 0 1', goal: 'mate', rating: 600,
      lesson: 'Box the king to the edge with the queen a knight\'s move away, bring your king up, mate on the edge. Never stalemate: always leave a flight square until mate.' },
    { id: 'kr-mate', name: 'King + Rook mate', fen: '8/8/4k3/8/8/3K4/8/3R4 w - - 0 1', goal: 'mate', rating: 800,
      lesson: 'Cut the king off rank by rank with the rook, use opposition with your king, check when kings face each other. The box shrinks every few moves.' },
    { id: 'kp-opposition', name: 'King + Pawn: opposition', fen: '8/8/4k3/4P3/4K3/8/8/8 w - - 0 1', goal: 'win', rating: 900,
      lesson: 'Take the opposition (kings facing with one square between, opponent to move) to shoulder the black king away, then walk the pawn home. King first, pawn second.' },
    { id: 'kp-square', name: 'Pawn race: the square', fen: '8/8/8/8/8/1k6/3K3P/8 w - - 0 1', goal: 'win', rating: 900,
      lesson: 'Draw the square from pawn to promotion square: if the enemy king can step inside it, it catches the pawn. Run the pawn and count.' },
    { id: 'lucena', name: 'Rook endgame: Lucena bridge', fen: '1K1k4/1P6/8/8/8/8/1r6/2R5 w - - 0 1', goal: 'win', rating: 1400,
      lesson: 'The winning method: rook to the 4th rank, push the pawn, king steps out, rook bridges the checks. Build the bridge before promoting.' },
    { id: 'philidor', name: 'Rook endgame: Philidor defense', fen: '8/8/8/4k3/4P3/4K3/4R3/4r3 b - - 0 1', goal: 'draw', rating: 1300, player: 'b',
      lesson: 'Defend on the 3rd rank (Philidor position): keep your rook on the rank in front of the pawn until it advances, then check from behind forever.' },
    { id: 'rook-pawn-draw', name: 'Rook pawn draw', fen: '8/8/8/8/8/1k6/P7/K1R5 b - - 0 1', goal: 'draw', rating: 1100, player: 'b',
      lesson: 'Rook pawns are drawish: get your king in front of the pawn in the corner — the stronger side cannot drive you out without stalemate tricks.' },
    { id: 'queen-vs-pawn', name: 'Queen vs advanced pawn', fen: '8/8/8/8/8/8/1p6/1K2Q2k w - - 0 1', goal: 'win', rating: 1200,
      lesson: 'Check the king away from the pawn, force it in front of its own pawn, gain a tempo to bring your king closer. Repeat until the pawn falls.' },
    { id: 'two-bishops', name: 'Two bishops mate', fen: '8/8/4k3/8/8/3K4/8/2B1B3 w - - 0 1', goal: 'mate', rating: 1300,
      lesson: 'Bishops side by side form a wall. Drive the king to the corner, triangle the bishops, mate with king support.' },
    { id: 'pawn-breakthrough', name: 'Pawn breakthrough', fen: '8/ppp5/8/PPP5/8/8/8/4K2k w - - 0 1', goal: 'win', rating: 1200,
      lesson: 'Three vs three: sacrifice to create a passed pawn — b6! axb6, a6! bxa6, c6 and the c-pawn runs free. Breakthroughs win pawn races.' }
  ];

  /* ---------- opening family guides (plans, breaks, traps) ---------- */
  const FAMILY_GUIDE = {
    'Sicilian Defense': 'Plans: Black fights for d4-square control and queenside counterplay (...b5, ...Rc8); White attacks on the kingside. Key breaks: White e5/f5, Black ...d5. Know your structure (Najdorf/Dragon/Classical) — one system deeply.',
    'Ruy Lopez': 'Plans: White pressures e5 and builds with c3/d4; Black unpins with ...b5/...Na5 or ...d6. Key breaks: d4 for White, ...d5/...f5 for Black. Slow maneuvering — piece placement over tactics.',
    'Italian Game': 'Plans: quiet c3/d3 build-up, then d4 break; target f7 early. Black mirrors and counters with ...d5. Watch the Fried Liver / Traxler tactics if Black plays ...Nf6.',
    'London System': 'Plans: Bf4, e3, c3, Nf3, Bd3, Nbd2 — same setup vs almost anything. Break with e4 or c4 once developed; kingside attack if Black castles short and weakens h7.',
    'Caro-Kann Defense': 'Plans: solid ...c6/...d5, bishop outside the pawn chain to f5/g6. Black aims for a good endgame; White breaks with e6 (Advance) or c4. Structure first, tactics second.',
    'French Defense': 'Plans: ...e6/...d5 counterattack; Black breaks with ...c5 and ...f6 against White\'s centre. The light-squared bishop is the problem piece — trade or reroute it.',
    'Queen\'s Gambit': 'Plans: White pressures d5/c6; minority attack b4-b5 on the queenside. Black frees with ...c5 or ...e5 breaks. If Black takes on c4, White regains with development lead.',
    'King\'s Indian Defense': 'Plans: Black lets White build a centre then strikes with ...e5 or ...c5; kingside pawn storm ...f5-f4. White expands queenside with c5. Opposite-wing races — speed matters.',
    'English Opening': 'Plans: c4 controls d5, fianchetto and pressure the long diagonal; transpose into reversed Sicilian structures. Breaks: d4 for White, ...d5 for Black.',
    'Scandinavian Defense': 'Plans: ...d5 immediate challenge; queen retreats to a5/d6/d8 with tempo loss for structure. White develops fast and targets the queen; Black plays solid ...c6/...Bf5.',
    'Pirc Defense': 'Plans: hypermodern — let White occupy the centre, undermine with ...c5/...e5. White\'s Austrian Attack (f4) is the critical test; know the counterpunch timing.',
    'Alekhine Defense': 'Plans: provoke e5, then attack the advanced pawns with ...d6/...c5. White must not overextend; Black plays against the pawn chain, not for space.',
    'Dutch Defense': 'Plans: ...f5 stakes e4 and aims kingside attack; weakness is e6 and the a2-g8 diagonal. White fianchettoes and breaks with e4 or c4.',
    'Nimzo-Indian Defense': 'Plans: ...Bb4 pins and doubles c-pawns; Black plays against the structure with ...c5/...d5. White wants the bishop pair and centre — timing of e4 is everything.',
    'Grünfeld Defense': 'Plans: concede the centre, then demolish it with ...c5 and piece pressure. White\'s pawn centre is both strength and target. Calculation-heavy — know the exchange lines.',
    'Catalan Opening': 'Plans: g3/Bg2 long-diagonal pressure + d4/c4 centre; White squeezes, Black must free with ...c5/...e5 or hold the c4 pawn. Endgame edge for White if nothing happens.'
  };
  function familyGuide(family) {
    return FAMILY_GUIDE[family] || 'Plans: finish development, castle, then play the pawn break your structure asks for (centre break first). Put rooks on open files, improve your worst piece, and watch for tactics on undefended pieces.';
  }

  /* ---------- why was that move bad? (concept explanations) ---------- */
  function explainMove(Chess, fenBefore, mv, c) {
    if (!c || c.cpLoss < 70) return null;
    const reasons = [];
    const before = new Chess(fenBefore);
    const after = new Chess(fenBefore);
    const played = after.move(mv.uci || mv.san);
    if (!played) return null;
    const mover = played.color, opp = mover === 'w' ? 'b' : 'w';
    // hung the moved piece?
    const attackers = after.moves({ verbose: true }).filter(m => m.to === played.to && m.captured);
    const defenders = after.moves({ verbose: true }); // opponent moves only; approximate defence via attacked-by check below
    if (attackers.length && (VAL[played.piece] || 0) > 100 && !played.captured) {
      const cheapest = Math.min(...attackers.map(m => VAL[m.piece] || 0));
      if (cheapest <= (VAL[played.piece] || 0))
        reasons.push('it leaves the ' + pieceName(played.piece) + ' on ' + played.to + ' en prise — always ask "what attacks my piece after I move?"');
    }
    if (after.inCheck() === false && before.inCheck() === false) {
      // allowed a check / mate threat: opponent has a checking move now
      const checks = after.moves({ verbose: true }).filter(m => /[+#]/.test(m.san));
      const mates = checks.filter(m => /#/.test(m.san));
      if (mates.length) reasons.push('it allows checkmate (' + mates[0].san + ') — scan opponent checks first');
      else if (checks.length && c.cpLoss > 200) reasons.push('it allows a strong check (' + checks[0].san + ') that wins material or the attack');
    }
    if (c.bestSan && /#/.test(c.bestSan)) reasons.push('it misses checkmate: ' + c.bestSan + ' was mate');
    else if (c.bestSan && /x/.test(c.bestSan) && !/x/.test(played.san) && c.cpLoss > 150)
      reasons.push('it misses a winning capture: ' + c.bestSan);
    const ply = fenBefore.split(' ')[5] ? (+fenBefore.split(' ')[5] - 1) * 2 : 0;
    const phase = phaseOf(fenBefore, ply);
    if (phase === 'opening' && (played.piece === 'q') && ply < 12)
      reasons.push('bringing the queen out early invites tempo attacks — develop minor pieces and castle first');
    if (phase === 'opening' && played.piece === 'p' && !['d4', 'e4', 'd5', 'e5', 'c4', 'c5'].includes(played.to) && c.cpLoss > 120)
      reasons.push('a flank pawn move while pieces are undeveloped — centre and development first in the opening');
    if (phase === 'endgame' && played.piece !== 'k' && c.cpLoss > 120)
      reasons.push('in endgames the king is a fighting piece — centralize it before pushing pawns');
    if (!reasons.length)
      reasons.push('the engine prefers ' + (c.bestSan || 'another move') + ' — compare what it attacks/defends that ' + played.san + ' does not');
    return cap(reasons[0]) + '.';
  }
  function pieceName(p) { return { p: 'pawn', n: 'knight', b: 'bishop', r: 'rook', q: 'queen', k: 'king' }[p] || p; }

  /* ---------- puzzle themes ---------- */
  function puzzleThemes(puzzles) {
    const counts = {};
    for (const p of puzzles || []) {
      const t = themeKey(p.theme);
      counts[t] = (counts[t] || 0) + 1;
    }
    return Object.entries(counts).sort((a, b) => b[1] - a[1]).map(([theme, count]) => ({ theme, count }));
  }
  function themeKey(theme) {
    const t = (theme || '').toLowerCase();
    if (t.includes('fork')) return 'fork';
    if (t.includes('pin')) return 'pin';
    if (t.includes('skewer')) return 'skewer';
    if (t.includes('back-rank') || t.includes('back rank')) return 'back rank';
    if (t.includes('smothered')) return 'smothered mate';
    if (t.includes('discovered')) return 'discovered attack';
    if (t.includes('deflection')) return 'deflection';
    if (t.includes('decoy') || t.includes('attraction')) return 'decoy / attraction';
    if (t.includes('sacrifice')) return 'sacrifice';
    if (t.includes('hanging')) return 'hanging piece';
    if (t.includes('capturing the defender') || t.includes('clearance') || t.includes('interference')) return 'capturing the defender';
    if (t.includes('quiet')) return 'quiet move';
    if (t.includes('advanced pawn') || t.includes('promotion') || t.includes('underpromotion')) return 'advanced pawn';
    if (t.includes('endgame')) return 'endgame';
    if (t.includes('mate')) return 'mate patterns';
    if (t.includes('attack')) return 'attack';
    if (t.includes('opening')) return 'opening';
    if (t.includes('middlegame')) return 'middlegame';
    return t || 'tactics';
  }

  return { phaseOf, emptyWeak, recordWeak, worstPhase, weakestKey, weaknessSummary,
           coachTip, recommendedLevel, PLAN_ITEMS, planFor, todayKey, rollDaily,
           completePlanItem, planProgress, CURRICULUM, curriculumFor,
           ENDGAMES, FAMILY_GUIDE, familyGuide, explainMove, puzzleThemes, themeKey };
});
