const C='diwaniya-v23';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(['./','manifest.webmanifest','icon-192.png','icon-512.png','mafia.js','mazad.js','jarima.js','images/jarima-map.webp','images/game-25.webp','theme.js','theme.css','flags.js','questions.js','feud-questions.js',...Array.from({length:16},(_,i)=>`images/game-${String(i+1).padStart(2,'0')}.webp`)])))});
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!='GET'||new URL(r.url).origin!=location.origin)return;
e.respondWith(fetch(r).then(x=>{if(x.ok){const y=x.clone();caches.open(C).then(c=>c.put(r,y))}return x}).catch(()=>caches.match(r,{ignoreSearch:true})))});
