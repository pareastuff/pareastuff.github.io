/* Το Σουξέ, δόση 22: δύο μεγάλα ονόματα στην ίδια μαρκίζα. Σπάνιο, είναι είδηση, και δύσκολο όταν λένε το ίδιο είδος.
   Μετράνε μόνο δύο πράγματα: πόσο κοντά είναι τα είδη τους, και ο επαγγελματισμός (st.wk) του καθενός.
   S.du=[{v,k,a,b,me δικό μου,tm όροι,t,n πόσο είδηση είναι,x τελείωσε}]. Όροι tm: n όνομα πρώτο, c ποιος κλείνει, m λεφτά ('a','b','e' ίσα ή εναλλάξ), d ντουέτο 0/1. a πάντα στη θέση 0, b στη θέση 1. */
'use strict';
const duG=(a,b)=>{const x=AR[a].g,y=AR[b].g;return x[0]===y[0]?2:x.some(g=>y.includes(g))?1:0},duW=a=>AR[a].st.wk,
/* πόσο το θέλει ο i όταν απέναντι είναι ο j. s: 'a' ή 'b' */
duU=(i,j,s,tm)=>{const w=duW(i),o=s==='a'?'b':'a',z=(70-w)*.22;let u=57-[0,12,26][duG(i,j)]+(w-55)*.85;u+=tm.n===s?7:tm.n===o?-9-Math.max(0,z):-1;u+=tm.c===s?5:tm.c===o?-6-Math.max(0,z*.7):0;u+=tm.m===s?6:tm.m===o?-15:0;u+=tm.d?(w>66?5:duG(i,j)===2?-6:1):0;return cl(u+(S.M[i]?(S.M[i].rel-50)*.12:0),0,100)},
DU0={n:'e',c:'e',m:'e',d:0},duMn=(a,b,tm)=>Math.min(duU(a,b,'a',tm),duU(b,a,'b',tm)),
duSay=(a,b)=>{let m=0;for(const n of'abe')for(const c of'abe')for(const q of'abe')for(const d of[0,1])m=Math.max(m,duMn(a,b,{n,c,m:q,d}));return m>=70?['Γίνεται',3]:m>=56?['Δύσκολο',2]:m>=46?['Πολύ δύσκολο',1]:['Σχεδόν αδύνατο',0]},
/* πόσο είδηση είναι ακόμα: λιγότερο αν το είδαμε πρόσφατα ή αν έχει γίνει κι άλλο φέτος */
duN=(a,b)=>{const L=S.du||[],p=L.some(d=>S.t-d.t<156&&[d.a,d.b].includes(a)&&[d.a,d.b].includes(b)),y=L.filter(d=>S.t-d.t<48).length;return p?0:y>1?.45:y?.75:1},
duAt=(v,k)=>(S.du||[]).find(d=>!d.x&&d.v===v.id&&d.k===k),
/* [γέμισμα, αμοιβή] για μια δική μου συμφωνία */
duB=(v,r)=>{const d=r.du&&(S.du||[]).find(x=>x.id===r.du);return!d||d.x?[0,0]:[d.n*Math.max(3,17-r.h.length*.5),0]},
duF=(v,a,p,n)=>rn2(Math.min(VTOP[v.k],vFe(v,a,p,vDays(v))*(1+.18*n))),
duV=k0=>VEN.filter(v=>v.k==='ken'&&v.cap>=1500&&(vWin(v)||vOpn(v)&&vEnd(v)-S.t>7)).map(v=>{const k=vWin(v)?vNk(v):vCurK(v);return{v,k,fr:vFr(v,k)}}),
/* η εταιρεία του άλλου θέλει και αυτή κάτι */
duL=b=>{const l=S.A[b].l;return S.M[b]||!l||l==='x'||!LBL[l]?0:l},duC=(v,b)=>duL(b)?rn2(vFe(v,b,1,vDays(v))*v.nn*2.2):0;
function duNews(d){const v=VEN[d.v],A=AR[d.a],B=AR[d.b],o=(S.du||[]).some(x=>x!==d&&x.no&&[x.a,x.b].includes(d.a)&&[x.a,x.b].includes(d.b)),t=d.n<.1?`${A.n} και ${B.n} ξανά μαζί στο ${v.n}`:`${A.n} και ${B.n} μαζί στο ${v.n}`;addN('g',t,d.a);S.A[d.a].fg=cl(S.A[d.a].fg+.8*d.n);S.A[d.b].fg=cl(S.A[d.b].fg+.8*d.n);
 for(const[u,x]of[['trapezi_proto',`${A.n} και ${B.n} στην ίδια πίστα. Πήρα τηλέφωνο για τραπέζι και γελούσαν.`],['marina_apo_to_peristeri',duG(d.a,d.b)===2?'Αυτοί οι δύο; Στην ίδια μαρκίζα; Δεν το πιστεύω μέχρι να το δω.':'Δεν το περίμενα ποτέ, και τώρα δεν θέλω τίποτα άλλο.'],['to_ksero_apo_mesa',`Ποιος γράφεται πρώτος στο ${v.n}; Αυτό θέλω να μάθω.`]].slice(0,d.n>.5?3:1))S.fd.unshift({t:S.t,u,x,a:R.c(.5)?d.a:d.b,l:Math.round(10**(3.2+R.n()*.8))})}
/* κλείνει: δικοί μου με vBook, ξένοι μέσα στο S.np */
function duMk(v,k,a,b,tm,me,f){S.du=S.du||[];const d={id:S.tn++,v:v.id,k,a,b,me:me?1:0,tm,t:S.t,n:duN(a,b)},P=S.np[v.id],D=vDays(v);for(const[i,p]of[[a,0],[b,1]]){if(S.M[i]){const r=vBook(v,i,p,v.nn,f?f[p]:duF(v,i,p,d.n),{k,d:D,q:1});r.du=d.id}else{for(const Q of Object.values(S.np))for(const K of['L','N'])if(Q[K]&&(K==='L'?Q.k:Q.nk)===k)Q[K]=Q[K].filter(e=>e.a!==i);if(P.k===k)P.L.push({a:i,p,d:D});else{if(P.nk!==k){P.nk=k;P.N=[]}P.N.push({a:i,p,d:D})}}}
 S.du.unshift(d);if(S.du.length>30)S.du.length=30;duNews(d);if(me)for(const i of[a,b])if(S.M[i]){S.M[i].hp=cl(S.M[i].hp+14*d.n);if(d.n)for(const s of S.my.filter(s=>s.a===i&&s.s==='out'&&S.t-s.t0>8).sort((x,y)=>(y.tG||0)-(x.tG||0)).slice(0,3))s.vi=[S.t,1.3+d.n*1.1];note(i,`${v.n}, μαζί με ${tN(AR[i===a?b:a])}`)}return d}
/* κάθε χειμώνα, το πολύ ένα τέτοιο ζευγάρι από την υπόλοιπη αγορά */
function duMkt(){const W=VEN.filter(v=>v.k==='ken'&&v.cap>=1700&&v.se==='w'&&vWin(v));if(!W.length)return;const k=vNk(W[0]);if(!S.dun||S.dun.k!==k)S.dun={k,t:S.t+R.i(1,3),go:R.c(.62)};if(!S.dun.go||S.t<S.dun.t)return;S.dun.go=0;if(S.du.some(d=>S.t-d.t<30))return;
 const V=W.filter(v=>!rzV(v,k).some(r=>r.p<2)),us=new Set(S.rz.filter(r=>!r.x).map(r=>r.a));if(!V.length)return;const v=[...V].sort((a,b)=>b.cap-a.cap)[R.i(0,Math.min(2,V.length-1))],G=vPool().filter(a=>S.A[a.id].fg>=PB&&!us.has(a.id)&&vPf(v,a.id,k)>-2),C=[];for(const a of G)for(const b of G)if(a!==b&&(v.mix||duG(a.id,b.id))&&S.A[a.id].fg>=S.A[b.id].fg&&duN(a.id,b.id)>.4&&duMn(a.id,b.id,DU0)>=54)C.push([a.id,b.id]);if(!C.length)return;const[a,b]=R.p(C),P=S.np[v.id];if(P.nk!==k){P.nk=k;P.N=[]}P.N=P.N.filter(e=>e.p>1);duMk(v,k,a,b,DU0,0)}
/* μέσα στη σεζόν: οι λιγότερο επαγγελματίες τσακώνονται */
function duWk(){S.du=S.du||[];duMkt();for(const d of S.du){if(d.x)continue;const v=VEN[d.v];if(S.t>vRg(v,d.k)[1]){d.x=1;const r=S.rz.find(r=>r.du===d.id);if(r&&r.h.length>8)line(r.a,`${v.n}: η σεζόν με ${tN(AR[d.a===r.a?d.b:d.a])} τελείωσε χωρίς να φύγει κανείς`,'win','ven',v.id);continue}
  const L=vPr(v,d.k),A=L.find(e=>e.a===d.a),B=L.find(e=>e.a===d.b);if(S.t<vRg(v,d.k)[0])continue;if(!A||!B){d.x=1;continue}
  const w=Math.min(duW(d.a),duW(d.b)),lo=duW(d.a)<=duW(d.b)?d.a:d.b,p=cl((82-w)*.0016*(1+duG(d.a,d.b)*.45)*(d.tm.n==='e'?.8:1.15),.002,.09);d.w=(d.w||0)+1;if(d.w<3||S.t-(d.fi||-99)<6||!R.c(p))continue;d.fi=S.t;const mi=S.M[lo]?lo:S.M[d.a]?d.a:S.M[d.b]?d.b:0;
  if(w>=72){if(mi)line(mi,`${v.n}: διαφώνησαν για τα φώτα, το έλυσαν στο καμαρίνι σε πέντε λεπτά`,'ok','ven',v.id);continue}
  if(mi)push('dufi',{a:mi,x:d.id,y:lo,z:R.i(0,2)});else if(R.c(.3)){const P=S.np[v.id];P.L=P.L.filter(e=>e.a!==lo);d.x=1;addN('g',`${v.n}: ${oi(AR[lo])} ${AR[lo].n} ${vb(AR[lo],'έφυγε','έφυγαν')} στη μέση της σεζόν`,lo)}}}
const duE=e=>(S.du||[]).find(d=>d.id===e.x&&!d.x),duQt=(d,i)=>{const L=vPr(VEN[d.v],d.k).find(e=>e.a===i),r=L&&L.r;if(r){r.x=1;r.rn=1;r.t1=S.t}else{const P=S.np[d.v];P.L=P.L.filter(e=>e.a!==i);P.fr=S.t}d.x=1;addN('g',`${VEN[d.v].n}: ${oi(AR[i])} ${AR[i].n} ${vb(AR[i],'έφυγε','έφυγαν')} από το σχήμα της χρονιάς`,i)};
Object.assign(EV,{dufi:{r:'li',w:1,big:1,ok:e=>duE(e)&&AR[e.y],t:e=>`${VEN[duE(e).v].n}: καβγάς για ${['τη σειρά','τα φώτα','το ποιος κλείνει'][e.z]}`,p:e=>{const d=duE(e),o=d.a===e.y?d.b:d.a;return`${Oi(AR[e.y])} ${AR[e.y].n} ${vb(AR[e.y],'λέει','λένε')} ότι ${['το πρόγραμμα κόβει το δικό '+tuP(AR[e.y])+' κομμάτι','στο δικό '+tuP(AR[e.y])+' μέρος τα φώτα είναι μισά','κάθε βράδυ το τέλος πάει αλλού'][e.z]}. Απέναντι είναι ${oi(AR[o])} ${AR[o].n}. Το έχει ήδη μάθει η Plaza.`},o:e=>{const d=duE(e),i=e.y,o=d.a===i?d.b:d.a,rl=(a,x)=>{if(S.M[a])rel(a,x)};return[
 ['Κάθισέ τους στο ίδιο τραπέζι','Πιάνει όσο πιο επαγγελματίες είναι',()=>{const q=(duW(i)+duW(o))/2+sq('li')*.2;if(R.n()*100<q){rl(i,3);rl(o,3);return say('Βγήκαν μαζί από το καμαρίνι. Το ίδιο βράδυ είπαν και ένα τραγούδι παραπάνω.')}if(duW(i)<50&&R.c(.45)){duQt(d,i);return say('Σηκώθηκε και έφυγε. Και από το τραπέζι, και από το μαγαζί.')}rl(i,-4);rl(o,-2);return say('Δεν μιλιούνται, αλλά βγαίνουν στη σκηνή στην ώρα τους.')}],
 [`Δώσε δίκιο ${sN(AR[i])}`,'Ο άλλος θα το θυμάται',()=>{rl(i,7);rl(o,-8);if(!S.M[o]&&duW(o)<55&&R.c(.35)){duQt(d,o);return say(`${Oi(AR[o])} ${AR[o].n} ${vb(AR[o],'έφυγε','έφυγαν')} την ίδια εβδομάδα.`)}return say('Η αλλαγή έγινε από το επόμενο βράδυ.')}],
 ['Τα συμφωνημένα ισχύουν','Κανένας δεν παίρνει τίποτα παραπάνω',()=>{rl(i,-6);if(duW(i)<55&&R.c(.3)){duQt(d,i);return say('Το πήρε προσωπικά. Έφυγε από το σχήμα.')}return say('Γκρίνιαξε, και βγήκε κανονικά.')}]]},b:0,d:2}});
{const f=soulWk;soulWk=function(){f();duWk()}}
