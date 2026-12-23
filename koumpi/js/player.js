/* Η καρτέλα παίκτη: πώς τα πάει ο καθένας, σύγκριση της ομάδας, και η γνώμη του μέντορα. */
(function(){
const K=globalThis.K,{per,judge,mentor,clamp,fmt}=K;
const r1=x=>Math.round(x*10)/10, avg=a=>a.length?a.reduce((x,y)=>x+y,0)/a.length:null;
/* πόσο πιθανό είναι να αντέξει στην ψήφο: τα ίδια βάρη με το κοινό, χωρίς την τύχη */
const chanceOf=(S,id)=>{const P=S.P[id],h=P.hist.slice(-3).map(x=>x.v),v=h.length?avg(h):null;return v===null?null:v/90*55+P.pop*.25+P.scr*.12;};
const gOf=(S,h)=>h.g||(K.songs.concat(S.cfg.customSongs||[]).find(s=>s.title===h.s)||{}).genre;
K.LAB={new:'Νέα φωνή',fav:'Φαβορί',up:'Ανεβαίνει',ok:'Σταθερ[ός|ή|ό]',risk:'Κινδυνεύει',love:'Το κοινό {ton} αγαπάει',down:'Πέφτει'};
K.pstat=function(S,id){
  const P=S.P[id],p=per(S,id),h=P.hist||[],v=h.map(x=>x.v),o={id,n:v.length,avg:v.length?r1(avg(v)):null,last:v.length?v[v.length-1]:null,d:v.length>1?Math.round(v[v.length-1]-avg(v.slice(0,-1))):null,pop:Math.round(P.pop)};
  const s=h.slice().sort((a,b)=>b.v-a.v);o.best=s[0]||null;o.worst=s.length>1?s[s.length-1]:null;
  const g={};h.forEach(x=>{const k=gOf(S,x);if(k)(g[k]=g[k]||[]).push(x.v);});o.gen=Object.entries(g).map(([k,a])=>({k,v:r1(avg(a)),n:a.length})).sort((a,b)=>b.v-a.v);
  o.votes=h.filter(x=>x.p!==undefined);
  /* σε σχέση με όσους μένουν ακόμα στο σόου */
  const all=K.alive(S).map(i=>[chanceOf(S,i),i]).filter(x=>x[0]!==null).sort((a,b)=>b[0]-a[0]),at=all.findIndex(x=>x[1]===id),q=all.length>1&&at>=0?at/(all.length-1):null;
  o.pos=at>=0?at+1:null;o.of=all.length;
  o.lab=!o.n?'new':q!==null&&q>=.75?'risk':q!==null&&q<=.2?'fav':o.d>=5?'up':P.pop>=70?'love':o.d<=-7?'down':'ok';
  o.label=K.cap(fmt(K.LAB[o.lab],{a:p}));
  /* γιατί έχει αυτή την ετικέτα */
  const al=K.alive(S).filter(i=>S.P[i].hist.length),mv=avg(al.map(i=>avg(S.P[i].hist.slice(-3).map(x=>x.v)))),mp=avg(al.map(i=>S.P[i].pop)),dv=((avg(v.slice(-3))||0)-(mv||0))*.61,dp=(P.pop-(mp||0))*.25;
  o.why=o.lab==='risk'?(dv<dp?'Οι τελευταίοι βαθμοί είναι κάτω από των υπολοίπων.':'Τραγουδάει καλά, αλλά το κοινό δεν {ton} ψηφίζει ακόμα.'):o.lab==='fav'?(dv>=dp?'Από τους πιο ψηλούς βαθμούς σε όλο το σόου.':'Έχει το κοινό με το μέρος {tou}.'):o.lab==='up'?'Η τελευταία εμφάνιση ήταν πολύ καλύτερη από τις προηγούμενες.':o.lab==='down'?'Η τελευταία εμφάνιση ήταν χειρότερη από τις προηγούμενες.':'';
  if(o.lab==='risk'&&dv<0&&dp<=dv)o.why='Και οι βαθμοί και το κοινό είναι χαμηλά.'; o.why=fmt(o.why,{a:p});
  const A=K.areas(S,id);o.need=A[0];o.strong=[['tech','Τεχνική',clamp(p.st.tech+(P.dt||0),0,100)],['emo','Συναίσθημα',clamp(p.st.emo+(P.de||0),0,100)],['stg','Σκηνή',clamp(p.st.stg+(P.ds||0),0,100)],['nerv','Ηρεμία',100-clamp(p.st.nerv+(P.dn||0),0,100)]].sort((a,b)=>b[2]-a[2])[0];
  return o;
};
/* πού αποδίδει περισσότερο η επόμενη ώρα πρόβας */
K.areas=function(S,id){const p=per(S,id),P=S.P[id],m=S.T[Math.max(0,K.teamOf(S,id))].mentor?mentor(S,Math.max(0,K.teamOf(S,id))):null;
  return [['tech',(100-p.st.tech-(P.dt||0))*.186],['emo',(100-p.st.emo-(P.de||0))*.155],['stg',(100-p.st.stg-(P.ds||0))*.12],['nerv',(p.st.nerv+(P.dn||0))*.12],['weak',(1-(P.fix||0))*6]].map(([k,v])=>[k,v*(m&&m.area===k?1+m.boost:1)]).sort((a,b)=>b[1]-a[1]).map(x=>x[0]);};
const AW={tech:'στην τεχνική',emo:'στο συναίσθημα',stg:'στη σκηνή',nerv:'στο άγχος',weak:'στην αδυναμία {tou}'};
const TIP={
 risk:['{^N} κινδυνεύει απόψε. Θέλει δουλειά @.','Αν ήταν δική μου η απόφαση, θα έδινα ώρες {S2}. Κρέμεται από μια κλωστή, κι η κλωστή είναι @.','{^N} μπορεί να σωθεί. Οι ώρες να πάνε @.','Όλοι κοιτάνε τους δυνατούς. Εγώ ανησυχώ για {A}. Ξεκίνα @.'],
 fav:['Κανείς δεν καίγεται. Επένδυσε {S2}: είναι ο πιο σίγουρος δρόμος για τον τελικό. Λίγο ακόμα @.','{^N} μπορεί να το πάρει. Μην {ton} αφήσεις στην τύχη, δούλεψε @.','Το καλύτερο χαρτί σου έχει όνομα: {n}. Βάλε ώρες @.'],
 one:['Για {A} θα έβαζα τις ώρες @.','{^N} ξέρει τι κάνει καλά. Εσύ δούλεψε @.','Αν μου έδινες μία ώρα με {A}, θα την έβαζα @.'],
 keep:['Αν πρέπει να κρατήσεις έναν, ως τώρα {N} δείχνει περισσότερα. Δούλεψε @.','Τα νούμερα λένε {A}. Το αυτί σου ίσως λέει άλλα. Οι ώρες πάντως, @.']
};
/* γνώμη, όχι απόφαση. Δεν αλλάζει την τύχη της σεζόν */
K.advice=function(S,ids){
  const L=ids.map(i=>K.pstat(S,i)),ch=x=>chanceOf(S,x.id)===null?K.quality(per(S,x.id))*.6:chanceOf(S,x.id),live=['live','final','playoffs','cross'].includes(S.weeks[S.week].type);let k,x;
  if(L.length===1){x=L[0];k=x.lab==='risk'&&live?'risk':'one';}
  else if(!live){k='keep';x=L.slice().sort((a,b)=>ch(b)-ch(a))[0];}
  else{const r=L.filter(y=>y.lab==='risk').sort((a,b)=>ch(b)-ch(a));if(r.length){k='risk';x=r[0];}else{k='fav';x=L.slice().sort((a,b)=>ch(b)-ch(a))[0];}}
  const p=per(S,x.id),T=TIP[k],t=T[K.hash(x.id+S.week+k)%T.length];
  return {id:x.id,area:x.need,t:fmt(t.replace('@',AW[x.need]),{a:p,b:p})};
};
if(typeof document==='undefined'||!K.U) return;
/* ================= ΟΘΟΝΕΣ ================= */
const {U,V,esc,on,btn,dlg,face,l3,meter,icon:ic}=K, hard=()=>U.S.cfg.difficulty==='hard', num=v=>hard()?K.bandName(Math.round(v)):String(v).replace('.',',');
const LC={fav:'g',love:'g',up:'u',ok:'',new:'',risk:'r',down:'r'};
const lab=K.plab=s=>`<span class="plab ${LC[s.lab]}">${esc(s.label)}</span>`;
const dl=s=>s.d===null||Math.abs(s.d)<2?'':s.d>0?`<i class="mvu" aria-label="πάνω από τον μέσο όρο">${ic('up',14)}${hard()?'':s.d}</i>`:`<i class="mvd" aria-label="κάτω από τον μέσο όρο">${ic('down',14)}${hard()?'':-s.d}</i>`;
/* μικρή ταμπέλα δίπλα στο πρόσωπο, εκεί που αποφασίζεις. Πατιέται και ανοίγει την καρτέλα */
K.pcard=id=>{const s=K.pstat(U.S,id);return `<button class="pcb" aria-label="Καρτέλα: ${esc(per(U.S,id).name)}" ${on(()=>K.personDlg(id))}>${lab(s)}<span>${s.n?'Μέσος όρος '+num(s.avg):'Χωρίς εμφάνιση ακόμα'} ${dl(s)}${U.S.P[id].plan?'<br>'+esc(K.planName(U.S,id)):''}</span><u>Καρτέλα</u></button>`;};
K.ptxt=id=>{const s=K.pstat(U.S,id);return s.label+(s.n?', μέσος όρος '+num(s.avg):'')+'.';};
/* γραμμή με τους βαθμούς της σεζόν */
const line=h=>{const n=h.length,W=320,Hh=112,x=i=>n===1?W/2:22+i*(W-44)/(n-1),lo=Math.min(40,...h.map(a=>a.v))-4,hi=Math.max(80,...h.map(a=>a.v))+4,y=v=>84-(v-lo)/(hi-lo)*58,many=n>8;const bi=h.reduce((m,a,i)=>a.v>h[m].v?i:m,0);
  return `<svg class="pline" viewBox="0 0 ${W} ${Hh}" role="img" aria-label="Βαθμοί: ${h.map(a=>'εβδομάδα '+(a.w+1)+' '+num(a.v)).join(', ')}"><path d="M10 88H${W-10}" stroke="#4C567F" stroke-width="1.500"/>${n>1?`<path d="${h.map((a,i)=>(i?'L':'M')+x(i).toFixed(1)+' '+y(a.v).toFixed(1)).join('')}" fill="none" stroke="#EE95A5" stroke-width="3" stroke-linejoin="round"/>`:''}${h.map((a,i)=>`<circle cx="${x(i).toFixed(1)}" cy="${y(a.v).toFixed(1)}" r="${i===bi?6:4.500}" fill="${i===bi?'#EDB84C':'#EE95A5'}"/>${!hard()&&(!many||i===bi||i===n-1||i===0)?`<text x="${x(i).toFixed(1)}" y="${(y(a.v)-11).toFixed(1)}" text-anchor="middle" font-size="14" font-weight="700" fill="${i===bi?'#EDB84C':'#F2F3F8'}">${a.v}</text>`:''}${!many||i===0||i===n-1?`<text x="${x(i).toFixed(1)}" y="106" text-anchor="middle" font-size="13" fill="#C5CADB">Εβ.${a.w+1}</text>`:''}`).join('')}</svg>`;};
const oldP=K.personDlg,oldT=K.teamDlg;
K.personDlg=function(id,j){
  const S=U.S,p=per(S,id),P=S.P[id],mine=S.role==='judge'?P&&P.t===0:id===S.me;if(!mine){oldP(id,j);return;}
  const s=K.pstat(S,id),H=P.hist,box=(t,v,x)=>`<div class="pbox"><span>${t}</span><b>${v}</b>${x?`<small>${x}</small>`:''}</div>`,team=S.role==='judge'?S.T[0].m:[id];
  const sorted=team.map(i=>K.pstat(S,i)).sort((a,b)=>(b.avg||0)-(a.avg||0)),at=sorted.findIndex(x=>x.id===id),nx=team.length>1?sorted[(at+1)%sorted.length].id:null;
  dlg(`<div class="row nw" style="align-items:flex-start;padding-right:46px">${face(id,'m')}<div class="grow">${l3(p.name+(p.duo?'':', '+p.age),p.job)}<div class="mt" style="margin-top:9px">${lab(s)}</div></div></div>${s.why?`<p class="sm" style="margin:8px 0 0">${esc(s.why)}</p>`:''}
  ${s.n?`<div class="pboxes">${box('Μέσος όρος',num(s.avg),hard()?'':'στα 90')}${box('Τελευταία',num(s.last),s.d===null?'':s.d>1?'καλύτερα απ’ ό,τι συνήθως':s.d<-1?'χειρότερα απ’ ό,τι συνήθως':'όπως συνήθως')}${team.length>1?box('Στην ομάδα',(at+1)+'η θέση','στους '+team.length):''}</div>
  <h3 class="mt">Πώς τραγουδάει</h3>${line(H)}
  <p class="sm" style="margin:4px 0">${ic('star',15)} <b>Καλύτερη:</b> «${esc(s.best.s)}», εβδομάδα ${s.best.w+1}${hard()?'':', '+s.best.v}</p>${s.worst?`<p class="sm" style="margin:4px 0"><b>Χειρότερη:</b> «${esc(s.worst.s)}», εβδομάδα ${s.worst.w+1}${hard()?'':', '+s.worst.v}</p>`:''}`:'<p class="mt">Δεν έχει βγει ακόμα στη σκηνή μετά την ακρόαση.</p>'}
  <div class="pwork"><p><b class="gold">Δυνατό σημείο:</b> ${s.strong[1]}</p><p><b class="gold">Τι να δουλέψει:</b> ${s.need==='weak'?esc(K.cap(K.WEAK[p.weak].n)):K.HAREA[s.need]}</p></div>
  ${K.planBox(id)}
  ${s.gen.length?`<h3 class="mt">Τα είδη που είπε</h3>${s.gen.map(g=>meter(K.GENRES[g.k]||g.k,g.v/90*100,hard()?'':Math.round(g.v))).join('')}`:''}
  ${s.votes.length?`<h3 class="mt">Ψήφοι στα live</h3>${s.votes.map(v=>`<div class="row sp nw sm" style="padding:4px 0"><span>Εβδομάδα ${v.w+1}</span><b>${K.pc(v.p)}${v.pn?`, ${v.pr}η θέση στους ${v.pn}`:''}</b></div>`).join('')}`:''}
  <h3 class="mt">Τα νούμερα τώρα</h3>${meter('Δημοφιλία',P.pop)}${S.role==='judge'?meter('Εμπιστοσύνη',P.trust):''}${meter('Άγχος',clamp(p.st.nerv+P.dn,0,100))}${hard()?'':meter('Τεχνική',clamp(p.st.tech+P.dt,0,100))+meter('Συναίσθημα',clamp(p.st.emo+P.de,0,100))+meter('Σκηνή',clamp(p.st.stg+P.ds,0,100))}
  <p class="hot mt">${esc(K.cap(K.WEAK[p.weak].n))}${P.fix?', διορθωμένο '+Math.round(P.fix*100)+'%':''}</p>${H.length>1?`<p class="sm">Εξελίσσεται ${P.grow>1.3?'πολύ γρήγορα':P.grow>.6?'σταθερά':'αργά'}.</p>`:''}
  <h3 class="mt">Ποιος είναι</h3><p class="quote" style="font-size:18px;margin-top:6px">«${esc(p.quote)}»</p><p>${esc(p.why)}</p><p>${esc(K.traits(p))} ${esc(p.genres.map(g=>K.GENRES[g]).join(', '))}.</p>${P.sec||id===S.me?`<p class="gold">Κάτι που δεν λέει: ${esc(p.secret)}.</p>`:'<p class="dim sm">Κάτι δεν σου έχει πει ακόμα.</p>'}
  ${H.length?`<h3 class="mt">Όλες οι εμφανίσεις</h3>${H.map(h=>`<div class="row sp nw sm" style="padding:3px 0"><span>Εβδ. ${h.w+1}: «${esc(h.s)}»</span><b>${num(h.v)}</b></div>`).join('')}`:''}
  ${S.role==='judge'?`<div class="duo mt">${btn('Όλη η ομάδα',()=>K.teamDlg(0),'s')}${nx?btn('Μετά: '+esc(per(S,nx).name),()=>K.personDlg(nx),'s g'):''}</div>`:''}`);
};
let by='avg';
const BY={avg:['Βαθμός',s=>s.avg===null?-1:s.avg],pop:['Δημοφιλία',s=>s.pop],d:['Εξέλιξη',s=>s.d===null?-99:s.d]};
K.teamDlg=function(j){
  const S=U.S;j=j||0;if(j!==0||S.role!=='judge'||!S.T[0].m.length){oldT(j);return;} const T=S.T[0],L=T.m.map(i=>K.pstat(S,i)).sort((a,b)=>BY[by][1](b)-BY[by][1](a));
  dlg(`<h3>Η ομάδα μου</h3><div class="row mt">${S.T.map((t,i)=>`<button class="chip ${i===0?'on':''}" ${on(()=>K.teamDlg(i))}>${i===0?'Η δική μου':esc(judge(S,i).n)}</button>`).join('')}</div>
  <p class="sm mt" style="margin-bottom:6px">Σειρά με βάση:</p><div class="seg">${Object.entries(BY).map(([k,x])=>`<button class="${by===k?'on':''}" aria-pressed="${by===k}" ${on(()=>{by=k;K.teamDlg(0);})}>${x[0]}</button>`).join('')}</div>
  <div style="margin-top:10px">${L.map((s,i)=>`<button class="prow ${hard()?'hd':''}" ${on(()=>K.personDlg(s.id))}><b class="rk">${i+1}</b>${face(s.id,'')}<span class="grow"><b>${esc(per(S,s.id).name)}</b>${S.P[s.id].golden?' <span class="tag">Χρυσό</span>':''}<br>${lab(s)}<small>${s.n&&!hard()?'Τελευταία '+num(s.last)+' · ':''}Κοινό ${s.pop}</small></span><span class="tav">${s.n?`<b>${num(s.avg)}</b>`:''}${dl(s)}</span></button>`).join('')}</div>
  <p class="dim sm mt">Ο μεγάλος αριθμός είναι ο μέσος βαθμός${hard()?'':' στα 90'}. Το βελάκι δείχνει αν η τελευταία εμφάνιση ήταν πάνω ή κάτω από τα συνηθισμένα.</p>
  ${T.mentor?`<p class="sm">Μέντορας: <b>${esc(mentor(S,0).name)}</b>, ${esc(mentor(S,0).does.toLowerCase())}.</p>`:''}<p class="sm">${S.on.block?'Μπλόκα που μένουν: '+T.blocks+'. ':''}${T.golden?'Έχεις το Χρυσό Κουμπί. ':''}${S.ph&&S.ph.team&&['battle','knock'].includes(S.weeks[S.week].type)?'Διασώσεις: '+S.ph.team[0].sv+', κλεψίματα: '+S.ph.team[0].st+'.':''}</p>`);
};
K.adviceDlg=ids=>{const S=U.S,a=K.advice(S,ids),m=S.T[0].mentor?mentor(S,0):null;dlg(`<h3>Ποιον να στηρίξω;</h3><div class="row nw mt" style="align-items:flex-start">${m?face(m,'m'):face(a.id,'m')}<div class="grow">${m?`<b>${esc(m.name)}</b>`:'<b>Ο βοηθός σου</b>'}<p class="big" style="margin-top:4px">«${esc(a.t)}»</p></div></div><p class="dim sm">Είναι μια γνώμη. Η απόφαση είναι δική σου.</p><div class="stk mt">${ids.map(i=>`<div class="row nw">${face(i,'s')}<div class="grow">${K.pcard(i)}</div></div>`).join('')}</div>`);};
})();
