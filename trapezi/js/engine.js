// Η μηχανή του παιχνιδιού. Καμία σχέση με την οθόνη, ώστε να ελέγχεται και μόνη της.
(function(G){
const D=G.PTD,PT=G.PT=G.PT||{};
PT.VERSION='1.0.0';PT.SAVE=1;
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x)),by=(v)=>v[0];
// ρυθμίσεις ισορροπίας, όλες εδώ
const B=PT.B={scale:[1,1.7,2.6],rent:[380,750,1250],staff:[140,300,550],wage:[1,1.25,1.5],inst:[350,600,850],interest:.004,spend:[1,1.15,1.3],goalDebt:34000,goalFame:[0,60,88],chain:45000,ads:[220,450,850],song:[.52,.46,.41]};
const cs=s=>B.scale[s.season-1],abs=s=>(s.season-1)*12+s.week;
PT.abs=abs;
PT.rnd=s=>{s.seed=(s.seed+0x6D2B79F5)|0;let t=Math.imul(s.seed^s.seed>>>15,1|s.seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const rnd=PT.rnd,pick=(s,a)=>a[rnd(s)*a.length|0],shuf=(s,a)=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=rnd(s)*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const r10=x=>Math.round(x/10)*10;
PT.new=seed=>({v:PT.SAVE,seed:(seed??Date.now())|0,season:1,week:1,day:0,cash:2800,debt:40000,inst:B.inst[0],fame:8,buzz:6,rival:30,
shop:{stage:0,light:0,sign:0,sound:0,dress:0,bar:0,ad:0,decor:0,tables:0},
roster:['tz','lk','sa'].map(id=>({id,mood:D.perm[id].mood,wk:D.perm[id].wk,w:D.perm[id].w,at:0})),gone:[],
songs:D.songs.filter(x=>x[4]===1).map(by),used:{},nightNo:0,prep:0,offer:[],lastProg:[],lastK:0,
cust:{},fl:{},seen:{},seasonSeen:[],st:{},candSeen:{},queue:[{t:'intro'}],mid:[],res:null,night:null,aud:null,ledger:null,news:[],tips:{},goals:[],loans:0,bankUsed:0,skip:{},over:null,choosing:0,won:[],
stat:{nights:0,best:0,people:0,earned:0,perfect:0,hired:0,kefi:0}});
PT.migrate=s=>{const d=PT.new(1);for(const k in d)if(s[k]===undefined)s[k]=d[k];for(const k of['shop','stat'])for(const q in d[k])if(s[k][q]===undefined)s[k][q]=d[k][q];s.roster=s.roster.filter(a=>PT.art(a.id));s.songs=s.songs.filter(id=>PT.song(id));s.v=PT.SAVE;return s};
PT.art=id=>D.perm[id]||D.cands.find(c=>c.id===id)||(id==='c00'?D.trialCand:null);
PT.song=id=>{const x=D.songs.find(z=>z[0]===id);return x&&{id:x[0],n:x[1],st:x[2],e:x[3],own:x[5]}};
PT.has=(s,id)=>s.roster.find(a=>a.id===id);
PT.inRole=(s,r)=>s.roster.filter(a=>PT.art(a.id).role===r);
const perk=(s,p)=>s.roster.some(a=>PT.art(a.id).perk===p);
PT.nTables=s=>4+s.shop.tables;
PT.cap=s=>112+s.shop.tables*17+s.shop.stage*14;
const voice=(s,a)=>{let v=PT.art(a.id).v;if(a.id==='lo'&&s.fl.lo_good)v=58;return v};
// ---- τι αλλάζει ----
const LB={k:'Κέφι',c:'Ταμείο',f:'Φήμη',b:'Κόσμος',d:'Χρέος',r:'Σχέση με τα «Αστέρια»'};
const sg=x=>(x>0?'+':'−')+Math.abs(Math.round(x*10)/10).toLocaleString('el-GR');
PT.apply=(s,e,me)=>{const out=[];if(!e)return out;const add=(l,x,u,g)=>{if(x)out.push([l,sg(x)+(u||''),(g??x>0)?1:0])};
if(e.k&&s.night){const o=s.night.k;s.night.k=clamp(o+e.k,5,100);add(LB.k,Math.round(s.night.k)-Math.round(o))}
if(e.c){const c=r10(e.c*cs(s));s.cash+=c;add(LB.c,c,' €')}
if(e.f){const o=s.fame;s.fame=clamp(o+e.f*(e.f>0?1-o/160:1),0,100);add(LB.f,s.fame-o)}
if(e.b){s.buzz=clamp(s.buzz+e.b,0,60);add(LB.b,e.b)}
if(e.d){const o=s.debt;s.debt=Math.max(0,o+e.d);add(LB.d,s.debt-o,' €',e.d<0)}
if(e.r){s.rival=clamp(s.rival+e.r,0,100);add(LB.r,e.r)}
const md=(id,x)=>{const a=PT.has(s,id);if(a){a.mood=clamp(a.mood+x,0,100);return 1}};
if(e.all){s.roster.forEach(a=>md(a.id,e.all));if(s.roster.length)add('Διάθεση όλων',e.all)}
if(e.m)for(const id in e.m)if(e.m[id]&&md(id,e.m[id]))add('Διάθεση: '+(PT.art(id).sh||PT.art(id).n),e.m[id]);
if(e.me&&me&&md(me,e.me))add('Διάθεση: '+PT.art(me).n,e.me);
if(e.flag)s.fl[e.flag]=1;
if(e.song&&!s.songs.includes(e.song)){s.songs.push(e.song);out.push(['Καινούριο τραγούδι',PT.song(e.song).n,1])}
if(e.hire){PT.hire(s,e.hire);out.push(['Μπαίνει στο σχήμα',PT.art(e.hire).n,1])}
return out};
PT.effText=(s,e)=>e&&e.c<0?`κοστίζει ${Math.abs(r10(e.c*cs(s))).toLocaleString('el-GR')} €`:e&&e.c>0?`+${r10(e.c*cs(s)).toLocaleString('el-GR')} €`:'';
PT.hire=(s,id,out)=>{if(PT.has(s,id))return;if(out)PT.leave(s,out,1);const a=PT.art(id);s.gone=s.gone.filter(x=>x!==id);s.roster.push({id,mood:a.mood||66,wk:a.wk||12,w:a.w,at:abs(s)});s.stat.hired++};
PT.leave=(s,id,quiet)=>{const kp=x=>x.id!==id&&!(x.t==='story'&&x.ch===id);s.queue=s.queue.filter(kp);s.mid=s.mid.filter(kp);s.roster=s.roster.filter(a=>a.id!==id);if(!s.gone.includes(id))s.gone.push(id);if(!quiet)s.news.unshift(`${PT.art(id).n}: «Χρειαζόμουν αλλαγή πεζοδρομίου»`)};
PT.wage=(s,a)=>r10(a.w*B.wage[s.season-1]);
// ---- βδομάδα ----
const storyDue=s=>{const w=abs(s),out=[];for(const ch in D.stories){let i=s.st[ch]||0;const L=D.stories[ch];while(i<L.length&&w>=L[i].w&&L[i].if&&!L[i].if(s))i++;s.st[ch]=i;const x=L[i];if(x&&w>=x.w&&(!x.in||PT.has(s,x.in)))out.push({ch,w:x.w})}return out.sort((a,b)=>a.w-b.w).slice(0,2)};
PT.times=(s,k)=>(s.did&&s.did[k])||0;
PT.startWeek=s=>{s.day=0;s.prep=0;s.did={};const w=abs(s),q=s.queue;
if(s.ledger)q.push({t:'news'});
s.roster.forEach(a=>{const c=PT.art(a.id);if(c.tw&&!a.tw&&w-a.at>=c.tw[0]){a.tw=1;q.push({t:'twist',id:a.id})}});
s.roster.forEach(a=>{if(a.wk<=0)q.push({t:'contract',id:a.id})});
if(w>=4){const L=s.roster.filter(a=>PT.art(a.id).v&&a.mood<35).sort((a,b)=>a.mood-b.mood);if(L[0]&&!s.shield&&rnd(s)<.65)q.push({t:'poach',id:L[0].id})}
s.shield=0;
s.mid=[];storyDue(s).forEach((x,i)=>{(x.ch==='th'||i===1?s.mid:q).push({t:'story',ch:x.ch})});
const un=D.songs.filter(x=>!x[5]&&!s.songs.includes(x[0]));s.offer=shuf(s,un).slice(0,3).map(by)};
PT.beginWeekIfNeeded=s=>{if(!s.offer.length&&!s.started){s.started=1;PT.startWeek(s)}};
const spendDay=s=>{s.day++;if(s.day===2&&s.mid.length){s.queue.push(...s.mid);s.mid=[]}};
const res=(s,h,t,chips,who,bg,x)=>{s.res={h,t,chips:chips||[],who:who||[],bg:bg||'hall',...x}};
PT.shopCost=(s,k)=>D.shop[k][1][s.shop[k]];
PT.can=(s,k)=>{if(s.day>3)return'Η βδομάδα τελείωσε, ώρα να ανοίξεις.';if(k==='ads'&&s.cash<B.ads[s.season-1])return'Δεν φτάνουν τα λεφτά.';if(k==='bank'&&(s.bankUsed>=s.season||s.debt<=0))return s.debt<=0?'Δεν χρωστάς τίποτα.':'Σε θυμούνται ακόμα. Άλλη σεζόν.';if(k==='audition'&&D.cands.every(c=>s.candSeen[c.id]))return'Δεν έχει μείνει κανείς που να μην έχει δοκιμάσει.';if(k==='care'&&!s.roster.length)return'Δεν έχεις κανέναν στα καμαρίνια.';if(k==='shop'&&!Object.keys(D.shop).some(z=>PT.shopCost(s,z)&&PT.shopCost(s,z)<=s.cash))return'Δεν φτάνουν τα λεφτά για κάτι.';return''};
PT.adCost=s=>B.ads[s.season-1];
PT.act=(s,k,arg)=>{if(PT.can(s,k)||s.queue.length||s.night)return false;let c;const tm=PT.times(s,k),dim=e=>{const o={...e};if(tm)for(const z of['f','b','r'])if(o[z]>0)o[z]*=.5**tm;return o};
if(k==='rehearse'){s.prep=Math.min(2,s.prep+1);c=PT.apply(s,{m:{sa:3},song:arg&&s.offer.includes(arg)?arg:0});s.offer=s.offer.filter(x=>x!==arg);c.push(['Κέφι στο ξεκίνημα','+'+s.prep*3,1]);res(s,'Πρόβα',arg?`Το «${PT.song(arg).n}» το είπατε έντεκα φορές. Στη δωδέκατη ο Αναξαγόρας το σφύριζε στρώνοντας.`:'Τρεις ώρες, δύο καβγάδες, ένα σωστό κλείσιμο. Αυτό που κάνει τη διαφορά το Σάββατο.',c,s.roster.slice(0,2).map(a=>a.id),'stage')}
else if(k==='ads'){const p=B.ads[s.season-1];s.cash-=p;c=[['Ταμείο','−'+p.toLocaleString('el-GR')+' €',0]].concat(PT.apply(s,{b:Math.round((15+rnd(s)*4)*.6**tm)}));res(s,'Διαφήμιση',pick(s,['Το ραδιόφωνο είπε τη διεύθυνση σωστά. Με τη δεύτερη.','Φυλλάδια σε κάθε παρμπρίζ. Ένα το κράτησε ο Φώντας, για το αρχείο του.','Ντουντούκα πάνω σε τρίκυκλο. Ο οδηγός πρόσθεσε και κάτι δικό του, για καρπούζια.']),c,['va'],'street')}
else if(k==='shop'){const p=PT.shopCost(s,arg);if(!p||p>s.cash)return false;s.cash-=p;s.shop[arg]++;const n=D.shop[arg][2][s.shop[arg]-1];c=[['Ταμείο','−'+p.toLocaleString('el-GR')+' €',0],[D.shop[arg][0],'επίπεδο '+s.shop[arg],1]];if(arg==='ad'&&PT.has(s,'tz')&&s.shop.ad===2)c=c.concat(PT.apply(s,{m:{tz:5}}));s.news.unshift(`Μάστορες στο «Πρώτο Τραπέζι»: ${n}`);res(s,n,D.shop[arg][3],c,[],'show',{shop:arg})}
else if(k==='care'){const a=PT.has(s,arg);if(!a)return false;c=PT.apply(s,{m:{[arg]:18}});res(s,'Καφές με: '+PT.art(arg).n,pick(s,D.care&&D.care[arg]||['Δεν λέτε τίποτα σπουδαίο. Αυτό ακριβώς χρειαζόταν.','Σου δείχνει φωτογραφίες από ένα εξοχικό που δεν τελειώνει. Τις κοιτάς όλες.','Παραπονιέται είκοσι λεπτά. Μετά γελάει με το ίδιο το παράπονο.']),c,[arg],'dress')}
else if(k==='party'){const g=r10((300+s.fame*6)*(1+(s.season-1)*.4)*.6**tm);s.cash+=g;s.stat.earned+=g;c=[['Ταμείο','+'+g.toLocaleString('el-GR')+' €',1]].concat(PT.apply(s,{all:-4}));res(s,'Ιδιωτική βραδιά',pick(s,D.party),c,['ki'],'bar')}
else if(k==='spy'){const x=pick(s,D.spy);s.shield=1;c=PT.apply(s,dim(x[1]));c.push(['Τα «Αστέρια»','δεν παίρνουν κανέναν την άλλη βδομάδα',1]);res(s,'Βόλτα απέναντι',x[0],c,['fo'],'rival')}
else if(k==='press'){const x=pick(s,D.press);c=PT.apply(s,dim({...x[1],f:x[1].f*.6}));res(s,'Συνέντευξη',x[0],c,['mi'],'office')}
else if(k==='bank'){s.bankUsed=s.season;s.queue.unshift({t:'bank'})}
else if(k==='audition'){const L=shuf(s,D.cands.filter(c=>!s.candSeen[c.id]));s.aud={list:L.slice(0,3).map(c=>c.id),i:0,asked:0,kept:0}}
else return false;
s.did=s.did||{};s.did[k]=tm+1;spendDay(s);return true};
PT.pay=(s,x)=>{x=Math.min(x,s.cash,s.debt);if(x<=0)return 0;s.cash-=x;s.debt-=x;return x};
// ---- ακροάσεις ----
PT.askCand=s=>{s.aud.asked=1};
PT.needOut=(s,id)=>{const r=PT.art(id).role,L=PT.inRole(s,r);return L.length>=D.roles[r][1]?L.map(a=>a.id):null};
PT.judge=(s,yes,out)=>{const A=s.aud,id=A.list[A.i],c=PT.art(id);if(yes){const need=PT.needOut(s,id);if(need&&!need.includes(out))return false;PT.hire(s,id,out);A.kept++;s.news.unshift(`Καινούριο πρόσωπο: ${c.n}`)}s.candSeen[id]=1;A.last={id,yes:!!yes,t:yes?c.y:c.no};return true};
PT.nextCand=s=>{const A=s.aud;A.last=null;A.asked=0;A.i++;if(A.i>=A.list.length)s.aud=null};
// ---- βραδιά ----
const scenePick=(s,slot,ex)=>{const ok=(x,any)=>(x[1]===slot||(any===1&&x[1]!=='p'))&&x[2]<=s.season&&x[4].every(k=>!['tz','lk','sa'].includes(k)||PT.has(s,k))&&(x[4][0]!=='re'||(!PT.has(s,'re')&&!s.fl.re_gone))&&!ex.includes(x[0]);let L=D.scenes.filter(x=>ok(x)&&!s.seasonSeen.includes(x[0]));if(!L.length)L=D.scenes.filter(x=>ok(x,1)&&!s.seasonSeen.includes(x[0]));if(!L.length)L=D.scenes.filter(x=>ok(x));const m=Math.min(...L.map(x=>s.seen[x[0]]||0));L=L.filter(x=>(s.seen[x[0]]||0)===m);return pick(s,L)[0]};
PT.scene=id=>D.scenes.find(x=>x[0]===id);
PT.openNight=s=>{const sat=s.night?1:0;return PT.makeNight(s,sat)};
PT.makeNight=(s,d)=>{const prem=s.week===12&&d===1,av=s.roster.length?s.roster.reduce((a,x)=>a+x.mood,0)/s.roster.length:45;
const n={d,prem,aud:pick(s,Object.keys(D.auds)),k:clamp([18,14,10][s.season-1]+s.shop.light*2+s.shop.decor+s.prep*3+(av-55)/6,8,60),seats:{},prog:[],hist:[],tips:0,left:[],i:0,sung:{},heads:[]};
const draw=s.roster.reduce((a,x)=>a+PT.art(x.id).dr*(.7+x.mood/330),0);
n.people=Math.round(Math.min(PT.cap(s),Math.max(18,(14+s.fame*1.75+draw*.15+s.buzz*.85+s.shop.sign*8+s.shop.ad*4+(perk(s,'door')?14:0))*(d?1.1:.88)*(prem?1.25:1)*(.93+rnd(s)*.14))));
const T=PT.nTables(s),ng=Math.min(T+(s.season>1?2:1),D.custs.length);const pool=D.custs.map(c=>{const m=s.cust[c.id]||{rel:0,skip:0};return[c.id,(m.last===s.nightNo?-.35:0)+rnd(s)+m.rel*.09-(m.rel<=-2?.35:0)]}).sort((a,b)=>b[1]-a[1]);
n.guests=pool.slice(0,ng).map(by);
const a=prem?'p0'+s.season:scenePick(s,'a',[]),b=scenePick(s,'b',[a]);n.sc=[a,b];if(prem)n.sc.push(scenePick(s,'b',[a,b]));
n.steps=['scene','tables','prog','song','song','song','scene','song','song'];if(prem)n.steps.push('scene','song');n.steps.push('end');s.night=n;s.nightNo++;return n};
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
const q=PT.seatScore(s,id,seats[id],seats);m.n=(m.n||0)+1;m.rel=clamp(m.rel+(q.x===3?1:q.x===0?-2:0),-3,3);const tip=r10(c.sp*[.25,.65,1,1.5][q.x]*B.spend[s.season-1]*(1+m.rel*.06)*(perk(s,'tips')?1.15:1));n.tips+=tip;sum+=q.x;R.push({id,x:q.x,tip,hate:q.hate,foe:q.foe,t:seats[id]})});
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
if(s.shop.stage)add(s.shop.stage*.6+(so.e>=4?.4:0),'η πίστα');if(perk(s,'prog'))add(2,'η σειρά της Ίριδας');
return{x,t,R,w}};
PT.setProg=(s,list)=>{const need=PT.need(s);list=[...new Set(list)].filter(id=>PT.avail(s).includes(id));if(list.length!==need)return false;s.night.prog=list;s.lastProg=list;s.night.i++;return true};
PT.autoProg=s=>{const need=PT.need(s),av=shuf(s,PT.avail(s)).sort((a,b)=>PT.fatigue(s,b)-PT.fatigue(s,a)).slice(0,need+3),L=av.slice(0,need);return L.sort((a,b)=>PT.song(a).e-PT.song(b).e)};
PT.bestProg=(s,W=8)=>{const need=PT.need(s);let beam=[[[],{},0]];for(let i=0;i<need;i++){const nx=[];for(const[l,sg0,v]of beam)for(const id of PT.avail(s)){if(l.includes(id))continue;const L=[...l,id],c=PT.calcSong(s,L,i,sg0,need);nx.push([L,{...sg0,[c.w]:(sg0[c.w]||0)+1},v+c.x])}beam=nx.sort((a,b)=>b[2]-a[2]).slice(0,W)}return beam[0][0]};
PT.playSong=s=>{const n=s.night,i=n.hist.length,c=PT.calcSong(s,n.prog,i,n.sung,PT.need(s));n.sung[c.w]=(n.sung[c.w]||0)+1;const d=bump(s,c.x,B.song[s.season-1]);n.hist.push({id:n.prog[i],k:Math.round(n.k),d:Math.round(d),t:c.t,R:c.R,w:c.w});n.show='song';n.i++};
// κλείσιμο
PT.closeNight=s=>{const n=s.night,k=Math.round(n.k),L=[];const sp=(8.2+s.shop.bar*1.1+s.shop.decor*.4)*(perk(s,'bar')?1.1:1)*D.auds[n.aud][3]*(1+s.fame/450);const inc=r10(n.people*sp*(.5+k/125));s.cash+=inc+n.tips;s.stat.earned+=inc+n.tips;
L.push(['Μπαρ και είσοδος','+'+inc.toLocaleString('el-GR')+' €',`${n.people} άτομα, με κέφι ${k}`,1],['Τραπέζια','+'+n.tips.toLocaleString('el-GR')+' €','ανάλογα με το ποιος κάθισε πού',1]);
const of=s.fame;let df=(k-42)/29*(1+s.shop.decor*.08)*(df0(s,k))*(n.prem?2:1);s.fame=clamp(of+df,0,100);const d=Math.round((s.fame-of)*10)/10;if(d)L.push(['Φήμη',sg(d),k>=42?'όσοι ήρθαν το λένε':'όσοι ήρθαν το λένε, δυστυχώς',d>0]);
const f=PT.inRole(s,'firma')[0];if(f){const c=n.sung[f.id]||0,e=PT.art(f.id).ego;if(c<2){const m=-Math.round(e/14)+s.shop.dress;if(m<0){f.mood=clamp(f.mood+m,0,100);L.push(['Διάθεση: '+(PT.art(f.id).sh||PT.art(f.id).n),sg(m),`είπε ${c===1?'μόνο ένα τραγούδι':'κανένα τραγούδι'}, τα μέτρησε`,0])}}else{f.mood=clamp(f.mood+2,0,100)}}
s.roster.forEach(a=>{const p=PT.art(a.id);if(p.v&&p.role!=='music'&&p.role!=='firma'&&!n.sung[a.id])a.mood=clamp(a.mood-2,0,100)});
if(k>=75){PT.apply(s,{all:3});L.push(['Διάθεση όλων','+3','τέτοιες βραδιές τις κουβεντιάζουν μέρες',1])}else if(k<35){PT.apply(s,{all:-3});L.push(['Διάθεση όλων','−3','κανείς δεν κοιτάζει κανέναν στη γκαρνταρόμπα',0])}
n.prog.forEach(id=>s.used[id]=s.nightNo);s.lastK=k;const st=s.stat;st.nights++;st.best=Math.max(st.best,k);st.people+=n.people;st.kefi+=k;if(k>=85)st.perfect++;
const H=D.headKefi.find(x=>k>=x[0]);s.news.push(pick(s,H[1]));n.end={L,k,t:k>=85?'Δεν θέλουν να φύγουν.':k>=68?'Γεμάτη βραδιά. Θα το πουν.':k>=50?'Καλή βραδιά, χωρίς στιγμή που θα θυμούνται.':k>=35?'Μέτρια. Κάποιος χασμουρήθηκε με ήχο.':'Στις δύο έμεινε μόνο ο πορτιέρης.'};n.show='end';n.i++};
const df0=(s,k)=>k>=42?Math.max(.1,1-s.fame/98):.55;
PT.nightAck=s=>{const n=s.night;if(n.show==='end'){n.show=null;if(n.d===0)PT.makeNight(s,1);else{s.night=null;PT.endWeek(s)}}else n.show=null};
PT.endWeek=s=>{const L=[],si=s.season-1;const pay=(n,x,w)=>{x=r10(x);if(!x)return;s.cash-=x;L.push([n,'−'+x.toLocaleString('el-GR')+' €',w])};
pay('Ενοίκιο',B.rent[si],'');pay('Προσωπικό, ρεύμα, πάγος',B.staff[si]+PT.nTables(s)*12,'');pay('Αμοιβές σχήματος',s.roster.reduce((a,x)=>a+PT.wage(s,x),0),`${s.roster.length} άτομα`);
if(s.debt>0){const i=Math.min(s.debt,s.inst);pay('Δόση',i,'κατεβάζει το χρέος');s.debt=Math.max(0,s.debt-r10(i));const t=r10(s.debt*B.interest);s.debt+=t;if(t)L.push(['Τόκος','+'+t.toLocaleString('el-GR')+' € στο χρέος','όσο πιο γρήγορα ξεχρεώνεις, τόσο λιγότερος'])}
s.ledger={L,cash:s.cash};s.buzz=Math.round(s.buzz*.45+s.shop.ad*2.2);if(s.lastK<35)s.fame=Math.max(0,s.fame-.5);
s.roster.forEach(a=>{const p=PT.art(a.id);a.wk--;a.mood=clamp(a.mood+(a.mood<55?3:-1.5)+s.shop.dress*1.6+(perk(s,'mood')?2:0),0,100)});
s.rival=clamp(s.rival+(s.rival<30?.5:-.3),0,100);
if(s.cash<-900*cs(s))s.queue.push({t:'crisis'});
if(s.week===12){s.queue.push({t:'seasonEnd'})}else{s.week++;PT.startWeek(s)}};
PT.goalMet=s=>s.season===1?s.debt<B.goalDebt:s.season===2?s.fame>=60:s.fame>=88&&s.debt<=0;
// ---- γεγονότα με επιλογές ----
const hd=(s,o)=>{if(o[3])s.news.unshift(o[3])};
PT.event=s=>{const q=s.queue[0];if(!q){if(s.night&&PT.kind(s)==='scene'){const n=s.night,j=n.steps.slice(0,n.i).filter(x=>x==='scene').length,x=PT.scene(n.sc[j]);return{kind:'scene',id:x[0],bg:x[3],who:x[4],h:x[5],t:x[6],o:x[7].map(o=>({t:o[0],e:o[1],r:o[2],raw:o}))}}return null}
if(q.t==='story'){const x=D.stories[q.ch][s.st[q.ch]||0];return{kind:'story',ch:q.ch,bg:x.bg,who:x.who,h:x.h,t:typeof x.t==='function'?x.t(s):x.t,o:x.o.filter(o=>!o[1].if||PT.has(s,o[1].if)).map(o=>({t:o[0],e:o[1],r:o[2],raw:o}))}}
if(q.t==='intro'){const S=D.seasons[s.season-1];return{kind:'intro',bg:'stage',who:[],h:`Σεζόν ${s.season}: ${S.n}`,t:S.t,goal:S.goal,o:[{t:'Σήκω το ρολό'}]}}
if(q.t==='news'){return{kind:'news',o:D.replies.map(o=>({t:o[0],e:o[1],r:o[2]}))}}
if(q.t==='twist'){const c=PT.art(q.id);return{kind:'twist',bg:'dress',who:[q.id],h:c.n+': το απρόσμενο',t:c.tw[1],o:[{t:'Ποιος να το έλεγε',e:c.tw[2]}]}}
if(q.t==='contract'){const a=PT.has(s,q.id),c=PT.art(q.id),up=r10(a.w*.18)||10;return{kind:'contract',bg:'office',who:[q.id],h:'Τελειώνει ένα συμβόλαιο',t:`${c.n} κάθεται απέναντί σου. ${a.mood>=65?'Έχει φέρει και γλυκά.':a.mood>=40?'Κοιτάζει το ρολόι, που δεν δουλεύει.':'Έχει ήδη φορέσει το παλτό.'}`,o:[{t:'Τα ίδια, για άλλες 12 βδομάδες',k:'same',note:a.mood>=60?'θα δεχτεί':a.mood>=40?'μάλλον θα δεχτεί, με μούτρα':'μάλλον θα φύγει'},{t:`Αύξηση ${up} € τη βδομάδα`,k:'up',note:'δέχεται σίγουρα'},{t:'Χωρίζουμε εδώ',k:'bye',note:'φεύγει'}]}}
if(q.t==='poach'){const a=PT.has(s,q.id),c=PT.art(q.id),up=r10(a.w*.25)||10;return{kind:'poach',bg:'rival',who:[q.id,'fo'],h:'Κάποιος ανάβει φως απέναντι',t:`${c.n}: από τα «Αστέρια» έγινε προσφορά. Ο Φώντας έστειλε και λουλούδια σε εσένα, προκαταβολικά.`,o:[{t:`Δίνεις ό,τι δίνουν κι εκείνοι, +${up} € τη βδομάδα`,k:'match',note:'μένει σίγουρα'},{t:'Μιλάτε, οι δυο σας',k:'talk',note:a.mood>=22?'μάλλον μένει':'ρίσκο'},{t:'«Καλό δρόμο»',k:'go',note:'φεύγει'}]}}
if(q.t==='bank')return{kind:'bank',bg:'office',who:['tp','lo'],h:'Στην τράπεζα',t:'Η κυρία από την τράπεζα ανοίγει τον φάκελό σου. Χρειάζεται δύο χέρια. «Κάτι μπορούμε να κάνουμε. Ένα κάτι.»',o:[{t:'Κούρεμα στο χρέος',e:{d:-[1300,1900,2400][s.season-1]},r:'Βάζει μια σφραγίδα που γράφει «ΤΕΛΟΣ ΠΑΝΤΩΝ». Είναι επίσημη.'},{t:'Μικρότερη δόση ως το τέλος της σεζόν',k:'inst',r:'«Πιο αργά, αλλά πιο αργά», λέει. Έχει χιούμορ. Κανείς δεν της το είχε πει.'}]};
if(q.t==='crisis'){const o=[];const lo=r10(2600*cs(s));o.push({t:`Δανεικά: +${lo.toLocaleString('el-GR')} € τώρα, +${r10(lo*1.15).toLocaleString('el-GR')} € στο χρέος`,k:'loan'});const u=Object.keys(s.shop).filter(k=>s.shop[k]>0).sort((a,b)=>D.shop[b][1][s.shop[b]-1]-D.shop[a][1][s.shop[a]-1])[0];if(u)o.push({t:`Πουλάς: ${D.shop[u][2][s.shop[u]-1]}, +${r10(D.shop[u][1][s.shop[u]-1]*.6).toLocaleString('el-GR')} €`,k:'sell',u});o.push({t:'Λουκέτο, με το κεφάλι ψηλά',k:'lock',note:'το παιχνίδι τελειώνει εδώ'});return{kind:'crisis',bg:'office',who:['lo'],h:D.crisis.h,t:D.crisis.t,o}}
if(q.t==='seasonEnd'){const ok=PT.goalMet(s);return{kind:'seasonEnd',ok,bg:'stage',who:['va','ki'],h:ok?'Ο στόχος έπιασε':'Ο στόχος ξέφυγε',goal:D.seasons[s.season-1].goal,t:s.season===1?(ok?'Η τράπεζα έστειλε ημερολόγιο τοίχου. Για την τράπεζα αυτό είναι αγκαλιά.':'Η τράπεζα έστειλε γράμμα με παράθυρο. Η δόση ανεβαίνει λίγο. Είστε όμως ανοιχτοί.'):s.season===2?(ok?'Χθες κάποιος ζήτησε αυτόγραφο από τον Αναξαγόρα. Τώρα υπογράφει τις πετσέτες.':'Σε ξέρουν ακόμα λίγοι, αλλά πολύ καλά. Μένει μία σεζόν να το μάθουν και οι άλλοι.'):(ok?'Τρία χρόνια. Το ρολό ανεβαίνει χωρίς να κολλάει στη μέση. Δεν το έφτιαξε κανείς.':'Δεν έγιναν όλα όπως τα είχες γράψει στη χαρτοπετσέτα. Η χαρτοπετσέτα όμως σώζεται.'),o:[{t:s.season<3?'Επόμενη σεζόν':'Και τώρα;'}]}}
return null};
PT.choose=(s,i)=>{const ev=PT.event(s);if(!ev||!ev.o[i])return false;const o=ev.o[i],q=s.queue[0];let chips=[];
if(ev.kind==='scene'){s.night.i++;s.seen[ev.id]=(s.seen[ev.id]||0)+1;s.seasonSeen.push(ev.id);chips=PT.apply(s,o.e);hd(s,o.raw);res(s,ev.h,o.r,chips,ev.who,ev.bg,{good:mood(o.e),night:1});return true}
s.queue.shift();
if(ev.kind==='story'){s.st[ev.ch]=(s.st[ev.ch]||0)+1;chips=PT.apply(s,o.e);if(!chips.length||(ev.ch==='re'&&!PT.has(s,'re'))){const z=(o.e.m||{})[ev.ch],n=((D.perm[ev.ch]||{}).sh)||(ev.ch==='th'?'Ο κύριος Θόδωρος':'Ο Φώντας');chips.push([n+':',/gone|sold|lost|no$/.test(o.e.flag||'')?'δεν περιμένει άλλο':z<0?'απομακρύνεται':/cold|shut/.test(o.e.flag||'')?'κρατάει απόσταση':'σου ανοίγεται λίγο',z<0||/gone|sold|lost|cold|shut|no$/.test(o.e.flag||'')?0:1])}hd(s,o.raw);res(s,ev.h,o.r,chips,ev.who,ev.bg,{good:mood(o.e),story:ev.ch})}
else if(ev.kind==='news'){chips=PT.apply(s,o.e);s.news=[];s.lastLedger=s.ledger||s.lastLedger;s.ledger=null;res(s,'Κουίντα.gr',o.r,chips,['mi'],'office',{good:mood(o.e)})}
else if(ev.kind==='twist'){chips=PT.apply(s,o.e,q.id);if(chips.length)res(s,PT.art(q.id).n,'Και κάπως έτσι άλλαξαν μερικά πράγματα.',chips,[q.id],'dress',{good:1})}
else if(ev.kind==='bank'){if(o.k==='inst'){s.inst=r10(s.inst*.6);chips=[['Δόση',s.inst.toLocaleString('el-GR')+' € τη βδομάδα',1]]}else chips=PT.apply(s,o.e);res(s,'Στην τράπεζα',o.r,chips,['tp'],'office',{good:1})}
else if(ev.kind==='contract'||ev.kind==='poach'){const a=PT.has(s,q.id),n=PT.art(q.id).n;let stay=true,t;if(o.k==='up'||o.k==='match'){a.w+=r10(a.w*(o.k==='up'?.18:.25))||10;a.mood=clamp(a.mood+14,0,100);t='Δίνετε τα χέρια. Το κρατάει λίγο παραπάνω.'}else if(o.k==='bye'||o.k==='go'){stay=false;t='Μαζεύει το φλιτζάνι από τα καμαρίνια. Στο ράφι μένει ένας κύκλος.'}else{const p=ev.kind==='contract'?(a.mood>=60?1:a.mood>=40?.8:.3):(a.mood>=22?.75:.4);stay=rnd(s)<p;if(stay){a.mood=clamp(a.mood+(ev.kind==='poach'?10:-4),0,100);t='Σκέφτεται. Βγάζει το παλτό. «Άντε, άλλη μία.»'}else t='Σε ακούει ως το τέλος, με ευγένεια. Και φεύγει, με ευγένεια.'}
if(stay){if(ev.kind==='contract')a.wk=12;chips=[[n,'μένει',1],['Αμοιβή',PT.wage(s,a).toLocaleString('el-GR')+' € τη βδομάδα',1]]}else{PT.leave(s,q.id);s.rival=clamp(s.rival-3,0,100);chips=[[n,'φεύγει',0]]}res(s,ev.h,t,chips,[q.id],ev.bg,{good:stay?1:0})}
else if(ev.kind==='crisis'){if(o.k==='loan'){const lo=r10(2600*cs(s));s.cash+=lo;s.debt+=r10(lo*1.15);s.loans++;res(s,'Δανεικά','Υπογράφεις εκεί που έχει σταυρουδάκι. Έχει πολλά σταυρουδάκια.',[['Ταμείο','+'+lo.toLocaleString('el-GR')+' €',1],['Χρέος','+'+r10(lo*1.15).toLocaleString('el-GR')+' €',0]],['lo'],'office')}else if(o.k==='sell'){const g=r10(D.shop[o.u][1][s.shop[o.u]-1]*.6);s.shop[o.u]--;s.cash+=g;res(s,'Παζάρι στο πεζοδρόμιο','Το παίρνει ο Φώντας. Σου αφήνει γαρίφαλο στη θέση του.',[['Ταμείο','+'+g.toLocaleString('el-GR')+' €',1],[D.shop[o.u][0],'ένα επίπεδο κάτω',0]],['fo'],'street')}else{s.queue=[];PT.finish(s,'lock')}}
else if(ev.kind==='seasonEnd'){s.goals.push(ev.ok?1:0);if(s.season===3){s.choosing=1}else{const c=[];if(s.season===1&&!ev.ok)s.fl.badbank=1;s.season++;s.week=1;s.inst=r10(B.inst[s.season-1]*(s.fl.badbank&&s.season===2?1.15:1));s.seasonSeen=[];s.buzz+=ev.ok?14:4;if(ev.ok)s.fame=clamp(s.fame+3,0,100);s.queue=s.queue.filter(x=>x.t==='crisis');s.queue.push({t:'intro'});PT.startWeek(s)}}
return true};
const mood=e=>{if(!e)return 1;let x=(e.k||0)+(e.f||0)*2+(e.all||0)+(e.b||0)*.5+(e.r||0)*.3+(e.hire?10:0)+(e.song?6:0)+(e.c||0)/60-(e.d||0)/200;for(const i in e.m||{})x+=e.m[i]*.7;return x>=9?2:x>=0?1:x>-6?3:4};
PT.ack=s=>{s.res=null};
PT.endOk=s=>({legend:s.fame>=88&&s.debt<=0,chain:s.debt<=0&&s.cash>=B.chain,merge:!!s.fl.fo_offer&&s.rival>=45,rena:!!(PT.has(s,'re')&&s.fl.re_end),secret:!!(s.fl.th_end&&s.fl.le_song),lock:true});
PT.finish=(s,k)=>{s.over=k;s.choosing=0;s.night=null;s.res=null};
PT.epilogue=s=>Object.keys(D.epi).map(ch=>{const L=D.epi[ch],inn=ch==='fo'||ch==='th'||PT.has(s,ch);const x=inn?L.find(z=>z[0]!=='-'&&(z[0]==='*'||s.fl[z[0]])):L.find(z=>z[0]==='-');return[ch,x[1]]});
PT.tip=s=>{const no=k=>!s.tips[k];if(s.night)return no('night')&&s.nightNo===1?'night':null;if(no('start')&&s.week===1&&s.season===1&&s.day===0)return'start';if(no('money')&&abs(s)===2)return'money';if(no('mood')&&s.roster.some(a=>a.mood<35))return'mood';if(no('shop')&&abs(s)>=2&&s.cash>1400&&s.day===0)return'shop';return null};
})(globalThis);
