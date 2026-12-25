/* ---- Ολοκληρωμένη πρόταση της ομάδας, στην αρχή του φθινοπώρου (24/12, τέταρτη παρτίδα).
   Ο καλλιτεχνικός διευθυντής, ο σκηνογράφος και ο σκηνοθέτης φέρνουν τρεις έτοιμες διοργανώσεις.
   Κατάσταση: S.hs.pp = {n ποια τριάδα, L [προτάσεις], ch ποια πήραμε (-1 από το μηδέν), see 1 αν θέλει να τις δει μία μία}. Πρόταση: {v όραμα, p {απόφαση:id}, sh, fl, pal, g} ---- */
const PP5=['vis','stage','slog','idn','mas','vid','grm','lkr','lkb'],PPN={vis:'Όραμα',stage:'Σκηνικό',slog:'Σλόγκαν',idn:'Λογότυπο και γραφικά',mas:'Μασκότ',vid:'Καρτ ποστάλ',grm:'Green room',lkr:'Ανακοίνωση των προκρίσεων',lkb:'Πίνακας ψηφοφορίας'};
Object.assign(DEC,{prop:{ph:2,own:1,t:'Η πρόταση της ομάδας'}});PHQ[2].unshift('prop');
X3.prop={done:h=>!!(h.p.vis||h.pp&&h.pp.ch!=null),val:()=>{const q=S.hs.pp;return!q||q.ch==null||q.ch<0?'':`«${slT(q.L[q.ch].p.slog)}»`},del:()=>{pp5();ppTake(0,0)}};
const slT=id=>HOST.SLOG[id[2]][+id.slice(3)],slO=id=>{const k=id[2];return{id,t:`«${slT(id)}»`,p:HOST.SLOGP[k],c:.05,fx:{v:k===hv()?2:0,h:k===hv()?1:0},r:0,tg:k}};
const ppC=q=>Math.round((PP5.reduce((t,d)=>t+(d==='vis'?0:d==='slog'?.05:(poolItem(q.p[d])||{c:0}).c),0)+Arena.LAY[q.sh].c+Arena.FLO[q.fl].c+GPC(q.g)+(q.li||q.ef||q.cr||q.gd?xs5(q)+xg5(q):0))*100)/100;
/* πόσα αντέχει η χρονιά για όλα αυτά: ό,τι μένει αφού κρατηθούν τα υπόλοιπα, μαζί με τον πιο μικρό χορηγό από κάθε είδος */
const ppMax=()=>{const h=S.hs,lo=d=>h.sp[DEC[d].sp]?0:Math.min(...spGen(d).map(o=>o.inc)),x=(h.sp.main?0:lo('sp_main')-.8)+(h.sp.bank?0:lo('sp_bank')-.4),own=PP5.reduce((t,d)=>t+(h.p[d]?HDcost(d):RSV[d]||0),0);return Math.max(4.5,Math.min(hFree()+own+x,hLeft()+own+x*.5))};
function ppGen(n){const r=HR('prop',n),mx=ppMax(),V=[],fav=pickPref('vis'),cv=cvis(cityOf()),all=r.shuffle(HOST.VIS.map(x=>x[0]));[...(n?[]:[fav,cv]),...all].forEach(v=>{if(!V.includes(v)&&V.length<3)V.push(v)});
 const used={},p0=S.hs.p,one=(d,v,ok=()=>1)=>{const L=hpool(d).filter(o=>!(used[d]||[]).includes(o.id)),A=L.filter(o=>(o.tg||'').includes(v)&&ok(o)),B=L.filter(ok),o=r.pick((A.length?A:B.length?B:L).slice(0,6));(used[d]=used[d]||[]).push(o.id);return o.id};
 const Y=[['end','fan','hex','star','run','circ','tee'],['c1','c2','c3','c4'],['cross','ring','u','rays','two','dia','y','mid']],W=[.72,1,.9];
 try{return V.map((v,i)=>{S.hs.p={...p0,vis:v};const top=mx*W[i],q={v,p:{vis:v}};q.p.stage=one('stage',v,o=>o.c<=top*.72&&stF(o.id).w<=cityOf().roof);const id=bk3(q.p.stage);
   q.sh=i===0&&Y[0].includes(SH3[q.p.stage])?SH3[q.p.stage]:r.pick(Y[i]);q.fl=FL3[id]||'led';q.pal=r.pick(VP3[v].split(' '));q.p.slog='sl'+v+r.int(0,HOST.SLOG[v].length-1);for(const d of['idn','mas','vid','grm','lkr'])q.p[d]=one(d,v,o=>o.c<=top*.2);q.p.lkb='bd'+(20+PALS.findIndex(x=>x.id===q.pal));
   q.g=r.shuffle(['ml','mr','bl','br','bc']).find(g=>!Arena.greenBad(q.sh,g))||gDef(q.sh);
   {const w=HR('prop5',n,i),z={p:['warm candle','smoke conf','flags phones','flags plants'],t:['laser strobe','smoke orb','wrist','neon'],a:['disco cross','conf fire','wrist flags','bal neon'],n:['warm disco spot','bub conf','phones cards','lamps plants'],e:['moon cross','orb snow','flags','flags lamps'],g:['strobe laser cross','fire spark','wrist cards','neon bar']}[v].map(x=>x.split(' '));q.li=w.pick(z[0]);q.ef=w.pick(z[1]);q.cr=w.pick(z[2]);q.gd=w.pick(z[3])}
   /* αν βγαίνει ακριβή, κόβουμε πρώτα ό,τι δεν φαίνεται */
   const cheap=d=>hpool(d).slice().sort((a,b)=>a.c-b.c)[0].id;for(const f of[()=>q.cr='',()=>q.fl='led',()=>q.p.vid=cheap('vid'),()=>q.g=gDef(q.sh),()=>q.sh='end',()=>q.p.stage=cheap('stage'),()=>q.p.grm=cheap('grm')]){if(ppC(q)<=mx)break;f()}return q})}finally{S.hs.p=p0}}
const pp5=()=>{const h=S.hs;if(!h.pp)h.pp={n:0,L:ppGen(0),ch:null};return h.pp};
/* στις επόμενες σελίδες η πρόταση είναι ήδη διαλεγμένη */
const plan5=d=>{const q=S.hs&&S.hs.pp;if(!q||!q.see||!(q.ch>=0)||!PP5.includes(d))return null;const id=q.L[q.ch].p[d];return d==='vis'||d==='slog'||poolItem(id)?id:null};
{const p0=pickPref;pickPref=d=>plan5(d)||p0(d);const o0=hopts;hopts=function(d){const L=o0(d),id=plan5(d);if(!id||(S.hs.off[d]||0)>0||L.some(o=>o.id===id))return L;const o=d==='slog'?slO(id):poolItem(id);return o?[o,...L.slice(0,-1)]:L};
 const v0=palV;palV=()=>{const q=S.hs.pp;if(q&&q.see&&q.ch>=0&&q.L[q.ch].v===hv())return;v0()}}
const ppSg=q=>{const s=sg3();Object.assign(s,{old:0,sh:q.sh,fl:q.fl,ft:1,pal:q.pal,g:q.g,li:q.li||'',ef:q.ef||'',cr:q.cr||'',gd:q.gd||''})};
function ppTake(i,see){const h=S.hs,P=h.pp,q=P.L[i];P.ch=i;P.see=see?1:0;ppSg(q);if(!see)PP5.forEach(d=>hset(d,q.p[d],1));h.s=null}
let ppI=0;
const ppRec=q=>({pal:q.pal,idn:q.p.idn,mas:q.p.mas,sl:slT(q.p.slog),city:cityOf().t,y:S.year,st:bk3(q.p.stage),sh:q.sh});
HV.prop=()=>{const P=pp5(),i=Math.min(ppI,2),q=P.L[i],p=P3(q.pal),st=poolItem(q.p.stage),c=ppC(q),R=[S.c,...friends(S.c,3)],ar=tm6('ar'),o={idea:bk3(q.p.stage),layout:q.sh,pal:q.pal,floor:q.fl,...ex3(q)},mx=ppMax(),dk=dir3(q.p.stage);
 const who=[['ar',`Μία ιδέα από την αρχή ως το τέλος: ${visN5(q.v).toLowerCase()}. Το σλόγκαν το λέει καθαρά.`],['sc',`${st.t}, ${Arena.LAY[q.sh].n.toLowerCase()}. ${Arena.LAY[q.sh].ctr?'Κοινό γύρω γύρω, κανείς δεν κάθεται μακριά.':'Κάθε χώρα θα μοιάζει διαφορετική πάνω της.'}`],['di',`Από «${poolItem(q.p.vid).t}» ως τον πίνακα, όλα μιλάνε με τα ίδια χρώματα.`]].filter(x=>tm6(x[0]));
 const row=(d,t,e)=>`<div><dt>${PPN[d]||d}</dt><dd>${t}${e?`<small>${e}</small>`:''}</dd></div>`,cc=x=>x?`<span class="nw">${em(x)}</span>`:'';
 return`<div class="p5" style="--qa:${p.a};--qb:${p.b};--qc:${p.c};--qd:${p.d};--qk:${p.k};--qbg:${p.bg}"><div class="p5h">${cv3({...o,view:'cam'},960,814,'p5c')}<div class="p5t"><span>Πρόταση ${i+1} από 3</span><h1>${slT(q.p.slog)}</h1><p>${visN5(q.v)}, ${dirN(dk).toLowerCase()}</p></div></div>
 <div class="p5n" role="group" aria-label="Προτάσεις">${P.L.map((x,k)=>`<button data-a="p5i" data-v="${k}" aria-pressed="${k===i}" style="--x:${P3(x.pal).c};--y:${P3(x.pal).a}"><b>${k+1}</b>${visN5(x.v)}</button>`).join('')}</div>
 <p class="lead">Η ομάδα σου δούλεψε το καλοκαίρι και φέρνει τρεις ολοκληρωμένες διοργανώσεις για τη Eurovision ${S.year}. Ό,τι διαλέξεις, το αλλάζεις.</p>
 <div class="p5w">${who.map(([k,t])=>say3(k,t)).join('')}</div>
 <section><h2>Έτσι θα φαίνεται</h2><div class="p5g"><figure class="po">${poD(ppRec(q))}<figcaption>Αφίσα, λογότυπο και μασκότ</figcaption></figure><figure>${cv3({...o,view:'seat'},480,360)}<figcaption>Από την κερκίδα</figcaption></figure><figure>${cv3({idea:bk3(q.p.stage),layout:'end',green:'mr',gdes:gdes3(q.p.grm),view:'green',pal:q.pal,...gx3(q)},480,360)}<figcaption>Green room</figcaption></figure><figure class="w2">${pk3(q.p.vid,R[1]||S.c,'',p)}<figcaption>Καρτ ποστάλ</figcaption></figure></div></section>
 <section><h2>Τι περιλαμβάνει</h2><dl class="p5d">${row('vis',visN5(q.v),(HOST.VIS.find(x=>x[0]===q.v)||[])[2])}${row('stage',st.t,`${st.p} ${cc(st.c)}`)}${row('Σχήμα σκηνής',Arena.LAY[q.sh].n,`${Arena.LAY[q.sh].p} ${cc(Arena.LAY[q.sh].c)}`)}${row('Πάτωμα',flN(q.fl),cc(Arena.FLO[q.fl].c))}${row('Χρώματα',p.n)}${q.li||q.ef||q.cr?row('Φώτα, εφέ και κοινό',[q.li&&Arena.LIT[q.li][0],...spl5(q.ef).map(e=>Arena.EFX[e][0]),q.cr&&Arena.CRW[q.cr][0]].filter(Boolean).join(', '),cc(xs5(q))):''}${['idn','mas','vid','grm','lkr'].map(d=>{const x=poolItem(q.p[d]);return row(d,x.t,`${x.p} ${cc(x.c)}`)}).join('')}${row('lkb','Στα χρώματα της σκηνής')}</dl></section>
 <div class="p5m"><div><small>Όλα μαζί</small><strong>${em(c)}</strong></div><div><small>Η χρονιά αντέχει</small><strong>${em(Math.round(mx*10)/10)}</strong></div></div>${c>mx+.05?'<p class="note">Είναι λίγο πάνω από όσα υπολογίζουμε. Θα χρειαστεί να κόψεις από αλλού.</p>':''}
 <div class="p5b">${btn('p5n','Φέρτε μου τρεις άλλες','','wide',P.n>=3?'disabled':'')}${btn('p5z','Ξεκινάω από το μηδέν','','wide')}</div></div>`+cta(btn('p5t','Παίρνω αυτή την πρόταση','','go'))};
const visN5=v=>(HOST.VIS.find(x=>x[0]===v)||[0,''])[1];
Object.assign(A,{p5i(v){ppI=+v;return 2},p5n(){const P=S.hs.pp;if(P.n>=3)return 1;P.n++;P.L=ppGen(P.n);ppI=0},p5z(){const P=pp5();P.ch=-1;P.see=0;hstep()},
 p5t(){const q=pp5().L[Math.min(ppI,2)];sheet(`<h2>«${slT(q.p.slog)}»</h2><p>Πώς θέλεις να συνεχίσουμε;</p>${btn('p5a','Κλείσ’ τα όλα','','go wide')}<p class="p5x">Μπαίνουν όπως είναι. Στο τέλος κάθε φάσης τα βλέπεις σε λίστα και αλλάζεις ό,τι θέλεις.</p>${btn('p5s','Θα τα δω ένα ένα','','wide')}<p class="p5x">Κάθε σελίδα ανοίγει με την πρόταση διαλεγμένη. Την κρατάς ή την αλλάζεις.</p>`);return 1},
 p5a(){dlg.close();ppTake(Math.min(ppI,2),0);hstep()},p5s(){dlg.close();const P=pp5();P.L.length&&ppTake(Math.min(ppI,2),1);hstep()}});
