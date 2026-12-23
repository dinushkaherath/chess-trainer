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
check('engine status', /ready/.test(await evalJs("document.getElementById('engineStatus').textContent")||''));
check('opening list populated after tab', await evalJs("document.querySelector('[data-tab=openings]').click(); document.querySelectorAll('.opItem').length")>10);
await evalJs("document.querySelector('[data-tab=play]').click()");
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
mkdirSync(join(root,'screenshots'),{recursive:true});
let shot=await send('Page.captureScreenshot',{format:'png'});
writeFileSync(join(root,'screenshots/desktop.png'),Buffer.from(shot.result.data,'base64'));
await send('Emulation.setDeviceMetricsOverride',{width:390,height:844,deviceScaleFactor:2,mobile:true});
await sleep(600);
shot=await send('Page.captureScreenshot',{format:'png'});
writeFileSync(join(root,'screenshots/mobile.png'),Buffer.from(shot.result.data,'base64'));
check('no console errors', errors.length===0, errors.join(' | '));
proc.kill();
console.log(failures? failures+' FAILURES':'ALL PASS');
process.exit(failures?1:0);
