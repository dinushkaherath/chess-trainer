'use strict';
const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { Chess, START_FEN } = require('../js/chess.js');
const Engine = require('../js/engine.js');

test('finds mate in 1 (white), with mateIn and PV', () => {
  const r = Engine.search('6k1/5ppp/8/8/8/8/8/R6K w - - 0 1', { depth: 2 });
  assert.equal(r.bestmove, 'a1a8');
  assert.equal(r.lines[0].san, 'Ra8#');
  assert.equal(r.lines[0].mateIn, 1);
  assert.ok(r.lines[0].scoreCp > 99000);
  assert.deepEqual(r.lines[0].pv, ['a1a8']);
  assert.deepEqual(r.lines[0].pvSan, ['Ra8#']);
});

test('finds mate in 1 (black): scoreCp/mateIn are white-perspective', () => {
  // Fool's mate pattern: ...Qh4 is mate.
  const r = Engine.search(
    'rnbqkbnr/pppp1ppp/8/4p3/6P1/5P2/PPPPP2P/RNBQKBNR b KQkq - 0 2',
    { depth: 2 });
  assert.equal(r.bestmove, 'd8h4');
  assert.equal(r.lines[0].san, 'Qh4#');
  assert.equal(r.lines[0].mateIn, -1);
  assert.ok(r.lines[0].scoreCp < -99000);
});

test('wins a hanging queen', () => {
  const r = Engine.search('4k3/8/8/3q4/8/8/3Q4/4K3 w - - 0 1',
                          { depth: 3, multiPv: 3 });
  assert.equal(r.bestmove, 'd2d5');
  assert.equal(r.lines[0].san, 'Qxd5');
  assert.ok(r.lines[0].scoreCp > 800);
  // The alternatives leave queens on, near equality:
  assert.ok(Math.abs(r.lines[1].scoreCp) < 200);
});

test('does not hang its own queen to a recapture it can see', () => {
  // Qxd5?? would run into ...Nxd5 (knight on e7 defends d5); keeping the
  // queen is far better. Depth 3 sees the recapture.
  const r = Engine.search('4k3/4n3/8/3p4/8/8/3Q4/4K3 w - - 0 1',
                          { depth: 3, multiPv: 3 });
  assert.notEqual(r.bestmove, 'd2d5');
});

test('MultiPV lines are sorted best-first for the side to move', () => {
  const white = Engine.search(START_FEN, { depth: 3, multiPv: 4 });
  assert.equal(white.lines.length, 4);
  for (let i = 1; i < white.lines.length; i++) {
    assert.ok(white.lines[i - 1].scoreCp >= white.lines[i].scoreCp,
      'white to move: scores descending');
  }
  const black = Engine.search(
    'rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq - 0 1',
    { depth: 3, multiPv: 4 });
  assert.equal(black.lines.length, 4);
  for (let i = 1; i < black.lines.length; i++) {
    assert.ok(black.lines[i - 1].scoreCp <= black.lines[i].scoreCp,
      'black to move: white-perspective scores ascending (best first)');
  }
  for (const line of white.lines.concat(black.lines)) {
    assert.equal(line.move, line.uci);
    assert.equal(line.pv[0], line.uci);
    assert.equal(line.pvSan.length, line.pv.length);
    assert.ok(line.san.length > 0);
    assert.equal(line.mateIn, null);
  }
  // All MultiPV moves are distinct and legal.
  const legal = new Chess().moves({ verbose: true }).map((m) => m.uci);
  for (const line of white.lines) assert.ok(legal.includes(line.uci));
  assert.equal(new Set(white.lines.map((l) => l.uci)).size, 4);
});

test('depth 3 from the start position is fast', () => {
  const started = Date.now();
  const r = Engine.search(START_FEN, { depth: 3, multiPv: 3 });
  const elapsed = Date.now() - started;
  assert.equal(r.depth, 3);
  assert.ok(r.nodes > 0);
  assert.ok(elapsed < 2000, `depth 3 took ${elapsed}ms`);
});

test('movetime budget is respected (last completed depth returned)', () => {
  const started = Date.now();
  const r = Engine.search(START_FEN, { movetimeMs: 250, multiPv: 2 });
  const elapsed = Date.now() - started;
  assert.ok(elapsed < 1500, `movetime search took ${elapsed}ms`);
  assert.ok(r.depth >= 1);
  assert.ok(r.bestmove);
  assert.equal(r.lines.length, 2);
});

test('skill blunder selection is deterministic with a seed', () => {
  const opts = { depth: 2, skill: 1, blunderRate: 1, seed: 42 };
  const a = Engine.search(START_FEN, opts);
  const b = Engine.search(START_FEN, opts);
  assert.equal(a.bestmove, b.bestmove);
  assert.equal(a.chosenIndex, b.chosenIndex);
  // blunderRate 1 always picks a non-best candidate:
  assert.ok(a.chosenIndex > 0);
  assert.notEqual(a.bestmove, a.lines[0].uci);
  assert.equal(a.bestmove, a.lines[a.chosenIndex].uci);
  // Different seeds may pick differently, but always a legal candidate:
  const legal = new Chess().moves({ verbose: true }).map((m) => m.uci);
  for (const seed of [1, 2, 3, 4, 5]) {
    const r = Engine.search(START_FEN, { ...opts, seed });
    assert.ok(legal.includes(r.bestmove));
  }
});

test('blunderRate 0 always plays the best move', () => {
  const r = Engine.search(START_FEN, { depth: 2, skill: 1, blunderRate: 0, seed: 7 });
  assert.equal(r.chosenIndex, 0);
  assert.equal(r.bestmove, r.lines[0].uci);
});

test('skill level caps depth and returns candidate lines', () => {
  const r = Engine.search(START_FEN, { skill: 1, seed: 3 });
  assert.equal(r.depth, 1);
  assert.equal(r.skill.elo, Engine.LEVELS[0].elo);
  assert.ok(r.lines.length > 1); // candidates for blunder selection
  assert.ok(r.lines.some((l) => l.uci === r.bestmove));
});

test('LEVELS are ordered by strength', () => {
  assert.equal(Engine.LEVELS.length, 10);
  for (let i = 1; i < Engine.LEVELS.length; i++) {
    assert.ok(Engine.LEVELS[i].elo > Engine.LEVELS[i - 1].elo);
    assert.ok(Engine.LEVELS[i].depth >= Engine.LEVELS[i - 1].depth);
    assert.ok(Engine.LEVELS[i].blunderRate <= Engine.LEVELS[i - 1].blunderRate);
  }
  assert.equal(Engine.LEVELS[9].blunderRate, 0);
});

test('evaluate: start ~equal, material counts, mate/stalemate', () => {
  assert.ok(Math.abs(Engine.evaluate(START_FEN)) < 50);
  assert.ok(Engine.evaluate('4k3/8/8/8/8/8/8/3QK3 w - - 0 1') > 800);
  assert.ok(Engine.evaluate('3qk3/8/8/8/8/8/8/4K3 w - - 0 1') < -800);
  assert.equal(Engine.evaluate('7k/5Q2/6K1/8/8/8/8/8 b - - 0 1'), 0); // stalemate
});

test('search on a finished game returns no move', () => {
  const mate = Engine.search(
    'rnb1kbnr/pppp1ppp/8/4p3/6Pq/5P2/PPPPP2P/RNBQKBNR w KQkq - 1 3',
    { depth: 2 });
  assert.equal(mate.bestmove, null);
  assert.deepEqual(mate.lines, []);
  assert.equal(mate.checkmate, true);
});

test('search does not mutate a Chess instance passed in', () => {
  const c = new Chess();
  c.move('e4'); c.move('e5');
  const before = c.fen();
  const r = Engine.search(c, { depth: 2, multiPv: 2 });
  assert.equal(c.fen(), before);
  assert.deepEqual(c.history(), ['e4', 'e5']);
  assert.ok(r.bestmove);
});

test('invalid FEN throws', () => {
  assert.throws(() => Engine.search('nope', { depth: 1 }));
});

test('worker protocol: ping and search via simulated importScripts', () => {
  const jsDir = path.join(__dirname, '..', 'js');
  const messages = [];
  const sandbox = {};
  sandbox.self = sandbox;
  sandbox.postMessage = (msg) => messages.push(msg);
  sandbox.importScripts = (...files) => {
    for (const file of files) {
      const code = fs.readFileSync(path.join(jsDir, file), 'utf8');
      vm.runInContext(code, sandbox);
    }
  };
  vm.createContext(sandbox);
  const workerCode = fs.readFileSync(path.join(jsDir, 'engine-worker.js'), 'utf8');
  vm.runInContext(workerCode, sandbox);
  assert.equal(typeof sandbox.onmessage, 'function');

  sandbox.onmessage({ data: { id: 1, type: 'ping' } });
  const pong = messages.pop();
  assert.equal(pong.id, 1);
  assert.equal(pong.type, 'pong');

  sandbox.onmessage({
    data: {
      id: 2, type: 'search',
      fen: '6k1/5ppp/8/8/8/8/8/R6K w - - 0 1',
      options: { depth: 2, multiPv: 2 }
    }
  });
  const result = messages.pop();
  assert.equal(result.id, 2);
  assert.equal(result.type, 'result');
  assert.equal(result.bestmove, 'a1a8');
  assert.equal(result.lines[0].mateIn, 1);

  sandbox.onmessage({ data: { id: 3, type: 'search', fen: 'bad', options: {} } });
  const error = messages.pop();
  assert.equal(error.type, 'error');
  assert.ok(error.message.length > 0);
});
