const CACHE='chess-trainer-v10';
const FILES=['./','index.html','css/style.css','js/chess.js','js/engine.js','js/engine-worker.js','js/classify.js','js/openings-data.js','js/puzzles-data.js','js/puzzles-lichess.js','js/training.js','js/courses.js','js/opening-practice.js','js/app.js'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request)))});
