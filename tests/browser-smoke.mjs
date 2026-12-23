#!/usr/bin/env node
/* Headless Chrome CDP smoke: load app file://, play e4 vs engine, openings tab, puzzle, screenshots. */
import { spawn } from 'node:child_process';
import { writeFileSync, mkdtempSync, mkdirSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const chrome = process.env.CHROME || '/opt/hatch/bin/hatch-chromium-sandbox';
const profile = mkdtempSync(join(tmpdir(), 'ct-test-'));
const proc = spawn(chrome, ['--headless=new','--disable-gpu','--no-sandbox','--remote-debugging-pipe','--user-data-dir='+profile,'--window-size=1280,900','about:blank'],
  { stdio: ['ignore','inherit','inherit','pipe','pipe'] });
const sleep = ms => new Promise(r=>setTimeout(r,ms));
let failures=0; const check=(n,c,x)=>{console.log((c?'PASS':'FAIL')+' '+n+(x?' — '+x:'')); if(!c)failures++;};
let id=0; const pending=new Map(); const errors=[]; let buf='';
proc.stdio[4].on('data',d=>{ buf+=d.toString(); let i;
  while((i=buf.indexOf('\0'))>=0){ const raw=buf.slice(0,i); buf=buf.slice(i+1); if(!raw)continue;
    const msg=JSON.parse(raw);
    if(msg.id&&pending.has(msg.id)){pending.get(msg.id)(msg);pending.delete(msg.id);}
    if(msg.method==='Runtime.exceptionThrown') errors.push((msg.params.exceptionDetails.exception&&msg.params.exceptionDetails.exception.description)||msg.params.exceptionDetails.text);
    if(msg.method==='Runtime.consoleAPICalled'&&msg.params.type==='error') errors.push(msg.params.args.map(a=>a.value||a.description).join(' '));
  }});
const sendRaw=(method,params={})=>new Promise(res=>{const myId=++id;pending.set(myId,res);proc.stdio[3].write(JSON.stringify({id:myId,method,params})+'\0');});
await sleep(900);
const targets=await sendRaw('Target.getTargets');
const targetId=targets.result.targetInfos.find(t=>t.type==='page').targetId;
const att=await sendRaw('Target.attachToTarget',{targetId,flatten:true});
const sessionId=att.result.sessionId;
const send=(method,params={})=>new Promise(res=>{const myId=++id;pending.set(myId,res);proc.stdio[3].write(JSON.stringify({id:myId,method,params,sessionId})+'\0');});
await send('Runtime.enable'); await send('Page.enable');
const evalJs=async expr=>{ const r=await send('Runtime.evaluate',{expression:expr,returnByValue:true,awaitPromise:true});
  if(r.result&&r.result.exceptionDetails) throw new Error(JSON.stringify(r.result.exceptionDetails));
  return r.result&&r.result.result?r.result.result.value:undefined; };
await send('Page.navigate',{url:'file://'+join(root,'index.html')});
await sleep(3500);
check('board 64 squares', await evalJs("document.querySelectorAll('.sq').length")===64);
const geometry = () => evalJs(`(()=>{const b=document.getElementById('board').getBoundingClientRect();
  const sqs=[...document.querySelectorAll('.sq')].map(e=>e.getBoundingClientRect());
  const ws=sqs.map(r=>r.width),hs=sqs.map(r=>r.height);
  const ev=document.getElementById('evalBar').getBoundingClientRect();
  return {bw:b.width,bh:b.height,minW:Math.min(...ws),maxW:Math.max(...ws),minH:Math.min(...hs),maxH:Math.max(...hs),evalH:ev.height};})()`);
const squareCheck = async label => { const g=await geometry();
  check(label+' board is square', Math.abs(g.bw-g.bh)<=1, JSON.stringify(g));
  check(label+' all squares equal & square', g.maxW-g.minW<=1 && g.maxH-g.minH<=1 && Math.abs(g.minW-g.minH)<=1, JSON.stringify(g));
  check(label+' eval bar matches board height', Math.abs(g.evalH-g.bh)<=1, JSON.stringify(g)); };
await squareCheck('desktop');
check('engine status', /ready/.test(await evalJs("document.getElementById('engineStatus').textContent")||''));
check('today plan renders', await evalJs("document.querySelectorAll('.planItem').length")>=3);
check('coach tip renders', /Coach/.test(await evalJs("document.getElementById('coachTip').textContent")||''));
check('weakness dashboard renders', /opening/i.test(await evalJs("document.getElementById('weaknessOut').textContent")||''));
check('endgame list + start', await evalJs(`(()=>{document.querySelector('[data-tab=endgames]').click();
  const n=document.querySelectorAll('.egItem').length;
  document.querySelector('[data-eg=kq-mate]').click();
  return n>=8 && document.getElementById('egStatus').textContent.includes('Queen');})()`));
check('puzzle theme filter populated', await evalJs("document.querySelectorAll('#pzTheme option').length")>4);
check('opening list populated after tab', await evalJs("document.querySelector('[data-tab=openings]').click(); document.querySelectorAll('.opItem').length")>10);

/* opening courses: cards, recommendation, adopt, learn, quiz gate */
check('course cards for 4 rating bands', await evalJs("document.querySelectorAll('[data-course-card]').length")===4);
check('course recommendation renders', /Recommended for you/.test(await evalJs("document.getElementById('courseRecommend').textContent")||''));
check('course detail lessons render', await evalJs("document.querySelectorAll('[data-lesson-row]').length")>=12);
check('second lesson quiz locked by gate', await evalJs("document.querySelector('[data-lesson-quiz=beg-london-kid]').disabled")===true);
await evalJs("document.querySelector('[data-course-adopt=beginner]').click()");
check('adopt course fills repertoire + persists', await evalJs(
  "(()=>{const c=JSON.parse(localStorage.getItem('ct:courses')||'{}');const r=JSON.parse(localStorage.getItem('ct:repertoire')||'[]');return c.adoptedCourseId==='beginner'&&r.length>=4;})()"));
check('adopt button reads Adopted + disabled after adopt', await evalJs(
  "(()=>{const b=document.querySelector('[data-course-adopt=beginner]');return b.disabled&&/Adopted/.test(b.textContent);})()"));
check('other course adopt still enabled', await evalJs(
  "(()=>{const b=document.querySelector('[data-course-adopt=improving]');return b&&!b.disabled&&/Adopt repertoire/.test(b.textContent);})()"));
await evalJs("document.querySelector('[data-lesson-learn=beg-london-main]').click()");
await sleep(700); // smooth scroll board into view
check('learn bar visible under board with step controls', await evalJs(
  "!document.getElementById('learnBar').classList.contains('hidden')&&!!document.getElementById('learnNext')"));
check('board scrolled into view on learn start', await evalJs(
  "(()=>{const r=document.getElementById('board').getBoundingClientRect();return r.top>=-80&&r.top<window.innerHeight&&r.bottom>0;})()"),
  await evalJs("(()=>{const r=document.getElementById('board').getBoundingClientRect();return 'top='+Math.round(r.top)+' vh='+window.innerHeight;})()"));
check('learn status mirrors under board', await evalJs(
  "document.getElementById('learnStatus').textContent===document.getElementById('opStatus').textContent&&/Learn:/.test(document.getElementById('learnStatus').textContent)"));
await evalJs("for(let i=0;i<5;i++) document.getElementById('learnNext').click()");
const learnStatus=await evalJs("document.getElementById('opStatus').textContent");
check('course learn step shows checkpoint explanation', /Move 5\//.test(learnStatus||'') && /Bf4 first/.test(learnStatus||''), learnStatus);
await evalJs("document.querySelector('[data-lesson-quiz=beg-london-main]').click()");
await sleep(300);
for(const uci of ['d2d4','g1f3','c1f4','e2e3','c2c3','b1d2','f4g3','f1d3','e1g1']){
  await evalJs(`document.querySelector('[data-square=${uci.slice(0,2)}]').click()`);
  await sleep(200);
  await evalJs(`document.querySelector('[data-square=${uci.slice(2,4)}]').click()`);
  await sleep(800); // opponent book reply
}
const quizStatus=await evalJs("document.getElementById('opStatus').textContent");
check('course quiz pass masters lesson', /Passed/.test(quizStatus||'') && /mastered/.test(quizStatus||''), quizStatus);
check('quiz gate unlocks next lesson', await evalJs("document.querySelector('[data-lesson-quiz=beg-london-kid]').disabled")===false);
check('course progress persisted', await evalJs(
  "(()=>{const c=JSON.parse(localStorage.getItem('ct:courses')||'{}');const l=c.lessons&&c.lessons['beg-london-main'];return !!(l&&l.masteredAt&&l.dueAt>Date.now());})()"));


/* learn guess-before-reveal (active recall) */
await evalJs("document.querySelector('[data-lesson-learn=beg-london-main]').click()");
await sleep(400);
await evalJs("document.querySelector('[data-square=d2]').click()"); await sleep(200);
await evalJs("document.querySelector('[data-square=d4]').click()"); await sleep(900);
check('learn guess correct advances + auto opponent reply', /Guessed d4/.test(await evalJs("document.getElementById('opStatus').textContent")||''),
  await evalJs("document.getElementById('opStatus').textContent"));

/* play opening vs bot: stay in book, deviation feedback, retry, score */
await evalJs("Math.random=()=>0.99"); // deterministic: bot plays main line
await evalJs("document.querySelector('[data-lesson-bot=beg-london-main]').click()");
await sleep(500);
check('bot practice starts with stay-in-book goal', /Stay in book/.test(await evalJs("document.getElementById('opStatus').textContent")||''));
const clickUci=async uci=>{ await evalJs(`document.querySelector('[data-square=${uci.slice(0,2)}]').click()`);
  await sleep(200); await evalJs(`document.querySelector('[data-square=${uci.slice(2,4)}]').click()`); await sleep(900); };
await clickUci('d2d4'); // bot: d5
await clickUci('g1f3'); // bot: Nf6
await clickUci('e2e4'); // deviation! book is Bf4
const devStatus=await evalJs("document.getElementById('opStatus').textContent");
check('bot deviation feedback names book move + why', /Deviation on 3\. e4/.test(devStatus||'') && /Bf4/.test(devStatus||''), devStatus);
check('deviation retry/continue/finish actions shown', await evalJs(
  "!!document.getElementById('botRetry')&&!!document.getElementById('botContinue')&&!!document.getElementById('botFinish')"));
await evalJs("document.getElementById('botRetry').click()"); await sleep(300);
await clickUci('c1f4'); // book move, bot: c5
check('retry then book move accepted, adherence tracked', /Adherence/.test(await evalJs("document.getElementById('opStatus').textContent")||''),
  await evalJs("document.getElementById('opStatus').textContent"));
await clickUci('b1c3'); // deviation again (book e3), then finish
await evalJs("document.getElementById('botFinish').click()"); await sleep(400);
const finStatus=await evalJs("document.getElementById('opStatus').textContent");
check('bot session scored with adherence + deviations', /finished/.test(finStatus||'') && /adherence \d+%/.test(finStatus||''), finStatus);
check('bot session stats persisted', await evalJs(
  "(()=>{const st=JSON.parse(localStorage.getItem('ct:stats')||'{}');return st.botSessions>=1&&st.botAdherence>0;})()"));
let shot=await send('Page.captureScreenshot',{format:'png'});
writeFileSync(join(root,'screenshots/bot-opening.png'),Buffer.from(shot.result.data,'base64'));

await evalJs("document.querySelector('[data-tab=today]').click()");
shot=await send('Page.captureScreenshot',{format:'png'});
writeFileSync(join(root,'screenshots/today-desktop.png'),Buffer.from(shot.result.data,'base64'));
await evalJs("document.querySelector('[data-tab=play]').click(); document.getElementById('btnNew').click()");
await sleep(500);
// play e2-e4 by clicking squares
await evalJs("document.querySelector('[data-square=e2]').click()");
await sleep(200);
check('legal dots shown', await evalJs("document.querySelectorAll('.dot,.ring').length")>=2);
await evalJs("document.querySelector('[data-square=e4]').click()");
await sleep(6000); // classify + AI reply + eval
const moves=await evalJs("document.getElementById('moveList').textContent");
check('e4 played + engine replied', /e4/.test(moves||'') && (moves||'').trim().split(/\s+/).length>=2, moves);
const cls=await evalJs("document.getElementById('lastClass').textContent");
check('classification shown', /Book|Best|Excellent|Good/.test(cls||''), cls);
check('eval bar text', /\d/.test(await evalJs("document.getElementById('evalText').textContent")||''));
const opName=await evalJs("document.getElementById('openingName').textContent");
check('opening label generic, not a deep variation', !/Kieseritzky|Center Game/.test(opName||'') && /King's Pawn|Italian|Ruy|Ponziani|Petrov|Vienna|Scotch|Four Knights|Alekhine|Sicilian|French|Caro-Kann|Scandinavian|Pirc|Defense/.test(opName||''), opName);
check('white pawn uses white glyph', await evalJs("document.querySelector('[data-square=a2] .piece').textContent")==='♙');
check('black pawn uses black glyph', await evalJs("document.querySelector('[data-square=a7] .piece').textContent")==='♟');
check('eval hidden in puzzles/progress, shown in play', await evalJs(`(()=>{const v=()=>document.getElementById('evalBar').style.visibility;
  document.querySelector('[data-tab=puzzles]').click(); const pz=v();
  document.querySelector('[data-tab=progress]').click(); const pr=v();
  document.querySelector('[data-tab=play]').click(); return pz==='hidden'&&pr==='hidden'&&v()==='visible';})()`));
// Lichess puzzles: lazy-load, setup animation, solve by clicking solution moves
await evalJs("document.querySelector('[data-tab=puzzles]').click(); document.getElementById('pzRandom').click()");
await sleep(2500);
check('lichess puzzles lazy-loaded', await evalJs("typeof PUZZLES_LICHESS!=='undefined' && PUZZLES_LICHESS.length>=6000"),
  await evalJs("typeof PUZZLES_LICHESS!=='undefined'?String(PUZZLES_LICHESS.length):'missing'"));
check('puzzle theme filter has lichess themes', await evalJs("document.querySelectorAll('#pzTheme option').length")>10);
const pzInfo = await evalJs(`(()=>{const m=document.getElementById('pzMeta').textContent.match(/Lichess #(\\w+)/);
  if(!m) return null; const pz=PUZZLES_LICHESS.find(p=>p.id===m[1]);
  return pz?{id:pz.id,solution:pz.solution,rating:pz.rating,theme:pz.theme}:null;})()`);
check('random puzzle is lichess, rating-adaptive-ish', !!pzInfo && Math.abs(pzInfo.rating-1000)<=700, JSON.stringify(pzInfo));
if(pzInfo){
  for(let i=0;i<pzInfo.solution.length;i+=2){
    const uci=pzInfo.solution[i];
    await evalJs(`document.querySelector('[data-square=${uci.slice(0,2)}]').click()`);
    await sleep(250);
    await evalJs(`document.querySelector('[data-square=${uci.slice(2,4)}]').click()`);
    await sleep(350);
    // promotion dialog if present: pick queen (first button)
    await evalJs("(()=>{const p=document.getElementById('promo'); if(p&&!p.classList.contains('hidden')) p.querySelector('button').click();})()");
    await sleep(900); // opponent reply
  }
  const pzStatus=await evalJs("document.getElementById('puzzleStatus').textContent");
  check('lichess puzzle solved by clicking solution', /Solved|Checkmate/.test(pzStatus||''), pzStatus);
  shot=await send('Page.captureScreenshot',{format:'png'});
  writeFileSync(join(root,'screenshots/puzzle-lichess.png'),Buffer.from(shot.result.data,'base64'));
}
await evalJs("document.querySelector('[data-tab=play]').click()");
const e4e5=await evalJs(`(()=>{document.getElementById('pgnBox').value='1. e4 e5';
  document.getElementById('btnLoadPgn').click();
  return document.getElementById('openingName').textContent;})()`);
check("1.e4 e5 label is Kings Pawn Opening", /King's Pawn Opening/.test(e4e5||''), e4e5);
/* appearance: themes + piece styles, persistence, promotion in selected style */
const setAppearance=(theme,pieces)=>evalJs(`(()=>{const t=document.getElementById('themeSel'),p=document.getElementById('pieceSel');
  t.value=${JSON.stringify(theme)}; t.dispatchEvent(new Event('change'));
  p.value=${JSON.stringify(pieces)}; p.dispatchEvent(new Event('change')); return true;})()`);
check('appearance defaults classic/outline + mini preview 64', await evalJs(
  "document.documentElement.dataset.boardTheme==='classic'&&document.documentElement.dataset.pieceStyle==='outline'&&document.querySelectorAll('.miniSq').length===64"));
check('square colours correct (a1 dark, h1/a8 light)', await evalJs(
  "document.querySelector('[data-square=a1]').classList.contains('dark')&&document.querySelector('[data-square=h1]').classList.contains('light')&&document.querySelector('[data-square=a8]').classList.contains('light')"));
await setAppearance('green','svg');
check('green theme + svg pieces applied', await evalJs(
  "document.documentElement.dataset.boardTheme==='green'&&document.querySelectorAll('#board .piece.svg svg').length===32&&document.querySelectorAll('#miniBoard .piece.svg svg').length===32"));
check('appearance persisted to ct:appearance', await evalJs(
  "(()=>{const a=JSON.parse(localStorage.getItem('ct:appearance')||'{}');return a.theme==='green'&&a.pieces==='svg';})()"));
await squareCheck('desktop themed');
await send('Page.navigate',{url:'file://'+join(root,'index.html')});
await sleep(3000);
check('appearance survives reload', await evalJs(
  "document.documentElement.dataset.boardTheme==='green'&&document.documentElement.dataset.pieceStyle==='svg'&&document.getElementById('themeSel').value==='green'&&document.getElementById('pieceSel').value==='svg'&&document.querySelectorAll('#board .piece.svg svg').length===32"));
await setAppearance('contrast','letters');
check('contrast theme + letter chips', await evalJs(
  "document.documentElement.dataset.boardTheme==='contrast'&&document.querySelector('[data-square=e1] .piece.letters').textContent==='K'&&document.querySelector('[data-square=d8] .piece.letters.b').textContent==='Q'"));
// promotion dialog uses the selected (letters) style
await evalJs(`(()=>{document.querySelector('[data-tab=play]').click();
  document.getElementById('pgnBox').value='8/P7/8/8/8/8/k6K/8 w - - 0 1';
  document.getElementById('btnLoadPgn').click();
  document.querySelector('[data-square=a7]').click();
  document.querySelector('[data-square=a8]').click(); return true;})()`);
await sleep(300);
check('promotion dialog in letters style', await evalJs(
  "!document.getElementById('promo').classList.contains('hidden')&&[...document.querySelectorAll('#promo button .piece.letters')].map(e=>e.textContent).join('')==='QRBN'"));
await evalJs("document.querySelector('#promo [data-promo=q]').click()");
await sleep(300);
check('promoted to letter queen on a8', await evalJs(
  "document.querySelector('[data-square=a8] .piece.letters').textContent==='Q'"));
for (const [theme,pieces] of [['blue','filled'],['slate','svg'],['marble','letters'],['wood','outline']]) {
  await setAppearance(theme,pieces);
  check('theme applies: '+theme+'/'+pieces, await evalJs(
    `document.documentElement.dataset.boardTheme==='${theme}'&&document.documentElement.dataset.pieceStyle==='${pieces}'&&document.querySelectorAll('#board .piece').length>=3`));
}
await setAppearance('classic','outline');
await evalJs(`(()=>{document.getElementById('pgnBox').value='1. e4 e5';
  document.getElementById('btnLoadPgn').click(); return true;})()`);
await sleep(1500);
mkdirSync(join(root,'screenshots'),{recursive:true});
shot=await send('Page.captureScreenshot',{format:'png'});
writeFileSync(join(root,'screenshots/desktop.png'),Buffer.from(shot.result.data,'base64'));
await send('Emulation.setDeviceMetricsOverride',{width:390,height:844,deviceScaleFactor:2,mobile:true});
await sleep(600);
await squareCheck('mobile');
await evalJs("document.querySelector('[data-tab=today]').click()");
await sleep(400);
shot=await send('Page.captureScreenshot',{format:'png'});
writeFileSync(join(root,'screenshots/today-mobile.png'),Buffer.from(shot.result.data,'base64'));
await evalJs("document.querySelector('[data-tab=play]').click()");
await sleep(300);
shot=await send('Page.captureScreenshot',{format:'png'});
writeFileSync(join(root,'screenshots/mobile.png'),Buffer.from(shot.result.data,'base64'));
/* mobile screenshots of sample theme/piece combos (starting position) */
await evalJs("document.getElementById('btnNew').click()");
await sleep(400);
for (const [theme,pieces] of [['classic','outline'],['green','svg'],['blue','filled'],
    ['slate','letters'],['marble','svg'],['wood','filled'],['contrast','letters']]) {
  await setAppearance(theme,pieces);
  await sleep(250);
  shot=await send('Page.captureScreenshot',{format:'png'});
  writeFileSync(join(root,'screenshots/theme-'+theme+'-'+pieces+'.png'),Buffer.from(shot.result.data,'base64'));
}
await squareCheck('mobile themed');
await setAppearance('classic','outline');
await evalJs("document.querySelector('[data-tab=openings]').click(); document.getElementById('courseCards').scrollIntoView()");
await sleep(400);
await evalJs("window.scrollTo(0,document.body.scrollHeight)");
await sleep(300);
await evalJs("document.querySelector('[data-lesson-learn=beg-london-main]').click()");
await sleep(900);
check('mobile learn: board+step bar in viewport from scrolled-down list', await evalJs(
  "(()=>{const b=document.getElementById('board').getBoundingClientRect(),l=document.getElementById('learnBar').getBoundingClientRect();return b.top>=-80&&b.bottom<=window.innerHeight+80&&l.top<window.innerHeight&&l.bottom>0&&!document.getElementById('learnBar').classList.contains('hidden');})()"),
  await evalJs("(()=>{const b=document.getElementById('board').getBoundingClientRect(),l=document.getElementById('learnBar').getBoundingClientRect();return 'board '+Math.round(b.top)+'-'+Math.round(b.bottom)+' bar '+Math.round(l.top)+'-'+Math.round(l.bottom)+' vh='+window.innerHeight;})()"));
await evalJs("document.getElementById('learnNext').click()");
check('mobile learn step via sticky bar', /Move 1\//.test(await evalJs("document.getElementById('learnStatus').textContent")||''));
shot=await send('Page.captureScreenshot',{format:'png'});
writeFileSync(join(root,'screenshots/learn-mobile.png'),Buffer.from(shot.result.data,'base64'));
check('mobile courses no horizontal overflow', await evalJs("document.documentElement.scrollWidth<=window.innerWidth+1"),
  await evalJs("document.documentElement.scrollWidth+'/'+window.innerWidth"));
shot=await send('Page.captureScreenshot',{format:'png'});
writeFileSync(join(root,'screenshots/courses-mobile.png'),Buffer.from(shot.result.data,'base64'));
check('no console errors', errors.length===0, errors.join(' | '));
proc.kill();
console.log(failures? failures+' FAILURES':'ALL PASS');
process.exit(failures?1:0);
