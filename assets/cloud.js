/* Προφίλ με Google, προαιρετικό. Κρατάει τις παρτίδες όλων των παιχνιδιών και τις φέρνει στις άλλες συσκευές.
   Στη βάση: u/<χρήστης>/m περιγραφές, s παρτίδες, o η προηγούμενη παρτίδα, me όνομα, πιόνι και τρόπαια. */
const Cloud=(()=>{
const SV={ekpompi:['ekpompi:'],vivliopoleio:['vivliopoleio:'],giatinparea:['tvshow-','tvgames-','ptxo-'],drag:['drq2-','dragLife','dl-'],topmodel:['topmodel-save'],masterchef:['masterchef'],primetime:['primetime.'],ploio:['to-teleftaio-ploio'],velonia:['velonia-'],rififi:['to-rififi'],trapezi:['protoTrapezi.'],soldout:['soldout_save'],koumpi:['koumpi_save'],douze:['dodeka-'],eisitirio:['xoris-eisitirio'],rantevou:['ep7:'],blackout:['blackout-'],souxe:['platina.'],dailies:['pareastuff_dailies_v1']};
const NO=['tvgames-face:','pareastuff_dailies_v1_']; /* φωτογραφίες προσώπων δεν φεύγουν ποτέ από τη συσκευή */
const NAME=id=>id==='drag'?'Η Κούρσα του Στέμματος και Drag Life':id==='dailies'?'Τα Dailies':(byId(id)||{name:id}).name,ICO=id=>dir(byId(id==='drag'?'dragrace':id)||{id})+'icon-192.png?v=8';
const pr=id=>{const f=i=>{const p=prog(i);return p?p.l:''};return id==='drag'?[f('dragrace'),f('draglife')].filter(Boolean).join(' · '):f(id)};
let au,db,me=null,ready=null,run=null,last=0,note='',use=0;const rest=()=>{if(!run&&!use)db.goOffline()};
/* κάτι δικό μου στη βάση, μόνο με προφίλ */
async function own(f){await load();if(!me)throw new Error('login');use++;db.goOnline();try{return await slow(f(db,me.uid),30000)}finally{use--;rest()}}
const keys=id=>{const o=[];for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(SV[id].some(p=>k.startsWith(p))&&!NO.some(p=>k.startsWith(p)))o.push(k)}return o.sort()};
const raw=id=>{const K=keys(id);return K.length?JSON.stringify(K.map(k=>[k,localStorage.getItem(k)])):''};
const hash=s=>{if(!s)return'';let a=5381,b=52711;for(let i=0;i<s.length;i++){const c=s.charCodeAt(i);a=a*33^c;b=b*31^c;a|=0;b|=0}return(a>>>0).toString(36)+(b>>>0).toString(36)+s.length.toString(36)};
const b64=u=>{let s='';for(let i=0;i<u.length;i+=32768)s+=String.fromCharCode.apply(null,u.subarray(i,i+32768));return btoa(s)},un=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
const pipe=async(u,T)=>new Uint8Array(await new Response(new Blob([u]).stream().pipeThrough(T)).arrayBuffer());
const pack=async s=>{const u=new TextEncoder().encode(s);return self.CompressionStream?'g:'+b64(await pipe(u,new CompressionStream('gzip'))):'r:'+b64(u)};
const unpack=async s=>{const u=un(s.slice(2));return new TextDecoder().decode(s[0]==='g'?await pipe(u,new DecompressionStream('gzip')):u)};
const js=u=>new Promise((ok,no)=>{const s=document.createElement('script');s.src=u;s.onload=ok;s.onerror=()=>no(new Error('net'));document.head.append(s)});
const load=()=>ready=ready||(async()=>{if(!self.firebase){await js('assets/fb/app.js');await Promise.all([js('assets/fb/auth.js'),js('assets/fb/database.js')])}firebase.initializeApp(CLOUD);au=firebase.auth();au.languageCode='el';db=firebase.database();db.goOffline();
  await new Promise(ok=>{let f=1;au.onAuthStateChanged(u=>{me=u&&!u.isAnonymous?u:null;if(f){f=0;ok()}btn_()})})})().catch(e=>{ready=null;throw e});
const at=p=>db.ref('u/'+me.uid+(p?'/'+p:''));
const slow=(p,ms=25000)=>Promise.race([p,new Promise((_,no)=>setTimeout(()=>no(new Error('net')),ms))]);
const base=()=>{const L=J('seira-cloud',{});return L.u===me.uid?L:{u:me.uid,g:{},n:''}};
/* ---- μία παρτίδα πάει ή έρχεται ---- */
async function push(id,s,L,old){const t=Date.now(),h=hash(s),up={['m/'+id]:{t,h,p:s?pr(id).slice(0,160):''},['s/'+id]:s?await pack(s):null};if(old){const v=(await slow(at('s/'+id).get())).val();if(v)up['o/'+id]=v}await slow(at().update(up));L.g[id]={t,h};JS('seira-cloud',L)}
async function pull(id,r,L){let s='';if(r.h){const v=(await slow(at('s/'+id).get())).val();if(!v)return false;s=await unpack(v)}const had=keys(id).map(k=>[k,localStorage.getItem(k)]);
  try{had.forEach(x=>localStorage.removeItem(x[0]));if(s)JSON.parse(s).forEach(([k,v])=>localStorage.setItem(k,v))}catch(e){keys(id).forEach(k=>localStorage.removeItem(k));had.forEach(([k,v])=>localStorage.setItem(k,v));throw new Error('full')}
  L.g[id]={t:r.t,h:r.h||''};JS('seira-cloud',L);return true}
/* ---- όνομα, πιόνι, τρόπαια: ενώνονται, δεν χάνεται τίποτα ---- */
async function mine(L){const v=safe(()=>null)||(await slow(at('me').get())).val(),R=v?safe(()=>JSON.parse(v),{}):{},o=J('seira-open',{}),s=st(),u=(a,b)=>[...new Set([...(a||[]),...(b||[])])];
  const tro=u(J('seira-tro',[]),R.tro),op={...o};for(const k in R.open||{})op[k]=Math.max(op[k]||0,R.open[k]);const S={rolls:Math.max(s.rolls||0,(R.st||{}).rolls||0),days:Math.max(s.days||0,(R.st||{}).days||0)};
  const lp=J('seira-pawn'),pawn=!lp||L.pw&&JSON.stringify(lp)===L.pw?R.pawn||lp:lp,n=L.nn||R.n||(me.displayName||'').split(' ')[0]||'Παίκτης';
  const lf=J('seira-fav'),fav=!lf||L.fv&&JSON.stringify(lf)===L.fv?R.fav||lf:lf;if(fav){JS('seira-fav',fav);L.fv=JSON.stringify(fav)}JS('seira-tro',tro);JS('seira-open',op);JS('seira-st',S);if(pawn){JS('seira-pawn',pawn);L.pw=JSON.stringify(pawn)}L.n=n;delete L.nn;JS('seira-cloud',L);
  const w=JSON.stringify({n,tro:[...tro].sort(),open:op,st:S,pawn:pawn||null,fav:fav||null});if(w!==v)await slow(at('me').set(w))}
/* ---- συγχρονισμός ---- */
function sync(loud){if(!me)return Promise.resolve();if(run)return run;run=(async()=>{note='Ελέγχω…';show();let came=[],sent=0,ask=[];
  try{db.goOnline();const L=base(),M=(await slow(at('m').get())).val()||{};await mine(L);
   for(const id in SV){const s=raw(id),h=hash(s),b=L.g[id],r=M[id],lc=b?b.h!==h:!!s,rc=!!r&&(!b||b.t!==r.t);
    if(!lc&&!rc)continue;
    /* τα Dailies δεν ρωτάνε ποτέ «ποια κρατάμε»: ενώνονται */
    if(id==='dailies'&&s&&rc&&r.h&&r.h!==h){const v=(await slow(at('s/'+id).get())).val();if(v){DAILIES.join(await unpack(v));const j=raw(id);if(hash(j)===r.h){L.g[id]={t:r.t,h:r.h};JS('seira-cloud',L)}else{await push(id,j,L);sent++}if(j!==s)came.push(id);DAILIES.icon();continue}}
    if(rc&&r.h===h){L.g[id]={t:r.t,h};JS('seira-cloud',L);continue}
    if(lc&&!rc){await push(id,s,L,!s||!!b&&!pr(id));sent++}
    else if(!lc||!s||(r.p&&!pr(id))){if(await pull(id,r,L))came.push(id)}
    else if(!r.h||(!r.p&&pr(id))){await push(id,s,L,1);sent++}
    else ask.push([id,r])}
   for(const[id,r]of ask){const k=await choose(id,r);if(k==='here'){db.goOnline();await push(id,raw(id),L,1);sent++}else if(k==='there'){db.goOnline();if(await pull(id,r,L))came.push(id)}}
   last=Date.now();note='Όλα σώθηκαν στις '+new Date(last).toLocaleTimeString('el-GR',{hour:'2-digit',minute:'2-digit',hour12:false})+'.';
   again();if(came.length)flash(came.length===1?`Ήρθε η παρτίδα σου: <b>${NAME(came[0])}</b>`:`Ήρθαν οι παρτίδες σου από ${came.length} παιχνίδια`);else if(loud)flash('Όλα σώθηκαν.')}
  catch(e){note=e.message==='full'?'Δεν χωράει άλλο σε αυτή τη συσκευή.':/permission/i.test(e.message+e.code)?'Η βάση δεν δέχτηκε την αποθήκευση.':'Δεν υπάρχει σύνδεση τώρα. Οι παρτίδες σου μένουν εδώ και θα σωθούν μετά.';if(loud)flash(note)}
  finally{run=null;rest();btn_();show()}if(self.FIL&&FIL.on()&&me)own(FIL.pull).catch(()=>{})})();return run}
/* ---- δύο διαφορετικές παρτίδες: διαλέγει ο παίκτης ---- */
const when=t=>new Date(t).toLocaleString('el-GR',{day:'numeric',month:'long',hour:'2-digit',minute:'2-digit',hour12:false});
const choose=(id,r)=>new Promise(ok=>{open_('Ποια κρατάμε;',`<div class="pcl"><p class="lead">Έχεις δύο διαφορετικές παρτίδες στο <b>${NAME(id)}</b>.</p><button class="op" data-k="here"><b>Αυτή τη συσκευή</b><span>${H(pr(id)||'Χωρίς περιγραφή')}</span></button><button class="op" data-k="there"><b>Το προφίλ σου</b><span>${H(r.p||'Χωρίς περιγραφή')}</span><small>Σώθηκε ${when(r.t)}</small></button><p class="tip">Η άλλη φεύγει. Αν δεν είσαι σίγουρος, κλείσε το παράθυρο και θα σε ξαναρωτήσω.</p></div>`);
  let d=0;const end=k=>{if(d)return;d=1;$('dlg').removeEventListener('close',no);if(k)$('dlg').close();ok(k)},no=()=>end('');$('dlg').addEventListener('close',no);document.querySelectorAll('.pcl .op').forEach(b=>b.onclick=()=>end(b.dataset.k))});
/* ---- οθόνες ---- */
const G='<svg viewBox="0 0 48 48" aria-hidden="true"><path fill="#4285F4" d="M45 24.500c0-1.600-.1-2.800-.4-4H24v7.500h12c-.2 2-1.500 4.900-4.400 6.900l6.800 5.200c4-3.700 6.600-9.200 6.600-15.600Z"/><path fill="#34A853" d="M24 46c5.900 0 10.900-2 14.500-5.300l-6.900-5.300c-1.800 1.300-4.300 2.200-7.600 2.200-5.800 0-10.700-3.800-12.500-9.100l-7.100 5.500C8 41.100 15.400 46 24 46Z"/><path fill="#FBBC05" d="M11.500 28.500c-.5-1.400-.7-2.900-.7-4.500s.3-3.100.7-4.500L4.400 14C2.900 17 2 20.400 2 24s.9 7 2.400 10l7.100-5.500Z"/><path fill="#EA4335" d="M24 10.400c4.100 0 6.900 1.800 8.500 3.300l6.100-6C34.900 4.200 29.900 2 24 2 15.400 2 8 6.900 4.400 14l7.100 5.500c1.800-5.300 6.700-9.100 12.500-9.100Z"/></svg>';
let up=0;const btn_=()=>{if(D)drawBar()};
const name=()=>{const L=J('seira-cloud',{});return CLOUD&&J('seira-cloud-on',0)?L.n||'Το προφίλ σου':''};
/* επισκέπτης χωρίς προφίλ: μόνο για γνώμη και ψήφο */
async function guest(f){await load();if(!au.currentUser)await slow(au.signInAnonymously());db.goOnline();try{return await slow(f(db,au.currentUser.uid))}finally{rest()}}
function show(){if(up&&$('dlg').open&&$('pfb'))body()}
function body(){const b=$('pfb');if(!b)return;
  if(!me){b.innerHTML=`<p class="lead">Συνδέσου και οι παρτίδες σου θα σε βρίσκουν σε κάθε κινητό και υπολογιστή.</p><button class="ggl" id="gg" ${au?'':'disabled'}>${G}Συνέχεια με Google</button><p class="note" id="pn" role="status">${H(note)}</p><p class="tip">Δεν είναι υποχρεωτικό. Χωρίς προφίλ παίζεις όπως πάντα.</p><p class="tip">Κρατάω μόνο το όνομα που θα διαλέξεις, τα ρούχα του Ζάρη, τα τρόπαια και τις παρτίδες σου. Τα σβήνεις όποτε θέλεις.</p>`;$('gg').onclick=enter;return}
  const L=base(),n=Object.keys(L.g).filter(k=>L.g[k].h&&SV[k]);const a=document.activeElement;if(a&&a.id==='pfn')return void($('pst').textContent=note);
  b.innerHTML=`<div class="pfh"><i>${pawnSvg()}</i><label>Το όνομά σου<input id="pfn" maxlength="18" autocomplete="off" value="${H(L.n||'')}"></label></div><p class="note" id="pst" role="status">${H(note)}</p>${n.length?`<p class="tip"><b>Κρατάω τις παρτίδες σου από:</b></p><div class="pfg">${n.map(k=>`<img src="${ICO(k)}" alt="${H(NAME(k))}">`).join('')}</div>`:''}<button class="ggl y" id="ps" ${run?'disabled':''}>Σώσε τώρα</button><p class="tip">Σώζονται μόνες τους κάθε φορά που γυρίζεις σε αυτή τη σελίδα.</p><div class="pfe"><button class="lnk" id="po">Αποσύνδεση</button><button class="lnk" id="px">Σβήσε το προφίλ μου</button></div>`;
  $('pfn').onchange=e=>{const v=e.target.value.trim();if(!v)return;const L=base();L.n=L.nn=v;JS('seira-cloud',L);e.target.blur();btn_();sync()};$('ps').onclick=()=>sync(1);
  $('po').onclick=async()=>{await sync();await au.signOut();if(self.FIL)FIL.out();JS('seira-cloud-on',0);note='Αποσυνδέθηκες. Οι παρτίδες μένουν και σε αυτή τη συσκευή.';body();btn_()};
  $('px').onclick=()=>{b.innerHTML=`<p class="lead">Να σβήσω το προφίλ σου; Φεύγουν από το διαδίκτυο το όνομα και όλες οι παρτίδες που κράτησα, και δεν γυρνάνε. Όσα έχεις σε αυτή τη συσκευή μένουν.</p><button class="ggl y" id="p1">Όχι, άσ’ το</button><button class="lnk dk" id="p2">Ναι, σβήσ’ το</button>`;$('p1').onclick=body;$('p2').onclick=async()=>{try{db.goOnline();if(self.FIL)await slow(FIL.wipe(db,me.uid));await slow(at().remove());db.goOffline();try{await me.delete()}catch(e){await au.signOut()}localStorage.removeItem('seira-cloud');JS('seira-cloud-on',0);note='Το προφίλ σβήστηκε.'}catch(e){db.goOffline();note='Δεν έγινε. Δες αν έχεις ίντερνετ και ξαναπροσπάθησε.'}body();btn_()}}}
async function enter(){note='';try{const P=new firebase.auth.GoogleAuthProvider();P.setCustomParameters({prompt:'select_account'});const r=await au.signInWithPopup(P);me=r.user;JS('seira-cloud-on',1);body();btn_();const y=sync();if(self.FIL&&FIL.on()&&J('seira-fin'))y.then(()=>FIL.ask())}
  catch(e){const c=e.code||'';note=/closed|cancelled/.test(c)?'Το παράθυρο έκλεισε πριν τελειώσεις.':/blocked/.test(c)?'Ο browser έκλεισε το παράθυρο της Google. Επίτρεψέ το και ξαναπάτα.':/unauthorized-domain/.test(c)?'Λείπει μια ρύθμιση στο Firebase: η διεύθυνση της σελίδας.':/network/.test(c)?'Δεν υπάρχει ίντερνετ.':'Δεν έγινε η σύνδεση. Αν άνοιξες τη σελίδα από Messenger, Instagram ή Viber, άνοιξέ τη στο Safari ή στο Chrome.';body()}}
function open(){up=1;open_('Το προφίλ σου','<div id="pfb" class="pfb"></div>');body();load().then(body).catch(()=>{note='Δεν υπάρχει ίντερνετ τώρα.';body()})}
function start(){btn_();if(!CLOUD)return;$('me').onclick=()=>name()?menu():open();const go=()=>{if(J('seira-cloud-on',0)&&!document.hidden&&Date.now()-last>15000)load().then(()=>sync()).catch(()=>{})};go();document.addEventListener('visibilitychange',go);addEventListener('pageshow',e=>{if(e.persisted){last=0;go()}})}
return{start,sync,own,SV,name,guest,G,on:!!CLOUD,open:()=>{open();back_()}}})();
