importScripts('/assets/mv-sw.js');
/* Για την Παρέα: παίζει χωρίς internet. Με internet δείχνει πάντα τη νεότερη έκδοση: πρώτα το site, και το αντίγραφο μόνο αν αργεί ή δεν υπάρχει σύνδεση. */
const C='ptxo-vb'+'202701021600';
const CORE=['/assets/share.js','/assets/ihoi.js','/assets/zaris.js','/assets/pawn.js','/assets/ixos.js','/assets/kamera.js?v=2','./','index.html','questions.json','studio.css?v=1','kat/doro.svg','kat/acotar.svg','kat/akou.svg','kat/allo.svg','kat/asteia.svg','kat/biblia.svg','kat/diepop.svg','kat/drag.svg','kat/elpop.svg','kat/epistimi.svg','kat/eurovision.svg','kat/fagito.svg','kat/fantasy.svg','kat/games.svg','kat/genikes.svg','kat/geo.svg','kat/got.svg','kat/istoria.svg','kat/lotr.svg','kat/moda.svg','kat/mousiki.svg','kat/mytho.svg','kat/panel.svg','kat/politiki.svg','kat/pop_gr.svg','kat/popk.svg','kat/seires.svg','kat/simaia.svg','kat/sport.svg','kat/studio-k.svg','kat/studio.svg','kat/tainies.svg','kat/tech.svg','kat/vres.svg','kat/zoa.svg','floor.json','floorflags.json','drag.json','manifest.webmanifest','icon-192.png','icon-512.png','icon-maskable-512.png','icon-180.png','all-games.png','fonts/zen-greek.woff2','fonts/zen-latin.woff2','fonts/commissioner-greek.woff2','fonts/commissioner-latin.woff2','fonts/gfs-didot-greek.woff2','fonts/gfs-didot-latin.woff2','shows/kit.js','shows/ntm.js','shows/bb.js','shows/sv.js','shows/drag.js','shows/bach.js','shows/trt.js','shows/agents.js','shows/run.js','shows/show.css','../saloni/art.js','../saloni/art2.js','../saloni/retire.js'];
/* no-cache: ρωτάει το site αν άλλαξε το αρχείο, δεν εμπιστεύεται το παλιό αντίγραφο του browser */
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(CORE.map(u=>new Request(u,{cache:'no-cache'})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil((async()=>{
  const old=(await caches.keys()).filter(k=>k.startsWith('ptxo-v')&&k!==C);await Promise.all(old.map(k=>caches.delete(k)));await self.clients.claim();
  /* μία φορά: οι εκδόσεις πριν από αυτήν δεν ξέρουν να ανανεώνονται μόνες τους */
  if(old.some(k=>k<'ptxo-v202612220700'))for(const w of await self.clients.matchAll({type:'window'}))if(new URL(w.url).pathname.startsWith(new URL('./',self.location).pathname))w.navigate(w.url).catch(()=>{});
})())});
const put=(r,res)=>{if(res&&(res.ok||res.type==='opaque')){const k=res.clone();return caches.open(C).then(c=>c.put(r,k))}};
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url),same=u.origin===location.origin;
  const font=/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname);if(!same&&!font)return;
  const hit=()=>caches.open(C).then(c=>c.match(r,{ignoreSearch:same}).then(h=>h||(r.mode==='navigate'?c.match('index.html'):undefined)));
  if(same&&/\/$|\.html$/.test(u.pathname)){
    const net=fetch(u.href,{cache:'no-cache'}).then(res=>{e.waitUntil(put(u.origin+u.pathname,res)||Promise.resolve());return res.ok?res:hit().then(h=>h||res)});
    e.waitUntil(net.catch(()=>{}));
    const slow=new Promise(ok=>setTimeout(ok,4000)).then(hit).then(h=>h||net);
    e.respondWith(Promise.race([net.catch(()=>hit().then(h=>h||Response.error())),slow]));return}
  e.respondWith(hit().then(h=>{const net=fetch(same?new Request(r.url,{cache:'no-cache'}):r).then(res=>{put(r,res);return res}).catch(()=>h||Response.error());if(h)e.waitUntil(net);return h||net}))});
