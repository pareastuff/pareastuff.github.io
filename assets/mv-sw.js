/* Μετακόμιση στο pareastuff.gr. Το φορτώνουν όλα τα sw.js. Δουλεύει μόνο στην παλιά διεύθυνση, και μόνο όταν εκείνη αρχίσει να στέλνει στη νέα.
   Τότε δείχνει μια μικρή σελίδα που παίρνει τις παρτίδες από την παλιά διεύθυνση και τις πάει στο mv.html της νέας. */
const MV_OLD='pareastuff.github.io',MV_NEW='https://pareastuff.gr';
const MV_PAGE=`<!DOCTYPE html><html lang="el"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Η Γειτονιά</title><style>body{margin:0;min-height:100vh;display:grid;place-items:center;text-align:center;background:#0f1240;color:#fff;font:700 20px/1.4 system-ui,sans-serif;padding:20px;box-sizing:border-box}a{color:#ffd23c}</style><body><p>Μετακομίζουμε στο pareastuff.gr<br>Παίρνω μαζί και τις παρτίδες σου…</p><script>
(async()=>{const N='${MV_NEW}',to=location.pathname+location.search;let h='';try{const o={},f={};for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(/^(firebase|seira-cloud)/.test(k))continue;(k.startsWith('tvgames-face:')?f:o)[k]=localStorage.getItem(k)}
const go=async d=>{const s=new TextEncoder().encode(JSON.stringify(d));let u=s,t='r';if(self.CompressionStream){u=new Uint8Array(await new Response(new Blob([s]).stream().pipeThrough(new CompressionStream('gzip'))).arrayBuffer());t='g'}let b='';for(let i=0;i<u.length;i+=32768)b+=String.fromCharCode.apply(null,u.subarray(i,i+32768));return t+btoa(b).replace(/\\+/g,'-').replace(/\\//g,'_').replace(/=+$/,'')};
if(Object.keys(o).length+Object.keys(f).length){h=await go({...o,...f});if(h.length>1500000)h=await go(o)}}catch(e){}
location.replace(N+'/mv.html?to='+encodeURIComponent(to)+(h?'#'+h:''))})()</script></body></html>`;
if(location.hostname===MV_OLD)self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.mode!=='navigate'||r.method!=='GET'||u.origin!==location.origin||!/(\/|\.html)$/.test(u.pathname))return;
  if(!u.pathname.startsWith(new URL('./',location.href).pathname))return;
  e.stopImmediatePropagation();
  const kept=()=>caches.match(r,{ignoreSearch:true}).then(h=>h||caches.match(u.pathname)).then(h=>h||caches.match(new URL('./',location.href).href)).then(h=>h||caches.match('index.html'));
  const net=fetch(u.href,{cache:'no-cache',redirect:'manual'}).then(async x=>{
    if(x.type!=='opaqueredirect')return x;
    /* η νέα διεύθυνση απαντάει κανονικά; αλλιώς μένουμε εδώ με το αντίγραφο */
    try{await fetch(MV_NEW+'/favicon-32.png?t='+Date.now(),{mode:'no-cors',cache:'no-store'})}catch(z){return await kept()||x}
    return new Response(MV_PAGE,{headers:{'content-type':'text/html; charset=utf-8'}})});
  const slow=new Promise(ok=>setTimeout(ok,6000)).then(kept).then(h=>h||net);
  e.respondWith(Promise.race([net.catch(()=>kept().then(h=>h||Response.error())),slow]))});
