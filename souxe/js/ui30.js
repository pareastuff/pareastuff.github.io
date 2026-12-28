/* Το Σουξέ, δόση 29: η Eurovision σου μιλάει. Αποφάσεις που σταματάνε τον χρόνο, κάρτα στο Γραφείο, και καμία συμφωνία χωρίς εσένα. Το τραπέζι με την τηλεόραση είναι στο eu-mt.js.
   S.euk={y χρονιά, τι:1} τι έχει ήδη ειπωθεί φέτος. S.euS πότε σταμάτησε ο χρόνος για αυτήν. */
'use strict';
PFX.eutv='a/M20';
const E30=()=>euReady()&&S&&S.eu&&S.eu.e||null,me30=()=>{const E=E30();return E&&E.w&&E.w.me&&S.M[E.w.a]&&euS()?E:null},
/* δεν προχωράει ο χρόνος όσο η τηλεόραση περιμένει απάντηση την τελευταία εβδομάδα */
euG30=()=>{const E=me30();return!!(E&&E.st===3&&S.t>=E.c.deal)};
const eo30=()=>say('Εντάξει, αργότερα.');
Object.assign(EV,{
 euo:{r:'le',w:3,big:1,ok:e=>!E30()||E30().st===0,t:()=>'Στέλνουμε τραγούδι στο Sing for Greece;',p:e=>`Όποιος το κερδίσει, πάει Eurovision. Έχεις τραγούδι που μετράει, και οι υποβολές κλείνουν ${wkN(e.x)}.`,o:()=>[['Δες τι μπορείς να στείλεις','Ως τρία τραγούδια, ένα από κάθε καλλιτέχνη','go:euro'],['Όχι φέτος','',()=>say('Του χρόνου πάλι.')]],b:1,d:1},
 eun:{r:'le',w:6,big:1,ok:e=>{const E=E30();return!!E&&E.st===2&&E.nl[e.x]==null&&!!S.M[e.a]},t:e=>`Το «${e.q}» πέρασε στον ελληνικό τελικό`,p:e=>`Ο τελικός είναι ${wkN(e.y)}, με δέκα τραγούδια. Πώς θα βγει στη σκηνή;`,o:e=>[['Κανονική παραγωγή, 16.000 €','Φώτα, σκηνικό, χορευτές',2],['Με χορευτές, 5.000 €','Κάτι να κοιτάς',1],['Θα το συζητάνε, 45.000 €','Το πιο δυνατό που γίνεται',3],['Λιτά, μόνο φωνή','Δεν κοστίζει τίποτα',0]].map(x=>[x[0],x[1],()=>{const E=E30(),c=[0,5e3,16e3,45e3][x[2]];if(E)E.nl[e.x]=S.cash<c?0:x[2];return say(S.cash<c?'Δεν έφταναν τα λεφτά. Θα βγει λιτά.':'Ξεκίνησαν οι πρόβες.')}]),b:0,d:3},
 euv:{r:'le',w:2,big:1,ok:e=>{const E=E30();return!!E&&E.st===3&&!!E.un},t:()=>'Απόψε ο ελληνικός τελικός',p:e=>`Δέκα τραγούδια, και το «${e.q}» είναι ένα από αυτά. Οι βαθμοί βγαίνουν ζωντανά.`,o:()=>[['Πάμε να δούμε','','go:euro'],['Θα τον δω αργότερα','',eo30]],b:0,d:1},
 eum:{r:'le',w:3,big:1,ok:()=>{const E=me30();return!!E&&E.st===3},t:e=>`Η τηλεόραση σε περιμένει για το «${e.q}»`,p:e=>`Πάτε Eurovision. Η Βάσω Καλογρίδη θέλει να συμφωνήσετε ποιος στήνει τη σκηνή, ποιος πληρώνει και τι ζητάει ο καθένας. Ως ${wkN(e.x)}.`,o:()=>[['Κάτσε στο τραπέζι','Διαπραγμάτευση, ως τρεις προτάσεις','go:eumt'],['Σε λίγο','Δεν υπογράφουν τίποτα χωρίς εσένα',eo30]],b:0,d:1},
 eus:{r:'im',w:3,big:1,ok:e=>{const E=me30();return!!E&&E.st===4&&S.t<=E.c.lock},t:()=>'Η τηλεόραση σου δείχνει τη σκηνή',p:e=>e.q,o:e=>{const f=(w,y)=>()=>{const r=euRed(w);return say(r?y+' '+euPkT(E30().pk):'Είπαν ότι έχουν ήδη παραγγείλει. Μένει όπως είναι.')};return[['Μου αρέσει, προχωράμε','Το εκτιμούν',()=>{S.eu.tv=cl(S.eu.tv+2);return say('Έφυγε η παραγγελία για το σκηνικό.')}],['Όχι αυτή η ιδέα','Να φέρουν κάτι άλλο. Μπορεί και να αρνηθούν',f('con','Ξενύχτησαν και έφεραν άλλο.')],['Αλλάξτε μόνο το ρούχο','',f('lk','Άλλαξε.')]]},b:0,d:0},
 euk:{r:'le',w:2,big:1,ok:e=>{const E=me30();return!!E&&!!E.cr[e.x]&&E.cr[e.x].o<0},t:e=>`Eurovision: ${e.q}`,p:e=>{const E=E30(),c=E&&E.cr[e.x];return c?euCrX(c).p:''},o:e=>{const E=E30(),x=E&&E.cr[e.x];if(!x)return[['Εντάξει','',eo30]];return euCrX(x).o.map((o,j)=>[o.t+(euCrC(o)?`, ${eur(euCrC(o))}`:''),o.risk?'Μπορεί και να μη βγει':'',()=>{x.tx=euCrD(e.x,j);return say(x.tx)}])},b:0,d:1},
 eur5:{r:'le',w:1,big:1,ok:()=>{const E=me30();return!!E&&E.st===5},t:()=>'Άρχισαν οι πρόβες της Eurovision',p:e=>`Είστε ήδη εκεί: ${e.q}. Οκτώ μέρες για φωνή, χορό, κάμερα και ξεκούραση. Τις μοιράζεις εσύ.`,o:()=>[['Πάμε στις πρόβες','','go:euro'],['Ας τις κανονίσουν μόνοι τους','',eo30]],b:0,d:1},
 eug6:{r:'le',w:3,big:1,ok:()=>{const E=E30();return!!E&&E.st===6&&!!E.un},t:()=>'Απόψε η Eurovision',p:e=>`Όλη η Ευρώπη βλέπει το «${e.q}». Ημιτελικοί, τελικός, και μετά οι βαθμοί ένας ένας.`,o:()=>[['Άναψε την τηλεόραση','','go:euro'],['Αργότερα','',eo30]],b:0,d:1}});
function euEvW(){const y=euY();if(!S.euk||S.euk.y!==y)S.euk={y};const K=S.euk,c=euCal(y),E=E30(),ps=(f,k,o)=>{if(f&&K[f])return;if(f)K[f]=1;S.euS=S.t;push(k,o)};
 if(!K.op&&S.t>c.open&&S.t<c.sub&&(!E||E.y===y&&E.st===0&&!E.sub.length)){const L=S.my.filter(s=>S.M[s.a]&&(s.s==='ok'||s.s==='set'||s.s==='out'&&s.t0>=c.open-4)).sort((a,b)=>b.fq-a.fq);if(L.length&&L[0].fq>54)ps('op','euo',{a:L[0].a,x:c.sub})}
 /* όποιος εκπροσωπεί τη χώρα και ήρθε σε εσένα μετά τον ελληνικό */
 if(!E){const h=S.eu.h.find(h=>h.y===yr());if(h&&h.pl==null&&!h.me&&S.M[h.a]&&S.t<euCal(yr()).lock-1&&typeof document!=='undefined')euLoad().then(()=>{if(!S.eu.e)euNew();if(euAdopt()){euEvW();save();draw(1)}}).catch(()=>{});return}
 euAdopt();
 if(E.st===2)for(const x of E.fn)if(x.me&&S.M[x.a]&&E.nl[x.sid]==null)ps('n'+x.sid,'eun',{a:x.a,x:x.sid,q:x.t,y:E.c.nf});
 if(E.st===3&&E.un){const x=E.fn.find(x=>x.me&&S.M[x.a]);if(x)ps('v','euv',{a:x.a,q:x.t})}
 const M=me30();if(!M)return;const a=M.w.a,q=M.w.t;
 if(M.st===3&&!M.un)ps('m','eum',{a,q,x:M.c.deal});
 if(M.st===4&&M.dl&&M.dl.k<2&&S.t>(M.sg||S.t-1)&&S.t<M.c.lock)ps('s','eus',{a,q:euPkT(M.pk)});
 M.cr.forEach((x,i)=>{if(x.o<0)ps('c'+x.i,'euk',{a,x:i,q:euCrX(x).t.toLowerCase()})});
 if(M.st===5)ps('5','eur5',{a,q:M.ci});
 if(M.st===6&&M.un)ps('6','eug6',{a,q})}
{const f=euWeek;euWeek=function(){f();euEvW()}}
{const w=k=>{const f=A[k];A[k]=(...x)=>{if(euG30()){U.st=[];go('eumt');return toast('Πρώτα η συμφωνία με την τηλεόραση. Λήγει σήμερα.')}return f(...x)}};w('wk');w('mo');w('wkf')}
/* ---------- η κάρτα στο Γραφείο, όσο τρέχει η χρονιά σου ---------- */
const euC30=()=>{const E=E30();if(!E)return'';const F=E.fn&&E.fn.find(x=>x.me&&S.M[x.a]),M=me30(),X=(b_,s,go,l,a)=>`<button class="eu30" data-a="${go}"><svg viewBox="0 0 350 130" preserveAspectRatio="xMaxYMid slice" aria-hidden="true"><path d="M0 0H350V130H0z" fill="#1a1440"/><circle cx="292" cy="76" r="74" fill="#d6336c"/><circle cx="292" cy="76" r="52" fill="#f2c14e" opacity=".55"/></svg><img src="${aImg(a)}" alt=""><span><small>Eurovision ${E.y}</small><b class="big">${b_}</b><small>${s}</small><i>${l}</i></span></button>`;
 if(E.un&&(E.st===3&&F||E.st===6&&M))return E.st===3?X('Ο ελληνικός τελικός έγινε','Κανείς δεν σου είπε ακόμα ποιος κέρδισε','go|euro','Δες τη βραδιά',F.a):X('Η Ευρώπη ψήφισε','Οι βαθμοί σε περιμένουν','go|euro','Άναψε την τηλεόραση',M.w.a);
 if(E.st===2&&F)return X(`«${esx(F.t)}» στον τελικό`,`Ο ελληνικός τελικός: ${wkN(E.c.nf)}`,'go|euro',E.nl[F.sid]==null?'Διάλεξε εμφάνιση':'Οι δέκα',F.a);if(!M||M.st>5)return'';
 if(M.st===3)return X('Σε περιμένει η τηλεόραση',`Συμφωνία ως ${wkN(M.c.deal)}`,'go|eumt','Κάτσε στο τραπέζι',M.w.a);
 if(M.st===4)return X(`Πάτε με το «${esx(M.w.t)}»`,S.t>M.c.lock?`Η σκηνή κλείδωσε. Πρόβες ${wkN(M.c.reh)}`:`Αλλαγές στη σκηνή ως ${wkN(M.c.lock)}`,'go|euro',M.dl&&M.dl.k&&S.t<=M.c.lock?'Στήσε τη σκηνή':'Δες τη σκηνή',M.w.a);
 return X('Πρόβες, και σε λίγο η βραδιά',`Διαγωνισμός ${wkN(M.c.go)}`,'go|euro','Πήγαινε στις πρόβες',M.w.a)};
{const f=V.of;V.of=()=>{const x=euC30(),h=f();return x?h.replace(/<div class="eucw">[\s\S]*?<\/button><\/div>/,'').replace('<main class="st">',m=>m+x):h};V.of.nav=f.nav;V.of.ft=f.ft}
HX.eumt=['Στο τραπέζι με την τηλεόραση','Eurovision',['Λες ποιος στήνει τη σκηνή, τι άλλο θέλεις και τι δίνεις. Η μπάρα δείχνει πώς το βλέπουν πριν προτείνεις.','Έχεις τρεις προτάσεις. Μετά την τρίτη σου λένε την τελευταία τους λέξη, και τη δέχεσαι ή τα αφήνεις όλα σε εκείνους.','Όσο καλύτερη η σχέση σας από προηγούμενες χρονιές, τόσο περισσότερα δέχονται.']];HXS.eumt='eumt';
/* ---------- το επόμενο βήμα φεύγει μόλις γίνει, και λέει τι έγινε ---------- */
const nk30=k=>k?k[0]+(k[0]==='rl'||k[0]==='rc'?k[1]:''):'',nh30=(a,k,w)=>{const H=S.nxh=S.nxh||{};for(const i in H)if(H[i]<=S.t)delete H[i];H[a+'|'+k]=S.t+w};
{const f=A.aay;A.aay=()=>{const o=U.aa&&{...U.aa};f();if(!o||U.aa||!S.M[o.id])return;nh30(o.id,nk30([o.k,o.s]),{wr:4,rc:6,rl:12,vn:8,rs:5}[o.k]||5);(S.nxd=S.nxd||{})[o.id]=[S.t,{wr:'Παραγγέλθηκε τραγούδι',rc:'Μπήκε στο στούντιο',rl:'Κλείστηκε η κυκλοφορία',vn:'Κλείστηκε το μαγαζί',rs:'Κανονίστηκε η ξεκούραση'}[o.k]];save();draw(1)}}
A.nxh=(a,k)=>{nh30(a,k,6);save();draw(1);toast('Θα σου το ξαναπώ σε λίγες εβδομάδες.')};
{const f=V.art;V.art=id=>{const h=f(id);if(!S.M[id]||!h.includes('<div class="nx23">'))return h;const N=nx23(id,sg23(id)),k=nk30(kd26(N[3])),d=(S.nxd||{})[id];return h.replace(/<div class="nx23">([\s\S]*?)<\/div>/,(m,x)=>`<div class="nx23">${d&&d[0]===S.t?`<p class="dn30">✓ ${d[1]}</p>`:''}${x}${k?`<button class="nn30" data-a="nxh|${id}|${k}">Όχι τώρα</button>`:''}</div>`)};V.art.nav=f.nav;V.art.ft=f.ft}
/* τελευταίο αρχείο του παιχνιδιού: το πρώτο σχέδιο */
draw();
