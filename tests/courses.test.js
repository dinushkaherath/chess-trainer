const test = require('node:test');
const assert = require('node:assert');
const C = require('../js/courses.js');
const { Chess } = require('../js/chess.js');
const OPENINGS = require('../js/openings-data.js');

test('four rating bands, each a complete repertoire', () => {
  assert.equal(C.COURSES.length, 4);
  assert.deepEqual(C.COURSES.map(c => c.id),
    ['beginner', 'improving', 'intermediate', 'advanced']);
  for (const course of C.COURSES) {
    assert.ok(course.units.length >= 3 && course.units.length <= 5,
      course.id + ' has 3-5 openings');
    assert.ok(course.units.some(u => u.color === 'w'), course.id + ' White repertoire');
    assert.ok(course.units.some(u => u.color === 'b' && /1\.e4/.test(u.against)),
      course.id + ' Black vs 1.e4');
    assert.ok(course.units.some(u => u.color === 'b' && /1\.d4/.test(u.against)),
      course.id + ' Black vs 1.d4');
    assert.ok(course.why.length > 80 && course.tagline.length > 20, course.id + ' rationale');
    for (const unit of course.units) {
      assert.equal(unit.lessons.length, 3, unit.id + ' main/sideline/trap lessons');
      assert.deepEqual(unit.lessons.map(l => l.kind), ['main', 'sideline', 'trap'], unit.id);
      assert.ok(unit.ideas.length >= 3 && unit.breaks.length >= 2 && unit.mistakes.length >= 3,
        unit.id + ' ideas/breaks/mistakes');
    }
  }
});

test('every course line legal, sourced from dataset, checkpoints in range', () => {
  const names = new Set(OPENINGS.map(o => o.name));
  let lessons = 0;
  for (const course of C.COURSES) {
    for (const { unit, lesson } of C.allLessons(course)) {
      lessons++;
      const g = new Chess();
      for (const san of lesson.moves)
        assert.ok(g.move(san), lesson.id + ' illegal ' + san);
      assert.ok(names.has(lesson.source), lesson.id + ' source in dataset: ' + lesson.source);
      assert.ok(names.has(unit.repertoireName), unit.id + ' repertoire name in dataset');
      assert.ok(lesson.intro.length > 60 && lesson.goal.length > 30,
        lesson.id + ' specific explanation');
      assert.ok(lesson.checkpoints.length >= 2, lesson.id + ' checkpoints');
      for (const [ply, text] of lesson.checkpoints) {
        assert.ok(ply >= 0 && ply <= lesson.moves.length, lesson.id + ' checkpoint ply');
        assert.ok(text.length > 25, lesson.id + ' checkpoint text');
      }
      // quiz colour must actually move in the line
      const ownMoves = lesson.moves.filter((_, i) => (i % 2 === 0) === (lesson.color === 'w'));
      assert.ok(ownMoves.length >= 3, lesson.id + ' quiz moves for ' + lesson.color);
    }
  }
  assert.ok(lessons >= 48, 'lesson count ' + lessons);
});

test('band selection by rating', () => {
  assert.equal(C.courseForRating(700).id, 'beginner');
  assert.equal(C.courseForRating(999).id, 'beginner');
  assert.equal(C.courseForRating(1000).id, 'improving');
  assert.equal(C.courseForRating(1399).id, 'improving');
  assert.equal(C.courseForRating(1400).id, 'intermediate');
  assert.equal(C.courseForRating(1799).id, 'intermediate');
  assert.equal(C.courseForRating(1800).id, 'advanced');
  assert.equal(C.courseForRating(2400).id, 'advanced');
});

test('quiz gate, mastery, review scheduling, next lesson', () => {
  const course = C.findCourse('beginner');
  const lessons = C.allLessons(course);
  let progress = C.emptyProgress();
  assert.equal(C.nextLesson(progress, course).lesson.id, lessons[0].lesson.id);
  assert.ok(C.lessonUnlocked(progress, course, lessons[0].lesson.id));
  assert.ok(!C.lessonUnlocked(progress, course, lessons[1].lesson.id),
    'second lesson locked before first pass');
  // fail: >2 mistakes keeps gate closed, retry due tomorrow
  const t0 = Date.UTC(2026, 11, 23);
  let res = C.recordQuiz(progress, lessons[0].lesson.id, 4, t0);
  progress = res.progress;
  assert.equal(res.passed, false);
  assert.ok(!C.isMastered(progress, lessons[0].lesson.id));
  assert.ok(!C.lessonUnlocked(progress, course, lessons[1].lesson.id));
  assert.equal(C.nextLesson(progress, course, t0).lesson.id, lessons[0].lesson.id);
  // pass: masters, unlocks next, review ladder 4h then 1 day (MoveTrainer-style)
  res = C.recordQuiz(progress, lessons[0].lesson.id, 1, t0);
  progress = res.progress;
  assert.equal(res.passed, true);
  assert.ok(C.isMastered(progress, lessons[0].lesson.id));
  assert.ok(C.lessonUnlocked(progress, course, lessons[1].lesson.id));
  assert.equal(res.state.dueAt, t0 + 4*3600e3);
  assert.equal(C.nextLesson(progress, course, t0).lesson.id, lessons[1].lesson.id);
  const dueNext = C.nextLesson(progress, course, t0 + 864e5);
  assert.equal(dueNext.lesson.id, lessons[0].lesson.id, 'review due comes first');
  assert.equal(dueNext.review, true);
  res = C.recordQuiz(progress, lessons[0].lesson.id, 0, t0 + 864e5);
  assert.equal(res.state.intervalDays, 1, 'second pass schedules 1 day');
  const pr = C.courseProgress(progress, course);
  assert.equal(pr.mastered, 1);
  assert.equal(pr.total, lessons.length);
});

test('recommendation: rating band, weakness pull, adopted course', () => {
  assert.equal(C.recommendCourse(900, null, null).course.id, 'beginner');
  assert.equal(C.recommendCourse(1600, null, null).course.id, 'intermediate');
  const weak = { openingFamily: { 'Caro-Kann Defense': { right: 1, wrong: 5 } } };
  const rec = C.recommendCourse(1600, weak, null);
  assert.equal(rec.course.id, 'improving', 'weak Caro pulls to course that trains it');
  assert.match(rec.reason, /Caro-Kann/);
  const progress = C.emptyProgress();
  progress.adoptedCourseId = 'beginner';
  assert.equal(C.recommendCourse(1200, null, progress).course.id, 'beginner',
    'finish adopted course before moving up');
});

test('adopt repertoire names exist in dataset, one per unit', () => {
  const names = new Set(OPENINGS.map(o => o.name));
  for (const course of C.COURSES) {
    const rep = C.repertoireNames(course);
    assert.equal(rep.length, course.units.length, course.id);
    for (const name of rep) assert.ok(names.has(name), course.id + ' ' + name);
  }
});
