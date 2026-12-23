const test=require('node:test'); const assert=require('node:assert');
const {Chess}=require('../js/chess.js');
const Classify=require('../js/classify.js');
const OPENINGS=require('../js/openings-data.js');
const PUZZLES=require('../js/puzzles-data.js');
test('all opening lines are legal SAN sequences',()=>{
  assert.ok(OPENINGS.length>=300);
  for(const op of OPENINGS){ const g=new Chess();
    for(const san of op.moves) assert.ok(g.move(san), op.name+' illegal '+san);
  }
});
test('all puzzle solutions are legal',()=>{
  assert.ok(PUZZLES.length>=20);
  for(const pz of PUZZLES){ const g=new Chess(pz.fen);
    for(const uci of pz.solution) assert.ok(g.move(uci), pz.id+' illegal '+uci);
  }
});
test('classification labels',()=>{
  assert.equal(Classify.classify({cpBefore:50,cpAfter:45,isBest:true,sacrificeCp:500}).key,'brilliant');
  assert.equal(Classify.classify({cpBefore:0,cpAfter:-5,isBest:true,onlyMoveGapCp:400}).key,'great');
  assert.equal(Classify.classify({cpBefore:0,cpAfter:0,isBest:true}).key,'best');
  assert.equal(Classify.classify({cpBefore:0,cpAfter:-20,isBook:true}).key,'book');
  assert.equal(Classify.classify({cpBefore:100,cpAfter:-400}).key,'blunder');
  assert.equal(Classify.classify({cpBefore:100,cpAfter:0}).key,'inaccuracy');
  assert.ok(Classify.accuracyFromWinLosses([0,0,0])>99);
  assert.ok(Classify.accuracyFromWinLosses([20,20])<70);
});
test('full game vs engine level 1 terminates legally',()=>{
  const E=require('../js/engine.js'); const g=new Chess(); let plies=0;
  while(!g.isGameOver()&&plies<300){ const r=E.search(g.fen(),{skill:plies%2?1:3,seed:plies});
    assert.ok(r.bestmove); assert.ok(g.move(r.bestmove)); plies++; }
  assert.ok(plies>10);
});
