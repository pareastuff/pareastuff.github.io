/* Οι αποφάσεις και το αποτέλεσμά τους: πρόβλεψη πριν, εξήγηση μετά, και το σχέδιο κάθε παίκτη. */
(function(){
const K=globalThis.K,{clamp,per,song,sumPrep,fmt,H,A,ask,chance}=K;
const Z={tech:0,emo:0,stg:0,nerv:0,fit:0};
/* ---------- το σχέδιο ---------- */
K.PLANS={
 power:{n:'Μεγάλη φωνή',s:'Ψηλές νότες και δυνατά τραγούδια.',m:s=>s.range==='h'||s.energy>=4,go:'ψηλά ή δυνατά τραγούδια',ab:'Η μεγάλη νότα',abs:'Αν βγει, ανεβάζει πολύ τον βαθμό. Αν δεν βγει, τον ρίχνει.'},
 love:{n:'Αγαπημένος του κόσμου',s:'Γνωστά τραγούδια και επαφή με το κοινό.',m:s=>s.fam>=4,go:'γνωστά τραγούδια',ab:'Όλοι μαζί',abs:'Το κοινό τραγουδάει μαζί. Ανεβαίνει και η δημοφιλία.'},
 diff:{n:'Ο διαφορετικός',s:'Άγνωστα ή δύσκολα τραγούδια με δική {tou} σφραγίδα.',m:s=>s.fam<=2||s.diff>=4,go:'άγνωστα ή δύσκολα τραγούδια',ab:'Δική {tou} διασκευή',abs:'Όποιο τραγούδι κι αν πει, γίνεται σαν να γράφτηκε για τη φωνή {tou}.'}
};
K.PLN={power:'Μεγάλη φωνή',love:'Αγαπημέν[ος|η|ο] του κόσμου',diff:'[Ο διαφορετικός|Η διαφορετική|Το διαφορετικό]'};
K.planName=(S,id)=>{const P=S.P[id];return P&&P.plan?fmt(K.PLN[P.plan],{a:per(S,id)}):'';};
K.recPlan=p=>{const t=p.st,v={power:t.power*.55+t.hi*.45,love:t.warm*.4+t.stg*.35+t.emo*.25,diff:t.uniq*.65+t.agil*.35};return Object.keys(v).sort((a,b)=>v[b]-v[a])[0];};
K.planLv=P=>{const x=P.xp||0;return x>=8?3:x>=4?2:1;};
K.planNext=P=>{const x=P.xp||0;return x>=8?null:x>=4?[x-4,4]:[x,4];};
K.abChance=p=>clamp(.45+(p.st.hi-50)/100,.35,.9);
K.abReady=P=>!!(P.plan&&!P.abU&&K.planLv(P)>=2);
K.planFx=function(S,id,s,ctx){
  const P=S.P[id]; if(!P||!P.plan||ctx.noPlan) return null; const L=K.planLv(P),m=K.PLANS[P.plan].m(s),p=per(S,id),r=Object.assign({},Z);let ab=null;
  if(P.plan==='power'){r.tech+=L*2.5;if(m)r.stg+=L*5;} if(P.plan==='love'){r.emo+=L*3;if(m)r.stg+=L*4.5;} if(P.plan==='diff'){r.fit+=L*.6;if(m){r.fit+=L*.6;r.emo+=L*2;}}
  if(P.ab&&!ctx.noAb){
    if(P.plan==='power'){ if(ctx.luck===false){r.tech+=6;r.emo+=5;} else if(chance(S,K.abChance(p))){ab='ok';r.tech+=24;r.emo+=20;r.stg+=16;} else {ab='bad';r.tech-=18;r.nerv+=10;} }
    if(P.plan==='love'){ab='ok';r.emo+=16;r.stg+=22;} if(P.plan==='diff'){ab='ok';r.fit+=Math.max(4,19-K.fitPts(K.fitOf(p,s)));}
  }
  return {fx:r,m,ab};
};
/* μετά την εμφάνιση το σχέδιο προχωράει */
K.planAfter=function(S,id,s){
  const P=S.P[id],own=S.role==='judge'?P.t===0:id===S.me; if(!P.plan){ if(own)return; P.plan=K.recPlan(per(S,id)); }
  const l0=K.planLv(P); P.xp=(P.xp||0)+1+(s&&K.PLANS[P.plan].m(s)?1:0); P.up=K.planLv(P)>l0?1:0;
  if(P.ab){ if(P.plan==='love')P.pop=clamp(P.pop+10,0,100); P.ab=0; P.abU=1; }
};
H.plans=function(S){ const ids=(S.role==='judge'?S.T[0].m:S.P[S.me].t>=0?[S.me]:[]).filter(i=>!S.P[i].plan); if(ids.length)ask(S,{type:'plans',ids}); };
A.plans=function(S,p,a){ const m=a.m||{}; p.ids.forEach(id=>{const P=S.P[id];P.plan=K.PLANS[m[id]]?m[id]:K.recPlan(per(S,id));P.xp=P.xp||0;}); };
K.setPlan=function(S,id,k){ const P=S.P[id]; if(P.plan===k)return; P.plan=k; P.xp=0; };
/* ---------- αντίγραφο για υπολογισμούς: δεν αγγίζει ούτε την τύχη ούτε τη σεζόν ---------- */
const sim=K.simOf=(S,ids)=>{const P=Object.assign({},S.P);[].concat(ids).forEach(i=>{P[i]=Object.assign({},P[i]);});return Object.assign({},S,{P,rs:12345});};
const raw=(S,id,s,ctx)=>K.perf(sim(S,id),id,s,Object.assign({},ctx,{luck:false})).raw;

/* πρόβλεψη: από έως */
K.predict=function(S,id,s,ctx){
  ctx=ctx||{}; const c=raw(S,id,s,ctx), P=S.P[id], sp=(s.fam<=2?4:s.fam>=4?2:3)*.62*(ctx.risk?2.3:1), g=P.ab&&P.plan==='power'?5:0;
  return {c,lo:Math.max(0,Math.round(c-sp-1-g)),hi:Math.min(90,Math.round(c+sp+1+g))};
};
/* πριν μπουν οι ώρες: τι θα έβγαινε με μια συνηθισμένη πρόβα */
K.predictSong=function(S,id,s,o){
  o=o||{}; const Q=sim(S,id), j=Math.max(0,K.teamOf(S,id)), n=Math.max(1,o.hours||2), X=o.slot==='knock'||o.slot==='battle'?S.cur:S.lv, h=K.autoHours(Q,j,[id],n,1)[id];
  const pr=sumPrep(X&&X.prep&&X.prep[id],K.prepOf(Q,j,id,h,s,o.slot==='battle'?'duo':'solo'),K.kindBonus(o.k)); return K.predict(Q,id,s,{prep:pr,risk:o.k==='bold'});
};
/* πόσους βαθμούς δίνει κάθε επόμενη ώρα */
K.hourGain=function(S,id,s,X,h,j){
  const f=q=>{const Q=sim(S,id);return K.perf(Q,id,s,{prep:sumPrep(X.prep[id],K.prepOf(Q,j,id,q,s,'solo')),risk:X.risk&&X.risk[id],luck:false,acoustic:X.acoustic}).raw;}, b=f(h), out={now:b};
  ['tech','emo','stg','nerv','weak'].forEach(a=>{out[a]=f(Object.assign({},h,{[a]:(h[a]||0)+1}))-b;}); return out;
};
/* ---------- γιατί βγήκε αυτός ο βαθμός ---------- */
K.src=(X,id,l,fx)=>{ X.src=X.src||{}; (X.src[id]=X.src[id]||[]).push([l,fx]); };
const minus=(a,b)=>{const r=Object.assign({},Z,a);for(const k in Z)r[k]-=(b[k]||0);return r;};
K.explain=function(S,id,s,ctx,X,pf){
  const p=per(S,id), P=S.P[id], full=raw(S,id,s,ctx), out=[], add=(l,v)=>{v=Math.round(v);if(v)out.push([l,v]);}; let rest=Object.assign({},Z,ctx.prep);
  const f=K.fitPts(K.fitOf(p,s))-11; add(f>=0?'Το τραγούδι ταίριαζε στη φωνή '+K.G.t(p.g,'του|της|του'):'Το τραγούδι δεν ταίριαζε στη φωνή '+K.G.t(p.g,'του|της|του'),f);
  ((X&&X.src&&X.src[id])||[]).forEach(([l,fx])=>{ if(fx.fix){const Q=sim(S,id);Q.P[id].fix=Math.max(0,(P.fix||0)-fx.fix);add(l,full-K.perf(Q,id,s,Object.assign({},ctx,{luck:false})).raw);return;} rest=minus(rest,fx); add(l,full-raw(S,id,s,Object.assign({},ctx,{prep:minus(ctx.prep,fx)}))); });
  if(Object.values(rest).some(v=>Math.abs(v)>.4)) add(X&&X.kind==='battle'?'Οι πρόβες και η χημεία':'Όσα έγιναν στην πρόβα',full-raw(S,id,s,Object.assign({},ctx,{prep:minus(ctx.prep,rest)})));
  if(P.plan){ add('Σχέδιο: '+K.planName(S,id),raw(S,id,s,Object.assign({},ctx,{noAb:1}))-raw(S,id,s,Object.assign({},ctx,{noPlan:1}))); if(pf.ab)add(fmt(K.PLANS[P.plan].ab,{a:p})+(pf.ab==='ok'?' πέτυχε':' δεν βγήκε'),pf.abv||0); }
  if(pf.hit>1)add('Αδυναμία: '+K.WEAK[p.weak].n,-pf.hit);
  add(pf.luck>0?'Καλή τύχη':'Κακή τύχη',pf.luck);
  return [['Η φωνή '+K.G.t(p.g,'του|της|του'),pf.total-out.reduce((a,x)=>a+x[1],0)]].concat(out);
};
})();
