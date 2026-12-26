/* Το Σουξέ: η αποθήκη. Ό,τι δεν θέλει να βλέπει φεύγει από τις λίστες (s.hd=1) και γυρίζει όποτε θέλει. Στην αγορά το ίδιο κουμπί το κρύβει ώσπου να λήξει.
   Και τα παλιά ανά διάστημα: 6 μήνες, 1 χρόνος, 2, 4, όλα (U.ot). */
'use strict';
const OTL=[[26,'6 μήνες'],[52,'1 χρόνο'],[104,'2 χρόνια'],[208,'4 χρόνια'],[1e9,'όλα']],
/* κρατάει όσα είναι μέσα στο διάστημα και δίνει το κουμπί για το επόμενο. t: πότε βγήκε */
otC=(L,t)=>{let i=U.ot||0;while(i<OTL.length-1&&L.length&&!L.some(x=>S.t-t(x)<=OTL[i][0]))i++;const A_=L.filter(x=>S.t-t(x)<=OTL[i][0]);let j=i+1;while(j<OTL.length-1&&L.filter(x=>S.t-t(x)<=OTL[j][0]).length===A_.length)j++;const n=A_.length<L.length?L.filter(x=>S.t-t(x)<=OTL[j][0]).length-A_.length:0;
 return{L:A_,h:(n?b(`Δείξε ${j===OTL.length-1?'τα υπόλοιπα':OTL[j][1]+' πίσω'}, ${n===1?'ένα ακόμα':n+' ακόμα'}`,'otm|'+j,'o w'):'')+(U.ot?`<small style="text-align:center"><button data-a="otm|0" style="text-decoration:underline;padding:10px">Μόνο οι τελευταίοι 6 μήνες</button></small>`:'')}},
apN=()=>S.my.filter(s=>s.hd),apB=a=>{const n=apN().filter(s=>!a||s.a===a||s.fr===a||s.own===a).length;return n?`<button class="r" data-a="go|apo${a?'|'+a:''}"><span class="fc" style="background:#dfe3f1;display:grid;place-items:center">${ic('co')}</span><span class="mn"><b>Αποθήκη</b><small>${n===1?'Ένα τραγούδι που έκρυψες':n+' τραγούδια που έκρυψες'}</small></span>${ic('go')}</button>`:''},
apX='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" fill="none" stroke="currentColor" stroke-width="2.600" stroke-linecap="round"/></svg>',
/* βάζει το μικρό ✕ δίπλα σε κάθε γραμμή τραγουδιού που κρύβεται */
apW=h=>h.replace(/<button class="r[^"]*" data-a="go\|(?:song|recs)\|(\d+)">[\s\S]*?<\/button>/g,(m,i)=>{const s=sgo(+i);return s&&['demo','ok','mkt'].includes(s.s)?`<div class="rwx">${m}<button class="rx_" data-a="hid|${i}" aria-label="Κρύψε το «${esx(s.t)}»">${apX}</button></div>`:m});
A.otm=i=>{U.ot=+i;draw(1)};
A.hid=i=>{const s=sgo(+i);if(!s)return;s.hd=1;for(const r of S.rl)if(r.s==='draft'&&r.ids.includes(s.id)){r.ids=r.ids.filter(x=>x!==s.id);r.sgl=(r.sgl||[]).filter(x=>x!==s.id)}save();draw(1);toast(s.s==='mkt'?'Δεν θα το ξαναδείς.':'Πήγε στην αποθήκη.')};
A.unh=i=>{const s=sgo(+i);if(!s)return;delete s.hd;save();draw(1);toast('Γύρισε στη λίστα.')};
A.apd=i=>{const s=sgo(+i);if(!s||!['demo','ok','mkt'].includes(s.s))return;if(U.cf!=='a'+i){U.cf='a'+i;return toast('Πάτα ξανά για να σβηστεί για πάντα.')}U.cf='';S.my=S.my.filter(x=>x!==s);save();draw(1);toast('Σβήστηκε.')};
V.apo=a=>{const L=apN().filter(s=>!a||s.a===a||s.fr===a||s.own===a);return bar('Αποθήκη')+`<div class="st" style="padding-top:12px"><p>Ό,τι έκρυψες. Δεν φαίνεται στις λίστες, στα άλμπουμ και στις υπενθυμίσεις. Όσα κυκλοφορούν συνεχίζουν να φέρνουν λεφτά.</p>${L.map(s=>`<div class="c" style="padding:10px;gap:8px">${sRow(s).replace('class="r ','class="r apo_ ')}<div class="row">${b('Φέρ’ το πίσω','unh|'+s.id,'e')}${['demo','ok','mkt'].includes(s.s)?b('Σβήσ’ το','apd|'+s.id,'r'):''}</div></div>`).join('')||'<p>Άδεια. Πάτα το ✕ δίπλα σε ένα τραγούδι και θα έρθει εδώ.</p>'}</div>`};
{const f=V.mu;V.mu=()=>apW(f()).replace(/<\/main>$/,()=>apB('')+'</main>');
const g=V.asg;V.asg=a=>{const h=g(a);return S.M[a]?apW(h).replace(/<\/div>$/,()=>apB(a)+'</div>'):h};V.asg.nav=1;
const s0=V.song;V.song=id=>{const s=sgo(+id),h=s0(id);return s&&!['rec','set','camp','hold'].includes(s.s)?h.replace(/<\/div>$/,()=>(s.hd?b('Φέρ’ το πίσω από την αποθήκη','unh|'+s.id,'o w'):b(s.s==='mkt'?'Δεν το θέλω, κρύψ’ το':'Στην αποθήκη','hid|'+s.id,'o w'))+'</div>'):h};V.song.nav=1}
