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
let stats = Object.assign({ games:0, wins:0, draws:0, losses:0, cls:{}, quizRight:0, quizWrong:0, puzzlesSolved:0, puzzleRating:1000, estRating:900, reviews:0, botSessions:0, botAdherence:0, assistedGames:0 }, store.get('stats', {}));
let weak = store.get('weak', null) || ChessTraining.emptyWeak();
let daily = ChessTraining.rollDaily(store.get('daily', null));
let mistakes = store.get('mistakes', []);      // {fen,san,bestSan,key,cpLoss,date,opening}
let repertoire = store.get('repertoire', []);  // opening indexes/names
let srs = store.get('srs', {});                // key -> {due,interval,ease,label,kind,ref}
let courseProgress = Object.assign(ChessCourses.emptyProgress(), store.get('courses', {}));
function saveAll(){ store.set('stats',stats); store.set('mistakes',mistakes.slice(0,200)); store.set('repertoire',repertoire); store.set('srs',srs); store.set('weak',weak); store.set('daily',daily); store.set('courses',courseProgress); }
/* Play preferences: suggestion mode (off | hints | top3) + bot pacing.
   Default is hints-only so a normal game stays unassisted until you ask. */
let playPrefs=(()=>{ const p=store.get('playPrefs',{})||{};
  return { suggestions:['off','hints','top3'].includes(p.suggestions)?p.suggestions:'hints',
           botSpeed:p.botSpeed==='fast'?'fast':'normal', sound:p.sound===true }; })();
function savePlayPrefs(){ store.set('playPrefs',playPrefs); }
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
/* One worker, prioritized queue: bot move (0) jumps ahead of queued
   suggestions (1), classification/review (2) and prefetch (3), so a stale
   analysis never delays the bot reply. Identical in-flight/queued searches
   share one promise. Running search cannot be cancelled, bounded by movetime. */
const engineQueue=[]; let engineBusy=false; const engineInflight=new Map();
function engineSearch(fen, options, priority){
  const key=fen+'|'+JSON.stringify(options||{});
  if(engineInflight.has(key)) return engineInflight.get(key);
  const promise=new Promise(resolve=>{
    const job={fen,options:options||{},priority:priority==null?2:priority,resolve,key};
    if(workerOk&&worker){ engineQueue.push(job); engineQueue.sort((a,b)=>a.priority-b.priority); pumpEngine(); }
    else setTimeout(()=>resolve(ChessEngine.search(fen,job.options)),0);
  });
  engineInflight.set(key,promise);
  promise.then(()=>engineInflight.delete(key));
  return promise;
}
function pumpEngine(){
  if(engineBusy||!engineQueue.length||!workerOk||!worker) return;
  const job=engineQueue.shift(); engineBusy=true;
  const id=++msgId;
  const done=r=>{ engineBusy=false; job.resolve(r); pumpEngine(); };
  pending[id]=d=>done(d.type==='error'?{lines:[],bestmove:null}:d);
  worker.postMessage({id,type:'search',fen:job.fen,options:job.options});
  setTimeout(()=>{ if(pending[id]){ delete pending[id]; done(ChessEngine.search(job.fen,job.options)); } },
    (job.options.movetimeMs||2000)+8000);
}

/* ---------- state ---------- */
let mode='play';                 // play | learn | quiz | puzzle | analysis(free)
let game=new Chess();
let orientation='w', playerColor='w', level=3;
let selected=null, legalCache=[], lastMove=null, hintSq=[];
let viewPly=null;                // null = live position
let classifications={};          // plyIndex -> classify result
let evalCache=store.get('evalCache',{})||{}; // fen -> analysis result, persisted LRU
let evalCacheSaveTimer=null;
function persistEvalCache(){ if(evalCacheSaveTimer) return;
  evalCacheSaveTimer=setTimeout(()=>{ evalCacheSaveTimer=null;
    const keys=Object.keys(evalCache); if(keys.length>200) keys.slice(0,keys.length-200).forEach(k=>delete evalCache[k]);
    store.set('evalCache',evalCache); },800); }
let analysisMode=false, gameOver=false, thinking=false;
let openingCtx=null;             // {op, ply, quizColor}
let botCtx=null;                 // stay-in-book bot practice session
let puzzleCtx=null;              // {pz, step}
let retryCtx=null;               // {fen,bestUci}
let endgameCtx=null;             // {eg, player, plies}
let puzzleStreak=0;
let gameGen=0;            // bumped whenever the board is replaced; stale async work checks it
let resultCounted=false;  // stats counted once per game (resign/mate/takeback-safe)
let gameAssisted=false;   // suggestions/hint shown in this game: result counts, est. rating does not move
let suggestionLines=[];   // top-3 engine lines for suggestionFen
let suggestionFen='';     // FEN the lines belong to (stale lines never render)
let suggestionsRevealed=false; // hints-only mode: revealed for the current position only
let suggestionPreviewUci=null;
let suggestionSeq=0;      // stale suggestion searches check this
let animating=false;      // a bot piece is sliding; board input is locked
let animSeq=0;
let lastEndgame=null;
const ANALYSIS={depth:3,multiPv:3,movetimeMs:1200};

function curFen(){ if(viewPly==null) return game.fen();
  const g=new Chess(game.startFen()); const h=game.history(); for(let i=0;i<viewPly;i++) g.move(h[i]); return g.fen(); }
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
    if(suggestionsVisible()&&suggestionFen===curFen()){
      const shown=suggestionPreviewUci?suggestionLines.filter(l=>l.uci===suggestionPreviewUci):suggestionLines;
      if(shown.some(l=>l.uci.slice(0,2)===sq))d.classList.add('sugFrom');
      if(shown.some(l=>l.uci.slice(2,4)===sq))d.classList.add('sugTo');
    }
    if(checkSq===sq)d.classList.add('check');
    if(targets[sq]){ const s=document.createElement('span'); s.className=targets[sq].captured?'ring':'dot'; d.appendChild(s); }
    if(cell) d.appendChild(pieceEl(cell.type,cell.color));
    if(f===files[0]){const c=document.createElement('span');c.className='coord rank';c.textContent=r;d.appendChild(c);}
    if(r===ranks[7]){const c=document.createElement('span');c.className='coord file';c.textContent=f;d.appendChild(c);}
    d.addEventListener('click',()=>onSquare(sq));
    el.appendChild(d);
  }
  renderSuggestionArrows(el);
  renderBars(g); renderMoves(); syncLearnBar();
}
/* Board coordinates in display space: x = file index left→right as shown,
   y = rank index top→bottom as shown (both honour orientation/flip). */
function squareXY(sq){
  const f=sq.charCodeAt(0)-97, r=+sq[1];
  return orientation==='w' ? {x:f,y:8-r} : {x:7-f,y:r-1};
}
const SUGGESTION_COLORS=['#81b64c','#26c2a3','#f7c631'];
function renderSuggestionArrows(el){
  if(!suggestionsVisible()||suggestionFen!==curFen()||!suggestionLines.length) return;
  const NS='http://www.w3.org/2000/svg';
  const svg=document.createElementNS(NS,'svg');
  svg.id='suggestionArrows'; svg.setAttribute('viewBox','0 0 800 800');
  svg.setAttribute('aria-hidden','true');
  const defs=document.createElementNS(NS,'defs');
  SUGGESTION_COLORS.forEach((c,i)=>{
    const marker=document.createElementNS(NS,'marker');
    marker.setAttribute('id','sugArrow'+i);
    marker.setAttribute('viewBox','0 0 10 10'); marker.setAttribute('refX','8');
    marker.setAttribute('refY','5'); marker.setAttribute('markerWidth','3.2');
    marker.setAttribute('markerHeight','3.2'); marker.setAttribute('orient','auto-start-reverse');
    const path=document.createElementNS(NS,'path');
    path.setAttribute('d','M0 0L10 5L0 10z'); path.setAttribute('fill',c);
    marker.appendChild(path); defs.appendChild(marker);
  });
  svg.appendChild(defs);
  suggestionLines.forEach((l,i)=>{
    const a=squareXY(l.uci.slice(0,2)), b=squareXY(l.uci.slice(2,4));
    const x1=a.x*100+50, y1=a.y*100+50, x2=b.x*100+50, y2=b.y*100+50;
    const dx=x2-x1, dy=y2-y1, len=Math.hypot(dx,dy)||1;
    const previewed=suggestionPreviewUci===l.uci;
    const dimmed=suggestionPreviewUci&&!previewed;
    const line=document.createElementNS(NS,'line');
    // shorten both ends so the arrowhead lands on the target square, not past it
    line.setAttribute('x1',x1+dx/len*22); line.setAttribute('y1',y1+dy/len*22);
    line.setAttribute('x2',x2-dx/len*30); line.setAttribute('y2',y2-dy/len*30);
    line.setAttribute('stroke',SUGGESTION_COLORS[i]||SUGGESTION_COLORS[2]);
    line.setAttribute('stroke-width',previewed?24:(i===0?19:14));
    line.setAttribute('stroke-linecap','round');
    line.setAttribute('opacity',dimmed?0.18:(i===0?0.92:0.72));
    line.setAttribute('marker-end','url(#sugArrow'+Math.min(i,2)+')');
    line.dataset.suggestionArrow=l.uci; line.dataset.rank=String(i+1);
    svg.appendChild(line);
  });
  el.appendChild(svg);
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
      s.onclick=()=>{ viewPly=j+1; selected=null; render(); renderSuggestionPanel(); showEvalFor(curFen()); };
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
const openingNameCache=new Map(), bookPrefixCache=new Map();
function openingForHistory(){
  const h=game.history().map(s=>s.replace(/[+#]$/,''));
  if(!h.length) return null;
  const cacheKey=h.join(' '); if(openingNameCache.has(cacheKey)) return openingNameCache.get(cacheKey);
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
  if(best){ openingNameCache.set(cacheKey,best); return best; }
  for(const [moves,eco,name] of GENERIC_OPENINGS)
    if(moves.length<=h.length && moves.every((x,i)=>x===h[i])){ const g={eco,name,_n:moves.length}; openingNameCache.set(cacheKey,g); return g; }
  openingNameCache.set(cacheKey,null); return null;
}
function isBookMove(plyIndex, san){
  const h=game.history().slice(0,plyIndex).map(s=>s.replace(/[+#]$/,''));
  const s=san.replace(/[+#]$/,'');
  const key=h.join(' ')+'|'+s;
  if(bookPrefixCache.has(key)) return bookPrefixCache.get(key);
  const v=OPENINGS_DATA.some(op=>{ const m=op.moves.map(x=>x.replace(/[+#]$/,''));
    return m.length>plyIndex && m[plyIndex]===s && h.every((x,i)=>x===m[i]); });
  if(bookPrefixCache.size>2000) bookPrefixCache.clear();
  bookPrefixCache.set(key,v); return v;
}
function updateOpeningName(){
  const op=openingForHistory();
  $('openingName').textContent = op ? op.eco+' · '+op.name : (game.history().length?'Out of book':'');
}

/* ---------- eval / classification ---------- */
function lineCpWhite(line){ if(!line) return 0;
  if(line.mateIn!=null&&line.mateIn!==0) return line.mateIn>0?1500-Math.abs(line.mateIn)*10:-1500+Math.abs(line.mateIn)*10;
  return line.scoreCp||0; }
async function analyze(fen, priority){
  if(evalCache[fen]){ const r=evalCache[fen]; delete evalCache[fen]; evalCache[fen]=r; return r; }
  const r=await engineSearch(fen, ANALYSIS, priority==null?2:priority);
  if(r&&r.lines&&r.lines.length){ evalCache[fen]=r; persistEvalCache(); }
  return r;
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
/* ---------- bot pacing + piece animation ----------
   Bot moves used to land instantly. Now the bot "thinks" for a short
   human beat (scaled by level, minus however long the engine already
   spent searching), then the piece slides fast (~200ms). Fast speed
   shrinks both. Reduced-motion users get no slide and a minimal beat. */
function reducedMotion(){
  try{ return !!(window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches); }
  catch(e){ return false; }
}
function botDelayMs(skill){
  const lvl=Math.max(1,Math.min(10,skill||level||3));
  if(reducedMotion()) return playPrefs.botSpeed==='fast'?60:140;
  if(playPrefs.botSpeed==='fast') return Math.round(140+lvl*8+Math.random()*60);       // ~150–280ms
  return Math.min(900,Math.round(420+lvl*35+Math.random()*180));                        // ~455–900ms
}
function animMs(){
  if(reducedMotion()) return 0;
  return playPrefs.botSpeed==='fast'?160:220;
}
const sleepMs=ms=>new Promise(r=>setTimeout(r,Math.max(0,ms)));
/* Wait out the pacing beat. `alreadyMs` is time the engine already spent
   searching, so search + beat together land in the target window. */
async function botPace(skill,alreadyMs){
  const target=botDelayMs(skill);
  const wait=Math.max(0,target-(alreadyMs||0));
  document.body.dataset.lastBotDelayMs=String(target);
  document.body.dataset.lastBotWaitMs=String(Math.round(wait));
  if(wait) await sleepMs(wait);
  return target;
}
/* Slide the just-played move's piece from→to. Call AFTER game.move()+render():
   the destination piece is hidden while a clone flies over the board.
   Castling slides king + rook together; promotion slides the pawn and the
   promoted piece appears on landing; captures slide over the captured square. */
async function animateMove(mv){
  const dur=animMs();
  document.body.dataset.lastAnimMs=String(dur);
  if(!mv||!dur||typeof document==='undefined') return;
  const board=$('board'); if(!board) return;
  const seq=++animSeq; animating=true;
  const flights=[{from:mv.from,to:mv.to,type:mv.promotion?'p':mv.piece,color:mv.color}];
  if(mv.flags==='k'||mv.flags==='q'){ // castling: rook hops over the king
    const rank=mv.color==='w'?'1':'8';
    flights.push(mv.flags==='k'
      ? {from:'h'+rank,to:'f'+rank,type:'r',color:mv.color}
      : {from:'a'+rank,to:'d'+rank,type:'r',color:mv.color});
  }
  const hidden=[];
  const overlays=flights.map(fl=>{
    const dest=board.querySelector('[data-square="'+fl.to+'"] .piece');
    if(dest){ dest.classList.add('animHidden'); hidden.push(dest); }
    const a=squareXY(fl.from), b=squareXY(fl.to);
    const wrap=document.createElement('div');
    wrap.className='flyingPiece'; wrap.dataset.flying=fl.from+fl.to;
    wrap.style.left=(a.x*12.5)+'%'; wrap.style.top=(a.y*12.5)+'%';
    wrap.appendChild(pieceEl(fl.type,fl.color));
    board.appendChild(wrap);
    return {wrap,dx:(b.x-a.x)*100,dy:(b.y-a.y)*100};
  });
  try{
    await Promise.all(overlays.map(o=>{
      if(o.wrap.animate){
        const anim=o.wrap.animate(
          [{transform:'translate(0%,0%)'},{transform:'translate('+o.dx+'%,'+o.dy+'%)'}],
          {duration:dur,easing:'ease-out',fill:'forwards'});
        return anim.finished.catch(()=>{});
      }
      o.wrap.style.transform='translate('+o.dx+'%,'+o.dy+'%)';
      return sleepMs(dur);
    }));
  }catch(e){ /* animation is decoration; never break the game for it */ }
  overlays.forEach(o=>o.wrap.remove());
  hidden.forEach(p=>p.classList.remove('animHidden'));
  if(seq===animSeq) animating=false;
}

/* ---------- suggestions: top-3 moves ----------
   Modes: off (nothing), hints (top 3 only when you press Hint, for that
   position), top3 (always on your turn). Also live in analysis mode.
   Showing suggestions in a real game marks it assisted: the result still
   counts in W/D/L and the daily plan, but estimated rating does not move. */
function suggestionsContext(){
  if(mode!=='play'||retryCtx) return false;
  if(analysisMode) return viewPly==null;
  return !gameOver&&viewPly==null&&game.turn()===playerColor;
}
function suggestionsVisible(){
  if(playPrefs.suggestions==='off'||!suggestionsContext()) return false;
  return playPrefs.suggestions==='top3'||suggestionsRevealed;
}
function markAssisted(){
  if(mode!=='play'||gameOver||resultCounted) return;
  if(!gameAssisted){ gameAssisted=true; renderSuggestionPanel(); }
}
function clearSuggestions(){
  suggestionLines=[]; suggestionFen=''; suggestionPreviewUci=null; suggestionsRevealed=false;
  renderSuggestionPanel();
}
function suggestionLabel(line,rank,fen){
  const mover=fen.split(' ')[1]==='b'?'b':'w', sign=mover==='w'?1:-1;
  const ply=game.history().length;
  const isBook=game.startFen()===new Chess().fen()&&isBookMove(ply,line.san);
  if(rank===0&&isBook) return Classify.LABELS.book;
  if(rank===0) return Classify.LABELS.best;
  const bestCp=sign*lineCpWhite(suggestionLines[0]);
  const cp=sign*lineCpWhite(line);
  const c=Classify.classify({cpBefore:bestCp,cpAfter:cp,isBest:false,isBook});
  return c;
}
function evalTextFor(line){
  if(line.mateIn) return (line.mateIn>0?'M':'-M')+Math.abs(line.mateIn);
  const cp=lineCpWhite(line);
  return (cp>=0?'+':'')+(cp/100).toFixed(2);
}
function renderSuggestionPanel(){
  const box=$('suggestions'); if(!box) return;
  const show=suggestionsVisible();
  box.classList.toggle('hidden',!show);
  const badge=$('suggestionAssisted');
  if(badge) badge.classList.toggle('hidden',!(gameAssisted&&mode==='play'));
  if(!show){ const list=$('suggestionList'); if(list) list.innerHTML=''; return; }
  const status=$('suggestionStatus'), list=$('suggestionList');
  const fen=curFen();
  if(suggestionFen!==fen||!suggestionLines.length){
    status.textContent='Finding top moves…';
    list.innerHTML='';
    return;
  }
  status.textContent=(analysisMode?'Analysis — ':'')+
    'Eval is from White\u2019s side. Tap a card to preview its line, ▶ Play to move it.'+
    (gameAssisted&&!analysisMode?' Assisted game: result counts, estimated rating won\u2019t move; daily plan still counts.':'');
  list.innerHTML='';
  suggestionLines.slice(0,3).forEach((l,i)=>{
    const lab=suggestionLabel(l,i,fen);
    const card=document.createElement('button');
    card.type='button'; card.className='suggestionCard'+(suggestionPreviewUci===l.uci?' preview':'');
    card.dataset.suggestionUci=l.uci; card.dataset.rank=String(i+1);
    card.style.setProperty('--sug-color',SUGGESTION_COLORS[i]);
    card.setAttribute('aria-label','Suggestion '+(i+1)+': '+l.san+', eval '+evalTextFor(l)+', '+lab.label+'. Tap to preview, play button to move.');
    card.innerHTML='<span class="suggestionRank">'+(i+1)+'</span>'+
      '<span class="suggestionMain"><span class="suggestionTop">'+
      '<span class="suggestionSan">'+esc(l.san)+'</span>'+
      '<span class="suggestionEval">'+evalTextFor(l)+'</span>'+
      '<span class="suggestionLabel" style="color:'+lab.color+'">'+lab.icon+' '+lab.label+'</span></span>'+
      '<span class="suggestionLine">'+esc((l.pvSan||[]).slice(0,7).join(' '))+'</span></span>'+
      '<span class="suggestionPlay" data-play-suggestion="'+l.uci+'">▶ Play</span>';
    const preview=()=>{ if(suggestionPreviewUci!==l.uci){ suggestionPreviewUci=l.uci; render(); renderSuggestionPanel(); } };
    card.addEventListener('mouseenter',preview);
    card.addEventListener('focus',preview);
    card.addEventListener('click',async e=>{
      const play=e.target.closest&&e.target.closest('[data-play-suggestion]');
      if(play){ e.stopPropagation(); await playSuggestion(l.uci); return; }
      suggestionPreviewUci=l.uci; markAssisted(); render(); renderSuggestionPanel();
      status.textContent='Preview '+(i+1)+'. '+l.san+' ('+evalTextFor(l)+', '+lab.label+'): '+
        (l.pvSan||[]).slice(0,8).join(' ')+' — tap ▶ Play to move it.';
    });
    list.appendChild(card);
  });
}
async function refreshSuggestions(){
  const seq=++suggestionSeq;
  if(!suggestionsVisible()){ renderSuggestionPanel(); return; }
  const fen=curFen(), gen=gameGen;
  if(suggestionFen===fen&&suggestionLines.length){ renderSuggestionPanel(); render(); return; }
  renderSuggestionPanel();
  const r=await analyze(fen,1);
  if(seq!==suggestionSeq||gen!==gameGen||curFen()!==fen||!suggestionsVisible()) return;
  suggestionLines=(r.lines||[]).slice(0,3);
  suggestionFen=fen; suggestionPreviewUci=null;
  markAssisted(); // no-op after the result is counted / in pure analysis of a finished game
  renderSuggestionPanel(); render();
}
async function playSuggestion(uci){
  if(animating||thinking||!suggestionsVisible()) return;
  if(suggestionFen!==curFen()) return;
  markAssisted();
  suggestionPreviewUci=null;
  await doHumanMove(uci);
}
function sacrificeCp(gBefore, mv){
  // material mover is down after move vs before, if opponent can recapture profitably (simple: moved piece value - captured value when destination attacked)
  const after=new Chess(gBefore.fen()); const m=after.move(mv.uci||mv.san); if(!m) return 0;
  const oppMoves=after.moves({verbose:true}).filter(x=>x.to===m.to&&x.captured);
  if(!oppMoves.length) return 0;
  return Math.max(0,(VAL[m.piece]||0)-(VAL[m.captured]||0));
}
async function classifyMove(plyIndex, fenBefore, mv){
  const mover = fenBefore.split(' ')[1]==='b'?'b':'w';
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
    isBook:fenBefore===new Chess().fen()||plyIndex>0&&game.startFen()===new Chess().fen()?isBookMove(plyIndex,mv.san):false,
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
  if(animating) return false; // bot piece still sliding — no input race
  if(mode==='quiz') return openingCtx && game.turn()===openingCtx.quizColor;
  if(mode==='puzzle') return !!puzzleCtx && puzzleCtx.ready!==false;
  if(mode==='endgame') return !!endgameCtx && game.turn()===endgameCtx.player;
  if(mode==='bot') return !!botCtx && !botCtx.paused && game.turn()===botCtx.playerColor;
  if(mode==='learn') return !!openingCtx && openingCtx.ply<openingCtx.op.moves.length &&
    OpeningPractice.plyColor(openingCtx.ply)===(openingCtx.op.color||'w');
  if(analysisMode) return true;
  return mode==='play' && !gameOver && game.turn()===playerColor;
}
async function onSquare(sq){
  if(animating) return;
  if(thinking||viewPly!=null&&mode==='play'&&!analysisMode){ if(viewPly!=null){viewPly=null;render(); refreshSuggestions();} }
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
  const cancel=document.createElement('button'); cancel.textContent='✕'; cancel.setAttribute('aria-label','Cancel promotion');
  cancel.onclick=()=>{ box.classList.add('hidden'); selected=null; legalCache=[]; render(); }; box.appendChild(cancel);
}
async function doHumanMove(uci){
  selected=null; legalCache=[]; hintSq=[]; viewPly=null;
  if(mode==='quiz') return quizMove(uci);
  if(mode==='bot') return botPlayerMove(uci);
  if(mode==='learn') return learnGuess(uci);
  if(mode==='puzzle') return puzzleMove(uci);
  if(mode==='endgame') return endgameMove(uci);
  if(retryCtx) return retryMove(uci);
  const fenBefore=game.fen(), ply=game.history().length;
  const mv=game.move(uci); if(!mv) return;
  playSound(game.inCheck()?'check':mv.captured?'capture':'move');
  clearSuggestions();
  lastMove=mv; render(); setStatus();
  const gen=gameGen;
  classifyMove(ply,fenBefore,mv).then(c=>{ if(gen!==gameGen)return; showClassification(c,mv.san); renderMoves(); recordClass(c,fenBefore,mv,ply); });
  showEvalFor(game.fen());
  if(checkEnd()){ refreshSuggestions(); return; }
  if(mode==='play'&&!analysisMode) await aiMove();
  refreshSuggestions();
}
function recordClass(c,fenBefore,mv,plyArg){
  stats.cls[c.key]=(stats.cls[c.key]||0)+1;
  const ply=plyArg!=null?plyArg:game.history().length-1;
  ChessTraining.recordWeak(weak,{phase:ChessTraining.phaseOf(fenBefore,ply),bad:['mistake','blunder','miss'].includes(c.key)});
  if(['mistake','blunder','miss'].includes(c.key)){
    mistakes.unshift({fen:fenBefore,san:mv.san,bestSan:c.bestSan,bestUci:c.bestUci,key:c.key,cpLoss:c.cpLoss,date:Date.now()});
    srsAdd('mistake:'+fenBefore,'Retry: '+mv.san+' was a '+c.label,'mistake',fenBefore,false);
  }
  saveAll();
}
async function aiMove(){
  if(game.isGameOver()) return;
  thinking=true; setStatus('Engine thinking…'); renderSuggestionPanel();
  const gen=gameGen, fenBefore=game.fen(), ply=game.history().length;
  const started=Date.now();
  const r=await engineSearch(fenBefore,{skill:level},0);
  if(gen!==gameGen||game.fen()!==fenBefore){ thinking=false; return; }
  await botPace(level,Date.now()-started);
  if(gen!==gameGen||game.fen()!==fenBefore){ thinking=false; return; }
  thinking=false;
  if(!r.bestmove){ checkEnd(); return; }
  const mv=game.move(r.bestmove); lastMove=mv; playSound(game.inCheck()?'check':mv.captured?'capture':'move'); render(); setStatus();
  classifyMove(ply,fenBefore,mv).then(()=>renderMoves());
  showEvalFor(game.fen());
  await animateMove(mv);
  checkEnd();
}
function setStatus(msg){
  if(msg){ $('gameStatus').textContent=msg; return; }
  if(game.isCheckmate()) $('gameStatus').textContent='Checkmate — '+(game.turn()==='w'?'Black':'White')+' wins.';
  else if(game.isStalemate()) $('gameStatus').textContent='Stalemate — draw.';
  else if(game.isDraw()) $('gameStatus').textContent='Draw.';
  else $('gameStatus').textContent=(game.turn()==='w'?'White':'Black')+' to move'+(game.inCheck()?' — check!':'')+'.';
}
function countResult(res){
  if(resultCounted) return;
  resultCounted=true; stats.games++;
  if(gameAssisted) stats.assistedGames=(stats.assistedGames||0)+1;
  if(res==='1/2-1/2') stats.draws++;
  else if((res==='1-0')===(playerColor==='w')){
    stats.wins++;
    if(!gameAssisted) stats.estRating=Math.min(2600,stats.estRating+12);
  } else {
    stats.losses++;
    if(!gameAssisted) stats.estRating=Math.max(300,stats.estRating-12);
  }
  saveAll(); renderStats();
}
function checkEnd(){
  if(!game.isGameOver()) return false;
  gameOver=true; setStatus();
  if(mode==='play'){
    countResult(game.result());
    if(gameAssisted) $('gameStatus').textContent+=' Assisted game — estimated rating unchanged.';
  }
  return true;
}
function newGame(){
  gameGen++; thinking=false; animating=false; resultCounted=false; gameAssisted=false;
  mode='play'; analysisMode=false; $('btnAnalysis').textContent='🔬 Analysis: off';
  game=new Chess(); classifications={}; lastMove=null; selected=null; viewPly=null; gameOver=false; openingCtx=puzzleCtx=retryCtx=botCtx=null;
  clearSuggestions();
  const c=$('colorSel').value;
  playerColor = c==='random' ? (Math.random()<.5?'w':'b') : c;
  orientation=playerColor;
  $('lastClass').textContent=''; $('reviewOut').innerHTML='';
  render(); setStatus(); showEvalFor(game.fen());
  if(playerColor==='b') aiMove().then(()=>refreshSuggestions());
  else refreshSuggestions();
}

/* ---------- review ---------- */
async function reviewGame(){
  const h=game.history({verbose:true});
  if(!h.length){ $('reviewOut').innerHTML='<p class="muted">Play some moves first.</p>'; return; }
  $('reviewOut').innerHTML='<p>Analyzing '+h.length+' moves…</p>';
  const g=new Chess(game.startFen()); const losses={w:[],b:[]}; const counts={}; const keyMoments=[];
  for(let i=0;i<h.length;i++){
    const fenBefore=g.fen(); const mv=g.move(h[i].uci); if(!mv) break;
    const c=await classifyMove(i,fenBefore,mv);
    counts[c.key]=(counts[c.key]||0)+1;
    losses[mv.color].push(c.winLoss);
    if(['inaccuracy','mistake','blunder','miss','brilliant','great'].includes(c.key))
      keyMoments.push({ply:i,san:mv.san,c,fen:fenBefore});
    $('reviewOut').innerHTML='<p>Analyzing… '+(i+1)+'/'+h.length+'</p>';
  }
  stats.reviews++; saveAll();
  completePlan('game');
  const myBlunders=keyMoments.filter(km=>h[km.ply].color===playerColor&&km.c.key==='blunder').length;
  const accW=Classify.accuracyFromWinLosses(losses.w), accB=Classify.accuracyFromWinLosses(losses.b);
  const order=['brilliant','great','best','excellent','good','book','inaccuracy','miss','mistake','blunder'];
  let html='<h3>Game review</h3><p>Accuracy — White <b>'+accW+'%</b> · Black <b>'+accB+'%</b></p><table class="stats">';
  order.forEach(k=>{ if(counts[k]) html+='<tr><td style="color:'+Classify.LABELS[k].color+'">'+Classify.LABELS[k].icon+' '+Classify.LABELS[k].label+'</td><td>'+counts[k]+'</td></tr>'; });
  html+='</table>';
  if(keyMoments.length){ html+='<h4>Key moments (tap to view / retry)</h4>';
    keyMoments.forEach((km,idx)=>{ const why=ChessTraining.explainMove(Chess,km.fen,{san:km.san,uci:h[km.ply].uci},km.c);
      html+='<div class="keyMoment" data-km="'+idx+'"><span style="color:'+km.c.color+'">'+km.c.icon+' '+(h[km.ply].moveNumber||Math.floor(km.ply/2)+1)+(h[km.ply].color==='b'?'… ':' ')+km.san+' — '+km.c.label+'</span>'+
      (km.c.bestSan&&km.c.cpLoss>30?' <span class="muted">best: '+km.c.bestSan+'</span>':'')+
      (why?'<div class="muted small">Why: '+why+'</div>':'')+'</div>'; });
  }
  html+=deviationReviewHtml(h);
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
    } else { viewPly=km.ply+1; render(); renderSuggestionPanel(); }
  });
  const devBtn=document.querySelector('[data-dev-drill]');
  if(devBtn) devBtn.onclick=()=>{
    const d=JSON.parse(devBtn.dataset.devDrill);
    const g2=new Chess(); for(let i=0;i<d.ply;i++) g2.move(h[i].uci);
    const bookMv=g2.moves({verbose:true}).find(m=>OpeningPractice.norm(m.san)===d.book);
    retryCtx={fen:g2.fen(),bestUci:bookMv?bookMv.uci:null,bestSan:d.book};
    game=new Chess(g2.fen()); mode='play'; analysisMode=true; viewPly=null; lastMove=null;
    orientation=game.turn(); render();
    $('gameStatus').textContent='Deviation drill: find your book move ('+d.label+' '+d.book+') instead of '+d.played+'.';
    scrollBoardIntoView();
  };
  renderMoves(); renderStats();
}
/* First-deviation review vs adopted course + repertoire (ChessTempo /
 * Chess.com Course Check pattern): where did this game leave my lines? */
function repertoireLines(playerCol){
  const lines=[];
  const nc=nextCourseForToday();
  if(nc.course) for(const hit of ChessCourses.allLessons(nc.course))
    lines.push({name:hit.unit.title+' — '+hit.lesson.title,family:hit.unit.family,
      color:hit.lesson.color,moves:hit.lesson.moves,ideas:hit.lesson.intro,
      goal:hit.lesson.goal,checkpoints:hit.lesson.checkpoints,lessonId:hit.lesson.id,kind:hit.lesson.kind});
  for(const name of repertoire){ const op=OPENINGS_DATA.find(o=>o.name===name);
    if(op) lines.push({name:op.name,family:op.family,color:playerCol,moves:op.moves,ideas:op.ideas}); }
  return lines;
}
function deviationReviewHtml(h){
  if(game.startFen()!==new Chess().fen()) return '';
  const lines=repertoireLines(playerColor).filter(l=>l.color===playerColor);
  if(!lines.length) return '';
  const rep=OpeningPractice.deviationReport(lines,h.map(m=>m.san),playerColor);
  let html='<h4>📖 Repertoire check</h4>';
  if(!rep.firstDeviation){
    html+='<p>Stayed in your lines for '+rep.inBookPlies+' plies — adherence '+rep.adherencePct+'%. '+
      (rep.inBookPlies>=h.length?'Whole game in book.':'Book ended; from there it was middlegame play.')+'</p>';
    return html;
  }
  const d=rep.firstDeviation;
  const line=lines.find(l=>d.lineNames.includes(l.name));
  html+='<p>Adherence <b>'+rep.adherencePct+'%</b> ('+rep.playerBookMoves+'/'+rep.playerMovesInBookWindow+
    ' of your moves in book). First deviation: <b>'+d.label+' '+esc(d.played)+'</b> — '+
    (d.byPlayer?'you left your repertoire':'your opponent left your lines')+
    '; book move'+(d.book.length>1?'s':'')+': <b>'+d.book.map(esc).join(' / ')+'</b>'+
    (d.lineNames.length?' <span class="muted">('+esc(d.lineNames[0])+')</span>':'')+'.</p>';
  const why=line?OpeningPractice.whyBookMove(line,d.ply):'';
  if(why) html+='<p class="muted small">Why: '+esc(why)+'</p>';
  if(d.byPlayer) html+='<div class="row wrap"><button data-dev-drill="'+
    esc(JSON.stringify({ply:d.ply,book:d.book[0],played:d.played,label:d.label}))+
    '">🔁 Drill this deviation</button></div>';
  else html+='<p class="muted small">Opponent sideline not in your lines — play the plan (centre, development, castle), then add an answer if you meet it again.</p>';
  return html;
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
function syncLearnBar(){ const bar=$('learnBar'); if(bar) bar.classList.toggle('hidden',!(mode==='learn'||mode==='quiz'||mode==='bot')); }
function scrollBoardIntoView(){ const b=$('boardWrap'); if(b&&b.scrollIntoView) b.scrollIntoView({block:'start'}); }
function startLearn(op,courseRef){
  gameGen++; animating=false; clearSuggestions();
  mode='learn'; botCtx=null;
  openingCtx={op,ply:0,quizColor:null,course:courseRef||null,mistakes:0,guessed:0,revealed:0};
  game=new Chess(); classifications={}; viewPly=null; orientation=op.color||'w'; lastMove=null;
  render(); scrollBoardIntoView();
  setOpStatus('Learn: '+op.name+'. '+(courseRef?checkpointText(courseRef.lesson,0):'Ideas: '+op.ideas)+
    ' Guess your side\'s next move on the board before revealing (active recall), or Step ▶ to reveal.');
  if(courseRef){ courseProgress=ChessCourses.markLearned(courseProgress,courseRef.lesson.id); saveAll(); renderCourses(); }
}
async function learnGuess(uci){
  const op=openingCtx.op, expected=op.moves[openingCtx.ply];
  const probe=new Chess(game.fen()); const mv=probe.move(uci);
  if(mv && OpeningPractice.norm(mv.san)===OpeningPractice.norm(expected)){
    openingCtx.guessed++; learnStep(1);
    setOpStatus('✅ Guessed '+mv.san+' — '+$('opStatus').textContent);
    // auto-play opponent reply so the next guess is yours again (paced + animated)
    if(openingCtx.ply<op.moves.length && OpeningPractice.plyColor(openingCtx.ply)!==(op.color||'w')){
      const ctx=openingCtx, plyAt=openingCtx.ply, gen=gameGen;
      animating=true; // lock input while the reply is on its way
      await botPace(level,0);
      animating=false;
      if(gen!==gameGen||openingCtx!==ctx||openingCtx.ply!==plyAt||mode!=='learn') return;
      learnStep(1); setOpStatus('✅ Guessed '+mv.san+'. '+$('opStatus').textContent);
      await animateMove(lastMove);
    }
  } else {
    openingCtx.mistakes++;
    const line=openingCtx.course?openingCtx.course.lesson:op;
    setOpStatus('❌ Not the book move. '+OpeningPractice.planPrompt(
      {checkpoints:line.checkpoints,goal:line.goal,ideas:op.ideas},openingCtx.ply)+
      ' Try again or Step ▶ to reveal.');
    ChessTraining.recordWeak(weak,{openingFamily:op.family,bad:true}); saveAll();
  }
}
function learnStep(dir){
  if(!openingCtx) return;
  const op=openingCtx.op;
  if(dir>0 && openingCtx.ply<op.moves.length &&
     OpeningPractice.plyColor(openingCtx.ply)===(op.color||'w')) openingCtx.revealed++;
  openingCtx.ply=Math.max(0,Math.min(op.moves.length,openingCtx.ply+dir));
  game=new Chess(); lastMove=null;
  for(let i=0;i<openingCtx.ply;i++) lastMove=game.move(op.moves[i]);
  render(); showEvalFor(game.fen());
  const cp=openingCtx.course?checkpointText(openingCtx.course.lesson,openingCtx.ply):'';
  const myTurn=openingCtx.ply<op.moves.length &&
    OpeningPractice.plyColor(openingCtx.ply)===(op.color||'w');
  setOpStatus('Move '+openingCtx.ply+'/'+op.moves.length+
    (openingCtx.ply>=op.moves.length?' — line complete. Now quiz it or play it vs the bot! Guessed '+openingCtx.guessed+', revealed '+openingCtx.revealed+'.'
      :myTurn?' — your guess: play the book move on the board (Step ▶ reveals).'
      :' — next: '+op.moves[openingCtx.ply])+
    (cp?' '+cp:''));
  if(openingCtx.course&&openingCtx.ply>=op.moves.length){
    courseProgress=ChessCourses.markLearned(courseProgress,openingCtx.course.lesson.id); saveAll(); }
}
function startQuiz(op,color,courseRef){
  gameGen++; animating=false; clearSuggestions();
  mode='quiz'; openingCtx={op,ply:0,quizColor:color,course:courseRef||null,mistakes:0};
  game=new Chess(); classifications={}; viewPly=null; orientation=color; lastMove=null;
  render(); scrollBoardIntoView();
  setOpStatus('Quiz as '+(color==='w'?'White':'Black')+': play the book moves of '+op.name+'.'+
    (courseRef?' Pass with at most 2 wrong moves to unlock the next lesson. Goal: '+courseRef.lesson.goal:''));
  if(game.turn()!==color) quizOpponent();
}
async function quizOpponent(){
  const ctx=openingCtx; if(!ctx) return;
  const op=ctx.op, gen=gameGen, plyAt=ctx.ply;
  if(ctx.ply>=op.moves.length) return quizDone(true);
  animating=true;
  await botPace(level,0);
  animating=false;
  if(gen!==gameGen||openingCtx!==ctx||ctx.ply!==plyAt||mode!=='quiz') return;
  lastMove=game.move(op.moves[ctx.ply++]); render();
  await animateMove(lastMove);
  if(ctx.ply>=op.moves.length) quizDone(true);
}
async function quizMove(uci){
  const op=openingCtx.op, expected=op.moves[openingCtx.ply];
  const probe=new Chess(game.fen()); const mv=probe.move(uci);
  if(mv && mv.san.replace(/[+#]$/,'')===expected.replace(/[+#]$/,'')){
    lastMove=game.move(uci); openingCtx.ply++; stats.quizRight++; ChessTraining.recordWeak(weak,{theme:null,openingFamily:op.family,bad:false});
    setOpStatus('✅ '+mv.san+' — correct book move ('+openingCtx.ply+'/'+op.moves.length+').');
    render();
    if(openingCtx.ply>=op.moves.length) quizDone(true);
    else quizOpponent();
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
      setOpStatus('🎉 Passed ('+(ctx.mistakes||0)+' wrong) — '+ctx.course.lesson.title+' mastered. Review in '+OpeningPractice.formatInterval(res.state.intervalDays)+'.'+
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

/* ---------- play opening vs bot: stay in book ----------
 * Chess.com Practice / repertoire-trainer pattern: bot plays book
 * replies + sidelines/traps from the same course unit (occasionally
 * leaves book like a real opponent); the moment you deviate, play
 * pauses with the book move + why, retry-from-deviation or continue. */
function botLines(op,courseRef){
  const lines=[];
  if(courseRef){
    for(const lesson of courseRef.unit.lessons)
      lines.push({name:courseRef.unit.title+' — '+lesson.title,family:courseRef.unit.family,
        color:lesson.color,moves:lesson.moves,ideas:lesson.intro,goal:lesson.goal,
        checkpoints:lesson.checkpoints,lessonId:lesson.id,kind:lesson.kind});
  }
  lines.push({name:op.name,family:op.family,color:op.color||'w',moves:op.moves,ideas:op.ideas,
    goal:courseRef?courseRef.lesson.goal:'',checkpoints:courseRef?courseRef.lesson.checkpoints:null,
    lessonId:courseRef?courseRef.lesson.id:null,kind:'main'});
  // same-family dataset lines give the bot realistic sidelines
  for(const o of OPENINGS_DATA)
    if(o.family===op.family && o.name!==op.name)
      lines.push({name:o.name,family:o.family,color:op.color||'w',moves:o.moves,ideas:o.ideas});
  return lines;
}
function startBotOpening(op,courseRef){
  gameGen++; animating=false; clearSuggestions();
  mode='bot'; analysisMode=false; gameOver=false;
  const playerColor=op.color||'w';
  const lines=botLines(op,courseRef);
  botCtx={op,course:courseRef||null,playerColor,lines,tree:OpeningPractice.buildTree(lines),
    mainLine:lines.find(l=>l.moves.join(' ')===op.moves.join(' '))||lines[0],
    deviations:[],bookMoves:0,playerMoves:0,paused:false,offBook:false,finished:false,
    startFen:new Chess().fen()};
  openingCtx={op,ply:0,quizColor:playerColor,course:courseRef||null,mistakes:0};
  game=new Chess(); classifications={}; viewPly=null; orientation=playerColor; lastMove=null;
  selected=null; legalCache=[];
  $('botActions').innerHTML='';
  render(); scrollBoardIntoView(); syncLearnBar();
  setOpStatus('🤖 Stay in book: '+op.name+' as '+(playerColor==='w'?'White':'Black')+
    ' vs level '+level+' bot. Goal: follow your repertoire — bot plays book replies, sidelines and traps, and sometimes leaves book. '+
    (courseRef?'Goal: '+courseRef.lesson.goal:'Ideas: '+op.ideas));
  if(game.turn()!==playerColor) botReply();
}
function botStatus(extra){
  const b=botCtx; if(!b) return;
  const pct=b.playerMoves?Math.round(b.bookMoves/b.playerMoves*100):100;
  setOpStatus((extra?extra+' ':'')+'Adherence '+pct+'% ('+b.bookMoves+'/'+b.playerMoves+
    ' book moves'+(b.deviations.length?', '+b.deviations.length+' deviation(s)':'')+').');
}
async function botReply(){
  const b=botCtx; if(!b||b.paused||b.finished||game.isGameOver()) return;
  const prefix=game.history();
  let san=null, kind='engine';
  if(!b.offBook){
    const mainSan=b.mainLine.moves[prefix.length];
    const choice=OpeningPractice.chooseBotReply(b.tree,prefix,{mainSan});
    if(choice.kind==='offbook'){
      b.offBook=true;
      botStatus('⚠ Bot left your book on '+OpeningPractice.moveLabel(prefix.length)+
        ' — like a real opponent. No book move now: play the plan (centre, development, castle; '+
        (b.course?b.course.unit.breaks[0]:'your pawn break')+').');
    } else if(choice.san){
      san=choice.san; kind=choice.kind;
    } else {
      // book exhausted: continue as a normal engine game from here
      b.offBook=true;
      botStatus('📖 Book complete — you stayed in your lines. Playing on vs the engine; finish or review adherence.');
    }
  }
  const gen=gameGen, fenAt=game.fen();
  if(!san){
    thinking=true;
    const started=Date.now();
    const r=await engineSearch(fenAt,{skill:level});
    if(!botCtx||botCtx!==b||gen!==gameGen||game.fen()!==fenAt){ thinking=false; return; }
    await botPace(level,Date.now()-started);
    thinking=false;
    if(!botCtx||botCtx!==b||gen!==gameGen||game.fen()!==fenAt) return;
    san=r.bestmove; // uci
    const mv=game.move(san); if(!mv) return finishBotSession('game over');
    lastMove=mv; render(); showEvalFor(game.fen());
    await animateMove(mv);
  } else {
    animating=true;
    await botPace(level,0);
    animating=false;
    if(!botCtx||botCtx!==b||gen!==gameGen||game.fen()!==fenAt) return;
    const mv=game.move(san); if(!mv){ b.offBook=true; return botReply(); }
    lastMove=mv; render(); showEvalFor(game.fen());
    await animateMove(mv);
    if(kind==='sideline') botStatus('Bot played a sideline: '+mv.san+'. Find your book reply.');
  }
  if(game.isGameOver()) finishBotSession('game over');
  else if(!b.offBook && game.history().length>=30) finishBotSession('opening complete (15 moves)');
}
async function botPlayerMove(uci){
  const b=botCtx; if(!b||b.paused) return;
  const prefix=game.history(), ply=prefix.length;
  const probe=new Chess(game.fen()); const mv=probe.move(uci); if(!mv) return;
  b.playerMoves++;
  if(!b.offBook){
    const conts=OpeningPractice.continuations(b.tree,prefix);
    if(conts.length && !conts.some(c=>OpeningPractice.norm(c.san)===OpeningPractice.norm(mv.san))){
      // deviation: pause BEFORE playing it, teach, offer retry/continue
      b.paused=true;
      const book=conts.map(c=>c.san);
      const why=OpeningPractice.whyBookMove(b.mainLine,ply);
      b.deviations.push({ply,label:OpeningPractice.moveLabel(ply),played:mv.san,book});
      ChessTraining.recordWeak(weak,{openingFamily:b.op.family,bad:true});
      if(b.course) srsAdd('course:'+b.course.lesson.id,
        'Course review: '+b.course.unit.title+' — '+b.course.lesson.title,'course',b.course.lesson.id,false);
      saveAll(); renderDrills();
      botStatus('❌ Deviation on '+OpeningPractice.moveLabel(ply)+' '+mv.san+
        ' — your book move'+(book.length>1?'s are':' is')+' '+book.join(' / ')+'.'+(why?' Why: '+why:''));
      $('botActions').innerHTML=
        '<button id="botRetry" class="primary">↩ Retry from deviation</button>'+
        '<button id="botPlayBook">▶ Play book move '+esc(book[0])+'</button>'+
        '<button id="botContinue">Continue anyway</button>'+
        '<button id="botFinish">Finish & score</button>';
      $('botRetry').onclick=()=>{ b.paused=false; b.playerMoves--; $('botActions').innerHTML='';
        botStatus('Retry: find '+book[0]+' here.'); render(); };
      $('botPlayBook').onclick=async()=>{ b.paused=false; b.playerMoves--; $('botActions').innerHTML='';
        const bm=game.moves({verbose:true}).find(m=>OpeningPractice.norm(m.san)===OpeningPractice.norm(book[0]));
        if(bm) await botPlayerMove(bm.uci); };
      $('botContinue').onclick=async()=>{ b.paused=false; b.offBook=true; $('botActions').innerHTML='';
        lastMove=game.move(uci); render(); botStatus('Continuing off-book — play the plan, review after.');
        if(game.isGameOver()) finishBotSession('game over'); else await botReply(); };
      $('botFinish').onclick=()=>finishBotSession('stopped at deviation');
      render();
      return;
    }
    if(conts.length) b.bookMoves++;
    else b.offBook=true; // book exhausted on our move too
  }
  lastMove=game.move(uci); render(); showEvalFor(game.fen());
  ChessTraining.recordWeak(weak,{openingFamily:b.op.family,bad:false});
  if(game.isGameOver()) return finishBotSession('game over');
  if(!b.offBook && game.history().length>=b.mainLine.moves.length &&
     !OpeningPractice.continuations(b.tree,game.history()).length)
    return finishBotSession('line complete');
  botStatus('✅ Book move '+mv.san+'.');
  await botReply();
}
function finishBotSession(reason){
  const b=botCtx; if(!b||b.finished) return;
  b.finished=true; b.paused=false;
  const pct=b.playerMoves?Math.round(b.bookMoves/b.playerMoves*100):100;
  stats.botSessions=(stats.botSessions||0)+1;
  stats.botAdherence=(stats.botAdherence||0)+pct;
  if(b.course && pct>=80 && !b.deviations.length)
    srsAdd('course:'+b.course.lesson.id,'Course review: '+b.course.unit.title+' — '+b.course.lesson.title,'course',b.course.lesson.id,true);
  completePlan('opening'); saveAll(); renderDrills(); renderToday(); renderStats();
  botStatus('🏁 Bot practice finished ('+reason+'): adherence '+pct+'%, '+
    b.deviations.length+' deviation(s)'+
    (b.deviations.length?' — first: '+b.deviations[0].label+' '+b.deviations[0].played+
      ' instead of '+b.deviations[0].book.join('/')+'. It is scheduled as a review drill.':
      ' — clean repertoire play.'));
  $('botActions').innerHTML='<button id="botAgain" class="primary">🤖 Play it again</button>'+
    '<button id="botQuiz">Quiz this line</button>';
  $('botAgain').onclick=()=>startBotOpening(b.op,b.course);
  $('botQuiz').onclick=()=>startQuiz(b.op,b.playerColor,b.course);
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
  const dueRaw=Object.entries(srs).filter(([,v])=>v.due<=now).sort((a,b)=>a[1].due-b[1].due)
    .map(([k,v])=>({k,v,group:(v.kind==='course'&&ChessCourses.findLesson(v.ref))
      ?ChessCourses.findLesson(v.ref).unit.family:v.kind}));
  const due=OpeningPractice.interleave(dueRaw).map(o=>[o.k,o.v]);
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
  else if(how==='bot') startBotOpening(op,hit);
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
    '<p class="muted small">'+pr.mastered+'/'+pr.total+' lessons mastered · quiz gate: pass each lesson (≤2 wrong) to unlock the next · reviews return 4h → 1/3/7/14/30/90/180 days out (interleaved with other openings).</p>';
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
        '<button data-lesson-quiz="'+lesson.id+'"'+(unlocked||mastered?'':' disabled title="Pass the previous lesson quiz first"')+'>Quiz</button>'+
        '<button data-lesson-bot="'+lesson.id+'">🤖 Vs bot</button></div>';
    }
    html+='</div>';
  }
  box.innerHTML=html; box.classList.remove('hidden');
  document.querySelectorAll('[data-lesson-learn]').forEach(el=>el.onclick=()=>{
    const hit=ChessCourses.findLesson(el.dataset.lessonLearn); if(hit) startCourseLesson(hit,'learn'); });
  document.querySelectorAll('[data-lesson-quiz]').forEach(el=>el.onclick=()=>{
    const hit=ChessCourses.findLesson(el.dataset.lessonQuiz); if(hit) startCourseLesson(hit,'quiz'); });
  document.querySelectorAll('[data-lesson-bot]').forEach(el=>el.onclick=()=>{
    const hit=ChessCourses.findLesson(el.dataset.lessonBot); if(hit) startCourseLesson(hit,'bot'); });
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
  gameGen++; animating=false; clearSuggestions(); mode='puzzle'; puzzleCtx={pz,step:0,ready:!pz.setup,assisted:false,penalized:false};
  classifications={}; viewPly=null; lastMove=null; selected=null; legalCache=[];
  $('pzMeta').textContent='Theme: '+pz.theme+' · rating ~'+pz.rating+(pz.themes?' · Lichess #'+pz.id:'');
  if(pz.setup&&pz.fenBeforeSetup){
    // animate opponent's setup move, then player to move
    game=new Chess(pz.fenBeforeSetup); orientation=game.turn()==='w'?'b':'w';
    $('puzzleStatus').textContent='Opponent just played…';
    render();
    (async()=>{ const gen=gameGen;
      animating=true; await botPace(level,0); animating=false;
      if(gen!==gameGen||!puzzleCtx||puzzleCtx.pz!==pz) return;
      lastMove=game.move(pz.setup); render();
      await animateMove(lastMove);
      if(gen!==gameGen||!puzzleCtx||puzzleCtx.pz!==pz) return;
      puzzleCtx.ready=true;
      $('puzzleStatus').textContent=(game.turn()==='w'?'White':'Black')+' to move — find the tactic.';
    })();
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
      $('puzzleStatus').textContent='🎉 Solved! '+pz.theme+(puzzleCtx.assisted?' (with solution shown — not counted)':'')+'.';
      if(!puzzleCtx.assisted){ stats.puzzlesSolved++; stats.puzzleRating=Math.round(stats.puzzleRating+16*(1-1/(1+Math.pow(10,(pz.rating-stats.puzzleRating)/400)))); puzzleSolvedHook(pz); } saveAll(); renderStats(); puzzleCtx=null;
    } else {
      $('puzzleStatus').textContent='✅ Correct — opponent replies…';
      const ctx=puzzleCtx, gen=gameGen;
      animating=true; await botPace(level,0); animating=false;
      if(gen!==gameGen||puzzleCtx!==ctx) return;
      lastMove=game.move(pz.solution[puzzleCtx.step++]); render();
      await animateMove(lastMove);
      if(gen!==gameGen||puzzleCtx!==ctx) return;
      if(puzzleCtx.step>=pz.solution.length){ $('puzzleStatus').textContent='🎉 Solved!'; puzzleCtx=null; }
      else $('puzzleStatus').textContent=(game.turn()==='w'?'White':'Black')+' to move — keep going.';
    }
  } else {
    // accept any move the engine rates as winning/mating equally
    const fenBefore=game.fen();
    const mv=game.move(uci); if(!mv) return;
    if(game.isCheckmate()){ lastMove=mv; render(); $('puzzleStatus').textContent='🎉 Checkmate — solved!'; stats.puzzlesSolved++; puzzleSolvedHook(pz); saveAll(); puzzleCtx=null; return; }
    game.undo();
    if(!puzzleCtx.penalized){ puzzleCtx.penalized=true; stats.puzzleRating=Math.max(400,Math.round(stats.puzzleRating-16/(1+Math.pow(10,(pz.rating-stats.puzzleRating)/400)))); } puzzleStreak=0; ChessTraining.recordWeak(weak,{theme:ChessTraining.themeKey(pz.theme),bad:true}); saveAll(); renderPuzzleStreak();
    $('puzzleStatus').textContent='❌ Not it. Hint: '+(pz.hint||'Look for forcing moves — checks, captures, threats.');
    render();
  }
}

/* ---------- progress ---------- */
function renderStats(){
  const cls=Object.entries(stats.cls).sort((a,b)=>b[1]-a[1])
    .map(([k,v])=>'<tr><td style="color:'+(Classify.LABELS[k]||{}).color+'">'+((Classify.LABELS[k]||{}).label||k)+'</td><td>'+v+'</td></tr>').join('');
  $('statsOut').innerHTML='<table class="stats">'+
    '<tr><td>Estimated rating</td><td><b>~'+stats.estRating+'</b></td></tr>'+
    '<tr><td>Games vs engine</td><td>'+stats.games+' ('+stats.wins+'W '+stats.draws+'D '+stats.losses+'L)'+
    (stats.assistedGames?' · '+stats.assistedGames+' assisted (rating unchanged)':'')+'</td></tr>'+
    '<tr><td>Game reviews</td><td>'+stats.reviews+'</td></tr>'+
    '<tr><td>Opening quiz</td><td>'+stats.quizRight+' right / '+stats.quizWrong+' wrong</td></tr>'+
    '<tr><td>Bot opening practice</td><td>'+(stats.botSessions||0)+' sessions'+(stats.botSessions?' · avg adherence '+Math.round(stats.botAdherence/stats.botSessions)+'%':'')+'</td></tr>'+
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
  gameGen++; animating=false; clearSuggestions(); lastEndgame=eg;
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
  thinking=true; const gen=gameGen, fen=game.fen(), started=Date.now();
  const r=await engineSearch(fen,{skill:7});
  if(gen!==gameGen||game.fen()!==fen||!r.bestmove||!endgameCtx){ thinking=false; return; }
  await botPace(7,Date.now()-started);
  thinking=false;
  if(gen!==gameGen||game.fen()!==fen||!endgameCtx) return;
  const mv=game.move(r.bestmove); lastMove=mv; endgameCtx.plies++; render(); showEvalFor(game.fen());
  await animateMove(mv);
  if(gen!==gameGen||!endgameCtx) return;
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
const suggestionSel=$('suggestionSel'), botSpeedSel=$('botSpeedSel');
if(suggestionSel){ suggestionSel.value=playPrefs.suggestions;
  suggestionSel.onchange=()=>{ playPrefs.suggestions=suggestionSel.value; savePlayPrefs();
    suggestionsRevealed=false; suggestionPreviewUci=null;
    if(playPrefs.suggestions==='off'){ suggestionLines=[]; suggestionFen=''; }
    render(); refreshSuggestions(); }; }
if(botSpeedSel){ botSpeedSel.value=playPrefs.botSpeed;
  botSpeedSel.onchange=()=>{ playPrefs.botSpeed=botSpeedSel.value; savePlayPrefs(); }; }

$('btnNew').onclick=newGame;
$('btnResign').onclick=()=>{ if(mode==='play'&&!gameOver&&!animating){ gameOver=true;
  countResult(playerColor==='w'?'0-1':'1-0');
  clearSuggestions(); render();
  $('gameStatus').textContent='You resigned.'+(gameAssisted?' Assisted game — estimated rating unchanged.':'')+' Review the game to learn from it 📊'; } };
$('btnFlip').onclick=()=>{ orientation=orientation==='w'?'b':'w'; render(); };
$('btnBack').onclick=()=>{ const n=game.history().length; viewPly=Math.max(0,(viewPly==null?n:viewPly)-1); render(); renderSuggestionPanel(); showEvalFor(curFen()); };
$('btnFwd').onclick=()=>{ const n=game.history().length; viewPly=Math.min(n,(viewPly==null?n:viewPly)+1); if(viewPly===n)viewPly=null; render(); showEvalFor(curFen()); refreshSuggestions(); };
$('btnTakeback').onclick=()=>{ if(mode!=='play'||thinking||animating||!game.history().length)return;
  gameGen++; // invalidate pending classification/AI for the undone position
  if(game.turn()===playerColor){ game.undo(); game.undo(); } else game.undo();
  // classifications for undone plies are stale
  const n=game.history().length; Object.keys(classifications).forEach(k=>{ if(+k>=n) delete classifications[k]; });
  gameOver=false; viewPly=null; lastMove=null; clearSuggestions(); render(); setStatus(); showEvalFor(game.fen());
  if(!analysisMode&&game.turn()!==playerColor&&!game.isGameOver()) aiMove().then(()=>refreshSuggestions());
  else refreshSuggestions(); };
$('btnHint').onclick=async()=>{
  if(mode==='puzzle'){ $('pzHint').click(); return; }
  if(mode==='endgame'){ $('egHint').click(); return; }
  if(mode==='play'){
    if(retryCtx&&retryCtx.bestUci){
      hintSq=[retryCtx.bestUci.slice(0,2),retryCtx.bestUci.slice(2,4)]; render();
      $('gameStatus').textContent='💡 Hint: the better move starts from '+retryCtx.bestUci.slice(0,2)+'.';
      return;
    }
    if(playPrefs.suggestions==='off'){
      $('gameStatus').textContent='Suggestions are off — set Suggestions to “Hints only” or “Top 3 always” for suggested moves.';
      return;
    }
    if(thinking||animating||(!analysisMode&&game.turn()!==playerColor)){
      $('gameStatus').textContent='Engine is thinking — hint when it is your move.'; return;
    }
    suggestionsRevealed=true; markAssisted();
    await refreshSuggestions();
    const l=suggestionLines[0];
    if(l) $('gameStatus').textContent='💡 Hint: '+l.san+' ('+evalTextFor(l)+')'+
      (l.pvSan&&l.pvSan.length>1?' — line: '+l.pvSan.slice(0,6).join(' '):'')+
      '. Top 3 below; this game is assisted.';
    return;
  }
  if(thinking) return;
  const r=await analyze(curFen()); const l=r.lines&&r.lines[0]; if(!l) return;
  hintSq=[l.uci.slice(0,2),l.uci.slice(2,4)]; render();
  $('gameStatus').textContent='💡 Hint: '+l.san+(l.pvSan&&l.pvSan.length>1?' — line: '+l.pvSan.slice(0,6).join(' '):'');
};
$('btnReview').onclick=reviewGame;
$('btnAnalysis').onclick=()=>{ if(animating||thinking) return;
  analysisMode=!analysisMode; suggestionsRevealed=false;
  $('btnAnalysis').textContent='🔬 Analysis: '+(analysisMode?'on (move either side)':'off');
  render();
  if(analysisMode){ showEvalFor(game.fen()); refreshSuggestions(); }
  else if(mode==='play'&&!gameOver&&game.turn()!==playerColor&&!game.isGameOver())
    aiMove().then(()=>refreshSuggestions());
  else refreshSuggestions(); };
$('btnCopyPgn').onclick=()=>{ $('pgnBox').value=game.pgn(); $('pgnBox').select(); document.execCommand&&document.execCommand('copy'); };
$('btnCopyFen').onclick=()=>{ $('pgnBox').value=game.fen(); $('pgnBox').select(); document.execCommand&&document.execCommand('copy'); };
$('btnLoadPgn').onclick=()=>{
  const txt=$('pgnBox').value.trim(); if(!txt) return;
  const g=new Chess();
  if(g.loadPgn(txt)||g.load(txt)){ gameGen++; thinking=false; animating=false;
    game=g; mode='play'; analysisMode=true; classifications={}; viewPly=null; gameOver=game.isGameOver();
    resultCounted=gameOver; gameAssisted=true; retryCtx=null; clearSuggestions();
    $('btnAnalysis').textContent='🔬 Analysis: on (move either side)'; render(); setStatus(); showEvalFor(game.fen()); refreshSuggestions(); }
  else $('gameStatus').textContent='Could not parse that PGN/FEN.';
};
$('openingSearch').oninput=renderOpeningList;
const fams=[...new Set(OPENINGS_DATA.map(o=>o.family))].sort();
fams.forEach(f=>{ const o=document.createElement('option'); o.value=o.textContent=f; $('familySel').appendChild(o); });
$('familySel').onchange=renderOpeningList;
$('opLearn').onclick=()=>selectedOpening&&startLearn(selectedOpening,openingCtx&&openingCtx.course);
$('opQuizW').onclick=()=>selectedOpening&&startQuiz(selectedOpening,'w',openingCtx&&openingCtx.course);
$('opQuizB').onclick=()=>selectedOpening&&startQuiz(selectedOpening,'b',openingCtx&&openingCtx.course);
$('opBot').onclick=()=>selectedOpening&&startBotOpening(selectedOpening,openingCtx&&openingCtx.course);
$('opSave').onclick=()=>{ if(selectedOpening&&!repertoire.includes(selectedOpening.name)){ repertoire.push(selectedOpening.name); saveAll(); renderRepertoire(); } };
$('opPrev').onclick=()=>learnStep(-1);
$('opNext').onclick=()=>learnStep(1);
$('opExit').onclick=()=>{ mode='play'; openingCtx=null; botCtx=null; newGame(); syncLearnBar(); };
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
  puzzleCtx.assisted=true; $('puzzleStatus').textContent='Solution: '+sans.join(' '); } };
$('btnExportData').onclick=()=>{
  const blob=new Blob([JSON.stringify({stats,mistakes,repertoire,srs,weak,daily,courses:courseProgress},null,2)],{type:'application/json'});
  const a=document.createElement('a'); a.href=URL.createObjectURL(blob); a.download='chess-trainer-data.json'; a.click(); setTimeout(()=>URL.revokeObjectURL(a.href),1000);
};
$('btnResetData').onclick=()=>{ if(confirm('Reset all progress, mistakes, repertoire and drills?')){
  stats={games:0,wins:0,draws:0,losses:0,cls:{},quizRight:0,quizWrong:0,puzzlesSolved:0,puzzleRating:1000,estRating:900,reviews:0,botSessions:0,botAdherence:0,assistedGames:0}; puzzleStreak=0; renderPuzzleStreak();
  mistakes=[]; repertoire=[]; srs={}; weak=ChessTraining.emptyWeak(); daily=ChessTraining.rollDaily(null); courseProgress=ChessCourses.emptyProgress(); selectedCourseId=null; saveAll(); renderStats(); renderCourses(); renderRepertoire(); renderDrills(); renderToday(); } };
/* Optional move sounds: tiny WebAudio clicks, no audio files. Default off. */
let audioCtx=null;
function playSound(kind){
  if(!playPrefs.sound) return;
  try{
    audioCtx=audioCtx||new (window.AudioContext||window.webkitAudioContext)();
    const t=audioCtx.currentTime, o=audioCtx.createOscillator(), g=audioCtx.createGain();
    o.type='sine'; o.frequency.value=kind==='capture'?180:kind==='check'?660:kind==='castle'?440:320;
    g.gain.setValueAtTime(0.08,t); g.gain.exponentialRampToValueAtTime(0.001,t+0.09);
    o.connect(g); g.connect(audioCtx.destination); o.start(t); o.stop(t+0.1);
  }catch(e){}
}
const soundSel=$('soundSel');
if(soundSel){ soundSel.value=playPrefs.sound?'on':'off';
  soundSel.onchange=()=>{ playPrefs.sound=soundSel.value==='on'; savePlayPrefs(); playSound('move'); }; }

/* Drag pieces (pointer events) in addition to tap-tap. */
(function initDrag(){
  const board=$('board'); if(!board) return;
  let drag=null;
  board.addEventListener('pointerdown',e=>{
    const sqEl=e.target.closest&&e.target.closest('.sq'); if(!sqEl||animating||thinking) return;
    const sq=sqEl.dataset.square, cell=game.get(sq);
    if(!cell||cell.color!==game.turn()||!humanTurn()) return;
    drag={from:sq,x:e.clientX,y:e.clientY,moved:false,ghost:null};
  });
  board.addEventListener('pointermove',e=>{
    if(!drag) return;
    if(!drag.moved&&Math.hypot(e.clientX-drag.x,e.clientY-drag.y)<8) return;
    if(!drag.moved){ drag.moved=true; selected=drag.from; legalCache=game.moves({square:drag.from,verbose:true}); render();
      const src=board.querySelector('[data-square="'+drag.from+'"] .piece');
      if(src){ drag.ghost=src.cloneNode(true); drag.ghost.className+=' dragGhost'; document.body.appendChild(drag.ghost); src.classList.add('animHidden'); } }
    if(drag.ghost){ drag.ghost.style.left=e.clientX+'px'; drag.ghost.style.top=e.clientY+'px'; }
    e.preventDefault();
  });
  const endDrag=async e=>{
    if(!drag) return; const d=drag; drag=null;
    if(d.ghost) d.ghost.remove();
    if(!d.moved) return;
    const el=document.elementFromPoint(e.clientX,e.clientY);
    const sqEl=el&&el.closest&&el.closest('.sq');
    const to=sqEl&&sqEl.dataset.square;
    const cand=to?legalCache.filter(m=>m.to===to):[];
    if(cand.length){ if(cand[0].promotion){ choosePromotion(cand); return; } await doHumanMove(cand[0].uci); }
    else { selected=null; legalCache=[]; render(); }
  };
  board.addEventListener('pointerup',endDrag);
  board.addEventListener('pointercancel',endDrag);
})();

document.addEventListener('keydown',e=>{ const t=e.target; if(e.metaKey||e.ctrlKey||e.altKey||(t&&(t.tagName==='INPUT'||t.tagName==='TEXTAREA'||t.tagName==='SELECT'||t.isContentEditable))) return;
  const k=e.key.toLowerCase();
  if(e.key==='ArrowLeft') $('btnBack').click();
  else if(e.key==='ArrowRight') $('btnFwd').click();
  else if(k==='f') $('btnFlip').click();
  else if(k==='n') $('btnNew').click();
  else if(k==='h') $('btnHint').click();
  else if(k==='u') $('btnTakeback').click();
  else if(k==='s'){ const order=['off','hints','top3'];
    playPrefs.suggestions=order[(order.indexOf(playPrefs.suggestions)+1)%3]; savePlayPrefs();
    if($('suggestionSel')) $('suggestionSel').value=playPrefs.suggestions;
    suggestionsRevealed=playPrefs.suggestions==='hints'; refreshSuggestions(); }
  else if(['1','2','3'].includes(k)&&suggestionsVisible()&&suggestionLines[+k-1])
    playSuggestion(suggestionLines[+k-1].uci);
  else if(k==='?') alert('Shortcuts: arrows view moves, F flip, N new, H hint, U takeback, S suggestions, 1/2/3 play suggestion');
});
if('serviceWorker' in navigator && location.protocol.startsWith('http'))
  navigator.serviceWorker.register('sw.js').catch(()=>{});

$('goalSel').onchange=()=>{ daily.goal=+$('goalSel').value; saveAll(); renderToday(); };
$('egHint').onclick=async()=>{ if(thinking||!endgameCtx||game.turn()!==endgameCtx.player){ $('egStatus').textContent='Wait for your move, then ask for a hint.'; return; } const r=await analyze(game.fen()); const l=r.lines&&r.lines[0];
  if(l){ hintSq=[l.uci.slice(0,2),l.uci.slice(2,4)]; render(); $('egStatus').textContent='💡 Hint: '+l.san; } };
$('egRetry').onclick=()=>{ const eg=(endgameCtx&&endgameCtx.eg)||lastEndgame; if(eg) startEndgame(eg); };

/* init */
renderOpeningList(); renderCourses(); renderRepertoire(); renderDrills(); renderStats(); renderToday(); renderEndgames();
newGame(); switchTab('today');
(function(){ const idle=window.requestIdleCallback||(fn=>setTimeout(fn,2500));
  idle(()=>{ try{ if(navigator.connection&&navigator.connection.saveData) return; }catch(e){}
    loadLichessPuzzles().catch(()=>{}); },{timeout:6000}); })();
})();
