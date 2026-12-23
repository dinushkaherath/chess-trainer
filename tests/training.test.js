const test = require('node:test');
const assert = require('node:assert');
const T = require('../js/training.js');
const { Chess } = require('../js/chess.js');
const PUZZLES = require('../js/puzzles-data.js');

test('phase detection', () => {
  assert.equal(T.phaseOf(new Chess().fen(), 0), 'opening');
  assert.equal(T.phaseOf('8/8/4k3/8/8/3K4/8/3Q4 w - - 0 1', 60), 'endgame');
  assert.equal(T.phaseOf('r1bqkb1r/pppp1ppp/2n2n2/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR w KQkq - 0 1', 6), 'opening');
});

test('weakness tracking + summary + coach', () => {
  let weak = T.emptyWeak();
  for (let i = 0; i < 10; i++) weak = T.recordWeak(weak, { phase: 'endgame', bad: i < 6 });
  for (let i = 0; i < 10; i++) weak = T.recordWeak(weak, { phase: 'opening', bad: i < 1 });
  for (let i = 0; i < 5; i++) weak = T.recordWeak(weak, { theme: 'fork', bad: i < 4 });
  const s = T.weaknessSummary(weak, { cls: { blunder: 5, good: 40 } });
  assert.ok(s.some(x => x.area === 'endgame'));
  assert.ok(s.some(x => x.theme === 'fork'));
  assert.ok(s.some(x => x.area === 'blunders'));
  const tip = T.coachTip({ weak, stats: { cls: {}, puzzlesSolved: 50 }, mistakesDue: 0, repertoireCount: 3 });
  assert.ok(/endgame|fork|blunder/i.test(tip.title + tip.text));
});

test('daily plan, streak, rollover', () => {
  const d1 = new Date(2026, 11, 22, 12);
  let daily = T.rollDaily(null, d1);
  assert.equal(T.planFor(10).length, 3);
  assert.equal(T.planFor(30).length, 5);
  daily = T.completePlanItem(daily, 'puzzles', d1);
  daily = T.completePlanItem(daily, 'puzzles', d1); // idempotent
  assert.equal(daily.minutes, 6);
  assert.equal(daily.streak, 1);
  const d2 = new Date(2026, 11, 23, 12);
  daily = T.completePlanItem(daily, 'opening', d2);
  assert.equal(daily.streak, 2);
  assert.ok(daily.history[T.todayKey(d1)]);
  const gap = T.completePlanItem(daily, 'game', new Date(2026, 11, 26, 12));
  assert.equal(gap.streak, 1);
  const p = T.planProgress(gap);
  assert.equal(p.done, 1);
});

test('recommended level plays slightly above', () => {
  const levels = [{ skill: 1, elo: 400 }, { skill: 2, elo: 700 }, { skill: 3, elo: 1000 }, { skill: 4, elo: 1300 }];
  assert.equal(T.recommendedLevel(900, levels), 3);
  assert.equal(T.recommendedLevel(2000, levels), 4);
});

test('endgame positions legal, side to move has moves, goals sane', () => {
  assert.ok(T.ENDGAMES.length >= 8);
  for (const eg of T.ENDGAMES) {
    const g = new Chess(eg.fen);
    assert.ok(g.moves().length > 0, eg.id + ' has legal moves');
    assert.ok(['mate', 'win', 'draw'].includes(eg.goal), eg.id);
    assert.ok(eg.lesson.length > 40, eg.id + ' lesson');
    if (eg.player) assert.equal(g.turn(), eg.player, eg.id + ' player to move');
  }
});

test('explainMove names the concept', () => {
  // hang the queen: Qh5?? after e4 e5, queen to h5 attacked by Nf6? construct clearer: queen en prise
  const g = new Chess();
  g.move('e4'); g.move('e5');
  const fen = g.fen();
  const mv = g.moves({ verbose: true }).find(m => m.san === 'Qh5');
  const why = T.explainMove(Chess, fen, mv, { cpLoss: 300, bestSan: 'Nf3' });
  assert.ok(why && why.length > 20, why);
  assert.equal(T.explainMove(Chess, fen, mv, { cpLoss: 10, bestSan: 'Qh5' }), null);
});

test('puzzle themes grouped', () => {
  const themes = T.puzzleThemes(PUZZLES);
  assert.ok(themes.length >= 5);
  assert.equal(themes.reduce((a, t) => a + t.count, 0), PUZZLES.length);
  assert.equal(T.themeKey('back-rank mate in 2'), 'back rank');
});

test('curriculum bands + family guide fallback', () => {
  assert.match(T.curriculumFor(700).band, /800/);
  assert.match(T.curriculumFor(1500).band, /1400/);
  assert.ok(T.familyGuide('Sicilian Defense').includes('d5'));
  assert.ok(T.familyGuide('Unknown Family').length > 30);
});
