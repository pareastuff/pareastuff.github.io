// ΚΑΤΑΣΤΑΣΗ, ΑΠΟΘΗΚΕΥΣΗ, ΚΑΝΟΝΕΣ
const VERSION='1.0',SAVEV=1,KEY='xoris-eisitirio';
const HK=['voula','makis','tzo','stefanos'],FEM={voula:1,tzo:1};
const clone=o=>JSON.parse(JSON.stringify(o));
const newGame=()=>({v:SAVEV,heroes:{},X:{},album:{words:{},foods:{},cards:{},ends:{}},learned:{},tips:{},cur:null,fin:0,t:0});
const newHero=k=>({route:[...ROUTES[k]],at:ROUTES[k][0],beat:0,phase:'arrive',money:100,day:1,s:HEROES[k].s0,f:{},pack:[],ash:0,list:[],chats:{},ev:[],q:[],sw:{},done:null,harm:'',low:0,packed:0});
let STORE={cur:0,slots:[null,null,null]},G=null,MEMONLY=false;
// Μια νέα έκδοση δεν χαλάει παλιά αποθηκευμένα: ό,τι λείπει συμπληρώνεται, ό,τι δεν αναγνωρίζεται αγνοείται.
const fill=(o,d)=>{for(const k in d){if(o[k]===undefined||o[k]===null&&d[k]!==null)o[k]=clone(d[k]);else if(d[k]&&typeof d[k]=='object'&&!Array.isArray(d[k])){if(typeof o[k]!='object'||Array.isArray(o[k]))o[k]=clone(d[k]);else fill(o[k],d[k])}}return o};
const num=(x,d)=>typeof x=='number'&&isFinite(x)?x:d;
function migrate(g){
  if(!g||typeof g!='object'||Array.isArray(g))return null;
  g=fill(g,newGame());
  for(const k of Object.keys(g.heroes)){
    if(!HEROES[k]||!g.heroes[k]||typeof g.heroes[k]!='object'){delete g.heroes[k];continue}
    const h=fill(g.heroes[k],newHero(k)),d=newHero(k);
    for(const a of ['route','pack','list','ev','q'])if(!Array.isArray(h[a]))h[a]=d[a];
    h.money=Math.max(0,num(h.money,100));h.day=Math.max(1,num(h.day,1));h.s=Math.max(0,Math.min(100,num(h.s,50)));h.beat=Math.max(0,num(h.beat,0));h.ash=num(h.ash,0);
    h.route=h.route.filter(p=>PLACES[p]&&STORY[k][p]);for(const p of ROUTES[k])if(!h.route.includes(p))h.route.splice(Math.min(ROUTES[k].indexOf(p),h.route.length),0,p);
    if(!h.route.includes(h.at))h.at=h.route[0];
    if(!['arrive','beat','stamp','travel','end'].includes(h.phase))h.phase='arrive';
    if(h.done&&!ENDINGS[h.done])h.done=null;if(h.phase=='end'&&!h.done)h.phase='arrive';
    h.pack=h.pack.filter(i=>ITEMS[i]);h.list=h.list.filter(n=>n>=1&&n<=LIST.length);
    h.q=h.q.filter(x=>x&&(x.type=='event'&&EVENTS.some(e=>e.id==x.id)||x.type=='low'||x.type=='full'&&ITEMS[x.item]||x.type=='recall'&&PLACES[x.p]));
    for(const c of Object.keys(h.chats))if(!CHATS[c]||!Array.isArray(h.chats[c]))delete h.chats[c];
  }
  if(g.cur&&!g.heroes[g.cur])g.cur=null;
  for(const e of Object.keys(g.album.ends))if(!ENDINGS[e])delete g.album.ends[e];
  g.v=SAVEV;return g;
}
function load(){try{const s=JSON.parse(localStorage.getItem(KEY)||'null');if(s&&Array.isArray(s.slots)){STORE.cur=Math.min(2,Math.max(0,s.cur|0));STORE.slots=[0,1,2].map(i=>{try{return s.slots[i]?migrate(s.slots[i]):null}catch(e){return null}})}}catch(e){MEMONLY=true}G=STORE.slots[STORE.cur]}
function save(){if(!G)return;G.t=Date.now();STORE.slots[STORE.cur]=G;try{localStorage.setItem(KEY,JSON.stringify(STORE))}catch(e){MEMONLY=true}}
// ΚΩΔΙΚΟΣ ΜΕΤΑΦΟΡΑΣ
const chk=s=>{let h=7;for(const c of s)h=(h*31+c.charCodeAt(0))>>>0;return h.toString(36)};
const toCode=g=>{const b=btoa(String.fromCharCode(...new TextEncoder().encode(JSON.stringify(g)))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');return 'XE1.'+b+'.'+chk(b)};
function fromCode(c){c=String(c).replace(/\s+/g,'');const m=/^XE1\.([\w-]+)\.([a-z0-9]+)$/.exec(c);if(!m)return{err:'Αυτό δεν μοιάζει με κωδικό του παιχνιδιού. Αρχίζει πάντα με XE1.'};if(chk(m[1])!=m[2])return{err:'Κάτι λείπει από τον κωδικό. Αντίγραψέ τον ολόκληρο.'};try{const g=migrate(JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(m[1].replace(/-/g,'+').replace(/_/g,'/')),x=>x.charCodeAt(0)))));return g?{g}:{err:'Ο κωδικός δεν διαβάζεται.'}}catch(e){return{err:'Ο κωδικός δεν διαβάζεται.'}}}

// ---------- κανόνες ----------
const H=()=>G.heroes[G.cur];
const val=x=>typeof x=='function'?x(G.X,H().f,H()):x;
const gen=t=>t.replace(/\{([^|}]*)\|([^}]*)\}/g,(_,m,f)=>FEM[G.cur]?f:m);
const stop=()=>STORY[G.cur][H().at];
const idx=()=>H().route.indexOf(H().at);
const packSize=h=>h.pack.reduce((a,i)=>a+(ITEMS[i].z||1),0);
const has=i=>H().pack.includes(i);
const canPay=c=>c>=0||H().money>=-c||c>=-5; // έως 5 €, δίνεις ό,τι έχεις
function give(i){const h=H();if(has(i))return;if(packSize(h)+(ITEMS[i].z||1)>8)h.q.unshift({type:'full',item:i});else h.pack.push(i)}
// Εφαρμόζει αποτέλεσμα και επιστρέφει τι άλλαξε
function apply(m,s,x,chatOnly){
  const h=H(),r=[];x=x||{};
  if(m){const b=h.money;h.money=Math.max(0,h.money+m);const d=h.money-b;if(d)r.push({k:'Χρήματα',v:(d>0?'+':'−')+Math.abs(d)+' €',up:d>0});else if(m<0)r.push({k:'Έδωσε ό,τι είχε:',v:'0 €'})}
  if(s){const b=h.s;h.s=Math.max(0,Math.min(100,h.s+s));const d=h.s-b;if(d)r.push({k:HEROES[G.cur].st,v:(d>0?'+':'−')+Math.abs(d),up:d>0})}
  if(x.day){h.day+=x.day;r.push({k:x.day>1?'Μέρες':'Μέρα',v:'+'+x.day})}
  if(x.f)h.f[x.f]=1;if(x.love)h.f['love_'+x.love]=(h.f['love_'+x.love]||0)+1;
  if(x.X)G.X[x.X]=1;
  if(x.ash){h.ash++;r.push({k:'Χούφτες για τον θείο',v:Math.min(7,h.ash)+' / 7',up:1})}
  if(x.list)for(const n of x.list)if(!h.list.includes(n)){h.list.push(n);r.push({k:'Σβήστηκε το '+n+':',v:LIST[n-1],up:1,x:1})}
  if(x.give){give(x.give);r.push({k:'Στο σακίδιο:',v:ITEMS[x.give].n,up:1})}
  if(x.lose)h.pack=h.pack.filter(i=>i!=x.lose);
  if(x.cross)r.push({k:'Διασταύρωση:',v:x.cross,x:1});
  if(h.s<=10&&!h.q.some(q=>q.type=='low')&&!x.end&&!h.done)h.q.push({type:'low'});
  if(x.end){h.done=x.end;G.album.ends[x.end]=1}
  return r;
}
const moodOf=(m,s,x)=>x&&(x.cross||x.end)?1:s>=20?1:s>0?2:s<=-15?4:s<0?3:m>=15?1:m<=-10?3:0;
// ---------- μετακίνηση ----------
const WEAR=20; // πόσο πέφτει ο τρίτος δείκτης σε κάθε διαδρομή
const LAND='piraeus thessaloniki paris berlin istanbul tbilisi samarkand naples lisbon edinburgh'.split(' '),pair=(a,b,s)=>s.split(' ').some(p=>{const [x,y]=p.split('-');return x==a&&y==b||x==b&&y==a});
function legType(a,b){if(b=='antarctica')return'polar';if(a=='havana'||b=='havana')return'hav';if(pair(a,b,'piraeus-naples lisbon-casablanca naples-marrakech ulaanbaatar-seoul ulaanbaatar-tokyo seoul-tokyo zanzibar-antananarivo'))return'sea';if(LAND.includes(a)&&LAND.includes(b)||pair(a,b,'casablanca-dakar neworleans-newyork newyork-sanfrancisco rio-buenosaires buenosaires-ushuaia rio-ushuaia delhi-kathmandu hanoi-bangkok cairo-petra'))return'land';return'ocean'}
function ways(a,b){const w=WAYS[legType(a,b)].map(x=>[...x]);if(legType(a,b)=='land'&&has('bike'))w.push(['bikeway','Ποδήλατο με στραβή ρόδα',0,6,0,'Δωρεάν. Γέρνει λίγο αριστερά, κι εσύ μαζί.']);return w}
function nextStop(){const h=H();return h.route[idx()+1]}
function travel(w){ // επιστρέφει {rows,txt,risk}
  const h=H(),[id,n,c,d,k]=w,from=h.at,to=nextStop(),rows=apply(-c,0,{day:d});let txt='',risk=0;
  if(k&&Math.random()<1/k){const r=RISK[id][Math.random()*RISK[id].length|0];risk=1;txt=r[0];rows.push(...apply(r[1],r[3],r[2]?{day:r[2]}:{}))}
  const wear=apply(0,(id=='bikeway'?5:0)-WEAR);if(wear[0])wear[0].k=HEROES[G.cur].road+' '+wear[0].k;rows.push(...wear);
  h.at=to;h.beat=0;h.phase='arrive';
  if(idx()==h.route.length-1){const t=G.cur=='stefanos'?80:78;if(h.day<t){rows.push({k:'Έφτασε νωρίς και περίμενε ως τη μέρα',v:''+t});h.day=t}}
  // τυχαία γεγονότα και «θυμάσαι τη λέξη;»
  const done=h.route.slice(0,idx()-1).filter(p=>G.album.words[p]);const z=Math.random();
  if(to!='antarctica'){if(done.length>1&&z<.34)h.q.push({type:'recall',p:done[Math.random()*done.length|0]});else if(z<.78){const l=EVENTS.filter(e=>!h.ev.includes(e.id));if(l.length){const e=l[Math.random()*l.length|0];h.ev.push(e.id);h.q.push({type:'event',id:e.id})}}}
  return{rows,txt,risk,from,to,n};
}
const allDone=()=>HK.every(k=>G.heroes[k]&&G.heroes[k].done);
