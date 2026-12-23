/* Opening practice logic: repertoire tree, bot replies, deviation
 * detection, adherence scoring, interleaved review queue.
 * Pure data + logic, MIT. Browser global `OpeningPractice` + Node
 * export. No network. See docs/OPENING-LEARNING-RESEARCH.md for the
 * methods this implements (active recall, spaced repetition,
 * interleaving, play-vs-bot deviation feedback, first-deviation
 * review of real games).
 *
 * A "line" is { name, family, color ('w'|'b' = side being trained),
 * moves: [SAN...], ideas, goal, checkpoints, lessonId, kind }.
 * Matching is by move sequence (SAN, check/mate suffix ignored), so
 * transpositions by a different move order count as deviations. */
(function (root, factory) {
  const api = factory();
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  root.OpeningPractice = api;
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  const norm = san => String(san || '').replace(/[+#]$/, '');
  const keyOf = moves => moves.map(norm).join(' ');
  const plyColor = ply => (ply % 2 === 0 ? 'w' : 'b');
  const moveLabel = ply => Math.floor(ply / 2) + 1 + (ply % 2 ? '…' : '.');

  /* Build a prefix tree over lines. Node: { children: Map san->node,
   * lines: [line indexes ending/passing here] } keyed by sequence. */
  function buildTree(lines) {
    const root = { children: new Map(), lineIdx: [] };
    (lines || []).forEach((line, idx) => {
      let node = root;
      node.lineIdx.push(idx);
      for (const san of line.moves || []) {
        const k = norm(san);
        if (!node.children.has(k)) node.children.set(k, { children: new Map(), lineIdx: [] });
        node = node.children.get(k);
        node.lineIdx.push(idx);
      }
    });
    return root;
  }
  function nodeAt(tree, prefixMoves) {
    let node = tree;
    for (const san of prefixMoves || []) {
      node = node && node.children.get(norm(san));
      if (!node) return null;
    }
    return node;
  }
  /* Book continuations from a position reached by prefixMoves:
   * [{ san, lineIdx:[...] }] — every repertoire move from here. */
  function continuations(tree, prefixMoves) {
    const node = nodeAt(tree, prefixMoves);
    if (!node) return [];
    return [...node.children.entries()].map(([san, child]) => ({ san, lineIdx: child.lineIdx.slice() }));
  }
  function isBookMove(tree, prefixMoves, san) {
    return continuations(tree, prefixMoves).some(c => c.san === norm(san));
  }

  /* First deviation of a played game from the repertoire lines.
   * playerColor: side whose adherence we judge. Returns:
   * { inBookPlies, firstDeviation: null | {ply, label, played, book:[san],
   *   byPlayer, lineNames:[...]}, adherencePct, playerBookMoves,
   *   playerMovesInBookWindow }
   * The "book window" ends at the first deviation by either side:
   * after that, positions are no longer repertoire positions. */
  function deviationReport(lines, playedMoves, playerColor) {
    const tree = buildTree(lines);
    const played = (playedMoves || []).map(norm);
    let firstDeviation = null;
    let playerBookMoves = 0, playerMovesInBookWindow = 0;
    for (let ply = 0; ply < played.length; ply++) {
      const prefix = played.slice(0, ply);
      const conts = continuations(tree, prefix);
      if (!conts.length) break; // book exhausted — not a deviation
      const mine = plyColor(ply) === playerColor;
      if (mine) playerMovesInBookWindow++;
      if (conts.some(c => c.san === played[ply])) {
        if (mine) playerBookMoves++;
        continue;
      }
      const lineIdx = [...new Set(conts.flatMap(c => c.lineIdx))];
      firstDeviation = {
        ply, label: moveLabel(ply), played: played[ply],
        book: conts.map(c => c.san), byPlayer: mine,
        lineNames: lineIdx.map(i => lines[i] && lines[i].name).filter(Boolean)
      };
      break;
    }
    const inBookPlies = firstDeviation ? firstDeviation.ply : Math.min(played.length, maxLineLength(lines));
    return {
      inBookPlies, firstDeviation, playerBookMoves, playerMovesInBookWindow,
      adherencePct: playerMovesInBookWindow
        ? Math.round(playerBookMoves / playerMovesInBookWindow * 100) : 100
    };
  }
  function maxLineLength(lines) {
    return (lines || []).reduce((m, l) => Math.max(m, (l.moves || []).length), 0);
  }

  /* Choose the bot's reply in stay-in-book practice.
   * opts: { mainSan, sidelineChance (0..1), offBookChance (0..1), rng }
   * Returns { san|null, kind: 'main'|'sideline'|'offbook'|'none' }.
   * san null + kind 'offbook' means: caller plays an engine move.
   * Bot prefers the lesson's main continuation, sometimes takes a
   * sideline/trap from the same repertoire tree, occasionally leaves
   * book entirely like a real opponent. */
  function chooseBotReply(tree, prefixMoves, opts) {
    opts = opts || {};
    const rng = opts.rng || Math.random;
    const conts = continuations(tree, prefixMoves);
    if (!conts.length) return { san: null, kind: 'none' };
    const offBookChance = opts.offBookChance == null ? 0.12 : opts.offBookChance;
    if (rng() < offBookChance) return { san: null, kind: 'offbook' };
    const main = opts.mainSan && conts.find(c => c.san === norm(opts.mainSan));
    const sidelines = conts.filter(c => !main || c.san !== main.san);
    const sidelineChance = opts.sidelineChance == null ? 0.35 : opts.sidelineChance;
    if (sidelines.length && (!main || rng() < sidelineChance)) {
      const pick = sidelines[Math.floor(rng() * sidelines.length)];
      return { san: pick.san, kind: 'sideline', lineIdx: pick.lineIdx };
    }
    if (main) return { san: main.san, kind: 'main', lineIdx: main.lineIdx };
    const pick = conts[Math.floor(rng() * conts.length)];
    return { san: pick.san, kind: 'sideline', lineIdx: pick.lineIdx };
  }

  /* Why the book move: checkpoint text at/before this ply, else the
   * lesson goal/ideas. Used for deviation feedback. */
  function whyBookMove(line, ply) {
    if (!line) return '';
    let txt = '';
    for (const [p, t] of line.checkpoints || []) if (ply + 1 >= p) txt = t; // checkpoints keyed by ply count after the move
    return txt || line.goal || line.ideas || '';
  }

  /* Plan prompt for guess-before-reveal learn mode. */
  function planPrompt(line, ply) {
    const why = whyBookMove(line, ply);
    return 'Your move (' + moveLabel(ply) + ') — guess the book move before revealing.' +
      (why ? ' Plan hint: ' + why : '');
  }

  /* Interleave a due-review list so consecutive items come from
   * different groups (family/kind) where possible — interleaved
   * practice beats blocked practice for transfer. items: [{group,...}]
   * already sorted by due date; stable within group. */
  function interleave(items) {
    const queues = new Map();
    for (const it of items || []) {
      const g = it.group || it.kind || 'misc';
      if (!queues.has(g)) queues.set(g, []);
      queues.get(g).push(it);
    }
    const out = [];
    let lastGroup = null;
    while (out.length < (items || []).length) {
      // pick the largest remaining queue that is not the last group
      let best = null;
      for (const [g, q] of queues) {
        if (!q.length || g === lastGroup) continue;
        if (!best || q.length > queues.get(best).length) best = g;
      }
      if (best == null) best = lastGroup; // only one group left
      out.push(queues.get(best).shift());
      lastGroup = best;
    }
    return out;
  }

  /* Expanding review ladder (days), MoveTrainer-style:
   * 4h, 1d, 3d, 7d, 14d, 30d, 90d, 180d by consecutive passes. */
  const REVIEW_LADDER_DAYS = [4 / 24, 1, 3, 7, 14, 30, 90, 180];
  function reviewIntervalDays(passes) {
    const i = Math.max(0, Math.min((passes || 1) - 1, REVIEW_LADDER_DAYS.length - 1));
    return REVIEW_LADDER_DAYS[i];
  }
  function formatInterval(days) {
    if (days < 1) return Math.round(days * 24) + ' hour(s)';
    if (days < 14) return days + ' day(s)';
    if (days < 30) return Math.round(days / 7) + ' week(s)';
    return Math.round(days / 30) + ' month(s)';
  }

  return { norm, keyOf, plyColor, moveLabel, buildTree, nodeAt, continuations,
           isBookMove, deviationReport, maxLineLength, chooseBotReply,
           whyBookMove, planPrompt, interleave, REVIEW_LADDER_DAYS,
           reviewIntervalDays, formatInterval };
});
