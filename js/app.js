/* Chess Trainer app. MIT. No network at runtime. */
(function () {
'use strict';
const $ = id => document.getElementById(id);
const { Chess } = ChessCore;
const GLYPH = { k:'♚', q:'♛', r:'♜', b:'♝', n:'♞', p:'♟' };
const GLYPH_W = { k:'♔', q:'♕', r:'♖', b:'♗', n:'♘', p:'♙' };
const VAL = { p:100, n:320, b:330, r:500, q:900, k:0 };
const store = {
  get(k, d) { try { const v = localStorage.getItem('ct:' + k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem('ct:' + k, JSON.stringify(v)); } catch (e) {} }
};
let stats = Object.assign({ games:0, wins:0, draws:0, losses:0, cls:{}, quizRight:0, quizWrong:0, puzzlesSolved:0, puzzleRating:1000, estRating:900, reviews:0 }, store.get('stats', {}));
let weak = store.get('weak', null) || ChessTraining.emptyWeak();
let daily = ChessTraining.rollDaily(store.get('daily', null));
let mistakes = store.get('mistakes', []);      // {fen,san,bestSan,key,cpLoss,date,opening}
let repertoire = store.get('repertoire', []);  // opening indexes/names
let srs = store.get('srs', {});                // key -> {due,interval,ease,label,kind,ref}
let courseProgress = Object.assign(ChessCourses.emptyProgress(), store.get('courses', {}));
function saveAll(){ store.set('stats',stats); store.set('mistakes',mistakes.slice(0,200)); store.set('repertoire',repertoire); store.set('srs',srs); store.set('weak',weak); store.set('daily',daily); store.set('courses',courseProgress); }
function srsAdd(key,label,kind,ref,good){
  const now=Date.now(), cur=srs[key]||{interval:0,ease:2.5};
  cur.interval = good ? Math.max(1, Math.round((cur.interval||0.5)*cur.ease)) : 0;
  cur.due = now + (good ? cur.interval*864e5 : 10*60e3);
  cur.label=label; cur.kind=kind; cur.ref=ref; srs[key]=cur; saveAll();
}

/* ---------- appearance: board themes + piece styles ---------- */
const BOARD_THEMES=['classic','green','blue','slate','marble','wood','contrast'];
const PIECE_STYLES=['outline','filled','svg','letters'];
const PIECE_NAME={k:'king',q:'queen',r:'rook',b:'bishop',n:'knight',p:'pawn'};
let appearance=(()=>{ const a=store.get('appearance',{})||{};
  return { theme:BOARD_THEMES.includes(a.theme)?a.theme:'classic',
           pieces:PIECE_STYLES.includes(a.pieces)?a.pieces:'outline' }; })();
/* Original geometric SVG pieces (drawn for this app, MIT — no cburnett/lichess
   artwork). Classes: pf = filled body, pd = detail stroke, pdf = detail fill;
   colours come from CSS vars so themes can adapt the outline. */
const SVG_PIECES={
  k:'<path class="pf" d="M46 6h8v8h8v8h-8v8h-8v-8h-8v-8h8Z"/>'+
    '<path class="pf" d="M26 86 30 48c3-10 11-15 20-15s17 5 20 15l4 38Z"/>'+
    '<circle class="pdf" cx="50" cy="56" r="4.5"/><path class="pd" d="M29 72h42"/>',
  q:'<circle class="pf" cx="25" cy="32" r="5"/><circle class="pf" cx="50" cy="14" r="5.5"/><circle class="pf" cx="75" cy="32" r="5"/>'+
    '<path class="pf" d="M21 68 25 38l12 13L50 20l13 31 12-13 4 30Z"/>'+
    '<circle class="pdf" cx="50" cy="57" r="4.5"/><path class="pf" d="M27 74h46l4 12H23Z"/>',
  r:'<path class="pf" d="M28 18h11v9h7v-9h8v9h7v-9h11v24l-6 5v27l6 4v8H28v-8l6-4V47l-6-5Z"/>'+
    '<path class="pd" d="M35 58h30M35 68h30"/>',
  b:'<circle class="pf" cx="50" cy="11" r="5.5"/>'+
    '<path class="pf" d="M50 16c11 13 17 23 17 35 0 12-8 20-17 20s-17-8-17-20c0-12 6-22 17-35Z"/>'+
    '<path class="pd" d="M41 59 59 39"/><path class="pf" d="M32 76h36l4 10H28Z"/>',
  n:'<path class="pf" d="M32 86V65L23 54l5-15 11-15 4-11 9 9 13 5 6 18-7 17 7 10v14Z"/>'+
    '<circle class="pdf" cx="42" cy="36" r="3.2"/><path class="pd" d="M27 48l11 3M59 31l3 23M32 76h39"/>',
  p:'<circle class="pf" cx="50" cy="32" r="13"/>'+
    '<path class="pf" d="M37 78c0-15 5-24 13-28 8 4 13 13 13 28Z"/>'+
    '<path class="pd" d="M38 68h24"/><path class="pf" d="M29 80h42v7H29Z"/>'
};
function pieceEl(type,color){
  const p=document.createElement('span');
  p.className='piece '+color+(appearance.pieces==='svg'?' svg':appearance.pieces==='letters'?' letters':'');
  p.dataset.piece=color+type;
  p.setAttribute('aria-label',(color==='w'?'white ':'black ')+PIECE_NAME[type]);
  if(appearance.pieces==='svg')
    p.innerHTML='<svg viewBox="0 0 100 100" aria-hidden="true" focusable="false">'+SVG_PIECES[type]+'</svg>';
  else if(appearance.pieces==='letters') p.textContent=type.toUpperCase();
  else if(appearance.pieces==='filled') p.textContent=GLYPH[type];
  else p.textContent=(color==='w'?GLYPH_W:GLYPH)[type];
  return p;
}
function renderMiniBoard(){
  const el=$('miniBoard'); if(!el) return; el.innerHTML='';
  const rows=['rnbqkbnr','pppppppp','........','........','........','........','PPPPPPPP','RNBQKBNR'];
  rows.forEach((row,r)=>{ [...row].forEach((ch,f)=>{
    const d=document.createElement('div');
    d.className='miniSq '+(((f+r)%2===0)?'light':'dark');
    if(ch!=='.') d.appendChild(pieceEl(ch.toLowerCase(),ch===ch.toUpperCase()?'w':'b'));
    if(f===0){const c=document.createElement('span');c.className='coord rank';c.textContent=8-r;d.appendChild(c);}
    if(r===7){const c=document.createElement('span');c.className='coord file';c.textContent='abcdefgh'[f];d.appendChild(c);}
    el.appendChild(d);
  }); });
}
function applyAppearance(save){
  document.documentElement.dataset.boardTheme=appearance.theme;
  document.documentElement.dataset.pieceStyle=appearance.pieces;
  if($('themeSel')) $('themeSel').value=appearance.theme;
  if($('pieceSel')) $('pieceSel').value=appearance.pieces;
  if(save) store.set('appearance',appearance);   // localStorage key: ct:appearance
  renderMiniBoard();
}
if($('themeSel')) $('themeSel').onchange=()=>{ appearance.theme=$('themeSel').value; applyAppearance(true); render(); };
if($('pieceSel')) $('pieceSel').onchange=()=>{ appearance.pieces=$('pieceSel').value; applyAppearance(true); render(); };
applyAppearance(false);

/* ---------- engine (worker with main-thread fallback) ---------- */
let worker=null, workerOk=false, msgId=0; const pending={};
try {
  worker = new Worker('js/engine-worker.js');
  worker.onmessage = e => { const d=e.data; if(d.type==='pong'){workerOk=true;$('engineStatus').textContent='engine ready (local)';}
    if(pending[d.id]){ pending[d.id](d); delete pending[d.id]; } };
  worker.onerror = () => { workerOk=false; $('engineStatus').textContent='engine ready (main thread)'; };
  worker.postMessage({id:0,type:'ping'});
  setTimeout(()=>{ if(!workerOk) $('engineStatus').textContent='engine ready (main thread)'; },1500);
} catch(e){ $('engineStatus').textContent='engine ready (main thread)'; }
function engineSearch(fen, options){
  return new Promise(resolve=>{
    if(workerOk && worker){
      const id=++msgId; pending[id]=d=>resolve(d.type==='error'?{lines:[],bestmove:null}:d);
      worker.postMessage({id,type:'search',fen,options});
      setTimeout(()=>{ if(pending[id]){ delete pending[id]; resolve(ChessEngine.search(fen,options)); } }, (options.movetimeMs||2000)+8000);
    } else setTimeout(()=>resolve(ChessEngine.search(fen,options)),10);
  });
}

/* ---------- state ---------- */
let mode='play';                 // play | learn | quiz | puzzle | analysis(free)
let game=new Chess();
let orientation='w', playerColor='w', level=3;
let selected=null, legalCache=[], lastMove=null, hintSq=[];
let viewPly=null;                // null = live position
let classifications={};          // plyIndex -> classify result
let evalCache={};                // fen -> search result (analysis depth)
let analysisMode=false, gameOver=false, thinking=false;
let openingCtx=null;             // {op, ply, quizColor}
let puzzleCtx=null;              // {pz, step}
let retryCtx=null;               // {fen,bestUci}
let endgameCtx=null;             // {eg, player, plies}
let puzzleStreak=0;
const ANALYSIS={depth:3,multiPv:3,movetimeMs:1200};

function curFen(){ if(viewPly==null) return game.fen();
  const g=new Chess(); const h=game.history(); for(let i=0;i<viewPly;i++) g.move(h[i]); return g.fen(); }
function displayGame(){ return new Chess(curFen()); }

/* ---------- board rendering ---------- */
function render(){
  const g=displayGame(), board=g.board(), el=$('board'); el.innerHTML='';
  const ranks = orientation==='w' ? [8,7,6,5,4,3,2,1] : [1,2,3,4,5,6,7,8];
  const files = orientation==='w' ? 'abcdefgh' : 'hgfedcba';
  const targets={}; legalCache.forEach(m=>targets[m.to]=m);
  let checkSq=null;
  if(g.inCheck()){ board.flat().forEach(c=>{ if(c&&c.type==='k'&&c.color===g.turn()) checkSq=c.square; }); }
  for(const r of ranks) for(const f of files){
    const sq=f+r, cell=board[8-r][f.charCodeAt(0)-97];
    const d=document.createElement('div');
    d.className='sq '+(((f.charCodeAt(0)-97)+r)%2===0?'light':'dark'); // a8/h1 light, a1 dark
    d.dataset.square=sq;
    if(selected===sq)d.classList.add('sel');
    if(lastMove&&(lastMove.from===sq||lastMove.to===sq))d.classList.add('last');
    if(hintSq.includes(sq))d.classList.add('hintSq');
    if(checkSq===sq)d.classList.add('check');
    if(targets[sq]){ const s=document.createElement('span'); s.className=targets[sq].captured?'ring':'dot'; d.appendChild(s); }
    if(cell) d.appendChild(pieceEl(cell.type,cell.color));
    if(f===files[0]){const c=document.createElement('span');c.className='coord rank';c.textContent=r;d.appendChild(c);}
    if(r===ranks[7]){const c=document.createElement('span');c.className='coord file';c.textContent=f;d.appendChild(c);}
    d.addEventListener('click',()=>onSquare(sq));
    el.appendChild(d);
  }
  renderBars(g); renderMoves(); syncLearnBar();
}
function materialDiff(g){ let s=0; g.board().flat().forEach(c=>{ if(c) s+= (c.color==='w'?1:-1)*(VAL[c.type]||0); }); return s; }
function renderBars(g){
  const top = orientation==='w'?'b':'w', bot = orientation;
  const name=c=> mode==='play' ? (c===playerColor?'You':'Engine · '+levelName()) : (c==='w'?'White':'Black');
  const diff=materialDiff(g);
  const cap=c=>{ const d=c==='w'?diff:-diff; return d>0?' +'+Math.round(d/100):''; };
  $('topBar').innerHTML='<span>'+(top==='w'?'♔':'♚')+' '+name(top)+'</span><span>'+cap(top)+'</span>';
  $('bottomBar').innerHTML='<span>'+(bot==='w'?'♔':'♚')+' '+name(bot)+'</span><span>'+cap(bot)+'</span>';
}
function levelName(){ const L=ChessEngine.LEVELS[level-1]; return L?L.name+' ~'+L.elo:''; }
function renderMoves(){
  const h=game.history(), ol=$('moveList'); ol.innerHTML='';
  for(let i=0;i<h.length;i+=2){
    const li=document.createElement('li');
    [i,i+1].forEach(j=>{ if(j>=h.length)return;
      const s=document.createElement('span'); s.className='mv'+((viewPly===j+1||(viewPly==null&&j===h.length-1))?' cur':'');
      s.textContent=h[j];
      const c=classifications[j];
      if(c){ const b=document.createElement('span'); b.className='cls'; b.style.color=c.color; b.textContent=c.icon; b.title=c.label+' (loss '+c.cpLoss+'cp)'; s.appendChild(b); }
      s.onclick=()=>{ viewPly=j+1; selected=null; render(); showEvalFor(curFen()); };
      li.appendChild(s); li.appendChild(document.createTextNode(' '));
    });
    ol.appendChild(li);
  }
  ol.scrollTop=ol.scrollHeight;
  updateOpeningName();
}
const GENERIC_OPENINGS=[
  [['e4','e5'],'C20',"King's Pawn Opening"],[['e4','c5'],'B20','Sicilian Defense'],
  [['e4','e6'],'C00','French Defense'],[['e4','c6'],'B10','Caro-Kann Defense'],
  [['e4','d5'],'B01','Scandinavian Defense'],[['e4','d6'],'B07','Pirc Defense'],
  [['e4','Nf6'],'B02','Alekhine Defense'],[['e4','Nc6'],'B00','Nimzowitsch Defense'],
  [['e4','b6'],'B00','Owen Defense'],[['e4','g6'],'B06','Modern Defense'],
  [['e4'],'B00',"King's Pawn Opening"],
  [['d4','d5'],'D00',"Queen's Pawn Game"],[['d4','Nf6'],'A48','Indian Defense'],
  [['d4','f5'],'A80','Dutch Defense'],[['d4'],'A40',"Queen's Pawn Game"],
  [['c4'],'A10','English Opening'],[['Nf3'],'A04','Réti Opening'],
  [['g3'],'A00','Hungarian Opening'],[['b3'],'A01','Larsen\'s Opening'],[['f4'],'A02','Bird Opening']
];
function openingForHistory(){
  const h=game.history().map(s=>s.replace(/[+#]$/,''));
  if(!h.length) return null;
  let best=null;
  for(const op of OPENINGS_DATA){
    const m=op.moves.map(s=>s.replace(/[+#]$/,''));
    if(m.length<=h.length && m.every((x,i)=>x===h[i])){
      // deepest completed named line; prefer the plain family name on ties
      if(!best || m.length>best._n ||
         (m.length===best._n && !op.name.includes(':') && best.name.includes(':'))){
        best={eco:op.eco,name:op.name,_n:m.length};
      }
    }
  }
  if(best) return best;
  for(const [moves,eco,name] of GENERIC_OPENINGS)
    if(moves.length<=h.length && moves.every((x,i)=>x===h[i])) return {eco,name,_n:moves.length};
  return null;
}
function isBookMove(plyIndex, san){
  const h=game.history().slice(0,plyIndex).map(s=>s.replace(/[+#]$/,''));
  const s=san.replace(/[+#]$/,'');
  return OPENINGS_DATA.some(op=>{ const m=op.moves.map(x=>x.replace(/[+#]$/,''));
    return m.length>plyIndex && m[plyIndex]===s && h.every((x,i)=>x===m[i]); });
}
function updateOpeningName(){
  const op=openingForHistory();
  $('openingName').textContent = op ? op.eco+' · '+op.name : (game.history().length?'Out of book':'');
}

/* ---------- eval / classification ---------- */
function lineCpWhite(line){ if(!line) return 0;
  if(line.mateIn!=null&&line.mateIn!==0) return line.mateIn>0?1500-Math.abs(line.mateIn)*10:-1500+Math.abs(line.mateIn)*10;
  return line.scoreCp||0; }
async function analyze(fen){
  if(evalCache[fen]) return evalCache[fen];
  const r=await engineSearch(fen, ANALYSIS);
  evalCache[fen]=r; return r;
}
function showEval(cpWhite, mateIn){
  const pct=Classify.winPct(cpWhite);
  $('evalFill').style.height=pct+'%';
  $('evalText').textContent = mateIn? ('M'+Math.abs(mateIn)) : (cpWhite>=0?'+':'')+(cpWhite/100).toFixed(1);
}
async function showEvalFor(fen){
  const r=await analyze(fen); const l=r.lines&&r.lines[0];
  if(l) showEval(lineCpWhite(l), l.mateIn);
  $('engineLines').textContent = (r.lines||[]).map(l=>
    (l.mateIn?('M'+l.mateIn):((lineCpWhite(l)>=0?'+':'')+(lineCpWhite(l)/100).toFixed(2)))+'  '+(l.pvSan||[]).slice(0,8).join(' ')).join('\n')||'—';
  return r;
}
function sacrificeCp(gBefore, mv){
  // material mover is down after move vs before, if opponent can recapture profitably (simple: moved piece value - captured value when destination attacked)
  const after=new Chess(gBefore.fen()); const m=after.move(mv.uci||mv.san); if(!m) return 0;
  const oppMoves=after.moves({verbose:true}).filter(x=>x.to===m.to&&x.captured);
  if(!oppMoves.length) return 0;
  return Math.max(0,(VAL[m.piece]||0)-(VAL[m.captured]||0));
}
async function classifyMove(plyIndex, fenBefore, mv){
  const mover = plyIndex%2===0?'w':'b';
  const sign = mover==='w'?1:-1;
  const before=await analyze(fenBefore);
  const gAfter=new Chess(fenBefore); gAfter.move(mv.uci);
  let cpAfterMover;
  if(gAfter.isCheckmate()) cpAfterMover=1500;
  else if(gAfter.isDraw()||gAfter.isStalemate()) cpAfterMover=0;
  else { const after=await analyze(gAfter.fen()); cpAfterMover=sign*lineCpWhite(after.lines&&after.lines[0]); }
  const lines=before.lines||[];
  const bestCp=lines.length?sign*lineCpWhite(lines[0]):cpAfterMover;
  const secondCp=lines.length>1?sign*lineCpWhite(lines[1]):null;
  const isBest=lines.length&&lines[0].uci===mv.uci;
  const c=Classify.classify({
    cpBefore:bestCp, cpAfter:cpAfterMover, isBest,
    isBook:isBookMove(plyIndex,mv.san),
    sacrificeCp:sacrificeCp(new Chess(fenBefore),mv),
    onlyMoveGapCp:(isBest&&secondCp!=null)?bestCp-secondCp:0
  });
  c.bestSan=lines.length?lines[0].san:null; c.bestUci=lines.length?lines[0].uci:null;
  classifications[plyIndex]=c;
  return c;
}
function showClassification(c, san){
  $('lastClass').innerHTML='<span style="color:'+c.color+'">'+c.icon+' '+san+' — '+c.label+'</span>'+
    (c.cpLoss>70&&c.bestSan?' <span class="muted" style="font-size:14px">best was '+c.bestSan+'</span>':'');
}

/* ---------- play flow ---------- */
function humanTurn(){
  if(mode==='quiz') return openingCtx && game.turn()===openingCtx.quizColor;
  if(mode==='puzzle') return !!puzzleCtx && puzzleCtx.ready!==false;
  if(mode==='endgame') return !!endgameCtx && game.turn()===endgameCtx.player;
  if(mode==='learn') return false;
  if(analysisMode) return true;
  return mode==='play' && !gameOver && game.turn()===playerColor;
}
async function onSquare(sq){
  if(thinking||viewPly!=null&&mode==='play'&&!analysisMode){ if(viewPly!=null){viewPly=null;render();} }
  if(!humanTurn()) return;
  const g=game;
  if(selected){
    const cand=legalCache.filter(m=>m.to===sq);
    if(cand.length){
      if(cand[0].promotion){ choosePromotion(cand); return; }
      await doHumanMove(cand[0].uci); return;
    }
  }
  const cell=g.get(sq);
  if(cell&&cell.color===g.turn()){ selected=sq; legalCache=g.moves({square:sq,verbose:true}); }
  else { selected=null; legalCache=[]; }
  hintSq=[]; render();
}
function choosePromotion(cand){
  const box=$('promo'); box.classList.remove('hidden'); box.innerHTML='';
  ['q','r','b','n'].forEach(p=>{
    const b=document.createElement('button'); b.dataset.promo=p;
    b.setAttribute('aria-label','Promote to '+PIECE_NAME[p]);
    b.appendChild(pieceEl(p,game.turn()));
    b.onclick=async()=>{ box.classList.add('hidden'); const m=cand.find(x=>x.promotion===p); await doHumanMove(m.uci); };
    box.appendChild(b);
  });
}
async function doHumanMove(uci){
  selected=null; legalCache=[]; hintSq=[]; viewPly=null;
  if(mode==='quiz') return quizMove(uci);
  if(mode==='puzzle') return puzzleMove(uci);
  if(mode==='endgame') return endgameMove(uci);
  if(retryCtx) return retryMove(uci);
  const fenBefore=game.fen(), ply=game.history().length;
  const mv=game.move(uci); if(!mv) return;
  lastMove=mv; render(); setStatus();
  classifyMove(ply,fenBefore,mv).then(c=>{ showClassification(c,mv.san); renderMoves(); recordClass(c,fenBefore,mv); });
  showEvalFor(game.fen());
  if(checkEnd()) return;
  if(mode==='play'&&!analysisMode) await aiMove();
}
function recordClass(c,fenBefore,mv){
  stats.cls[c.key]=(stats.cls[c.key]||0)+1;
  const ply=game.history().length-1;
  ChessTraining.recordWeak(weak,{phase:ChessTraining.phaseOf(fenBefore,ply),bad:['mistake','blunder','miss'].includes(c.key)});
  if(['mistake','blunder','miss'].includes(c.key)){
    mistakes.unshift({fen:fenBefore,san:mv.san,bestSan:c.bestSan,bestUci:c.bestUci,key:c.key,cpLoss:c.cpLoss,date:Date.now()});
    srsAdd('mistake:'+fenBefore,'Retry: '+mv.san+' was a '+c.label,'mistake',fenBefore,false);
  }
  saveAll();
}
async function aiMove(){
  if(game.isGameOver()) return;
  thinking=true; setStatus('Engine thinking…');
  const fenBefore=game.fen(), ply=game.history().length;
  const r=await engineSearch(fenBefore,{skill:level});
  thinking=false;
  if(!r.bestmove){ checkEnd(); return; }
  const mv=game.move(r.bestmove); lastMove=mv; render(); setStatus();
  classifyMove(ply,fenBefore,mv).then(()=>renderMoves());
  showEvalFor(game.fen());
  checkEnd();
}
function setStatus(msg){
  if(msg){ $('gameStatus').textContent=msg; return; }
  if(game.isCheckmate()) $('gameStatus').textContent='Checkmate — '+(game.turn()==='w'?'Black':'White')+' wins.';
  else if(game.isStalemate()) $('gameStatus').textContent='Stalemate — draw.';
  else if(game.isDraw()) $('gameStatus').textContent='Draw.';
  else $('gameStatus').textContent=(game.turn()==='w'?'White':'Black')+' to move'+(game.inCheck()?' — check!':'')+'.';
}
function checkEnd(){
  if(!game.isGameOver()) return false;
  gameOver=true; setStatus();
  if(mode==='play'){
    stats.games++;
    const res=game.result();
    if(res==='1/2-1/2') stats.draws++;
    else if((res==='1-0')===(playerColor==='w')){ stats.wins++; stats.estRating=Math.min(2600,stats.estRating+12); }
    else { stats.losses++; stats.estRating=Math.max(300,stats.estRating-12); }
    saveAll(); renderStats();
  }
  return true;
}
function newGame(){
  mode='play'; analysisMode=false; $('btnAnalysis').textContent='🔬 Analysis: off';
  game=new Chess(); classifications={}; evalCache={}; lastMove=null; selected=null; viewPly=null; gameOver=false; openingCtx=puzzleCtx=retryCtx=null;
  const c=$('colorSel').value;
  playerColor = c==='random' ? (Math.random()<.5?'w':'b') : c;
  orientation=playerColor;
  $('lastClass').textContent=''; $('reviewOut').innerHTML='';
  render(); setStatus(); showEvalFor(game.fen());
  if(playerColor==='b') aiMove();
}

/* ---------- review ---------- */
async function reviewGame(){
  const h=game.history({verbose:true});
  if(!h.length){ $('reviewOut').innerHTML='<p class="muted">Play some moves first.</p>'; return; }
  $('reviewOut').innerHTML='<p>Analyzing '+h.length+' moves…</p>';
  const g=new Chess(); const losses={w:[],b:[]}; const counts={}; const keyMoments=[];
  for(let i=0;i<h.length;i++){
    const fenBefore=g.fen(); const mv=g.move(h[i].uci);
    const c=await classifyMove(i,fenBefore,mv);
    counts[c.key]=(counts[c.key]||0)+1;
    losses[i%2===0?'w':'b'].push(c.winLoss);
    if(['inaccuracy','mistake','blunder','miss','brilliant','great'].includes(c.key))
      keyMoments.push({ply:i,san:mv.san,c,fen:fenBefore});
    $('reviewOut').innerHTML='<p>Analyzing… '+(i+1)+'/'+h.length+'</p>';
  }
  stats.reviews++; saveAll();
  completePlan('game');
  const myBlunders=keyMoments.filter(km=>km.ply%2===(playerColor==='w'?0:1)&&km.c.key==='blunder').length;
  const accW=Classify.accuracyFromWinLosses(losses.w), accB=Classify.accuracyFromWinLosses(losses.b);
  const order=['brilliant','great','best','excellent','good','book','inaccuracy','miss','mistake','blunder'];
  let html='<h3>Game review</h3><p>Accuracy — White <b>'+accW+'%</b> · Black <b>'+accB+'%</b></p><table class="stats">';
  order.forEach(k=>{ if(counts[k]) html+='<tr><td style="color:'+Classify.LABELS[k].color+'">'+Classify.LABELS[k].icon+' '+Classify.LABELS[k].label+'</td><td>'+counts[k]+'</td></tr>'; });
  html+='</table>';
  if(keyMoments.length){ html+='<h4>Key moments (tap to view / retry)</h4>';
    keyMoments.forEach((km,idx)=>{ const why=ChessTraining.explainMove(Chess,km.fen,{san:km.san,uci:h[km.ply].uci},km.c);
      html+='<div class="keyMoment" data-km="'+idx+'"><span style="color:'+km.c.color+'">'+km.c.icon+' '+(Math.floor(km.ply/2)+1)+(km.ply%2?'… ':' ')+km.san+' — '+km.c.label+'</span>'+
      (km.c.bestSan&&km.c.cpLoss>30?' <span class="muted">best: '+km.c.bestSan+'</span>':'')+
      (why?'<div class="muted small">Why: '+why+'</div>':'')+'</div>'; });
  }
  const tip=ChessTraining.coachTip(coachCtx({blunders:myBlunders}));
  html+='<div class="coach"><b>'+tip.title+'</b><br>'+tip.text+'</div>';
  $('reviewOut').innerHTML=html;
  document.querySelectorAll('[data-km]').forEach(el=>el.onclick=()=>{
    const km=keyMoments[+el.dataset.km];
    if(['mistake','blunder','miss','inaccuracy'].includes(km.c.key)&&km.c.bestUci){
      retryCtx={fen:km.fen,bestUci:km.c.bestUci,bestSan:km.c.bestSan};
      game=new Chess(km.fen); mode='play'; analysisMode=true; viewPly=null; lastMove=null;
      orientation=game.turn(); render();
      $('gameStatus').textContent='Retry: find a better move than '+km.san+'.';
    } else { viewPly=km.ply+1; render(); }
  });
  renderMoves(); renderStats();
}
async function retryMove(uci){
  const fen=retryCtx.fen, best=retryCtx.bestUci;
  const mv=game.move(uci); if(!mv) return;
  lastMove=mv; render();
  if(uci===best){ $('gameStatus').textContent='✅ Correct — '+mv.san+' was best.'; srsAdd('mistake:'+fen,'Retry mistake','mistake',fen,true); retryCtx=null; completePlan('mistakes'); }
  else { const c=await classifyMove(0,fen,mv);
    $('gameStatus').textContent=(c.cpLoss<=30?'✅ Good enough ('+c.label+'). Best was '+retryCtx.bestSan+'.':'❌ '+c.label+'. Try again — hint: '+retryCtx.bestSan[0]+'…');
    if(c.cpLoss<=30) retryCtx=null; else { game.undo(); render(); }
  }
}

/* ---------- openings ---------- */
let selectedOpening=null;
function renderOpeningList(){
  const q=($('openingSearch').value||'').toLowerCase(), fam=$('familySel').value;
  const list=OPENINGS_DATA.filter(op=>(!fam||op.family===fam)&&
    (!q||op.name.toLowerCase().includes(q)||op.eco.toLowerCase()===q||op.family.toLowerCase().includes(q))).slice(0,80);
  $('openingList').innerHTML=list.map(op=>{
    const i=OPENINGS_DATA.indexOf(op);
    return '<div class="opItem'+(selectedOpening===op?' sel':'')+'" data-op="'+i+'"><span class="eco">'+op.eco+'</span>'+op.name+
      '<div class="muted small mono">'+op.pgn+'</div></div>';
  }).join('')||'<div class="opItem muted">No matches.</div>';
  document.querySelectorAll('[data-op]').forEach(el=>el.onclick=()=>selectOpening(OPENINGS_DATA[+el.dataset.op]));
}
function selectOpening(op){
  selectedOpening=op;
  $('openingDetail').classList.remove('hidden');
  $('opTitle').textContent=op.eco+' · '+op.name;
  $('opIdeas').textContent=op.ideas+' '+ChessTraining.familyGuide(op.family);
  $('opMoves').textContent=op.pgn;
  renderOpeningList();
}
function checkpointText(lesson,ply){
  if(!lesson||!lesson.checkpoints) return '';
  let txt=lesson.intro||'';
  for(const [p,t] of lesson.checkpoints) if(ply>=p) txt=t;
  return txt;
}
function setOpStatus(t){ $('opStatus').textContent=t; const ls=$('learnStatus'); if(ls) ls.textContent=t; }
function syncLearnBar(){ const bar=$('learnBar'); if(bar) bar.classList.toggle('hidden',!(mode==='learn'||mode==='quiz')); }
function scrollBoardIntoView(){ const b=$('boardWrap'); if(b&&b.scrollIntoView) b.scrollIntoView({block:'start'}); }
function startLearn(op,courseRef){
  mode='learn'; openingCtx={op,ply:0,quizColor:null,course:courseRef||null,mistakes:0};
  game=new Chess(); classifications={}; viewPly=null; orientation=op.color||'w'; lastMove=null;
  render(); scrollBoardIntoView();
  setOpStatus('Learn: '+op.name+'. '+(courseRef?checkpointText(courseRef.lesson,0):'Ideas: '+op.ideas)+' Use Step ▶.');
  if(courseRef){ courseProgress=ChessCourses.markLearned(courseProgress,courseRef.lesson.id); saveAll(); renderCourses(); }
}
function learnStep(dir){
  if(!openingCtx) return;
  const op=openingCtx.op;
  openingCtx.ply=Math.max(0,Math.min(op.moves.length,openingCtx.ply+dir));
  game=new Chess(); lastMove=null;
  for(let i=0;i<openingCtx.ply;i++) lastMove=game.move(op.moves[i]);
  render(); showEvalFor(game.fen());
  const cp=openingCtx.course?checkpointText(openingCtx.course.lesson,openingCtx.ply):'';
  setOpStatus('Move '+openingCtx.ply+'/'+op.moves.length+
    (openingCtx.ply<op.moves.length?' — next: '+op.moves[openingCtx.ply]:' — line complete. Now quiz it!')+
    (cp?' '+cp:''));
  if(openingCtx.course&&openingCtx.ply>=op.moves.length){
    courseProgress=ChessCourses.markLearned(courseProgress,openingCtx.course.lesson.id); saveAll(); }
}
function startQuiz(op,color,courseRef){
  mode='quiz'; openingCtx={op,ply:0,quizColor:color,course:courseRef||null,mistakes:0};
  game=new Chess(); classifications={}; viewPly=null; orientation=color; lastMove=null;
  render(); scrollBoardIntoView();
  setOpStatus('Quiz as '+(color==='w'?'White':'Black')+': play the book moves of '+op.name+'.'+
    (courseRef?' Pass with at most 2 wrong moves to unlock the next lesson. Goal: '+courseRef.lesson.goal:''));
  if(game.turn()!==color) setTimeout(quizOpponent,400);
}
function quizOpponent(){
  const op=openingCtx.op;
  if(openingCtx.ply>=op.moves.length) return quizDone(true);
  lastMove=game.move(op.moves[openingCtx.ply++]); render();
  if(openingCtx.ply>=op.moves.length) quizDone(true);
}
async function quizMove(uci){
  const op=openingCtx.op, expected=op.moves[openingCtx.ply];
  const probe=new Chess(game.fen()); const mv=probe.move(uci);
  if(mv && mv.san.replace(/[+#]$/,'')===expected.replace(/[+#]$/,'')){
    lastMove=game.move(uci); openingCtx.ply++; stats.quizRight++; ChessTraining.recordWeak(weak,{theme:null,openingFamily:op.family,bad:false});
    setOpStatus('✅ '+mv.san+' — correct book move ('+openingCtx.ply+'/'+op.moves.length+').');
    render();
    if(openingCtx.ply>=op.moves.length) quizDone(true);
    else setTimeout(quizOpponent,450);
  } else {
    stats.quizWrong++; openingCtx.mistakes=(openingCtx.mistakes||0)+1;
    ChessTraining.recordWeak(weak,{openingFamily:op.family,bad:true});
    const cp=openingCtx.course?checkpointText(openingCtx.course.lesson,openingCtx.ply):'';
    setOpStatus('❌ Not the book move ('+openingCtx.mistakes+' wrong). The line plays '+expected+'. '+(cp||op.ideas||''));
    if(!openingCtx.course) srsAdd('opening:'+op.name,'Opening quiz: '+op.name,'opening',op.name,false);
    renderDrills();
  }
  saveAll(); renderStats();
}
function quizDone(ok){
  const ctx=openingCtx;
  if(ctx&&ctx.course){
    const res=ChessCourses.recordQuiz(courseProgress,ctx.course.lesson.id,ctx.mistakes||0);
    courseProgress=res.progress;
    srsAdd('course:'+ctx.course.lesson.id,'Course review: '+ctx.course.unit.title+' — '+ctx.course.lesson.title,'course',ctx.course.lesson.id,res.passed);
    if(res.passed){
      const nxt=ChessCourses.nextLesson(courseProgress,ctx.course.course);
      setOpStatus('🎉 Passed ('+(ctx.mistakes||0)+' wrong) — '+ctx.course.lesson.title+' mastered. Review in '+res.state.intervalDays+' day(s).'+
        (nxt&&!nxt.review?' Next lesson unlocked: '+nxt.lesson.title+'.':' Course path complete or review due next.'));
      completePlan('opening');
    } else {
      setOpStatus('Line complete but '+(ctx.mistakes||0)+' wrong moves — quiz gate not passed (max 2). Learn it again and retry; next lesson stays locked.');
    }
    saveAll(); renderCourses(); renderDrills(); renderToday();
    return;
  }
  setOpStatus('🎉 Line complete — '+openingCtx.op.name+' mastered this round. It will return as a spaced drill.');
  srsAdd('opening:'+openingCtx.op.name,'Opening quiz: '+openingCtx.op.name,'opening',openingCtx.op.name,true);
  completePlan('opening');
  renderDrills();
}
function renderRepertoire(){
  $('repertoire').innerHTML = repertoire.length ? repertoire.map(name=>{
    const op=OPENINGS_DATA.find(o=>o.name===name); if(!op) return '';
    return '<div class="opItem" data-rep="'+name.replace(/"/g,'&quot;')+'"><span class="eco">'+op.eco+'</span>'+op.name+'</div>';
  }).join('') : 'Nothing saved yet.';
  document.querySelectorAll('[data-rep]').forEach(el=>el.onclick=()=>{
    const op=OPENINGS_DATA.find(o=>o.name===el.dataset.rep); if(op){ selectOpening(op); } });
}
function renderDrills(){
  const now=Date.now();
  const due=Object.entries(srs).filter(([,v])=>v.due<=now).sort((a,b)=>a[1].due-b[1].due);
  $('drills').innerHTML = due.length ? due.slice(0,10).map(([k,v])=>
    '<div class="keyMoment" data-drill="'+k.replace(/"/g,'&quot;')+'">🔁 '+v.label+'</div>').join('')
    : 'No drills due. Quiz an opening or review a game to create drills.';
  document.querySelectorAll('[data-drill]').forEach(el=>el.onclick=()=>{
    const v=srs[el.dataset.drill]; if(!v) return;
    if(v.kind==='course'){ const hit=ChessCourses.findLesson(v.ref); if(hit) startCourseLesson(hit,'quiz'); }
    else if(v.kind==='opening'){ const op=OPENINGS_DATA.find(o=>o.name===v.ref); if(op){ selectOpening(op); startQuiz(op,'w'); } }
    else if(v.kind==='mistake'){ switchTab('play'); analysisMode=true;
      const m=mistakes.find(x=>x.fen===v.ref);
      retryCtx={fen:v.ref,bestUci:m?m.bestUci:null,bestSan:m?m.bestSan:''};
      game=new Chess(v.ref); orientation=game.turn(); viewPly=null; render();
      $('gameStatus').textContent='Drill: find the best move here.'; }
  });
}


/* ---------- opening courses ---------- */
let selectedCourseId=null;
function esc(t){ return String(t).replace(/&/g,'&amp;').replace(/</g,'&lt;'); }
function lessonOpening(hit){
  const {unit,lesson}=hit;
  const moves=lesson.moves;
  let pgn=''; moves.forEach((m,i)=>{ pgn+=(i%2===0?(i/2+1)+'. ':'')+m+' '; });
  return { name:unit.title+' — '+lesson.title, eco:'', family:unit.family,
           ideas:lesson.intro, moves, pgn:pgn.trim(), color:lesson.color };
}
function startCourseLesson(hit,how){
  selectedCourseId=hit.course.id;
  const op=lessonOpening(hit);
  selectedOpening=op;
  $('openingDetail').classList.remove('hidden');
  $('opTitle').textContent=hit.course.band+' · '+op.name;
  $('opIdeas').textContent=lessonOpening(hit).ideas+' Goal: '+hit.lesson.goal;
  $('opMoves').textContent=op.pgn;
  renderCourses();
  if(how==='quiz') startQuiz(op,hit.lesson.color,hit);
  else startLearn(op,hit);
}
function adoptCourse(course){
  courseProgress.adoptedCourseId=course.id;
  for(const name of ChessCourses.repertoireNames(course))
    if(!repertoire.includes(name)) repertoire.push(name);
  saveAll(); renderRepertoire(); renderCourses(); renderToday();
}
function renderCourses(){
  if(!$('courseCards')) return;
  const rec=ChessCourses.recommendCourse(stats.estRating,weak,courseProgress);
  if(!selectedCourseId) selectedCourseId=(courseProgress.adoptedCourseId||rec.course.id);
  const next=ChessCourses.nextLesson(courseProgress,rec.course);
  $('courseRecommend').innerHTML='<b>Recommended for you: '+esc(rec.course.title)+' ('+esc(rec.course.band)+')</b><br>'+
    esc(rec.reason)+(next?'<br>Next lesson: <b>'+esc(next.unit.title)+' — '+esc(next.lesson.title)+'</b>'+(next.review?' (review due)':''):'<br>Course complete — review lessons stay available.')+
    '<div class="row wrap"><button id="courseRecGo" class="primary">▶ '+(next?(next.review?'Review lesson':'Start next lesson'):'Open course')+'</button>'+
    (courseProgress.adoptedCourseId===rec.course.id
      ? '<button id="courseRecAdopt" disabled>⭐ Adopted ✓</button>'
      : '<button id="courseRecAdopt">⭐ Adopt as my repertoire</button>')+'</div>';
  const go=$('courseRecGo'), ad=$('courseRecAdopt');
  if(go) go.onclick=()=>{ selectedCourseId=rec.course.id; renderCourses();
    if(next) startCourseLesson(next,next.review?'quiz':'learn'); };
  if(ad) ad.onclick=()=>adoptCourse(rec.course);
  $('courseCards').innerHTML=ChessCourses.COURSES.map(course=>{
    const pr=ChessCourses.courseProgress(courseProgress,course);
    const isRec=course.id===rec.course.id, isAdopted=courseProgress.adoptedCourseId===course.id;
    return '<div class="courseCard'+(isRec?' recommended':'')+'" data-course-card="'+course.id+'">'+
      '<h4>'+esc(course.title)+' <span class="muted">· '+esc(course.band)+'</span></h4>'+
      '<div>'+esc(course.tagline)+'</div>'+
      '<div class="muted small">'+esc(course.style)+' · '+course.units.length+' openings · '+pr.total+' lessons</div>'+
      '<div class="courseMeta">'+(isRec?'<span class="badge">Recommended</span>':'')+
      (isAdopted?'<span class="badge alt">⭐ My repertoire</span>':'')+
      (pr.due?'<span class="badge alt">🔁 '+pr.due+' review due</span>':'')+
      '<span class="muted small">'+pr.mastered+'/'+pr.total+' mastered ('+pr.pct+'%)</span></div>'+
      '<div class="progressBar"><div style="width:'+pr.pct+'%"></div></div>'+
      '<div class="row wrap"><button data-course-view="'+course.id+'">'+(selectedCourseId===course.id?'Viewing':'View course')+'</button>'+
      (isAdopted?'<button data-course-adopt="'+course.id+'" disabled>⭐ Adopted ✓</button>'
                :'<button data-course-adopt="'+course.id+'">⭐ Adopt repertoire</button>')+'</div></div>';
  }).join('');
  document.querySelectorAll('[data-course-view]').forEach(el=>el.onclick=()=>{
    selectedCourseId=el.dataset.courseView; renderCourses(); });
  document.querySelectorAll('[data-course-adopt]').forEach(el=>el.onclick=()=>{
    const c=ChessCourses.findCourse(el.dataset.courseAdopt); if(c){ selectedCourseId=c.id; adoptCourse(c); } });
  renderCourseDetail();
}
function renderCourseDetail(){
  const box=$('courseDetail'); if(!box) return;
  const course=ChessCourses.findCourse(selectedCourseId);
  if(!course){ box.classList.add('hidden'); box.innerHTML=''; return; }
  const pr=ChessCourses.courseProgress(courseProgress,course);
  const now=Date.now();
  let html='<h3>'+esc(course.title)+' — '+esc(course.band)+'</h3><p class="muted">'+esc(course.why)+'</p>'+
    '<p class="muted small">'+pr.mastered+'/'+pr.total+' lessons mastered · quiz gate: pass each lesson (≤2 wrong) to unlock the next · reviews return 1/3/7/14/30 days out.</p>';
  for(const unit of course.units){
    html+='<div class="unitBlock"><h4>'+esc(unit.slot)+': '+esc(unit.title)+'</h4>'+
      '<div class="muted small">'+esc(unit.why)+'</div>'+
      '<details class="unitIdeas"><summary>Ideas, breaks, common mistakes</summary>'+
      '<div class="small"><b>Ideas:</b><ul>'+unit.ideas.map(i=>'<li>'+esc(i)+'</li>').join('')+'</ul>'+
      '<b>Pawn breaks:</b><ul>'+unit.breaks.map(i=>'<li>'+esc(i)+'</li>').join('')+'</ul>'+
      '<b>Common mistakes:</b><ul>'+unit.mistakes.map(i=>'<li>'+esc(i)+'</li>').join('')+'</ul></div></details>';
    for(const lesson of unit.lessons){
      const st=ChessCourses.lessonState(courseProgress,lesson.id);
      const mastered=ChessCourses.isMastered(courseProgress,lesson.id);
      const unlocked=ChessCourses.lessonUnlocked(courseProgress,course,lesson.id);
      const due=st&&st.dueAt&&st.dueAt<=now;
      const icon=mastered?(due?'🔁':'✅'):unlocked?'▶':'🔒';
      html+='<div class="lessonRow'+(unlocked||mastered?'':' locked')+'" data-lesson-row="'+lesson.id+'">'+
        '<span>'+icon+'</span><span class="grow"><b>'+esc(lesson.title)+'</b> '+
        '<span class="muted small">'+lesson.kind+' · '+(lesson.color==='w'?'White':'Black')+
        (st&&st.attempts?' · best '+st.bestMistakes+' wrong':'')+(due?' · review due':'')+'</span>'+
        '<br><span class="muted small">'+esc(lesson.goal)+'</span></span>'+
        '<button data-lesson-learn="'+lesson.id+'">Learn</button>'+
        '<button data-lesson-quiz="'+lesson.id+'"'+(unlocked||mastered?'':' disabled title="Pass the previous lesson quiz first"')+'>Quiz</button></div>';
    }
    html+='</div>';
  }
  box.innerHTML=html; box.classList.remove('hidden');
  document.querySelectorAll('[data-lesson-learn]').forEach(el=>el.onclick=()=>{
    const hit=ChessCourses.findLesson(el.dataset.lessonLearn); if(hit) startCourseLesson(hit,'learn'); });
  document.querySelectorAll('[data-lesson-quiz]').forEach(el=>el.onclick=()=>{
    const hit=ChessCourses.findLesson(el.dataset.lessonQuiz); if(hit) startCourseLesson(hit,'quiz'); });
}
function nextCourseForToday(){
  const rec=ChessCourses.recommendCourse(stats.estRating,weak,courseProgress);
  const course=(courseProgress.adoptedCourseId&&ChessCourses.findCourse(courseProgress.adoptedCourseId))||rec.course;
  return { course, rec, next:ChessCourses.nextLesson(courseProgress,course) };
}

/* ---------- puzzles ---------- */
// 24 curated puzzles load with the app; 8,000 Lichess (CC0) puzzles lazy-load
// on first use so first paint stays light. Offline: service worker caches it.
let lichessPuzzles=null, lichessLoading=null;
function allPuzzles(){ return lichessPuzzles ? PUZZLES_DATA.concat(lichessPuzzles) : PUZZLES_DATA; }
function loadLichessPuzzles(){
  if(lichessPuzzles) return Promise.resolve(lichessPuzzles);
  if(typeof PUZZLES_LICHESS!=='undefined'){ lichessPuzzles=PUZZLES_LICHESS; return Promise.resolve(lichessPuzzles); }
  if(!lichessLoading){
    $('puzzleStatus').textContent='Loading 8,000 Lichess puzzles…';
    lichessLoading=new Promise((resolve,reject)=>{
      const s=document.createElement('script'); s.src='js/puzzles-lichess.js';
      s.onload=()=>{ lichessPuzzles=(typeof PUZZLES_LICHESS!=='undefined')?PUZZLES_LICHESS:[];
        populatePuzzleThemes(); resolve(lichessPuzzles); };
      s.onerror=()=>{ lichessLoading=null; reject(new Error('puzzle load failed')); };
      document.head.appendChild(s);
    });
  }
  return lichessLoading;
}
function pickPuzzle(pool){
  // rating-adaptive: prefer puzzles near your puzzle rating (±200, widening)
  if(!pool.length) return null;
  const target=stats.puzzleRating||1000;
  for(const band of [200,350,600,1e9]){
    const near=pool.filter(pz=>Math.abs(pz.rating-target)<=band);
    if(near.length>=5||band>1e8) return near[Math.floor(Math.random()*near.length)];
  }
  return pool[Math.floor(Math.random()*pool.length)];
}
function startPuzzle(pz){
  mode='puzzle'; puzzleCtx={pz,step:0,ready:!pz.setup};
  classifications={}; viewPly=null; lastMove=null; selected=null; legalCache=[];
  $('pzMeta').textContent='Theme: '+pz.theme+' · rating ~'+pz.rating+(pz.themes?' · Lichess #'+pz.id:'');
  if(pz.setup&&pz.fenBeforeSetup){
    // animate opponent's setup move, then player to move
    game=new Chess(pz.fenBeforeSetup); orientation=game.turn()==='w'?'b':'w';
    $('puzzleStatus').textContent='Opponent just played…';
    render();
    setTimeout(()=>{ if(!puzzleCtx||puzzleCtx.pz!==pz) return;
      lastMove=game.move(pz.setup); puzzleCtx.ready=true; render();
      $('puzzleStatus').textContent=(game.turn()==='w'?'White':'Black')+' to move — find the tactic.';
    },650);
  } else {
    game=new Chess(pz.fen); orientation=game.turn();
    $('puzzleStatus').textContent=(game.turn()==='w'?'White':'Black')+' to move — find the tactic.';
    render();
  }
}
async function puzzleMove(uci){
  const pz=puzzleCtx.pz, expected=pz.solution[puzzleCtx.step];
  if(uci===expected){
    lastMove=game.move(uci); puzzleCtx.step++; render();
    if(puzzleCtx.step>=pz.solution.length){
      $('puzzleStatus').textContent='🎉 Solved! '+pz.theme+'.';
      stats.puzzlesSolved++; stats.puzzleRating=Math.round(stats.puzzleRating+16*(1-1/(1+Math.pow(10,(pz.rating-stats.puzzleRating)/400)))); puzzleSolvedHook(pz); saveAll(); renderStats(); puzzleCtx=null;
    } else {
      $('puzzleStatus').textContent='✅ Correct — opponent replies…';
      setTimeout(()=>{ lastMove=game.move(pz.solution[puzzleCtx.step++]); render();
        if(puzzleCtx.step>=pz.solution.length){ $('puzzleStatus').textContent='🎉 Solved!'; puzzleCtx=null; } },450);
    }
  } else {
    // accept any move the engine rates as winning/mating equally
    const fenBefore=game.fen();
    const mv=game.move(uci); if(!mv) return;
    if(game.isCheckmate()){ lastMove=mv; render(); $('puzzleStatus').textContent='🎉 Checkmate — solved!'; stats.puzzlesSolved++; puzzleSolvedHook(pz); saveAll(); puzzleCtx=null; return; }
    game.undo();
    stats.puzzleRating=Math.max(400,Math.round(stats.puzzleRating-16/(1+Math.pow(10,(pz.rating-stats.puzzleRating)/400)))); puzzleStreak=0; ChessTraining.recordWeak(weak,{theme:ChessTraining.themeKey(pz.theme),bad:true}); saveAll(); renderPuzzleStreak();
    $('puzzleStatus').textContent='❌ Not it. Hint: '+pz.hint;
    render();
  }
}

/* ---------- progress ---------- */
function renderStats(){
  const cls=Object.entries(stats.cls).sort((a,b)=>b[1]-a[1])
    .map(([k,v])=>'<tr><td style="color:'+(Classify.LABELS[k]||{}).color+'">'+((Classify.LABELS[k]||{}).label||k)+'</td><td>'+v+'</td></tr>').join('');
  $('statsOut').innerHTML='<table class="stats">'+
    '<tr><td>Estimated rating</td><td><b>~'+stats.estRating+'</b></td></tr>'+
    '<tr><td>Games vs engine</td><td>'+stats.games+' ('+stats.wins+'W '+stats.draws+'D '+stats.losses+'L)</td></tr>'+
    '<tr><td>Game reviews</td><td>'+stats.reviews+'</td></tr>'+
    '<tr><td>Opening quiz</td><td>'+stats.quizRight+' right / '+stats.quizWrong+' wrong</td></tr>'+
    '<tr><td>Puzzles solved</td><td>'+stats.puzzlesSolved+' (rating ~'+stats.puzzleRating+')</td></tr></table>'+
    (cls?'<h3>Your move ranks (all games)</h3><table class="stats">'+cls+'</table>':'');
  $('mistakes').innerHTML = mistakes.length ? mistakes.slice(0,15).map((m,i)=>
    '<div class="keyMoment" data-mistake="'+i+'"><span style="color:'+(Classify.LABELS[m.key]||{}).color+'">'+m.san+' — '+m.key+'</span> <span class="muted">best: '+(m.bestSan||'?')+' · tap to retry</span></div>').join('')
    : 'No mistakes recorded yet — play and review a game.';
  document.querySelectorAll('[data-mistake]').forEach(el=>el.onclick=()=>{
    const m=mistakes[+el.dataset.mistake]; switchTab('play'); analysisMode=true;
    retryCtx={fen:m.fen,bestUci:m.bestUci,bestSan:m.bestSan};
    game=new Chess(m.fen); orientation=game.turn(); viewPly=null; render();
    $('gameStatus').textContent='Retry: find a better move than '+m.san+'.';
  });
}


/* ---------- daily training / coach / endgames ---------- */
function completePlan(id){ daily=ChessTraining.completePlanItem(daily,id); saveAll(); renderToday(); }
function coachCtx(lastReview){
  const now=Date.now();
  const due=Object.values(srs).filter(v=>v.due<=now);
  return { weak, stats, mistakesDue:due.filter(v=>v.kind==='mistake').length,
           drillsDue:due.length, repertoireCount:repertoire.length, lastReview };
}
function weaknessHtml(){
  const items=ChessTraining.weaknessSummary(weak,stats);
  const phaseRows=ChessTraining.PHASES_FOR_UI ? '' : ['opening','middlegame','endgame'].map(ph=>{
    const v=(weak.phase||{})[ph]||{bad:0,total:0};
    const pct=v.total?Math.round(v.bad/v.total*100):0;
    return '<div>'+ph[0].toUpperCase()+ph.slice(1)+' — '+v.bad+' serious errors / '+v.total+' tracked moves'+(v.total?' ('+pct+'%)':'')+
      '<div class="weakBar"><div style="width:'+Math.min(100,pct*2)+'%"></div></div></div>';
  }).join('');
  return phaseRows+(items.length?items.map(i=>'<div class="keyMoment" data-weak="'+i.drill+'" data-theme="'+(i.theme||'')+'">⚠ <b>'+i.label+'</b> — '+i.detail+'</div>').join('')
    :'<p class="muted">No clear weakness yet — keep playing, reviewing and drilling; patterns need data.</p>');
}
function renderWeakness(){
  const html=weaknessHtml();
  if($('weaknessOut')) $('weaknessOut').innerHTML=html;
  if($('weaknessOut2')) $('weaknessOut2').innerHTML=html;
  document.querySelectorAll('[data-weak]').forEach(el=>el.onclick=()=>planAction(el.dataset.weak,el.dataset.theme));
}
function renderToday(){
  if(!$('dailyPlan')) return;
  daily=ChessTraining.rollDaily(daily);
  const tip=ChessTraining.coachTip(coachCtx());
  const nc=nextCourseForToday();
  const coachHtml='<b>'+tip.title+'</b><br>'+tip.text+
    (nc.next?'<br><span class="muted">Opening course ('+nc.course.band+'): next '+(nc.next.review?'review':'lesson')+' — '+nc.next.unit.title+', '+nc.next.lesson.title+'.</span>':'');
  $('coachTip').innerHTML=coachHtml;
  if($('coachTip2')) $('coachTip2').innerHTML=coachHtml;
  $('goalSel').value=String(daily.goal||20);
  const items=ChessTraining.planFor(daily.goal);
  const counts=daily.counts||{};
  $('dailyPlan').innerHTML=items.map(i=>{
    const done=daily.done&&daily.done[i.id];
    const extra=i.id==='puzzles'&&counts.puzzles?' ('+Math.min(5,counts.puzzles)+'/5)':'';
    return '<div class="planItem'+(done?' done':'')+'" data-plan="'+i.id+'"><span class="box">'+(done?'✅':'⬜')+'</span>'+
      '<span>'+i.icon+' <b>'+i.label+extra+'</b><br><span class="muted small">'+planDetail(i)+'</span></span>'+
      '<span class="mins">~'+i.minutes+' min</span></div>';
  }).join('');
  document.querySelectorAll('[data-plan]').forEach(el=>el.onclick=()=>planAction(el.dataset.plan));
  const pr=ChessTraining.planProgress(daily);
  $('planProgress').textContent=pr.complete?'🎉 Plan complete — '+pr.minutes+' min trained. See you tomorrow!':
    pr.done+'/'+pr.total+' done · '+pr.minutes+' min trained';
  $('streakOut').textContent='🔥 '+(daily.streak||0)+'-day streak';
  const cur=ChessTraining.curriculumFor(stats.estRating);
  $('curriculumOut').innerHTML='<b>'+cur.band+'</b> (you ~'+stats.estRating+')<ul style="margin:4px 0;padding-left:18px">'+
    cur.topics.map(t=>'<li>'+t+'</li>').join('')+'</ul>';
  renderWeakness();
}
function planDetail(item){
  const w=ChessTraining.weaknessSummary(weak,stats);
  if(item.id==='puzzles'){ const t=w.find(x=>x.theme); return t?'Target your weak theme: '+t.theme+' — 5 puzzles, full calculation first':item.detail; }
  if(item.id==='opening'){ const nc=nextCourseForToday();
    if(nc.next) return (nc.next.review?'Review due: ':'Next lesson: ')+nc.next.unit.title+' — '+nc.next.lesson.title+' ('+nc.course.band+')';
    const o=w.find(x=>x.family); return o?'Quiz a '+o.family+' line — your weakest family':item.detail; }
  if(item.id==='game'){ const lvl=ChessTraining.recommendedLevel(stats.estRating,ChessEngine.LEVELS);
    const L=ChessEngine.LEVELS[lvl-1]; return 'Play level '+lvl+' ('+L.name+' ~'+L.elo+'), then review every mistake'; }
  if(item.id==='endgame'){ const wp=ChessTraining.worstPhase(weak);
    return wp&&wp.phase==='endgame'?'Your endgame error rate is highest — this one matters most today':item.detail; }
  return item.detail;
}
function planAction(id,theme){
  if(id==='puzzles'){ switchTab('puzzles');
    const t=theme||(ChessTraining.weaknessSummary(weak,stats).find(x=>x.theme)||{}).theme;
    if(t) $('pzTheme').value=t;
    $('pzRandom').click(); }
  else if(id==='opening'){ switchTab('openings'); renderDrills(); renderCourses();
    const nc=nextCourseForToday();
    if(nc.next){ const st=ChessCourses.lessonState(courseProgress,nc.next.lesson.id);
      startCourseLesson(nc.next,(nc.next.review||(st&&st.learnedAt))?'quiz':'learn'); }
    else { const due=Object.values(srs).find(v=>v.kind==='opening'&&v.due<=Date.now());
      const name=due?due.ref:(repertoire[0]||null);
      const op=name?OPENINGS_DATA.find(o=>o.name===name):OPENINGS_DATA.find(o=>o.family==='Italian Game')||OPENINGS_DATA[0];
      if(op){ selectOpening(op); startQuiz(op,'w'); } } }
  else if(id==='mistakes'){ switchTab('progress'); renderStats(); }
  else if(id==='endgame'){ switchTab('endgames');
    const idx=new Date().getDate()%ChessTraining.ENDGAMES.length;
    startEndgame(ChessTraining.ENDGAMES[idx]); }
  else if(id==='game'){ switchTab('play');
    level=ChessTraining.recommendedLevel(stats.estRating,ChessEngine.LEVELS);
    $('levelSel').value=String(level); store.set('level',level); newGame(); }
}
function puzzleSolvedHook(pz){
  puzzleStreak++;
  ChessTraining.recordWeak(weak,{theme:ChessTraining.themeKey(pz.theme),bad:false});
  daily=ChessTraining.rollDaily(daily); daily.counts=daily.counts||{};
  daily.counts.puzzles=(daily.counts.puzzles||0)+1;
  if(daily.counts.puzzles>=5) daily=ChessTraining.completePlanItem(daily,'puzzles');
  saveAll(); renderPuzzleStreak(); renderToday();
}
function renderPuzzleStreak(){ if($('pzStreak')) $('pzStreak').textContent=puzzleStreak?'🔥 '+puzzleStreak+' in a row':''; }

/* endgames */
function renderEndgames(){
  if(!$('egList')) return;
  $('egList').innerHTML=ChessTraining.ENDGAMES.map(eg=>
    '<div class="egItem'+(endgameCtx&&endgameCtx.eg.id===eg.id?' sel':'')+'" data-eg="'+eg.id+'">'+
    '<b>'+eg.name+'</b> <span class="muted">~'+eg.rating+' · goal: '+eg.goal+'</span></div>').join('');
  document.querySelectorAll('[data-eg]').forEach(el=>el.onclick=()=>
    startEndgame(ChessTraining.ENDGAMES.find(e=>e.id===el.dataset.eg)));
}
function startEndgame(eg){
  mode='endgame'; analysisMode=false;
  game=new Chess(eg.fen); classifications={}; viewPly=null; lastMove=null; selected=null; legalCache=[];
  const player=eg.player||game.turn();
  endgameCtx={eg,player,plies:0};
  orientation=player;
  $('egStatus').textContent=eg.name+' — you are '+(player==='w'?'White':'Black')+', goal: '+eg.goal+'.';
  $('egLesson').textContent='💡 '+eg.lesson;
  render(); renderEndgames(); showEvalFor(game.fen());
  if(game.turn()!==player) endgameAi();
}
function endgameDone(success,msg){
  $('egStatus').textContent=msg;
  ChessTraining.recordWeak(weak,{phase:'endgame',bad:!success});
  if(success) completePlan('endgame');
  saveAll(); endgameCtx=null; renderEndgames();
}
async function endgameMove(uci){
  const mv=game.move(uci); if(!mv) return;
  lastMove=mv; endgameCtx.plies++; render();
  if(endgameCheck(mv)) return;
  await endgameAi();
}
async function endgameAi(){
  if(!endgameCtx||game.isGameOver()) return;
  thinking=true;
  const r=await engineSearch(game.fen(),{skill:7});
  thinking=false;
  if(!r.bestmove||!endgameCtx) return;
  const mv=game.move(r.bestmove); lastMove=mv; endgameCtx.plies++; render(); showEvalFor(game.fen());
  endgameCheck(mv);
}
function endgameCheck(mv){
  const eg=endgameCtx.eg, player=endgameCtx.player;
  const playerMoved=mv.color===player;
  if(game.isCheckmate()){
    endgameDone(playerMoved, playerMoved?'🎉 Checkmate — '+eg.name+' mastered.':'Checkmated — retry and use the lesson: '+eg.lesson);
    return true;
  }
  if(game.isDraw()||game.isStalemate()){
    endgameDone(eg.goal==='draw', eg.goal==='draw'?'🎉 Draw held — '+eg.name+' mastered.':'Draw — the win slipped. Retry: '+eg.lesson);
    return true;
  }
  if(eg.goal==='win'&&playerMoved&&(mv.promotion==='q'||materialDiff(game)*(player==='w'?1:-1)>=800)){
    endgameDone(true,'🎉 Won — decisive material/promotion. '+eg.name+' mastered.');
    return true;
  }
  if(eg.goal==='draw'&&endgameCtx.plies>=40){
    endgameDone(true,'🎉 Held for 40 moves — draw secured. '+eg.name+' mastered.');
    return true;
  }
  if(endgameCtx.plies>=80){
    endgameDone(false,'Move limit reached — retry with the lesson in mind: '+eg.lesson);
    return true;
  }
  $('egStatus').textContent=eg.name+' — '+(game.turn()===player?'your move':'engine thinking…')+' (goal: '+eg.goal+', move '+Math.ceil(endgameCtx.plies/2)+')';
  return false;
}

/* ---------- wiring ---------- */
function switchTab(name){
  document.body.dataset.tab=name;
  document.querySelectorAll('#tabs button').forEach(b=>b.classList.toggle('active',b.dataset.tab===name));
  ['today','play','openings','puzzles','endgames','progress'].forEach(t=>$('page-'+t).classList.toggle('hidden',t!==name));
  // eval bar belongs to play/opening analysis; don't show a stale game eval in puzzles/progress
  $('evalBar').style.visibility=(name==='today'||name==='puzzles'||name==='progress')?'hidden':'visible';
  if(name==='progress') renderStats();
  if(name==='today') renderToday();
  if(name==='endgames') renderEndgames();
  if(name==='openings'){ renderCourses(); renderRepertoire(); renderDrills(); }
}
document.querySelectorAll('#tabs button').forEach(b=>b.onclick=()=>switchTab(b.dataset.tab));

const levelSel=$('levelSel');
ChessEngine.LEVELS.forEach(L=>{ const o=document.createElement('option'); o.value=L.skill;
  o.textContent=L.skill+'. '+L.name+' (~'+L.elo+')'; levelSel.appendChild(o); });
levelSel.value=store.get('level',3); level=+levelSel.value;
levelSel.onchange=()=>{ level=+levelSel.value; store.set('level',level); render(); };

$('btnNew').onclick=newGame;
$('btnResign').onclick=()=>{ if(mode==='play'&&!gameOver){ gameOver=true; stats.games++; stats.losses++; saveAll();
  $('gameStatus').textContent='You resigned. Review the game to learn from it 📊'; } };
$('btnFlip').onclick=()=>{ orientation=orientation==='w'?'b':'w'; render(); };
$('btnBack').onclick=()=>{ const n=game.history().length; viewPly=Math.max(0,(viewPly==null?n:viewPly)-1); render(); showEvalFor(curFen()); };
$('btnFwd').onclick=()=>{ const n=game.history().length; viewPly=Math.min(n,(viewPly==null?n:viewPly)+1); if(viewPly===n)viewPly=null; render(); showEvalFor(curFen()); };
$('btnTakeback').onclick=()=>{ if(mode!=='play')return; game.undo(); if(game.turn()!==playerColor) game.undo();
  gameOver=false; viewPly=null; lastMove=null; render(); setStatus(); showEvalFor(game.fen()); };
$('btnHint').onclick=async()=>{
  const r=await analyze(curFen()); const l=r.lines&&r.lines[0]; if(!l) return;
  hintSq=[l.uci.slice(0,2),l.uci.slice(2,4)]; render();
  $('gameStatus').textContent='💡 Hint: '+l.san+(l.pvSan&&l.pvSan.length>1?' — line: '+l.pvSan.slice(0,6).join(' '):'');
};
$('btnReview').onclick=reviewGame;
$('btnAnalysis').onclick=()=>{ analysisMode=!analysisMode;
  $('btnAnalysis').textContent='🔬 Analysis: '+(analysisMode?'on (move either side)':'off');
  if(analysisMode) showEvalFor(game.fen()); };
$('btnCopyPgn').onclick=()=>{ $('pgnBox').value=game.pgn(); $('pgnBox').select(); document.execCommand&&document.execCommand('copy'); };
$('btnCopyFen').onclick=()=>{ $('pgnBox').value=game.fen(); $('pgnBox').select(); document.execCommand&&document.execCommand('copy'); };
$('btnLoadPgn').onclick=()=>{
  const txt=$('pgnBox').value.trim(); if(!txt) return;
  const g=new Chess();
  if(g.loadPgn(txt)||g.load(txt)){ game=g; mode='play'; analysisMode=true; classifications={}; viewPly=null; gameOver=game.isGameOver();
    $('btnAnalysis').textContent='🔬 Analysis: on (move either side)'; render(); setStatus(); showEvalFor(game.fen()); }
  else $('gameStatus').textContent='Could not parse that PGN/FEN.';
};
$('openingSearch').oninput=renderOpeningList;
const fams=[...new Set(OPENINGS_DATA.map(o=>o.family))].sort();
fams.forEach(f=>{ const o=document.createElement('option'); o.value=o.textContent=f; $('familySel').appendChild(o); });
$('familySel').onchange=renderOpeningList;
$('opLearn').onclick=()=>selectedOpening&&startLearn(selectedOpening,openingCtx&&openingCtx.course);
$('opQuizW').onclick=()=>selectedOpening&&startQuiz(selectedOpening,'w',openingCtx&&openingCtx.course);
$('opQuizB').onclick=()=>selectedOpening&&startQuiz(selectedOpening,'b',openingCtx&&openingCtx.course);
$('opSave').onclick=()=>{ if(selectedOpening&&!repertoire.includes(selectedOpening.name)){ repertoire.push(selectedOpening.name); saveAll(); renderRepertoire(); } };
$('opPrev').onclick=()=>learnStep(-1);
$('opNext').onclick=()=>learnStep(1);
$('opExit').onclick=()=>{ mode='play'; openingCtx=null; newGame(); syncLearnBar(); };
$('learnPrev').onclick=()=>learnStep(-1);
$('learnNext').onclick=()=>learnStep(1);
$('learnExit').onclick=()=>$('opExit').click();
function populatePuzzleThemes(){
  const sel=$('pzTheme'), cur=sel.value;
  sel.innerHTML='<option value="">All themes</option>';
  ChessTraining.puzzleThemes(allPuzzles()).forEach(t=>{ const o=document.createElement('option');
    o.value=t.theme; o.textContent=t.theme+' ('+t.count+')'; sel.appendChild(o); });
  sel.value=cur;
}
$('pzDaily').onclick=async()=>{ await loadLichessPuzzles().catch(()=>{});
  const pool=allPuzzles(), d=new Date();
  // deterministic daily, biased near your puzzle rating: sort pool by rating
  // distance bucket then pick by date within the nearest 200
  const near=pool.slice().sort((a,b)=>Math.abs(a.rating-stats.puzzleRating)-Math.abs(b.rating-stats.puzzleRating)).slice(0,200);
  const idx=(d.getFullYear()*372+d.getMonth()*31+d.getDate())%near.length;
  startPuzzle(near[idx]); };
populatePuzzleThemes();
$('pzRandom').onclick=async()=>{ await loadLichessPuzzles().catch(()=>{});
  const th=$('pzTheme').value;
  const pool=th?allPuzzles().filter(pz=>ChessTraining.themeKey(pz.theme)===th):allPuzzles();
  const pz=pickPuzzle(pool); if(pz) startPuzzle(pz); };
$('pzHint').onclick=()=>{ if(puzzleCtx){ const pz=puzzleCtx.pz;
  const first=pz.solution[puzzleCtx.step];
  $('puzzleStatus').textContent='💡 '+(pz.hint||'Look for forcing moves.')+(first?' First move starts from '+first.slice(0,2)+'.':''); } };
$('pzSolution').onclick=()=>{ if(puzzleCtx){ const pz=puzzleCtx.pz;
  const g=new Chess(pz.fen), sans=[];
  for(const uci of pz.solution){ const mv=g.move(uci); sans.push(mv?mv.san:uci); }
  $('puzzleStatus').textContent='Solution: '+sans.join(' '); } };
$('btnExportData').onclick=()=>{
  const blob=new Blob([JSON.stringify({stats,mistakes,repertoire,srs,weak,daily,courses:courseProgress},null,2)],{type:'application/json'});
  const a=document.createElement('a'); a.href=URL.createObjectURL(blob); a.download='chess-trainer-data.json'; a.click();
};
$('btnResetData').onclick=()=>{ if(confirm('Reset all progress, mistakes, repertoire and drills?')){
  stats={games:0,wins:0,draws:0,losses:0,cls:{},quizRight:0,quizWrong:0,puzzlesSolved:0,puzzleRating:1000,estRating:900,reviews:0};
  mistakes=[]; repertoire=[]; srs={}; weak=ChessTraining.emptyWeak(); daily=ChessTraining.rollDaily(null); courseProgress=ChessCourses.emptyProgress(); selectedCourseId=null; saveAll(); renderStats(); renderCourses(); renderRepertoire(); renderDrills(); renderToday(); } };
document.addEventListener('keydown',e=>{
  if(e.key==='ArrowLeft') $('btnBack').click();
  if(e.key==='ArrowRight') $('btnFwd').click();
  if(e.key==='f'||e.key==='F') $('btnFlip').click();
});
if('serviceWorker' in navigator && location.protocol.startsWith('http'))
  navigator.serviceWorker.register('sw.js').catch(()=>{});

$('goalSel').onchange=()=>{ daily.goal=+$('goalSel').value; saveAll(); renderToday(); };
$('egHint').onclick=async()=>{ const r=await analyze(game.fen()); const l=r.lines&&r.lines[0];
  if(l){ hintSq=[l.uci.slice(0,2),l.uci.slice(2,4)]; render(); $('egStatus').textContent='💡 Hint: '+l.san; } };
$('egRetry').onclick=()=>{ if(endgameCtx) startEndgame(endgameCtx.eg); };

/* init */
renderOpeningList(); renderCourses(); renderRepertoire(); renderDrills(); renderStats(); renderToday(); renderEndgames();
newGame(); switchTab('today');
})();
