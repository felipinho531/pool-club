const CACHE='pool-club-v79-2-shell-1';
const BASE=new URL('./',self.location.href);
const STATIC=['./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./icon-maskable.png'].map(p=>new URL(p,BASE).href);
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(STATIC))));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('pool-club-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==BASE.origin)return;
 if(e.request.mode==='navigate'&&(u.pathname===BASE.pathname||u.pathname===new URL('index.html',BASE).pathname)){
 e.respondWith(fetch(e.request).catch(()=>caches.match(new URL('index.html',BASE).href)));return;}
 if(STATIC.includes(u.href))e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request)));
});