/* ---------- ΣΥΜΦΩΝΙΑ ΜΕ ΤΟΝ ΚΑΛΛΙΤΕΧΝΗ (25/12). S.D.sy = {fee ap inc 0-2, t:{θέμα: e εσύ, m μαζί, x εκείνοι}, ch:{θέμα: ποια πρόταση}, bd:{θέμα:1 στράβωσε}, ok, md στη μέση}
   Σκηνή και ρούχα μένουν πάντα στον παίκτη. Η εταιρεία πληρώνει μόνη της ό,τι κάνει. ---------- */
const SY31=[
 ['pro','Προμο',[['Καμπάνια για τον καλλιτέχνη','Αφίσες, συνεντεύξεις, πρόσωπο παντού.',18,{buzz:3.5,mood:2}],['Καμπάνια για το τραγούδι','Ακούγεται παντού, πριν μάθουν ποιος το λέει.',22,{buzz:4.5}]],null],
 ['clip','Βιντεοκλίπ',[['Γύρισμα στο εξωτερικό','Μεγάλη εικόνα, επίπεδο «Μικρή ταινία».',110,{}],['Γύρισμα σε στούντιο εδώ','Μία μέρα, καθαρή δουλειά.',40,{}]],[.32,{concept:-3},'Το βιντεοκλίπ δεν έχει καμία σχέση με τη σκηνή σου. Ο κόσμος θα δει δύο διαφορετικούς ανθρώπους.']],
 ['arr','Νέα ενορχήστρωση',[['Ραδιοφωνική εκδοχή','Πιο καθαρό ρεφρέν, λιγότερος χαρακτήρας.',34,{production:4,hook:3,originality:-5}],['Με ζωντανή ορχήστρα','Βάθος για τις επιτροπές.',42,{composition:4,production:2.5,lyrics:1,hook:-1}]],[.25,{originality:-3},'Βγήκε πιο ραδιοφωνικό από όσο ήθελες. Μοιάζει με άλλα τρία.']],
 ['rem','Remix και εκδοχές',[['Remix για κλαμπ','Ανεβαίνει στις λίστες και στα κλαμπ.',12,{buzz:2.2}],['Ακουστική εκδοχή','Μία κιθάρα και η φωνή.',7,{buzz:1.4,mood:2}]],[.25,{buzz:-2.5},'Βγήκαν πέντε εκδοχές σε έναν μήνα και ο κόσμος μπερδεύτηκε.']],
 ['pre','Πάρτι και ταξίδια',[['Τρεις πόλεις','Τα μεγάλα πάρτι πριν τον διαγωνισμό.',0,{}],['Δύο πόλεις','Μόνο όσα αξίζουν.',0,{}]],[.25,{stress:5},'Έβαλαν και δύο εμφανίσεις ανάμεσα. Γύρισε με μισή φωνή.']],
 ['soc','Συνεντεύξεις και social',[['Βίντεο κάθε μέρα','Ο κόσμος τον βλέπει συνέχεια.',9,{buzz:2.6,stress:2.5}],['Λίγες και μεγάλες συνεντεύξεις','Τρεις καλές κουβέντες.',5,{buzz:1.4,trust:2}]],[.24,{buzz:-1.5,stress:5},'Μια πρόχειρη απάντηση έγινε τίτλος. Χρειάστηκε διευκρίνιση.']]],
 sy31=k=>SY31.find(x=>x[0]===k),SYW={e:'Εσύ',m:'Μαζί',x:'Εκείνοι'};
/* πόσα θέματα πληρώνει μόνη της η εταιρεία. Στα δύο επόμενα δέχεται μισά μισά */
const lbN31=()=>{const a=me(),l=labOf(a.id),n={sym:5,son:4,emi:3,kou:3,atl:2,war:2,nis:1,kol:1}[l&&l.id]??2;return a.tier<=1?0:a.tier===2?Math.min(2,n):n},
 lbO31=()=>once('lbo'+S.pick,()=>{const l=labOf(me().id),pf={sym:'clip pro soc pre rem arr',son:'pro clip rem soc pre arr',emi:'pro soc clip pre rem arr',kou:'rem soc clip pro pre arr',atl:'arr clip pro soc pre rem',war:'arr rem clip pro soc pre',nis:'pre arr pro soc clip rem',kol:'arr pro soc clip pre rem'}[l&&l.id];return(pf||'pro soc rem pre clip arr').split(' ')}),
 lbW31=k=>{const i=lbO31().indexOf(k),n=lbN31();return me().tier<=1?'e':i<n?'x':i<n+2?'m':'e'},
 lbNm31=()=>{const l=labOf(me().id);return l?l.n:'εταιρεία'},lbA31=()=>(nu7(lbNm31())?'την ':'τη ')+lbNm31(),
 feeB31=()=>{const a=me();return Math.round(5+a.tier*5+Math.max(0,a.stats.star-55)*.9)},feP31=()=>{const q=pm6();return!!(q&&q.k.includes('fee'))},
 feeC31=i=>feP31()?0:Math.round(feeB31()*[.6,1,1.6][i]),INC31=[20,35,50],
 syD31=()=>({fee:1,ap:1,inc:1,t:Object.fromEntries(SY31.map(x=>[x[0],lbW31(x[0])])),ch:{},bd:{}}),
 inc31=(y=S.D.sy)=>y?Math.max(5,INC31[y.inc]-Object.values(y.t).reduce((t,v)=>t+(v==='x'?4:v==='m'?2:0),0)):35,
 dem31=y=>(feP31()?-.8:[1.5,0,-1.5][y.fee])+[-.7,0,1.2][y.ap]+[-1,0,1.4][y.inc],
 thr31=()=>[4,4,3,2,1,.4][me().tier]+(afOf().rel[me().id]||0)*.15,
 cnt31=y=>{const o={...y},L=[];while(dem31(o)>thr31()&&L.length<6){if(o.inc>1){o.inc--;L.push(['inc',`Το κανάλι κρατά ${INC31[o.inc]}% αντί για ${INC31[o.inc+1]}%`])}else if(o.fee<2&&!feP31()){o.fee++;L.push(['fee',`Αμοιβή ${eur(feeC31(o.fee))} αντί για ${eur(feeC31(o.fee-1))}`])}else if(o.ap>0){o.ap--;L.push(['ap',o.ap?'Κανονικός αριθμός εμφανίσεων':'Λίγες εμφανίσεις πριν τον διαγωνισμό'])}else if(o.inc>0){o.inc--;L.push(['inc',`Το κανάλι κρατά ${INC31[o.inc]}%`])}else break}return{o,L}};
/* κλείδωσε: η εταιρεία διαλέγει στα δικά της, εσύ στα κοινά */
const syOk31=y=>{const D=S.D,r=RND('sy31',S.pick),l=labOf(me().id),big=['sym','son','emi'].includes(l&&l.id);y={...y,ok:1,ch:{},bd:{}};
 for(const[k,,,rk]of SY31){if(y.t[k]==='x'){y.ch[k]=k==='clip'?(big?0:1):k==='arr'?(['atl','kol','nis'].includes(l&&l.id)?1:0):r.chance(big?.7:.45)?0:1;if(rk&&r.chance(rk[0]))y.bd[k]=1}else{r.next();if(y.t[k]==='m')y.ch[k]=1}}
 D.sy=y;syFix31()};
const syCit31=n=>once('syc'+n,()=>{const L=EVENTS.CT.slice().sort((a,b)=>a[3]-b[3]);return RND('syc').shuffle(L.slice(0,6)).slice(0,n).map(x=>x[0])});
/* όσα έχουν δοθεί στην εταιρεία δεν αλλάζουν από αλλού */
function syFix31(){const D=S.D,y=D.sy;if(!y||!y.ok)return;const on=k=>y.t[k]!=='e';if(on('clip'))D.clip=y.ch.clip===0?3:2;if(on('pre'))D.cities=syCit31(y.ch.pre===0?3:2);if(on('pro'))D.prom=[];if(on('arr')){D.prd=null;D.rev=[];D.snd6=null}memo.clear()}
const syM31=(k,D)=>{const y=D.sy;return!y||!y.ok||y.t[k]==='e'?1:y.t[k]==='x'?0:.5},
 syH31=(k,i=1)=>{const x=sy31(k)[2][i];return k==='clip'?EVENTS.CLIP[i===0?3:2][1]/2:k==='pre'?syCit31(i===0?3:2).reduce((t,c)=>t+EVENTS.CT.find(z=>z[0]===c)[3],0)/2:x[2]/2},
 syBill31=D=>{const y=D.sy;if(!y||!y.ok)return 0;return SY31.reduce((t,[k])=>t+(y.t[k]==='m'&&k!=='clip'&&k!=='pre'?syH31(k,y.ch[k]):0),0)},
 syFx31=D=>{const y=D.sy;if(!y||!y.ok)return{};const L=[feP31()?{}:[{mood:-5,trust:-4},{},{mood:5,trust:4}][y.fee],[{stress:-3,mood:2,buzz:-1.2},{},{buzz:3,stress:6,mood:-2}][y.ap],[{mood:3,trust:1},{},{mood:-4,trust:-3}][y.inc],y.md?{mood:-3,trust:-2}:{}];
  for(const[k,,P,rk]of SY31)if(y.t[k]!=='e'){L.push(P[y.ch[k]??1][3]);if(y.bd[k]&&rk)L.push(rk[1])}
  /* η πρόταση του καλλιτέχνη για σκηνή και ρούχο: μόνο κέρδος αν τη δεχτείς */
  if(D.idea&&S.n31){if(D.idea.k===(D.i7p||''))L.push({mood:3,trust:2});if(D.c7y&&D.idea.co===D.c7y)L.push({mood:3,trust:1})}return sumFx(L)};
/* ---------- η σελίδα ---------- */
const syQ31=(q,o)=>{const a=me(),big=a.tier>3;return q==='a'?(big?'Ξέρω τι αξίζω. Ας τα πούμε καθαρά από την αρχή.':a.tier<2?'Είναι η πρώτη μου μεγάλη ευκαιρία. Πείτε μου τι χρειάζεται.':'Θέλω να ξέρω τι θα κάνω και τι θα πληρωθώ. Μετά δουλεύω.'):q==='n'?'Έτσι όπως είναι δεν μπορώ να υπογράψω. Προτείνω κάτι άλλο.':o};
const symf31=()=>{const a=me(),D=S.D,y=D.sy=D.sy||syD31(),L=lbNm31(),seg=(k,n,O,s)=>`<h3>${n}</h3>${s?`<p class="fine">${s}</p>`:''}<div class="sg31" role="radiogroup" aria-label="${n}">${O.map((t,i)=>`<button role="radio" aria-checked="${y[k]===i}" data-a="syk" data-v="${k}:${i}">${t}</button>`).join('')}</div>`;
 if(y.ok){const X=SY31.filter(z=>y.t[z[0]]==='x'),M=SY31.filter(z=>y.t[z[0]]==='m');
  return hero('Υπογράψαμε','',{a,sub:'Η συμφωνία'})+card(quote(a,y.md?'Βρήκαμε τη μέση. Θα το κάνω, αλλά το θυμάμαι.':y.fee===2||y.inc===0?'Με σεβαστήκατε. Θα το ανταποδώσω στη σκηνή.':'Συμφωνήσαμε. Πάμε να δουλέψουμε.'))+
  (M.length?card(`<h2>Μισά μισά με ${lbA31()}</h2>${M.map(([k,n,P])=>`<h3>${n}</h3><div class="opts" role="radiogroup">${P.map((p,i)=>opt('syc',k+':'+i,y.ch[k]===i,p[0],p[1],Math.round(syH31(k,i)),!can(d=>{d.sy.ch[k]=i;if(k==='clip')d.clip=i===0?3:2;if(k==='pre')d.cities=syCit31(i===0?3:2)}))).join('')}</div>`).join('')}`):'')+
  (X.length?card(`<h2>Τα κάνει μόνη της</h2><ul class="log">${X.map(([k,n,P,rk])=>`<li class="${y.bd[k]?'bad':''}"><strong>${n}</strong> ${P[y.ch[k]][0]}. ${y.bd[k]?rk[2]:P[y.ch[k]][1]}</li>`).join('')}</ul><p class="fine">Τα πληρώνει η ${L}. Δεν βγαίνει τίποτα από το ταμείο σου.</p>`,'yel'):'')+cta(btn('next','Συνέχεια','','go'))}
 if(S.q===1){const c=cnt31(y);return hero('Αντιπρόταση','',{a,sub:'Η συμφωνία'})+card(quote(a,syQ31('n')))+card(`<h2>Ζητάει</h2><ul class="log">${c.L.map(z=>`<li>${z[1]}</li>`).join('')}</ul>`,'yel')+cta(btn('sya','Δέξου','','go',can(d=>{d.sy={...c.o,ok:1}})?'':'disabled'),btn('sym','Βρείτε τη μέση'),btn('syb','Άλλαξε την πρόταση'))}
 const no=me().tier<=1;return hero('Η συμφωνία','',{a,sub:a.name})+card(quote(a,syQ31('a')))+card(`<h2>Τι προτείνεις</h2>${feP31()?`<h3>Αμοιβή</h3><p>Την έχεις ήδη υποσχεθεί.</p>`:seg('fee','Αμοιβή',[0,1,2].map(i=>`${['Χαμηλή','Κανονική','Υψηλή'][i]}<small>${eur(feeC31(i))}</small>`))}${seg('ap','Εμφανίσεις πριν τον διαγωνισμό',['Λίγες<small>ξεκούραστος</small>'.replace('ξεκούραστος','ξεκούραση'),'Κανονικές<small>ισορροπία</small>','Πολλές<small>buzz, κούραση</small>'])}${seg('inc','Έσοδα του τραγουδιού',INC31.map(n=>`${n}%<small>στο κανάλι</small>`))}`)+
 card(`<h2>Ποιος αναλαμβάνει</h2><p>${no?`Η ${L} δεν βάζει ακόμα χρήματα σε νέο όνομα. Τα κάνεις όλα εσύ.`:`Συμπληρωμένα με την πρόταση από ${lbA31()}. Ό,τι κάνει μόνη της, το πληρώνει μόνη της.`}</p>${no?'':SY31.map(([k,n])=>{const w=lbW31(k);return`<div class="tk31"><strong>${n}</strong><div class="sg31" role="radiogroup" aria-label="${n}">${['e','m','x'].map(v=>`<button role="radio" aria-checked="${y.t[k]===v}" data-a="syt" data-v="${k}:${v}" ${v==='x'&&w!=='x'||v==='m'&&w==='e'?'disabled':''}>${SYW[v]}</button>`).join('')}</div></div>`}).join('')+`<p class="fine">Μαζί: μισά έξοδα, διαλέγεις μία από δύο προτάσεις. Σκηνή και ρούχα τα αποφασίζεις πάντα εσύ.</p>`}<p><strong>Στο κανάλι μένει ${inc31(y)}% από τα έσοδα.</strong>${inc31(y)<INC31[y.inc]?' Όσα περισσότερα πληρώνει η εταιρεία, τόσο μεγαλύτερο μέρος κρατά.':''}</p>`)+cta(btn('syg','Κάνε την πρόταση','','go',can(d=>{d.sy={...y,ok:1,ch:Object.fromEntries(SY31.map(z=>[z[0],1])),bd:{}}})?'':'disabled'))};
ins7('symf','spons',()=>!!S.pick&&!(S.sc&&scR().art),symf31,.49,1);
{const n0=NEXT.symf;NEXT.symf=()=>{if(!S.D.sy||!S.D.sy.ok)syOk31({...syD31(),...(S.D.sy||{}),...(dem31(S.D.sy||syD31())>thr31()?{fee:1,ap:1,inc:1}:{})});if(left()<0&&!feP31())S.D.sy={...S.D.sy,fee:0};if(left()<0)S.D.adj=Math.ceil((S.D.adj||0)-left());n0()}}
Object.assign(A,{syk(v){const[k,i]=v.split(':');S.D.sy={...S.D.sy,[k]:+i};return 2},syt(v){const[k,i]=v.split(':');S.D.sy={...S.D.sy,t:{...S.D.sy.t,[k]:i}};return 2},
 syc(v){const[k,i]=v.split(':');S.D.sy={...S.D.sy,ch:{...S.D.sy.ch,[k]:+i}};syFix31();return 2},
 syg(){if(dem31(S.D.sy)>thr31()){S.q=1;scrollTo(0,0)}else{syOk31(S.D.sy);S.q=0;scrollTo(0,0)}},sya(){syOk31(cnt31(S.D.sy).o);S.q=0;scrollTo(0,0)},
 sym(){const c=cnt31(S.D.sy),h=c.L.slice(0,Math.ceil(c.L.length/2)),y={...S.D.sy,md:1};h.forEach(([k])=>y[k]+=k==='fee'?1:-1);syOk31(y);S.q=0;scrollTo(0,0)},syb(){S.q=0;scrollTo(0,0)}});
/* στούντιο και promo: φεύγει ό,τι έχει αναλάβει η εταιρεία */
const syBox31=k=>{const y=S.D.sy,p=sy31(k)[2][y.ch[k]];return card(`<h2>${sy31(k)[1]}</h2><p><strong>${p[0]}.</strong> ${y.t[k]==='x'?`Το κάνει η ${lbNm31()} με δικά της χρήματα.`:`Μαζί με ${lbA31()}, μισά μισά.`}${y.bd[k]&&sy31(k)[3]?' '+sy31(k)[3][2]:''}</p>`)},
 syOn31=k=>!!(S.D.sy&&S.D.sy.ok&&S.D.sy.t[k]!=='e');
{const tp=h=>{const t=document.createElement('template');t.innerHTML=h;return t},s1=V.s1;V.s1=()=>{const h=s1();if(!syOn31('arr'))return h;const t=tp(h),H=[...t.content.children],i=H.findIndex(e=>e.tagName==='H2'&&/Παραγωγός/.test(e.textContent)),j=H.findIndex(e=>e.tagName==='H2'&&/Γλώσσα/.test(e.textContent));if(i<0||j<i)return h;const b=tp(syBox31('arr'));H[i].before(b.content);H.slice(i,j).forEach(e=>e.remove());return t.innerHTML};
 const s2=V.s2;V.s2=()=>{const h=s2();if(!['clip','pre','pro','rem','soc'].some(syOn31))return h;const t=tp(h),c=t.content,f=(k,e)=>{if(syOn31(k)&&e)e.replaceWith(tp(syBox31(k)).content)};f('clip',c.querySelector('details[data-k=clip]'));f('pre',c.querySelector('details[data-k=par]'));const pr=[...c.children].find(e=>e.tagName==='ARTICLE'&&/Στήσε το promo/.test(e.textContent));for(const k of['rem','soc'])if(syOn31(k)&&pr)pr.before(tp(syBox31(k)).content);f('pro',pr);return t.innerHTML};
 for(const k of['s1','s2']){const a0=AH[k];AH[k]=()=>{const h=a0();if(h&&h.set&&S.D.sy&&S.D.sy.ok){const s=h.set;h.set=()=>{s();syFix31();while(left()<0&&(S.D.prom||[]).length)S.D.prom.pop();if(left()<0){S.D.rev=[];S.D.coach=null}}}return h};const n0=NEXT[k];NEXT[k]=()=>{syFix31();n0()}}
 /* όταν τα έχει όλα η εταιρεία, η σελίδα του promo δεν βγαίνει */
 const g0=go;go=(s,o={})=>{g0(s,o);if(S&&S.step==='s2'&&S.n31&&['clip','pre','pro'].every(syOn31)&&(S.D.vt||can(D=>{D.vt='lyr'}))){S.D.vt=S.D.vt||'lyr';NEXT.s2()}}}
/* ---------- πρόταση του καλλιτέχνη για σκηνή και ρούχο ---------- */
const idP31=()=>once('idp'+S.pick+Object.values(S.D.crew).join(),()=>{const L=ideas();return L.length?RND('idp',S.pick).pick(L.filter(x=>x.k!=='cheap')):null}),
 coP31=()=>{const i=S.D.idea;if(!i)return null;return once('cop'+S.pick+i.k,()=>{const L=ideas().filter(x=>x.k!==i.k&&x.co!==ideas().find(z=>z.k===i.k)?.co);return L.length?RND('cop',S.pick).pick(L).co:null})};
{const v0=V.ideas;V.ideas=()=>{const h=v0();if(!S.n31)return h;const p=idP31();if(!p)return h;S.D.i7p=p.k;const j=h.indexOf('<div class="dots"');return j<0?h:h.slice(0,j)+card(quote(me(),`Με βλέπω στην ιδέα «${pz('concept',p.c).t}». Η απόφαση είναι δική σου.`))+h.slice(j)};
 const e0=V.edit;V.edit=()=>{const h=e0(),D=S.D;if(!S.n31||!D.idea)return h;const c=coP31();if(!c||D.c7y===0)return h;const on=D.c7y&&D.idea.co===D.c7y,j=h.indexOf('<details class="card" data-k="p"');if(j<0||on)return h;return h.slice(0,j)+card(`${quote(me(),`Για ρούχο σκέφτομαι «${pz('costume',c).t}». Τι λες;`)}<div class="two">${btn('c7q','Ναι','1','',can(d=>{d.idea.co=c})?'':'disabled')}${btn('c7q','Όχι','0')}</div>`)+h.slice(j)}}
A.c7q=v=>{if(v==='1'){const c=coP31();S.D.c7y=c;S.D.idea={...S.D.idea,co:c}}else S.D.c7y=0;return 2};
/* ---------- ΑΠΟΣΤΟΛΗ. S.D.ap = {h f n g c v}. Χωρίς επιλογή μετράει το οικονομικό πακέτο, ώστε τα χρήματα να είναι ήδη στην άκρη ---------- */
const AP31=[
 ['h','Ξενοδοχείο',[['Μακριά',5,{stress:2.5},'Σαράντα λεπτά διαδρομή, δύο φορές τη μέρα.'],['Κοντά',14,{},'Ένα τέταρτο με το λεωφορείο της αποστολής.'],['Δίπλα στην αρένα',30,{stress:-4,mood:2},'Κοιμάται ανάμεσα στις πρόβες.']]],
 ['f','Πτήσεις',[['Με στάση',3,{stress:1},'Φτάνουν βράδυ, λίγο πριν την πρώτη πρόβα.'],['Απευθείας',9,{},'Χωρίς εκπλήξεις.'],['Μία μέρα νωρίτερα',17,{stress:-2,camera:2,consistency:2},'Βλέπουν τη σκηνή με ηρεμία.']]],
 ['n','Άτομα',[['8',7,{},'Οι απολύτως απαραίτητοι. Λιγότερος χρόνος για διορθώσεις στην πρόβα.'],['14',18,{},'Κανονική αποστολή.'],['22',36,{mood:1},'Δική σας ομάδα ήχου, φώτων και κάμερας. Μία ώρα παραπάνω σε κάθε πρόβα.']]],
 ['g','Σκηνικά και ρούχα',[['Φορτηγό',4,{},'Φθηνό. Μπορεί να πάθει ζημιά ή να αργήσει.'],['Ενοικίαση εκεί',11,{effects:-2},'Κανένα ρίσκο, αλλά όχι ακριβώς τα δικά μας.'],['Αεροπλάνο',17,{},'Φτάνουν μαζί με την ομάδα.']]],
 ['c','Φροντίδα',[['Τίποτα',0,{},'Ό,τι δίνει η διοργάνωση.'],['Φυσικο\u00adθεραπευτής',7,{stress:-2.5,demand:-4},'Για τον χορό και τη μέση.'],['Γιατρός φωνής',10,{vocals:2,consistency:3},'Κάθε πρωί, πριν από την πρόβα.']]],
 ['v','Προβολή εκεί',[['Τίποτα',0,{},'Μόνο τα υποχρεωτικά.'],['Συνεντεύξεις',4,{buzz:2,stress:1.5},'Δέκα τη μέρα, στο press centre.'],['Δικό μας πάρτι',15,{buzz:4,stress:3},'Όλες οι αποστολές σε μία αίθουσα.']]]],
 AP0=()=>({h:0,f:0,n:0,g:0,c:0,v:0}),APP=[['Οικονομικό',AP0()],['Κανονικό',{h:1,f:1,n:1,g:1,c:1,v:1}],['Άνετο',{h:2,f:2,n:2,g:2,c:2,v:2}]],apF31=()=>[8,14,22][cls(S.c)],
 /* χορηγοί που καλύπτουν μια γραμμή, με 15% λιγότερα μετρητά */
 SPC31={aero:'f',ferry:'f',tax:'h',paga:'h',ergo:'g',auto:'g',gym:'c',nero:'c',kafes:'v',mpy:'v'},spc31=k=>S&&S.n31&&!isHost()&&SPC31[k],
 spT31=k=>spc31(k)?' <b>Καλύπτει '+{f:'τις πτήσεις',h:'το ξενοδοχείο',g:'τη μεταφορά των σκηνικών',c:'τη φροντίδα της ομάδας',v:'την προβολή εκεί'}[spc31(k)]+'.</b>':'',
 /* κάθε χρόνο τουλάχιστον ένας καλύπτει μέρος της αποστολής */
 spO31=L=>{if(!S.n31||isHost())return L;let R=L;if(!L.some(x=>spc31(x.id))){const c=RND('spo31').pick(EVENTS.SP.filter(x=>SPC31[x.id]));R=[...L.slice(0,-1),c]}return R.map(x=>spc31(x.id)?{...x,a:Math.round(x.a*.85)}:x)},
 apS31=(k,D=S.D)=>(D.sp||[]).find(s=>spc31(s)===k),apOn31=()=>!!(S.n31&&!isHost()&&!solo3()),
 apBill31=D=>{if(!apOn31())return[];const p=D.ap||AP0();return[['Συμμετοχή στον διαγωνισμό',apF31()],['Αποστολή',AP31.reduce((t,[k,,O])=>t+(apS31(k,D)?0:O[p[k]][1]),0)]]},
 apBad31=D=>(D.ap||AP0()).g===0&&RND('ap31','g').chance(.16),
 apFx31=(D,K)=>{if(!K||!apOn31())return{};const p=D.ap||AP0();return sumFx([...AP31.map(([k,,O])=>O[p[k]][2]),apBad31(D)?{effects:-4,concept:-1.5,stress:3}:{}])},
 apH31=()=>apOn31()?[-.5,0,1][(S.D.ap||AP0()).n]:0;
ins7('apos','week',()=>!isHost(),()=>{const D=S.D,p=D.ap=D.ap||AP0(),cur=APP.findIndex(x=>JSON.stringify(x[1])===JSON.stringify(p)),tot=apBill31(D).reduce((t,x)=>t+x[1],0);
 return hero('Η αποστολή','Πώς ταξιδεύουμε και πού μένουμε. Κρίνει την κούραση και τις πρόβες.',{bg:HB[3],sub:venueCity()})+card(`<h2>Έτοιμα πακέτα</h2><div class="sg31" role="radiogroup" aria-label="Πακέτα">${APP.map((x,i)=>`<button role="radio" aria-checked="${cur===i}" data-a="app" data-v="${i}" ${can(d=>d.ap={...x[1]})?'':'disabled'}>${x[0]}<small>${eur(AP31.reduce((t,[k,,O])=>t+(apS31(k)?0:O[x[1][k]][1]),0))}</small></button>`).join('')}</div><p class="fine">Η συμμετοχή κοστίζει ${eur(apF31())}. Σύνολο ${eur(tot)}, και μένουν ${eur(left())}.</p>`,'yel')+
 AP31.map(([k,n,O])=>{const s=apS31(k);return card(`<h2>${n}</h2>${s?`<p class="note">Το καλύπτει ${EVENTS.SP.find(x=>x.id===s).n.split(',')[0]}.</p>`:''}<div class="sg31" role="radiogroup" aria-label="${n}">${O.map((o,i)=>`<button role="radio" aria-checked="${p[k]===i}" data-a="aps" data-v="${k}:${i}" ${p[k]!==i&&!can(d=>d.ap={...p,[k]:i})?'disabled':''}>${o[0]}<small>${s?'καλύπτεται':o[1]?eur(o[1]):'δωρεάν'}</small></button>`).join('')}</div><p class="ap31p">${O[p[k]][3]}</p>`)}).join('')+cta(btn('next','Φεύγουμε','','go'))},1,4);
{const n0=NEXT.apos;NEXT.apos=()=>{S.D.ap=S.D.ap||AP0();if(apBad31(S.D))addNews('σου','Το φορτηγό με τα σκηνικά έφτασε με ζημιές. Η ομάδα επισκευάζει ό,τι προλαβαίνει');n0()}}
AH.apos=()=>{const i=[2,1,0].find(i=>can(d=>d.ap={...APP[i][1]})&&(i<2||left()>120))||0;return{t:`${APP[i][0]} πακέτο`,why:i?'Οι ξεκούραστοι τραγουδούν καλύτερα.':'Τα χρήματα δεν φτάνουν για κάτι άλλο.',set(){S.D.ap={...APP[i][1]}}}};
Object.assign(A,{app(v){S.D.ap={...APP[+v][1]};return 2},aps(v){const[k,i]=v.split(':');S.D.ap={...S.D.ap,[k]:+i};return 2}});
/* ---------- ΕΛΕΓΧΟΣ ΣΥΜΜΕΤΟΧΗΣ: μόνο αν κάτι δεν επιτρέπεται. S.D.el = {id: επιλογή} ---------- */
const EL31=[
 ['fire','Η φωτιά στη σκηνή','Η αρένα δεν δίνει άδεια για ανοιχτή φλόγα χωρίς δικό σου τεχνικό ασφαλείας.',[['Φέρνουμε τεχνικό ασφαλείας',9,{}],['Φώτα στη θέση της φωτιάς',0,{effects:-4}]],()=>S.D.idea&&/flame|spark|fire/.test(pz('special',S.D.idea.s).v+' '+S.D.idea.s)&&RND('el31','f').chance(.45)],
 ['word','Μια λέξη στους στίχους','Η λέξη που κράτησες θεωρείται προσβλητική σε άλλη γλώσσα. Η διοργάνωση ζητά αλλαγή ή εξήγηση.',[['Την αλλάζουμε',0,{lyrics:-2,stress:1}],['Στέλνουμε γλωσσολόγο με εξήγηση',6,{buzz:1}]],()=>(S.D.cr||{}).lyric===1],
 ['sign','Λείπει μια υπογραφή','Ένας από τους δημιουργούς δεν έχει υπογράψει τα δικαιώματα.',[['Τον βρίσκει δικηγόρος',5,{}],['Περιμένουμε την απάντησή του',0,{stress:3}]],()=>RND('el31','s').chance(mine().genre2?.16:.1)]],
 elL31=()=>once('el31'+S.pick+(S.D.idea||{}).s,()=>EL31.filter(x=>x[4]()).map(x=>x[0])),
 elFx31=D=>sumFx(Object.entries(D.el||{}).map(([k,i])=>EL31.find(x=>x[0]===k)[3][i][2])),elB31=D=>Object.entries(D.el||{}).reduce((t,[k,i])=>t+EL31.find(x=>x[0]===k)[3][i][1],0);
ins7('elen','report',()=>!isHost()&&elL31().length>0,()=>{const D=S.D,L=elL31().map(k=>EL31.find(x=>x[0]===k)),e=D.el=D.el||{},ok=[['Διάρκεια',`${RL().dur===210?'3:30':RL().dur===240?'4:00':'3:00'}, μέσα στο όριο`],['Στη σκηνή',`${(me().kind==='g'?4:me().kind==='d'?2:1)+(D.idea?D.idea.n:0)} από ${RL().ppl} άτομα`]];
 return hero('Έλεγχος συμμετοχής',L.length===1?'Η διοργάνωση βρήκε ένα θέμα. Διόρθωσέ το για να περάσει ο φάκελος.':'Η διοργάνωση βρήκε θέματα. Διόρθωσέ τα για να περάσει ο φάκελος.',{bg:HB[2],sub:'Μάρτιος'})+L.map(x=>card(`<h2>${x[1]}</h2><p>${x[2]}</p><div class="opts" role="radiogroup">${x[3].map((o,i)=>opt('elo',x[0]+':'+i,e[x[0]]===i,o[0],fxText(o[2])||'Καμία αλλαγή στην εμφάνιση',o[1],!can(d=>{d.el={...e,[x[0]]:i}}))).join('')}</div>`)).join('')+card(`<h2>Εντάξει</h2><ul class="log">${ok.map(([a,b])=>`<li><strong>${a}</strong> ${b}</li>`).join('')}</ul>`,'flat')+cta(btn('next','Υπόγραψε τον φάκελο','','go',L.every(x=>e[x[0]]!=null)?'':'disabled'))},1,3);
A.elo=v=>{const[k,i]=v.split(':');S.D.el={...S.D.el,[k]:+i};return 2};
{const n0=NEXT.elen;NEXT.elen=()=>{const e={...S.D.el};for(const k of elL31())if(e[k]==null)e[k]=EL31.find(x=>x[0]===k)[3].findIndex(o=>!o[1]);S.D.el=e;n0()}}
/* όλα μαζί για τη μηχανή και το ταμείο */
const x31=(D,K)=>S.n31?[syFx31(D),apFx31(D,K),elFx31(D)]:[],
 b31=D=>S.n31?[['Αμοιβή καλλιτέχνη',D.sy&&D.sy.ok?feeC31(D.sy.fee):0],['Μισά με τη δισκογραφική',syBill31(D)],...apBill31(D),['Έλεγχος συμμετοχής',elB31(D)]]:[];
