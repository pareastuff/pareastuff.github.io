/* Μία σελίδα, δύο ρόλοι: μεγάλη οθόνη ή κινητό παίκτη. */
(()=>{
const A=document.getElementById('app'),E=(t,c,h)=>{const e=document.createElement(t);if(c)e.className=c;if(h!=null)e.innerHTML=h;return e},H=s=>String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;');
const ls={g:k=>{try{return localStorage.getItem(k)}catch(e){return null}},s:(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}}};
const hashC=()=>TVNet.read(decodeURIComponent(location.hash.slice(1)));
const TVU=/smart-?tv|web0s|webos|tizen(?!.*mobile)|netcast|hbbtv|googletv|android ?tv|bravia|aft[a-z]{1,3}\b|crkey|viera|vidaa|hisense|roku/i.test(navigator.userAgent);
const small=matchMedia('(pointer:coarse)').matches&&Math.min(innerWidth,innerHeight)<600&&!TVU;
const SITE=location.host.replace(/^www\./,'')+location.pathname.replace(/index\.html$/,'').replace(/\/$/,'');
let room,code='',im={},frame=null;
const netBar=()=>TVNet.ref('.info/connected').on('value',s=>{clearTimeout(netBar.t);if(s.val())document.getElementById('net').className='off';else netBar.t=setTimeout(()=>document.getElementById('net').className='',2500)});
/* εικόνες που ήρθαν μία φορά και ξαναχρησιμοποιούνται */
function pics(root){root.querySelectorAll('img').forEach(e=>{const s=e.getAttribute('src')||'';if(s.startsWith('tvim:')){const h=s.slice(5);if(im[h]&&im[h]!==1)e.setAttribute('src',im[h]);else{e.removeAttribute('src');e.dataset.w=h;if(!im[h]){im[h]=1;const get=()=>room.child('im/'+h).once('value').then(v=>{const x=v.val();if(!x)return void setTimeout(get,700);im[h]=x;document.querySelectorAll('img[data-w="'+h+'"]').forEach(q=>{q.src=x;delete q.dataset.w})});get()}}}
  else if(s.startsWith('tvcv:')){e.setAttribute('src',im.cv||'');e.dataset.cvs=1}})}
const watchCv=()=>room.child('cv').on('value',s=>{im.cv=s.val()||'';document.querySelectorAll('img[data-cvs]').forEach(e=>e.src=im.cv)});
function paint(el,h){const t=document.createElement('template');t.innerHTML=h;const qp=document.getElementById('qp');if(qp&&el.id==='tvfit'){const d=E('div');d.append(...t.content.querySelectorAll('.quip'));tvMorph(qp,d)}else t.content.querySelectorAll('.quip').forEach(e=>e.remove());pics(t.content);const d=E('div');d.append(t.content);tvMorph(el,d)}
const dots=(n,of)=>`<div class="dots">${Array.from({length:of||0},(_,i)=>`<u class="${i<n?'on':''}"></u>`).join('')}</div>`;
const msg=(i,b,s,x)=>`<div class="tvmsg"><i>${i}</i><b>${H(b)}</b>${s?`<span>${H(s)}</span>`:''}${x||''}</div>`;
const body=c=>{document.body.className=c};
/* ---------- τηλεόραση ---------- */
async function screen(){body('tvp ptv nvy');A.innerHTML=msg('📺','Μισό λεπτό…');await TVNet.start();netBar();
  const old=ls.g('tv-room');code='';
  if(old&&/^\d{5}$/.test(old)){const r=TVNet.ref('r/'+old),t=(await r.child('t').once('value').catch(()=>({val:()=>null}))).val();if(t&&t.u===TVNet.uid()&&TVNet.now()-t.t<6*36e5){code=old;room=r}else if(t&&t.u===TVNet.uid())r.remove().catch(()=>{})}
  if(!code)for(let k=0;k<6&&!code;k++){const c=TVNet.code(),r=TVNet.ref('r/'+c),t=(await r.child('t').once('value')).val();if(t&&TVNet.now()-t.t<12*36e5)continue;try{await r.remove().catch(()=>{});await r.child('t').set({u:TVNet.uid(),t:firebase.database.ServerValue.TIMESTAMP});code=c;room=r}catch(e){}}
  if(!code)return void(A.innerHTML=msg('😕','Δεν άνοιξε δωμάτιο','Δες αν έχει ίντερνετ η τηλεόραση και ξαναφόρτωσε τη σελίδα.'));
  ls.s('tv-room',code);let ppl={},h=null;const redraw=()=>frame&&h&&h.on!==0||frame&&h?stage():welcome(ppl,h);
  room.child('p').on('value',s=>{ppl=s.val()||{};redraw()});room.child('h').on('value',s=>{h=s.val();if(!h)frame=null;redraw()});watchCv();
  TVNet.watch(room.child('s'),f=>{frame=f&&!['menu','setup'].includes(f.g)?f:f?{...f,menu:1}:null;if(frame&&frame.menu)frame=null;redraw()});
  try{navigator.wakeLock&&navigator.wakeLock.request('screen').catch(()=>{})}catch(e){}
  addEventListener('resize',fit);setInterval(fit,1500)}
function welcome(p,h){body('tvp ptv wlc');A._s=0;const L=Object.values(p).filter(x=>x&&x.on),u=location.origin+location.pathname.replace(/index\.html$/,'')+'#'+code;
  const lead=h&&h.on&&p[h.u]?p[h.u].n:'',now=lead?`Ο αρχηγός (${H(lead)}) διαλέγει παιχνίδι. Μπορείτε να μπείτε κι άλλοι.`:L.length?'Τώρα ένας από εσάς πατάει στο κινητό του «Εγώ είμαι ο αρχηγός».':'Περιμένω να μπείτε…';
  const ht=`<div class="wel"><div class="ql"><div class="q">${tvQR(u)}</div><p>Κωδικός</p><div class="cd">${code.slice(0,2)}<s></s>${code.slice(2)}</div></div><div class="wr"><h1>Παίξτε από τα κινητά σας</h1><ol><li><b>Άνοιξε την κάμερα του κινητού σου</b> και δείξε το τετράγωνο. Πάτα το link που θα βγει.<small>Δεν πιάνει; Μπες στο ${H(SITE)} και γράψε τον κωδικό.</small></li><li><b>Γράψε το όνομά σου</b> και πάτα «Μπαίνω». Το κάνετε όλοι.</li><li><b>Ένας γίνεται αρχηγός</b> και διαλέγει παιχνίδι από το κινητό του.</li></ol><div class="nw">${now}</div><div class="pl">${L.map(x=>`<span>${x.n===lead?'👑 ':''}${H(x.n)}</span>`).join('')}</div></div></div>`;if(A._w!==ht||!A.querySelector('.wel')){A._w=ht;A.innerHTML=ht}}
function stage(){const f=frame,m=f.m;body('tvp ptv '+f.b);if(!A._s){A.innerHTML='<div id="top"><span class="g"></span><span class="c"></span></div><div id="stg"><div id="tvfit"></div></div><div id="qp"></div><div id="now" hidden></div>';A._s=1}
  const q=s=>A.querySelector(s);q('#top .g').textContent=f.t||'';q('#top .c').textContent=SITE+' · '+TVNet.show(code);const now=q('#now'),F=q('#tvfit');
  const big=m&&!f.h;let h=f.h||'';if(big)h=m.k==='par'?msg('🤫','Κρυφή επιλογή','Κοιτάξτε τα κινητά σας',dots(m.n,m.of)):msg('📱',m.t&&m.t!=='clock'?m.t:(m.who||[]).join(', ')+', κοίτα το κινητό σου',m.t&&m.t!=='clock'?'':m.here?'Δώστε του το κινητό του αρχηγού':'Οι άλλοι περιμένουν. Μην κοιτάτε!');
  F.classList.toggle('bigm',!!big);paint(F,h);now.hidden=!(m&&m.k==='bar'&&f.h);if(!now.hidden)now.textContent=m.x||'Παίζει: '+m.who.slice(0,4).join(', ')+(m.who.length>4?'…':'');fit()}
/* χωράει πάντα ολόκληρη: δοκιμάζει τρία πλάτη και κρατάει όποιο φαίνεται πιο μεγάλο */
function fit(){const F=document.getElementById('tvfit'),S=document.getElementById('stg');if(!F||!S)return;const W=S.clientWidth,Hh=S.clientHeight-(document.getElementById('now').hidden?0:Hn());if(F.classList.contains('bigm')){F.classList.remove('pan');F.style.cssText=`width:${W}px;height:${S.clientHeight}px;transform:translateX(-50%)`;return}
  let best=0,bw=0;for(const w of [Math.min(W,1180),900,680]){F.style.width=w+'px';F.style.height='auto';F.style.transform='none';const s=Math.min(W/w,Hh/Math.max(60,F.scrollHeight),1.9);if(s>best*1.06){best=s;bw=w}}
  /* πολύ μακριά σελίδα (αποτελέσματα, οδηγίες): μεγαλώνει και κυλάει μόνη της αργά */
  if(best<.6){const w=Math.min(W,900);F.style.width=w+'px';const s=Math.min(1.15,W/w),h=F.scrollHeight*s,over=h-Hh;F.style.transform=`translate(${-w*s/2}px,0) scale(${s})`;F.style.setProperty('--py',-over-16+'px');F.style.setProperty('--pt',Math.max(8,over/45)+'s');F.classList.add('pan');return}F.classList.remove('pan');
  F.style.width=bw+'px';const h=F.scrollHeight*best;F.style.transform=`translate(${-bw*best/2}px,${Math.max(0,(Hh-h)/2)}px) scale(${best})`}
const Hn=()=>document.getElementById('now').offsetHeight*1.25;
/* ---------- κινητό ---------- */
function join(err){body('tvp phn nvy');const c=hashC();A.innerHTML=`<form class="jn"><h1>Μπες στην παρέα</h1>${c.length===5?`<p>Κωδικός <b>${c}</b> <button type="button" class="lk" id="jx">Άλλαξέ τον</button></p>`:'<p>Ο κωδικός είναι οι 5 αριθμοί που δείχνει η τηλεόραση.</p>'}<label ${c.length===5?'hidden':''}>Κωδικός<input class="cdi" id="jc" maxlength="6" inputmode="numeric" pattern="[0-9 ]*" autocomplete="off" value="${H(c||'')}" placeholder="12345"></label><label>Το όνομά σου<input id="jnm" maxlength="18" autocomplete="off" value="${H(ls.g('tv-name')||'')}" placeholder="π.χ. Μαρία"></label><p class="err" aria-live="polite">${H(err||'')}</p><button class="jb">Μπαίνω</button><button type="button" class="jb w" id="jt">Αυτή η οθόνη είναι η τηλεόραση</button></form>`;
  const jx=A.querySelector('#jx');if(jx)jx.onclick=()=>{jx.parentNode.remove();const i=A.querySelector('#jc');i.closest('label').hidden=false;i.value='';i.focus()};
  A.querySelector('#jt').onclick=()=>{ls.s('tv-role','tv');location.hash='';location.reload()};
  A.querySelector('form').onsubmit=e=>{e.preventDefault();const c=TVNet.read(A.querySelector('#jc').value),n=A.querySelector('#jnm').value.trim().replace(/\s+/g,' ');const er=t=>A.querySelector('.err').textContent=t;if(c.length!==5)return er('Ο κωδικός είναι 5 αριθμοί.');if(!n)return er('Γράψε το όνομά σου.');ls.s('tv-name',n);location.hash=c;ls.s('tv-in',c);enter(c,n)}}
async function enter(c,n){code=c;A.innerHTML=msg('📱','Μπαίνω…');try{await TVNet.start();room=TVNet.ref('r/'+c);const t=(await room.child('t').once('value')).val();if(!t)return join('Δεν βρήκα τηλεόραση με αυτόν τον κωδικό. Κοίτα τον ξανά στην οθόνη της.')}catch(e){return join('Δεν συνδέθηκα. Δες το ίντερνετ και ξαναπροσπάθησε.')}
  netBar();const u=TVNet.uid(),P=room.child('p');const all=(await P.once('value')).val()||{};
  /* δύο με το ίδιο όνομα: αν ο άλλος έφυγε, παίρνεις τη θέση του */
  for(const k in all)if(k!==u&&TVNet.norm(all[k].n)===TVNet.norm(n)&&all[k].on)return join('Υπάρχει ήδη «'+n+'». Γράψε κάτι λίγο διαφορετικό.');
  const mine=P.child(u),hi=()=>{mine.set({n,on:1});mine.child('on').onDisconnect().set(0)};TVNet.ref('.info/connected').on('value',s=>s.val()&&hi());
  let h=null,f=null,last={};const draw=()=>{if(!h||!h.on)return lobby(h,n);pad(f,n)};
  room.child('h').on('value',s=>{h=s.val();if(h&&h.u===u&&h.on)return void(location.href=game(n));draw()});room.child('t').on('value',s=>{if(!s.val()){join('Η τηλεόραση έκλεισε το δωμάτιο.')}});
  TVNet.watch(room.child('c/'+u),x=>{f=x;frame=x;document.body.classList.remove('busy');draw()});watchCv();wire(u);
  try{navigator.wakeLock&&navigator.wakeLock.request('screen').catch(()=>{})}catch(e){}}
const game=n=>new URL('../giatinparea/',location.href).href+'?tv='+code+'&n='+encodeURIComponent(n);
function lobby(h,n){body('tvp phn nvy');A._p=0;A.innerHTML=`<div class="jn"><h1>Μπήκες, ${H(n)}!</h1>${h?'<p>Το κινητό του αρχηγού αποσυνδέθηκε. Αν κλείδωσε η οθόνη του, ας την ανοίξει και θα συνεχίσετε.</p>':'<p>Μένει να βρείτε ποιος θα είναι ο αρχηγός. Ένας μόνο.</p>'}<a class="jb${h?' w':''}" href="${H(game(n))}">${h?'Γίνομαι εγώ αρχηγός':'👑 Εγώ είμαι ο αρχηγός'}</a><p>${h?'Αν γίνεις εσύ, το παιχνίδι ξεκινάει από την αρχή.':'Ο αρχηγός διαλέγει παιχνίδι και πατάει «Συνέχεια». Παίζει κι αυτός κανονικά.'}</p>${h?'':'<div class="or">Δεν είσαι εσύ; Μην πατήσεις τίποτα. Κράτα τη σελίδα ανοιχτή και το παιχνίδι θα βγει μόνο του.</div>'}</div>`}
const LB={turn:'Σειρά σου',sec:'Κρυφό, μην το δείξεις',judge:'Εσύ κρίνεις',buzz:'Έτοιμος;',pick:'Διάλεξε',wait:'Κοίτα την τηλεόραση',hw:'Οδηγίες',done:'Έτοιμο'};
let lk='';function pad(f,n){const k=f&&f.m?f.m.k:'wait';body('tvp phn '+(f&&!/^(menu|setup)$/.test(f.g)&&f.b||'nvy'));if(!A._p){A.innerHTML='<div class="pt"><b></b><i></i></div><div id="pad"></div>';A._p=1}
  const t=A.querySelector('.pt');t.className='pt '+k;t.querySelector('b').textContent=n;t.querySelector('i').textContent=LB[k]||'';
  const h=f&&f.h?f.h:k==='hw'?msg('📱','Τι κάνεις εσύ',f.m.t):k==='done'?msg('✅','Έτοιμο!',f.m.of?f.m.n+' από '+f.m.of+' τελείωσαν':''):msg('📺','Κοίτα την τηλεόραση',f&&(f.g==='menu'||f.g==='setup')||!f?'Ο αρχηγός διαλέγει παιχνίδι. Μόλις χρειαστεί να πατήσεις κάτι, θα βγει εδώ.':'');
  const pd=A.querySelector('#pad');paint(pd,h);
  const nk=k+(f?f.v:'');if(lk&&lk.replace(/\d+$/,'')!==k&&['turn','sec','judge'].includes(k)){scrollTo(0,0);beep()}lk=nk;draws(pd)}
let ac=null;const beep=()=>{try{ac=ac||new (window.AudioContext||webkitAudioContext)();if(ac.state==='suspended')ac.resume();const o=ac.createOscillator(),g=ac.createGain();o.frequency.value=880;g.gain.setValueAtTime(.12,ac.currentTime);g.gain.exponentialRampToValueAtTime(.001,ac.currentTime+.35);o.connect(g).connect(ac.destination);o.start();o.stop(ac.currentTime+.36)}catch(e){}try{navigator.vibrate&&navigator.vibrate(120)}catch(e){}};
/* πατήματα προς τον αρχηγό */
let seq=0;function send(u,a){if(!frame)return;room.child('a').push({u,v:frame.v,id:u.slice(0,5)+(++seq)+Date.now().toString(36),...a}).catch(()=>{})}
function wire(u){const pad_=e=>e.target.closest&&e.target.closest('#pad');
  const fields=()=>{const f={};document.querySelectorAll('#pad [data-me][data-tvn]').forEach(x=>{f[x.dataset.tvn]=x.type==='checkbox'?x.checked:x.value;delete x.dataset.me});return f};
  A.addEventListener('input',e=>{if(pad_(e)&&e.target.type!=='file')e.target.dataset.me=1});
  A.addEventListener('change',async e=>{const i=e.target;if(!pad_(e)||i.type!=='file'||!i.files[0])return;try{const b=await createImageBitmap(i.files[0]),k=Math.min(1,1000/Math.max(b.width,b.height)),c=E('canvas');c.width=b.width*k;c.height=b.height*k;c.getContext('2d').drawImage(b,0,0,c.width,c.height);const l=i.closest('[data-tvn]')||i;send(u,{k:'file',n:+l.dataset.tvn,x:c.toDataURL('image/jpeg',.8)})}catch(x){}i.value=''});
  A.addEventListener('keydown',e=>{if(e.key==='Enter'&&pad_(e)&&e.target.tagName==='INPUT'){const b=document.querySelector('#pad [data-poll],#pad .row button.go,#pad .row button.ok');if(b){e.preventDefault();b.click()}}});
  A.addEventListener('click',e=>{if(!pad_(e))return;const pq=e.target.closest('[data-poll]');if(pq){const i=document.querySelector('#pad [data-pin]');if(i&&!i.value.trim())return i.focus();send(u,{k:'poll',x:i?i.value:pq.dataset.poll,key:frame.m.key});if(navigator.vibrate)navigator.vibrate(25);return}const b=e.target.closest('[data-tvn]');if(!b||b.disabled||b.tagName==='CANVAS'||/^(INPUT|TEXTAREA)$/.test(b.tagName)&&b.type!=='checkbox'||b.matches('label.bbcam')||b.matches('.trthold,#agPeek'))return;if(b.tagName==='A'&&/^https?:/.test(b.getAttribute('href')||'')){b.target='_blank';return}if(b.tagName!=='SUMMARY')e.preventDefault();
    const f=fields();send(u,Object.keys(f).length?{k:'ck',n:+b.dataset.tvn,f}:{k:'ck',n:+b.dataset.tvn});b.classList.add('pressed');document.body.classList.add('busy');setTimeout(()=>document.body.classList.remove('busy'),900);if(navigator.vibrate)navigator.vibrate(15)});
  /* κρατάω πατημένο για να δω: γίνεται εδώ, χωρίς να φύγει τίποτα */
  const hold=v=>e=>{const h=e.target.closest&&e.target.closest('.trthold,#agPeek');if(!v)document.querySelectorAll('#pad .trthold.on,#pad .peek').forEach(x=>x.classList.remove('on','peek'));if(!h||!pad_(e))return;if(v){e.preventDefault();h.classList.add('on');const g=document.getElementById('agGrid');if(h.id==='agPeek'&&g)g.classList.add('peek')}};
  document.addEventListener('pointerdown',hold(1));['pointerup','pointercancel'].forEach(t=>document.addEventListener(t,hold(0)));document.addEventListener('contextmenu',e=>{if(e.target.closest('.trthold,#agPeek'))e.preventDefault()});
  /* ζωγραφική: η γραμμή φαίνεται αμέσως εδώ και πηγαίνει λίγο λίγο στην τηλεόραση */
  let pts=[],down=0,cn=0,tm=0;const flush=()=>{tm=0;if(pts.length){send(u,{k:'cv',n:cn,x:pts});pts=[]}},q=e=>{const c=e.target,r=c.getBoundingClientRect();return[+((e.clientX-r.left)/r.width).toFixed(4),+((e.clientY-r.top)/r.height).toFixed(4)]};
  const pen=()=>{const o=document.querySelector('#pad .pztools button.on[data-v]');return o?o.dataset.v:'#1d1033'};
  document.addEventListener('pointerdown',e=>{if(e.target.id!=='pzCv')return;e.preventDefault();cn=+e.target.dataset.tvn;down=1;e.target._l=q(e);pts.push([...e.target._l,0])});
  document.addEventListener('pointermove',e=>{if(!down||e.target.id!=='pzCv')return;e.preventDefault();const p=q(e),c=e.target,g=c.getContext('2d'),l=c._l;g.lineCap='round';g.strokeStyle=pen();const w=pen()==='#fff'?22:4;g.lineWidth=w*c.width/c.clientWidth;g.beginPath();g.moveTo(l[0]*c.width,l[1]*c.height);g.lineTo(p[0]*c.width,p[1]*c.height);g.stroke();c._l=p;pts.push([...p,1]);if(!tm)tm=setTimeout(flush,110)});
  ['pointerup','pointercancel'].forEach(t=>document.addEventListener(t,e=>{if(!down)return;down=0;const c=document.getElementById('pzCv');if(c&&c._l)pts.push([...c._l,2]);flush()}));
  A.addEventListener('click',e=>{const b=e.target.closest('[data-a=clr],[data-a=undo]'),c=document.getElementById('pzCv');if(b&&c){c._re=1;setTimeout(()=>{const i=new Image;i.onload=()=>{const g=c.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,c.width,c.height);g.drawImage(i,0,0,c.width,c.height)};if(im.cv)i.src=im.cv},700)}})}
function draws(p){const c=p.querySelector('#pzCv');if(c&&!c._ok){c._ok=1;c.width=c.clientWidth*2;c.height=c.clientHeight*2;const g=c.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,c.width,c.height)}}
/* ---------- αρχή ---------- */
const c0=hashC(),role=ls.g('tv-role');
if(c0){const n=ls.g('tv-name');if(n&&ls.g('tv-in')===c0)enter(c0,n);else join()}
else if(small&&role!=='tv')join();else{screen().catch(e=>{console.error(e);A.innerHTML=msg('😕','Δεν συνδέθηκε','Δες το ίντερνετ της τηλεόρασης και ξαναφόρτωσε τη σελίδα.')});if(role!=='tv'&&!TVU){const b=E('button','sw','Μπαίνω με αυτή τη συσκευή ως παίκτης');b.onclick=()=>{ls.s('tv-role','p');join()};document.body.append(b)}}
if(role==='p'&&!c0&&!small)join();
})();
