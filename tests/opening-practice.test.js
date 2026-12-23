const test = require('node:test');
const assert = require('node:assert/strict');
const P = require('../js/opening-practice.js');
const C = require('../js/courses.js');

const london = C.findLesson('beg-london-main');
const lines = london.unit.lessons.map(l => ({
  name: london.unit.title + ' — ' + l.title, family: london.unit.family,
  color: l.color, moves: l.moves, checkpoints: l.checkpoints, goal: l.goal
}));

test('tree continuations include main + sideline replies', () => {
  const tree = P.buildTree(lines);
  const conts = P.continuations(tree, ['d4']);
  assert.ok(conts.length >= 2, 'bot has sideline choices after d4: ' + conts.map(c => c.san));
  assert.ok(P.isBookMove(tree, ['d4', 'd5', 'Nf3', 'Nf6'], 'Bf4'));
  assert.ok(!P.isBookMove(tree, ['d4', 'd5', 'Nf3', 'Nf6'], 'e4'));
});

test('deviation report: player deviation with book alternative + adherence', () => {
  // London main but White plays e4 instead of Bf4 on move 3
  const rep = P.deviationReport(lines, ['d4', 'd5', 'Nf3', 'Nf6', 'e4'], 'w');
  assert.equal(rep.firstDeviation.ply, 4);
  assert.equal(rep.firstDeviation.label, '3.');
  assert.equal(rep.firstDeviation.played, 'e4');
  assert.ok(rep.firstDeviation.book.includes('Bf4'));
  assert.equal(rep.firstDeviation.byPlayer, true);
  assert.equal(rep.playerBookMoves, 2);
  assert.equal(rep.adherencePct, 67);
});

test('deviation report: opponent deviation + clean line', () => {
  const opp = P.deviationReport(lines, ['d4', 'e6', 'Nf3'], 'w');
  assert.equal(opp.firstDeviation.byPlayer, false);
  assert.equal(opp.firstDeviation.ply, 1);
  const clean = P.deviationReport(lines, london.lesson.moves, 'w');
  assert.equal(clean.firstDeviation, null);
  assert.equal(clean.adherencePct, 100);
});

test('bot reply: main preferred, sideline + offbook by chance', () => {
  const tree = P.buildTree(lines);
  const main = P.chooseBotReply(tree, ['d4'], { mainSan: 'd5', rng: () => 0.99 });
  assert.deepEqual([main.san, main.kind], ['d5', 'main']);
  const side = P.chooseBotReply(tree, ['d4'], { mainSan: 'd5', rng: () => 0.2 });
  assert.equal(side.kind, 'sideline');
  assert.notEqual(side.san, 'd5');
  const off = P.chooseBotReply(tree, ['d4'], { mainSan: 'd5', rng: () => 0.01 });
  assert.equal(off.kind, 'offbook');
  assert.equal(off.san, null);
  const none = P.chooseBotReply(tree, ['d4', 'd5', 'Nf3', 'Nf6', 'Bf4', 'c5', 'e3', 'Nc6', 'c3', 'e6', 'Nbd2', 'Bd6', 'Bg3', 'O-O', 'Bd3', 'b6', 'O-O', 'Bb7', 'Qe2'], {});
  assert.equal(none.kind, 'none');
});

test('why book move + plan prompt use checkpoints', () => {
  const line = lines[0];
  assert.match(P.whyBookMove(line, 5), /Bf4 first/);
  assert.match(P.planPrompt(line, 4), /guess the book move/);
});

test('interleave mixes groups, stable within group', () => {
  const items = [
    { group: 'London', id: 1 }, { group: 'London', id: 2 }, { group: 'London', id: 3 },
    { group: 'Italian', id: 4 }, { group: 'Slav', id: 5 }
  ];
  const out = P.interleave(items).map(i => i.id);
  assert.equal(out.length, 5);
  assert.notEqual(out[0], out[1] === 2 ? 2 : -1);
  for (let i = 1; i < out.length; i++)
    assert.notEqual(items.find(x => x.id === out[i]).group,
                    items.find(x => x.id === out[i - 1]).group, 'no blocked repeats at ' + i);
  assert.deepEqual(P.interleave([{ group: 'a', id: 1 }]).map(i => i.id), [1]);
});

test('review ladder expands 4h to 6 months', () => {
  assert.equal(P.reviewIntervalDays(1), 4 / 24);
  assert.equal(P.reviewIntervalDays(2), 1);
  assert.equal(P.reviewIntervalDays(8), 180);
  assert.equal(P.reviewIntervalDays(99), 180);
  assert.match(P.formatInterval(4 / 24), /hour/);
  assert.match(P.formatInterval(30), /month/);
});

test('course ladder in courses.js matches practice ladder', () => {
  let progress = C.emptyProgress();
  const t0 = 1700000000000;
  let res = C.recordQuiz(progress, 'beg-london-main', 0, t0);
  assert.equal(res.state.intervalDays, P.reviewIntervalDays(1));
  res = C.recordQuiz(res.progress, 'beg-london-main', 0, t0);
  assert.equal(res.state.intervalDays, P.reviewIntervalDays(2));
});
