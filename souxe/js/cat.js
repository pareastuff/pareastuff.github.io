/* Πλατίνα, δόση 17: ο κατάλογος, το «όλα επηρεάζουν όλα», ο ήχος της εταιρείας.
   s.i1 = τι άφησε ένα τραγούδι αυτή την εβδομάδα, s.sl = πουλήθηκε. S.ctm = πακέτα στην αγορά, S.ctb = πακέτα που αγόρασες.
   S.hal = {καλλιτέχνης: πόσο τραβάνε τα καινούρια τα παλιά}, S.ch8 = [τι έφερε τι, αυτή την εβδομάδα], S.fi = ιστορικό κέρδους, S.snd = {g είδος, p μερίδιο}. */
'use strict';
Object.assign(LN,{cat:'Κατάλογος',ctb:'Αγορά καταλόγων',cts:'Πώληση καταλόγων'});
WY.hl='Τα καινούρια του καλλιτέχνη';WYW.hl=['Τα καινούρια φέρνουν κόσμο και στα παλιά','Πέρασε η φόρα από τα καινούρια'];WYK[WY.hl]='hl';
/* ---------- δικαιώματα και αξία ---------- */
const CTO=78,ctS=a=>S.my.filter(s=>s.s==='out'&&!s.sl&&S.t-s.t0>=CTO&&(a==null||s.a===a)),
ctPot=s=>{const a=S.A[s.a],k=S.kw[s.a];return(((s.G||0)*.003+(s.W||0)*.0032)*DIF[S.diff].m+(s.ra||0)*(a?a.fg:20)*.035*(s.sg?1:.1))*.85*(1-((k&&k.roy)||22)/100)},
/* 0 για πάντα, 1 για δέκα χρόνια, 2 του καλλιτέχνη */
ctR=a=>S.M[a]?S.M[a].ct.mas:S.kw[a]&&S.kw[a].mas!=null?S.kw[a].mas:0,ctW=L=>L.reduce((x,s)=>x+(s.i1||0),0),
ctX=s=>s.t0+520-S.t,ctBy=()=>{const M={};for(const s of ctS())(M[s.a]=M[s.a]||[]).push(s);return Object.entries(M).filter(x=>AR[x[0]]).sort((a,b)=>ctW(b[1])-ctW(a[1]))},
ctAll=()=>ctW(ctS())+(S.ctb||[]).reduce((x,p)=>x+(p.w1||0),0),ctPr=(w,m=7.5)=>rn2(Math.max(200,w*52*m)),ctV=()=>(S.ctb||[]).reduce((x,p)=>x+p.w*52*7,0);
/* ---------- πακέτα: όνομα|είδος|χρόνια|τι είναι ---------- */
const CTP=`Τα λαϊκά της Πατησίων|laiko|1968-1979|Ηχογραφήσεις ενός μικρού στούντιο που έκλεισε. Παίζονται ακόμα σε κάθε γλέντι.
Δίσκοι Φάρος|entechno|1974-1988|Τραγούδια που διδάχτηκαν σε ωδεία και σχολικές γιορτές.
Ντίσκο Παραλιακής|disco|1978-1986|Χορευτικά που γύρισαν ξανά στη μόδα χωρίς να τα σπρώξει κανείς.
Κασέτες Μοναστηράκι|rebetiko|1950-1964|Παλιές εκτελέσεις, με όλα τα χαρτιά στη θέση τους.
Ροκ της Ροτόντας|rock|1985-1997|Συγκροτήματα της Θεσσαλονίκης, δύο από αυτά μαζεύουν ακόμα κόσμο.
Αρχείο Βραδινές Μπαλάντες|ballad|1988-2001|Ό,τι έπαιζε το ραδιόφωνο μετά τα μεσάνυχτα.
Νησιώτικα του Θείου Μανώλη|nisiotiko|1961-1990|Γάμοι, βαφτίσια, πανηγύρια. Κάθε καλοκαίρι ξυπνάνε.
Συλλογή Άλφα Ποπ|pop|1996-2008|Οι επιτυχίες μιας εταιρείας που αγοράστηκε δύο φορές.
Μπιτ Αθήνα|rap|1994-2006|Οι πρώτοι δίσκοι της σκηνής. Οι νεότεροι τους ανακαλύπτουν τώρα.
Υπόγεια Ηλεκτρικά|electronic|1991-2004|Λίγα τραγούδια, πιστό κοινό έξω από την Ελλάδα.
Λαϊκοπόπ της Συγγρού|laikopop|1999-2010|Μεγάλες βραδιές, μεγάλα ρεφρέν. Παίζονται ακόμα στα μαγαζιά.
Παραδοσιακά του Αίμου|folk|1955-1985|Αρχείο με χορευτικά όλης της Βαλκανικής.
Κινηματογράφος Ρεξ|chanson|1960-1975|Τραγούδια από ταινίες που δείχνει κάθε γιορτή η τηλεόραση.
Αφοί Κοντού, Χορευτικά|dance|2001-2012|Τα τραγούδια κάθε beach bar για δέκα χρόνια.
Τζαζ στο Υπόγειο|jazz|1979-1995|Μικρός κατάλογος, τον αγαπούν οι σκηνοθέτες.
Βαλκάνιος Αέρας|balkan|1990-2005|Χάλκινα και φωνές. Τον ζητάνε διαφημίσεις.
Σόουλ Κυψέλης|soul|1983-1998|Σπάνιες εκτελέσεις με φανατικούς συλλέκτες.
Εναλλακτική Δεκαετία|alternative|2002-2013|Συγκροτήματα που διαλύθηκαν νωρίς και έλειψαν σε όλους.`.split('\n').map((l,i)=>{const[n,g,y,p]=l.split('|');return{i,n,g,y,p}});
function ctMk(){const u=new Set([...S.ctm.map(p=>p.i),...S.ctb.map(p=>p.i),...(S.ctg||[]).slice(-6)]),P=CTP.filter(p=>!u.has(p.i));if(!P.length)return;const p=R.p(P),big=R.n(),w=Math.round(30*10**(big*(1+S.rep/140))),ml=Math.round((6.4+R.n()*6.2)*10)/10;S.ctm.push({id:S.tn++,i:p.i,g:p.g,n:Math.round(14+R.n()*46+w/40),w,ml,p:rn2(w*52*ml),x:S.t+R.i(12,24),tl:[mkT(p.g,1),mkT(p.g,1)]})}
const ctN=p=>CTP[p.i].n;
function ctBuy(id){const p=S.ctm.find(x=>x.id===+id);if(!p||S.cash<p.p)return 0;pay('ctb',-p.p);S.ctm=S.ctm.filter(x=>x!==p);S.ctb.push({...p,t:S.t,inc:0,w0:p.w,w1:p.w,rm:0,cv:[],bs:null});return 1}
const rmC=p=>rn2(Math.max(800,p.w*9)),ckP=p=>rn2(p.w*52*(8.2+(p.rm?.5:0)));
function ctRm(p){if(p.rm||S.cash<rmC(p))return 0;pay('rec',-rmC(p));p.rm=S.t;p.w=Math.round(p.w*1.15);return 1}
function ctSl(p){pay('cts',ckP(p));S.ctg=[...(S.ctg||[]),p.i];S.ctb=S.ctb.filter(x=>x!==p)}
/* ποιος δικός μου μπορεί να πει ένα παλιό τραγούδι */
const cvW=p=>mine().map(i=>[i,AR[i].g[0]===p.g?3:AR[i].g.includes(p.g)?2:/laik|rebet|folk|nisiot|entechno|balkan/.test(p.g)&&AR[i].g.some(g=>/laik|rebet|folk|nisiot|entechno|balkan|ethno/.test(g))?1:0]).filter(x=>x[1]).sort((a,b)=>b[1]-a[1]||S.A[b[0]].fg-S.A[a[0]].fg).map(x=>x[0]),
cvC=p=>rn2(Math.max(600,p.w*3));
function ctCv(p,k,a){if(p.cv.includes(k)||S.cash<cvC(p)||!S.M[a])return null;pay('dem',-cvC(p),a);const C=CREAT.filter(c=>!c.w&&c.ge.includes(p.g)),c=(C.length?R.p(C):R.p(CREAT.filter(c=>!c.w))).id,s=demo({c,l:c,p:c,g:p.g,a});if(s.w)delete S.us[s.w];s.w=0;s.t=p.tl[k];s.cvr=p.id;s.fr=a;for(const z of['h','m','l'])s.q[z]=Math.round(cl(Math.max(s.q[z],70+R.n()*13),18,96));s.q.o=Math.round(s.q.o*.62);p.cv.push(k);return s}
/* πώληση παλιών τραγουδιών ενός καλλιτέχνη */
const slA=a=>{const L=ctS(a).filter(()=>ctR(a)!==2);return{L,p:ctPr(ctW(L),7.6)}};
function ctSa(a){const{L,p}=slA(a);if(!L.length)return 0;pay('cts',p);L.forEach(s=>{s.sl=S.t;s.i1=0});if(S.M[a]){rel(a,-9);note(a,'Πούλησες τα παλιά τραγούδια')}return p}
/* αγορά δικαιωμάτων από όποιον έφυγε */
const rtP=a=>{const L=S.my.filter(s=>s.a===a&&s.s==='out'&&!s.sl);return ctPr(L.reduce((x,s)=>x+(ctR(a)===2?ctPot(s):s.i1||ctPot(s)),0),ctR(a)===2?9:4.5)};
function ctRt(a){const p=rtP(a);if(!S.kw[a]||S.cash<p)return 0;pay('ctb',-p);S.kw[a].mas=0;return 1}
EV.cto={r:'le',w:3,big:1,ok:e=>ctW(ctS().filter(s=>S.t-s.t0>130&&ctR(s.a)!==2))>0,t:e=>'Θέλουν να αγοράσουν τον κατάλογό σου',p:e=>`Ένα ταμείο από το ${['Λονδίνο','Άμστερνταμ','Παρίσι'][e.y||0]} δίνει ${eur(e.x)} για όλα τα τραγούδια που είναι έξω πάνω από δυόμισι χρόνια. Σήμερα σου αφήνουν γύρω στα ${eurS(e.n)} τον χρόνο. Είναι ${String(e.v).replace('.',',')} χρόνια εισόδημα, μαζεμένα.`,o:e=>[['Πούλησε',`${eurS(e.x)} τώρα, και δεν ξαναφέρνουν τίποτα`,()=>{let n=0;for(const s of ctS())if(S.t-s.t0>130&&ctR(s.a)!==2){s.sl=S.t;s.i1=0;n++}pay('cts',e.x);for(const i of mine())if(S.my.some(s=>s.a===i&&s.sl===S.t))rel(i,-7);return say(`${n} τραγούδια άλλαξαν χέρια.`)}],['Όχι, μένουν δικά μας','Συνεχίζουν να φέρνουν λίγο κάθε μήνα',()=>say('Ο κατάλογος μένει στο σπίτι.')]],b:1,d:1};
/* ---------- όλα επηρεάζουν όλα ---------- */
const psB=id=>{let b=0;S.ch.g.forEach((r,i)=>{if(!b&&r[0][0]==='m'){const s=sgo(+r[0].slice(1));if(s&&s.a===id)b=i+1}});return b},psS=id=>{const p=psB(id);return p?sgo(+S.ch.g[p-1][0].slice(1)):null},
/* ένα τραγούδι ψηλά ανεβάζει τις αμοιβές */
hotF=id=>{const p=psB(id);return p&&p<=10?1+.06+.018*(11-p):p&&p<=25?1.04:1},
FXT={pr:'Η προώθηση',pl:'Playlist στο Ondio',ra:'Τα ραδιόφωνα',cl:'Το βιντεοκλίπ',rv:'Οι κριτικές',gi:'Τα live',vr:'Η δεύτερη εκδοχή',aw:'Το βραβείο',su:'Η σπρωξιά και τα νέα',sy:'Η σειρά ή η διαφήμιση',eu:'Η Eurovision',hl:'Τα καινούρια του καλλιτέχνη',se:'Η εποχή',tr:'Η μόδα του είδους',vi:'Έγινε viral'},
fxP=(s,k)=>{const f=(s.f||{})[k]||1;return/^(se|tr|vi)$/.test(k)?f-1:f**.62-1},fxE=(s,k)=>{const p=fxP(s,k);return p>0?s.G*(1-1/(1+p)):0},
fxL=s=>Object.keys(FXT).map(k=>[k,Math.round(fxP(s,k)*100)]).filter(x=>Math.abs(x[1])>0).sort((a,b)=>b[1]-a[1]),
/* ο κύκλος ενός καλλιτέχνη: τραγούδια, κόσμος, live, λεφτά, από 0 ως 100 */
lpO=id=>{const m=S.M[id],d=S.A[id],out=S.my.filter(s=>s.a===id&&s.s==='out'),st=out.reduce((x,s)=>x+(s.G||0),0),p=psB(id),s=p?psS(id):out.sort((x,y)=>(y.G||0)-(x.G||0))[0],rz=S.rz.filter(r=>r.a===id&&!r.x&&r.t0<=S.t&&r.t1>=S.t),tv=S.tv.find(t=>t.a===id&&t.st==='on'),n=nights(id,S.t+1),h=(S.fi||{})[id]||[],mn=h.length>3?(h[h.length-1]-h[0])/(h.length-1)*4.33:0,pot=60*10**(d.fg/33),
 so=Math.round(cl(52+(tgG(st)-d.fg)*1.7)),co=Math.round(cl(m.core*.55+m.br*.45)),lv=Math.round(cl((tv?80:0)+n*24+m.gig*17+(rz.length?14:0))),mo_=Math.round(cl(50+mn/pot*38)),L=[['so',so],['co',co],['lv',d.fg<9?Math.max(lv,35):lv],['mo',mo_]].sort((a,b)=>a[1]-b[1]);
 return{so,co,lv,mo:mo_,st,s,p,n,tv,rz,mn,gi:s?fxP(s,'gi'):0,w:h.length<5&&S.t-m.s<6?'':L[0][1]<46?L[0][0]:''}};
/* τι έφερε τι: οι αλυσίδες της εβδομάδας, με τα πραγματικά νούμερα */
function chnWk(){const C=[],ad=(v,k,c,e,go,a)=>C.push([v,{k,c,e,go,a:a||0}]);const own=S.my.filter(s=>s.s==='out'&&s.f&&S.M[s.a]&&!s.sl);
 for(const id of mine()){const a=AR[id],L=own.filter(s=>s.a===id).sort((x,y)=>y.G-x.G),T=L[0];if(!T)continue;const g=fxE(T,'gi');if(g>300)ad(g,'gi',`Τα live ${tuP(a)}`,`+${num(g)} ακροάσεις στο «${T.t}»`,`go|song|${T.id}`,id);const o=L.filter(s=>S.t-s.t0>26),h=o.reduce((x,s)=>x+fxE(s,'hl'),0),N=psS(id);if(h>300&&N)ad(h,'hl',`Το «${N.t}» πάει καλά`,`+${num(h)} ακροάσεις στα παλιά ${tuP(a)}`,`go|art|${id}`,id);
  const c=L.reduce((b,s)=>fxE(s,'cl')>(b?fxE(b,'cl'):0)?s:b,null);if(c&&fxE(c,'cl')>600)ad(fxE(c,'cl')*.8,'cl',`Το κλιπ του «${c.t}»`,`+${num(fxE(c,'cl'))} ακροάσεις στο Ondio`,`go|song|${c.id}`,id);const y=L.find(s=>fxP(s,'sy')>.03);if(y)ad(fxE(y,'sy')*1.5,'sy',`Το «${y.t}» παίζει σε σειρά ή διαφήμιση`,`+${num(fxE(y,'sy'))} ακροάσεις`,`go|song|${y.id}`,id);const w=L.find(s=>fxP(s,'aw')>.03);if(w)ad(fxE(w,'aw')*1.5,'aw','Η νίκη στα βραβεία',`+${num(fxE(w,'aw'))} ακροάσεις στο «${w.t}»`,`go|song|${w.id}`,id);
  const f=S.fh&&S.fh[id],df=f&&f.length>4?S.A[id].fg-f[f.length-5]:0;if(df>1&&N)ad(df*4e3,'fa',`Το «${N.t}» ανέβασε τη φήμη ${tuP(a)} κατά ${df.toFixed(1).replace('.',',')} σε έναν μήνα`,`η βραδιά από ${eurS(gigP(id)/10**(df/44))} σε ${eurS(gigP(id))}`,`go|art|${id}`,id)}
 for(const o of S.go)if(o.ho&&o.n0===S.t&&AR[o.a])ad(9e3*o.ho,'ho',`${Oi(AR[o.a])} ${AR[o.a].n} ${vb(AR[o.a],'έχει','έχουν')} τραγούδι στα δέκα`.trim(),`πρόταση για live ${Math.round(o.ho*100)}% πάνω, ${eurS(o.f)}`,'tab|lv',o.a);
 C.sort((a,b)=>b[0]-a[0]);const n={},L=[];for(const[,x]of C){if((n[x.k]||0)>=1&&L.length>1||(n[x.k]||0)>1)continue;n[x.k]=(n[x.k]||0)+1;L.push(x);if(L.length===5)break}S.ch8=L}
/* ---------- ο ήχος της εταιρείας ---------- */
const SNN={pop:'της ποπ',laikopop:'της λαϊκοπόπ',laiko:'του λαϊκού',trap:'της τραπ',rap:'του ραπ',rock:'του ροκ',entechno:'του έντεχνου',ballad:'της μπαλάντας',dance:'του χορού',electronic:'του ηλεκτρονικού ήχου',rnb:'του r&b',alternative:'της εναλλακτικής σκηνής',ethno:'του έθνικ',folk:'της παράδοσης',rebetiko:'του ρεμπέτικου',metal:'του μέταλ',latin:'του λάτιν',jazz:'της τζαζ',hyperpop:'του hyperpop'},snT=g=>`Το σπίτι ${SNN[g]||'για '+(GEN[g]||'').toLowerCase()}`;
function sndWk(){if(S.t%4&&S.snd!==undefined)return;const W={};let n=0,T=0;for(const s of S.my)if(s.s==='out'&&s.sg&&S.t-s.t0<208){const w=(s.pG&&s.pG<=10?2.2:s.pG&&s.pG<=40?1.5:1);W[s.g]=(W[s.g]||0)+w;T+=w;n++}const g=Object.keys(W).sort((a,b)=>W[b]-W[a])[0],p=g?W[g]/T:0,o=S.snd;if(n>=5&&(p>=.42||o&&o.g===g&&p>=.34)){S.snd={g,p:r2(p)};if(!o||o.g!==g)line(0,`Αρχίζουν να λένε την εταιρεία «${snT(g).charAt(0).toLowerCase()+snT(g).slice(1)}»`,'up','tab','co')}else S.snd=null}
const sndB=a=>S.snd&&!S.M[a.id]?a.g[0]===S.snd.g?Math.round(3+S.snd.p*5):a.g.includes(S.snd.g)?2:0:0;
/* ---------- κάθε εβδομάδα ---------- */
function catIni(){if(!S.ctm)S.ctm=[];if(!S.ctb)S.ctb=[];if(!S.hal)S.hal={};if(!S.fi)S.fi={};if(!S.ch8)S.ch8=[]}
function catWk(){catIni();for(const p of S.ctb){const t=trd(p.g)/(TR0[p.g]||trd(p.g)||1),b=p.bs&&S.t-p.bs[0]<p.bs[1]?p.bs[2]:1;p.w1=Math.round(p.w*seas(p.g,S.t)*cl(t,.7,1.5)*b*10)/10;pay('cat',p.w1);p.inc+=p.w1;p.w*=.9995;if(R.c(.0045)){p.bs=[S.t,R.i(5,10),r2(1.8+R.n()*2)];line(0,`Κατάλογος «${ctN(p)}»: ${R.p(['μια σειρά έβαλε','μια διαφήμιση ζήτησε','ένα βίντεο έκανε viral'])} το «${R.p(p.tl)}»`,'up','ctp',p.id)}}
 /* η διασκευή ξαναζωντανεύει το πακέτο */
 for(const s of S.my)if(s.cvr&&s.s==='out'&&!s.cvd&&S.t-s.t0>3){s.cvd=1;const p=S.ctb.find(x=>x.id===s.cvr);if(p&&s.pG&&s.pG<=40){const k=s.pG<=10?1.14:1.07;p.w=Math.round(p.w*k);line(s.a,`Η διασκευή «${s.t}» ξαναζωντάνεψε τον κατάλογο «${ctN(p)}», ${Math.round((k-1)*100)}% πάνω`,'up','ctp',p.id)}}
 S.ctm=S.ctm.filter(p=>p.x>S.t);if(S.ctm.length<2&&R.c(.16)||S.ctm.length<4&&R.c(.045))ctMk();
 S.hal={};for(const id of mine()){const p=psB(id),s=p&&p<=10?psS(id):0,v=(s&&S.t-s.t0<26?.05+.02*(11-p):0)+(S.tv.some(t=>t.a===id&&t.st==='on')?.1:0);if(v)S.hal[id]=r2(v);const m=S.M[id],h=S.fi[id]=S.fi[id]||[];h.push(Math.round(m.inc-m.cost));if(h.length>13)h.shift()}for(const i in S.fi)if(!S.M[i])delete S.fi[i];
 if(S.t-(S.ctT??-60)>74&&R.c(.05)){const L=ctS().filter(s=>S.t-s.t0>130&&ctR(s.a)!==2),y=ctW(L)*52;if(y>2500){const v=Math.round((8.2+R.n()*3.8)*10)/10;S.ctT=S.t;push('cto',{x:rn2(y*v),n:rn2(y),v,y:R.i(0,2)})}}
 for(const i in S.kw){const L=S.kw[i]&&S.kw[i].mas===1&&AR[i]&&!S.M[i]?S.my.filter(s=>s.a===i&&s.s==='out'&&!s.sl):[];if(L.some(s=>ctX(s)===26)&&ctW(L)>5)line(0,`Σε έξι μήνες λήγουν δικαιώματα σε τραγούδια: ${AR[i].n}`,'ok','cta',i)}
 sndWk();chnWk()}
/* η σύσκεψη μιλάει και για καταλόγους */
ADV.catb={r:'le',ok:o=>S.ctm.some(p=>p.id===o.i),t:o=>`Αγόρασε τον κατάλογο «${ctN(S.ctm.find(p=>p.id===o.i))}»`,y:o=>{const p=S.ctm.find(p=>p.id===o.i);return`Αφήνει γύρω στα ${eurS(p.w*52)} τον χρόνο και ζητάνε ${eurS(p.p)}. Είναι ${String(p.ml).replace('.',',')} χρόνια για να γυρίσουν τα λεφτά, ενώ συνήθως ζητάνε εννιά με δέκα.`},z:o=>'Τα παλιά τραγούδια δεν κουράζονται και δεν ζητάνε προώθηση. Με καθαρισμένο ήχο φέρνουν και κάτι παραπάνω.',a:o=>['Δες τον κατάλογο',`go|ctp|${o.i}`],v:0};
