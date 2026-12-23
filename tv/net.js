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
  uid=au.currentUser.uid;db=firebase.database();db.goOnline();db.ref('.info/serverTimeOffset').on('value',s=>off=s.val()||0);return uid}
const AB='ΑΒΓΔΕΖΗΘΚΛΜΝΞΠΡΣΤΦΧΨΩ',LA='ABGDEZHQKLMNJPRSTFXYW';
/* ο κωδικός γράφεται με ελληνικά ή λατινικά, το ίδιο είναι */
const code=()=>Array.from(crypto.getRandomValues(new Uint8Array(5)),x=>LA[x%LA.length]).join('');
const show=c=>[...c].map(x=>AB[LA.indexOf(x)]||x).join('');
const read=s=>[...String(s||'').toUpperCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'')].map(x=>{const i=AB.indexOf(x);return i>=0?LA[i]:LA.includes(x)?x:''}).join('').slice(0,5);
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
return{start,code,show,read,norm,Out,watch,ref:p=>db.ref(p),uid:()=>uid,now:()=>Date.now()+off,get db(){return db}}})();
/* ενημέρωση οθόνης χωρίς τρεμόπαιγμα: αλλάζουν μόνο όσα κομμάτια άλλαξαν */
function tvMorph(a,b){
  const A=[...a.childNodes],B=[...b.childNodes];let i=0;
  for(;i<B.length;i++){const x=A[i],y=B[i];if(!x){a.append(y);continue}
    if(x.nodeType!==y.nodeType||x.nodeName!==y.nodeName||(x.id||'')!==(y.id||'')||(x.nodeType===1&&x.className!==y.className&&x.firstElementChild&&/^(DIV|SECTION|IMG)$/.test(x.nodeName)&&(x.className.split?x.className.split(' ')[0]:'')!==(y.className.split?y.className.split(' ')[0]:''))){a.replaceChild(y,x);continue}
    if(x.nodeType===3){if(x.data!==y.data)x.data=y.data;continue}
    if(x.nodeType!==1)continue;
    for(const t of [...x.attributes])if(!y.hasAttribute(t.name))x.removeAttribute(t.name);
    for(const t of [...y.attributes])if(x.getAttribute(t.name)!==t.value){if(t.name==='value'&&(x===document.activeElement||x.dataset.me))continue;x.setAttribute(t.name,t.value);if(t.name==='value')x.value=t.value}
    if(x.nodeName==='TEXTAREA'){if(x!==document.activeElement&&!x.dataset.me&&x.value!==y.value)x.value=y.value;continue}
    tvMorph(x,y)}
  for(;i<A.length;i++)A[i].remove()}
