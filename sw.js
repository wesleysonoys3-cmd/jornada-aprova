const C='jornada-aprova-v5';
const F=['.','index.html','questoes-extra.js','manifest.json','icon.svg','assets/hero.jpg','assets/ilha-portugues.jpg','assets/ilha-tecnologia.jpg','assets/ilha-logica.jpg','assets/ilha-redacao.jpg','assets/ilha-leis.jpg','assets/ilha-dados.jpg'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))) )});
self.addEventListener('fetch',e=>{e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request)))});
