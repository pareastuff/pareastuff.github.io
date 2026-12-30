/* Κοινό για την τηλεόραση, τα κινητά και το παιχνίδι: σύνδεση στο δωμάτιο r/<κωδικός>. */
const TVNet=(()=>{
const base=new URL('../assets/',document.currentScript.src).href;
const js=u=>new Promise((ok,no)=>{const s=document.createElement('script');s.src=u;s.onload=ok;s.onerror=()=>no(new Error('net'));document.head.append(s)});
let db=null,uid=null,off=0;
async function start(){if(db)return uid;
  if(!self.firebase){await js(base+'fb/app.js');await Promise.all([js(base+'fb/auth.js'),js(base+'fb/database.js')])}
  if(typeof CLOUD==='undefined')await js(base+'cloud-config.js');
  if(!firebase.apps||!firebase.apps.length)firebase.initializeApp(CLOUD);
  const au=firebase.auth();await new Promise(r=>{const f=au.onAuthStateChanged(u=>{f&&f();r(u)})});
  if(!au.currentUser)await au.signInAnonymously();
  uid=au.currentUser.uid;db=firebase.database();db.goOnline();conn();db.ref('.info/serverTimeOffset').on('value',s=>off=s.val()||0);return uid}
const AB='ΑΒΓΔΕΖΗΘΚΛΜΝΞΠΡΣΤΦΧΨΩ',LA='ABGDEZHQKLMNJPRSTFXYW';
/* ο κωδικός: 5 αριθμοί */
const code=()=>String(10000+crypto.getRandomValues(new Uint32Array(1))[0]%90000);
const show=c=>c;
const read=s=>String(s||'').replace(/\D/g,'').slice(0,5);
/* ίδιο όνομα με άλλους τόνους ή κεφαλαία = ίδιος άνθρωπος */
const norm=s=>String(s||'').trim().toUpperCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/\s+/g,' ');
/* αλλαγές σε σχέση με μια πλήρη οθόνη: στέλνουμε μόνο ό,τι άλλαξε */
const diff=(a,b)=>{let p=0;const n=Math.min(a.length,b.length);while(p<n&&a.charCodeAt(p)===b.charCodeAt(p))p++;let s=0;while(s<n-p&&a.charCodeAt(a.length-1-s)===b.charCodeAt(b.length-1-s))s++;return{p,s,m:b.slice(p,b.length-s)}};
const join=(a,d)=>a.slice(0,d.p)+d.m+(d.s?a.slice(a.length-d.s):'');
class Out{ /* βάση + διαφορά */
  constructor(ref){this.r=ref;this.b=null;this.bv=0;this.v=0;this.last=null}
  send(o){const s=JSON.stringify(o);if(s===this.last)return false;this.last=s;this.v++;
    if(this.b!=null){const d=diff(this.b,s);if(d.m.length<Math.max(700,s.length*.35)){this.r.child('d').set({b:this.bv,v:this.v,...d}).catch(()=>{});return true}}
    this.b=s;this.bv=this.v;this.r.set({b:s,bv:this.bv,d:null}).catch(()=>{});return true}
  reset(){this.b=null;this.last=null}}
const watch=(ref,f)=>{let last='';const h=s=>{const x=s.val();if(!x||x.b==null)return f(null);let t=x.b;if(x.d&&x.d.b===x.bv)t=join(x.b,x.d);if(t===last)return;last=t;try{f(JSON.parse(t))}catch(e){}};ref.on('value',h);return()=>ref.off('value',h)};
/* όποιος έλειψε για λίγο (μήνυμα, κλειδωμένη οθόνη, άλλη σελίδα) κρατάει τη θέση του. on: 1 = εδώ, ώρα = πότε χάθηκε */
const KEEP=20*6e4,here=p=>!!p&&(p.on===1||p.on>1&&Date.now()+off-p.on<KEEP),ago=p=>p&&p.on>1?Math.max(1,Date.now()+off-p.on):0;
const bye=r=>r.onDisconnect().set(firebase.database.ServerValue.TIMESTAMP);
const mark=(c,u)=>{try{if(c){localStorage.setItem('tv-in',c);localStorage.setItem('tv-in-t',Date.now())}else{localStorage.removeItem('tv-in');localStorage.removeItem('tv-in-t')}if(u!==undefined)u?localStorage.setItem('tv-lead',JSON.stringify({c,u})):localStorage.removeItem('tv-lead')}catch(e){}};
/* γύρισε στη σελίδα: ξανασυνδέεται αμέσως, χωρίς να περιμένει */
let hid=0,up=1;const conn=()=>db.ref('.info/connected').on('value',s=>up=s.val());
document.addEventListener('visibilitychange',()=>{if(document.hidden){hid=Date.now();return}if(!db||Date.now()-hid<8000)return;setTimeout(()=>{if(!up||Date.now()-hid>45000){db.goOffline();db.goOnline()}},500)});
/* «Όλα από ένα κινητό»: το κινητό του αρχηγού έχει όλα τα κουμπιά, οι άλλοι απλώς βλέπουν */
const one=(c,v)=>{try{if(v===undefined)return localStorage.getItem('tv-one')===c;v?localStorage.setItem('tv-one',c):localStorage.removeItem('tv-one')}catch(e){}return !!v};
const oneH=`<h3 class="onH">Πώς παίζετε;</h3><div class="onB"><button data-one="0">📱📱 Ο καθένας με το δικό του κινητό</button><button data-one="1">📱 Όλα από αυτό το κινητό</button></div>`,oneW=(root,c,f)=>{const p=()=>root.querySelectorAll('[data-one]').forEach(b=>{const on=(b.dataset.one==='1')===one(c);b.classList.toggle('on',on);b.setAttribute('aria-pressed',on)});p();root.querySelectorAll('[data-one]').forEach(b=>b.onclick=()=>{one(c,b.dataset.one==='1');p();f&&f()})};
{const s=document.createElement('style');s.textContent='.onH{margin:14px 0 8px;font-size:19px}.onB{display:grid;gap:9px;margin:0 0 14px}.onB button{display:block;width:100%;min-height:54px;border:4px solid #1d1033!important;border-radius:16px!important;background:#fff!important;color:#1d1033!important;font:800 17px/1.2 system-ui,sans-serif!important;padding:10px 12px!important;text-align:left;box-shadow:none!important;cursor:pointer}.onB button.on{background:#ffd23c!important}.onB button.on::after{content:" ✓"}';document.head.append(s)}
return{one,oneH,oneW,here,ago,bye,mark,start,code,show,read,norm,Out,watch,ref:p=>db.ref(p),uid:()=>uid,now:()=>Date.now()+off,get db(){return db}}})();
/* ενημέρωση οθόνης χωρίς τρεμόπαιγμα: αλλάζουν μόνο όσα κομμάτια άλλαξαν */
function tvMorph(a,b){
  const A=[...a.childNodes],B=[...b.childNodes];let i=0;
  for(;i<B.length;i++){const x=A[i],y=B[i];if(!x){a.append(y);continue}
    if(x.nodeType!==y.nodeType||x.nodeName!==y.nodeName||(x.id||'')!==(y.id||'')||(x.nodeType===1&&(x.getAttribute('data-q')||'')!==(y.getAttribute('data-q')||''))||(x.nodeType===1&&x.className!==y.className&&x.firstElementChild&&/^(DIV|SECTION|IMG)$/.test(x.nodeName)&&(x.className.split?x.className.split(' ')[0]:'')!==(y.className.split?y.className.split(' ')[0]:''))){const f=x===document.activeElement&&/^(TEXTAREA|INPUT)$/.test(x.nodeName)&&y.nodeName===x.nodeName;a.replaceChild(y,x);if(f)try{y.focus()}catch(e){}continue}
    if(x.nodeType===3){if(x.data!==y.data)x.data=y.data;continue}
    if(x.nodeType!==1)continue;
    /* data-me: ο παίκτης έχει γράψει εδώ. Αν χαθεί, η απάντηση φεύγει άδεια */for(const t of [...x.attributes])if(t.name!=='data-me'&&!y.hasAttribute(t.name))x.removeAttribute(t.name);
    for(const t of [...y.attributes])if(x.getAttribute(t.name)!==t.value){if(t.name==='value'&&(x===document.activeElement||x.dataset.me))continue;x.setAttribute(t.name,t.value);if(t.name==='value')x.value=t.value}
    if(x.nodeName==='TEXTAREA'){if(x!==document.activeElement&&!x.dataset.me&&x.value!==y.value)x.value=y.value;continue}
    tvMorph(x,y)}
  for(;i<A.length;i++)A[i].remove()}
