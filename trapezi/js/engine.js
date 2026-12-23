// Η μηχανή του παιχνιδιού. Καμία σχέση με την οθόνη, ώστε να ελέγχεται και μόνη της.
(function(G){
const D=G.PTD,PT=G.PT=G.PT||{};
PT.VERSION='3.0.0';PT.SAVE=3;PT.WEEKS=8;PT.LAST=20;PT.MOVES=4;
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x)),by=(v)=>v[0];
// ρυθμίσεις ισορροπίας, όλες εδώ
const B=PT.B={grow:.1,growCost:.22,rent:2600,staff:1500,seat:120,wage:8,inst:2700,interest:.0015,fade:.026,song:.43,fame:58,head:54,tip:7.5,ads:1700,lesson:800,theme:1500,good:1500,party:3000,chain:2500000,taxFrom:45000,tax:[0,0,.4,.5,.42],crowd:[1,1,1.1,.6,1.05],cost:[1,1,1.08,.78,1.05]};
const era=PT.era=s=>Math.min(5,Math.ceil(s.season/4));
D.seasons.forEach(S=>{const v=Object.values(S.g)[0];S.goal=S.goal.replace('@',S.g.rev||S.g.cash?v.toLocaleString('el-GR')+'\u00a0€':v)});
// τα έξοδα μεγαλώνουν πιο γρήγορα από τις τιμές, το μαγαζί μεγαλώνει
const gc=s=>1+(Math.min(s.season,20)-1)*B.growCost;
const gr=PT.gr=s=>1+(Math.min(s.season,20)-1)*B.grow,cs=s=>10*gr(s),abs=s=>(s.season-1)*PT.WEEKS+s.week+(s.fw||0);
PT.abs=abs;
// μικρά έξοδα (καφές, σφουγγάρι) μένουν μικρά, τα υπόλοιπα είναι σε χιλιάδες
const money=(s,c)=>r10(c<0&&c>=-60?c*4*gr(s):c*cs(s));
PT.rnd=s=>{s.seed=(s.seed+0x6D2B79F5)|0;let t=Math.imul(s.seed^s.seed>>>15,1|s.seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const rnd=PT.rnd,pick=(s,a)=>a[rnd(s)*a.length|0],shuf=(s,a)=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=rnd(s)*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const r10=x=>Math.round(x/10)*10;
PT.new=seed=>({v:PT.SAVE,seed:(seed??Date.now())|0,season:1,week:1,fw:0,free:0,day:0,mv:PT.MOVES,cash:26000,debt:400000,inst:B.inst,fame:6,buzz:6,rival:30,sty:'',pr:'norm',sig:'',show:'',
shop:Object.fromEntries(Object.keys(D.shop).map(k=>[k,0])),
roster:['tz','lk','sa'].map(id=>({id,mood:D.perm[id].mood,wk:D.perm[id].wk,w:D.perm[id].w,at:0})),gone:[],
songs:D.songs.filter(x=>x[4]===1).map(by),used:{},nightNo:0,prep:0,offer:[],lastProg:[],lastK:0,did:{},sup:'',theme:'',call:[],
cust:{},fl:{},ft:{},picks:{},echo:{},main:{},unex:{},seen:{},seasonSeen:[],st:{},candSeen:{},queue:[{t:'intro'}],mid:[],res:null,note:null,night:null,aud:null,ledger:null,news:[],tips:{},goals:[],loans:0,bankUsed:0,skip:{},over:null,choosing:0,sr:{k:0,n:0,rev:0,loan:0},
stat:{nights:0,best:0,people:0,earned:0,perfect:0,hired:0,kefi:0}});
// Παλιά αποθηκευμένα (έκδοση 1: 3 σεζόν x 12 βδομάδες, ποσά δέκα φορές μικρότερα) περνάνε στα καινούρια
const fromV1=s=>{const w=Math.max(1,Math.min(64,Math.round(((s.season-1)*12+s.week-1)*64/36)+1)),done=!!s.choosing;s.season=done?8:Math.ceil(w/8);s.week=done?8:(w-1)%8+1;s.cash*=10;s.debt*=10;s.fame*=.75;s.stat.earned*=10;s.inst=r10(B.inst*gr(s));s.bankUsed=0;s.night=null;s.res=null;s.aud=null;s.choosing=0;s.ledger=null;s.lastLedger=null;s.day=0;s.mv=PT.MOVES;s.did={};s.mid=[];s.offer=[];const sc={};for(const k in s.candSeen||{})sc[k]=1;s.candSeen=sc;s.roster.forEach(a=>{if(a.at)a.at=Math.max(1,Math.round(a.at*64/36));if(a.wk<=0)a.wk=1});
const A=(s.season-1)*8+s.week;s.ft={};for(const k in s.fl)s.ft[k]=A;s.main={};(D.main||[]).forEach(m=>{if(m.w<A-1&&!m.o.some(o=>o[1].sty))s.main[m.id]=1});if(s.season>=5)s.sty='mix';s.queue=[{t:'moved'}];s.migrated=1;return s};
PT.migrate=s=>{const old=(s.v||1)<2&&!s.over;const d=PT.new(1);for(const k in d)if(s[k]===undefined)s[k]=d[k];for(const k of['shop','stat','sr'])for(const q in d[k])if(s[k][q]===undefined)s[k][q]=d[k][q];s.roster=s.roster.filter(a=>PT.art(a.id));s.songs=s.songs.filter(id=>PT.song(id));if(old){fromV1(s);PT.startWeek(s)}
// έκδοση 2: όποιος τέλειωσε τη σεζόν 8 και έπαιζε ελεύθερα, συνεχίζει κανονικά στη σεζόν 9
if((s.v||1)<3&&!s.over&&s.season===8&&(s.free||s.choosing||s.queue.some(q=>q.t==='partEnd')))PT.toNine(s);s.v=PT.SAVE;return s};
PT.toNine=s=>{const c=x=>Math.min(x,64);s.free=0;s.fw=0;s.over=null;s.choosing=0;s.season=9;s.week=1;s.night=null;s.res=null;s.aud=null;s.ledger=null;s.news=[];s.seasonSeen=[];s.bankUsed=0;s.inst=r10(B.inst*gr(s));s.sr={k:0,n:0,rev:0,loan:0};for(const o of[s.ft,s.unex,s.candSeen])for(const k in o)o[k]=c(o[k]);for(const k in s.picks)s.picks[k][1]=c(s.picks[k][1]);s.roster.forEach(a=>{a.at=c(a.at);if(a.wk<=0)a.wk=1});while(s.goals.length<8)s.goals.push(0);s.queue=[{t:'moved3'},{t:'intro'}];PT.startWeek(s);return s};
PT.art=id=>D.perm[id]||D.cands.find(c=>c.id===id)||(id==='c00'?D.trialCand:null);
PT.song=id=>{const x=D.songs.find(z=>z[0]===id);return x&&{id:x[0],n:x[1],st:x[2],e:x[3],own:x[5]}};
PT.has=(s,id)=>s.roster.find(a=>a.id===id);
PT.inRole=(s,r)=>s.roster.filter(a=>PT.art(a.id).role===r);
const perk=(s,p)=>s.roster.some(a=>PT.art(a.id).perk===p);
PT.nTables=s=>4+s.shop.tables;
PT.cap=s=>Math.round((s.sig==='small'?.8:s.sig==='big'?1.15:1)*(112+s.shop.lounge*14+s.shop.front*10+s.shop.tables*17+s.shop.ballet*8+s.shop.stage*14));
const voice=PT.voice=(s,a)=>{let v=PT.art(a.id).v;if(a.id==='lo'&&s.fl.lo_good)v=58;return v?Math.min(99,v+(a.vp||0)):0};
// ---- τι αλλάζει ----
const LB={k:'Κέφι',c:'Ταμείο',f:'Φήμη',b:'Κόσμος',d:'Χρέος',r:'Σχέση με τα «Αστέρια»'};
const sg=x=>(x>0?'+':'−')+Math.abs(Math.round(x*10)/10).toLocaleString('el-GR');
PT.apply=(s,e,me)=>{const out=[];if(!e)return out;const add=(l,x,u,g)=>{if(x)out.push([l,sg(x)+(u||''),(g??x>0)?1:0])};
if(e.k&&s.night){const o=s.night.k;s.night.k=clamp(o+e.k,5,100);add(LB.k,Math.round(s.night.k)-Math.round(o))}
if(e.c){const c=money(s,e.c);s.cash+=c;add(LB.c,c,' €')}
if(e.f){const o=s.fame;s.fame=clamp(o+e.f*(e.f>0?1-o/160:1),0,100);add(LB.f,s.fame-o)}
if(e.b){s.buzz=clamp(s.buzz+e.b,0,60);add(LB.b,e.b)}
if(e.d){const o=s.debt;s.debt=Math.max(0,o+e.d*10);add(LB.d,s.debt-o,' €',e.d<0)}
if(e.r){s.rival=clamp(s.rival+e.r,0,100);add(LB.r,e.r)}
const md=(id,x)=>{const a=PT.has(s,id);if(a){a.mood=clamp(a.mood+x,0,100);return 1}};
if(e.all){s.roster.forEach(a=>md(a.id,e.all));if(s.roster.length)add('Διάθεση όλων',e.all)}
if(e.m)for(const id in e.m)if(e.m[id]&&md(id,e.m[id]))add('Διάθεση: '+(PT.art(id).sh||PT.art(id).n),e.m[id]);
if(e.me&&me&&md(me,e.me))add('Διάθεση: '+PT.art(me).n,e.me);
if(e.flag){s.fl[e.flag]=1;s.ft[e.flag]=abs(s)}
if(e.sty){s.sty=e.sty;out.push(['Ύφος',D.styles[e.sty][0].toLowerCase(),1])}
if(e.pr){s.pr=e.pr;out.push(['Τιμές',D.prices[e.pr][0].toLowerCase(),1])}
if(e.sig){s.sig=e.sig;out.push(['Υπογραφή',D.sigs[e.sig][0].toLowerCase(),1])}
if(e.prep){s.prep=Math.min(3,s.prep+e.prep);add('Πρόβα',e.prep)}
if(e.mv&&!s.night){s.mv=Math.max(0,s.mv+e.mv);add('Κινήσεις σήμερα',e.mv)}
if(e.song&&!s.songs.includes(e.song)){s.songs.push(e.song);out.push(['Καινούριο τραγούδι',PT.song(e.song).n,1])}
if(e.hire){PT.hire(s,e.hire);out.push(['Μπαίνει στο σχήμα',PT.art(e.hire).n,1])}
return out};
PT.effText=(s,e)=>{if(!e)return'';const L=[];if(e.c)L.push(e.c<0?`κοστίζει ${Math.abs(money(s,e.c)).toLocaleString('el-GR')} €`:`+${money(s,e.c).toLocaleString('el-GR')} €`);if(e.mv)L.push(e.mv<0?'τρώει μία κίνηση':'κερδίζεις μία κίνηση');if(e.sig)L.push(D.sigs[e.sig][1]);if(e.pr)L.push(D.prices[e.pr][1]);return L.join(', ')};
PT.hire=(s,id,out)=>{if(PT.has(s,id))return;if(out)PT.leave(s,out,1);const a=PT.art(id);s.gone=s.gone.filter(x=>x!==id);s.roster.push({id,mood:a.mood||66,wk:a.wk||16,w:a.w,at:abs(s)});s.stat.hired++};
PT.leave=(s,id,quiet)=>{const kp=x=>x.id!==id&&!(x.t==='story'&&x.ch===id);s.queue=s.queue.filter(kp);s.mid=s.mid.filter(kp);s.roster=s.roster.filter(a=>a.id!==id);if(!s.gone.includes(id))s.gone.push(id);if(!quiet)s.news.unshift(`${PT.art(id).n}: «Χρειαζόμουν αλλαγή πεζοδρομίου»`)};
PT.wage=(s,a)=>r10(a.w*B.wage*gc(s)*(era(s)===4?(s.fl.cut_all?.72:.86):1));
// ---- βδομάδα ----
const storyDue=s=>{const w=abs(s),out=[];for(const ch in D.stories){let i=s.st[ch]||0;const L=D.stories[ch];while(i<L.length&&w>=L[i].w&&L[i].if&&!L[i].if(s))i++;s.st[ch]=i;const x=L[i];if(x&&w>=x.w&&(!x.in||PT.has(s,x.in)))out.push({t:'story',ch,w:x.w})}return out.sort((a,b)=>a.w-b.w).slice(0,2)};
// κεντρικό νήμα και επιλογές που γυρίζουν πίσω
const mainDue=s=>{const w=abs(s);for(const m of D.main){if(s.main[m.id]||w<m.w)continue;if(m.in&&!PT.has(s,m.in)){if(w>m.w+6)s.main[m.id]=1;continue}return{t:'main',id:m.id}}return null};
const echoDue=s=>{const w=abs(s);const L=D.echoes.filter(e=>{if(s.echo[e.id])return false;const at=e.at.includes(':')?(()=>{const[a,i]=e.at.split(':');const p=s.picks[a];return p&&p[0]===+i?p[1]:null})():s.ft[e.at];return at!=null&&w-at>=e.d&&(!e.in||PT.has(s,e.in))&&(!e.if||e.if(s))});return L.length?{t:'echo',id:L[0].id}:null};
const unexPick=s=>{const L=D.unexp.filter(u=>u[1]<=s.season&&(!u[8]||s.season<=u[8])&&(!u[7]||u[7].includes(s.sty))&&u[3].every(k=>!['tz','lk','sa'].includes(k)||PT.has(s,k))&&(s.unex[u[0]]==null||abs(s)-s.unex[u[0]]>14));return L.length?{t:'unex',id:pick(s,L)[0]}:null};
PT.times=(s,k)=>(s.did&&s.did[k])||0;
PT.startWeek=s=>{s.day=0;s.mv=PT.MOVES;s.prep=0;s.did={};s.sup='';s.theme='';s.show='';s.call=[];s.note=null;
if(s.sig==='school'){s.roster.forEach(a=>{a.mood=clamp(a.mood+2,0,100)});const L=s.roster.filter(a=>PT.art(a.id).v&&(a.vp||0)<16);if(L.length){const a=pick(s,L);a.vp=Math.min(16,(a.vp||0)+1)}}const w=abs(s),q=s.queue;
if(s.ledger)q.push({t:'news'});
s.roster.forEach(a=>{const c=PT.art(a.id);if(c.tw&&!a.tw&&w-a.at>=c.tw[0]){a.tw=1;q.push({t:'twist',id:a.id})}});
s.roster.forEach(a=>{if(a.wk<=0)q.push({t:'contract',id:a.id})});
if(w>=4){const L=s.roster.filter(a=>PT.art(a.id).v&&a.mood<35).sort((a,b)=>a.mood-b.mood);if(L[0]&&!s.shield&&rnd(s)<.55)q.push({t:'poach',id:L[0].id})}
s.shield=0;s.mid=[];
const M=mainDue(s),E=echoDue(s),S=storyDue(s);if(M)q.push(M);
const later=[...S.map(x=>({t:'story',ch:x.ch}))];if(E)later.push(E);if(!M&&later.length&&later[0].ch!=='th')q.push(later.shift());
if(later.length<3&&rnd(s)<.75){const u=unexPick(s);if(u){s.unex[u.id]=w;later.splice(rnd(s)*(later.length+1)|0,0,u)}}
later.slice(0,3).forEach((x,i)=>s.mid.push({...x,day:i+1}));
const un=D.songs.filter(x=>!x[5]&&!s.songs.includes(x[0])&&(x[2]!=='ποπ'||s.season>=5));const first=shuf(s,un.filter(x=>x[2]==='ποπ'));s.offer=(s.sty==='pop'?[...first.slice(0,3),...shuf(s,un.filter(x=>x[2]!=='ποπ'))]:shuf(s,un)).slice(0,4).map(by)};
PT.beginWeekIfNeeded=s=>{if(!s.offer.length&&!s.started){s.started=1;PT.startWeek(s)}};
const spendMove=s=>{s.mv--;if(s.mv<=0&&s.day<4)PT.nextDay(s)};
PT.nextDay=s=>{s.day++;s.mv=s.day<4?PT.MOVES:0;const t=s.mid.filter(x=>x.day===s.day);if(t.length){s.queue.push(...t);s.mid=s.mid.filter(x=>x.day!==s.day)}};
const res=(s,h,t,chips,who,bg,x)=>{s.res={h,t,chips:chips||[],who:who||[],bg:bg||'hall',...x}};
PT.shopOpen=(s,k)=>s.season>=((D.shopFrom||{})[k]||1);
const shopP=(k,l)=>D.shop[k][1][l]?r10(D.shop[k][1][l]*(k==='tables'?14:[10,13,22][l])):0;
PT.shopCost=(s,k)=>PT.shopOpen(s,k)?shopP(k,s.shop[k]):0;
PT.showCost=(s,k)=>r10(D.show[k][5]*gr(s)*4);
PT.showP=(s,k)=>Math.min(.97,D.show[k][2]+s.shop.fly*.07+(perk(s,'show')?.1:0));
PT.skipDay=s=>{if(s.day<4&&!s.queue.length&&!s.night&&!s.aud){s.note=null;PT.nextDay(s)}};
PT.price=(s,k)=>r10(B[k]*gr(s));
PT.freshCands=s=>D.cands.filter(c=>(c.s||1)<=s.season&&(!c.to||s.season<=c.to)&&!PT.has(s,c.id)&&(!s.candSeen[c.id]||abs(s)-s.candSeen[c.id]>16));
const poor='Δεν φτάνουν τα λεφτά.';
PT.can=(s,k)=>{if((D.actFrom[k]||1)>s.season)return'Έρχεται στη σεζόν '+D.actFrom[k]+'.';if(k==='show'&&s.show)return'Το Σάββατο έχει ήδη νούμερο.';if(s.day>3)return'Η βδομάδα τελείωσε, ώρα να ανοίξεις.';if(['ads','lesson','theme'].includes(k)&&s.cash<PT.price(s,k))return poor;if(['audition','supply','theme'].includes(k)&&PT.times(s,k))return'Έγινε για αυτή τη βδομάδα.';if(k==='bank'&&(s.bankUsed>=abs(s)-(s.week-1)&&s.bankUsed||s.debt<=0))return s.debt<=0?'Δεν χρωστάς τίποτα.':'Σε θυμούνται ακόμα. Άλλη σεζόν.';if(k==='audition'&&!PT.freshCands(s).length)return'Κανείς καινούριος αυτή τη βδομάδα.';if((k==='care'||k==='lesson')&&!s.roster.length)return'Δεν έχεις κανέναν στα καμαρίνια.';if(k==='phone'&&(!Object.keys(s.cust).length||s.call.length>=3))return s.call.length>=3?'Πήρες όσους σηκώνουν το τηλέφωνο.':'Δεν έχεις ακόμα τηλέφωνα πελατών.';if(k==='shop'&&!Object.keys(D.shop).some(z=>PT.shopCost(s,z)&&PT.shopCost(s,z)<=s.cash))return'Δεν φτάνουν τα λεφτά για κάτι.';return''};
PT.act=(s,k,arg)=>{if(PT.can(s,k)||s.queue.length||s.night||s.aud)return false;let c;const tm=PT.times(s,k),dim=e=>{const o={...e};for(const z of['f','b','r'])if(o[z]>0)o[z]=Math.round(o[z]*.55**tm*10)/10;return o},neg=p=>['Ταμείο','−'+p.toLocaleString('el-GR')+' €',0];
const note=(h,t,chips,who)=>{s.note={h,t,chips,who:who||[]}};
if(k==='rehearse'){const o=s.prep;s.prep=Math.min(3,s.prep+1);const so=arg&&s.offer.includes(arg)?arg:0;c=PT.apply(s,{song:so});s.offer=s.offer.filter(x=>x!==arg);if(s.prep>o)c.push(['Κέφι στο ξεκίνημα','+'+s.prep*3,1]);else if(!so)c.push(['Η μπάντα','δεν ζεσταίνεται άλλο',0]);note('Πρόβα',so?`Το «${PT.song(so).n}» το είπατε έντεκα φορές. Στη δωδέκατη ο Αναξαγόρας το σφύριζε στρώνοντας.`:'Δύο ώρες, δύο καβγάδες, ένα σωστό κλείσιμο.',c,['sa','lk'].filter(x=>PT.has(s,x)))}
else if(k==='lesson'){const a=PT.has(s,arg);if(!a||!PT.art(arg).v)return false;const p=PT.price(s,'lesson'),o=a.vp||0,g=Math.min(12,o+2.4*.6**PT.times(s,'l:'+arg))-o;if(PT.voice(s,a)>=99||g<=0)return false;s.cash-=p;a.vp=Math.round((o+g)*10)/10;s.did['l:'+arg]=PT.times(s,'l:'+arg)+1;note('Μάθημα: '+(PT.art(arg).sh||PT.art(arg).n),pick(s,D.lessonT),[neg(p),['Φωνή',sg(g),1]],[arg])}
else if(k==='ads'){const p=PT.price(s,'ads');s.cash-=p;c=[neg(p)].concat(PT.apply(s,{b:Math.round(12*.6**tm)}));note('Διαφήμιση',pick(s,['Το ραδιόφωνο είπε τη διεύθυνση σωστά. Με τη δεύτερη.','Φυλλάδια σε κάθε παρμπρίζ. Ένα το κράτησε ο Φώντας, για το αρχείο του.','Ντουντούκα πάνω σε τρίκυκλο. Ο οδηγός πρόσθεσε και κάτι δικό του, για καρπούζια.']),c,['va'])}
else if(k==='shop'){const p=PT.shopCost(s,arg);if(!p||p>s.cash)return false;s.cash-=p;s.shop[arg]++;const n=D.shop[arg][2][s.shop[arg]-1];c=[neg(p),[D.shop[arg][0],'επίπεδο '+s.shop[arg],1]];s.news.unshift(`Μάστορες στο «Πρώτο Τραπέζι»: ${n}`);res(s,n,D.shop[arg][3],c,[],'show',{shop:arg})}
else if(k==='care'){const a=PT.has(s,arg);if(!a)return false;const n=PT.times(s,'c:'+arg);c=PT.apply(s,{m:{[arg]:Math.round(11*.55**n)}});s.did['c:'+arg]=n+1;note('Καφές με: '+(PT.art(arg).sh||PT.art(arg).n),pick(s,['Δεν λέτε τίποτα σπουδαίο. Αυτό ακριβώς χρειαζόταν.','Σου δείχνει φωτογραφίες από ένα εξοχικό που δεν τελειώνει. Τις κοιτάς όλες.','Παραπονιέται είκοσι λεπτά. Μετά γελάει με το ίδιο το παράπονο.','Σου λέει ένα όνειρο. Ήσουν μέσα. Ήσουν ντουλάπα.']),c,[arg])}
else if(k==='party'){const g=r10((B.party+s.fame*45)*gr(s)*.55**tm);s.cash+=g;s.stat.earned+=g;s.sr.rev+=g;c=[['Ταμείο','+'+g.toLocaleString('el-GR')+' €',1]].concat(PT.apply(s,{all:-3}));note('Ιδιωτική βραδιά',pick(s,D.party),c,['ki'])}
else if(k==='spy'){const x=pick(s,D.spy);s.shield=1;c=PT.apply(s,dim({...x[1],b:x[1].b*.5,r:x[1].r*.8}));c.push(['Κλέψιμο καλλιτεχνών','όχι την άλλη βδομάδα',1]);note('Βόλτα απέναντι',x[0],c,['fo'])}
else if(k==='press'){const x=pick(s,D.press);c=PT.apply(s,dim({...x[1],f:x[1].f*.4,b:x[1].b*.6}));note('Συνέντευξη',x[0],c,['mi'])}
else if(k==='phone'){const u=D.custs.find(x=>x.id===arg),m=s.cust[arg];if(!u||!m||s.call.includes(arg))return false;m.rel=clamp(m.rel+1,-3,3);s.call.push(arg);note('Τηλέφωνο: '+u.n,pick(s,D.phoneT),[['Σάββατο','έρχεται σίγουρα',1],['Σχέση','+1',1]],[arg])}
else if(k==='theme'){if(!D.auds[arg])return false;const p=PT.price(s,'theme');s.cash-=p;s.theme=arg;c=[neg(p),['Το Σάββατο έρχονται',D.auds[arg][0].toLowerCase(),1]].concat(PT.apply(s,{b:5}));note('Θεματική βραδιά',D.themeT,c,['an'])}
else if(k==='show'){const x=D.show[arg];if(!x)return false;const p=PT.showCost(s,arg);if(s.cash<p)return false;s.cash-=p;s.show=arg;note('Μεγάλο νούμερο: '+x[0],D.showT,[neg(p),['Το Σάββατο, στο τελευταίο τραγούδι',`${Math.round(PT.showP(s,arg)*100)}% να πιάσει`,1]],['rom'])}
else if(k==='price'){if(!D.prices[arg]||s.pr===arg)return false;s.pr=arg;note('Τιμές',D.priceT[arg],[['Από την Παρασκευή',D.prices[arg][0].toLowerCase(),1]],['ki'])}
else if(k==='supply'){const x=D.supply[arg];if(!x)return false;s.sup=arg;c=[];let t=x[2];if(arg==='good'){const p=PT.price(s,'good');if(s.cash<p){s.sup='';return false}s.cash-=p;c=[neg(p),['Ποτά','ο κόσμος πληρώνει 14% παραπάνω',1]]}else if(arg==='deal'){const ok=rnd(s)<.65;s.sup=ok?'dealok':'dealno';t=ok?'Στο φορτηγό βρέθηκαν τρεις κούτες από μια ακυρωμένη δεξίωση. Τις μετράτε δύο φορές, από χαρά.':'Ό,τι είχε το φορτηγό: λικέρ μπανάνα. Πολύ λικέρ μπανάνα.';c=[['Ποτά',ok?'ο κόσμος πληρώνει 9% παραπάνω':'ο κόσμος πληρώνει 4% λιγότερα',ok?1:0]]}else c=[['Κέρδος','+18% στο μπαρ',1],['Ρίσκο','μία στις τρεις το καταλαβαίνουν',0]];note('Προμηθευτές: '+x[0],t,c,['ki'])}
else if(k==='bank'){s.bankUsed=abs(s);s.queue.unshift({t:'bank'})}
else if(k==='audition'){const L=shuf(s,PT.freshCands(s)).sort((a,b)=>(s.candSeen[a.id]?1:0)-(s.candSeen[b.id]?1:0));s.aud={list:L.slice(0,2).map(c=>c.id),i:0,asked:0,kept:0}}
else return false;
if(k==='shop'||k==='audition'||k==='bank')s.note=null;
s.did[k]=tm+1;spendMove(s);return true};
PT.pay=(s,x)=>{x=Math.min(x,s.cash,s.debt);if(x<=0)return 0;s.cash-=x;s.debt-=x;return x};
// ---- ακροάσεις ----
PT.askCand=s=>{s.aud.asked=1};
PT.needOut=(s,id)=>{const r=PT.art(id).role,L=PT.inRole(s,r);return L.length>=D.roles[r][1]?L.map(a=>a.id):null};
PT.judge=(s,yes,out)=>{const A=s.aud,id=A.list[A.i],c=PT.art(id);if(yes){const need=PT.needOut(s,id);if(need&&!need.includes(out))return false;PT.hire(s,id,out);A.kept++;s.news.unshift(`Καινούριο πρόσωπο: ${c.n}`)}s.candSeen[id]=abs(s);A.last={id,yes:!!yes,t:yes?c.y:c.no};return true};
PT.nextCand=s=>{const A=s.aud;A.last=null;A.asked=0;A.i++;if(A.i>=A.list.length)s.aud=null};
// ---- βραδιά ----
const scenePick=(s,slot,ex)=>{const ok=(x,any)=>(x[1]===slot||(any===1&&x[1]!=='p'))&&x[2]<=s.season&&(!x[9]||s.season<=x[9])&&(!x[8]||x[8].includes(s.sty))&&x[4].every(k=>!['tz','lk','sa'].includes(k)||PT.has(s,k))&&(x[4][0]!=='re'||(!PT.has(s,'re')&&!s.fl.re_gone))&&!ex.includes(x[0]);let L=D.scenes.filter(x=>ok(x)&&!s.seasonSeen.includes(x[0]));if(!L.length)L=D.scenes.filter(x=>ok(x,1)&&!s.seasonSeen.includes(x[0]));if(!L.length)L=D.scenes.filter(x=>ok(x));const m=Math.min(...L.map(x=>s.seen[x[0]]||0));L=L.filter(x=>(s.seen[x[0]]||0)===m);return pick(s,L)[0]};
PT.scene=id=>D.scenes.find(x=>x[0]===id);
PT.openNight=s=>{const sat=s.night?1:0;return PT.makeNight(s,sat)};
const audPick=s=>{const W={...(D.audW[s.sty]||{old:1,couples:1,art:1,office:1,birth:1,stud:1}),...(D.audEra[era(s)]||{})};const K=Object.keys(W);let t=rnd(s)*K.reduce((a,k)=>a+W[k],0);for(const k of K){t-=W[k];if(t<=0)return k}return K[0]};
PT.makeNight=(s,d)=>{const prem=s.week===PT.WEEKS&&d===1&&!s.free,av=s.roster.length?s.roster.reduce((a,x)=>a+x.mood,0)/s.roster.length:45;
const n={d,prem,aud:d&&s.theme?s.theme:audPick(s),k:clamp(17-Math.min(s.season,10)*1.3+s.shop.cellar*2+(s.sig==='small'?7:0)+s.shop.ballet*2+(s.sup==='good'?3:0)+s.shop.light*2+s.shop.decor+s.prep*3+(av-55)/6,8,60),seats:{},prog:[],hist:[],tips:0,left:[],i:0,sung:{},heads:[]};
const draw=s.roster.reduce((a,x)=>a+PT.art(x.id).dr*(.7+x.mood/330),0);
const ef=B.crowd[era(s)-1]*({open:1.4,lux:.62}[s.pr]||1)*(s.sig==='big'?1.15:1);
n.people=Math.round(Math.min(PT.cap(s),Math.max(18,ef*(s.shop.front*9+14+s.fame*1.75+draw*.15+s.buzz*.85+s.shop.sign*8+s.shop.ad*4+(perk(s,'door')?14:0))*(d?1.1:.88)*(prem?1.25:1)*(s.sty==='pop'?1.1:1)*(.93+rnd(s)*.14))));
const T=PT.nTables(s),ng=Math.min(T+(s.season>2?2:1),D.custs.length);const pool=D.custs.filter(c=>(c.s||1)<=s.season&&(!c.to||s.season<=c.to)).map(c=>{const m=s.cust[c.id]||{rel:0,skip:0};return[c.id,(m.last===s.nightNo?-.35:0)+rnd(s)+m.rel*.09-(m.rel<=-2?.35:0)+(d&&s.call.includes(c.id)?9:0)+(c.s&&s.sty==='pop'?.25:c.s&&s.sty==='laiko'?-.3:0)]}).sort((a,b)=>b[1]-a[1]);
n.sr=d&&s.show?rnd(s):null;n.guests=pool.slice(0,ng).map(by);
if(prem){const p=D.scenes.find(x=>x[1]==='p'&&x[2]===s.season)||D.scenes.find(x=>x[1]==='p');const b=scenePick(s,'b',[]);n.sc=[p[0],b,scenePick(s,'b',[b])];n.steps=['scene','tables','prog','song','song','song','scene','song','song','scene','song','end']}
else if(d){const a=scenePick(s,'a',[]);n.sc=[a,scenePick(s,'b',[a])];n.steps=['scene','tables','prog','song','song','song','scene','song','song','end']}
else{const early=s.week%2===1;n.sc=[scenePick(s,early?'a':'b',[])];n.steps=early?['scene','tables','prog','song','song','song','song','song','end']:['tables','prog','song','song','song','scene','song','song','end']}
s.night=n;s.nightNo++;return n};
PT.need=s=>s.night&&s.night.prem?6:5;
PT.kind=s=>s.night.steps[s.night.i];
const bump=(s,x,m=1)=>{const n=s.night,o=n.k;x*=m;if(x>0)x*=1-Math.max(0,o-48)/60;n.k=clamp(o+x,5,100);return n.k-o};
// τραπέζια
PT.adj=(a,b)=>{const ra=a>>1,rb=b>>1;return ra===rb?a!==b:Math.abs(ra-rb)===1&&a%2===b%2};
PT.seatScore=(s,cid,t,seats)=>{const c=D.custs.find(x=>x.id===cid),g=D.tables[t][1];let x=1+c.like.filter(l=>g.includes(l)).length;const hate=g.includes(c.hate);if(hate)x-=2;const foe=Object.keys(seats).find(o=>o!==cid&&seats[o]!=null&&PT.adj(seats[o],t)&&(c.foe===o||D.custs.find(z=>z.id===o).foe===cid));if(foe)x-=1;return{x:clamp(x,0,3),hate,foe:foe||null}};
PT.autoSeat=(s,seats)=>{seats={...seats};const T=PT.nTables(s),free=()=>Array.from({length:T},(_,i)=>i).filter(t=>!Object.values(seats).includes(t));
const left=s.night.guests.filter(g=>seats[g]==null).sort((a,b)=>((s.cust[b]||{}).n||0)-((s.cust[a]||{}).n||0));
for(const g of left){const f=free();if(!f.length)break;const known=(s.cust[g]||{}).n>0;const best=known?f.map(t=>[t,PT.seatScore(s,g,t,seats).x]).sort((a,b)=>b[1]-a[1])[0][0]:f[rnd(s)*f.length|0];seats[g]=best}return seats};
PT.seat=(s,seats)=>{const n=s.night;n.seats=seats;const R=[];let sum=0;n.guests.forEach(id=>{const c=D.custs.find(x=>x.id===id),m=s.cust[id]=s.cust[id]||{rel:0,n:0};m.last=s.nightNo;if(seats[id]==null){m.rel=clamp(m.rel-1,-3,3);n.left.push(id);R.push({id,out:1});return}
const q=PT.seatScore(s,id,seats[id],seats);m.n=(m.n||0)+1;m.rel=clamp(m.rel+(q.x===3?1:q.x===0?-2:0),-3,3);const tip=r10(c.sp*B.tip*[.25,.65,1,1.5][q.x]*gr(s)*(s.sty==='laiko'&&!c.s?1.14:1)*(1+m.rel*.06)*(perk(s,'tips')?1.15:1)*(1+s.shop.lounge*.08)*({open:.7,lux:1.6}[s.pr]||1));n.tips+=tip;sum+=q.x;R.push({id,x:q.x,tip,hate:q.hate,foe:q.foe,t:seats[id]})});
const cnt=R.filter(r=>!r.out).length||1,av=sum/cnt;const dk=bump(s,(av-1.35)*6);n.tr={rows:R,av,dk:Math.round(dk)};if(av>=2.6)s.news.unshift('Έκατσαν όλοι σωστά. Κοινωνιολόγοι ερευνούν');n.show='tables';n.i++};
// πρόγραμμα
PT.singer=(s,id,sung)=>{const so=PT.song(id);if(so.own&&PT.has(s,so.own))return so.own;const L=s.roster.filter(a=>{const p=PT.art(a.id);return p.v&&p.role!=='music'});if(!L.length)return'va';
return L.map(a=>{const p=PT.art(a.id),v=a.id==='lo'&&!s.fl.lo_good?70:voice(s,a);return[a.id,v*(.7+.3*a.mood/100)+(p.st.includes(so.st)?14:0)+(p.role==='firma'?5:0)-(sung[a.id]||0)*(a.id==='lo'?60:9)]}).sort((a,b)=>b[1]-a[1])[0][0]};
PT.songOk=(s,id)=>{const so=PT.song(id);return!so.own||!!PT.has(s,so.own)};
PT.avail=s=>s.songs.filter(id=>PT.songOk(s,id));
PT.fatigue=(s,id)=>{const u=s.used[id];if(u==null)return 0;const d=s.nightNo-u;return d<=1?-5:d===2?-2:0};
PT.calcSong=(s,list,i,sung,need)=>{const so=PT.song(list[i]),pv=i?PT.song(list[i-1]):null,pr=pv?pv.e:1,df=so.e-pr,last=i===need-1,R=[];let x,t;
const same=pv&&pv.st===so.st,zb=list.slice(0,i).some(z=>PT.song(z).st==='ζεϊμπέκικο');
if(df>2){x=-8;t='Πολύ απότομο. Κοιτάζονται μεταξύ τους.';R.push([x,'απότομο ανέβασμα'])}
else if(same){x=2;t='Πάλι το ίδιο ύφος. Μερικοί πάνε για τσιγάρο.';R.push([x,'ίδιο ύφος στη σειρά'])}
else if(so.st==='ζεϊμπέκικο'){if(zb){x=1;t='Δεύτερο ζεϊμπέκικο. Τα γόνατα έχουν όρια.';R.push([x,'δεύτερο ζεϊμπέκικο'])}else if(last){x=4;t='Ωραίο, αλλά βαρύ για φινάλε.';R.push([x,'βαρύ για φινάλε'])}else if(i<2){x=1;t='Κανείς δεν είναι έτοιμος ακόμα. Κάποιος σηκώνεται, το ξανασκέφτεται.';R.push([x,'πολύ νωρίς για ζεϊμπέκικο'])}else{x=14;t='Ένας σηκώνεται. Οι άλλοι γονατίζουν και χτυπάνε παλαμάκια.';R.push([x,'το ζεϊμπέκικο στη στιγμή του'])}}
else if(df<-2){x=-7;t='Η πίστα αδειάζει σαν να έσβησες το φως.';R.push([x,'απότομη πτώση'])}
else if(df<0){x=last?-1:5;t=last?'Σβήνει γλυκά. Ήθελαν όμως κάτι ακόμα.':'Μια ανάσα. Το μπαρ δουλεύει στο φουλ.';R.push([x,last?'χλιαρό φινάλε':'μια ανάσα'])}
else if(df===0&&pv){x=7;t='Κρατάει. Κανείς δεν κάθεται, κανείς δεν σηκώνεται.';R.push([x,'ίδια ένταση'])}
else{x=last&&so.e===5?14:11;t=so.e>=4?(last?'Χέρια ψηλά, ρολό κάτω. Αυτό θα το θυμούνται.':'Χέρια ψηλά. Κάποιος ανέβηκε σε καρέκλα.'):'Ζεσταίνονται. Μπαίνουν τα πρώτα ζευγάρια.';R.push([x,last&&so.e===5?'μεγάλο φινάλε':'ανεβαίνει ομαλά'])}
const add=(v,w)=>{v=Math.round(v);if(v){x+=v;R.push([v,w])}};
const w=PT.singer(s,list[i],sung);let q;
if(w==='va')add(-3,'τραγουδάει ο πορτιέρης, δεν έχεις φωνές');
else if(w==='lo'&&!s.fl.lo_good)add((sung.lo||0)?-6:6,(sung.lo||0)?'ο λογιστής, δεύτερη φορά':'ο λογιστής, άθλιος και λατρεμένος');
else{const a=PT.has(s,w);q=voice(s,a)*(.7+.3*a.mood/100)+s.shop.sound*3+(PT.art(w).st.includes(so.st)?5:0);add(clamp((q-72)/6,-4,5),'φωνή: '+(PT.art(w).sh||PT.art(w).n))}
const M=PT.inRole(s,'music');if(!M.length)add(-4,'δεν έχεις μουσικούς');else{const b=M.reduce((a,z)=>a+PT.art(z.id).v*(.75+z.mood/400),0)/M.length;add(clamp((b-76)/7,-2,2)+(M.length>1?1:0),'η μπάντα')}
add(D.auds[s.night?s.night.aud:'old'][1].includes(so.st)?3:-1,D.auds[s.night?s.night.aud:'old'][1].includes(so.st)?'το ήθελε το κοινό':'όχι ακριβώς το ύφος τους');
add(PT.fatigue(s,list[i]),PT.fatigue(s,list[i])<=-5?'το είπατε και την προηγούμενη φορά':'το είπατε πρόσφατα');
if(s.shop.stage)add(s.shop.stage*.6+(so.e>=4?.4:0),'η πίστα');if(perk(s,'prog'))add(2,PT.has(s,'c03')?'η σειρά της Ίριδας':'τα φώτα του Ιεροκλή');
{const P=so.st==='ποπ'||so.st==='σουξέ',L=['λαϊκό','ζεϊμπέκικο','μπαλάντα'].includes(so.st);if(P&&s.shop.led)add(s.shop.led*.9,'οι οθόνες');
if(s.sty==='laiko')add(L?2:so.st==='ποπ'?-4:0,L?'εδώ είναι λαϊκό μαγαζί':'ποπ σε λαϊκό μαγαζί');
if(s.sty==='pop')add(P?2:so.st==='λαϊκό'||so.st==='ζεϊμπέκικο'?-2:0,P?'ποπ μαγαζί, ποπ τραγούδι':'ακούγεται παλιό εδώ μέσα');
if(s.night&&s.night.d&&s.show&&last&&s.night.sr!=null){const X=D.show[s.show],ok=s.night.sr<PT.showP(s,s.show),v=ok?X[3]+s.shop.fly*2+(s.sig==='big'?4:0):X[4];add(v,ok?X[0].toLowerCase():X[0].toLowerCase()+', στραβά');t=ok?X[6]:X[7]}
if(s.sty==='mix'&&last){const T=list.slice(0,need).map(z=>PT.song(z).st),a=T.filter(z=>z==='ποπ'||z==='σουξέ').length,b=T.filter(z=>['λαϊκό','ζεϊμπέκικο','μπαλάντα'].includes(z)).length;add(a>=2&&b>=2?11:-5,a>=2&&b>=2?'παντρέψατε τα δύο ύφη':'έγειρε προς τη μία πλευρά')}}
return{x,t,R,w}};
PT.setProg=(s,list)=>{const need=PT.need(s);list=[...new Set(list)].filter(id=>PT.avail(s).includes(id));if(list.length!==need)return false;s.night.prog=list;s.lastProg=list;s.night.i++;return true};
PT.autoProg=s=>{const need=PT.need(s),av=shuf(s,PT.avail(s)).sort((a,b)=>PT.fatigue(s,b)-PT.fatigue(s,a)).slice(0,need+3),L=av.slice(0,need);return L.sort((a,b)=>PT.song(a).e-PT.song(b).e)};
PT.bestProg=(s,W=8)=>{const need=PT.need(s);let beam=[[[],{},0]];for(let i=0;i<need;i++){const nx=[];for(const[l,sg0,v]of beam)for(const id of PT.avail(s)){if(l.includes(id))continue;const L=[...l,id],c=PT.calcSong(s,L,i,sg0,need);nx.push([L,{...sg0,[c.w]:(sg0[c.w]||0)+1},v+c.x])}beam=nx.sort((a,b)=>b[2]-a[2]).slice(0,W)}return beam[0][0]};
PT.playSong=s=>{const n=s.night,i=n.hist.length,c=PT.calcSong(s,n.prog,i,n.sung,PT.need(s));n.sung[c.w]=(n.sung[c.w]||0)+1;const d=bump(s,c.x,Math.max(.32,B.song-(s.season-1)*.012));n.hist.push({id:n.prog[i],k:Math.round(n.k),d:Math.round(d),t:c.t,R:c.R,w:c.w});n.show='song';n.i++};
// κλείσιμο
PT.closeNight=s=>{const n=s.night,k=Math.round(n.k),L=[];const sup={good:1.14,dealok:1.09,dealno:.96,cheap:1.18}[s.sup]||1;const sp=(B.head+s.shop.bar*9+s.shop.decor*3)*(perk(s,'bar')?1.1:1)*D.auds[n.aud][3]*sup*(1+s.fame/450)*gr(s)*({open:.74,lux:1.55}[s.pr]||1)*(era(s)===4?.9:1);const inc=r10(n.people*sp*(.5+k/125));s.cash+=inc+n.tips;s.sr.rev+=inc+n.tips;s.sr.k+=k;s.sr.n++;
if(n.d&&s.sup==='cheap'&&rnd(s)<.34){const o=s.fame;s.fame=Math.max(0,o-1.2);L.push(['Τα «σαν επώνυμα»',sg(s.fame-o)+' φήμη',D.cheapBad,0]);s.news.unshift('Ουίσκυ «τύπου»: πελάτες βλέπουν διπλά, με εξαίρεση την ετικέτα')}
s.stat.earned+=inc+n.tips;
L.push(['Μπαρ και είσοδος','+'+inc.toLocaleString('el-GR')+' €',`${n.people} άτομα, με κέφι ${k}`,1],['Τραπέζια','+'+n.tips.toLocaleString('el-GR')+' €','ανάλογα με το ποιος κάθισε πού',1]);
const of=s.fame;let df=(k-40)/B.fame*(1+s.shop.decor*.07+s.shop.ballet*.05+({open:.12,lux:-.12}[s.pr]||0))*(df0(s,k))*(n.prem?2:1);s.fame=clamp(of+df,0,100);const d=Math.round((s.fame-of)*10)/10;if(d)L.push(['Φήμη',sg(d),k>=40?'όσοι ήρθαν το λένε':'όσοι ήρθαν το λένε, δυστυχώς',d>0]);
const f=PT.inRole(s,'firma')[0];if(f){const c=n.sung[f.id]||0,e=PT.art(f.id).ego;if(c<2){const m=-Math.round(e/14)+s.shop.dress;if(m<0){f.mood=clamp(f.mood+m,0,100);L.push(['Διάθεση: '+(PT.art(f.id).sh||PT.art(f.id).n),sg(m),`είπε ${c===1?'μόνο ένα τραγούδι':'κανένα τραγούδι'}, τα μέτρησε`,0])}}else{f.mood=clamp(f.mood+2,0,100)}}
s.roster.forEach(a=>{const p=PT.art(a.id);if(p.v&&p.role!=='music'&&p.role!=='firma'&&!n.sung[a.id])a.mood=clamp(a.mood-2,0,100)});
if(k>=75){PT.apply(s,{all:3});L.push(['Διάθεση όλων','+3','τέτοιες βραδιές τις κουβεντιάζουν μέρες',1])}else if(k<35){PT.apply(s,{all:-3});L.push(['Διάθεση όλων','−3','κανείς δεν κοιτάζει κανέναν στη γκαρνταρόμπα',0])}
n.prog.forEach(id=>s.used[id]=s.nightNo);s.lastK=k;const st=s.stat;st.nights++;st.best=Math.max(st.best,k);st.people+=n.people;st.kefi+=k;if(k>=85)st.perfect++;
const H=D.headKefi.find(x=>k>=x[0]);s.news.push(pick(s,H[1]));n.end={L,k,t:k>=85?'Δεν θέλουν να φύγουν.':k>=68?'Γεμάτη βραδιά. Θα το πουν.':k>=50?'Καλή βραδιά, χωρίς στιγμή που θα θυμούνται.':k>=35?'Μέτρια. Κάποιος χασμουρήθηκε με ήχο.':'Στις δύο έμεινε μόνο ο πορτιέρης.'};n.show='end';n.i++};
const df0=(s,k)=>k>=40?Math.max(.1,1-s.fame/115):.55;
PT.nightAck=s=>{const n=s.night;if(n.show==='end'){n.show=null;if(n.d===0)PT.makeNight(s,1);else{s.night=null;PT.endWeek(s)}}else n.show=null};
PT.tax=s=>r10(Math.max(0,s.sr.rev-(s.sr.last||0)-B.taxFrom*gr(s))*B.tax[era(s)-1]);
// μια αμοιβή δεν ξεπερνάει ποτέ το διπλάσιο από εκεί που ξεκίνησε
PT.raise=(a,p)=>Math.max(10,Math.min(r10(a.w*p),PT.art(a.id).w*2-a.w));
PT.costs=s=>{const g=gc(s)*B.cost[era(s)-1]*({small:.82,big:1.18}[s.sig]||1);return[['Ενοίκιο',r10(B.rent*g)],['Προσωπικό, ρεύμα, πάγος',r10((B.staff+PT.nTables(s)*B.seat)*g*(s.sty==='pop'?1.25:1))],['Αμοιβές σχήματος',s.roster.reduce((a,x)=>a+PT.wage(s,x),0),`${s.roster.length} άτομα`],['Εφορία',PT.tax(s),`${Math.round(B.tax[era(s)-1]*100)}% από όσα μπήκαν πάνω από ${r10(B.taxFrom*gr(s)).toLocaleString('el-GR')} € τη βδομάδα`],['Δόση',r10(Math.min(s.debt,s.inst)),'κατεβάζει το χρέος']].filter(x=>x[1])};
PT.endWeek=s=>{const L=[];PT.costs(s).forEach(x=>{s.cash-=x[1];L.push([x[0],'−'+x[1].toLocaleString('el-GR')+' €',x[2]||''])});s.sr.last=s.sr.rev;
if(s.debt>0){s.debt=Math.max(0,s.debt-r10(Math.min(s.debt,s.inst)));const t=r10(s.debt*B.interest);s.debt+=t;if(t)L.push(['Τόκος','+'+t.toLocaleString('el-GR')+' € στο χρέος','όσο πιο γρήγορα ξεχρεώνεις, τόσο λιγότερος'])}
s.ledger={L,cash:s.cash};s.buzz=Math.round(s.buzz*.45+s.shop.ad*2.2);s.fame=Math.max(0,s.fame*(1-B.fade*(era(s)>3?1.25:1)*(1-s.shop.cellar*.09)));if(s.lastK<35)s.fame=Math.max(0,s.fame-.5);
s.roster.forEach(a=>{const p=PT.art(a.id);a.wk--;a.mood=clamp(a.mood+(a.mood<55?3:-1.5)+s.shop.dress*1.6+(perk(s,'mood')?2:0),0,100)});
if(s.sty==='pop')for(const id in s.cust){const c=D.custs.find(x=>x.id===id);if(c&&!c.s&&s.cust[id].rel>0&&rnd(s)<.12)s.cust[id].rel--}
s.rival=clamp(s.rival+(s.rival<30?.5:-.3)+s.shop.front*.4,0,100);if(s.pr==='open')s.roster.forEach(a=>{a.mood=clamp(a.mood+1,0,100)});
if(s.cash<-900*cs(s))s.queue.push({t:'crisis'});
if(s.week>=PT.WEEKS){if(s.free){s.week=1;s.fw+=PT.WEEKS;s.seasonSeen=[];s.sr={k:0,n:0,rev:0,loan:0};PT.startWeek(s)}else s.queue.push({t:'seasonEnd'})}else{s.week++;PT.startWeek(s)}};
PT.goalP=s=>{const g=D.seasons[Math.min(s.season,D.seasons.length)-1].g;if('debt' in g){const f=s.season===1?400000:s.season===3?370000:200000;return s.debt<=g.debt?1:clamp(1-(s.debt-g.debt)/(f-g.debt),0,.98)}if(g.fame)return s.fame/g.fame;if(g.kefi)return s.sr.n?s.sr.k/s.sr.n/g.kefi:0;if(g.cash)return Math.max(0,s.cash/g.cash);if(g.noloan)return s.sr.loan?0:1;if(g.team)return s.roster.length/g.team;if(g.love)return Object.values(s.cust).filter(m=>m.rel>=2).length/g.love;return s.sr.rev/g.rev};
PT.goalMet=s=>PT.goalP(s)>=1;
// ---- γεγονότα με επιλογές ----
const hd=(s,o)=>{if(o[3])s.news.unshift(o[3])};
PT.event=s=>{const q=s.queue[0];if(!q){if(s.night&&PT.kind(s)==='scene'){const n=s.night,j=n.steps.slice(0,n.i).filter(x=>x==='scene').length,x=PT.scene(n.sc[j]);return{kind:'scene',id:x[0],bg:x[3],who:x[4],h:x[5],t:x[6],o:x[7].map(o=>({t:o[0],e:o[1],r:o[2],raw:o}))}}return null}
const plain=(x,kind)=>({kind,id:q.id,ch:q.ch,bg:x.bg,who:x.who,h:x.h,t:typeof x.t==='function'?x.t(s):x.t,o:x.o.filter(o=>!o[1].if||PT.has(s,o[1].if)).map(o=>({t:o[0],e:o[1],r:o[2],raw:o}))});
if(q.t==='main')return plain(D.main.find(x=>x.id===q.id),'main');
if(q.t==='echo')return plain(D.echoes.find(x=>x.id===q.id),'echo');
if(q.t==='unex'){const u=D.unexp.find(x=>x[0]===q.id);return plain({bg:u[2],who:u[3],h:u[4],t:u[5],o:u[6]},'unex')}
if(q.t==='moved')return{kind:'moved',bg:'stage',who:['va','lo'],h:'Το μαγαζί μεγάλωσε',t:`Το παιχνίδι σου πέρασε στην έκδοση 2. Τα ποσά έγιναν δέκα φορές μεγαλύτερα, το χρέος μαζί, και οι σεζόν έχουν 8 βδομάδες. Είσαι στη σεζόν ${s.season}, βδομάδα ${s.week}, με τους ίδιους ανθρώπους.`,o:[{t:'Πάμε'}]};
if(q.t==='moved3')return{kind:'moved',bg:'stage',who:['va','ki'],h:'Η ιστορία συνεχίζει',t:'Ήρθαν οι σεζόν 9 ως 20. Αφήνεις το ελεύθερο παιχνίδι και μπαίνεις στη σεζόν 9 με όσα έχεις: λεφτά, ανθρώπους, αγορές και όλες τις επιλογές σου.',o:[{t:'Πάμε'}]};
if(q.t==='partEnd')return{kind:'partEnd',bg:'stage',who:['ki','va'],h:'Είκοσι σεζόν',t:D.partEnd,o:[{t:'Συνεχίζω ελεύθερα',k:'free'},{t:'Κλείνω εδώ την ιστορία',k:'end',note:'διαλέγεις τέλος'}]};
if(q.t==='story'){const x=D.stories[q.ch][s.st[q.ch]||0];return{kind:'story',ch:q.ch,bg:x.bg,who:x.who,h:x.h,t:typeof x.t==='function'?x.t(s):x.t,o:x.o.filter(o=>!o[1].if||PT.has(s,o[1].if)).map(o=>({t:o[0],e:o[1],r:o[2],raw:o}))}}
if(q.t==='intro'){const S=D.seasons[s.season-1];return{kind:'intro',bg:'stage',who:[],h:`Σεζόν ${s.season}: ${S.n}`,t:S.t,goal:S.goal,o:[{t:'Σήκω το ρολό'}]}}
if(q.t==='news'){return{kind:'news',o:D.replies.map(o=>({t:o[0],e:o[1],r:o[2]}))}}
if(q.t==='twist'){const c=PT.art(q.id);return{kind:'twist',bg:'dress',who:[q.id],h:c.n+': το απρόσμενο',t:c.tw[1],o:[{t:'Ποιος να το έλεγε',e:c.tw[2]}]}}
if(q.t==='contract'){const a=PT.has(s,q.id),c=PT.art(q.id),up=PT.wage(s,{w:PT.raise(a,.18)}).toLocaleString('el-GR');return{kind:'contract',bg:'office',who:[q.id],h:'Τελειώνει ένα συμβόλαιο',t:`${c.n} κάθεται απέναντί σου. ${a.mood>=65?'Έχει φέρει και γλυκά.':a.mood>=40?'Κοιτάζει το ρολόι, που δεν δουλεύει.':'Έχει ήδη φορέσει το παλτό.'}`,o:[{t:'Τα ίδια, για άλλες 16 βδομάδες',k:'same',note:a.mood>=60?'θα δεχτεί':a.mood>=40?'μάλλον θα δεχτεί, με μούτρα':'μάλλον θα φύγει'},{t:`Αύξηση ${up} € τη βδομάδα`,k:'up',note:'δέχεται σίγουρα'},{t:'Χωρίζουμε εδώ',k:'bye',note:'φεύγει'}]}}
if(q.t==='poach'){const a=PT.has(s,q.id),c=PT.art(q.id),up=PT.wage(s,{w:PT.raise(a,.25)}).toLocaleString('el-GR');return{kind:'poach',bg:'rival',who:[q.id,'fo'],h:'Κάποιος ανάβει φως απέναντι',t:`${c.n}: από τα «Αστέρια» έγινε προσφορά. Ο Φώντας έστειλε και λουλούδια σε εσένα, προκαταβολικά.`,o:[{t:`Δίνεις ό,τι δίνουν κι εκείνοι, +${up} € τη βδομάδα`,k:'match',note:'μένει σίγουρα'},{t:'Μιλάτε, οι δυο σας',k:'talk',note:a.mood>=22?'μάλλον μένει':'ρίσκο'},{t:'«Καλό δρόμο»',k:'go',note:'φεύγει'}]}}
if(q.t==='bank')return{kind:'bank',bg:'office',who:['tp','lo'],h:'Στην τράπεζα',t:'Η κυρία από την τράπεζα ανοίγει τον φάκελό σου. Χρειάζεται δύο χέρια. «Κάτι μπορούμε να κάνουμε. Ένα κάτι.»',o:[{t:'Κούρεμα στο χρέος',e:{d:-Math.round(900*gr(s))},r:'Βάζει μια σφραγίδα που γράφει «ΤΕΛΟΣ ΠΑΝΤΩΝ». Είναι επίσημη.'},{t:'Μικρότερη δόση ως το τέλος της σεζόν',k:'inst',r:'«Πιο αργά, αλλά πιο αργά», λέει. Έχει χιούμορ. Κανείς δεν της το είχε πει.'}]};
if(q.t==='crisis'){const o=[];const lo=r10(2600*cs(s));o.push({t:`Δανεικά: +${lo.toLocaleString('el-GR')} € τώρα, +${r10(lo*1.15).toLocaleString('el-GR')} € στο χρέος`,k:'loan'});const u=Object.keys(s.shop).filter(k=>s.shop[k]>0).sort((a,b)=>D.shop[b][1][s.shop[b]-1]-D.shop[a][1][s.shop[a]-1])[0];if(u)o.push({t:`Πουλάς: ${D.shop[u][2][s.shop[u]-1]}, +${r10(shopP(u,s.shop[u]-1)*.6).toLocaleString('el-GR')} €`,k:'sell',u});o.push({t:'Λουκέτο, με το κεφάλι ψηλά',k:'lock',note:'το παιχνίδι τελειώνει εδώ'});return{kind:'crisis',bg:'office',who:['lo'],h:D.crisis.h,t:D.crisis.t,o}}
if(q.t==='seasonEnd'){const ok=PT.goalMet(s),S=D.seasons[s.season-1];return{kind:'seasonEnd',ok,bg:'stage',who:['va','ki'],h:ok?'Ο στόχος έπιασε':'Ο στόχος ξέφυγε',goal:S.goal,t:ok?S.y:S.no,o:[{t:s.season<PT.LAST?'Επόμενη σεζόν':'Και τώρα;'}]}}
return null};
PT.choose=(s,i)=>{const ev=PT.event(s);if(!ev||!ev.o[i])return false;const o=ev.o[i],q=s.queue[0];let chips=[];
if(ev.kind==='scene'){s.night.i++;s.seen[ev.id]=(s.seen[ev.id]||0)+1;s.seasonSeen.push(ev.id);s.picks[ev.id]=[i,abs(s)];chips=PT.apply(s,o.e);hd(s,o.raw);res(s,ev.h,o.r,chips,ev.who,ev.bg,{good:mood(o.e),night:1});return true}
s.queue.shift();
if(['main','echo','unex'].includes(ev.kind)){if(ev.kind==='main')s.main[ev.id]=1;if(ev.kind==='echo')s.echo[ev.id]=1;chips=PT.apply(s,o.e);if(!chips.length)chips=[['Αυτό','θα το βρεις μπροστά σου',1]];hd(s,o.raw);res(s,ev.h,o.r,chips,ev.who,ev.bg,{good:mood(o.e)});if(ev.kind==='unex'&&s.mv<=0&&s.day<4)PT.nextDay(s);return true}
if(ev.kind==='moved')return true;
if(ev.kind==='partEnd'){s.free=1;s.week=1;s.fw+=PT.WEEKS;s.seasonSeen=[];s.sr={k:0,n:0,rev:0,loan:0};PT.startWeek(s);if(o.k==='end')s.choosing=1;return true}
if(ev.kind==='story'){s.st[ev.ch]=(s.st[ev.ch]||0)+1;chips=PT.apply(s,o.e);if(!chips.length||(ev.ch==='re'&&!PT.has(s,'re'))){const z=(o.e.m||{})[ev.ch],n=((D.perm[ev.ch]||{}).sh)||({th:'Ο κύριος Θόδωρος',va:'Ο Βαγγέλας',ki:'Η Κική',mx:'Ο Μάξιμος',an:'Ο Αναξαγόρας',lea:'Ο Λέανδρος'}[ev.ch]||'Ο Φώντας');chips.push([n+':',/gone|sold|lost|no$/.test(o.e.flag||'')?'δεν περιμένει άλλο':z<0?'απομακρύνεται':/cold|shut/.test(o.e.flag||'')?'κρατάει απόσταση':'σου ανοίγεται λίγο',z<0||/gone|sold|lost|cold|shut|no$/.test(o.e.flag||'')?0:1])}hd(s,o.raw);res(s,ev.h,o.r,chips,ev.who,ev.bg,{good:mood(o.e),story:ev.ch})}
else if(ev.kind==='news'){chips=PT.apply(s,o.e);s.news=[];s.lastLedger=s.ledger||s.lastLedger;s.ledger=null;res(s,'Κουίντα.gr',o.r,chips,['mi'],'office',{good:mood(o.e)})}
else if(ev.kind==='twist'){chips=PT.apply(s,o.e,q.id);if(chips.length)res(s,PT.art(q.id).n,'Και κάπως έτσι άλλαξαν μερικά πράγματα.',chips,[q.id],'dress',{good:1})}
else if(ev.kind==='bank'){if(o.k==='inst'){s.inst=r10(s.inst*.6);chips=[['Δόση',s.inst.toLocaleString('el-GR')+' € τη βδομάδα',1]]}else chips=PT.apply(s,o.e);res(s,'Στην τράπεζα',o.r,chips,['tp'],'office',{good:1})}
else if(ev.kind==='contract'||ev.kind==='poach'){const a=PT.has(s,q.id),n=PT.art(q.id).n;let stay=true,t;if(o.k==='up'||o.k==='match'){a.w+=PT.raise(a,o.k==='up'?.18:.25);a.mood=clamp(a.mood+14,0,100);t='Δίνετε τα χέρια. Το κρατάει λίγο παραπάνω.'}else if(o.k==='bye'||o.k==='go'){stay=false;t='Μαζεύει το φλιτζάνι από τα καμαρίνια. Στο ράφι μένει ένας κύκλος.'}else{const p=ev.kind==='contract'?(a.mood>=60?1:a.mood>=40?.8:.3):(a.mood>=22?.75:.4);stay=rnd(s)<p;if(stay){a.mood=clamp(a.mood+(ev.kind==='poach'?10:-4),0,100);t='Σκέφτεται. Βγάζει το παλτό. «Άντε, άλλη μία.»'}else t='Σε ακούει ως το τέλος, με ευγένεια. Και φεύγει, με ευγένεια.'}
if(stay){if(ev.kind==='contract')a.wk=16;chips=[[n,'μένει',1],['Αμοιβή',PT.wage(s,a).toLocaleString('el-GR')+' € τη βδομάδα',1]]}else{PT.leave(s,q.id);s.rival=clamp(s.rival-3,0,100);chips=[[n,'φεύγει',0]]}res(s,ev.h,t,chips,[q.id],ev.bg,{good:stay?1:0})}
else if(ev.kind==='crisis'){if(o.k==='loan'){const lo=r10(2600*cs(s));s.cash+=lo;s.debt+=r10(lo*1.15);s.loans++;s.sr.loan=1;res(s,'Δανεικά','Υπογράφεις εκεί που έχει σταυρουδάκι. Έχει πολλά σταυρουδάκια.',[['Ταμείο','+'+lo.toLocaleString('el-GR')+' €',1],['Χρέος','+'+r10(lo*1.15).toLocaleString('el-GR')+' €',0]],['lo'],'office')}else if(o.k==='sell'){const g=r10(shopP(o.u,s.shop[o.u]-1)*.6);s.shop[o.u]--;s.cash+=g;res(s,'Παζάρι στο πεζοδρόμιο','Το παίρνει ο Φώντας. Σου αφήνει γαρίφαλο στη θέση του.',[['Ταμείο','+'+g.toLocaleString('el-GR')+' €',1],[D.shop[o.u][0],'ένα επίπεδο κάτω',0]],['fo'],'street')}else{s.queue=[];PT.finish(s,'lock')}}
else if(ev.kind==='seasonEnd'){s.goals.push(ev.ok?1:0);if(s.season>=PT.LAST){s.queue.push({t:'partEnd'})}else{s.season++;s.week=1;s.inst=r10(B.inst*gr(s)*(s.season===2&&!ev.ok?1.15:1));s.seasonSeen=[];s.sr={k:0,n:0,rev:0,loan:0};s.buzz+=ev.ok?12:4;if(ev.ok)s.fame=clamp(s.fame+1.5,0,100);s.queue=s.queue.filter(x=>x.t==='crisis');s.queue.push({t:'intro'});PT.startWeek(s)}}
return true};
const mood=e=>{if(!e)return 1;let x=(e.k||0)+(e.f||0)*2+(e.all||0)+(e.b||0)*.5+(e.r||0)*.3+(e.hire?10:0)+(e.song?6:0)+(e.c||0)/60-(e.d||0)/200;for(const i in e.m||{})x+=e.m[i]*.7;return x>=9?2:x>=0?1:x>-6?3:4};
PT.ack=s=>{s.res=null};
PT.endOk=s=>({legend:s.fame>=88&&s.debt<=0,chain:s.debt<=0&&s.cash>=B.chain,merge:!!s.fl.fo_offer&&s.rival>=45,rena:!!(PT.has(s,'re')&&s.fl.re_end),secret:!!(s.fl.th_end&&s.fl.le_song),school:s.sig==='school'&&!!(s.fl.kids_sat||s.fl.kids_tue||s.fl.kids_mix),lock:true});
PT.finish=(s,k)=>{s.over=k;s.choosing=0;s.night=null;s.res=null};
PT.epilogue=s=>Object.keys(D.epi).map(ch=>{const L=D.epi[ch],inn=!D.perm[ch]||PT.has(s,ch);const x=inn?L.find(z=>z[0]!=='-'&&(z[0]==='*'||s.fl[z[0]])):L.find(z=>z[0]==='-');return[ch,x[1]]});
PT.tip=s=>{const no=k=>!s.tips[k];if(s.night)return no('night')&&s.nightNo===1?'night':null;if(no('start')&&abs(s)===1&&s.day===0&&s.mv===PT.MOVES)return'start';if(no('money')&&abs(s)===2)return'money';if(no('style')&&s.sty)return'style';if(no('show')&&s.season===9)return'show';if(no('price')&&s.season===13)return'price';if(no('sig')&&s.sig)return'sig';if(no('mood')&&s.roster.some(a=>a.mood<35))return'mood';if(no('shop')&&abs(s)>=2&&s.cash>16000&&s.day===0)return'shop';return null};
})(globalThis);
