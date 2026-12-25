importScripts('/assets/mv-sw.js');
/* Αρχική «Σειρά σου!»: πρώτα το δίκτυο, αλλιώς το αντίγραφο. Δεν αγγίζει τα παιχνίδια, που έχουν δικό τους sw.js. */
const C='seira-202612252114';
const CORE=['./','data.json','manifest.webmanifest','icon-192.png','icon-512.png','assets/plus.js','assets/plus.css','assets/city.js','assets/city.css','assets/night.css','assets/tour.css','assets/tour.js','assets/ixos.js','assets/dailies.css','assets/dailies.js','dailies/index.html','dailies/icon-192.png','assets/cloud-config.js','assets/cloud.js','assets/friends.js','assets/pawn.js','assets/menu.js','assets/tvbtn.js','assets/how.json','assets/qr.svg','assets/zen-greek.woff2','assets/zen-latin.woff2','saloni/','saloni/art.js','saloni/art2.js','saloni/retire.js','saloni/saloni.js','saloni/ask.js','saloni/menu.js','saloni/logo.js','saloni/logo/seira.svg','saloni/logo/bb.svg','saloni/logo/sv.svg','saloni/logo/bach.svg','saloni/logo/ntm.svg','saloni/logo/drag.svg','saloni/logo/trt.svg','saloni/logo/agents.svg','giatinparea/icon-512.png','favicon-32.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('seira-')&&k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
  const p=u.pathname==='/dailies/'?'/dailies/index.html':u.pathname,home=p.startsWith('/dailies/')||p.split('/').length===2||p.startsWith('/assets/')||p.startsWith('/saloni/')||/^\/(\w+\/)+icon-512\.png$/.test(p);
  if(!home)return;
  e.respondWith(fetch(e.request.mode==='navigate'?u.href:e.request,{cache:'no-cache'}).then(r=>{if(r.ok){const c=r.clone();e.waitUntil(caches.open(C).then(x=>x.put(p,c)))}return r}).catch(()=>caches.open(C).then(c=>c.match(p)).then(r=>r||Response.error())));
});
