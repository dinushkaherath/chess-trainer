/* Move classification (chess.com-inspired labels, original thresholds).
   Browser global `Classify` + Node export. MIT. */
(function (root, factory) {
  const api = factory();
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  root.Classify = api;
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';
  const LABELS = {
    brilliant: { label: 'Brilliant', icon: '!!', color: '#26c2a3' },
    great: { label: 'Great', icon: '!', color: '#749bbf' },
    best: { label: 'Best', icon: '★', color: '#81b64c' },
    excellent: { label: 'Excellent', icon: '✓', color: '#81b64c' },
    good: { label: 'Good', icon: '✓', color: '#95b776' },
    book: { label: 'Book', icon: '📖', color: '#a88865' },
    inaccuracy: { label: 'Inaccuracy', icon: '?!', color: '#f7c631' },
    mistake: { label: 'Mistake', icon: '?', color: '#e6912c' },
    blunder: { label: 'Blunder', icon: '??', color: '#ca3431' },
    miss: { label: 'Miss', icon: '✗', color: '#e6912c' }
  };
  // Win probability from centipawns (mover perspective), lichess-style logistic.
  function winPct(cp) {
    if (cp == null || isNaN(cp)) return 50;
    const c = Math.max(-1500, Math.min(1500, cp));
    return 50 + 50 * (2 / (1 + Math.exp(-0.00368208 * c)) - 1);
  }
  function scoreToCp(score) { // {cp} or {mateIn} mover perspective -> cp-ish
    if (!score) return 0;
    if (score.mateIn != null && score.mateIn !== 0)
      return score.mateIn > 0 ? 1500 - Math.abs(score.mateIn) * 10 : -1500 + Math.abs(score.mateIn) * 10;
    return score.cp || 0;
  }
  /**
   * classify({cpBefore, cpAfter, bestCp, secondCp, isBest, isBook,
   *           sacrificeCp, onlyMoveGapCp, wasWinningCp})
   * All cp values from the mover's perspective. cpBefore = eval of position
   * before the move (best achievable), cpAfter = eval after the played move.
   * sacrificeCp = material given up by the move (positive = sac).
   */
  function classify(o) {
    const before = o.cpBefore != null ? o.cpBefore : o.bestCp;
    const after = o.cpAfter;
    const loss = Math.max(0, before - after);
    const winLoss = Math.max(0, winPct(before) - winPct(after));
    let key;
    if (o.isBook && loss <= 60) key = 'book';
    else if (loss <= 10 && (o.sacrificeCp || 0) >= 180 && after >= -80 && !o.isBook)
      key = 'brilliant'; // near-best + real sacrifice + position holds
    else if (loss <= 15 && (o.onlyMoveGapCp || 0) >= 180 && before > -300)
      key = 'great'; // essentially the only move that holds
    else if (o.isBest || loss <= 10) key = 'best';
    else if (loss <= 30 || winLoss <= 2) key = 'excellent';
    else if (loss <= 70 || winLoss <= 5) key = 'good';
    else if (loss <= 130 || winLoss <= 10) key = 'inaccuracy';
    else if (before >= 350 && after < 150) key = 'miss'; // threw away a winning position
    else if (loss <= 280 || winLoss <= 20) key = 'mistake';
    else key = 'blunder';
    return Object.assign({ key, cpLoss: Math.round(loss), winLoss: +winLoss.toFixed(1) }, LABELS[key]);
  }
  // Accuracy % from average win% loss (chess.com/lichess-like curve).
  function accuracyFromWinLosses(losses) {
    if (!losses.length) return 100;
    const avg = losses.reduce((a, b) => a + b, 0) / losses.length;
    const acc = 103.1668 * Math.exp(-0.04354 * avg) - 3.1669;
    return Math.max(0, Math.min(100, +acc.toFixed(1)));
  }
  return { LABELS, winPct, scoreToCp, classify, accuracyFromWinLosses };
});
