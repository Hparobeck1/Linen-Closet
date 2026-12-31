// Keeps the app itself available offline. Clothes are saved separately and never pass through here.
<<<<<<< HEAD
const V='closet-76',FILES=['./','app.css','app.js','toon.js','hat.js','theme.js','spin.js','logo.js','shoe.js','seg.js','config.js','cloud.js','market.js','market.css','privacy.html','man-a.svg','man-b.svg','man-c.svg','man-d.svg','icon-192.png','manifest.webmanifest'];
=======
const V='closet-76',FILES=['./','app.css','app.js','toon.js','hat.js','theme.js','spin.js','logo.js','shoe.js','seg.js','config.js','cloud.js','privacy.html','man-a.svg','man-b.svg','man-c.svg','man-d.svg','icon-192.png','manifest.webmanifest'];
>>>>>>> main
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!=V&&!x.startsWith('closet-guess')).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!='GET'||u.origin!=location.origin||u.pathname.startsWith('/__/')||/\/cut\/(guess|read)/.test(u.pathname))return;e.respondWith(fetch(e.request).then(r=>{if(r.ok){const c=r.clone();caches.open(V).then(k=>k.put(e.request,c))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||(e.request.mode=='navigate'?caches.match('./'):Response.error()))))});
