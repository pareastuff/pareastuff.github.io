/* Drag Life · κανόνες. Όλη η κατάσταση μιας ζωής είναι το L. Καμία οθόνη εδώ. */
const KEY='dragLife1';let DB={v:1,cur:-1,lives:[]},L=null;
const R01=()=>Math.random(),ri=(a,b)=>a+Math.floor(R01()*(b-a+1)),pick=a=>a[Math.floor(R01()*a.length)],clamp=(x,a,b)=>Math.max(a,Math.min(b,x)),shuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=ri(0,i);[a[i],a[j]]=[a[j],a[i]]}return a};
const seedR=s=>()=>(s=(s*16807)%2147483647)/2147483647,uid=()=>Date.now().toString(36)+Math.floor(R01()*1e6).toString(36);
const save=()=>{try{if(L&&DB.cur>=0)DB.lives[DB.cur]=L;localStorage.setItem(KEY,JSON.stringify(DB));return true}catch(e){return false}};
const load=()=>{try{const d=JSON.parse(localStorage.getItem(KEY));if(d&&d.v)DB=d}catch(e){}};
const newLife=()=>({v:1,id:uid(),seed:ri(1000,900000),made:Date.now(),c:'gr',org:'gr',cp:{mus:0,act:0,fas:0,com:0,tvh:0,clu:0},pr:null,ag:'',love:'',livN:0,livB:0,acN:0,live:null,ac:null,kid:null,air:null,hidN:[],relC:{},scC:{},name:'',dn:'',city:'Αθήνα',face:{},y:1,w:0,mon:0,en:100,sk:{dance:1,acting:1,comedy:1,runway:1,lipsync:1,sewing:1,charisma:1},nm:0,fans:12,mk:0,aud:{tries:0},race:null,hist:[],mkS:{mk:'soft',lipc:'#ff6a2a',shd:'#4fa3e8'},
 st:Object.fromEntries(Object.keys(ST).map(k=>[k,0])),so:Object.fromEntries(Object.keys(ST).map(k=>[k,0])),top:[],per:'',perX:{},perHad:[],rel:{lola:12,vero:8},seen:{},f:{},later:[],used:{},cool:{},items:[],on:{},home:'kid',car:'feet',job:'',jobLv:0,jobX:0,miss:0,worked:0,resid:{},rmiss:{},shows:0,best:0,lastMv:{},loan:0,
 msgs:[],offers:[],album:[],feed:[],news:[],stories:[],tipsDone:[],scene:null,prev:[],did:[],ev:null,dream:0,told:0,pop:[],bought:{}});
/* επίπεδα */
const lvOf=(l=L)=>{let i=0;while(i<9&&l.nm>=LV[i+1][1])i++;return i+1};
const slv=(k,l=L)=>Math.min(10,Math.floor(l.sk[k]+1e-6)),hearts=(k,l=L)=>Math.min(5,Math.floor((l.rel[k]||0)/20));
const OPEN=20,openSt=(l=L)=>Object.keys(ST).filter(k=>l.so[k]>=OPEN);
const pct=(l=L)=>{const o=openSt(l),t=o.reduce((a,k)=>a+l.st[k],0)||1;let r=o.map(k=>[k,Math.round(l.st[k]/t*100)]).sort((a,b)=>b[1]-a[1]);if(r.length){const d=100-r.reduce((a,x)=>a+x[1],0);r[0][1]+=d}return r};
const topNow=(l=L)=>pct(l).slice(0,3).map(x=>x[0]);
const perk=(s,v)=>slv(s)>=v;
/* απαιτήσεις: επιστρέφει '' αν ανοίγει, αλλιώς τι θέλει */
const needTxt=q=>{if(!q)return'';if(q==='soon')return'Δεύτερη έκδοση';const m=q.match(/^([a-z]+?)(\d+)$/);if(!m)return q;const[,k,v]=m;if(k==='nm')return TT(v);if(SK[k])return SK[k][0]+' '+v;if(PP[k])return v+' καρδιές, '+PP[k].n;return q};
const locked=(q,l=L)=>{if(!q)return'';if(q==='soon')return needTxt(q);const m=q.match(/^([a-z]+?)(\d+)$/);if(!m)return'';const[,k,v]=m;return(k==='nm'?lvOf(l):SK[k]?slv(k,l):hearts(k,l))>=+v?'':needTxt(q)};
const pop=(t,o)=>L.pop.push({t,...o});
/* εφέ: επιστρέφει λίστα [ετικέτα, ποσό, εικονίδιο] για να τη δείξει η οθόνη */
const addSk=(k,x)=>{let v=L.sk[k];const a=Math.floor(v+1e-6);while(x>0&&v<10){const f=Math.floor(v+1e-6),need=10*f*(.88+.12*f),left=(f+1-v)*need;if(x>=left){v=f+1;x-=left}else{v+=x/need;x=0}}L.sk[k]=Math.min(10,v);const b=Math.floor(L.sk[k]+1e-6);for(let q=a+1;q<=b;q++)pop('skill',{k,v:q,u:unlockAt(k,q)})};
const addNm=x=>{const a=lvOf();L.nm=Math.max(LV[a-1][1],L.nm+x);const b=lvOf();for(let q=a+1;q<=b;q++)pop('level',{v:q})};
const addSt=(k,x)=>{const was=L.so[k]>=OPEN;L.so[k]+=x;L.st[k]+=x;if(!was&&L.so[k]>=OPEN)pop('style',{k});L.top=topNow()};
const addRel=(k,x)=>{const a=hearts(k);L.rel[k]=clamp((L.rel[k]||0)+x,0,100);L.seen[k]=0;const b=hearts(k);if(b>a)queueStories()};
const FR=['lola','didi','orion','roubini'];
const KEYN={mon:'Λεφτά',en:'Ενέργεια',nm:'Φήμη',fans:'Followers',mk:'Μακιγιάζ'},KEYI={mon:'coin',en:'bolt',nm:'crown',fans:'heart',mk:'pal'};
const fx=(str,mul=1)=>{const out=[];if(!str)return out;for(const t of str.split(/\s+/)){if(!t)continue;let m;
 if(t==='dmg'){Object.values(L.on).forEach(id=>{const i=item(id);if(i)i.w=Math.max(5,i.w-14)});out.push(['Το look φθάρηκε','','scis']);continue}
 if(m=t.match(/^f:(\w+)(?:=(\w+))?$/)){L.f[m[1]]=m[2]||1;if(m[1]==='told')L.told=1;continue}
 if(m=t.match(/^l:(\w+):(\d+)$/)){L.later.push([m[1],abs()+ +m[2]]);continue}
 if(m=t.match(/^g:(\w+)$/)){const i=mkItem('dress',m[1],{q:6});L.items.push(i);out.push([i.n,'','dress']);continue}
 if(m=t.match(/^h:(\w+)$/)){L.home=m[1];continue}
 m=t.match(/^([a-z]+(?:\d+)?|dz_[a-z]+)([+-])(\d+)$/);if(!m)continue;const k=m[1];let v=(m[2]==='-'?-1:1)*+m[3];
 if(k==='mon'){L.mon+=v;out.push([KEYN.mon,v,'coin','€'])}
 else if(k==='en'){L.en=clamp(L.en+v,0,130);out.push([KEYN.en,v,'bolt'])}
 else if(k==='nm'){addNm(v*mul);out.push([KEYN.nm,v,'crown'])}
 else if(k==='fans'){const q=Math.round(v*(1+(lvOf()-1)*.35));L.fans=Math.max(0,L.fans+q);out.push([KEYN.fans,q,'heart'])}
 else if(k==='mk'){L.mk+=v*(L.sk.runway>=2?1.3:1);out.push([KEYN.mk,v,'pal'])}
 else if(SK[k]){addSk(k,v);out.push([SK[k][0],v,SK[k][1]])}
 else if(ST[k]){addSt(k,v);out.push([ST[k].n,v,'crown'])}
 else if(k==='friends'){const p=FR.concat(SIS.map(s=>s.id)).filter(q=>L.rel[q]>0);p.forEach(q=>addRel(q,v));out.push(['Όλες οι φίλες',v,'heart'])}
 else if(TRN[k]){addTr(k,v*.15);out.push([TRN[k],v,'star'])}
 else if(PP[k]){addRel(k,v);out.push([PP[k].n,v,'heart'])}}
 return out};
const abs=(l=L)=>(l.y-1)*20+l.w;
/* κομμάτια ντουλάπας */
const COL=['#ff2f6d','#c0102e','#ff7a3d','#ffc928','#f5e6a0','#7cc36b','#2f8f56','#2fb5a5','#5fc3e8','#2f62d8','#1c1433','#6a35c9','#b79bea','#ff8fc8','#ffd3df','#ffffff','#c9ccd8','#8a4a2c','#5a1030','#1c1420'];
const HCOL=['#1c1420','#4a2418','#8a4a2a','#c0561e','#e8b84a','#ffe08a','#f4efe6','#ff5d8f','#ff9ed0','#c0102e','#6a35c9','#2f8fd8','#5fe8ff','#7dffb0','#c9d0e0'];
const SLOTN={dress:'Ρούχα',wig:'Περούκες',shoe:'Παπούτσια',headA:'Κεφάλι',ear:'Σκουλαρίκια',neck:'Λαιμός',hand:'Στο χέρι',coat:'Παλτά',wow:'Εφέ σκηνής'};
const item=id=>L.items.find(i=>i.id===id);
const nameOf=(slot,k)=>slot==='dress'?QX.DR[k][0]:slot==='wig'?QX.HM[k][0]:slot==='shoe'?QX.SHOE[k][0]:({headA:QX.HEADN,ear:QX.EARN,neck:QX.NECKN,hand:QX.HANDN,coat:QX.COATN,wow:QX.WOWN}[slot][k]+'').split(',')[0];
const mkItem=(slot,k,o={})=>{const c=o.c||(slot==='wig'?pick(HCOL):slot==='dress'&&QX.DRC[k]?QX.DRC[k][0]:pick(COL)),i={id:uid(),slot,k,n:nameOf(slot,k),c,q:o.q||5,w:o.w||100,st:o.st||(slot==='dress'?dst(k):''),v:o.v||20};if(slot==='dress'){i.c2=o.c2||(QX.DRC[k]?QX.DRC[k][1]:'#ffd34d');i.fab=o.fab||'no';if(!o.st&&FST[i.fab]&&R01()<.4)i.st=FST[i.fab]}if(o.by)i.by=o.by;return i};
const put=i=>{const s={};if(!i)return s;if(i.slot==='dress'){s.dress=i.k;s.dc=i.c;s.dc2=i.c2;s.fab=i.fab}else if(i.slot==='wig'){s.hair=i.k;s.hc=i.c}else if(i.slot==='shoe'){s.sh=i.k;s.shc=i.c}else{s[i.slot]=i.k;s[{headA:'hac',ear:'eac',neck:'nac',hand:'kac',wow:'wac',coat:'coc'}[i.slot]]=i.c}return s};
/* στάδιο μακιγιάζ */
const MKT=[0,10,34,70,120],mkSt=(l=L)=>{let i=4;while(l.mk<MKT[i])i--;return i};
const MKN=['Αρχάρια','Μαθαίνει','Σταθερό Χέρι','Ταλέντο','Καλλιτέχνις'],MKL=[['soft'],['cut','retro','camp'],['smoky','goth','holly','disco','ombre','graphic'],['geo','ether','butterfly','sunset','leo','rainbow','galaxy','halo','pierrot'],['flame','skull','reptile','ice','comic','clown','flora','goldl','glam']];
const bodyS=(l=L)=>({...QX.BASE,...QX.TYPES[l.face.type||'model'][1],...(QX.FACES[l.face.f]?QX.FACES[l.face.f][1]:{}),...Object.fromEntries(Object.entries(l.face).filter(([k])=>!['type','f'].includes(k)))});
const boyS=(l=L,o={})=>({...bodyS(l),drag:0,pose:1,expr:'smirk',...o});
const mkPatch=l=>{const g=mkSt(l),m=l.mkS;return[{mk:'soft',con:.8,blI:.65,blc:'#ff5a4a',lipS:'matte',lr:.2,wing:0,liner:'none',lashS:'wispy',bw:1.3,expr:'grin'},{con:.65,blI:.5,wing:1,lash:9,lipS:'matte'},{wing:3,blI:.42},{wing:4.500,lash:12},{wing:6,lash:13,lipS:'gloss'}].map((p,i)=>i===g?{...p,mk:g?m.mk:'soft',lipc:m.lipc,shd:m.shd,shd2:g?(m.shd2||''):m.shd,...(g?Object.fromEntries(['liner','lashS','lipS','browS','blc'].filter(k=>m[k]).map(k=>[k,m[k]])):{})}:0).find(Boolean)};
const queenS=(l=L,o={})=>{let s={...bodyS(l),drag:1,bdc:'',beard:'no',gls:'no',hair:'pixie',hc:'#4a2418',dress:'slip',dc:'#6a35c9',sh:'stil',...mkPatch(l)};for(const k in l.on){const i=l.items.find(q=>q.id===l.on[k]);if(i)Object.assign(s,put(i))}Object.assign(s,o);try{Object.assign(s,QX.fitTogether(s,{}).o)}catch(e){}return s};
const lookQ=(l=L)=>{const it=Object.values(l.on).map(id=>l.items.find(i=>i.id===id)).filter(Boolean);const g=k=>it.find(i=>i.slot===k);const v=i=>i?i.q*(.45+.55*i.w/100):0;return clamp(v(g('dress'))*.5+v(g('wig'))*.25+v(g('shoe'))*.13+Math.min(1.200,it.filter(i=>!['dress','wig','shoe'].includes(i.slot)).length*.4),0,10)};
const lookSt=(l=L)=>{const d=l.items.find(i=>i.id===l.on.dress);return d?d.st:''};
/* ταιριάζει το look στην persona; */
const perFit=(l=L)=>{const p=PS[l.per];if(!p)return 0;const s=p[2];let n=0;const on=k=>l.items.find(i=>i.id===l.on[k]);if((on('dress')||{}).per===l.per)n+=2;else if((on('dress')||{}).st===p[0])n+=1;if((on('wig')||{}).k===s.hair)n+=1;return n};
/* μαγαζιά */
const SIMPLE='slip minid aline wrap shirtd crop'.split(' '),sewLv=k=>{if(SIMPLE.includes(k))return 1;const c=QX.DR[k][1];return{go:3,mi:3,mx:3,pa:3,su:3,mo:4,sx:5,cl:6,bo:7,wo:9,od:9}[c]||3};
const FABP={no:10,satin:18,velvet:24,latex:34,tulle:14,lace:26,denim:14,fur:36,knit:14,straw:12,embr:32,seq:38,strass:58,gold:44,silver:30,holo:42,mosaic:52,pearls:56,feath:48};const fabP=k=>FABP[k]||22;
const SHOPN={rena:'Η Ντουλάπα της Ρένας',wig:'Lace & Order',shoe:'Νούμερο 46',stef:'Stefanos K.',rosa:'Ρόζα Πετραλιά',melina:'Atelier Μελίνα',volta:'VOLTA',ftero:'Φτερό & Πούπουλο',nyxta:'Νύχτα',siren:'Siren’s Closet',spike:'Spike’s Stall',silkm:'Madame Silk'};
const BIGW=k=>['av','re'].includes(QX.HM[k][1])||['big','tower','rococo','casc','floor','merm'].includes(k);
const shopStock=id=>{const key=id+abs();L.stock=L.stock||{};if(L.stock[key])return L.stock[key];for(const k in L.stock)if(!k.endsWith(''+abs()))delete L.stock[k];
 const out=[],P=(slot,k,q,v,o={})=>out.push(mkItem(slot,k,{q,v:Math.round(v),...o})),DRk=Object.keys(QX.DR),rq=(a,b)=>Math.round((a+R01()*(b-a))*10)/10,F=['no','no','satin','seq','leo','polka','stripe','floral','velvet','lace','tartan','denim','ombre'];
 if(id==='rena'){for(let i=0;i<7;i++){const q=R01()<.2?rq(6,8):rq(2.500,5),k=pick(DRk.filter(k=>sewLv(k)<8));P('dress',k,q,9+q*4.500,{fab:pick(F),c:pick(COL),w:ri(50,85)})}for(let i=0;i<2;i++){const q=rq(2,4.500);P('wig',pick(Object.keys(QX.HM).filter(k=>!BIGW(k))),q,8+q*4,{w:ri(50,80)})}P('shoe',pick(Object.keys(QX.SHOE)),rq(3,5),22,{w:ri(55,80)});P(...['ear',pick(Object.keys(QX.EARN).slice(1))],4,9);P('neck',pick(Object.keys(QX.NECKN)),4,11);P('coat',pick(Object.keys(QX.COATN).slice(1)),5,34)}
 if(id==='wig'){const ks=shuf(Object.keys(QX.HM));for(const k of ks.slice(0,9)){const q=rq(3.500,9.500);P('wig',k,q,BIGW(k)?30+q*17:12+q*q*1.900)}for(const k of shuf(Object.keys(QX.HEADN)).slice(0,3))P('headA',k,6,28+ri(0,30))}
 if(id==='shoe')for(const k of shuf(Object.keys(QX.SHOE)).slice(0,12)){const q=rq(3.500,9.500);P('shoe',k,q,14+q*q*1.500)}
 if(id==='stef'){for(const k of shuf(DST.fas.split(' ').concat(DST.pag.split(' '))).slice(0,8)){const q=rq(7,9.800);P('dress',k,q,90+q*q*3,{c:pick(['#ffffff','#1c1420','#c9ccd8']),c2:'#1c1420',fab:pick(['no','satin','velvet','houn']),st:'fas'})}P('ear','chand',7,60,{c:'#c9ccd8'});P('neck','riv',8,95,{c:'#c9ccd8'});P('hand','clutch',7,55,{c:'#1c1420'});P('coat','tren',8,120,{c:'#1c1420'})}
 const DZ={rosa:['cam com',['#ff2f6d','#ffc928','#2fb5a5','#ff7a3d'],['polka','stripe','rainb'],['candies','heartsw','bowb','confetti']],melina:['pag sin',['#ffffff','#f5e6a0','#ffd3df','#5fc3e8'],['satin','strass','pearls','tulle'],['trainw','veilw','sparkw','halow']],volta:['clu dan',['#5fe8ff','#7dffb0','#c9ccd8','#1c1433'],['latex','holo','neon','silver'],['led','neonw','mirrorw','boltw']],ftero:['sho dan',['#ff2f6d','#ffc928','#ffffff','#c0102e'],['feath','seq','strass'],['fanw','peacock','fcape','starsw']],siren:['clu cam',['#2fb5a5','#ff9ecb','#5fe8ff','#c9b0ff'],['scale','holo','pearls','seq'],['sparkw','starsw','fanw']],spike:['spo clu',['#c0102e','#1c1433','#7dffb0'],['tartan','latex','lace','denim'],['chainsw','boltw','smokew']],silkm:['pag sho',['#ff5fa8','#ffc928','#2fb5a5','#6a35c9'],['satin','gold','embr','silver'],['fanw','trainw','halow']],nyxta:['spo the',['#1c1420','#5a1030','#6a35c9'],['velvet','lace','latex'],['bat','smokew','chainsw','capew']]}[id];
 if(DZ){const ks=shuf(DZ[0].split(' ').flatMap(s=>DST[s].split(' '))).slice(0,8);for(const k of ks){const q=rq(7,10);P('dress',k,q,110+q*q*3.200,{c:QX.DRC[k]?undefined:pick(DZ[1]),fab:QX.DRC[k]?'no':pick(DZ[2].filter(f=>QX.FAB[f])),st:R01()<.7?DZ[0].split(' ')[0]:undefined})}for(const k of DZ[3])P('wow',k,8,90+ri(0,120),{c:pick(DZ[1])})}
 out.forEach(i=>i.by=SHOPN[id]);return L.stock[key]=out};
const cap=()=>HOMES[L.home][4],own=()=>L.items.filter(i=>!i.per&&!i.loan&&!i.tv).length; /* τα looks των personas δεν πιάνουν χώρο */
const sellP=i=>Math.max(3,Math.round((i.v||20)*(i.made&&perk('sewing',6)?1.150:.5)*(.4+.6*i.w/100)));
/* ράψιμο */
const sewItem=(k,fab,c)=>{const h=HOMES[L.home][5],q=clamp(Math.round((1.800+slv('sewing')*.66+h*.45+(R01()*1.800-.7))*10)/10,1.500,10),i=mkItem('dress',k,{fab,c,q,v:Math.round(fabP(fab)*1.500+q*q*2.200)});i.made=1;i.by='Δικό σου';L.items.push(i);fx('sewing+'+(9+sewLv(k))+' fas+3 '+i.st+'+2');return i};
/* ενέργειες */
const usedN=k=>L.used[k]||0,use=k=>{L.used[k]=usedN(k)+1;tick7()};
const canDo=(a,key)=>{const o=a[5]||{};const q=locked(o.q);if(q)return{lock:q};if(o.n&&usedN(key)>=o.n)return{off:'Έγινε αυτή την εβδομάδα'};if(a[2]>L.en)return{off:'Δεν έχεις ενέργεια'};if(a[3]<0&&L.mon+a[3]<0)return{off:'Δεν φτάνουν τα λεφτά'};return{}};
const pay=(a,key)=>{L.en=Math.max(0,L.en-a[2]);if(a[3])L.mon+=a[3];use(key)};
/* έως 3 βάρδιες την εβδομάδα: η πρώτη με ολόκληρο μισθό, οι έξτρα με 60% */
const SHIFTS=3,jobPay=()=>Math.round(JOBS[L.job][2]*(1+.18*L.jobLv)),shiftPay=()=>L.worked?Math.round(jobPay()*.6/5)*5:jobPay();
const jobT=()=>['','Προαγωγή 1','Προαγωγή 2','Υπεύθυνη θέση'][L.jobLv];
const doWork=()=>{const j=JOBS[L.job],r=fx('mon+'+shiftPay()+' '+j[4]);L.en=Math.max(0,L.en-j[3]);if(!L.worked)L.jobX++;L.worked=(L.worked||0)+1;L.miss=0;return r};
/* βραδιά */
const showNew=c=>({c,st:0,num:0,song:0,hy:0,log:[],tips:0,used:[]});
const showBase=s=>{const C=CL[s.c],q=lookQ();let h=9+q*1.600+Math.min(9,L.mk*.075)-C.s;if(C.t.includes(lookSt()))h+=5*C.w+(/^dz:/.test((item(L.on.dress)||{}).per||'')?4:0);h+=perFit()*2*(1+Math.min(1,(L.perX[L.per]||0)/12)*.6);if(L.en<20)h-=8;if(L.f.duet)h+=9;if(L.f.haus)h+=2;if(L.f.famshow)h+=4;if(L.f.kidopen)h+=6;const H=HOL[L.w];if(H&&H[2].split(' ').includes(lookSt()))h+=5;const tp=L.top.indexOf(NUMS[s.num][2]);if(tp>=0)h+=4-tp;if(pct().length&&pct()[0][1]>50&&NUMS[s.num][2]===L.top[0])h+=3;return clamp(h,3,60)};
const moveList=t=>{const a=Object.entries(MV).filter(([,m])=>m[0]===t&&(m[7]!=null?m[7]===(U.show||{}).num:!U.show||(U.show.first?ACTS[U.show.num][0]===m[2]:ACTS[U.show.num].includes(m[2])))).map(([k,m])=>({k,n:m[1],sk:m[2],v:m[3],st:m[4],ac:m[7]!=null,lock:slv(m[2])<m[3]?SK[m[2]][0]+' '+m[3]:''}));if(t==='m'&&L.per)a.push({k:'per',n:PS[L.per][3],sk:'persona',v:4,st:PS[L.per][0],lock:''});return a.sort((x,y)=>(x.k==='per'?-1:y.k==='per'?1:0)||(!!x.lock-!!y.lock)||(U.show&&U.show.first?(!!y.ac-!!x.ac):0)||(x.lock?x.v-y.v:y.v-x.v))};
const moveSplit=t=>{const a=moveList(t);return[a.filter(m=>!m.lock),a.filter(m=>m.lock)]};
const moveP=(s,m)=>{const lv=m.k==='per'?5+Math.min(3,(L.perX[L.per]||0)/4):slv(m.sk);if(!m.v)return 1;let p=(m.v<2?.72:.62)+.07*(lv-m.v);if(NUMS[s.num][1]===m.sk)p+=.06;if(L.en<20)p-=.15;return clamp(p,.38,.97)};
const playMove=(s,m)=>{const ok=R01()<moveP(s,m),C=CL[s.c];let g=3;const M=MV[m.k];if(ok){g=m.v?9+m.v*1.750:7;if(C.t.includes(m.st))g+=4*C.w;const tp=L.top.indexOf(m.st);if(tp>=0)g+=4-tp;if(SONGS[s.song][2].includes(m.st))g+=3;if(m.k!=='per'&&(L.lastMv[s.c]||[]).includes(m.k)){g*=.62;s.rep=1}}
 s.hy=clamp(s.hy+g,0,100);const t=Math.round(g*C.tip*(.75+R01()*.5)*(perk('lipsync',5)?1.250:1));s.tips+=t;s.last=t;s.ok=ok;s.used.push(m.k);s.say=m.k==='per'?(ok?PS[L.per][4]:'Σχεδόν. Το κοινό το είδε αλλιώς, αλλά το χειροκρότησε.'):M[ok?5:6];if(SK[m.sk])addSk(m.sk,ok?4:3);addSt(m.st,ok?(m.v?2.600:1.800):1.400);s.st++;return ok};
const showEnd=s=>{const C=CL[s.c],h=s.hy,a0=lvOf();const res=L.resid[s.c]?1:0,PY=s.pay??C.pay;let nm=h*C.nm*(1+(HOL[L.w]?.25:0));const fans=Math.round(h*.45*(1+(a0-1)*.4)*(1+C.s/20));L.mon+=PY+s.tips;L.fans+=fans;L.shows++;L.best=Math.max(L.best,Math.round(h));L.lastMv[s.c]=s.used;L.f['played_'+s.c]=1;addNm(nm);addSt(NUMS[s.num][2],2);if(lookSt())addSt(lookSt(),1.400);if(L.per){addSt(PS[L.per][0],1);L.perX[L.per]=(L.perX[L.per]||0)+1}Object.values(L.on).forEach(id=>{const i=item(id);if(i)i.w=Math.max(5,i.w-ri(5,9))});L.mk+=2;addRel('pano',s.c==='ypogeio'?3:0);const r={h:Math.round(h),tips:s.tips,pay:PY,nm:Math.round(nm*10)/10,fans,res,fam:L.f.famshow,duet:L.f.duet};if(L.f.duet){addRel(L.f.duet,6)}delete L.f.duet;delete L.f.famshow;L.lsn=s.num;show3(s,r);after6(s,r);photo(C.n+(h>=80?', όρθιοι όλοι':h>=55?', καλή βραδιά':''));return r};
/* άλμπουμ: κρατάει μόνο τα στοιχεία του look */
const photo=(t,o={})=>{const s=queenS(L,o),b=bodyS(L),d={};for(const k in s)if(s[k]!==b[k])d[k]=s[k];L.album.push({y:L.y,w:L.w,t,d,f:o.keep||0});while(L.album.length>90){const i=L.album.findIndex(a=>!a.f);L.album.splice(i<0?0:i,1)}};
/* κόσμος γύρω σου */
const sceneInit=()=>{const r=seedR(L.seed),q=SIS.filter(s=>!s.real).map(s=>({id:s.id,n:s.n,st:s.st,p:Math.round(15+r()*r()*420),v:2+r()*5}));q.push({id:'vero',n:PP.vero.n,st:'fas',p:58,v:7.200},{id:'lola',n:PP.lola.n,st:'cam',p:9,v:4.200},{id:'didi',n:PP.didi.n,st:'clu',p:1,v:4.600},{id:'orion',n:PP.orion.n,st:'spo',p:30,v:4});L.scene=q;crowdUp(L)};
const rank=()=>L.scene.map(q=>({...q})).concat([{id:'me',n:L.dn||L.name,st:L.top[0]||'',p:L.nm}]).sort((a,b)=>b.p-a.p);
const queueStories=()=>{HS.forEach((h,i)=>{if(L.stories.includes(i)||hearts(h[0])<h[1])return;if(HS.some((g,j)=>j<i&&g[0]===h[0]&&g[1]<h[1]&&!L.stories.includes(j)))return;if(!L.msgs.some(m=>m.s===i))L.msgs.unshift({id:uid(),p:h[0],t:'Θέλω να σου πω κάτι. Έχεις λίγο;',s:i,n:1,a:abs()})})};
const evOk=(id,l=L)=>{const c=EV[id][3];if(c==='later')return false;if((l.cool[id]||-99)>abs()-34)return false;if(c==='any')return true;if(c==='sew')return l.items.some(i=>i.made);if(c==='show')return l.shows>=2&&l.lsw>=abs(l)-1;if(c==='fans')return l.fans>120;if(c==='job')return!!l.job;if(c==='love')return!!l.love;if(c==='single')return!l.love;if(c==='own')return!['kid','sofa'].includes(l.home);return!locked(c,l)};
const genOffers=()=>{const lv=lvOf(),t=L.top,n=lv>=3?4:3;let c=OF.map((o,i)=>({i,o})).filter(({o})=>lv>=o[5]&&(!o[4]||t.includes(o[4]))&&(o[8]!=='comedy4'||perk('comedy',4))&&lv<=o[5]+4);c=shuf(c).slice(0,n);L.offers=c.map(({i,o})=>({i,m:Math.round(o[1]*(1+(lv-o[5])*.12)*(.78+R01()*.14)/5)*5}));if(L.per&&lv>=2&&R01()<.5)L.offers.unshift({p:L.per,m:Math.round(PS[L.per][6]*(1+(lv-2)*.15)/5)*5});of3();vero4();ofb6()};
const offerO=o=>o.b?['Εμφάνιση: '+CL[o.b].n,o.m,0,'','',1,NUMS[o.num][0]+', την άλλη εβδομάδα. Σε ζήτησαν οι ίδιοι.','']:o.p?[PS[o.p][5],o.m,17,PS[o.p][0]+'+4 nm+6 fans+40','',2,'Σε θέλουν ως «'+PS[o.p][1]+'».','Ήσουν ακριβώς αυτό που ζήτησαν. Ζήτησαν και για του χρόνου.']:OF[o.i];
const offLock=o=>{const z=offerO(o)[8];return z==='van'?(L.car==='van'?'':'Θέλει βανάκι'):z==='car'?(['scoot','old','good','van','sport'].includes(L.car)?'':'Θέλει μεταφορικό'):''};
/* τέλος εβδομάδας */
const endWeek=()=>{const r={y:L.y,w:L.w,l:[],m0:L.mon,warn:[]},H=HOMES[L.home],C=CARS[L.car];const line=(t,v)=>{if(v){L.mon+=v;r.l.push([t,v])}};
 if(L.job&&!L.worked){L.miss++;if(L.miss>=2&&!perk('acting',6)){r.warn.push('Σε απέλυσαν από «'+JOBS[L.job][0]+'». Δύο εβδομάδες χωρίς να πατήσεις.');L.job='';L.jobLv=0;L.jobX=0;L.miss=0}else r.warn.push('Δεν πήγες στη δουλειά αυτή την εβδομάδα.')}
 for(const c in L.resid){if(L.f['played_'+c]){line('Μόνιμη βραδιά, '+CL[c].n,rsP(c));L.rmiss[c]=0}else{L.rmiss[c]=(L.rmiss[c]||0)+1;if(L.rmiss[c]>=3){delete L.resid[c];r.warn.push('Έχασες τη μόνιμη βραδιά στο '+CL[c].n+'.')}else r.warn.push('Δεν έπαιξες στη βραδιά σου στο '+CL[c].n+'.')}}
 const dm=[.7,1,1.3][(DB.set||{diff:1}).diff??1];line('Νοίκι',-Math.round(H[2]*dm));line(lvOf()>=5?'Φαγητό, ομάδα και έξοδα':'Φαγητό και έξοδα',-Math.round(dm*(FOOD+Math.round(Math.pow(lvOf()-1,2.100)*8)-(L.home==='kid'?25:0))));line(CARS[L.car][0],-C[2]);if(L.loan>0){const p=Math.min(60,L.loan);L.loan-=p;line('Δόση δανείου',-p)}
 wk3(line);wk4();if(L.wm!==undefined&&L.mon-L.wm>500)line('Εφορία',-Math.round((L.mon-L.wm-500)*.2));fx(H[9]);if(L.car==='bike')fx('dance+2');if(L.car==='sport')fx('fans+30');if(L.car==='old'&&R01()<.08){line('Το σαράβαλο χάλασε',-55)}
 for(const k in L.rel){L.seen[k]=(L.seen[k]||0)+1;if(L.seen[k]>5&&L.rel[k]>14)L.rel[k]=Math.max(14,L.rel[k]-3)}
 for(const k in L.st)L.st[k]*=.88;const nt=topNow();L.top=nt;if(nt.length&&nt[0]!==L.topW){if(L.topW)pop('top',{a:nt});L.topW=nt[0]}
 L.scene.forEach(q=>{q.p+=q.v*(.4+R01()*1.200)*(q.p>1500?.3:1)});
 r.en=L.en;r.m1=L.mon;r.did=L.did.slice();r.top=pct();r.rk=rank().findIndex(q=>q.id==='me')+1;if(L.shows===0||!L.f.photoW){}
 miss6(r);L.prev=L.did.filter(d=>d.rep);L.did=[];for(const k in L.f)if(k.startsWith('played_')||k==='lawyer')delete L.f[k];
 const tired=L.en<=0?15:0;L.wm=L.mon;L.used={};L.worked=0;L.w++;if(L.w>20){L.w=1;L.y++;r.year=1;yearTurn();year4()}
 L.en=H[3]+C[3]-tired+(L.love?6:0)+((DB.set||{}).diff===0?10:0);if(tired)r.warn.push('Μηδένισες την ενέργειά σου. Ξεκινάς πιο κουρασμένη.');
 /* τι έρχεται */
 L.ev=null;const due=L.later.findIndex(x=>x[1]<=abs());if(L.mon<0)L.ev='broke';else if(due>=0){L.ev=L.later[due][0];L.later.splice(due,1)}else if(L.race&&L.race.st==='prep'&&L.w>=11&&L.y>=L.race.y)L.ev='race';else if(HOL[L.w])L.ev='hol';else if(R01()<.62){const cc=(EVC[L.c]||[]).map((_,i)=>'cv'+i).filter(k=>(L.cool[k+L.c]||-99)<abs()-40);if(cc.length&&R01()<.5){L.ev=pick(cc);L.cool[L.ev+L.c]=abs()}else{const c=Object.keys(EV).filter(k=>evOk(k));if(c.length)L.ev=pick(c)}}
 if(L.ev&&EV[L.ev])L.cool[L.ev]=abs();
 TIPS.forEach((t,i)=>{if(!L.tipsDone.includes(i)&&t[1](L)&&L.msgs.filter(m=>m.a===abs()&&!m.s).length<2){L.tipsDone.push(i);L.msgs.unshift({id:uid(),p:t[0],t:t[2],n:1,a:abs()});if(!L.rel[t[0]])L.rel[t[0]]=8}});
 if(lvOf()>=1&&L.w%4===0)news();genOffers();queueStories();L.mq=[];L.ac7=0;delete L.e7;tvTick();queue7();L.msgs=L.msgs.slice(0,40);L.feed=L.feed.slice(0,14);save();return r};
const news=()=>{const q=pick(L.scene.filter(x=>x.id!=='lola'));L.news.unshift({a:abs(),t:pick(['Η #  γέμισε το Mantam δύο βράδια σερί.','Η # έκανε rebrand. Λένε ότι έκοψε τη φράντζα μόνη της.','Η # ψάχνει νέα ραπτομηχανή. Η παλιά «είδε πολλά».','Η # έπεσε στη σκηνή και σηκώθηκε με άλλο φόρεμα.','Όλοι μιλάνε για το νέο νούμερο της #.']).replace('#',q.n).replace('  ',' ')});L.news=L.news.slice(0,8)};
/* ο κόσμος προχωράει: κάθε χρόνο μία σεζόν Drag Race χωρίς εσένα */
const yearTurn=()=>{if(L.tvs)return;if(L.hist&&L.hist.some(h=>h.y===L.y-1))return;const c=shuf(L.scene.filter(q=>q.p>120)).slice(0,3);if(!c.length)return;const w=c[0];w.p+=260;w.tv=1;L.lastTv={y:L.y-1,w:w.n,o:c.slice(1).map(q=>q.n)};c.slice(1).forEach(q=>{q.p+=90;q.tv=1});L.news.unshift({a:abs(),t:'Τελείωσε το Drag Race της χρονιάς. Νικήτρια: '+w.n+'. '+(w.id==='vero'?'Ναι. ΕΚΕΙΝΗ.':'Η Αθήνα πανηγυρίζει.')})};
/* πόσο έτοιμη για οντισιόν: ίδιος τύπος με την πραγματική βαθμολογία, χωρίς την κλήση */
const ready=()=>{const d=L.items.filter(i=>i.slot==='dress').map(i=>i.q*(.45+.55*i.w/100)).sort((x,y)=>y-x).slice(0,3);const q=d.reduce((x,y)=>x+y,0)/3,b=Math.max(...Object.keys(SK).map(k=>slv(k)));const t=(q*8+mkSt()*3+8)*.25+(22+b*8)*.25+(20+Math.max(slv('comedy'),slv('acting'))*8)*.15+(L.told?70:55)*.2+Math.min(100,58+slv('charisma')*4)*.15+lvOf()*2.500;return clamp(Math.round(t),3,97)};
/* αρχή ζωής */
const applyStart=a=>{/* a: {exp,fam,live,why,soc,dream} δείκτες */for(const[k,,o]of Q0)fx(o[a[k]][2]);L.dream=a.dream;L.a0=a;const add=(slot,k,o)=>{const i=mkItem(slot,k,o);L.items.push(i);L.on[slot]=i.id;return i};L.top=[];
 if(a.exp===2){const w={0:'dan',1:'com',2:'sin',3:'fas',4:'pag',5:'spo'}[a.why],o=[w,{0:'the',1:'com',2:'cam',3:'clu'}[a.soc],'cam','sho','dan'].filter((x,i,q)=>q.indexOf(x)===i).slice(0,3);o.forEach((k,i)=>{L.so[k]=Math.max(OPEN,L.so[k]);L.st[k]=16-i*4});L.top=topNow();add('dress',pick(DST[w].split(' ')),{q:6,fab:'satin'});add('shoe','strap',{q:5})}
 if(a.exp<2){add('dress','slip',{q:2.500,c:'#6a35c9',w:70});add('shoe','stil',{q:2.500,c:'#1c1420',w:60})}
 L.pop=[];sceneInit()};
/* backup σε κείμενο: δουλεύει παντού, και μέσα σε εφαρμογές που δεν αφήνουν λήψεις */
const RKEYS=()=>DB.lives.filter(l=>l&&l.race&&l.race.st==='on').flatMap(l=>['dl-save-'+l.id,'dl-meta-'+l.id]).concat('dl-in');
const exportS=()=>{const x={};for(const k of RKEYS())try{const v=localStorage.getItem(k);if(v)x[k]=v}catch(e){}return'DRAGLIFE1.'+btoa(unescape(encodeURIComponent(JSON.stringify(DB.lives.some(l=>l.race&&l.race.st==='on')?{...DB,x}:DB))))},importS=t=>{const m=(t||'').trim().match(/^DRAGLIFE1\.([A-Za-z0-9+/=\s]+)$/);if(!m)return false;try{const d=JSON.parse(decodeURIComponent(escape(atob(m[1].replace(/\s/g,'')))));if(!d.lives)return false;for(const k in d.x||{})if(/^dl-/.test(k))localStorage.setItem(k,d.x[k]);delete d.x;DB=d;DB.lives.forEach(l=>{migrate(l);mig3(l);mig4(l);mig5(l);mig6(l);mig7(l)});L=DB.lives[DB.cur]||null;localStorage.setItem(KEY,JSON.stringify(DB));return true}catch(e){return false}};
