/* Πλατίνα: το γράψιμο θέλει χρόνο. Θέματα και συνδυασμοί, παραγγελίες, εβδομάδες γραψίματος, ολόκληροι δίσκοι.
   S.wj δουλειές σε εξέλιξη: {id,k:'com'|'wrt'|'alb',a,t0,w εβδομάδες συνολικά,d πόσες έγιναν,g είδη,th θέματα,c,l,p δημιουργοί,ids όσα βγήκαν,sp ρυθμός 0-2,ru 1 αν τους τρέχεις}
   Για δίσκο: n πόσα τραγούδια, r το προσχέδιο στο S.rl, cr συνθέτες, st στούντιο, ds ep ή album. */
'use strict';
/* θέμα: βασικό θέμα (αυτό βλέπουν οι ζητήσεις και η Eurovision), ομάδα, όνομα, λέξεις που το δείχνουν μέσα στις ιστορίες, τίτλοι */
const THX={},THB={},THL=`first|love|l|πρώτη αγάπη|πρωτη αγαπη,πρωτο φιλι,πρωτος ερωτας,ντροπαλ|Θρανίο με καρδιά;Πρώτη φορά;Δεκαεφτά;Χέρια που τρέμουν;Πριν μάθω
secret|love|l|μυστικός έρωτας|κρυφ,μυστικ,απαγορευμεν|Κλείσε την πόρτα;Κανείς δεν ξέρει;Στη σκάλα;Το μυστικό μας;Σβηστά φώτα
far|love|s|αγάπη από μακριά|μακρια,αποσταση,βιντεοκληση,αεροδρομι|Δύο ώρες διαφορά;Κάρτα επιβίβασης;Από μακριά;Τρίτη με Παρασκευή;Κακό σήμα
jeal|heart|d|ζήλια|ζηλι,ζηλευ,ζηλεψ|Ποια είναι αυτή;Δεν ζηλεύω;Διπλή ματιά;Της μοιάζει;Σε είδαν
venge|power|d|εκδίκηση|εκδικ,μετανιω,το πληρων|Τώρα τηλεφωνείς;Λογαριασμός;Η σειρά μου;Κοίτα με τώρα;Ευχαριστώ που έφυγες
lie|heart|d|ψέματα|ψεμα,ψεμμ,ψευτ,απατ,προδο|Ωραία τα λες;Άλλη ιστορία;Διπλή ζωή;Σε πίστεψα;Μισή αλήθεια
sorry|heart|s|συγγνώμη|συγγνωμ,συγχωρ|Άργησα να το πω;Συγγνώμη ξανά;Αν γύριζε ο χρόνος;Εγώ έφταιγα;Μια κουβέντα
alone|dark|s|μοναξιά|μοναξ,μονος του,μονη της,μοναχ|Τραπέζι για έναν;Κυριακή απόγευμα;Άδειο σπίτι;Κανείς στην άλλη γραμμή;Ησυχία
rain|dark|s|χειμώνας|βροχ,βρεχει,χειμων,χιον|Μέσα βρέχει;Φλεβάρης;Παλτό στον ώμο;Θολά τζάμια;Ο πιο μακρύς χειμώνας
memo|roots|s|νοσταλγία|θυμαται,θυμουνται,νοσταλγ,παλια φωτογραφ,αναμνησ|Παλιό νούμερο;Κασέτα;Η αυλή;Όπως τότε;Κουτί με φωτογραφίες
kid|roots|p|παιδικά χρόνια|παιδι ,παιδικ,σχολει,μεγαλωσε|Γόνατα γδαρμένα;Πριν σκοτεινιάσει;Κρυφτό;Το ποδήλατο;Καλοκαίρια στο χωριό
fam|roots|p|οικογένεια|οικογεν,πατερα,πατερας,αδερφ,γιαγια,παππου|Κυριακάτικο τραπέζι;Το επώνυμο;Αδερφέ μου;Της γιαγιάς;Όλοι εδώ
mama|roots|s|η μάνα|μανα,μητερα,μαμα|Μάνα, πήγα καλά;Τα χέρια της;Πάρε με όταν φτάσεις;Το φαγητό στη φωτιά;Ό,τι μου είπες
xen|roots|s|ξενιτιά|ξενιτ,μεταναστ,ξενη χωρα,πατριδα|Μια βαλίτσα;Άλλη γλώσσα;Ξένη πόλη;Γράμμα στο σπίτι;Πίσω δεν έμεινε κανείς
friend|hope|p|φιλία|φιλια,φιλος,φιλη ,φιλοι,φιλεν,παρεα|Οι δικοί μου;Τέσσερις το πρωί;Όποτε θες;Η παρέα;Ξέρεις πού μένω
dream|hope|p|όνειρα|ονειρ|Ψηλά ταβάνια;Μεγάλο σχέδιο;Αν δεν ξυπνήσω;Λίγο πιο πάνω;Σημειωματάριο
faith|hope|p|πίστη|προσευχ,πιστη ,πιστευει,θαυμα,αγγελ|Ένα κερί;Μικρό θαύμα;Κάτι με κρατάει;Πριν το φως;Κάποιος ακούει
heal|hope|p|ξαναρχίζω|ξεκιναει ξανα,νεα αρχη,ξαναρχ,αφηνει πισω,γιατρ|Από το μηδέν;Σήμερα γελάω;Νέα κλειδιά;Δεν πονάει πια;Δευτέρα
self|power|h|αυτοπεποίθηση|αυτοπεποιθ,καθρεφτ,σιγουρ,αγαπαει τον εαυτ|Καλημέρα σε μένα;Κορώνα;Ψηλά το κεφάλι;Με ξέρεις;Δεν μικραίνω
free|power|h|ελευθερία|ελευθερ,σπαει,αλυσιδ,δραπετ|Χωρίς ζώνη;Ανοιχτό παράθυρο;Δεν ανήκω;Σπασμένη κλειδαριά;Όπου θέλω
rebel|power|h|αντίδραση|επαναστ,κανονες,αντισταση,δεν υπακου,φωναζ|Όχι;Χαλάω τη φωτογραφία;Δεν κάθομαι κάτω;Λάθος σειρά;Πιο δυνατά
road|city|h|ταξίδι στον δρόμο|αυτοκινητ,οδηγ,ταξιδ,εθνικη οδο,τρενο,μηχαν|Εθνική οδός;Τελευταίο βενζινάδικο;Χωρίς χάρτη;Τέρμα Θεού;Παράθυρα κάτω
night|city|h|νύχτα|νυχτ,ξημερω,μεσανυχτ|Πέντε παρά;Μετά τα μεσάνυχτα;Νυχτερινό λεωφορείο;Άυπνοι;Πριν βγει ο ήλιος
work|city|h|δουλειά|δουλει,μεροκαμ,αφεντικ,γραφειο,βαρδια|Βάρδια;Χτυπάω κάρτα;Δευτέρα πρωί;Για ένα νοίκι;Παραιτούμαι
coin|fame|h|χρήμα|λεφτα,χρημα,πλουσ,πορτοφολ,χρυσαφ|Μετρητά;Κόκκινος λογαριασμός;Τα πήρα όλα;Χρυσό δόντι;Δεν κερνάς
net|fame|h|κινητά|κινητο,οθον,μηνυμα,φιλτρο,διαδικτυ,σελφι|Διαβάστηκε;Μπλοκ;Δύο μπλε γραμμές;Χωρίς φίλτρο;Story
drink|party|f|ποτό|ποτηρι,ποτο,κρασι,μεθυσ,τσιπουρ,ουζο|Βάλε άλλο ένα;Μισό μπουκάλι;Κερνάω;Κακή ιδέα;Μέχρι τον πάτο
disco|party|f|χορός|χορευ,χορο,πιστα|Φώτα στο πάτωμα;Χόρεψέ το;Δεν κάθομαι;Τακούνια στο χέρι;Μία στροφή ακόμα
flirt|body|f|φλερτ|φλερτ,ματια του,ματια της,κοιταει,πειραγμ|Πιο κοντά;Λέγε με όπως θες;Ποιος κοιτάει πρώτος;Κάτσε λίγο;Επικίνδυνο χαμόγελο
isl|summer|f|νησί|νησι,καραβι,παραλι,πλοιο|Κατάστρωμα;Αλάτι στα μαλλιά;Τελευταίο δρομολόγιο;Δωμάτια με θέα;Μελτέμι
xmas|hope|p|Χριστούγεννα|χριστουγεν,δεκεμβρ,γιορτ|Φώτα στο μπαλκόνι;Κάτω απ’ το δέντρο;Δεκέμβρης μαζί;Δεύτερο πιάτο;Παραμονή
space|myth|m|διάστημα|διαστημ,αστρ,φεγγαρ,πλανητ,γαλαξ|Σε τροχιά;Σκοτεινή πλευρά;Δορυφόρος;Μηδέν βαρύτητα;Έλα από ψηλά
time|roots|s|ο χρόνος που περνά|χρονος ,χρονια ,ρολο,γερνα|Δέκα χρόνια μετά;Λεπτοδείκτης;Πότε μεγαλώσαμε;Γενέθλια;Μισή ζωή
fire|body|f|πάθος|φωτια,καιγ,παθος,φλογ|Σπίρτο;Καίει ακόμα;Σαράντα βαθμοί;Στάχτη και εμείς;Μη σβήσεις`;
const THG={l:['Έρωτας'],d:['Σκληρά'],s:['Μελαγχολικά'],p:['Ζεστά'],h:['Με δύναμη'],f:['Για χορό'],m:['Παράξενα']},THF={love:'l',heart:'s',fun:'f',hope:'p',roots:'p',power:'h',party:'f',dark:'d',city:'h',fame:'h',summer:'f',body:'f',sea:'m',myth:'m'};
const THT={};THL.split('\n').forEach(l=>{const f=l.split('|');THM[f[0]]=f[3];THB[f[0]]=f[1];THF[f[0]]=f[2];THX[f[0]]=f[4].split(',');THT[f[0]]=f[5].split(';')});
const thB=k=>THB[k]||k,thHas=(s,x)=>s.th===x||s.th2===x||thB(s.th)===x||!!s.th2&&thB(s.th2)===x,thN=s=>s.th?cap(THM[s.th]||'')+(s.th2&&THM[s.th2]?' και '+THM[s.th2]:''):'';
const plain=t=>t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/ς/g,'σ'),SGT={};
/* τι θέματα αγγίζει κάθε έτοιμο τραγούδι, από την ιστορία του */
function sgT(w){if(SGT[w.id])return SGT[w.id];const x=plain(`${w.t} ${w.st} ${w.hk||''} ${w.mn||''} `),L=[w.th];for(const k in THX)if(THX[k].some(z=>x.includes(z.replace(/ς/g,'σ'))))L.push(k);return SGT[w.id]=L}
/* πώς δένουν δύο θέματα: [τίτλος, εξήγηση, ρεφρέν, πρωτοτυπία, πόσο απρόβλεπτο] */
const THP={ld:1,ls:0,df:1,sf:1,dp:1,sh:0,mh:1,mf:1,ml:1,ms:0,md:0,mp:1,lf:0,hf:0,lh:0,lp:0,dh:0,ds:0,pf:0,sp:0,hp:0};
function thPair(a,b){if(!a||!b||a===b)return null;const x=THF[a],y=THF[b];if(x===y)return['Ίδιος κόσμος','Πιάνει εύκολα, δύσκολα θα εκπλήξει.',3,-2,0];const c=THP[x+y]??THP[y+x]??0;return c?['Αντίθεση','Κάτι που δεν το περιμένει κανείς. Μπορεί να απογειωθεί ή να μπερδέψει.',-1,6,.22]:['Δένουν','Δίνει βάθος χωρίς ρίσκο.',1,2,.04]}
/* έτοιμο τραγούδι για τα θέματα που ζήτησες */
function pickTh(g,th,a){const vo=a?a.k:'',P=SGL.filter(w=>!S.us[w.id]&&w.g.includes(g)&&(w.l==='g'||w.l==='mix'||w.l==='e'&&(g==='hyperpop'||a&&a.c!=='GR'&&a.c!=='CY'||R.c(.12)))&&(!w.vo||!vo||w.vo===vo||vo==='g'||vo==='d')&&sgT(w).includes(th[0]));if(!P.length)return null;return R.w(P,w=>(w.g[0]===g?3:1)*(w.th===th[0]?2:1)*(th[1]&&sgT(w).includes(th[1])?9:1)*(w.l==='g'?1.6:1))}
const thTit=(th,g)=>{const L=th.flatMap(k=>THT[k]||[]).filter(t=>!S.my.some(s=>s.t===t));return L.length&&R.c(.8)?R.p(L):mkT(g,1)};
/* ---------- δουλειές ---------- */
const WSP=[['Γρήγορα','Τους τρέχεις. Λίγο χειρότερα και πιο ακριβά.',-3,1.3],['Κανονικά','Με τον ρυθμό τους.',0,1],['Με την ησυχία τους','Αργεί, βγαίνει πιο δουλεμένο.',3,1.12]],WCW=[1,2,4],
wjo=id=>S.wj.find(j=>j.id===+id),wjA=a=>S.wj.find(j=>j.a===a&&j.k!=='com'),wjL=j=>Math.max(1,Math.ceil((j.w-j.d)/(j.ru?1.6:1))),
wjN=j=>j.br?`Για: ${j.br.n}`:j.k==='com'?`Παραγγελία, ${GEN[j.g[0]].toLowerCase()}`:j.k==='wrt'?'Γράφουν τραγούδια':`${j.ds==='ep'?'EP':'Άλμπουμ'}${rlo(j.r)&&rlo(j.r).n?` «${rlo(j.r).n}»`:''}`,
wrR=(a,c)=>{const q=c&&KR[c]?KR[c].q*.6+AR[a].st.wr*.4:AR[a].st.wr;return cl(.42+(q-50)*.007,.3,.8)},albW=(n,sp)=>Math.max(3,Math.round((n*.75+1.5)*[.6,1,1.4][sp]));
function wrtIni(){if(!S.wj)S.wj=[];if(S.evl==null)S.evl=1}
function crewFor(gs,a,lv,own){const cap_=[420,1700,8e3][lv],P=CREAT.filter(k=>k.r.includes('c')&&kOk(k,a)&&k.ge.some(g=>gs.includes(g))).sort((x,y)=>y.q-x.q),L=P.filter(k=>kFee(k)<=cap_),C=(L.length?L:[...P].sort((x,y)=>kFee(x)-kFee(y))).slice(0,own?2:4).map(k=>k.id);
 const Q=CREAT.filter(k=>k.r.includes('p')&&kOk(k,a)&&k.ge.some(g=>gs.includes(g))).sort((x,y)=>y.q-x.q),QL=Q.filter(k=>kFee(k)*.55<=cap_*.8),p=((QL[0]||[...Q].sort((x,y)=>kFee(x)-kFee(y))[0])||{}).id||C[0]||a;
 const T=STUDIOS.filter(s=>(lv===2||s.c==='GR')&&s.pr<=[700,2200,7e3][lv]),sc=s=>s.q+s.v+s.s+(s.g.some(g=>gs.includes(g))?12:0),st=T.length?T.sort((x,y)=>sc(y)-sc(x))[0]:[...STUDIOS].sort((x,y)=>x.pr-y.pr)[0];
 return{cr:own?[a,...C]:C,p:own&&AR[a].w===3&&lv<2?a:p,st:S.os&&S.os.t<=S.t&&osFree()>0&&ST.own&&lv<2?'own':st.id}}
/* πόσο κοστίζει ένα τραγούδι του δίσκου */
const albC=j=>{const f=j.cr.reduce((s,k)=>s+(KR[k]?kFee(KR[k])*.8:0),0)/Math.max(1,j.cr.length),c=recCost({st:j.st,p:j.p,sp:j.sp});return rn2(f+(c.st+c.p+c.mus)*.8)};
function wjNew(o){wrtIni();const j={id:S.vn++,t0:S.t,d:0,ids:[],ru:0,pr:0,...o};S.wj.push(j);return j}
/* βάλε τη ζυγαριά ποιότητας πάνω στο ντέμο */
const wjQ=(s,j)=>{const v=WSP[j.sp][2]-(j.ru?3:0)+(j.a&&S.M[j.a]&&S.M[j.a].en<26?-3:0);for(const k of['h','m','l','o'])s.q[k]=Math.round(cl(s.q[k]+v,18,98))};
function wjDone(j,s){j.ids.push(s.id);if(j.a)s.fr=j.a}
function wjWk(){wrtIni();for(const j of[...S.wj]){if(j.a&&!S.M[j.a]&&(j.k!=='com')){S.wj=S.wj.filter(x=>x!==j);continue}
  const m=j.a?S.M[j.a]:null,sp=(j.ru?1.6:1)*(j.k!=='com'&&m&&(m.nt||0)>=3?.5:1),a=j.a?AR[j.a]:null;
  if(j.k==='com'){j.d+=sp;if(j.d+.01>=j.w){const s=demo({c:j.c,l:j.l,p:j.p,g:j.g[0],ths:j.th,a:j.a||0});s.co=j.co;wjQ(s,j);wjDone(j,s);if(!m)s.fr=0;S.wj=S.wj.filter(x=>x!==j);if(j.br){if(m){brDone(j,s)}continue}line(m?j.a:0,`Έτοιμο το ντέμο που παράγγειλες: «${s.t}»`,'up','song',s.id)}continue}
  if(j.k==='wrt'){j.d+=1;m.en=cl(m.en-KOP*(3+(j.ru?3:0)));m.rel=cl(m.rel+(j.ru?-1.1:a.w?.5:.1));j.pr+=wrR(j.a,j.c)*sp*(m.en<28?.6:1);const last=j.d>=j.w;while(j.pr>=1||last&&j.pr>.55){j.pr-=1;const f=j.c&&KR[j.c]?rn2(kFee(KR[j.c])*.8):0;if(f&&S.cash<f){line(j.a,'Το γράψιμο σταμάτησε, το ταμείο δεν φτάνει για τον συνεργάτη','bad');j.d=j.w;break}
    const me=a.w>0,s=demo({c:j.c&&(!me||R.c(.5))?j.c:me?j.a:j.c,l:me?j.a:j.c,p:a.w===3?j.a:j.c||j.a,g:R.p(j.g),ths:j.th.length?[R.p(j.th),...(j.th.length>1&&R.c(.5)?[R.p(j.th)]:[])]:[],a:j.a});if(f){pay('dem',-f,j.a);S.kw[j.c]=(S.kw[j.c]||0)+.5}s.co=f;wjQ(s,j);wjDone(j,s)}
   if(j.d>=j.w){S.wj=S.wj.filter(x=>x!==j);const n=j.ids.length;line(j.a,n?`Τελείωσε το γράψιμο: ${n===1?'ένα νέο ντέμο':n+' νέα ντέμο'}`:'Τελείωσε το γράψιμο χωρίς κάτι που να στέκεται',n?'up':'down',n?'song':'',n?j.ids[0]:0)}continue}
  /* δίσκος */
  const r=rlo(j.r);if(!r||r.s!=='draft'){S.wj=S.wj.filter(x=>x!==j);continue}
  m.en=cl(m.en-KOP*([6.2,4.7,3.8][j.sp]+(j.ru?3:0)));m.rel=cl(m.rel+(j.ru?-1.2:.2));m.last=Math.max(m.last,S.t-14);const want=Math.min(j.n,Math.floor((j.d+sp)/j.w*j.n+.01)),c=albC(j);let stop=0;
  while(j.ids.length<want){if(S.cash<c){stop=1;break}const i=j.ids.length,k=j.cr[i%j.cr.length],g=j.g[i%Math.max(1,j.g.length)]||a.g[0],own=AR[k],lk=own?k:KR[k].r.includes('l')?k:a.w>0?j.a:k,th=j.th.length?[j.th[i%j.th.length],...(j.th.length>1&&i%3===1?[j.th[(i+1)%j.th.length]]:[])]:[];
   const s=demo({c:k,l:lk,p:j.p,g,ths:th,a:j.a});wjQ(s,j);s.a=j.a;s.st=j.st;s.sp=j.sp;s.by[2]=j.p;s.co=c;const f=KR[k]?rn2(kFee(KR[k])*.8):0;pay('dem',-f,j.a);pay('rec',-(c-f),j.a);if(KR[k])S.kw[k]=(S.kw[k]||0)+.5;finish(s);wjDone(j,s);r.ids.push(s.id)}
  if(stop){if(!j.no){j.no=1;line(j.a,`Ο δίσκος σταμάτησε στα ${j.ids.length} τραγούδια, λείπουν λεφτά`,'bad','wjob',j.id)}continue}j.no=0;j.d+=sp;
  if(j.d+.01>=j.w){S.wj=S.wj.filter(x=>x!==j);if(r.ids.length>1)r.ids=autoOrd(r.ids);r.stp=Math.max(r.stp,r.n?2:0);line(j.a,`${j.ds==='ep'?'Το EP':'Το άλμπουμ'}${r.n?` «${r.n}»`:''} γράφτηκε. Μένουν εξώφυλλο και ημερομηνία`,'win','wiz',r.id)}}}
/* σταμάτα μια δουλειά. Ό,τι γράφτηκε μένει */
function wjStop(j){S.wj=S.wj.filter(x=>x!==j);if(j.k==='com'){const b=rn2(j.co*.5*Math.max(0,1-j.d/j.w));if(b>0)pay('dem',b)}else if(S.M[j.a])rel(j.a,j.ids.length?-2:-4);if(j.k==='alb'){const r=rlo(j.r);if(r&&!r.ids.length)S.rl=S.rl.filter(x=>x!==r)}}
/* ακύρωσε κυκλοφορία που δεν βγήκε: τα τραγούδια γυρίζουν έτοιμα, όσα βγήκαν ήδη μένουν έξω */
function relStop(r){if(r.s!=='set')return 0;const b=rn2(PROM[r.pro||0][1]*.4);pay('pro',b,r.a);r.ids.forEach(i=>{const s=sgo(i);if(!s)return;const al=s.al&&rlo(s.al);if(s.s==='set'&&s.al===r.id)s.al=0;else if(s.s==='set'&&al){s.r=al.id;s.al=0;s.sg=0;s.at=Math.max(S.t+1,al.t);s.cl=0}else if(s.s==='set'){s.s='ok';s.r=0;s.at=0;s.sg=0;s.cl=0;s.pw=0}else if(s.al===r.id)s.al=0;else if(s.r===r.id&&s.s==='out'){s.r=0;s.sg=1}});S.rl=S.rl.filter(x=>x!==r);rel(r.a,-5);note(r.a,`Ακυρώθηκε «${r.n}»`);return b}
function recStop(s){if(s.s!=='rec')return;s.s='demo';s.fr=s.a;s.a=0;s.ft=0;s.rd=0}
/* λιγότερες μικρές αποφάσεις: πόσες το πολύ την εβδομάδα, οι σοβαρές έρχονται πάντα */
const EVQ=[1,2,99],EVS=new Set('add2 seat radio plist ext brand ft offer rmx judg press cred other jeal duo album own demo'.split(' '));
/* ---------- τραγούδι κατά παραγγελία για ζήτηση: j.br={t:'bg'|'jb',id,au στείλ' το μόνο του}. Γράφεται, ηχογραφείται και στέλνεται ---------- */
const BRW=[[1,'Σε 1 εβδομάδα','Βιαστικό. Θα φανεί λίγο.'],[2,'Σε 2 εβδομάδες','Κανονικός ρυθμός.'],[4,'Σε 4 εβδομάδες','Πιο δουλεμένο.']],BRC=[['Μαζεμένα',0],['Κανονικά',1],['Τα καλύτερα',2]],
brO=(t,id)=>{if(t==='bg'){const e=bgO(id);return e&&{t,id:+id,n:bgN(e),g:e.g,th:e.th,x:e.t1,op:e.st===0&&!e.me,c:BEV[e.k].c,o:e}}const j=(S.jb||[]).find(j=>j.id===+id);return j&&j.k!==4?{t:'jb',id:+id,n:jbT(j),g:j.g,th:[j.th],x:j.x,op:!j.s,o:j}:null},
brJ=(t,id)=>(S.wj||[]).find(j=>j.br&&j.br.t===t&&j.br.id===+id),
/* πόσο κοντά είναι ο καλλιτέχνης στα είδη που ζητάνε */
brG=(o,a)=>AR[a].g.find(g=>o.g.includes(g))||'',brF=(o,s)=>o.t==='bg'?bgFit(o.o,s.g,vSng(s)):(s.g===o.g[0]?14:o.g.includes(s.g)?9:-6)+(thHas(s,o.th[0])?10:0),
brP=(d)=>{const c=crewFor([d.g],d.a,d.lv),p={c:c.cr[0],l:(c.cr.find(k=>KR[k]&&KR[k].r.includes('l'))||c.cr[0]),p:c.p,st:c.st};const f=[p.c,p.l].filter((x,i,q)=>q.indexOf(x)===i).reduce((s,k)=>s+(KR[k]?kFee(KR[k]):0),0),r=recCost({st:p.st,p:p.p,sp:d.w});return{...p,co:rn2(f*[1.3,1,1.1][d.w]),re:Math.round(r.sum),sum:rn2(f*[1.3,1,1.1][d.w])+Math.round(r.sum)}},
brGo=d=>{const o=brO(d.t,d.id),p=brP(d);if(!o||!o.op||S.cash<p.sum)return null;pay('dem',-p.co,d.a);pay('rec',-p.re,d.a);for(const k of[p.c,p.l,p.p])if(KR[k])S.kw[k]=(S.kw[k]||0)+1;S.M[d.a].en=cl(S.M[d.a].en-KOP*([4,6,8][d.w]));return wjNew({k:'com',a:d.a,c:p.c,l:p.l,p:p.p,g:[d.g],th:d.th,w:BRW[d.w][0],sp:d.w,co:p.co,st:p.st,br:{t:d.t,id:d.id,au:d.au?1:0,n:o.n}})};
/* τελείωσε: έτοιμο τραγούδι, και αν το ζήτησες στέλνεται αμέσως */
function brDone(j,s){s.a=j.a;s.st=j.st;s.sp=j.sp;s.by[2]=j.p;finish(s);s.fo=j.br.n;const o=brO(j.br.t,j.br.id),go=j.br.t==='bg'?'bgv':'syn';if(!o||!o.op){line(j.a,`Έτοιμο το «${s.t}». Για «${j.br.n.replace(/[«»]/g,'')}» δεν δέχονται πια, αλλά το τραγούδι είναι δικό σου`,'ok','song',s.id);return}
 if(!j.br.au){line(j.a,`Έτοιμο το «${s.t}». Στείλ’ το πριν κλείσουν: ${o.n}`,'up',go,o.id);return}if(o.t==='bg'){const p=S.cash>=BPI[1][1]*3?1:0;if(p)pay('pro',-BPI[p][1],s.a);o.o.me={s:s.id,p,f:1};note(s.a,`Πρόταση για: ${o.n}`)}else o.o.s=s.id;line(j.a,`Έτοιμο το «${s.t}», και στάλθηκε: ${o.n}`,'win',go,o.id)}
