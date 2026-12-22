/* Για την Παρέα: λειτουργία χωρίς internet. Κρατάει αντίγραφο των αρχείων και ενημερώνεται στο παρασκήνιο. */
const C='ptxo-v'+'202612220540';
const CORE=['./','index.html','questions.json','floor.json','floorflags.json','drag.json','manifest.webmanifest','icon-192.png','icon-512.png','icon-maskable-512.png','icon-180.png','fonts/zen-greek.woff2','fonts/zen-latin.woff2'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('ptxo-v')&&k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);
  const font=/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname);if(u.origin!==location.origin&&!font)return;
  e.respondWith(caches.open(C).then(async c=>{const hit=await c.match(r,{ignoreSearch:u.origin===location.origin});
    const net=fetch(r).then(res=>{if(res&&(res.ok||res.type==='opaque'))c.put(r,res.clone());return res}).catch(()=>hit||(r.mode==='navigate'?c.match('index.html'):undefined));
    return hit||net}))});
