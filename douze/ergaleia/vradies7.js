/* ---------- ΕΝΑΡΞΗ, GUEST STAR ΚΑΙ INTERVAL ΣΕ ΚΑΘΕ ΒΡΑΔΙΑ ΤΟΥ ΕΘΝΙΚΟΥ (25/12). Ο τελικός μένει στα S.nf.op και S.nf.guest, όπως ήταν.
   Οι άλλες βραδιές: S.nf.ops[γύρος], S.nf.gss[γύρος], στο 60% της τιμής. S.nf.itv = το interval του τελικού. S.nf.ngt = ανοιχτή καρτέλα.
   Ό,τι παίζει δεύτερη φορά δίνει τη μισή τηλεθέαση. Στη διοργάνωση, h.p.int3 = το δεύτερο interval του τελικού ---------- */
OPN7.splice(1,0,{id:'ewn',t:'Η περσινή νίκη της Eurovision',p:'',c:75,r:7,q:4});
const ngs7=()=>nfRounds(nfFormat()).map((x,i)=>({i,t:x.t,n:x.name,f:x.t==='final'})).filter(x=>!['super','wild'].includes(x.t)),fnt7=()=>(ngs7().find(x=>x.f)||{i:-1}).i,
 ew7=()=>{const x=hofBy(S.year-1);return x&&(x.g||x.a)?{n:x.g||x.a,t:x.t,c:x.c}:null},smw7=()=>{const a=lw7b(),b=ew7();return!!(a&&b&&a.a.name===b.n)},
 ITV7=[['win','Ο περσινός νικητής','Το καινούριο του τραγούδι, λίγο πριν παραδώσει τη σκυτάλη.',30,5,2],['ewn','Η περσινή νίκη της Eurovision','',70,7,4],['tro','Η διαδρομή μας στη Eurovision','Πέντε παλιές συμμετοχές δεμένες σε μία, με εικόνες από κάθε χρονιά.',45,5,4],['sym','Ροκ μπάντα με συμφωνική','Εξήντα μουσικοί και τρεις κιθάρες. Πολύ δυνατό, πολύ καλό.',65,4,6],['bal','Χορευτική ομάδα','Δέκα λεπτά χωρίς ούτε μία λέξη. Κανείς δεν αλλάζει κανάλι.',50,3,5],['sta','Κωμικός μπροστά στις επιτροπές','Λέει όσα σκέφτονται όλοι για τη βραδιά.',18,4,1],['kar','Τραγουδάει όλο το στούντιο','Οι στίχοι στις οθόνες, τα μικρόφωνα κλειστά.',8,3,2],['pre','Δύο παλιοί εκπρόσωποι, ένα ντουέτο','Δεν είχαν βρεθεί ποτέ στην ίδια σκηνή.',40,5,3]].map(([id,t,p,c,r,q])=>({id,t,p,c,r,q})),
 itv7=()=>S&&S.nf&&ITV7.find(o=>o.id===S.nf.itv)||null;
/* τι παίζει σε κάθε βραδιά */
const opAt7=i=>i===fnt7()?op7():OPN7.find(o=>o.id===(S.nf.ops||{})[i])||null,gsAt7=i=>{if(i===fnt7())return guest();const id=(S.nf.gss||{})[i];return id?LIVE.GUEST.find(g=>g.id===id)||gu7(id)||null:null},
 kng7=i=>i===fnt7()?1:.6,prc7=(o,i)=>Math.round(o.c*kng7(i)),
 /* ο περσινός νικητής μας και ο περσινός της Eurovision, όπου κι αν τους έβαλες */
 who7=(k,id)=>k==='g'?(id==='hwn'+(S.year-1)?(smw7()?'win':'ewn'):lw7b()&&id==='ga'+lw7b().a.id?'win':'g'+id):id==='win'?'win':id==='ewn'?'ewn':k+id,
 use7=()=>{const L=[];for(const n of ngs7()){const o=opAt7(n.i),g=gsAt7(n.i);if(o)L.push([n.i,'o',who7('o',o.id),n.n]);if(g)L.push([n.i,'g',who7('g',g.id),n.n]);if(n.f&&itv7())L.push([n.i,'i',who7('i',itv7().id),n.n])}return L},
 /* 0: ίδια βραδιά, άρα όχι. ½: παίζει και άλλη βραδιά νωρίτερα */
 rp7=(k,id,i)=>{const w=who7(k,id),U=use7().filter(u=>u[2]===w&&!(u[0]===i&&u[1]===k));return U.some(u=>u[0]===i)?0:U.some(u=>u[0]<i)?.5:1},
 rt7=i=>{let t=0;const o=opAt7(i),g=gsAt7(i);if(o)t+=o.r*(rp7('o',o.id,i)||.5);if(g)t+=g.r*(rp7('g',g.id,i)||.5);if(i===fnt7()&&itv7())t+=itv7().r*.7*(rp7('i',itv7().id,i)||.5);return t},
 xq7=()=>{let t=itv7()?itv7().q*.6:0;for(const n of ngs7())if(!n.f){const o=opAt7(n.i),g=gsAt7(n.i);t+=(o?o.q*.25:0)+(g?g.q*.3:0)}return t},
 rw7=()=>{const L=[];for(const n of ngs7())if(!n.f){const o=opAt7(n.i),g=gsAt7(n.i);if(o)L.push([`${n.n}: ${opN7(o).toLowerCase()}`,prc7(o,n.i)]);if(g)L.push([`${n.n}: ${g.n}`,prc7(g,n.i)])}if(itv7())L.push(['Interval: '+opN7(itv7()).toLowerCase(),itv7().c]);return L};
/* η ανοιχτή καρτέλα */
const nt7=()=>{const N=ngs7(),x=S.nf.ngt;return x==='itv'?{i:fnt7(),itv:1,n:'Interval'}:N.find(n=>n.i===x)||N[0]},gsC7=()=>S.step==='nfgst'&&!nt7().itv?gsAt7(nt7().i):guest(),
 gset7=v=>{const N=S.nf,i=nt7().i;if(i===fnt7())N.guest=v||null;else N.gss={...N.gss,[i]:v||null};memo.clear();return 2};
const tb7=k=>{const N=[...ngs7().map(n=>[n.i,n.n,k==='o'?opAt7(n.i):gsAt7(n.i)]),...(k==='g'?[['itv','Interval τελικού',itv7()]]:[])];if(N.length<2)return'';const c=nt7();return`<div class="tb77" role="tablist">${N.map(([i,n,o])=>`<button role="tab" aria-selected="${c.itv?i==='itv':i===c.i}" data-a="ngt" data-v="${i}"><strong>${n}</strong><small>${o?(o.n?o.n:opN7(o)):'Τίποτα ακόμα'}</small></button>`).join('')}</div>`};
const nxt7=(k,on,end)=>{const N=[...ngs7().map(n=>n.i),...(k==='g'?['itv']:[])],c=nt7(),j=N.indexOf(c.itv?'itv':c.i),z=N[j+1];if(z==null)return end;return btn('ngt','Μετά: '+(z==='itv'?'το interval':ngs7().find(n=>n.i===z).n),z,'go')};
A.ngt=v=>{S.nf.ngt=v==='itv'?'itv':+v;S.nf.gp=0;return 1};
{const f0=A.ngt;A.ngt=v=>{f0(v);render();scrollTo(0,0);return 1}}
const opL7=(L,k,cur,i)=>{const N=S.nf,kk=cityK(),o0=cur,base=nfCost()-(o0?Math.round(prc7(o0,i)*kk):0),mx=nfCap();return`<div class="pl7 op77">${L.filter(o=>o.id==='win'?!!lw7b():o.id==='ewn'?ew7()&&!smw7():1).map(o=>{const f=Math.round(prc7(o,i)*kk),on=!!cur&&cur.id===o.id,rp=on?1:rp7(k,o.id,i),no=!on&&(base+f>mx||!rp),h=rp7(k,o.id,i)===.5;return`<button data-a="${k==='i'?'it7':'op7'}" data-v="${o.id}" aria-pressed="${on}" ${no?'disabled':''}>${opA7(o)}<strong>${opN7(o)}<em>${eur(f)}</em></strong><span>${!rp?'Παίζει ήδη την ίδια βραδιά.':no?'Δεν φτάνει το ταμείο.':k==='i'&&o.id==='win'?o.p:opP7(o)}</span><small>Τηλεθέαση +${h?String(o.r/2).replace('.',','):o.r}${h?', η μισή, γιατί παίζει και άλλη βραδιά':''}. ${o.q>4?'Ανεβάζει πολύ το σόου':o.q>1?'Ανεβάζει το σόου':'Έχει ρίσκο'}.</small></button>`}).join('')}</div>`};
V.nfopn=()=>{if(S.nf.ngt==='itv')S.nf.ngt=null;const c=nt7(),o0=opAt7(c.i),one=ngs7().length<2,m=nfCap()-nfCost();return hero('Πώς ανοίγει η βραδιά;',`${one?'Τα πρώτα τρία λεπτά του τελικού.':'Διάλεξε έναρξη για κάθε βραδιά. Πριν από τον τελικό όλα κοστίζουν λιγότερο.'} Μένουν ${eur(m)}.`,{bg:HB[1]})+tb7('o')+opL7(OPN7,'o',o0,c.i)+cta(btn('nfb','Πίσω','nfhost'),nxt7('o',o0,btn('gng7','Μετά: guest star','','go')))};
A.op7=v=>{const N=S.nf,i=nt7().i;if(i===fnt7())N.op=N.op===v?null:v;else N.ops={...N.ops,[i]:(N.ops||{})[i]===v?null:v};memo.clear();return 2};
A.it7=v=>{S.nf.itv=S.nf.itv===v?null:v;memo.clear();return 2};
A.gng7=()=>{S.nf.ngt=null;A.nfto('nfgst')};A.gst=v=>gset7(v);
V.nfgst=()=>{const c=nt7(),m=nfCap()-nfCost(),end=btn('nfto','Συνέχεια: οι χορηγοί','nfsp','go');
 if(c.itv)return hero('Interval του τελικού','Όσο ψηφίζει το κοινό και μετράνε οι επιτροπές. Μένουν '+eur(m)+'.',{bg:HB[1]})+tb7('g')+opL7(ITV7,'i',itv7(),c.i)+cta(btn('nfb','Πίσω','nfopn'),end);
 const g0=gsAt7(c.i),L=guests().map(gf8).map(g=>({...g,c:prc7(g,c.i),r:rp7('g',g.id,c.i)===.5?Math.round(g.r/2):g.r}));return`<h1>Ποιος θα είναι ο guest star;</h1><p class="lead">Ένας για κάθε βραδιά, αν θέλεις. Βγαίνει μετά το τελευταίο τραγούδι. Μένουν ${eur(m)}.</p>`+tb7('g')+PG.gst(L)+btn('gm7','Δείξε άλλους','','wide')+cta(btn('nfb','Πίσω','nfopn'),g0?btn('gst','Βγάλε τον καλεσμένο',''):'',nxt7('g',g0,end))};
/* ο βοηθός προτείνει και interval, αν φτάνουν τα χρήματα */
{const a0=AH.nfgst;AH.nfgst=()=>{const r=a0(),s0=r.set;S.nf&&0;return{...r,set(){const g=S.nf.ngt;s0();if(!S.nf.itv){const m=nfCap()-nfCost(),o=ITV7.filter(o=>Math.round(o.c*cityK())<=m*.3&&(o.id==='win'?lw7b():o.id!=='ewn')&&rp7('i',o.id,fnt7())===1)[0];if(o)S.nf.itv=o.id}S.nf.ngt=g;memo.clear()}}}}
/* στη βραδιά */
const itvV7=()=>{const o=itv7();return`<div class="act"><div class="live">${opA7(o,295)}</div><p class="kick">Interval, ψηφίζει το κοινό</p><div class="cap"><h1>${opN7(o)}</h1><p>Στη σκηνή του τελικού</p><small>${o.id==='win'?o.p:opP7(o)}</small></div><p class="note">Οι γραμμές μένουν ανοιχτές ως το τέλος της εμφάνισης.</p></div>`+cta(btn('gstn','Κλείνουν οι γραμμές','','go'))};
A.gstn=()=>{const N=S.nf;if(N.ph==='gst'&&N.r===fnt7()&&itv7())N.ph='itv';else{N.ph='cer';N.k=0}SND.crowd()};
