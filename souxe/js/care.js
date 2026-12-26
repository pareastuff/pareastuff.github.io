/* Το Σουξέ: ξεκούραση και φροντίδα. Τρόποι να ανεβαίνει η ενέργεια χωρίς να σταματήσουν τα live, με λεφτά.
   m.cr_={w:{σταθερή βοήθεια:1}, l:{πότε έγινε το καθένα}, au:1 μόνο του όταν πέφτει}. m.off = ως ποια εβδομάδα λείπει (στο μαγαζί βγαίνει αντικαταστάτης). */
'use strict';
const CR1={fam:['Μια μέρα με τους δικούς του','Τραπέζι, βόλτα, ύπνος στο παλιό δωμάτιο',0,8,4],mas:['Μασάζ και καλό ξενοδοχείο','Δύο νύχτες ύπνος, χωρίς τηλέφωνο',500,12,2],voc:['Φωνίατρος και μέρες σιωπής','Θεραπεία για τη φωνή, ανάμεσα στις βραδιές',1200,18,5],spa:['Διήμερο σε σπα','Δευτέρα και Τρίτη, πριν ανοίξει το μαγαζί',2800,28,8],isl:['Τρεις μέρες σε νησί με φίλους','Σκάφος, ψάρι και κανένα πρόγραμμα',4200,35,12]},
CRW={gym:['Γυμναστής','Αντοχή για τη σκηνή',180,3],chf:['Μάγειρας στο σπίτι','Ζεστό φαγητό και μετά τις βραδιές',240,4],drv:['Οδηγός και βοηθός','Δεν οδηγεί, δεν κουβαλάει, δεν περιμένει',300,5],phy:['Φυσικοθεραπευτής και διατροφή','Μαζί σε κάθε βραδιά',650,8]},
/* πόσο δίνει η άδεια, ανά διάρκεια σε εβδομάδες */
CRO=[0,40,70],
crM=id=>{const m=S.M[id];return m.cr_=m.cr_||{w:{},l:{}}},crF=id=>1+S.A[id].fg/60,crP=(id,v)=>rn2(v*crF(id)),
crWk=id=>Object.keys(crM(id).w).reduce((s,k)=>s+(CRW[k]?crP(id,CRW[k][2]):0),0),
/* πόσες εβδομάδες μένουν μέχρι να ξαναγίνει */
crW=(id,k)=>Math.max(0,(crM(id).l[k]??-99)+(CR1[k]?CR1[k][4]:10)-S.t),
crRz=id=>rzA(id).filter(r=>r.t0<=S.t+2),
crSub=(id,w)=>rn2(crRz(id).reduce((s,r)=>s+r.f*r.n*.45,0)*w+crP(id,500)*w),
crTour=(id,w)=>S.tv.some(T=>T.a===id&&(T.sh||[]).some(s=>!doneT(s)&&s.st!=null&&s.t>S.t&&s.t<=S.t+w)&&T.st!=='draft'),
crOff=id=>!!S.M[id]&&(S.M[id].off||-1)>=S.t;
function crDo(id,k){const m=S.M[id],c=CR1[k],p=crP(id,c[2]);if(!m||crW(id,k)||S.cash<p)return 0;pay('oth',-p,id);m.en=cl(m.en+c[3]);crM(id).l[k]=S.t;rel(id,1);note(id,c[0]);return 1}
function crGo(id,w){const m=S.M[id],p=crSub(id,w);if(!m||crOff(id)||crW(id,'off')||crTour(id,w)||S.cash<p)return 0;pay('oth',-p,id);m.off=S.t+w;m.ofg=CRO[w]/w;crM(id).l.off=S.t+w;rel(id,3*w);note(id,w>1?'Δύο εβδομάδες άδεια':'Μία εβδομάδα άδεια');return 1}
/* κάθε εβδομάδα, από το mineWk */
function careWk(id){const m=S.M[id],c=crM(id);for(const k in c.w){const p=crP(id,CRW[k][2]);if(S.cash<p){delete c.w[k];line(id,`Σταμάτησε: ${CRW[k][0].toLowerCase()}. Δεν έφταναν τα λεφτά`,'down','care',id);continue}pay('oth',-p,id);m.en=cl(m.en+CRW[k][3])}
 if(crOff(id)){m.en=cl(m.en+(m.ofg||35));if(m.off===S.t)line(id,`Γύρισε από την άδεια. Ενέργεια ${Math.round(m.en)}`,'up','care',id)}
 if(c.au&&m.en<42){const k=['fam','spa','voc','mas'].find(k=>!crW(id,k)&&S.cash>crP(id,CR1[k][2])*2);if(k&&crDo(id,k))line(id,`${CR1[k][0]}. Ενέργεια ${Math.round(m.en)}`,'up','care',id)}}
/* μόλις διαλέξεις κάτι εδώ, η απόφαση «έχει εξαντληθεί» έκλεισε και δεν ξανάρχεται για 8 εβδομάδες */
const crOk=id=>{const n=S.ev.length;S.ev=S.ev.filter(e=>!(e.k==='tired'&&e.a===id));S.M[id].tq=S.t;if(S.ev.length===n)return'';U.st=U.st.filter(x=>x.v!=='ev');return' Το θέμα λύθηκε.'};
/* ---------- η σελίδα ---------- */
V.care=id=>{const m=S.M[id];if(!m)return none('Ξεκούραση','Δεν είναι πια στην εταιρεία.');U.era=colOf(id);const a=AR[id],c=crM(id),R_=rzA(id).filter(r=>r.d&&r.d.length>1),off=crOff(id),
 row=(k,n,s,p,e,act,dis,on)=>`<button class="r ${on?'on':''}" style="padding:12px 14px" data-a="${act}"${dis?' disabled':''}${on!=null?` aria-pressed="${!!on}"`:''}><span></span><span class="mn"><b>${n}</b><small>${s}</small></span><span class="n">${p?eurS(p):'Δωρεάν'}<small>${e}</small></span></button>`;
 return bar('Ξεκούραση και φροντίδα')+`<div class="st" style="padding-top:12px"><div class="c"><div style="display:flex;gap:12px;align-items:center">${fc(id)}<span class="mn"><b>${esx(a.n)}</b><small>${off?`Σε άδεια, γυρίζει σε ${wks(Math.max(1,m.off-S.t+1))}`:m.en<30?'Έχει εξαντληθεί':m.en<50?'Κουράζεται':'Είναι σε καλή κατάσταση'}</small></span></div>${met('Ενέργεια',m.en,m.en<30?'':'k')}<small>Κάτω από 35 πέφτει η ποιότητα. Τα live συνεχίζουν κανονικά.</small></div>
 <h2>Μία φορά</h2><div class="st g8" style="padding:0">${Object.entries(CR1).map(([k,x])=>{const w=crW(id,k),p=crP(id,x[2]);return row(k,x[0],w?`Ξανά σε ${wks(w)}`:x[1],p,'+'+x[3],`cr1|${id}|${k}`,w||S.cash<p||m.en>96)}).join('')}</div>
 <button class="r ${c.au?'on':''}" style="padding:12px 14px" data-a="cra|${id}" aria-pressed="${!!c.au}"><span></span><span class="mn"><b>Να γίνεται μόνο του</b><small>Όταν η ενέργεια πέφτει κάτω από 42, κλείνει ό,τι είναι διαθέσιμο</small></span><span class="n">${c.au?'Ναι':'Όχι'}</span></button>
 <h2>Μόνιμη βοήθεια</h2><div class="st g8" style="padding:0">${Object.entries(CRW).map(([k,x])=>row(k,x[0],x[1],crP(id,x[2]),`+${String(x[3]).replace('.',',')} την εβδ.`,`crw|${id}|${k}`,!c.w[k]&&S.cash<crP(id,x[2])*4,!!c.w[k])).join('')}</div>${crWk(id)?`<small>Πληρώνεις ${eur(crWk(id))} την εβδομάδα. Πάτα ξανά για να σταματήσει.</small>`:''}
 <h2>Άδεια με αντικαταστάτη</h2><small>${crRz(id).length?'Στο μαγαζί βγαίνει άλλος και τον πληρώνεις εσύ. Χάνεις την αμοιβή, κρατάς τη θέση.':'Φεύγει από την πόλη. Οι μικρές εμφανίσεις σταματάνε για λίγο.'}</small><div class="st g8" style="padding:0">${[1,2].map(w=>{const x=crW(id,'off'),t=crTour(id,w),p=crSub(id,w);return row(w,w>1?'Δύο εβδομάδες':'Μία εβδομάδα',off?'Λείπει ήδη':t?'Έχει συναυλία σε αυτές τις μέρες':x?`Ξανά σε ${wks(x)}`:'Μακριά από όλα',p,'+'+CRO[w],`cro|${id}|${w}`,off||t||x||S.cash<p)}).join('')}</div>
 ${R_.length?`<h2>Λιγότερες βραδιές</h2><div class="st g8" style="padding:0">${R_.map(r=>`<button class="r" style="padding:12px 14px" data-a="crc|${id}|${r.id}"><span></span><span class="mn"><b>${esx(VEN[r.v].n)}: από ${r.d.length} σε ${r.d.length-1}</b><small>Κρατάει τη θέση, χάνει μία αμοιβή. Στο μαγαζί δεν θα αρέσει πολύ</small></span><span class="n">−${eurS(r.f)}<small>την εβδ.</small></span></button>`).join('')}</div>`:''}</div>`};
A.cr1=(id,k)=>{const o=S.M[id].en;if(crDo(id,k)){const x=crOk(id);save();draw(1);toast(`Ενέργεια από ${Math.round(o)} στο ${Math.round(S.M[id].en)}.${x}`)}};
A.crw=(id,k)=>{const w=crM(id).w;let x='';if(w[k])delete w[k];else{w[k]=1;x=crOk(id)}save();draw(1);if(x)toast(`${CRW[k][0]}: ξεκινάει από αυτή την εβδομάδα.${x}`)};
A.cra=id=>{const c=crM(id);c.au=c.au?0:1;const x=c.au?crOk(id):'';save();draw(1);if(x)toast('Από εδώ και πέρα γίνεται μόνο του.'+x)};
A.cro=(id,w)=>{if(crGo(id,+w)){const x=crOk(id);save();draw(1);toast('Έφυγε για άδεια.'+x)}};
A.crc=(id,i)=>{const r=S.rz.find(r=>r.id===+i);if(!r||r.d.length<2)return;vCut(r);r.sa=cl(r.sa-7);rel(id,2);const x=crOk(id);save();draw(1);toast(`Τώρα ${r.d.length===1?'μία βραδιά':r.d.length+' βραδιές'} την εβδομάδα.${x}`)};
