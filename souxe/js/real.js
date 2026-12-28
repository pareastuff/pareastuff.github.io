/* Το Σουξέ, δόση 25: πιο αληθινό. Πληρωμές με καθυστέρηση, φόρος, αρρώστιες, καιρός, βιντεάκια, όροι μετά την επιτυχία. Καμία εικόνα εδώ, οι οθόνες στο ui26.js.
   S.due[εβδομάδα]={str,rad,roy,gig} τι μπαίνει τότε. S.d26 από πότε ισχύει (−99 = από την αρχή). S.t26 ως ποια χρονιά δεν μετράει ο φόρος. S.tax={y,n,l μένουν,p[ [εβδ,ποσό] ]}, S.txl ζημιές που συμψηφίζονται.
   m.sk πότε αρρώστησε τελευταία, m.ngt πότε ζήτησε όρους, m.ngp κέρδος ως τότε. s.vd πότε το πήρε ένα βιντεάκι. Στη «Χαλαρή» δεν υπάρχουν καθυστέρηση και φόρος. */
'use strict';
Object.assign(LN,{tax:'Φόρος',fac:'Προεξόφληση'});
const rl26=()=>S.diff>0,D26={str:10,rad:8,roy:10,gig:2},TX26=.22,
/* σε παλιές καριέρες η καθυστέρηση μεγαλώνει λίγο λίγο, για να μη στεγνώσει το ταμείο απότομα */
dl26=k=>Math.max(0,Math.min(D26[k],Math.floor((S.t-(S.d26??-99))/3))),
du26=(a=1,z=60)=>Object.entries(S.due||{}).filter(([t])=>+t>=S.t+a&&+t<=S.t+z).reduce((s,[,x])=>s+Object.values(x).reduce((p,q)=>p+q,0),0),
/* φορολογητέο κέρδος ως τώρα: χωρίς δάνεια, επενδυτές και αγορές εταιρειών */
pf26=()=>Object.entries(S.led||{}).filter(([k])=>!['loan','inv','tax','tak'].includes(k)).reduce((a,[,v])=>a+v,0),
te26=()=>!rl26()||yr()<=(S.t26??0)?0:rn2(Math.max(0,pf26()-(S.txl||0))*TX26);
{const f=pay;pay=function(k,v,id){const n=S&&S.t>0&&rl26()&&D26[k]&&!(k==='roy'&&v>0)?dl26(k):0;if(!n)return f(k,v,id);const x=(S.due=S.due||{})[S.t+n]=S.due[S.t+n]||{};x[k]=Math.round((x[k]||0)+v);if(id&&S.M[id]){if(v>0)S.M[id].inc+=v;else S.M[id].cost-=v}}}
function dueWk(){const D=S.due;if(!D)return;for(const t in D)if(+t<=S.t){const x=D[t];delete D[t];for(const k in x)if(x[k])pay0_(k,x[k]);}
 const T=S.tax;if(T)for(const p of T.p)if(!p[2]&&p[0]<=S.t){p[2]=1;pay('tax',-p[1]);T.l-=p[1];line(0,`Φόρος για το ${T.y}: πληρώθηκαν ${eur(p[1])}${T.p.some(q=>!q[2])?', μένουν '+eur(Math.max(0,T.l)):'. Τελείωσε'}`,'ok','mon','')}}
/* κατευθείαν στο ταμείο, χωρίς δεύτερη αναμονή */
function pay0_(k,v){S.cash+=v;S.led[k]=(S.led[k]||0)+v;S.lm[k]=(S.lm[k]||0)+v}
/* όλα όσα χρωστάνε, τώρα, με 8% λιγότερα */
function fac26(){const D=S.due||{},n=du26(1);if(n<500)return 0;for(const t in D)if(+t>S.t){for(const k in D[t])pay0_(k,D[t][k]);delete D[t]}pay0_('fac',-n*.08);return n*.92}
{const f=yearEnd;yearEnd=function(){const y=yr()-1,p=pf26(),on=rl26()&&y>(S.t26??0);f();if(!on)return;if(p<=0){S.txl=(S.txl||0)-p;line(0,`Η χρονιά έκλεισε με ζημιά ${eur(-p)}. Θα αφαιρεθεί από τον επόμενο φόρο`,'ok','mon','');return}
 const c=Math.min(p,S.txl||0),n=rn2((p-c)*TX26);S.txl=(S.txl||0)-c;if(n<100)return;const q=Math.round(n/3);S.tax={y,n,l:n,p:[[S.t+9,q],[S.t+18,q],[S.t+27,n-2*q]]};line(0,`Φόρος για το ${y}: ${eur(n)}, σε τρεις δόσεις. Η πρώτη σε εννέα εβδομάδες`,'ok','mon','')}}
{const f=moneyWk;moneyWk=function(){dueWk();f()}}
{const f=remind;remind=function(){const L=f(),T=S.tax,p=T&&T.p.find(p=>!p[2]);if(p&&p[0]-S.t<=5)L.push([S.cash<p[1]?9.5:5,`Φόρος: ${eurS(p[1])} σε ${p[0]-S.t<=1?'μία εβδομάδα':p[0]-S.t+' εβδομάδες'}.${S.cash<p[1]?' Δεν φτάνουν ακόμα.':''}`,'mon','']);else if(mo()>8&&te26()>900)L.push([S.cash<te26()?5.5:1.5,`Κράτα στην άκρη ${eurS(te26())} για τον φόρο.`,'mon','']);return L.sort((a,b)=>b[0]-a[0]).slice(0,6)}}
/* ---------- αρρώστιες ---------- */
const SK26=[['Έκλεισε η φωνή','Ο γιατρός λέει σιωπή.',2],['Ίωση με πυρετό','Τριάντα εννιά από χθες.',1],['Πόνος στη μέση','Δεν στέκεται όρθιος κανείς έτσι για δύο ώρες.',1],['Κόμπος στις φωνητικές χορδές','Αν πιεστεί τώρα, μπορεί να χαθούν μήνες.',3]],
sh26=(id,w)=>{for(const T of S.tv||[])if(T.a===id&&T.st!=='done'&&T.st!=='draft')for(const s of T.sh)if(!doneT(s)&&s.t>=S.t)s.t+=w;for(const b of S.bk||[])if(b.a===id&&b.t<=S.t+w)b.t=S.t+w+1},
of26=(id,w)=>{const m=S.M[id];m.off=Math.max(m.off||-1,S.t+w);m.ofg=22;m.en=cl(m.en+10)},
hv26=(id,w)=>rzA(id).some(r=>r.t0<=S.t+w)||(S.bk||[]).some(b=>b.a===id&&b.t<=S.t+w)||(S.tv||[]).some(T=>T.a===id&&(T.st==='on'||T.st==='sale')&&T.sh.some(s=>!doneT(s)&&s.t<=S.t+w));
function sickWk(){if(!xt27(3))return;const nw=mo()>9||mo()<3;for(const id of mine()){const m=S.M[id];if(crOff(id)||S.t-(m.sk??m.s)<26)continue;const p=.0055*(m.en<30?4:m.en<45?2:1)*(nw?1.5:.8)*((m.nt||0)>3?1.6:1)*(S.diff?1:.5);if(!R.c(p))continue;m.sk=S.t;xg27();push('sick',{a:id,x:R.w([0,1,2,3],i=>[3,4,2,m.en<40?2:.5][i])})}}
/* καιρός: για ανοιχτούς χώρους μίας βραδιάς, μία εβδομάδα πριν. Για τις τουρ υπάρχει ήδη το rain στο tour.js */
function weaWk(){for(const b of S.bk||[])if(b.t===S.t+1&&/^(dim|pan|fes|kar|nye)$/.test(b.k)&&!b.wr&&S.M[b.a]&&R.c([.16,.16,.14,.1,.07,.04,.025,.03,.07,.12,.15,.17][mo()])){b.wr=1;push('wea',{a:b.a,x:b.id,n:b.n})}}
/* ένα παλιό τραγούδι παίρνει μπρος από ένα βιντεάκι */
function vidWk(){const L=S.my.filter(s=>s.s==='out'&&S.M[s.a]&&S.t-s.t0>26&&!s.vd&&(!s.vi||S.t-s.vi[0]>30));if(!L.length||S.t-(S.vdT??-99)<20||!xt27()||!R.c(Math.min(.02,.004+L.length*.0009)))return;const s=R.w(L,s=>1+Math.log10(1+(s.tG||0))*(s.fq/60)**3);s.vd=S.vdT=S.t;s.vi=[S.t,2+R.n()*1.8];xg27();push('vid',{a:s.a,x:s.id,y:R.i(0,VI26.length-1)});line(s.a,`«${s.t}»: παίζει ξαφνικά σε χιλιάδες βιντεάκια`,'win','song',s.id)}
const VI26=['Μια γιαγιά από την Κοζάνη το χόρεψε στην κουζίνα της.','Κάποιος το έβαλε πάνω σε έναν γάτο που πέφτει από ράφι.','Ένα ζευγάρι το διάλεξε για τον πρώτο του χορό, και στραβοπάτησαν.','Μαθητές λυκείου του έβγαλαν δική τους χορογραφία.','Ένας οδηγός λεωφορείου το τραγουδάει κάθε πρωί στους επιβάτες.'];
/* όροι μετά την επιτυχία: με βάση όσα έβγαλες από τον καλλιτέχνη */
function negWk(){for(const id of mine()){const m=S.M[id],d=S.A[id];if(m.f0==null)m.f0=d.fg;m.rs=1;const w=S.t-m.s,pf=m.inc-m.cost,nw=pf-(m.ngp||0),up=d.fg-m.f0>=14;if(w<30||S.t-(m.ngt??-99)<56||m.ct.e-S.t<24||m.ct.roy>=45)continue;const ht=S.my.some(s=>s.a===id&&s.s==='out'&&S.t-s.t0<40&&((s.pG||99)<=15||s.ce));if(!(nw>Math.max(12e3,ask(id).adv*.8)&&(ht||up)||up&&nw>0)||!R.c(.07)||!xt27(2))continue;xg27();m.ngt=S.t;m.f0=d.fg;push('nego',{a:id,x:rn2(Math.max(800,nw*.12)),y:nw>ask(id).adv*2.5?5:3,z:Math.round(nw)});m.ngp=pf}}
const o26=(w)=>w===1?'Μία εβδομάδα':w===2?'Δύο εβδομάδες':'Τρεις εβδομάδες',bk26=e=>(S.bk||[]).find(b=>b.id===e.x),vs26=e=>sgo(e.x),vc26=(e,k)=>rn2(pnU(e.a)*k);
Object.assign(EV,{
 sick:{r:'ca',w:0,big:1,ok:e=>!!S.M[e.a]&&!!SK26[e.x],t:e=>`${N_(e).n}: ${SK26[e.x][0].charAt(0).toLowerCase()+SK26[e.x][0].slice(1)}`,p:e=>`${SK26[e.x][1]} ${hv26(e.a,SK26[e.x][2])?'Υπάρχουν εμφανίσεις κλεισμένες αυτές τις μέρες.':'Ευτυχώς δεν υπάρχει κάτι κλεισμένο.'}`,o:e=>{const w=SK26[e.x][2],c=crP(e.a,1400);return[
  [`${o26(w)} σπίτι`,'Τα μαγαζιά μένουν χωρίς αμοιβή, οι συναυλίες πάνε πιο μετά',()=>{sh26(e.a,w);of26(e.a,w);rel(e.a,4);return say('Κλειστό τηλέφωνο και σούπα.')}],
  ...(w>1?[[`Ιδιωτικός γιατρός, ${eur(c)}`,`Γυρίζει σε ${o26(w-1).toLowerCase()}`,()=>{pay('oth',-c,e.a);sh26(e.a,w-1);of26(e.a,w-1);rel(e.a,2);return say('Θεραπεία από την πρώτη μέρα.')}]]:[]),
  ['Βγαίνει στη σκηνή έτσι','Μπορεί να αντέξει. Μπορεί και να χαθούν εβδομάδες',()=>{const m=S.M[e.a];m.en=cl(m.en-16);rel(e.a,-6);if(R.c(m.en<35?.62:.42)){sh26(e.a,w+3);of26(e.a,w+3);return say(`Σταμάτησε στο τρίτο τραγούδι. Τώρα χρειάζεται ${w+3} εβδομάδες.`)}return say('Βγήκε, και κανείς δεν κατάλαβε τίποτα.')}]]},b:0,d:0},
 wea:{r:'li',w:0,big:1,ok:e=>!!bk26(e)&&!!S.M[e.a],t:e=>`${e.n}: έρχεται καταιγίδα`,p:e=>`Ανοιχτός χώρος, την επόμενη εβδομάδα. Η αμοιβή είναι ${eur(bk26(e).f)}.`,o:e=>{const b=bk26(e),c=rn2(Math.max(200,b.f*.18));return[
  ['Πάμε δύο εβδομάδες μετά','Ίδια αμοιβή, άλλη μέρα',()=>{b.t+=2;return say('Βρέθηκε νέα ημερομηνία.')}],
  [`Κλειστός χώρος, ${eur(c)}`,'Χωράει λιγότερους, η αμοιβή πέφτει 30%',()=>{pay('oth',-c,e.a);b.f=rn2(b.f*.7);return say('Το γυμναστήριο του δήμου έσωσε τη βραδιά.')}],
  ['Το ρισκάρουμε','Αν βρέξει, δεν πληρώνεται κανείς',()=>{if(R.c(.5)){const m=S.M[e.a];m.hp=cl(m.hp+6);b.f=rn2(b.f*1.1);return say('Τα σύννεφα έφυγαν μισή ώρα πριν.')}S.bk=S.bk.filter(x=>x!==b);rel(e.a,-3);return say('Έριξε καρεκλοπόδαρα. Ακυρώθηκε.')}]]},b:0,d:0},
 vid:{r:'di',w:2,big:1,ok:e=>!!vs26(e)&&!!S.M[e.a],t:e=>`«${vs26(e).t}» παίρνει φωτιά από ένα βιντεάκι`,p:e=>`${VI26[e.y]||VI26[0]} Είναι ${S.t-vs26(e).t0>104?'παλιό':'περσινό'} τραγούδι και το ψάχνουν όλοι. Σε λίγες εβδομάδες θα έχει περάσει.`,o:e=>{const s=vs26(e),A=vc26(e,.22),bx=(p,h)=>(s.bx=s.bx||[]).push([S.t,p,h,'su']),B=350;return[
  [`Φτιάξτε κι εσείς βίντεο, ${eur(A)}`,'Κρατάει το κύμα περισσότερες εβδομάδες',()=>{pay('pro',-A,s.a);bx(.42,7);s.vi=[S.t,s.vi[1]+.3];return say('Το δικό σας βίντεο πέρασε το πρώτο.')}],
  [`Γρήγορη εκδοχή, ${eur(B)}`,'Μεγάλη έκρηξη, αλλά οι παλιοί φαν θα γκρινιάξουν',()=>{pay('rec',-B,s.a);s.vi=[S.t,s.vi[1]+1.1];const m=S.M[s.a];m.core=cl(m.core-2);return say('Βγήκε σε δύο μέρες, πιο γρήγορο και πιο ψηλό.')}],
  ['Βγείτε να το πείτε παντού','Τηλεόραση και ραδιόφωνα. Κουράζει',()=>{const m=S.M[s.a],d=S.A[s.a];m.en=cl(m.en-9);bx(.25,9);d.fg=cl(d.fg+1.2*room(AR[s.a],d.fg));return say('Τρεις εκπομπές σε μία εβδομάδα.')}],
  ['Αφήστε το να κυλήσει','',()=>say('Το αφήσατε μόνο του.')]]},b:0,d:-1},
 nego:{r:'le',w:4,big:1,ok:e=>!!S.M[e.a],t:e=>`${Oi(N_(e))} ${N_(e).n} ${vb(N_(e),'ζητάει','ζητάνε')} καλύτερους όρους`,p:e=>{const m=S.M[e.a];return`«Από εμένα η εταιρεία κέρδισε ${eur(e.z)}.» Σήμερα ${vb(N_(e),'παίρνει','παίρνουν')} ${m.ct.roy}% από τα τραγούδια, και το συμβόλαιο κρατάει ακόμα ${wks(Math.max(1,m.ct.e-S.t))}.`.replace('Από εμένα',PL(N_(e))?'Από εμάς':'Από εμένα')},o:e=>{const m=S.M[e.a];return[
  [`Από ${m.ct.roy}% σε ${m.ct.roy+e.y}%`,'Λιγότερα για σένα από εδώ και πέρα',()=>{m.ct.roy+=e.y;rel(e.a,12);return say('Το νέο ποσοστό ισχύει από σήμερα.')}],
  [`Μπόνους ${eur(e.x)}, μία φορά`,'Το ποσοστό μένει ίδιο',()=>{pay('adv',-e.x,e.a);m.wal+=e.x;rel(e.a,6);return say('Η επιταγή έφυγε το ίδιο απόγευμα.')}],
  ['Λίγο παραπάνω, και έναν χρόνο ακόμα',`${m.ct.roy+Math.ceil(e.y/2)}%, και το συμβόλαιο μεγαλώνει`,()=>{if(R.c(cl(.35+(m.rel-45)*.012,.1,.92))){m.ct.roy+=Math.ceil(e.y/2);m.ct.e+=52;S.A[e.a].e=m.ct.e;rel(e.a,5);return say('Υπέγραψαν και οι δύο πλευρές.')}rel(e.a,-3);return say('Δεν θέλει να δεσμευτεί άλλο. Έμεινε όπως ήταν.')}],
  ['Ισχύει ό,τι υπογράψαμε','Θα το θυμάται στην ανανέωση',()=>{rel(e.a,-13);m.hp=cl(m.hp-4);return say('Το συμβόλαιο ισχύει. Η διάθεση χάλασε.')}]]},b:1,d:3}});
function realWk(){negWk();sickWk();weaWk();vidWk()}
function realIni(){if(S.d26==null){S.d26=S.t<=0?-99:S.t;S.t26=S.t<=0?yr()-1:yr()}S.due=S.due||{}}
{const f=soulIni;soulIni=function(){f();realIni()}}
{const f=liveWk;liveWk=function(){realWk();f()}}
