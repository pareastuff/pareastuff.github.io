importScripts('/assets/mv-sw.js');
/* Drag Life · δουλεύει και χωρίς ίντερνετ. Άλλαζε το όνομα CACHE σε κάθε έκδοση. Δεν αγγίζει την cache του Drag Race. */
const CACHE='drag-life-202612281600',CORE=['/assets/share.js','/assets/ihoi.js','/assets/ihoi-dom.js','/assets/ixos.js','./','index.html','style.css','fonts.css','manifest.webmanifest','icon-192.png','all-games.png','icon-512.png','title.png','../queens.js','../icon-192.png',...['fast','looks','data1','data2','data3','data4','data5','sisters','sisters2','city','rooms','game','ui1','ui2','ui3','shops','cities','stage2','stage3','stage4','stage5','bars','stage6','people7','stage7','stage8','menu','main'].map(f=>f+'.js')];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(CORE)));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('drag-life-')&&x!==CACHE).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;const u=new URL(e.request.url);if(u.origin!==location.origin)return;
e.respondWith(fetch(e.request).then(r=>{if(r.ok){const c=r.clone();caches.open(CACHE).then(x=>x.put(e.request,c))}return r}).catch(()=>caches.open(CACHE).then(c=>c.match(e.request,{ignoreSearch:true})).then(h=>h||caches.open(CACHE).then(c=>c.match('index.html')))))});
