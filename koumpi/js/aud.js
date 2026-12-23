/* Οι ακροάσεις από πίσω: τι λείπει από την ομάδα, οι εκπλήξεις και η μάχη των κριτών. */
(function(){
const K=globalThis.K,{clamp,R,ri,rr,pick,chance,shuffle,fresh,per,judge}=K;
/* ---------- τι λείπει από την ομάδα σου: έξι κενά ---------- */
K.needs=function(S){
  const t=Object.entries(judge(S,0).taste.g).filter(x=>x[0]!=='duo').sort((a,b)=>b[1]-a[1]||(a[0]<b[0]?-1:1)).slice(0,2).map(x=>x[0]), m=S.T[0].m.map(i=>per(S,i));
  const L=[{k:'power',t:'δυνατή φωνή',f:p=>p.st.power>=79},{k:'hi',t:'ψηλές νότες',f:p=>p.st.hi>=80},{k:'emo',t:'πολύ συναίσθημα',f:p=>p.st.emo>=77},{k:'stg',t:'άνεση στη σκηνή',f:p=>p.st.stg>=79}].concat(t.map(g=>({k:'g_'+g,g,t:K.GENRES[g].toLowerCase(),f:p=>p.genres.includes(g)})));
  L.forEach(x=>{x.ok=m.some(x.f);}); return L;
};
K.fills=(S,id)=>K.needs(S).filter(x=>!x.ok&&x.f(per(S,id)));
/* ---------- εκπλήξεις: σε ποιες από τις ακροάσεις που παίζεις ---------- */
K.spPlan=function(S){
  const n=Math.min(S.cfg.auds||K.AUDS,60), at={}, slot=(a,b)=>{for(let k=0;k<12;k++){const i=a+ri(S,Math.max(1,b-a+1));if(!at[i])return i;}return null;}, put=(k,a,b)=>{const i=slot(Math.max(2,Math.round(n*a)),Math.max(3,Math.round(n*b)));if(i)at[i]=k;};
  put('late',.2,.45); put('duo',.45,.75); put('back',.65,1); if(chance(S,.5))put('late',.5,1); S.spAt=at;
};
/* δίνει το είδος της ακρόασης και, αν χρειάζεται, αλλάζει ποιος τραγουδάει */
K.special=function(S,id){
  if(!S.spAt)K.spPlan(S); const n=(S.feat||0)+1, want=S.spAt[n]; if(!want||S.X[id]||K.mysteries.some(m=>m.id===id)) { if(want){S.spAt[n+1]=S.spAt[n+1]||want;delete S.spAt[n];} return {id}; }
  const later=()=>{if(!S.spAt[n+1])S.spAt[n+1]=want;delete S.spAt[n];return {id};};
  if(want==='late'){ if(K.grade(per(S,id))<1) return later(); return {id,sp:'late'}; }
  if(want==='duo'){ const b=S.pool.find(x=>!S.X[x]&&!K.mysteries.some(m=>m.id===x)&&!S.fw.ids.includes(x)); if(!b||S.pool.length<6) return {id};
    S.pool=S.pool.filter(x=>x!==b); const d=K.mkDuo(S,id,b); {const q=S.X[d].st;for(const k in q)q[k]=clamp(q[k]+(k==='nerv'?3:-5),10,95);} /* δύο φωνές δεν σημαίνει αυτόματα καλύτερη φωνή */ S.P[d]=Object.assign(K.newP(S.X[d]),{pop:Math.round((S.P[id].pop+S.P[b].pop)/2)+5,grow:Math.max(S.P[id].grow||1,S.P[b].grow||1)}); [id,b].forEach(x=>{S.P[x].st='duo';}); S.X[d].job='Ντουέτο'; S.X[d].quote=S.X[d].quote0='Μαζί ήρθαμε, μαζί φεύγουμε.'; S.X[d].why='Τραγουδάνε μαζί πριν από το σόου.'; S.X[d].secret='έχουν συμφωνήσει ότι δεν χωρίζουν, ό,τι κι αν τους πουν'; return {id:d,sp:'duo'}; }
  if(want==='back'){ const c=Object.keys(S.passed||{}).filter(x=>S.passed[x].how==='no'&&S.passed[x].w<S.week&&S.P[x]&&S.P[x].st==='out'&&!S.X[x]); if(!c.length) return later();
    const b=c.sort((x,y)=>K.quality(per(S,y))-K.quality(per(S,x)))[ri(S,Math.min(3,c.length))]; S.pool.unshift(id); if(S.fw)S.fw.ids=S.fw.ids.filter(x=>x!==id).concat(b); S.outs=S.outs.filter(x=>x!==b); const P=S.P[b]; P.st='pool'; P.back1=S.passed[b].w; delete S.passed[b]; P.dt=(P.dt||0)+14; P.de=(P.de||0)+12; P.pop=clamp(P.pop+8,0,100); return {id:b,sp:'back'}; }
  return {id};
};
/* ---------- η μάχη για τον παίκτη ---------- */
K.RET=K.lines(`Όσα σου είπε τα έλεγε και πέρσι. Τα ίδια ακριβώς.
Σου τάζει πολλά. Ρώτα πόσα έδωσε.
Εγώ δεν θα σου πω ωραία λόγια. Θα σε πάρω τηλέφωνο το πρωί.
Κοίτα ποιος σηκώθηκε όρθιος. Εγώ.
Μαζί μου δεν θα είσαι ένα όνομα σε λίστα.
Έχω ήδη στο μυαλό μου το πρώτο σου τραγούδι.
Στην ομάδα μου υπάρχει μία θέση, και έχει το σχήμα σου.
Ας μιλάει όσο θέλει. Εγώ θα σε ακούω.
Σκέψου πού θα κάνεις λάθη χωρίς να φοβάσαι.
Δεν έχω γυρίσει για κανέναν έτσι σήμερα.
Οι υποσχέσεις είναι εύκολες. Οι πρόβες όχι. Εγώ κάνω πρόβες.
Άσε τα λόγια. Θυμήσου ποιος χαμογελούσε όσο τραγουδούσες.
Αν διαλέξεις αλλού, θα χειροκροτήσω. Και θα στενοχωρηθώ.
Ξέρω από πού ξεκίνησες. Από εκεί ξεκίνησα κι εγώ.
Δεν θέλω να σε αλλάξω. Θέλω να σε δυναμώσω.
Πες μου ένα τραγούδι που φοβάσαι. Αυτό θα πούμε.`);
K.armPitch=function(S,p,can){
  p.rows0=K.choiceRows(S,p.id,can,0); const ai=p.rows0.filter(r=>!K.human(S,r.j)); if(!ai.length)return p;
  const b=ai[0]; p.ctr={j:b.j,v:Math.round(rr(S,2,6)),t:fresh(S,'ret',K.RET)}; p.say={}; ai.forEach(r=>{p.say[r.j]=fresh(S,'jl'+judge(S,r.j).id,judge(S,r.j).lines||['Έλα στην ομάδα μου.']);}); return p;
};
/* τελικές γραμμές: ό,τι έδειχναν οι μπάρες, και λίγο ένστικτο */
K.finalRows=function(p,v){
  return p.rows0.map(r=>{const q=r.r.map(x=>x.slice()); if(r.j===0){const e=q.find(x=>x[0]==='Τι του είπε');if(e)e[1]=v;} if(p.ctr&&p.ctr.j===r.j)q.push(['Η αντεπίθεση',p.ctr.v]); return {j:r.j,r:q,v:q.reduce((a,b)=>a+b[1],0)};}).sort((a,b)=>b.v-a.v);
};
})();
