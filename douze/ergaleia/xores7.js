/* ---------- ποιες χώρες παίζουν (25/12): ως 48 με το χέρι, 35 ως 45 μόνες τους, οι παραδοσιακές γυρνάνε.
   Τα χρόνια απουσίας βγαίνουν από το S.chron, τίποτα νέο στο save εκτός από το S.mv (g καλεσμένη, mem νέα μέλη, an επέτειος).
   CW7 πόσο εύκολα γυρίζει: [αρχή, κάθε χρόνο απουσίας, ως πού]. LY7 τελευταία αληθινή συμμετοχή όσων λείπουν το 2027.
   MB7 μέλη που μπαίνουν 4 ως 10 χρόνια μετά το 2027. GS7 όσες έρχονται καλεσμένες ---------- */
const CTR7='es nl ie is si tr hu'.split(' '),NEW7='xk kz li jp'.split(' '),MB7=['xk','kz'],GS7='jp li lb eg tn'.split(' '),
 CW7={es:[.16,.16,.85],nl:[.16,.16,.85],ie:[.16,.16,.85],is:[.16,.16,.85],si:[.16,.16,.85],tr:[.05,.07,.6],hu:[.05,.08,.6],cz:[.12,.08,.5],sk:[.03,.04,.3],ba:[.03,.04,.3],mc:[.02,.03,.22],ad:[.02,.03,.22],ma:[.01,.01,.06]},
 LY7={es:2025,nl:2025,ie:2025,is:2025,si:2025,cz:2026,hu:2019,ba:2016,tr:2012,sk:2012,ad:2009,mc:2006,ma:1980,lb:0,dz:0,eg:0,jo:0,tn:0,va:0,xk:0,kz:0,li:0,jp:0},
 inY7=(x,id)=>x.r.includes(id)||(x.sf||[]).includes(id),
 cyr7=id=>{const C=(S&&S.chron)||[];for(let i=C.length-1;i>=0;i--)if(inY7(C[i],id))return C[i].y;return 0},
 pls7=id=>((S&&S.chron)||[]).filter(x=>inY7(x,id)).length,
 /* πότε γίνεται μέλος: από 2031 ως 2037, σταθερό για κάθε καριέρα */
 jy7=id=>2031+(E.hash(S.seed+'|melos|'+id)>>>0)%7,
 an7=y=>y>=2031&&(y-1956)%5===0?y-1956:0,
 /* ο κατάλογος για νέα καριέρα και για προτάσεις δουλειάς: όχι όσες δεν είναι ακόμα μέλη */
 EL7=()=>ELIG.filter(c=>!NEW7.includes(c)||S&&((S.list||[]).includes(c)||cyr7(c)));
const caw7=id=>{const y=cyr7(id)||LY7[id];return y?S.year-y:0},
 cback7=id=>{const n=caw7(id);return`${fl(id)} ${cn(id)}${n>1?` (μετά από ${n} χρόνια)`:LY7[id]===0&&!cyr7(id)?' (πρώτη φορά)':''}`};
function nextList(prev,c,host,r){const L=new Set(prev.filter(x=>ELIG.includes(x))),back=[],out=[],mem=[],Y=S.year+1,C=S.chron||[],an=an7(Y),AM=an?46:45;let g=null;
  const big=id=>E.D.byId[id].bigFive||CTR7.includes(id)||E.D.byId[id].strength>=60,
  /* όποια γύρισε πρόσφατα μένει τουλάχιστον τρία χρόνια */
  fresh=id=>C.length>1&&C.slice(-3).some(x=>!inY7(x,id)),gst=id=>GS7.includes(id)&&pls7(id)<3,
  gone=id=>Math.max(1,Y-Math.max(2026,cyr7(id)||2026)-1),
  was=id=>cyr7(id)||!NEW7.includes(id)&&REAL27.includes(id),
  pb=id=>{if(gst(id)||NEW7.includes(id)&&!cyr7(id))return 0;const w=CW7[id]||(was(id)?[.16,.16,.85]:[.008,0,.008]),p=Math.min(w[2],w[0]+w[1]*(gone(id)-1));return an?w[2]>=.3?Math.max(.4,Math.min(.9,p*2.5)):p*4:p};
  for(const id of[c,host])if(id&&!L.has(id)){L.add(id);back.push(id)}
  /* η καλεσμένη μένει αν μπήκε στην πρώτη δεκαπεντάδα */
  for(const id of GS7)if(L.has(id)&&id!==c&&id!==host&&gst(id)&&pls7(id)){const k=C.length?C[C.length-1].r.indexOf(id):-1;if(!g&&k>=0&&k<15&&r.chance(.85))g={id,p:k+1};else if(L.size>LMIN){L.delete(id);out.push(id)}}
  const n0=L.size,k=an?0:n0>=45?4:n0>=43?3:n0>=41?1.8:n0>=39?1:.35,mx=n0>=45?5:n0>=43?3:2;let q=0;
  for(const id of r.shuffle(ELIG)){if(!L.has(id)||id===c||id===host||back.includes(id)||g&&g.id===id||q>=mx||L.size<=LMIN+1)continue;
    if(r.chance((big(id)?.009:.03)*k*(fresh(id)?0:1))){L.delete(id);out.push(id);q++}}
  for(const id of MB7)if(!L.has(id)&&!cyr7(id)&&!out.includes(id)&&Y>=jy7(id)&&L.size<LMAX){L.add(id);mem.push(id)}
  if(!g&&L.size<AM&&r.chance(L.size>=43&&!an?.25:.4)){const G=GS7.filter(id=>!L.has(id)&&!out.includes(id)&&pls7(id)<3);if(G.length){const id=r.weighted(G,z=>(pls7(z)?.35:1)*(z==='jp'||z==='li'?1.4:.8));L.add(id);g={id,p:0}}}
  const W=()=>ELIG.filter(id=>!L.has(id)&&!out.includes(id)&&pb(id)>0),add=id=>{L.add(id);back.push(id)};
  let m=an?5:n0>=42?2:3;for(const id of r.shuffle(W()).sort((a,b)=>pb(b)-pb(a))){if(m<1||L.size>=AM)break;if(r.chance(pb(id)*(an?1:L.size>=43?.25:L.size>=41?.6:1))){add(id);m--}}
  /* επέτειος: γυρίζουν τουλάχιστον τρεις ή τέσσερις. Αλλιώς, κάτω από 35 δεν πέφτει ποτέ */
  while(an&&back.length<(L.size<42?4:3)&&L.size<AM||L.size<LMIN+1){const w=W();if(!w.length)break;add(r.weighted(w,pb))}
  return{list:ELIG.filter(x=>L.has(x)),back,out,mem,g,an}}
/* τα ίδια ως είδηση και ως γραμμές στην κάρτα της αρχής */
const mvL7=()=>{const v=S.mv||{},n=field().list.length,o=[];
  if(v.an)o.push(['Επέτειος',`Ο διαγωνισμός κλείνει ${v.an} χρόνια. Για τη γιορτή γυρίζουν ${v.back.length===1?'μία χώρα':v.back.length+' χώρες'} που έλειπαν.`]);
  for(const id of v.mem||[])o.push(['Νέο μέλος',`${fl(id)} ${cn(id)}. Μπήκε στην ένωση των καναλιών και παίζει για πρώτη φορά.`]);
  if(v.g){const id=v.g.id;o.push(['Καλεσμένη',v.g.p?`${fl(id)} ${cn(id)}. Πέρσι βγήκε ${v.g.p}η και η πρόσκληση ανανεώθηκε.`:`${fl(id)} ${cn(id)}. Παίζει φέτος με πρόσκληση. Αν μπει στους 15 πρώτους, μάλλον θα ξανάρθει.`])}
  if(n>44&&(v.an||v.back))o.push(['Μεγάλοι ημιτελικοί',`Με ${n} χώρες, κάθε ημιτελικός έχει ως ${Math.max(draw().sf1.length,draw().sf2.length,(draw().sf3||[]).length)} συμμετοχές και περνάνε πάλι ${QN()}.`]);return o},
 mvC7=()=>mvL7().map(([a,b])=>`<p><strong>${a}:</strong> ${b}</p>`).join(''),
 mvN7=()=>{const v=S.mv||{};if(v.an)addNews('κόσ',`Ο διαγωνισμός κλείνει ${v.an} χρόνια. ${v.back.slice(0,3).map(cn).join(', ')} γυρίζουν για την επέτειο`,'Σεπτέμβριος');(v.mem||[]).forEach(id=>addNews('κόσ',`Νέο μέλος: ${cn(id)}, για πρώτη φορά στον διαγωνισμό`,'Σεπτέμβριος'));if(v.g&&!v.g.p)addNews('κόσ',`Καλεσμένη χώρα φέτος: ${cn(v.g.id)}`,'Σεπτέμβριος')};
