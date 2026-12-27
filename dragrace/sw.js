importScripts('/assets/mv-sw.js');
const CACHE='dragrace-202612291800';
const CORE=['/assets/share.js','/assets/ihoi.js','/assets/ihoi-dom.js','/assets/zaris.js','/assets/pawn.js','/assets/ixos.js','./','index.html','queens.js','songs.json','extra.js','bridge.js','pc.css','pc.js','/assets/bigpc.js','manifest.webmanifest','icon-192.png','all-games.png','icon-512.png','icon-180.png','logo.png','icon-maskable-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(CORE.map(u=>new Request(u,{cache:'no-cache'})))));self.skipWaiting();});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('dragrace-')&&k!==CACHE).map(k=>caches.delete(k))))).then(()=>self.clients.claim());});
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;const u=new URL(e.request.url);if(u.pathname.includes('/zoi/'))return; /* το Drag Life έχει δικό του sw.js */
const net=(u.origin===location.origin?fetch(u.href,{cache:'no-cache'}):fetch(e.request)).then(r=>{if(r.ok&&u.origin===location.origin){const c=r.clone();caches.open(CACHE).then(x=>x.put(e.request,c));}return r;});
e.respondWith(caches.match(e.request).then(hit=>{if(!hit)return net.catch(()=>caches.match('index.html'));
const t=new Promise(res=>setTimeout(()=>res(hit),2500));return Promise.race([net.catch(()=>hit),t]);}));});
