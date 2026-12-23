/* Core precache excludes the 2.95MB puzzle file: first install stays light.
   Puzzles runtime-cache on first/idle load, then work offline. */
const CACHE='chess-trainer-v11';
const RUNTIME='chess-trainer-runtime-v11';
const FILES=['./','index.html','css/style.css','js/chess.js','js/engine.js','js/engine-worker.js','js/classify.js','js/openings-data.js','js/puzzles-data.js','js/training.js','js/courses.js','js/opening-practice.js','js/app.js'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE&&k!==RUNTIME).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const url=new URL(e.request.url);
  if(url.pathname.endsWith('js/puzzles-lichess.js')){
    e.respondWith(caches.open(RUNTIME).then(async c=>{
      const hit=await c.match(e.request); if(hit) return hit;
      const res=await fetch(e.request); if(res.ok) c.put(e.request,res.clone()); return res;
    })); return;
  }
  e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request)));
});
