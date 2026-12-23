/* Συνέχεια της μηχανής: playoffs, cross battles, live, τελικός, ανατροπές, γεγονότα, τέλος σεζόν. */
(function(){
const K = globalThis.K = globalThis.K || {};
const {clamp,R,ri,rr,pick,chance,shuffle,fresh,fmt,H,A,front,ask,say,per,judge,mentor,human,song,F,addRel,join,drop,after,sumPrep,album}=K;
const Z=()=>({tech:0,emo:0,stg:0,nerv:0,fit:0});
const best=(S,v)=>{S.bestW=Math.max(S.bestW||0,v);};
const mine=K.mine=S=>S.role==='judge'?S.T[0].m.slice():(S.P[S.me]&&S.P[S.me].t>=0?[S.me]:[]);
/* ετοιμασία αντιπάλων με τους ίδιους κανόνες */
K.autoPrep=function(S,id,o){
  o=o||{}; const lv=S.lv, j=K.teamOf(S,id), L=K.songPool(S,[id],{theme:lv.theme}); let s;
  if(!lv.songs[id]){ const x=L[ri(S,Math.min(o.sharp?4:7,L.length))].s; K.useSong(S,x.id); lv.songs[id]=x.id; } s=song(S,lv.songs[id]);
  const n=S.T[j].m.length, h=K.autoHours(S,j,[id],Math.max(1,Math.round(K.hoursFor(S,j)/n)),S.cfg.difficulty==='hard'?.85:S.cfg.difficulty==='easy'?.5:.68)[id];
  lv.prep[id]=sumPrep(lv.prep[id],K.prepOf(S,j,id,h,s,'solo'));
  if(S.weeks[S.week].type!=='blind'&&S.P[id].plan&&K.abReady(S.P[id])&&['live','final'].includes(S.weeks[S.week].type)&&chance(S,.3))S.P[id].ab=1;
  if(o.stage){ lv.stage[id]=K.autoStage(S,id,s,lv.acoustic); lv.prep[id]=sumPrep(lv.prep[id],K.stagePrep(S,id,s,lv.stage[id]).prep); }
};
const newLv=(S,o)=>{S.lv=Object.assign({songs:{},prep:{},stage:{},theme:null,duet:{}},o||{});};

const rk=(S,id)=>S.lv.risk&&S.lv.risk[id], exp=(S,id,s,cx,pf,X)=>{ if(mine(S).includes(id))pf.parts=K.explain(S,id,s,cx,X||S.lv,pf); };

/* ---------- ψήφοι ---------- */
/* εμφάνιση 55, δημοφιλία 25, ιστορία και οθόνη 12, σειρά και θέμα 8, θόρυβος ±5 */
K.voteRows=function(S,list){
  const n=list.length, raw=list.map((x,i)=>{ const P=S.P[x.id], ord=n>1?40+60*i/(n-1):70, th=x.theme===undefined?1:x.theme;
    const r=[['Εμφάνιση',x.total/90*55],['Δημοφιλία',P.pop*.25],['Ιστορία και παρουσία στην οθόνη',P.scr*.12],['Σειρά και θέμα βραδιάς',(ord*.5+(th?50:15))*.08],['Απρόβλεπτο',rr(S,-5,5)]];
    return {id:x.id,total:x.total,r:r.map(y=>[y[0],Math.round(y[1]*10)/10]),v:r.reduce((a,b)=>a+b[1],0)}; });
  let sh=K.pct(raw.map(x=>Math.exp(x.v/10)));
  if(S.cfg.decider!=='public'){ /* κριτές: πόσο πείστηκαν από την εμφάνιση, ανάλογα με το γούστο τους */
    const jv=raw.map(x=>{let a=0;for(let j=0;j<4;j++)a+=x.total+(K.tasteOf(S,j,per(S,x.id))-60)*.25;return Math.exp(a/4/7);}), js=K.pct(jv), q=S.cfg.decider==='judges'?1:S.cfg.judgeShare/100;
    sh=K.pct(sh.map((v,i)=>v*(1-q)+js[i]*q)); raw.forEach((x,i)=>{x.jp=js[i];});
  }
  if(S.carry){ sh=K.pct(sh.map((v,i)=>v+(S.carry[raw[i].id]||1000/n))); raw.forEach(x=>{x.r.push(['Ψήφοι από την προηγούμενη βραδιά',Math.round((S.carry[x.id]||0)/10)]);}); S.carry=null; }
  raw.forEach((x,i)=>{x.p=sh[i];});
  return raw.sort((a,b)=>b.p-a.p||b.total-a.total||b.v-a.v);
};

/* ---------- πώς πήγαν οι ομάδες ---------- */
const toNight=(S,L,rows,win)=>{ S.night=S.night||[]; L.forEach(x=>{const r=rows.find(y=>y.id===x.id); S.night.push({id:x.id,team:x.team,total:x.total,song:x.song,text:x.text,p:r?r.p:0,win:win?x.id===win:null});}); };
K.NIGHT={
 hi:K.lines(`Δεν λέω τίποτα. Κοιτάξτε μόνο τον πίνακα.
Απόψε θα κοιμηθώ με το χαμόγελο.
Να μου κρατήσετε και μια θέση στην επόμενη πρωτιά.
Αυτή η ομάδα τραγουδάει και στο πάρκινγκ.
Το είχα πει από τις ακροάσεις. Κανείς δεν σημείωνε.
Μην με συγχαίρετε. Εντάξει, λίγο.
Οι άλλοι ας κάνουν πρόβα και την Κυριακή.
Τόσο καλά δεν τους είχα ακούσει ούτε στην πρόβα.
Απόψε η καρέκλα μου ήταν πολύ αναπαυτική.
Χρειάζομαι μεγαλύτερο ράφι.
Κερνάω. Μόνο τη δική μου ομάδα, όμως.
Ας γράψει κάποιος την ημερομηνία.`),
 lo:K.lines(`Το μηχάνημα με τους βαθμούς θέλει σέρβις.
Κρατάμε δυνάμεις. Αυτό είναι το σχέδιο. Τώρα το σκέφτηκα.
Την άλλη εβδομάδα τα λέμε.
Απόψε δεν ακούω τίποτα, έχω νερό στο αυτί.
Φταίω εγώ. Θα το πω μία φορά και δεν θα ξανακουστεί.
Αύριο στις εννιά, όλοι πρόβα. Χωρίς καφέ.
Μην κοιτάτε εμένα. Κοιτάξτε τα φώτα, ήταν χαμηλά.
Τελευταία θέση, πρώτη θέα στις πλάτες των άλλων.
Κάποιος να κλείσει αυτή την οθόνη.
Σας αφήνω να προπορεύεστε. Είναι ευγένεια.
Το κοινό ήταν κουρασμένο. Εγώ περισσότερο.
Έχω δει και χειρότερα. Όχι σήμερα.`)};
H.teamNight=function(S){
  const N=S.night||[]; if(!N.length) return; const w=S.weeks[S.week].type, own=S.role==='judge'?0:K.teamOf(S,S.me);
  const rows=[0,1,2,3].map(j=>{ const L=N.filter(x=>x.team===j).sort((a,b)=>b.total-a.total), n=L.length;
    return {j,n,avg:n?Math.round(L.reduce((a,x)=>a+x.total,0)/n*10)/10:null,stay:S.T[j].m.slice(),out:L.filter(x=>S.P[x.id].st==='out'||S.P[x.id].st==='gone').map(x=>x.id),perfs:L,votes:w==='live'?L.reduce((a,x)=>a+x.p,0):null,won:w==='cross'?L.filter(x=>x.win).length:null}; });
  rows.sort((a,b)=>(b.avg===null?-1:b.avg)-(a.avg===null?-1:a.avg)||a.j-b.j);
  const prev=w==='live'?S.nightRank:null, rk={}; rows.forEach((r,i)=>{ if(!r.n){r.rank=null;return;} r.rank=i+1; rk[r.j]=i+1; if(prev&&prev[r.j])r.mv=prev[r.j]-r.rank; });
  if(w==='live') S.nightRank=rk;
  const P=rows.filter(r=>r.n), hi=P[0], lo=P[P.length-1], c=[[hi,'hi'],[lo,'lo']].filter(x=>P.length>1&&!human(S,x[0].j)); let say1=null;
  if(c.length){ const x=pick(S,c); say1={judge:S.T[x[0].j].judge,t:fresh(S,'night'+x[1],K.NIGHT[x[1]])}; }
  ask(S,{type:'teams',phase0:w,own,rows,say:say1});
};
A.teams=()=>{};

/* ---------- playoffs ---------- */
H.poStart=function(S){ newLv(S); const w=S.weeks[S.week]; S.po=[0,1,2,3].map(j=>({j,w:0})); if(w.n>1){shuffle(S,[1,2,3]).slice(0,2).forEach(j=>{S.po[j].w=1;});} };
H.po=function(S){
  const wi=S.weeks[S.week].wi, js=S.po.filter(x=>x.w===wi||(x.w>=S.weeks[S.week].n&&wi===0)).map(x=>x.j), q=[];
  const own=S.role==='judge'?0:K.teamOf(S,S.me);
  js.sort((a,b)=>(a===own?-1:0)-(b===own?-1:0));
  js.forEach(j=>{ const ids=S.T[j].m.filter(i=>!S.P[i].golden); const my=ids.filter(i=>mine(S).includes(i)); my.forEach(id=>q.push({t:'askSong',id})); if(my.length)q.push({t:'askHours',ids:my}); if(S.role==='voice'&&my.length)q.push({t:'askNote',slot:'live'}); q.push({t:'poShow',j}); });
  front(S,...q);
};
H.askSong=(S,t)=>ask(S,{type:'song',id:t.id,opts:K.songOptions(S,[t.id],{theme:S.lv.theme}),slot:'live',theme:S.lv.theme});
H.askHours=(S,t)=>ask(S,{type:'hours',ids:t.ids,total:S.role==='judge'?K.hoursFor(S,0):3,slot:'live'});
H.poShow=function(S,t){
  const j=t.j, ph=S.rec.phases[S.weeks[S.week].pi], ids=S.T[j].m.filter(i=>!S.P[i].golden), gold=S.T[j].m.length-ids.length, keep=Math.max(0,ph.end-gold);
  ids.filter(i=>!mine(S).includes(i)).forEach(i=>K.autoPrep(S,i));
  const L=shuffle(S,ids).map(id=>{const s=song(S,S.lv.songs[id]),cx={prep:S.lv.prep[id],risk:rk(S,id)},pf=K.perf(S,id,s,cx);exp(S,id,s,cx,pf);pf.text=K.showLine(S,id,pf.total);after(S,id,pf,s);best(S,pf.total);return Object.assign({id,song:s.id,team:j},pf);});
  const rows=K.voteRows(S,L), pub=keep>=2?keep-1:keep===1?0:0, safe=rows.slice(0,pub).map(r=>r.id), rest=rows.slice(pub).map(r=>r.id);
  toNight(S,L,rows);
  const P={type:'poVotes',j,rows,safe,rest,pick:keep-pub};
  const seen=human(S,j)||(S.role==='voice'&&ids.includes(S.me));
  if(seen) front(S,{t:'ask',p:{type:'show',title:'Playoffs: '+(S.role==='judge'?'η ομάδα σου':'η ομάδα σας'),perfs:L}},{t:'ask',p:P});
  else { P.auto=1; K.poPick(S,P,null); }
};
H.ask=(S,t)=>ask(S,t.p); A.show=()=>{};
A.poVotes=function(S,p,a){ K.poPick(S,p,a.ids||(a.id?[a.id]:null)); };
K.poPick=function(S,p,ids){
  const j=p.j; let keep=[]; if(p.pick>0){ if(human(S,j)&&ids)keep=ids.filter(x=>p.rest.includes(x)).slice(0,p.pick);
    const o=p.rest.filter(x=>!keep.includes(x)).map(id=>{const r=p.rows.find(x=>x.id===id);return[r.total+(K.tasteOf(S,j,per(S,id))-60)*.2+(S.P[id].trust-50)*.08+rr(S,-3,3),id];}).sort((a,b)=>b[0]-a[0]).map(x=>x[1]); while(keep.length<p.pick&&o.length)keep.push(o.shift()); }
  const out=p.rest.filter(x=>!keep.includes(x)); keep.forEach(id=>{S.P[id].trust=clamp(S.P[id].trust+8,0,100);}); out.forEach(id=>drop(S,id,'playoffs'));
  if(S.role==='voice'){ const im=p.rows.some(r=>r.id===S.me); if(im&&out.includes(S.me)) K.voiceOut(S); else if(im) say(S,{title:p.safe.includes(S.me)?'Σε έσωσε το κοινό':'Σε κράτησε ο κριτής σου',lines:['Περνάς στα live.'],ids:[S.me]}); }
};

/* ---------- cross battles ---------- */
H.crossStart=function(S){ const ph=S.rec.phases[S.weeks[S.week].pi]; newLv(S); const c=ph.start-ph.end, n=S.weeks[S.week].n; S.cr={end:ph.end,idle:S.T.map(t=>t.m.filter(i=>!S.P[i].golden)),turns:[],res:[],left:[c,c,c,c]}; for(let k=0;k<c;k++)shuffle(S,[0,1,2,3]).forEach(j=>S.cr.turns.push(j)); S.cr.per=Math.ceil(S.cr.turns.length/n); };
H.crossWeek=function(S){ const q=S.cr.turns.splice(0,S.weeks[S.week].wi===S.weeks[S.week].n-1?999:S.cr.per); front(S,...q.map(j=>({t:'cross',j}))); };
const crossOpp=(S,j)=>[0,1,2,3].filter(k=>k!==j&&S.cr.idle[k].length>S.cr.left[k]);
H.cross=function(S,t){
  const j=t.j, c=S.cr; c.left[j]--; const own=c.idle[j]; let opp=crossOpp(S,j); if(!opp.length) opp=[0,1,2,3].filter(k=>k!==j&&c.idle[k].length); if(!own.length||!opp.length) return;
  if(human(S,j)){ ask(S,{type:'cross',own:own.slice(),opp:opp.map(k=>({j:k,ids:c.idle[k].slice()}))}); return; }
  const a=pick(S,own), k=pick(S,opp), q=x=>K.quality(per(S,x)), b=c.idle[k].slice().sort((x,y)=>Math.abs(q(x)-q(a)+4)-Math.abs(q(y)-q(a)+4))[chance(S,.6)?0:ri(S,c.idle[k].length)];
  K.crossSet(S,j,a,k,b);
};
A.cross=function(S,p,a){ const own=p.own.includes(a.a)?a.a:pick(S,p.own), o=p.opp.find(x=>x.ids.includes(a.b))||p.opp[0], b=o.ids.includes(a.b)?a.b:pick(S,o.ids); addRel(S,S.T[0].judge,S.T[o.j].judge,-4); K.crossSet(S,0,own,o.j,b); };
K.crossSet=function(S,j,a,k,b){ const c=S.cr; c.idle[j]=c.idle[j].filter(x=>x!==a); c.idle[k]=c.idle[k].filter(x=>x!==b); const me=[a,b].filter(x=>mine(S).includes(x)), q=[];
  if(S.role==='judge'&&k===0) q.push({t:'msg',title:'Πρόκληση!',lines:[F(S,'{^JN} στέλνει {A} απέναντι {S2}.',a,b,{j:judge(S,j)})],ids:[a,b]});
  me.forEach(id=>q.push({t:'askSong',id})); if(me.length)q.push({t:'askHours',ids:me}); if(S.role==='voice'&&me.length)q.push({t:'askNote',slot:'live'}); q.push({t:'crossShow',j,a,k,b}); front(S,...q); };
H.crossShow=function(S,t){
  const L=[t.a,t.b].map((id,i)=>{ if(!mine(S).includes(id))K.autoPrep(S,id); const s=song(S,S.lv.songs[id]),cx={prep:S.lv.prep[id],risk:rk(S,id)}, pf=K.perf(S,id,s,cx); exp(S,id,s,cx,pf); pf.text=K.showLine(S,id,pf.total); after(S,id,pf,s); best(S,pf.total); return Object.assign({id,song:s.id,team:i?t.k:t.j},pf); });
  const rows=K.voteRows(S,L); S.cr.res.push({win:rows[0].id,lose:rows[1].id,p:rows[0].p,lp:rows[1].p,lt:rows[1].total}); toNight(S,L,rows,rows[0].id);
  const seen=S.role==='judge'?t.j===0||t.k===0:[t.a,t.b].includes(S.me);
  if(seen) front(S,{t:'ask',p:{type:'show',title:'Cross battle',perfs:L}},{t:'ask',p:{type:'votes',rows,out:[],cross:rows[0].id,title:'Το κοινό αποφάσισε'}});
  else S.sum.push({t:F(S,'Cross battle: {N} νίκησε {A2} με '+K.pc(rows[0].p)+'.',rows[0].id,rows[1].id),id:rows[0].id});
};
A.votes=()=>{};
H.crossEnd=function(S){
  const c=S.cr, lose=c.res.slice(); lose.forEach(x=>{x.j=K.teamOf(S,x.lose);drop(S,x.lose,'cross');});
  for(let j=0;j<4;j++){ const T=S.T[j];
    while(T.m.length<c.end){ const L=lose.filter(x=>x.j===j&&S.P[x.lose].st==='out').sort((a,b)=>b.lp-a.lp||b.lt-a.lt), id=L.length?L[0].lose:S.outs[S.outs.length-1]; join(S,id,j); S.sum.push({t:F(S,L.length?'{^N} έχασε, αλλά με το καλύτερο ποσοστό από τους χαμένους της ομάδας. Επιστρέφει, για να μείνουν '+c.end+' ανά ομάδα.':'{^N} επιστρέφει για να συμπληρωθεί η ομάδα {JG}.',id,null,{j:judge(S,j)}),id}); }
    while(T.m.length>c.end){ const cand=T.m.filter(i=>!S.P[i].golden).map(id=>{const r=c.res.find(x=>x.win===id);return[r?r.p:0,S.P[id].pop,id];}).sort((a,b)=>a[0]-b[0]||a[1]-b[1]), id=cand[0][2]; drop(S,id,'cross'); S.sum.push({t:F(S,'Η ομάδα {JG} είχε παραπάνω από '+c.end+'. Φεύγει {N}, με την πιο μικρή στήριξη.',id,null,{j:judge(S,j)}),id}); }
  }
  if(S.role==='voice'&&S.P[S.me].st==='out') K.voiceOut(S);
};

/* ---------- live ---------- */
K.planNight=function(S){ const w=S.weeks[S.week], el=S.rec.elims.slice(w.wi), cur=K.alive(S).length+(S.tw[S.week]||[]).filter(x=>x==='second').length*0, go=cur-S.rec.F; const sum=el.reduce((a,b)=>a+b,0); return sum===go?el[0]:Math.max(1,Math.ceil(go/el.length)); };
H.liveStart=function(S){
  const w=S.weeks[S.week], tw=S.tw[S.week]||[], fin=w.type==='final'; newLv(S,{acoustic:tw.includes('acoustic'),public:tw.includes('public'),jd:tw.includes('judgeDuet')||fin,double:tw.includes('double'),nobody:tw.includes('nobody'),imm:tw.includes('immune')});
  if(S.role==='judge'&&!S.T[0].m.length) say(S,{title:'Άδεια ομάδα',lines:['Δεν έχεις κανέναν στη σκηνή απόψε. Η καρέκλα σου μένει, το μικρόφωνό σου μένει, και οι κάμερες σε ψάχνουν σε κάθε χειροκρότημα.'],judge:S.T[0].judge});
  const m=[]; if(S.lv.acoustic)m.push('Ακουστική βραδιά: μία φωνή, ένα όργανο. Το σκηνικό δεν βοηθάει κανέναν.'); if(S.lv.public)m.push('Το κοινό διαλέγει: τα τραγούδια της βραδιάς τα ψήφισαν στο σπίτι.'); if(tw.includes('judgeDuet'))m.push('Ντουέτο με τον κριτή: ανεβαίνουν και οι κριτές, και μετράει.');
  if(m.length) front(S,{t:'msg',art:'twist',title:'Ανατροπή',lines:m});
  if(!fin){ if(S.cfg.theme==='pick'&&S.role==='judge') front(S,{t:'ask',p:{type:'theme',opts:shuffle(S,K.THEMES.slice(1)).slice(0,4).map(t=>t.k).concat(['free'])}});
    else if(S.cfg.theme!=='none'){ S.lv.theme=fresh(S,'theme',K.THEMES.slice(1).map(t=>t.k)); front(S,{t:'msg',art:'week',title:'Το θέμα της βραδιάς',lines:['«'+K.themeOf(S.lv.theme).n+'». Όποιος μένει στο θέμα κερδίζει λίγο στην ψήφο.']}); } }
};
A.theme=function(S,p,a){ S.lv.theme=p.opts.includes(a.k)?a.k:p.opts[0]; if(S.lv.theme==='free')S.lv.theme=null; };
H.livePrep=function(S){
  const ids=mine(S), q=[]; if(!ids.length) return;
  if(S.lv.public){ ids.forEach(id=>{const o=K.songOptions(S,[id],{theme:S.lv.theme}); const x=o.slice().sort((a,b)=>song(S,b.s).fam-song(S,a.s).fam)[0]; K.useSong(S,x.s); S.lv.songs[id]=x.s;}); q.push({t:'msg',title:'Τι ψήφισε το κοινό',list:ids.map(id=>({id,t:per(S,id).name+': «'+song(S,S.lv.songs[id]).title+'»'}))}); }
  else ids.forEach(id=>q.push({t:'askSong',id}));
  if(S.lv.jd) q.push({t:'askJduet'});
  q.push({t:'askHours',ids}); if(S.role==='voice')q.push({t:'askNote',slot:'live'}); ids.forEach(id=>q.push({t:'askStage',id})); if(S.role==='judge')q.push({t:'askDirect',id:pick(S,ids)}); front(S,...q);
};
/* η σκηνοθεσία: τέσσερα σήματα σε φώτα, κάμερα, μπάντα για έναν δικό σου */
H.askDirect=(S,t)=>ask(S,{type:'direct',id:t.id,song:S.lv.songs[t.id],k:[0,1,2,3].map(()=>fresh(S,'cue',K.cues.map((_,i)=>i)))});
A.direct=function(S,p,a){ const q=clamp(a.q===undefined?.5:a.q,0,1); {const fx={stg:(q-.4)*22,emo:(q-.5)*8}; K.src(S.lv,p.id,q>=.5?'Η σκηνοθεσία σου βοήθησε':'Η σκηνοθεσία σου μπέρδεψε',fx); S.lv.prep[p.id]=sumPrep(S.lv.prep[p.id],fx);} };
/* η ανακοίνωση: πόσο θα περιμένουν. Μετράει στην τηλεθέαση, όχι στο αποτέλεσμα */
H.askAnn=(S,t)=>ask(S,{type:'ann',fin:t.fin});
A.ann=function(S,p,a){ const q=clamp(a.q===undefined?.5:a.q,0,1); S.rating=clamp(S.rating+(q-.4)*(p.fin?3.5:2),5,65); S.fame=clamp(S.fame+(q>.75?2:q<.25?-2:0),0,100); S.annQ=q; };
H.askStage=(S,t)=>ask(S,{type:'stage',id:t.id,song:S.lv.songs[t.id],acoustic:!!S.lv.acoustic,words:{calm:fresh(S,'wcalm',K.WORDS.calm),fire:fresh(S,'wfire',K.WORDS.fire),own:fresh(S,'wown',K.WORDS.own)}});
A.stage=function(S,p,a){ const s=song(S,p.song); let o=a.o||K.autoStage(S,p.id,s,p.acoustic); if(p.acoustic){o=Object.assign({},o,{set:'spot',band:'solo',move:'still'});} S.lv.stage[p.id]=o; const r=K.stagePrep(S,p.id,s,o); if(p.acoustic){r.prep.stg=0;r.parts.forEach(x=>{x[2].stg=0;});} r.parts.forEach(x=>K.src(S.lv,p.id,x[1],x[2])); S.lv.prep[p.id]=sumPrep(S.lv.prep[p.id],r.prep); (S.lv.why=S.lv.why||{})[p.id]=r.why; };
H.askJduet=S=>ask(S,{type:'jduet',ids:mine(S)});
K.JD={back:{n:'Μένεις ένα βήμα πίσω',s:'Δεύτερη φωνή, κοιτάς {A}.',fx:{emo:9,nerv:-10},fame:1},even:{n:'Μοιράζεστε τη σκηνή',s:'Στροφή εσύ, στροφή {N}, μαζί στο τέλος.',fx:{tech:4,stg:6,emo:3},fame:1},front:{n:'Βγαίνεις μπροστά',s:'Το κοινό σε λατρεύει. Και σε κοιτάει.',fx:{stg:6,emo:-8,tech:-3},fame:4}};
A.jduet=function(S,p,a){ const k=K.JD[a.k]?a.k:'even'; S.lv.duet.k=k; S.fame=clamp(S.fame+K.JD[k].fame,0,100); };
const jdFx=(S,id)=>{ if(!S.lv.jd)return null; const j=K.teamOf(S,id); if(S.role==='judge'&&j===0)return K.JD[S.lv.duet.k||'even'].fx; const fl=judge(S,j).flawKey; return K.JD[fl==='spotlight'?'front':fl==='mother'||fl==='grudge'?'back':'even'].fx; };
H.liveShow=function(S){
  const all=K.alive(S), my=mine(S), fin=false; all.filter(i=>!my.includes(i)).forEach(i=>K.autoPrep(S,i,{stage:1}));
  const L=shuffle(S,all).map(id=>{ const s=song(S,S.lv.songs[id]), th=K.themeFits(S.lv.theme,s), jx=jdFx(S,id), cx={prep:sumPrep(S.lv.prep[id],jx),acoustic:S.lv.acoustic,risk:rk(S,id)}, pf=K.perf(S,id,s,cx); if(jx&&mine(S).includes(id))K.src(S.lv,id,'Το ντουέτο με τον κριτή',jx); exp(S,id,s,cx,pf); pf.text=K.showLine(S,id,pf.total); after(S,id,pf,s); best(S,pf.total); return Object.assign({id,song:s.id,team:K.teamOf(S,id),stage:S.lv.stage[id],theme:th},pf); });
  let e=K.planNight(S); const ann=e, w=S.weeks[S.week], left=w.n-1-w.wi; if(S.lv.nobody)e=0; else if(S.lv.double&&all.length-e-1>=S.rec.F+left)e++;
  const rows=K.voteRows(S,L), im=S.immune; S.immune=null; const cand=rows.filter(r=>r.id!==im); e=Math.min(e,cand.length-1); const out=e?cand.slice(-e).map(r=>r.id):[];
  toNight(S,L,rows);
  rows.forEach((r,i)=>{const h=S.P[r.id].hist.slice(-1)[0]; if(h){h.p=r.p;h.pr=i+1;h.pn=rows.length;}});
  if(S.lv.nobody){ S.carry={}; rows.forEach(r=>S.carry[r.id]=r.p); }
  const top=L.slice().sort((a,b)=>b.total-a.total)[0].id;
  const V={type:'votes',rows,out:out.slice(),ann,im:im&&rows.some(r=>r.id===im)?im:null,nobody:S.lv.nobody,extra:out.length>ann,title:'Τα αποτελέσματα'};
  if(S.lv.imm&&!out.includes(top)){ S.immune=top; V.newIm=top; } else if(S.lv.imm){ const t2=L.filter(x=>!out.includes(x.id)).sort((a,b)=>b.total-a.total)[0].id; S.immune=t2; V.newIm=t2; }
  S.lastLive=V.rows.map(r=>({id:r.id,p:r.p}));
  front(S,{t:'ask',p:{type:'show',title:S.lv.theme?K.themeOf(S.lv.theme).n:'Live',perfs:L,live:1}},...(S.role==='judge'?[{t:'askAnn'}]:[]),{t:'ask',p:V},{t:'liveOut',out});
};
H.liveOut=function(S,t){
  t.out.forEach(id=>{ const j=K.teamOf(S,id); drop(S,id,'live'); if(S.role==='judge'&&j===0) album(S,'bye',F(S,'{^N} αποχαιρέτησε τη σκηνή των live.',id),[id]); });
  if(S.role==='voice'&&t.out.includes(S.me)) K.voiceOut(S);
  if(S.role==='judge'&&t.out.length&&!S.T[0].m.length&&t.out.some(id=>S.P[id].from===0)) say(S,{title:'Κανένας δικός σου',lines:['Η ομάδα σου τελείωσε απόψε. Μένεις στην καρέκλα ως σχολιαστής, και οι άλλοι κριτές αποφεύγουν το βλέμμα σου.'],judge:S.T[0].judge});
};
/* ---------- τελικός ---------- */
H.finalPrep=function(S){ const my=mine(S), q=[]; my.forEach(id=>q.push({t:'askSong',id})); if(my.length)q.push({t:'askJduet'}); my.forEach(id=>q.push({t:'askOwn',id})); if(my.length)q.push({t:'askHours',ids:my}); if(S.role==='voice'&&my.length)q.push({t:'askNote',slot:'live'}); my.forEach(id=>q.push({t:'askStage',id})); if(S.role==='judge'&&my.length)q.push({t:'askDirect',id:pick(S,my)}); front(S,...q); };
K.ownTitles=function(S,id){ const p=per(S,id), W={truth:['Τώρα που ρώτησες','Χωρίς φίλτρο','Το λέω μια φορά'],fame:['Το όνομά μου με φώτα','Πρώτη σελίδα','Κοίτα ψηλά'],family:['Για το σπίτι','Κυριακή στις δύο','Μας ακούς;'],craft:['Χίλιες ώρες','Σωστό με την πρώτη','Μετρονόμος'],free:['Από δω και πέρα','Ανοιχτή πόρτα','Δικό μου'],chance:['Δεύτερη φορά','Αργά, αλλά ήρθα','Ξανά από την αρχή'],team:['Όσοι ήμασταν','Μία καρέκλα ακόμα','Στο ίδιο τραπέζι'],story:['Έτσι έγινε','Άκου να δεις','Μια ιστορία για το τέλος']}; return shuffle(S,W[p.want]); };
H.askOwn=(S,t)=>ask(S,{type:'own',id:t.id,titles:K.ownTitles(S,t.id)});
K.OWN={slow:{n:'Σαν εξομολόγηση',fx:{emo:8,stg:-3}},big:{n:'Σαν ύμνος',fx:{stg:8,tech:2,nerv:4}},odd:{n:'Σαν κάτι που δεν έχει ξανακουστεί',fx:{fit:2,nerv:3}}};
A.own=function(S,p,a){ (S.lv.own=S.lv.own||{})[p.id]={title:p.titles[clamp(a.i|0,0,2)],k:K.OWN[a.k]?a.k:'slow'}; };
H.final=function(S){
  const all=K.alive(S), my=mine(S); S.lv.own=S.lv.own||{}; all.filter(i=>!my.includes(i)).forEach(i=>{K.autoPrep(S,i,{stage:1,sharp:1});S.lv.own[i]={title:K.ownTitles(S,i)[0],k:pick(S,['slow','big','odd'])};});
  const sum={}, rounds=[]; all.forEach(i=>sum[i]=0);
  const run=(name,w,fn)=>{ const L=shuffle(S,all).map(id=>{const [s,prep,stage]=fn(id); const cx={prep}, pf=K.perf(S,id,s,cx); exp(S,id,s,cx,pf,w===.4?S.lv:{}); pf.text=K.showLine(S,id,pf.total); after(S,id,pf,s); best(S,pf.total); sum[id]+=pf.total*w; return Object.assign({id,song:s.id,songT:s.title,team:K.teamOf(S,id),stage},pf);}); rounds.push({t:'ask',p:{type:'show',title:'Τελικός: '+name,perfs:L,live:1,fin:1}}); };
  run('σόλο',.4,id=>[song(S,S.lv.songs[id]),S.lv.prep[id],S.lv.stage[id]]);
  run('ντουέτο με τον κριτή',.25,id=>{ const J=judge(S,K.teamOf(S,id)); const L=K.songPool(S,[id],{duet:1}).filter(x=>x.s.duet||x.f>.6); const s=(L[0]||K.songPool(S,[id])[0]).s; K.useSong(S,s.id); const m=J.taste.g[s.genre]||.3; return [s,sumPrep(jdFx(S,id),{fit:m>.7?1.5:0,tech:4}),{set:'stairs',light:'pink',band:'full',move:'walk',fit:'smart',duet:K.teamOf(S,id)}]; });
  run('δικό τους τραγούδι',.35,id=>{ const p=per(S,id), o=S.lv.own[id]; const s={id:'own'+id,title:o.title,genre:p.genres[0],range:p.st.hi>=p.st.lo?'h':'l',diff:3,energy:o.k==='big'?4:o.k==='slow'?2:3,mood:'ελπίδα',needs:['emo','uniq'],fam:1,duet:0,peak:3}; S.XS[s.id]=s; const h=Object.assign({},S.lv.prep[id]); return [s,sumPrep({tech:h.tech*.6,emo:h.emo*.6,nerv:h.nerv*.6},K.OWN[o.k].fx),{set:o.k==='slow'?'spot':o.k==='big'?'fire':'city',light:o.k==='slow'?'gold':o.k==='big'?'pink':'violet',band:o.k==='slow'?'solo':'full',move:'walk',fit:'wow'}]; });
  const rows=K.voteRows(S,shuffle(S,all).map(id=>({id,total:Math.round(sum[id])})));
  S.finalRows=rows; S.champ=rows[0].id; S.champT=K.teamOf(S,rows[0].id);
  front(S,...rounds,...(S.role==='judge'?[{t:'askAnn',fin:1}]:[]),{t:'ask',p:{type:'votes',rows,out:[],fin:1,win:rows[0].id,title:'Ο τελικός'}},{t:'crown'});
};
H.crown=function(S){ const id=S.champ, P=S.P[id]; P.pop=clamp(P.pop+20,0,100); if(S.role==='judge'&&S.champT===0){S.stats.wins=1;S.fame=clamp(S.fame+10,0,100);S.rating+=2;} album(S,'win',F(S,'{^N} κέρδισε τη σεζόν '+S.season+'.',id),[id]); ask(S,{type:'crown',id,j:S.champT,rows:S.finalRows}); };
A.crown=()=>{};

/* ---------- ανατροπές ---------- */
K.mkDuo=function(S,a,b){
  const p=per(S,a),q=per(S,b), id='d'+(++S.nx), st={}; for(const k in p.st) st[k]=Math.round(k==='nerv'?Math.min(p.st[k],q.st[k])*.6+Math.max(p.st[k],q.st[k])*.4:Math.max(p.st[k],q.st[k])*.6+Math.min(p.st[k],q.st[k])*.4);
  S.X[id]={id,name:(p.n||p.name)+' και '+(q.n||q.name),duo:[a,b],g:'n',age:Math.round((p.age+q.age)/2),job:'Ντουέτο έκπληξη',timbre:p.timbre,genres:[...new Set([p.genres[0],q.genres[0],'duo'].concat(p.genres,q.genres))].slice(0,4),weak:p.st[K.WEAK[p.weak].st]<q.st[K.WEAK[q.weak].st]?p.weak:q.weak,want:'team',quote:'Εμείς οι δύο δεν γνωριζόμασταν πριν δύο εβδομάδες.',why:'Τους ένωσε το σόου.',secret:'τσακώθηκαν για το ποιος θα μπει πρώτος στο όνομα',st,look:p.look,look2:q.look,name0:'ντουέτο '+(p.n||p.name)+' και '+(q.n||q.name)};
  S.X[id].n='ντουέτο '+(p.n||p.name)+' και '+(q.n||q.name); return id;
};
K.joinDuo=function(S,j,a,b){ const id=K.mkDuo(S,a,b); S.P[id]=Object.assign(K.newP(S.X[id]),{pop:Math.max(S.P[a].pop,S.P[b].pop)+5,trust:Math.round((S.P[a].trust+S.P[b].trust)/2),scr:25}); S.T[j].m=S.T[j].m.filter(x=>x!==a&&x!==b); [a,b].forEach(x=>{S.P[x].st='duo';S.P[x].t=-1;}); join(S,id,j); return id; };
const refill=function(S,j,why){ /* η θέση που άδειασε συμπληρώνεται από όσους αποκλείστηκαν */
  const c=K.reject(S).concat(S.outs).filter((x,i,a)=>a.indexOf(x)===i&&(S.P[x].st==='out'||S.P[x].st==='late')&&x!==(why&&why.not)); if(!c.length)return;
  const top=c.map(id=>[K.quality(per(S,id))+(S.P[id].hist.length?6:0)+(S.P[id].pop-30)*.2,id]).sort((a,b)=>b[0]-a[0]).slice(0,12).map(x=>x[1]);
  if(human(S,j)) front(S,{t:'ask',p:{type:'fill',kind:'replace',need:1,list:top}}); else { const id=pick(S,top.slice(0,4)); join(S,id,j); S.sum.push({t:F(S,'Στην ομάδα {JG} μπαίνει {N} στη θέση που άδειασε.',id,null,{j:judge(S,j)}),id}); } return top;
};
H.tw_duo=function(S){
  const c=[]; for(let j=0;j<4;j++){ if(S.role==='voice'&&S.T[j].m.includes(S.me)&&S.T[j].m.length<3)continue; const m=S.T[j].m.filter(i=>!S.P[i].golden&&i!==S.me&&!per(S,i).famous); if(m.length>=3)c.push(j); }
  const j=S.role==='judge'&&c.includes(0)&&chance(S,.6)?0:pick(S,c); if(j===undefined)return; const m=S.T[j].m.filter(i=>!S.P[i].golden&&i!==S.me&&!per(S,i).famous);
  let bp=null; for(let a=0;a<m.length;a++)for(let b=a+1;b<m.length;b++){const v=K.chem(S,m[a],m[b])+R(S)*20-(K.quality(per(S,m[a]))+K.quality(per(S,m[b])))*.2;if(!bp||v>bp[0])bp=[v,m[a],m[b]];}
  if(human(S,j)){ ask(S,{type:'duo',a:bp[1],b:bp[2],chem:K.chem(S,bp[1],bp[2])}); return; }
  const id=K.joinDuo(S,j,bp[1],bp[2]); say(S,{art:'twist',title:'Ντουέτο έκπληξη',lines:[F(S,'{^JN} ένωσε {A} με {A2}. Από σήμερα είναι ένας διαγωνιζόμενος.',bp[1],bp[2],{j:judge(S,j)})],ids:[id]}); refill(S,j);
};
A.duo=function(S,p,a){
  if(!a.yes){ S.P[p.a].trust-=2; S.P[p.b].trust+=2; say(S,{art:'twist',title:'Δύο σόλο, όπως πριν',lines:['Η παραγωγή αναστενάζει. Εκείνοι, όχι απαραίτητα.'],ids:[p.a,p.b]}); return; }
  const y=S.P[p.a].trust+S.P[p.b].trust+p.chem*.6+R(S)*40; if(y<100){ [p.a,p.b].forEach(x=>S.P[x].trust=clamp(S.P[x].trust-5,0,100)); say(S,{art:'twist',title:'Δεν δέχτηκαν',lines:[F(S,'{^N} είπε όχι πριν τελειώσεις τη φράση. Μένουν σόλο και λίγο ενοχλημένοι.',pick(S,[p.a,p.b]))],ids:[p.a,p.b]}); return; }
  const id=K.joinDuo(S,0,p.a,p.b); S.fame=clamp(S.fame+2,0,100); album(S,'duo','Γεννήθηκε το '+S.X[id].n+'.',[id]); say(S,{art:'twist',title:'Ντουέτο έκπληξη',lines:['Δέχτηκαν. Από σήμερα είναι ένας διαγωνιζόμενος. Έμεινε μια θέση κενή, και την παίρνει κάποιος από την εφεδρεία.'],ids:[id]}); const q=S.q.shift(); refill(S,0); S.q.unshift(q);
};
H.tw_second=function(S){
  const L=S.outs.filter(id=>S.P[id].st==='out'&&S.P[id].hist.length&&id!==S.me).map(id=>[S.P[id].pop+S.P[id].hist.slice(-1)[0].v*.6+rr(S,-6,6),id]).sort((a,b)=>b[0]-a[0]); if(!L.length)return; const id=L[0][1], was=S.P[id].from;
  if(S.role==='judge'){ ask(S,{type:'second',id,was}); return; } K.secondGo(S,id,was,false);
};
A.second=(S,p,a)=>K.secondGo(S,p.id,p.was,!!a.call);
K.secondGo=function(S,id,was,call){
  const p=per(S,id), rows=[0,1,2,3].map(j=>[Math.max(...p.genres.map(g=>judge(S,j).taste.g[g]||.25))*30+(j===was?6:0)+rr(S,0,8)+(j===0&&human(S,0)?(call?10:-14):0)-S.T[j].m.length*2,j]).sort((a,b)=>b[0]-a[0]), to=rows[0][1];
  join(S,id,to); S.P[id].trust=60; S.P[id].pop=clamp(S.P[id].pop+8,0,100); if(to===0&&S.role==='judge')album(S,'back',F(S,'{^N} γύρισε με ψήφο του κοινού και διάλεξε εσένα.',id),[id]);
  say(S,{art:'twist',title:'Δεύτερη ευκαιρία',lines:[F(S,'{^N} επιστρέφει και διαλέγει '+(to===0&&S.role==='judge'?'εσένα.':'την ομάδα {JG}.')+(to!==was&&was>=0?' Όχι εκεί που ήταν πριν. Το πρόσεξαν όλοι.':''),id,null,{j:judge(S,to)}),'Στα live ανεβαίνει ένας παραπάνω, και οι αποχωρήσεις προσαρμόζονται.'],ids:[id]});
};
H.tw_guest=function(S){ const g=pick(S,K.guests), my=mine(S); S.guest={w:S.week,g:K.guests.indexOf(g),no:null}; if(S.role==='judge'&&my.length>1){ ask(S,{type:'guest',g:S.guest.g,ids:my}); return; } S.guest.no=S.role==='voice'?null:my[0]||null; say(S,{art:'twist',title:'Καλεσμένος μέντορας',lines:[fmt('{^N}: '+g.s+'. Για μία εβδομάδα βοηθάει τις ομάδες.',{a:g})]}); };
A.guest=function(S,p,a){ S.guest.no=p.ids.includes(a.id)?a.id:p.ids[0]; S.P[S.guest.no].trust=clamp(S.P[S.guest.no].trust-6,0,100); say(S,{lines:[F(S,'Η πόρτα κλείνει και {N} μένει απ’ έξω. Οι υπόλοιποι παίρνουν μία εβδομάδα με διάσημο.',S.guest.no)],title:'Εκτός από έναν',ids:[S.guest.no]}); };
H.tw_quit=function(S){
  const c=K.alive(S).filter(i=>!S.P[i].golden&&i!==S.me&&(S.T[S.P[i].t].m.length>1||S.weeks[S.week].type==='live')); if(!c.length)return; c.sort((a,b)=>S.P[a].trust-S.P[b].trust+rr(S,-12,12)); let id=c[0]; if(S.role==='judge'&&chance(S,.45)){const m=c.filter(i=>S.P[i].t===0);if(m.length)id=m[0];}
  const j=S.P[id].t; const why=fresh(S,'quit',['Πήρε τηλέφωνο από το σπίτι και δεν ήταν για συγχαρητήρια.','Λέει ότι η φωνή χρειάζεται ησυχία και όχι φώτα.','Βρήκε δουλειά που ξεκινάει Δευτέρα.','Άφησε ένα σημείωμα στο καμαρίνι: «Μου άρεσε. Φτάνει.»','Δεν αντέχει να ακούει το όνομά [του|της|του] από ξένους.']);
  drop(S,id,'quit'); S.P[id].st='gone'; S.outs=S.outs.filter(x=>x!==id);
  const g=S.ph&&S.ph.team&&(S.weeks[S.week].type==='battle'||S.weeks[S.week].type==='knock')&&S.weeks[S.week].wi>0?S.ph.team[j].g.find(g=>!g.done&&g.ids.includes(id)):null;
  say(S,{art:'twist',title:'Αποχώρηση παίκτη',lines:[F(S,'{^N} φεύγει μόν[ος|η|ο] {tou}. '+why,id),j===0&&S.role==='judge'?'Διάλεξε αντικαταστάτη από όσους αποκλείστηκαν.':fmt('Η ομάδα {JG} ψάχνει αντικαταστάτη.',{j:judge(S,j)})],ids:[id]});
  if(S.cr&&S.weeks[S.week].type==='cross'&&S.weeks[S.week].wi>0) S.cr.idle=S.cr.idle.map(l=>l.filter(x=>x!==id));
  const q=S.q.shift(); if(g) front(S,{t:'quitFix',j,id,i:S.ph.team[j].g.indexOf(g)}); refill(S,j,{not:id}); S.q.unshift(q);
};
H.quitFix=function(S,t){ const g=S.ph.team[t.j].g[t.i], m=S.T[t.j].m, nw=m[m.length-1]; g.ids=g.ids.map(x=>x===t.id?nw:x); };

/* ---------- αλλαγή κριτών και μεντόρων ---------- */
H.judgeSwap=function(S){ const m=S.cfg.judgeMode; if(m==='same')return; if(m==='phase'&&S.role==='judge'){ ask(S,{type:'judges',cur:S.T.map(t=>t.judge),canSelf:!!S.cfg.playerSwap}); return; }
  const keep=S.role==='judge'?[S.T[0].judge]:[]; const L=shuffle(S,K.allJudges(S).filter(x=>!keep.includes(x)&&!(S.role==='judge'&&x===S.cfg.me))); K.setJudges(S,keep.concat(L).slice(0,4)); };
A.judges=function(S,p,a){ let l=(a.judges||[]).filter((x,i,r)=>judge(S,x)&&r.indexOf(x)===i); const me=p.canSelf&&a.me&&judge(S,a.me)?a.me:S.T[0].judge; l=l.filter(x=>x!==me).slice(0,3); for(const x of p.cur.slice(1).concat(K.allJudges(S))){if(l.length>=3)break;if(!l.includes(x)&&x!==me)l.push(x);} K.setJudges(S,[me].concat(l)); };
K.setJudges=function(S,l){
  /* όποιος μένει κρατάει την καρέκλα του */
  const cur=S.T.map(t=>t.judge), nw=cur.slice(), add=l.filter(x=>!cur.includes(x)); let k=0; for(let j=0;j<4;j++) if(!l.includes(cur[j])) nw[j]=j===0&&S.role==='judge'&&add.includes(l[0])?l[0]:add.filter(x=>x!==(S.role==='judge'?l[0]:null)||S.role!=='judge')[k++];
  const list=[]; for(let j=0;j<4;j++){ if(nw[j]===cur[j]||!nw[j])continue; const old=judge(S,cur[j]); S.T[j].judge=nw[j]; let top=null; S.T[j].m.forEach(id=>{ const d=Math.round(clamp((K.tasteOf(S,j,per(S,id))-62)*.9,-20,15)); S.P[id].trust=clamp(S.P[id].trust+d,0,100); if(!top||Math.abs(d)>Math.abs(top[1]))top=[id,d]; });
    list.push({t:fmt('{^JN} κάθεται στην καρέκλα {MG} και κληρονομεί '+S.T[j].m.length+' φωνές.',{j:judge(S,j),m:old})+(top?' '+F(S,top[1]<0?'{^N} δεν το πήρε καλά.':'{^N} χαμογελάει για πρώτη φορά.',top[0]):''),j:nw[j]}); }
  if(list.length) say(S,{art:'week',title:'Αλλαγή στις καρέκλες',list});
};
H.mentorSwap=function(S){ const m=S.cfg.mentorMode; if(m!=='phase'&&m!=='draw')return; const L=shuffle(S,K.allMentors(S));
  if(m==='phase'&&S.role==='judge'){ for(let j=1;j<4;j++)S.T[j].mentor=L.filter(x=>x!==S.T[0].mentor)[j-1]; ask(S,{type:'mentor',cur:S.T[0].mentor}); return; }
  for(let j=0;j<4;j++)S.T[j].mentor=L[j]; if(S.role==='judge'){const M=mentor(S,0);say(S,{title:'Νέος μέντορας από κλήρωση',lines:[fmt('{^MN} μπαίνει στην αίθουσα: '+M.does+'. Τι χαλάει: '+M.costs+'.',{m:M})],mentor:M.id});} };
A.mentor=function(S,p,a){ if(!a.id||!K.allMentors(S).includes(a.id))return; const o=S.T.findIndex((t,j)=>j>0&&t.mentor===a.id); if(o>0)S.T[o].mentor=S.T[0].mentor; S.T[0].mentor=a.id; };

/* ---------- γεγονότα ---------- */
/* τι αλλάζει: a.trust+5 b.nerv-4 team.trust+2 rel-10 fame+3 chan-2 rate+1 a~emo+4 (μόνο για αυτή την εμφάνιση) chem+6 truce block+1 a.secret */
const NAMES={trust:'Εμπιστοσύνη',nerv:'Άγχος',pop:'Δημοφιλία',scr:'Οθόνη',tech:'Τεχνική',emo:'Συναίσθημα',stg:'Σκηνή',fix:'Αδυναμία'}, KEY={tech:'dt',emo:'de',stg:'ds',nerv:'dn'};
K.applyFx=function(S,str,c){
  const out=[]; (str||'').trim().split(/\s+/).filter(Boolean).forEach(tk=>{
    if(tk==='truce'){ if(c.j){S.truce[c.j]=1;out.push({t:'Δεν θα σε μπλοκάρει',v:1});} return; }
    if(tk==='a.secret'){ if(S.P[c.a]&&!S.P[c.a].sec){S.P[c.a].sec=1;S.P[c.a].de=(S.P[c.a].de||0)+3;out.push({t:'Έμαθες κάτι για '+K.G.A(per(S,c.a).name,per(S,c.a).g),v:1,sec:c.a});} return; }
    if(tk==='a.promise'){ if(S.P[c.a])S.P[c.a].promise=1; return; }
    const m=tk.match(/^(?:(a|b|team)([.~]))?([a-z]+)([+-]\d+)$/); if(!m) throw new Error('Κακό αποτέλεσμα: '+tk); let [,who,tmp,k,v]=m; v=+v;
    if(who){ const ids=who==='team'?S.T[Math.max(0,S.role==='judge'?0:K.teamOf(S,S.me))].m:[c[who]]; ids.forEach(id=>{ const P=S.P[id]; if(!P)return;
        if(tmp==='~'){ if(c.prep&&c.prep.prep[id])c.prep.prep[id][k]+=v; else if(S.role==='voice'){S.nextPrep=S.nextPrep||Z();S.nextPrep[k]+=v;} }
        else if(k==='fix')P.fix=clamp((P.fix||0)+v*.1,0,1); else if(KEY[k])P[KEY[k]]=clamp((P[KEY[k]]||0)+v,-40,40); else P[k]=clamp((P[k]||0)+v,0,100); });
      const good=k==='nerv'?v<0:v>0; out.push({t:NAMES[k]+(who==='team'?' ομάδας':who&&c.b&&c[who]?' '+K.G.gen(per(S,c[who]).name,per(S,c[who]).g).replace(/^/,per(S,c[who]).g==='f'?'της ':'του '):''),n:(k==='fix'?(v>0?'καλύτερα':'χειρότερα'):(v>0?'+':'−')+Math.abs(v)),v:good?1:-1}); return; }
    if(k==='rel'){ if(c.j){addRel(S,S.T[0].judge,c.j,v);out.push({t:'Σχέση με '+K.G.A(judge(S,c.j).n,judge(S,c.j).g),n:(v>0?'+':'−')+Math.abs(v),v});} }
    else if(k==='fame'){S.fame=clamp(S.fame+v,0,100);out.push({t:S.role==='voice'?'Κοινό':'Τι λέει ο κόσμος για σένα',n:(v>0?'+':'−')+Math.abs(v),v});}
    else if(k==='chan'){S.chan=clamp(S.chan+v,0,100);out.push({t:'Κανάλι',n:(v>0?'+':'−')+Math.abs(v),v});}
    else if(k==='rate'){S.rating=clamp(S.rating+v,5,65);out.push({t:'Τηλεθέαση',n:(v>0?'+':'−')+Math.abs(v),v});}
    else if(k==='chem'){if(S.cur)S.cur.chem=clamp(S.cur.chem+v,0,100);out.push({t:'Χημεία',n:(v>0?'+':'−')+Math.abs(v),v});}
    else if(k==='block'){S.T[0].blocks=Math.max(0,S.T[0].blocks+v);out.push({t:'Μπλόκα',n:(v>0?'+':'−')+Math.abs(v),v});}
    else throw new Error('Άγνωστο: '+tk);
  }); return out;
};
/* κείμενο: #id|ώρα|φάσεις|πρόσωπα \n τίτλος \n κείμενο \n - επιλογή => αποτέλεσμα | αλλαγές | >συνέχεια@εβδομάδες */
K.parseEvents=function(txt){
  const L=[]; let e=null,n=0; txt.split('\n').forEach(l=>{ l=l.trim(); if(!l||l.startsWith('//'))return;
    if(l[0]==='#'){ const f=l.slice(1).split('|'); e={id:f[0],slot:f[1],ph:f[2],cast:f[3]||'0',o:[]}; n=0; L.push(e); return; }
    if(l.startsWith('- ')){ const [a,b]=l.slice(2).split('=>'), f=b.split(' | ').map(x=>x.trim()), o={t:a.trim(),r:f[0],fx:f[1]||''}; if(f[2]){const m=f[2].match(/^>(\w+)@(\d+)$/);o.next=m[1];o.in=+m[2];} e.o.push(o); return; }
    if(n===0)e.title=l; else e.text=(e.text?e.text+' ':'')+l; n++; });
  return L;
};
const PH={blind:'b',battle:'d',knock:'d',cross:'d',playoffs:'p',live:'l',final:'f'};
K.evBank=S=>S.role==='voice'?K.vevents:K.events;
H.event=function(S,t){
  const ph=PH[S.weeks[S.week].type], bank=K.evBank(S), my=mine(S).filter(i=>!per(S,i).duo), oth=[1,2,3];
  const due=S.fu.findIndex(f=>f.w<=S.week&&(!f.a||my.includes(f.a))&&(!f.b||my.includes(f.b))&&(!f.j||S.T.some(x=>x.judge===f.j)));
  if(due>=0){ const f=S.fu.splice(due,1)[0]; ask(S,{type:'event',e:f.id,a:f.a,b:f.b,j:f.j,m:f.m}); return; }
  S.fu=S.fu.filter(f=>f.w>S.week-3);
  const ok=bank.filter(e=>e.slot!=='f'&&!S.evUsed[e.id]&&(e.slot==='any'||e.slot===t.slot||t.slot==='any')&&(e.ph==='*'||e.ph.includes(ph))&&(e.cast.includes('2')?my.length>1:e.cast.includes('1')?my.length>0:true)&&(!e.cast.includes('m')||S.T[0].mentor));
  if(!ok.length)return; const e=pick(S,ok); S.evUsed[e.id]=1; const L=shuffle(S,my).sort((x,y)=>(S.P[x].evn||0)-(S.P[y].evn||0)), c={a:e.cast.match(/[12]/)?L[0]:null,b:e.cast.includes('2')?L[1]:null,j:e.cast.includes('j')?S.T[pick(S,oth)].judge:null,m:e.cast.includes('m')?S.T[0].mentor:null};
  if(c.a)S.P[c.a].evn=(S.P[c.a].evn||0)+1; ask(S,Object.assign({type:'event',e:e.id},c));
};
K.event=(S,id)=>K.evBank(S).find(e=>e.id===id);
K.evTxt=(S,p,s)=>F(S,s,p.a,p.b,{j:p.j?judge(S,p.j):null,m:p.m?K.mentor(S,0)||K.mentorBase(p.m):null});
A.event=function(S,p,a){
  const e=K.event(S,p.e), o=e.o[clamp(a.i|0,0,e.o.length-1)]; const chips=K.applyFx(S,o.fx,p);
  if(o.next) S.fu.push({id:o.next,w:S.week+o.in,a:p.a,b:p.b,j:p.j,m:p.m});
  ask(S,{type:'evres',e:p.e,title:e.title,choice:K.evTxt(S,p,o.t),text:K.evTxt(S,p,o.r),chips,a:p.a,b:p.b,j:p.j,m:p.m,more:!!o.next});
};
A.evres=()=>{};
/* ---------- τέλος σεζόν ---------- */
H.end=function(S){
  if(S.role==='voice'){ K.voiceEnd(S); return; }
  const live=S.weeks.findIndex(w=>w.type==='live'), avg=S.ratings.reduce((a,b)=>a+b,0)/Math.max(1,S.ratings.length), place=S.finalRows?S.finalRows.findIndex(r=>S.P[r.id].t===0||S.P[r.id].from===0)+1:0;
  const res=S.champT===0?100:place?70-place*6:35, score=.4*clamp((avg-12)*3.2,0,100)+.35*res+.25*S.chan;
  const deal=score>=62?'raise':score>=44?'keep':score>=33?'last':'fired';
  const c=S.career||{seen:{},champs:[],history:[],album:[],news:[],alumni:[]}, seen=Object.assign({},c.seen); for(const id in S.P){ if(S.X[id]&&!S.X[id].custom)continue; seen[id]=id===S.champ?'win':S.P[id].from===0||S.P[id].t===0?'in':S.P[id].st==='out'?'no':seen[id]; }
  const news=K.offSeason?K.offSeason(S):[];
  const alumni=(c.alumni||[]).concat(Object.keys(S.P).filter(id=>S.P[id].hist.length&&(S.P[id].pop>52||id===S.champ)&&!per(S,id).duo).slice(0,14).map(id=>({id,n:per(S,id).name,g:per(S,id).g,pop:Math.round(S.P[id].pop),mine:S.P[id].from===0||S.P[id].t===0,win:id===S.champ,s:S.season,look:per(S,id).look}))).slice(-60);
  const car={season:S.season,fame:Math.round(S.fame*.8+10),chan:deal==='fired'?45:Math.round(S.chan*.7+15),rating:clamp(S.rating*.6+10,14,40),rel:Object.fromEntries(Object.entries(S.rel).map(([k,v])=>[k,Math.round(v*.8)])),seen,champs:(c.champs||[]).concat([{id:S.champ,n:per(S,S.champ).name,s:S.season,mine:S.champT===0,look:per(S,S.champ).look}]),history:(c.history||[]).concat([{s:S.season,res,place,avg:Math.round(avg*10)/10,deal}]),album:(c.album||[]).concat(S.album).slice(-120),alumni,news,label:c.label||null,awards:c.awards||[],friends:(S.cfg.friends||[]).length?K.friendTable(S):null,wins:(c.wins||0)+(S.champT===0?1:0),voice:c.voice||null};
  ask(S,{type:'seasonEnd',champ:S.champ,j:S.champT,place,avg:Math.round(avg*10)/10,score:Math.round(score),parts:[['Τηλεθέαση',Math.round(clamp((avg-12)*3.2,0,100))],['Αποτέλεσμα ομάδας',res],['Σχέση με το κανάλι',Math.round(S.chan)]],deal,news,car,stats:S.stats,fame:Math.round(S.fame)});
};
A.seasonEnd=function(S,p){ S.done=true; S.endCar=Object.assign(p.car,{deal:p.deal}); };

/* ---------- αυτόματος παίκτης (για δοκιμές και για «Παίξ’ το για μένα») ---------- */
K.auto=function(S){
  const p=S.pend; if(!p)return {}; switch(p.type){
    case 'audition': { const q=per(S,p.id); const lk={n:0,l:rr(S,-8,8)}; const v=K.judgeScore(S,0,q,4,p.ai.map(x=>x.j),lk); const on=v>K.threshold(S,0); return {press:on,t:.35+R(S)*.5,gold:on&&S.T[0].golden&&v>84,block:on&&p.ai.length&&v>74?p.ai[0].j:null}; }
    case 'pitch': return {v:rr(S,1,10)};
    case 'duel': return {win:p.ids.map(id=>[p.pf[id].total+(K.tasteOf(S,0,per(S,id))-60)*.18+rr(S,-3,3),id]).sort((a,b)=>b[0]-a[0])[0][1]};
    case 'save': return {save:p.duel?0:S.P[p.id].hist.slice(-1)[0].v+K.quality(per(S,p.id))*.3>82};
    case 'steal': return {steal:K.quality(per(S,p.id))*.5+p.duel.pf[p.id].total*.5>rr(S,63,70)};
    case 'fill': return S.skip&&S.skip.rnd?{ids:shuffle(S,p.list)}:{ids:p.list.slice().sort((a,b)=>K.quality(per(S,b))-K.quality(per(S,a)))};
    case 'poVotes': return {};
    case 'event': return {i:ri(S,K.event(S,p.e).o.length)};
    case 'lyrics': { const L=K.lyrics[p.k].l, A0=per(S,p.ids[0]).st,B0=per(S,p.ids[1]).st; return {m:L.map(([,st])=>chance(S,.7)?(A0[st]>=B0[st]?0:1):2)}; }
    case 'duo': return {yes:chance(S,.7)}; case 'second': return {call:chance(S,.7)}; case 'cross': return {a:pick(S,p.own),b:pick(S,pick(S,p.opp).ids)};
    case 'song': return {s:p.opts[ri(S,2)].s}; case 'bsong': return {s:p.opts[ri(S,p.opts.length)]};
    case 'direct': case 'ann': return {q:R(S)}; case 'jduet': return {k:pick(S,['back','even','front'])}; case 'own': return {i:ri(S,3),k:pick(S,['slow','big','odd'])}; case 'theme': return {k:pick(S,p.opts)};
    case 'judges': return {judges:shuffle(S,K.allJudges(S)).slice(0,3)}; case 'mentor': return {id:pick(S,K.allMentors(S))};
    default: return K.autoVoice?K.autoVoice(S,p):{}; }
};
})();
