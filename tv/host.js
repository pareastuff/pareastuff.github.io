/* «Για την Παρέα» στην τηλεόραση. Το παιχνίδι τρέχει όπως πάντα στο κινητό του αρχηγού.
   Αυτό το αρχείο κοιτάει την οθόνη του παιχνιδιού και αποφασίζει: τι βλέπει η τηλεόραση, ποιος παίζει τώρα από το κινητό του και τι μένει κρυφό. */
(()=>{
const CODE=TVNet.read(new URLSearchParams(location.search).get('tv'));if(!CODE)return;
const NAME=(new URLSearchParams(location.search).get('n')||'').slice(0,18);
let room,ppl={},on=false,uidMe,stage,outs={},views={},take='',queued=0,lastSend=0,secT=0;
const N=TVNet.norm,vis=e=>e&&!e.classList.contains('hide')&&e.getClientRects().length>0;
/* ---------- ποιος είναι ποιος ---------- */
const memb_=p=>String(p.m||'').split(/[,;&]| και /).map(N).filter(Boolean);
const idx=n=>{const x=N(n);if(!S||!S.p)return -1;let i=S.p.findIndex(p=>N(p.n)===x);if(i<0)i=S.p.findIndex(p=>memb_(p).includes(x));return i};
/* όποιος μπήκε με όνομα που δεν υπάρχει στο παιχνίδι, διαλέγει ποιος παίκτης είναι */
const bind={};/* όποιος έκλεισε για λίγο τη σελίδα μένει στο παιχνίδι. skip: ο αρχηγός παίζει για αυτόν ώσπου να γυρίσει */
const skip={},isIn=([u,p])=>{if(!p)return false;if(p.on===1){delete skip[u];return true}if(skip[u]||!TVNet.here(p))return false;const x=N(p.n);return !Object.entries(ppl).some(([k,q])=>k!==u&&q&&N(q.n)===x&&(q.on===1||q.on>p.on))};
const live=()=>Object.entries(ppl).filter(isIn).map(([u,p])=>{const b=bind[u]?idx(bind[u]):-1;return{u,n:p.n,i:b>=0?b:idx(p.n)}}).filter(x=>all_||!TVNet.one(CODE)||x.u===uidMe);let all_=0;const everyone=()=>{all_=1;try{return live()}finally{all_=0}};
const inGame=()=>S&&S.p&&S.p.length&&S.phase!=='menu'&&S.phase!=='setup';
const whoFree=u=>{if(!inGame()||bind[u]==='-')return null;const f=S.p.map((p,i)=>i).filter(i=>!has(i));return f.length?f:null};
const whoH=(f,me)=>`<div class="tvpoll"><h2>Ποιος είσαι;<small>Έτσι θα ανάβει το κινητό σου όταν παίζεις</small></h2><div class="tvmine">${f.map(i=>`<button class="tvop" data-poll="${i}">${tx(nm_(i))}</button>`).join('')}<button class="tvop" data-poll="-1">${me?'Κρατάω το κινητό για όλους':'Απλώς βλέπω'}</button></div></div>`;
const whoIn=(u,v)=>{bind[u]=+v>=0&&S.p[+v]&&!has(+v)?S.p[+v].n:'-';kick(1)};
const has=i=>live().some(x=>x.i===i);
const myI=()=>{const x=live().find(x=>x.u===uidMe);return x?x.i:-1};
/* όποιος έχει το κινητό του αρχηγού κρατάει και όσους δεν έχουν δικό τους */
const nm_=i=>S.p[i]?S.p[i].n:'';
/* ---------- κρυφές επιλογές όλων μαζί ---------- */
/* κάθε καταχώριση: ποιοι παίζουν, πώς στήνεται η οθόνη του καθενός, πότε τελείωσε, τι γίνεται στο τέλος */
const VT={key:'',st:{},done:{}};
const pqPar=(o,rnd,act)=>{const Q=o.pq;return{key:'pq'+Q.kind+(Q.order||[]).join()+S.phase+(o.day||o.ep||0)+(Q.data&&Q.data.cand||''),who:Q.order.slice(),
  view(i,f){const sv={k:Q.k,open:Q.open,tmp:Q.tmp,order:Q.order},t=VT.st[i]||{};Q.order=sv.order.concat(-1);Q.k=sv.order.indexOf(i);Q.open=true;Q.tmp=t.tmp||[];try{rnd();f()}finally{VT.st[i]={tmp:o.pq===Q?Q.tmp:[]};Q.k=sv.k;Q.open=sv.open;Q.tmp=sv.tmp;Q.order=sv.order}},
  isDone:i=>{const r=Q.res[i];return Q.kind==='nom'?!!(r&&r.length>=2):r!=null},
  end(){Q.k=Q.order.length-1;Q.open=false;act('pqnext',{dataset:{}})}}};
const PAR={
 trt:()=>S.trt&&S.trt.st==='pq'&&S.trt.pq&&pqPar(S.trt,trtRender,trtAct),
 bb:()=>S.bb&&S.bb.st==='pq'&&S.bb.pq&&pqPar(S.bb,bbRender,bbAct),
 sv:()=>S.sv&&S.sv.st==='pq'&&S.sv.pq&&pqPar(S.sv,svRender,svAct),
 wl:()=>{const W=S.wl;if(!W||W.st!=='vote')return;return{key:'wl'+W.r+W.alive.join(),who:W.alive.slice(),
  view(i,f){const sv=[W.vi,W.vstep,W.votes];W.vi=W.alive.indexOf(i);W.vstep='pick';W.votes=[];try{renderWL();f();if(W.votes.length)VT.done[i]=W.votes[0]}finally{[W.vi,W.vstep,W.votes]=sv}},
  isDone:i=>VT.done[i]!=null,end(){W.votes=W.alive.map(v=>VT.done[v]);W.vi=W.alive.length-1;W.ri=0;wlGo('reveal')}}},
 ntm:()=>{const M=S.nt;if(!M||M.st!=='sv'||!M.sv)return;const V=M.sv,A=S.p.map((p,i)=>i);return{key:'nt'+M.r,who:A,
  view(i,f){const sv=[V.vi,V.step,V.tmp],t=VT.st[i]||{};V.vi=i;V.step='rate';V.tmp=t.tmp||{};try{renderNT();f();if(V.step==='hide')VT.done[i]=1}finally{VT.st[i]={tmp:V.tmp};[V.vi,V.step,V.tmp]=sv}},
  isDone:i=>!!VT.done[i],end(){V.vi=A.length-1;V.step='hide';renderNT();const b=$('ntSvN');if(b)b.click()}}},
 us:()=>{const U=S.us;if(!U)return;
  if(U.st==='pass'||U.st==='fill'){const A=S.p.map((p,i)=>i);return{key:'us'+S.recId+U.per+U.lvl,who:A,
   view(i,f){const K=['fi','fq','fk','spare','st'],sv=K.map(k=>U[k]);let t=VT.st[i];if(!t){U.fi=i;usNextFiller();t={fi:i,fq:U.fq,fk:0,spare:U.spare,st:'fill'}}K.forEach(k=>U[k]=t[k]);U.st='fill';const nx=usNextFiller;try{usNextFiller=()=>{VT.done[i]=1};usRender();f()}finally{usNextFiller=nx;VT.st[i]={fi:i,fq:U.fq,fk:U.fk,spare:U.spare,st:'fill'};K.forEach((k,j)=>U[k]=sv[j])}},
   isDone:i=>!!VT.done[i],end(){U.fi=S.p.length;U.st='sealed';snd('usstamp');usRender()}}}
  if(TVV&&U.st==='play')return TVV}
};
let TVV=null;
/* ό,τι δεν χωράει στο S: ποιοι έχουν ήδη ψηφίσει ή γράψει. Έρχεται από πριν αν ξαναφόρτωσε η σελίδα ή άλλαξε ο αρχηγός */
let BK0=null;try{BK0=JSON.parse(localStorage.getItem('tv-vt'));if(!BK0||BK0.c!==CODE)BK0=null}catch(e){}
/* ψηφοφορία «Ποιος της παρέας…»: όλοι μαζί, αντί για έναν έναν */
{const _v=usVote;usVote=function(it){if(!on||live().filter(x=>x.i>=0).length<2)return _v(it);const A=S.p.map((p,i)=>i);
  TVV={key:'usv'+S.us.k,who:A,view(i,f){open2(`<h2>🗳️ Κρυφή ψήφος</h2><p><b>Ποιος της παρέας ${esc(it.t.replace(/^…/,''))}</b></p><div class="uswho">${S.p.map((p,j)=>j===i?'':`<button data-vp="${j}">${usN(j)}</button>`).join('')}</div>`);$('panel').querySelectorAll('[data-vp]').forEach(b=>b.onclick=()=>{VT.done[i]=+b.dataset.vp+1});f();close2()},
   isDone:i=>!!VT.done[i],end(){TVV=null;const v=S.p.map(()=>0),who=S.p.map((p,i)=>VT.done[i]-1);who.forEach(t=>v[t]++);it.votes=v;it.who=who;const m=Math.max(...v);it.win=A.filter(i=>v[i]===m);who.forEach((t,i)=>{if(it.win.includes(t))S.p[i].s+=50});S.us.titles.push({t:it.t,w:it.win});snd('usrev');usRender()}};kick()}}
function par(){const f=S&&PAR[S.phase];let p=null;try{p=f&&f()}catch(e){}if(!p)return null;const v0=p.view;if(!p.w_){p.w_=1;p.view=(i,f)=>{const o=$('ov2'),h=p!==TVV&&o.classList.contains('show');if(h)o.classList.remove('show');try{v0(i,f)}finally{if(h)o.classList.add('show')}}}if(VT.key!==p.key){const o=BK0&&BK0.vt&&BK0.vt.key===p.key?BK0.vt:{};VT.key=p.key;VT.st=o.st||{};VT.done=o.done||{}}return p}
/* ---------- ποιος παίζει σε κάθε οθόνη ---------- */
/* p: ποιοι έχουν τα κουμπιά · sec: κρυφό, δεν φαίνεται στην τηλεόραση · tv: τι λέει τότε η τηλεόραση · hide: τι κόβεται από την τηλεόραση
   judge: κάποιος που δεν παίζει βλέπει την απάντηση και κρίνει · mine: κουμπιά που ανήκουν σε έναν παίκτη */
const teamMem=(t)=>S.p.map((p,i)=>i).filter(i=>S.agents.teams[i]===t);
const PASS=/(?:Δώσε|δώσε) το κινητό (?:σε|στον\/στην|στον|στην)\s+/;
function passName(root){const t=root.innerText||'';if(!PASS.test(t))return -1;for(const b of root.querySelectorAll('b,span,.wlgold,.ntgold')){const i=idx(b.textContent);if(i>=0)return i}return -1}
const byName=t=>{const x=N(t);return S.p.findIndex(p=>x.includes(N(p.n)))};
/* The Floor: κρίνει ένας τρίτος. Με δύο παίκτες κρίνει ο αντίπαλος */
window.TVFLO=(a,b)=>{if(!on)return null;const L=live().map(x=>x.i).filter(i=>i>=0&&i!==a&&i!==b);if(L.length)return{j:L.includes(myI())?myI():Math.min(...L)};return has(a)&&has(b)?{j:null}:null};
const flB=(els,id,t,st)=>{const e=$(id);if(!e)return'';return`<button data-tvn="${els.push(e)-1}" style="display:block;width:100%;border:0;border-radius:32px;font:900 30px/1.1 system-ui,sans-serif;margin:0;${st}">${t}</button>`};
function flR(a,b,c,F){const j=F.j==null?(c===a?b:a):F.j,col=c===a?'#0e7f9f':'#b0207a',pz=/Συνέχεια/.test($('fpause').textContent);
  const wrap=h=>`<div style="background:${col};border-radius:30px;padding:18px;color:#fff;text-align:center;font:800 20px/1.3 system-ui,sans-serif;display:grid;gap:14px;max-width:520px;margin:12px auto">${h}</div>`;
  return{fl:1,vs:[a,b,c],play:[a,b],big:1,hide:'#fhrow,#frow,#fjudge',pad(i){const els=[];if(i<0)return null;
    if(i===c){const n=Math.ceil(parseFloat($(c===a?'ft0':'ft1').textContent)||0);return{h:wrap(pz?'<div style="font-size:34px;padding:60px 0">Παύση</div>':`<div>Παίζεις!</div><div style="font-size:86px;line-height:1">${n}″</div><div>Κοίτα την τηλεόραση<br>και πες το δυνατά</div>${flB(els,'fpass','ΠΑΣΟ','background:#fff;color:'+col+';min-height:250px;font-size:56px;box-shadow:0 9px 0 #0004')}`),els,m:{k:'turn'}}}
    if(i===j)return{h:wrap(pz?flB(els,'fpause','▶ Συνέχεια','background:#fff;color:#22102e;min-height:200px;font-size:40px'):`<div>Κρίνεις: ${tx(nm_(c))}</div><div style="background:#fff;color:#22102e;border-radius:26px;padding:20px 12px;font-size:32px;line-height:1.15"><small style="display:block;font-size:16px;color:#6a5878;margin-bottom:6px">Σωστή απάντηση</small>${tx($('fhost').textContent)}</div>${flB(els,'fok','ΣΩΣΤΟ','background:#157f45;color:#fff;min-height:170px;font-size:50px;box-shadow:0 9px 0 #0004')}${flB(els,'fbad','Λάθος (−3″)','background:#22102e;color:#fff;min-height:74px;font-size:25px')}<div style="display:flex;gap:10px">${has(c)?'':flB(els,'fpass','Πάσο','background:#fff;color:#22102e;min-height:56px;font-size:20px')}${flB(els,'fpause','Παύση','background:#0004;color:#fff;min-height:56px;font-size:20px')}</div>`),els,m:{k:'judge'}};
    return null}}}
/* «Ποιος Τα Ξέρει Όλα»: κλέβει μόνο ο επόμενος στη σειρά, όπως και με ένα κινητό */
function route(z){const ph=S.phase,o2=!z&&$('ov2').classList.contains('show'),o1=$('ov').classList.contains('show');
  if(o2){const P2=$('panel'),h=(P2.querySelector('h2')||{}).textContent||'';
    if($('ft0')){const a=byName($('fc0').textContent),b=byName($('fc1').textContent),c=$('fc0').classList.contains('on')?a:b,H=!!$('fhrow'),jd=!$('fjudge').classList.contains('hide');
      const F=window.TVFLO(a,b);if(F&&$('fhost'))return flR(a,b,c,F);const an=$('fans')&&$('fans').querySelector('.freveal');return{judge:H,play:[a,b],vs:[a,b,c],ttl:i=>i===c?'Παίζεις! Πες το δυνατά':`Το βρήκε; Σωστή απάντηση: ${tx(an?an.textContent:'')}`,hide:'#fhrow,#frow,#fjudge',big:1,mine:i=>i===c&&!jd?(H?['#fpass']:['#fans2','#fpass']):!H&&jd&&i!==c&&(i===a||i===b)?['#fyes','#fno']:[]}}
    if(P2.querySelector('[data-cc]')){const b=P2.querySelectorAll('p b');return{p:[byName((b[2]||{}).textContent||'')]}}
    const pi=passName(P2);if(pi>=0)return{p:[pi],sec:1};
    if(ph==='deal'&&S.dl&&S.dl.g){if(P2.querySelector('[data-pk],#dlph'))return{p:[S.dl.g.pi],sec:1};return{p:[S.dl.g.pi]}}
    if(/Παντομίμα/.test(h)&&!$('bt'))return{p:[bpi],sec:1,tv:'Παντομίμα! Κοιτάει την οθόνη μόνο '+art(bpi)};
    if(/Παντομίμα/.test(h))return{p:[bpi]};
    if(/Ταμπού/.test(h))return{p:[bpi]};
    if($('bt')&&/Σωστές:/.test(P2.textContent)&&P2.querySelector('.a,.big2'))return{p:[typeof bpi==='number'?bpi:-1],sec:1,tv:'clock'};
    if(['hub','cplay','game'].includes(ph)){if(/^(Τέλος|ΓΥΡΟΣ|Μεγάλος)/.test(h)||P2.querySelector('.podium,.lb')||/Παίζουν όλοι/.test(P2.textContent))return{};
      let n=h.split(' · ').slice(1).map(idx).find(i=>i>=0);if(n==null)for(const e of P2.querySelectorAll('b,p,span,.big2')){const i=e.children.length>3?-1:idx(e.textContent);if(i>=0){n=i;break}}
      if(n==null&&ph==='game'&&typeof bpi==='number')n=bpi;return n==null?{}:{p:[n],hide:'.fhost'}}
    const b=route(1);return b.p&&!b.sec&&!b.judge?{p:b.p}:{}}
  if(o1&&typeof cur!=='undefined'&&cur){const st=$('front').classList.contains('stealing'),bk=$('flip').classList.contains('r');if(cur.open&&!bk)return{};return bk?{judge:0}:{p:[st?cur.ni:cur.pi],ttl:i=>i===cur.ni?'⚡ Κλέβεις! Πες δυνατά τη δική σου απάντηση':'Παίζεις! Πες δυνατά την απάντησή σου',mine:i=>i===cur.pi&&!st?['#answered','#swapQ']:i===cur.ni&&st?['#ready','#pass']:[]}}
  if(ph==='game')return{p:[S.turn]};
  const G=S[{tvl:'tvl',tvw:'tvw',tvt:'tvt',ntt:'ntt',bb:'bb',ovs:'ovs',brn:'brn',agents:'agents',chase:'chase',ppz:'ppz',lift:'lift',bach:'bach',deal:'dl',wl:'wl',ntm:'nt',us:'us',lsb:'lsb',floor:'fl',sv:'sv',trt:'trt'}[ph]];
  if(!G||G.st==='cfg'||G.st==='end')return{};
  const d=(a,k)=>i=>[`[data-a="${a}"][data-${k}="${i}"]`];
  switch(ph){
  case'tvl':return{p:[G.order[G.pi]]};
  case'tvw':if(G.st==='final')return{p:[G.fin?G.fin.p:-1]};if(G.st!=='round')return{};return G.r===3&&$('tvw').querySelector('[data-a=buzz],[data-a=fsolve]')?(G.buzz!=null?{p:[G.buzz]}:{mine:d('buzz','p')}):{p:[G.turn]};
  case'tvt':{const x=G.stl&&G.stl.who!=null?G.stl.who:null;return G.st==='steal'?(x!=null?{p:[x]}:{mine:d('steal','p')}):{p:[G.turn]}}
  case'ntt':return{mine:d('buzz','i')};
  case'bb':if(G.st==='enter')return{p:[G.ent]};if(G.st==='nomres'&&G.hoh!=null&&$('bb').querySelector('[data-a=hsave]'))return{p:[G.hoh]};return G.st==='conf'&&G.ci!=null?{p:[G.ci],sec:1,tv:nm_(G.ci)+' στο Δωμάτιο των Εξομολογήσεων'}:{};
  case'ovs':return G.R?{p:[G.R.p]}:{};
  case'brn':if(!G.R)return{};if(G.mode==='ind')return{p:[G.R.ps[0]]};return{mine:i=>[`[data-a=gate][data-i="${i}"]`,`[data-a=bet][data-i="${i}"]`]};
  case'agents':{const g=G.G,duo=G.mode==='duo';if(!g)return{};const c=duo?g.giver:G.cap[g.team];if(g.st==='hand')return{p:[c]};if(g.st==='clue')return{p:[c],sec:1,full:1,hide:'#agPeek,.agclue,.tvsub'};
    if(g.st==='guess')return{p:duo?[0,1].filter(i=>i!==c):teamMem(g.team).filter(i=>i!==c)};return{}}
  case'chase':{const C=G,P_=C.P&&C.P[C.pi],i=P_?P_.i:-1,f=C.ph;if(f==='hand'||f==='money')return{judge:1,play:[i],hide:'.chans,.chmk',big:1};
    if(['chhand','chq','chlock'].includes(f))return{p:[C.cid],sec:1,tv:'Ο Κυνηγός απαντάει κρυφά…'};if(f==='offers'||f==='duel')return{p:[i]};
    if(f==='fteam')return{judge:1,play:C.F.team,hide:'.chans,.chmk',big:1};if(f==='fchase')return{judge:1,play:C.F.push?C.F.team:[C.cid],hide:'.chans:not(.bad),.chmk',big:1};return{}}
  case'ppz':{const c=G.cur;if(G.ph==='hand')return{p:[c.who],sec:1};if(G.ph==='go')return c.kind==='do'?{judge:1,play:[c.who],hide:'.chmk'}:{p:[c.who],sec:1,full:1,hide:'.pzword,.pzforb,.pzwsm,.pztools,.chmk'};
    const t=S.p.map((p,i)=>i).filter(i=>G.tm[i]===G.T);if(['roll','land','cat','swapc'].includes(G.ph))return{p:c&&G.ph==='cat'?[c.who]:t};if(G.ph==='steal')return{p:[c.who]};return{}}
  case'lift':{const f=G.ph;if(G.mode==='duel'&&(f==='dhand'||f==='q'))return{p:[lfWho()],sec:1,full:1,hide:'.trthand button,.lfx'};if(G.mode==='surv'&&f==='q')return{mine:d('sv','i')};if(f==='aud')return{mine:d('av','i')};return{p:[G.mode==='surv'?-1:G.mode==='duel'&&f==='deck'?G.pairs[G.di][0]:G.pi]}}
  case'bach':{const f=G.ph,B=G.B;if(['grpH','grpV','cerH','cerS','chemH','chemB','decH','dec'].includes(f))return{p:[B],sec:1,tv:nm_(B)+' αποφασίζει κρυφά… 🌹'};if(f==='chemH2'||f==='chemS')return{p:[G.ct],sec:1,tv:nm_(G.ct)+' μαντεύει κρυφά… 💞'};
    if(f==='vote'||f==='voteS')return{p:[G.out[G.vi]],sec:1,tv:'Ψηφίζουν όσοι έφυγαν… 🗳️'};if(f==='first')return{p:[B]};if(f==='cerR')return{p:[G.order[G.rj]]};return{}}
  case'deal':return G.g?{p:[G.g.pi]}:{};
  case'wl':if(G.st==='play')return{judge:1,play:[G.cur],pref:i=>!G.alive.includes(i),hide:'.wlq .ans,.wlbtns,#wlP',mine:i=>i===G.cur?['#wlB']:[],big:1};if(G.st==='final')return{judge:1,play:G.fp||[],hide:'.ans,.wlbtns'};if(G.st==='tie')return{p:[G.strong]};return{};
  case'ntm':{const E=G.ep;if(G.st==='ov'||$('ntm').querySelector('[data-ovj]')){const v=E&&G.ov&&E.units[G.ov.k];return{on:v?v.m:[],ttl:i=>v?`Βαθμός για: ${tx(v.m.map(nm_).join(' & '))}`:'',mine:i=>[`[data-ovj="${i}"]`]}}const u=E&&E.units&&E.units[E.k];if(G.st==='perf'&&u&&u.st!=='crit')return{on:u.m,cam:G.tEnd?camW(u):-1,ttl:i=>`${u.m.length>1?'Είστε':'Είσαι'} στη σκηνή!<small>${[...document.querySelectorAll('#ntm .ntvar span')].map(e=>tx(e.textContent)).join('<br>')}</small>`,mine:i=>u.m.includes(i)?['#drDnIn','[data-drdn]','#ntTgo','#ntRV','#ntRC','#ntDone']:[]};if(u&&u.st==='crit'&&$('ntCardOk')){const J=ntJudges(u);return{p:[J[u.cj]]}}return{}}
  case'us':{const it=G.plan&&G.plan[G.k];if(G.st!=='play'||!it)return{};if(it.r==='know')return{p:[it.g]};if(it.r==='pair'&&it.qs)return{p:[(it.qs[it.i]||{}).g]};return{}}
  case'lsb':return{mine:i=>[`[data-a=jv][data-j="${i}"]`]};
  }
  const sec=[...document.querySelectorAll('body>section')].find(vis);if(sec){const i=passName(sec);if(i>=0)return{p:[i],sec:1}}
  return{}}
/* ο φωτογράφος της ημέρας τραβάει από το δικό του κινητό */
const camW=u=>{const g=S.nt.ep.phg;return u.m.includes(g)?S.p.findIndex((p,i)=>!u.m.includes(i)):g};
const camI=j=>{let e=$('tvcam'+j);if(!e){e=document.createElement('input');e.type='file';e.accept='image/*';e.setAttribute('capture','environment');e.id='tvcam'+j;e.style.display='none';document.body.appendChild(e);
  e.addEventListener('change',()=>{const f=e.files&&e.files[0],E=S.nt&&S.nt.ep,u=E&&E.units[E.k];if(!f||!u||S.nt.st!=='perf'||u.st==='crit')return;const c=ntCamera;try{ntCamera=cb=>cb(f);ntTakePhoto(u,j)}finally{ntCamera=c}})}return e};
const camH=els=>{const u=S.nt.ep.units[S.nt.ep.k],n=ntNP(u),a=ntPhs(u);return`<div class="tvpoll"><h2>📷 ${tx(u.m.map(nm_).join(' & '))}<small>Εσύ τραβάς τις φωτογραφίες</small></h2><div class="tvmine tvcams">${Array.from({length:n},(x,j)=>{els.push(camI(j));return`<label class="tvcamb${a[j]?' ok':''}">${a[j]?'✓':'📷'} ${tx(n>1?drSlot(u,j):a[j]?'Ξανά φωτογραφία':'Τράβα φωτογραφία')}<input type="file" accept="image/*" capture="environment" hidden data-tvn="${els.length-1}"></label>`}).join('')}</div></div>`};
const art=i=>gArt?gArt(nm_(i))+nm_(i):nm_(i);
/* ---------- όλοι μαζί από το κινητό: απάντηση ή «Το ξέρω!» ---------- */
const PL={key:'',ans:{},first:-1};const S_=()=>S.p.map((p,i)=>i);
function poll(){const sO=typeof cur!=='undefined'&&cur&&cur.open&&$('ov').classList.contains('show')&&!$('flip').classList.contains('r')&&!$('ov2').classList.contains('show');if(!sO&&($('ov2').classList.contains('show')||$('ov').classList.contains('show'))||live().filter(x=>x.i>=0).length<2)return null;const ph=S.phase;let o=null;
  if(sO)o={key:'cl'+cur.k+S.used.length,who:S_().filter(i=>i!==cur.pi),buzz:1,lab:'Κλέβω!'};else  if(ph==='brn'){const B=S.brn,R=B.R;if(B.st==='play'&&B.mode==='all'&&R){const q=brQ();if(R.st==='ans')o={key:'br'+R.s+R.ri,who:R.al,opts:q.t==='c'?q.o.map(v=>[v,v]):null,ask:q.t==='c'?'Διάλεξε απάντηση':'Γράψε την απάντησή σου',end:()=>{if(R.st==='ans')brAct('stop')}};
    else if(R.st==='mark')o={key:'br'+R.s+R.ri,who:[],after:A=>{if(R._pl||!Object.keys(A).length)return;R._pl=1;R.al.forEach(i=>{if(!R.mk[i]&&(A[i]!=null||has(i)))R.mk[i]=brCheck(q,A[i])?'ok':'no'});brRender()}};
    else if(R.st==='flashq')o={key:'fl'+R.s+R.flash,who:R.ps,buzz:1};else if(R.st==='rev'||R.st==='intro')R._pl=0}}
  else if(ph==='us'){const U=S.us,it=U.plan&&U.plan[U.k];if(U.st==='play'&&it&&/^(who|lie|hot)$/.test(it.r)){const own=it.r==='who'?it.o:it.x,k='us'+U.k+it.r+(it.n||0);
    if(!it.rev)o={key:k,who:it.r==='who'?S_():S_().filter(i=>i!==own),ask:it.r==='who'?'Ποιος το είπε;':it.r==='lie'?'Αλήθεια ή ψέμα;':'Τι απάντησε;',opts:it.r==='who'?S_().map(i=>[String(i),nm_(i)]):it.r==='lie'?[['1','✅ Αλήθεια'],['0','🤥 Ψέμα']]:it.opts.map(v=>[v,v]),skip:it.r==='who'?own:null};
    else o={key:k,who:[],after:A=>{if(it._pl||!Object.keys(A).length)return;it._pl=1;it.sel=S_().filter(i=>i!==own&&A[i]!=null&&(it.r==='who'?+A[i]===own:it.r==='lie'?(A[i]==='1')===!!it.truth:usNorm(A[i])===usNorm(it.v)));usRender()}}}}
  else if(ph==='lsb'){const L=S.lsb,m=L.m;if((L.st==='perf'||L.st==='song')&&m){const w=S_().filter(i=>i!==m.a&&i!==m.b);if(w.some(has))o={key:'lv'+m.a+'-'+m.b+'-'+L.hist.length,who:w,live:1,ask:'Ποιον στηρίζεις;',opts:[[String(m.a),nm_(m.a)],[String(m.b),nm_(m.b)]]}}
    if(L.st==='vote'&&L.vote==='quick'&&m){let w=S_().filter(i=>i!==m.a&&i!==m.b);if(!w.some(has))w=S_();o={key:'ls'+m.a+'-'+m.b+'-'+L.hist.length,who:w,ask:'Ποιος κέρδισε;',opts:[[String(m.a),'👑 '+nm_(m.a)],[String(m.b),'👑 '+nm_(m.b)]],
    end:A=>{const c=[m.a,m.b].map(x=>Object.values(A).filter(v=>+v===x).length);PL.txt=nm_(m.a)+' '+c[0]+' - '+c[1]+' '+nm_(m.b);if(c[0]!==c[1]&&w.every(has))setTimeout(()=>{if(L.st==='vote'&&L.m===m){lsbFinishMatch(c[0]>c[1]?m.a:m.b);snd('win');lsbRender()}},1800)}}}}
  else if(ph==='trt'){const T=S.trt;if(T.st==='mis'&&!T.ms.show)o={buzz:1,who:T.alive||S_()}}
  else if(ph==='bb'){const B=S.bb;if(B.st==='hoh'&&!B.hq.show)o={buzz:1,who:B.alive||S_()}}
  if(!o)return null;if(o.buzz&&!o.key)o.key=ph+hash((roots()[0]||{}).innerText?roots().map(e=>[...e.querySelectorAll('p,h2')].map(x=>x.textContent).join('|')).join():'');
  if(PL.key!==o.key){const lv=PL.key==='lv'+o.key.slice(2)&&/^ls/.test(o.key)?PL.ans:{};PL.key=o.key;PL.ans=BK0&&BK0.pl&&BK0.pl.key===o.key?BK0.pl.ans:lv;PL.first=-1;PL.txt='';PL.fin=0}
  o.on=o.who.filter(has);o.n=o.on.filter(i=>PL.ans[i]!=null).length;return o}
const pollFor=(o,i)=>o&&o.who.includes(i)&&(o.live?true:o.buzz?PL.first<0:PL.ans[i]==null);
const pollH=(o,i)=>o.buzz?`<div class="tvmine"><button class="tvbz" data-poll="1">${o.lab||'✋ Το ξέρω!'}</button></div>`:`<div class="tvpoll"><h2>${tx(o.ask)}</h2>${o.opts?`<div class="tvmine">${o.opts.map(([v,l])=>`<button class="tvop${o.live&&PL.ans[i]===v?' on':''}" data-poll="${at(v)}">${tx(l)}</button>`).join('')}</div>`:'<input data-pin maxlength="60" autocomplete="off" placeholder="Η απάντησή μου"><button class="tvop" data-poll="">Κλείδωσε 🔒</button>'}</div>`;
function pollIn(i,v,key){const o=poll();if(!o||o.key!==key||!pollFor(o,i))return;v=String(v||'').slice(0,60);if(!o.buzz&&!v.trim())return;if(o.buzz){PL.first=i;snd('tvbuzz');}else PL.ans[i]=v;kick(1)}
const pollT=o=>o.live?'':o.buzz?(PL.first>=0?'✋ '+nm_(PL.first)+' το ξέρει!':''):PL.txt?PL.txt:o.who.length?'Απάντησαν '+o.n+' από '+o.on.length:'';
/* ---------- από την οθόνη σε κείμενο ---------- */
const im={},cvs=new WeakMap();let imN=0;
const hash=s=>{let a=5381,b=52711;for(let i=0;i<s.length;i+=s.length>4000?7:1){const c=s.charCodeAt(i);a=a*33^c;b=b*31^c;a|=0;b|=0}return(a>>>0).toString(36)+(b>>>0).toString(36)+s.length.toString(36)};
function pic(src){if(src.length<900||!src.startsWith('data:'))return src;const h=hash(src);if(!im[h]){im[h]=1;room.child('im/'+h).set(src).catch(()=>{delete im[h]})}return'tvim:'+h}
const blobs={};
/* φωτογραφίες που μπαίνουν σαν φόντο (ένοικοι) */
function bgPic(u){if(u.startsWith('data:'))return pic(u);if(!u.startsWith('blob:'))return u;if(blobs[u]!=null)return blobs[u];blobs[u]='';const i=new Image();i.onload=()=>{const c=document.createElement('canvas'),k=Math.min(1,480/Math.max(i.naturalWidth,i.naturalHeight));c.width=i.naturalWidth*k;c.height=i.naturalHeight*k;c.getContext('2d').drawImage(i,0,0,c.width,c.height);blobs[u]=pic(c.toDataURL('image/jpeg',.74));kick()};i.src=u;return''}
function blobPic(el){const u=el.src;if(blobs[u])return blobs[u];if(!el.complete||!el.naturalWidth){el.addEventListener('load',kick,{once:true});return''}try{const k=Math.min(1,900/Math.max(el.naturalWidth,el.naturalHeight)),c=document.createElement('canvas');c.width=el.naturalWidth*k;c.height=el.naturalHeight*k;c.getContext('2d').drawImage(el,0,0,c.width,c.height);return blobs[u]=pic(c.toDataURL('image/jpeg',.72))}catch(e){return''}}
const VOID=/^(IMG|INPUT|BR|HR|SOURCE|WBR)$/,ACT='button,a[href],input,textarea,select,summary,label.bbcam,[data-a],[data-tv-hold],.trthold,#agPeek,canvas#pzCv';
const at=s=>String(s).replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;'),tx=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;');
function ser(n,o){if(n.nodeType===3)return tx(n.data);if(n.nodeType!==1)return'';const T=n.tagName;if(/^(SCRIPT|STYLE|NOSCRIPT|IFRAME|OBJECT|LINK)$/i.test(T))return'';
  if(n.id==='tvCover'||n.id==='tvBar'||n.classList.contains('hide')||n.hidden&&T!=='INPUT')return'';if(o.hide&&n.matches(o.hide)||n.matches('.ntmus,.ntrul,.shO'))return'';if(n.classList.contains('shl'))return`<div class="${n.classList.contains('tvlogo')?'tvlogo':'ntlogo'}"></div>`;if(n.matches('.bbface')&&/url\(/.test(n.style.backgroundImage)){const p=bgPic(n.style.backgroundImage.replace(/^url\(["']?|["']?\)$/g,''));return`<span class="${at(n.className)}">${p?`<img class="bbim" alt="" src="${p}">`:''}</span>`}
  if(o.only&&!o.only.some(e=>e===n||n.contains(e)||e.contains(n)))return'';
  let t=T.toLowerCase(),a='';const svg=n.namespaceURI!=='http://www.w3.org/1999/xhtml';if(svg)t=n.nodeName;
  if(T==='CANVAS'){let s='';try{s=n.id==='pzCv'?pzImg(n):n.width?n.toDataURL('image/webp',.8):''}catch(e){}if(n.id==='pzCv'&&o.act){a=` data-tvn="${o.els.push(n)-1}" data-cv="1"`;return`<canvas id="pzCv" class="${at(n.className)}"${a}></canvas>`}return`<img alt="" ${n.id?`id="${n.id}" `:''}class="${at(n.className)}" style="${at(n.style.cssText)}" src="${pic(s)}">`}
  if(T==='VIDEO')return'<div class="tvnv">🎥</div>';
  const tvC=!o.act&&(/\bagpk\w/.test(n.className)||n.dataset&&/^(sv|av)$/.test(n.dataset.a||''));
  for(const x of n.attributes){const k=x.name;if(/^on/i.test(k)||k==='autofocus'||k==='href'&&!o.act&&!svg)continue;let v=x.value;if(tvC&&k==='class')v=v.replace(/\bagpk\w+|\bon\b/g,'');if(k==='src'&&T==='IMG'){v=v.startsWith('blob:')?blobPic(n):v.startsWith('data:')?pic(v):n.src}if(k==='value'&&T==='INPUT')continue;a+=` ${k}="${at(v)}"`}
  if(T==='INPUT')a+=n.type==='checkbox'||n.type==='radio'?(n.checked?' checked':''):n.type==='file'?'':` value="${at(n.value)}"`;
  if(o.act&&!svg&&n.matches(ACT))a+=` data-tvn="${o.els.push(n)-1}"`;
  if(VOID.test(T))return`<${t}${a}>`;if(T==='TEXTAREA')return`<textarea${a}>${tx(n.value)}</textarea>`;
  let h='';for(const c of n.childNodes)h+=ser(c,o);return`<${t}${a}>${h}</${t}>`}
let cvS='',cvT=0;function pzImg(c){if(Date.now()-cvT>350){cvT=Date.now();const t=document.createElement('canvas'),w=640;t.width=w;t.height=Math.round(w*c.height/(c.width||1));t.getContext('2d').drawImage(c,0,0,t.width,t.height);cvS=t.toDataURL('image/webp',.7);room.child('cv').set(cvS).catch(()=>{})}return'tvcv:'+hash(cvS)}
const roots=()=>{const R=[...document.body.children].filter(e=>!/^(SCRIPT|STYLE|HEADER|LINK)$/.test(e.tagName)&&!['tvCover','tvBar','bkBar','tvPollB'].includes(e.id));const o2=$('ov2'),o1=$('ov');
  if(o2.classList.contains('show'))return[o2];if(o1.classList.contains('show'))return[o1];return R.filter(e=>e.tagName==='SECTION'?vis(e):/quip/.test(e.className)&&/\bshow\b/.test(e.className)&&vis(e))};
const page=o=>roots().map(r=>ser(r,o)).join('');
const cls=()=>document.body.className.replace(/\b(intro|mn)\b/g,'');
/* ---------- τι βλέπει ο καθένας ---------- */
const card=(ic,t,s)=>`<div class="tvmsg"><i>${ic}</i><b>${tx(t)}</b>${s?`<span>${tx(s)}</span>`:''}</div>`;
/* «Η Κηδεία του Θείου»: ο καθένας έχει δική του οθόνη όλη την ώρα. Το παιχνίδι δίνει έτοιμες: kdTV, kdPh(i), kdHost */
window.KDHAS=i=>has(i);
const kidEl=(h,i)=>{const d=document.createElement('div'),els=[];d.innerHTML=h;const t=[...d.childNodes].map(n=>ser(n,{act:1,els})).join('');els.forEach(e=>e._kid=1);return{h:t,els,kid:i,m:{k:kdNeed(i)?'pick':'sec'}}};
function kidBuild(L,me,out,base){const tv={h:'<section class="kdscr"><div class="kdbig">'+kdTV()+'</div></section>'};
  if(S.kid.st==='cfg'||!S.kid.P){for(const x of L)if(x.u!==uidMe)out[x.u]={m:{k:'wait'}};return fin(base,tv,out,null)}
  for(const x of L)if(x.u!==uidMe)out[x.u]=x.i<0?{m:{k:'wait'}}:kidEl(kdPh(x.i),x.i);
  return fin(base,tv,out,{...kidEl(kdHost(me),me),own:1})}
/* i: από ποιο κινητό ήρθε το πάτημα. Κανείς δεν πατάει για άλλον. Χωρίς i: το κινητό του αρχηγού */
function kidTap(b,i){if(!b||!b.dataset||b.disabled||!b.dataset.a)return;if(i!=null&&(b.dataset.p==null||+b.dataset.p!==i))return;if(i==null&&tvCommonAct(b.dataset.a))return;kdAct(b.dataset.a,b);kick(1)}
function build(){const L=live(),me=myI(),out={},pv=par();let R={},tv,cover=null;
  const base={fm:window.FMEM?FMEM.news().slice(-160).map(x=>x[0]+(x[1]?':'+x[1]:'')).join(' '):'',b:cls(),t:$('turn')?$('turn').textContent:'',fl:S.flow||'',sc:window.SHSC?SHSC():'',g:S.phase==='setup'&&$('ov2').classList.contains('show')&&$('htGo')?'how':S.phase};
  if(pv){const A=pv.who,dn=A.filter(pv.isDone);if(dn.length===A.length){setTimeout(()=>{pv.end();TVV=null;VT.key='';kick()},0);return null}
    tv={h:'',m:{k:'par',n:dn.length,of:A.length,who:A.map(nm_)}};
    const snap=i=>{const els=[];let h='';hold(()=>pv.view(i,()=>{try{uiPass()}catch(e){}h=page({act:1,els})}));return{h,els:els.map(sig)}};
    const no=A.filter(i=>!has(i)&&!pv.isDone(i));
    for(const x of L){if(x.u===uidMe)continue;out[x.u]=x.i<0||!A.includes(x.i)?{m:{k:'wait'}}:pv.isDone(x.i)?{m:{k:'done',n:dn.length,of:A.length}}:{...snap(x.i),par:x.i,m:{k:'sec'}}}
    let ci=-1;if(A.includes(me)&&!pv.isDone(me))ci=me;else if(no.length)ci=no[0];
    if(take&&no.includes(+take))ci=+take;
    cover=ci>=0?{...snap(ci),par:ci,for:ci!==me?ci:-1}:{m:{k:'done',n:dn.length,of:A.length}};
    if(ci>=0&&ci!==me&&VT.ask!==ci)cover={ask:ci};
    hold(()=>{PGRND_()});return fin(base,tv,out,cover)}
  if(S.phase==='kid'&&S.kid&&!$('ov2').classList.contains('show'))return kidBuild(L,me,out,base);
  R=route();const p=(R.p||[]).filter(i=>i>=0),ok=p.filter(has),sg=S.phase+'|'+p.join()+'|'+(R.sec?1:0)+'|'+(R.judge?1:0);
  const nat=take===sg; if(take&&!/^\d+$/.test(take)&&!nat)take='';
  if(R.sec&&!ok.length)tv=R.full?{h:page({hide:R.hide})}:{h:'',m:{k:'hand',t:R.tv,who:p.map(nm_),here:1}};
  else if(R.sec)tv=R.full?{h:page({hide:R.hide}),m:{k:'bar',who:ok.map(nm_)}}:{h:'',m:{k:'hand',t:R.tv,who:ok.map(nm_)}};
  else tv={h:page({hide:R.hide}),m:p.length&&!R.judge?{k:'bar',who:p.map(nm_)}:undefined};
  let pres=null;if(R.judge){const pl=R.play||[];if(pl.includes(me)){const C=L.filter(x=>x.u!==uidMe&&!pl.includes(x.i)),x=R.pref&&C.find(x=>R.pref(x.i))||C[0];if(x)pres=x.u}}
  if(R.judge&&(R.play||[]).length===1&&(R.play||[])[0]>=0)tv.m={k:'bar',who:[nm_(R.play[0])]};
  const mineOf=i=>{if(!R.mine||i<0)return null;const q=R.mine(i);if(!q||!q.length)return null;const e=roots().flatMap(r=>[...r.querySelectorAll(q.join())]).filter(x=>!x.disabled&&vis(x));return e.length?e:null};
  const mk=(u,i)=>{const els=[];if(R.pad)return R.pad(i)||{m:{k:'wait'}};if(u===pres)return{h:page({act:1,els}),els,m:{k:'judge'}};
    const mn=mineOf(i);if(mn){const h=mn.map(e=>ser(e,{act:1,els})).join('');return{h:`<div class="tvpoll">${R.ttl?`<h2>${R.ttl(i)}</h2>`:''}<div class="tvmine${mn.length===10?' ten':R.cam!=null?' one':''}">${h}</div></div>`,els,m:{k:mn.length===1?'buzz':'pick'}}}
    if(i>=0&&R.cam===i)return{h:camH(els),els,m:{k:'pick'}};
    if(R.sec&&!ok.includes(i))return{m:{k:'wait'}};
    if(!R.judge&&ok.includes(i))return{h:page({act:1,els,hide:R.sec?null:R.hide}),els,m:{k:R.sec?'sec':'turn'}};
    return{m:{k:'wait'}}};
  const pl=S.p&&S.phase!=='menu'&&S.phase!=='setup'?poll():null;if(pl){if(pl.after)setTimeout(()=>pl.after(PL.ans),0);else if(pl.end&&pl.on.length&&pl.n>=pl.on.length&&pl.on.length===pl.who.length&&!PL.fin){PL.fin=1;setTimeout(()=>{pl.end(PL.ans);kick()},300)}
    else if(pl.end&&S.phase==='lsb'&&pl.n>=pl.on.length&&!PL.fin){PL.fin=1;pl.end(PL.ans)}if(pl.live){const o=pl.opts.map(x=>x[0]);tv.v=o.map(k=>Object.values(PL.ans).filter(v=>v===k).length)}const t=pollT(pl);if(t)tv.m={k:'bar',who:[],x:t}}
  for(const x of L)if(x.u!==uidMe)out[x.u]=pollFor(pl,x.i)&&!(R.p&&R.p.includes(x.i))?{h:pollH(pl,x.i),m:{k:pl.buzz?'buzz':'pick',key:pl.key}}:pl&&pl.who.includes(x.i)&&!pl.buzz?{m:{k:'done',n:pl.n,of:pl.on.length}}:mk(x.u,x.i);
  /* όποιος περιμένει βλέπει το πρόσωπό του, τους πόντους του και ποιος παίζει */
  for(const x of L){const o=out[x.u];if(!o||x.i<0||!o.m||o.m.k!=='wait'||!S.p[x.i])continue;const f=pinf(S.p[x.i],x.i),N9=S.phase==='ntm'&&S.nt,F9=S.phase==='floor'&&S.fl;let t='',w=(R.p||[]).length?R.p:R.judge?R.play||[]:R.on||[];w=w.filter(i=>i>=0);
    if(R.vs)t=x.i===R.vs[2]?'Παίζεις εσύ!':R.vs.slice(0,2).includes(x.i)?'Περίμενε! Τρέχει ο χρόνος: '+nm_(R.vs[2]):'Μονομαχία: '+nm_(R.vs[0])+' εναντίον '+nm_(R.vs[1]);else if(w.length&&w.length<4)t=w.includes(x.i)?'Τώρα εσύ!':'Τώρα: '+w.map(nm_).join(' & ');
    let sc=f.s!=null?f.s+' πόντοι':'';if(N9&&N9.tot&&N9.st!=='cfg')sc=N9.tot[x.i]+' πόντοι'+(N9.alive&&!N9.alive.includes(x.i)?' · κριτής':'');if(F9&&F9.m==='board'&&F9.own){const q=F9.own.filter(o=>o===x.i).length;sc=q?q+(q===1?' τετράγωνο':' τετράγωνα'):'Εκτός παιχνιδιού'}else if(F9&&F9.m&&F9.w)sc=F9.w[x.i]+(F9.w[x.i]===1?' νίκη':' νίκες');
    o.m={k:'wait',f:f.f,l:f.l,c:f.k,t,s:sc}}
  if(base.g==='how')for(const u in out)out[u]={m:{k:'hw',t:PHN[howG]||''}};
  paintPoll(pl&&pollFor(pl,me)&&!pres?pl:null);
  if(!nat&&((R.sec&&ok.length&&!ok.includes(me))||pres)){const v=pres?mk('',me):{m:{k:'wait'}};cover={...v,els:v.els?v.els:[],own:1,sg,who:pres?(L.find(x=>x.u===pres)||{}).n:ok.map(nm_).join(', '),why:pres?'judge':'sec'}}
  if(!nat&&R.pad)cover={...(R.pad(me)||{m:{k:'wait'},els:[]}),own:1,sg,who:nm_(R.vs[2]),why:'turn'};
  /* παίζει άλλος από το κινητό του: κι ο αρχηγός κοιτάει την τηλεόραση, όχι το παιχνίδι στο χέρι του */
  else if(!nat&&!cover&&!R.sec&&!R.judge&&p.length&&ok.length===p.length&&!p.includes(me)&&me>=0&&inGame()&&!$('ov2').classList.contains('show')&&!($('ov').classList.contains('show')&&(!cur||cur.q&&cur.q.sp)))cover={m:{k:'wait'},els:[],own:1,sg,who:ok.map(nm_).join(', '),why:'turn'};
  /* «Είμαι ο τάδε»: περιττό όταν ο τάδε κρατάει το δικό του κινητό */
  if(R.sec&&ok.length&&!ok.includes(me)&&!nat){const b=roots().flatMap(r=>[...r.querySelectorAll('button')]).find(b=>/^\s*(Είμαι (ο|η|ο\/η)\s|Είμαι ο|Είμαι η)/.test(b.textContent)&&vis(b));if(b){fin(base,{h:'',m:tv.m&&tv.m.k==='hand'?tv.m:{k:'hand',t:R.tv,who:ok.map(nm_)}},Object.fromEntries(L.filter(x=>x.u!==uidMe).map(x=>[x.u,{m:{k:'wait'}}])),cover);const y=scrollY;setTimeout(()=>{b.isConnected&&b.click();scrollTo(0,y)},0);return}}
  return fin(base,tv,out,cover)}
const PGRND_=()=>{try{if(S.phase==='wl')renderWL();else if(S.phase==='ntm')renderNT();else if(S.phase==='us'){if(S.us.st==='pass'||S.us.st==='fill'||S.us.st==='play')usRender()}else if(PGRND[S.phase])PGRND[S.phase]()}catch(e){}};
/* όνομα, σκορ και πρόσωπο του καθενός, για τις διατάξεις της μεγάλης οθόνης */
const pinf=(p,i)=>{const o={n:p.n,on:has(i)||TVNet.one(CODE)?1:0};try{const d=S.phase==='ntm'&&drDN(i);if(d)o.d=d}catch(e){}try{const g=S.phase==='game',d=document.createElement('div');d.innerHTML=faceAny(p.n,i,60);const e=d.firstChild,m=e.querySelector('img');o.k=e.style.getPropertyValue('--k');if(m)o.f=pic(m.getAttribute('src'));else o.l=e.textContent;if(g||['cplay','hub'].includes(S.phase))o.s=p.s||0;if(g){o.pc=FLCOL[i%FLCOL.length];if(i===S.turn)o.t=1}}catch(e){}return o};
function fin(base,tv,out,cover){if(TVNet.one(CODE))for(const x of everyone())if(x.u!==uidMe)out[x.u]={h:'',m:{k:'wait'}};for(const x of live()){if(x.i>=0)continue;const f=whoFree(x.u);/* ήρθε στη μέση και δεν υπάρχει θέση: του λέμε πότε μπαίνει */if(!f){if(inGame()&&x.u!==uidMe&&bind[x.u]!=='-')out[x.u]={h:'',m:{k:'late'}};continue}if(x.u===uidMe)cover={who_:1,h:whoH(f,1),els:[]};else out[x.u]={h:whoH(f),m:{k:'pick',key:'who'}}}
  const ps=S.p&&S.phase!=='menu'&&S.phase!=='setup'?S.p.map((p,i)=>pinf(p,i)):live().map(x=>({n:x.n,on:1}));
  stage.send({...base,...tv,p:ps});
  for(const u in out){const v=out[u];views[u]=views[u]||[];const w={els:v.els||[],par:v.par,kid:v.kid};let O=outs[u]=outs[u]||new TVNet.Out(room.child('c/'+u));
    const o={...base,h:v.h||'',m:v.m||null};const prev=views[u][views[u].length-1];const same=O.last&&prev&&O.last===JSON.stringify({...o,v:prev.v});w.v=same?prev.v:(prev?prev.v+1:1);if(same)prev.els=w.els;else{views[u].push(w);if(views[u].length>4)views[u].shift();O.send({...o,v:w.v})}}
  for(const u in outs)if(!out[u]){outs[u].reset();delete outs[u];delete views[u]}
  paintCover(cover)}
/* σιωπηλή αλλαγή: το παιχνίδι ζωγραφίζει για λίγο την οθόνη κάποιου άλλου, πίσω από το κάλυμμα */
let mute=0,quiet=0;const hold=f=>{mute++;const y=scrollY;try{f()}finally{mute--;MO&&MO.takeRecords();if(!mute&&!quiet){quiet=1;setTimeout(()=>{quiet=0},0)}}if(scrollY!==y)scrollTo(0,y)};
/* όσο ζωγραφίζεται κρυφά η οθόνη κάποιου, ή όσο ο αρχηγός γράφει στο κάλυμμα, το παιχνίδι από πίσω δεν του παίρνει το πληκτρολόγιο */
{const _f=HTMLElement.prototype.focus;HTMLElement.prototype.focus=function(){if(mute||on&&CV.firstChild&&!CV.classList.contains('hide')&&!CV.contains(this))return;return _f.apply(this,arguments)}}
{const _s=snd;try{snd=function(...a){if(mute&&!acting)return;return _s.apply(this,a)}}catch(e){}}
let acting=0;
let tvS=false,sN=0;{const _s=snd;try{snd=function(k){if(!on||mute&&!acting||S.snd===false)return _s.apply(this,arguments);{const b=sndB(k);if(b||SFX[k])room.child('im/_s').set({n:Date.now().toString(36)+(++sN),q:JSON.stringify((SFX[k]||[]).concat(b?[[0,0,'@'+b]]:[])),v:SFXV(k)}).catch(()=>{})}if(!tvS)return _s.apply(this,arguments);const o=window.__NOSND;window.__NOSND=1;try{return _s.apply(this,arguments)}finally{window.__NOSND=o}}}catch(e){}}
/* τα σχόλια του παρουσιαστή φεύγουν μόνα τους, δεν περιμένουν τον αρχηγό */
let cmT=0,cmE=null;const cmGo=()=>{const b=$('comok');if(!b||!vis(b)){cmE=null;clearTimeout(cmT);return}if(cmE===b)return;cmE=b;clearTimeout(cmT);cmT=setTimeout(()=>{if($('comok')===b&&vis(b))b.click();cmE=null},9000)};
/* ---------- πατήματα από άλλα κινητά ---------- */
const sig=e=>({t:e.tagName,i:e.id||'',d:JSON.stringify({...e.dataset,fc:undefined}),x:e.dataset&&Object.keys(e.dataset).some(k=>k!=='fc')||e.id?'':(e.textContent||'').slice(0,40)});
const bySig=s=>roots().flatMap(r=>[...r.querySelectorAll(s.t)]).find(e=>{const q=sig(e);return q.i===s.i&&q.d===s.d&&q.x===s.x});
function put(e,v){if(e.type==='checkbox'||e.type==='radio'){if(e.checked!==v){e.checked=v;e.dispatchEvent(new Event('change',{bubbles:true}))}return}if(e.value===v)return;e.value=v;e.dispatchEvent(new Event('input',{bubbles:true}));e.dispatchEvent(new Event('change',{bubbles:true}))}
function doOn(e,a){if(!e)return;if(a.k==='dn'||a.k==='up'){e.dispatchEvent(new PointerEvent(a.k==='dn'?'pointerdown':'pointerup',{bubbles:true,cancelable:true,pointerId:1}));return}
  if(a.k==='file'){try{const b=atob(a.x.split(',')[1]),u=Uint8Array.from(b,c=>c.charCodeAt(0)),d=new DataTransfer();d.items.add(new File([u],'f.jpg',{type:'image/jpeg'}));const i=e.tagName==='INPUT'?e:e.querySelector('input');i.files=d.files;i.dispatchEvent(new Event('change',{bubbles:true}))}catch(x){}return}
  if(a.k==='cv'){const r=e.getBoundingClientRect(),pt=(t,q)=>{const v=new PointerEvent(t,{bubbles:true,cancelable:true,pointerId:1,clientX:r.left+q[0]*r.width,clientY:r.top+q[1]*r.height});Object.defineProperty(v,'getCoalescedEvents',{value:null});e.dispatchEvent(v)};a.x.forEach(q=>q[2]===0?pt('pointerdown',q):q[2]===2?pt('pointerup',q):pt('pointermove',q));return}
  if(e.disabled)return;e.click()}
const seen={};
function run(u,a){if(a.k==='mem'){if(window.FMEM)FMEM.merge(a.x);return}if(a.k==='poll'&&a.key==='who'){whoIn(u,a.x);return}if(a.k==='poll'){const x=live().find(x=>x.u===u);if(x&&x.i>=0)pollIn(x.i,a.x,a.key);return}const L=views[u];if(!L)return;const w=L.find(x=>x.v===a.v)||null;/* πάτησε σε παλιά οθόνη: του ξαναστέλνουμε την τωρινή */if(!w){outs[u]&&outs[u].reset();kick();return}if(a.id&&seen[u]===a.id)return;seen[u]=a.id;
  const fl=a.f||{};
  if(w.kid!=null){kidTap(w.els[a.n],w.kid);return}
  if(w.par!=null){runPar(w.par,w.els[a.n],a,Object.entries(fl).map(([n,v])=>[w.els[n],v]));return}
  const cur_=L[L.length-1],ok=e=>e&&cur_.els.some(x=>x===e||e.contains&&x&&JSON.stringify(sig(x))===JSON.stringify(sig(e)));
  let e=w.els[a.n];if(e&&!e.isConnected){const s=sig(e);e=cur_.els.find(x=>x.isConnected&&JSON.stringify(sig(x))===JSON.stringify(s))}
  if(!ok(e))return;
  for(const n in fl){let i=w.els[n];if(i&&!i.isConnected){const s=sig(i);i=cur_.els.find(x=>x.isConnected&&sig(x).i===s.i&&x.tagName===i.tagName)}if(i)put(i,fl[n])}
  doOn(e,a);kick()}
function runPar(i,s,a,fl){const p=par();if(!p||!p.who.includes(i)||p.isDone(i)||!s)return;acting=1;try{hold(()=>p.view(i,()=>{try{uiPass()}catch(e){}for(const[t,v]of fl){const e=t&&bySig(t);if(e)put(e,v)}const e=bySig(s);if(e)doOn(e,a)}))}finally{acting=0}kick()}
/* ---------- το κινητό του αρχηγού ---------- */
const CV=document.createElement('div');CV.id='tvCover';CV.className='hide';CV.setAttribute('role','dialog');
const BAR=document.createElement('button');BAR.id='tvBar';BAR.type='button';
const PB=document.createElement('div');PB.id='tvPollB';PB.className='hide';let pbK='';
function paintPoll(o){const h=o?pollH(o,myI()):'';if(h+PL.key===pbK)return;pbK=h+PL.key;PB.innerHTML=h;PB.classList.toggle('hide',!o);document.body.style.paddingBottom=o?PB.offsetHeight+20+'px':''}
PB.addEventListener('click',e=>{const b=e.target.closest('[data-poll]');if(b){const i=PB.querySelector('[data-pin]');pollIn(myI(),i?i.value:b.dataset.poll,PL.key)}});
/* το «πίσω» του αρχηγού τους βγάζει όλους: ρωτάει πρώτα */
document.addEventListener('click',e=>{const b=on&&e.target.closest&&e.target.closest('.shBk,#backBtn');if(!b||!e.isTrusted&&!window.__TVTEST||!inGame()||S.resume)return;const G=S[{ntm:'nt',deal:'dl',floor:'fl'}[S.phase]||S.phase];if(G&&/^(cfg|end)$/.test(G.st))return;if(!confirm('Να σταματήσει το παιχνίδι για όλους;')){e.preventDefault();e.stopImmediatePropagation()}},true);
let cEls=[],cPar=null,cSg='',cKey='';
function paintCover(c){document.documentElement.classList.toggle('tvcov',!!c);if(!c){CV.classList.add('hide');cKey='';return}CV.classList.remove('hide');cEls=c.els||[];cPar=c.par!=null?c.par:null;cSg=c.sg||'';let h='';
  if(c.ask!=null)h=card('📱','Για τον επόμενο χωρίς κινητό','Δώσε αυτό το κινητό σε: '+nm_(c.ask))+`<button class="tvgo" data-t="ask" data-i="${c.ask}">Είμαι ${tx(gArt(nm_(c.ask))+nm_(c.ask))}</button>`+(S.phase==='us'&&!TVV?`<button class="tvlnk" data-t="nofill" data-i="${c.ask}">Λείπει, προχωράμε χωρίς απαντήσεις</button>`:'');
  else if(c.h)h=(c.for>=0?`<p class="tvfor">Παίζει: <b>${tx(nm_(c.for))}</b></p>`:'')+`<div class="tvbody">${c.h}</div>`;
  else if(c.why==='turn')h=card('📺','Παίζει: '+c.who,'Κοίτα την τηλεόραση. Στη σειρά σου θα ανάψει εδώ.');
  else if(c.why)h=card(c.why==='judge'?'🎙️':'🤫',c.why==='judge'?'Παίζεις! Κοίτα την τηλεόραση':'Κρυφό. Κοίτα την τηλεόραση',c.why==='judge'?`Τις απαντήσεις τις βλέπει ${c.who} και πατάει εκείνος`:`Τώρα παίζει από το κινητό του: ${c.who}`);
  else h=card('✅','Έτοιμο!',c.m&&c.m.of?`${c.m.n} από ${c.m.of} τελείωσαν`:'Κοίτα την τηλεόραση');
  if(c.why)h+=`<button class="tvlnk" data-t="take">${c.h?'Όλα τα κουμπιά του παιχνιδιού':'Δεν απαντάει; Παίξε το από εδώ'}</button>`;
  if(h===cKey)return;cKey=h;const d=document.createElement('div');d.className='tvcin';d.innerHTML=h;d.querySelectorAll('[id]').forEach(e=>{e.dataset.id=e.id;const g=document.getElementById(e.id);if(!g||CV.contains(g))e.removeAttribute('id')});if(!CV.firstChild)CV.append(d);else tvMorph(CV.firstChild,d);
  CV.querySelectorAll('img[src^="tvim:"]').forEach(e=>{const s=[...document.images].find(x=>x.src.startsWith('data:')&&'tvim:'+hash(x.getAttribute('src'))===e.getAttribute('src'));if(s)e.src=s.src;else room.child('im/'+e.getAttribute('src').slice(5)).once('value').then(v=>{if(v.val())e.src=v.val()})})}
CV.addEventListener('input',e=>{e.target.dataset.me=1});
const cHold=k=>e=>{const h=e.target.closest('.trthold,[data-id=agPeek]');if(!h)return;e.preventDefault();h.classList.toggle('on',k==='dn')};
CV.addEventListener('pointerdown',cHold('dn'));['pointerup','pointercancel','pointerleave'].forEach(t=>CV.addEventListener(t,cHold('up'),true));CV.addEventListener('contextmenu',e=>e.preventDefault());
CV.addEventListener('click',e=>{const wq=e.target.closest('[data-poll]');if(wq){whoIn(uidMe,wq.dataset.poll);return}const t=e.target.closest('[data-t]');if(t){if(t.dataset.t==='ask')VT.ask=+t.dataset.i;else if(t.dataset.t==='nofill')VT.done[+t.dataset.i]=1;else take=cSg;kick(1);return}const b=e.target.closest('[data-tvn]');if(!b||/^(INPUT|TEXTAREA)$/.test(b.tagName)&&b.type!=='checkbox')return;e.preventDefault();e.stopPropagation();
  const fl=[...CV.querySelectorAll('input[data-tvn],textarea[data-tvn]')].filter(x=>x.dataset.me||x.dataset.q).map(x=>[cEls[+x.dataset.tvn],x.type==='checkbox'?x.checked:x.value]);CV.querySelectorAll('[data-me]').forEach(x=>{if(!x.dataset.q)delete x.dataset.me});
  const el=cEls[+b.dataset.tvn];if(el&&el._kid){kidTap(el);return}if(cPar!=null){const i=cPar;runPar(i,el,{k:'ck'},fl);if(par()&&par().isDone(i))VT.ask=null;return}
  if(el){fl.forEach(([x,v])=>x&&x.isConnected&&put(x,v));doOn(el.isConnected?el:null,{k:'ck'});kick(1)}});
let barN=0;const bar=()=>{const h=$('sndBtn'),up=vis(h)&&getComputedStyle(h).visibility!=='hidden';const t=(up?'📺':'📺 '+TVNet.show(CODE)+' · '+barN)+(on&&!tvS?' 🔇':'');if(up!==(BAR.parentNode===h.parentNode)){if(up)h.before(BAR);else document.body.append(BAR);BAR.classList.toggle('in',up)}if(BAR.textContent!==t)BAR.textContent=t};
/* ---------- αντίγραφο του παιχνιδιού στο δωμάτιο, για να συνεχίσει άλλος αν φύγει ο αρχηγός ---------- */
let bkS='',bkT=0,bkW=0,camT=0,awy=0;const others=()=>Object.entries(ppl).some(([k,p])=>k!==uidMe&&p&&p.n&&p.on===1);
const bkMake=()=>{if(!inGame()||S.phase==='cbuild')return'';const us={},fc={};if(S.phase==='us'){const d=usDB();S.p.forEach(p=>{const k=pkey(p.n);if(d[k])us[k]=d[k]})}
  S.p.forEach(p=>{const k=faceKey(p.n),v=k&&localStorage.getItem(FCP+k);if(v&&v.length<6e4)fc[k]=v});
  return JSON.stringify({g:SALON?'g='+SALON:BOXM?'m='+BOXM:'',s:JSON.stringify({...S,hist:[]}),vt:{key:VT.key,st:VT.st,done:VT.done},pl:{key:PL.key,ans:PL.ans},b:bind,us:S.phase==='us'?us:null,fc,one:TVNet.one(CODE)?1:0})};
const bkGo=()=>{clearTimeout(bkW);bkW=0;if(!on||froz)return;bkT=Date.now();let j='';try{j=bkMake()}catch(e){console.error('bk',e);return}if(j===bkS)return;bkS=j;try{if(j)localStorage.setItem('tv-vt',JSON.stringify({c:CODE,vt:VT,pl:{key:PL.key,ans:PL.ans},b:bind}))}catch(e){}return room.child('im/_bk').set(j||null).catch(e=>{bkS='';console.warn('bk',e)})};
/* όσο έχω άλλη εφαρμογή ανοιχτή: το παιχνίδι τρέχει κανονικά από πίσω και το λέω κάθε 1″. Αν το κινητό με παγώσει, σταματάει το χτύπημα και το κρατάει άλλος μέχρι να γυρίσω. froz: πάγωσα, δεν στέλνω τίποτα παλιό */
let LD='',HV=null,froz=0,lastB=0,beatT=0,hg=0;const late=[];
const beat=()=>{const t=Date.now();if(!awy||froz)return;if(lastB&&t-lastB>4500){froz=1;return}lastB=t;let q=[];try{const p=(route().p||[]);q=live().filter(x=>p.includes(x.i)).map(x=>x.u)}catch(e){}room.child('im/_hb').set({n:String(t),q:q.join(),v:firebase.database.ServerValue.TIMESTAMP}).catch(()=>{})};
/* δίνω το παιχνίδι σε άλλο κινητό. L: ποιος είναι ο αρχηγός από εδώ και πέρα. Αν γράφω κάτι, περιμένει να τελειώσω */
const handTo=async(to,L)=>{if(hg||!on||froz)return;hg=1;const t0=Date.now();while(Date.now()-t0<1e4&&/^(TEXTAREA|INPUT)$/.test((document.activeElement||{}).tagName||''))await new Promise(r=>setTimeout(r,400));try{await bkGo();await room.child('h').set({u:to,on:1,k:1,t:firebase.database.ServerValue.TIMESTAMP,L})}catch(e){console.error(e)}hg=0};
const crewO=()=>{const p_=()=>{const e=$('crwB');if(!e)return;e.innerHTML=TVNet.crew(ppl,HV||{u:uidMe,L:LD},!TVNet.one(CODE));TVNet.crewW(e,to=>handTo(to,to))};p_()};
/* σε δικό του παράθυρο: ανοίγει μπροστά από όλα και δεν φαίνεται στην τηλεόραση */
const crewM=()=>{let d=$('crwD');if(!d){d=document.createElement('dialog');d.id='crwD';document.body.append(d);d.onclick=e=>{if(e.target===d||e.target.closest('.cx'))d.close()}}const one=TVNet.one(CODE);d.innerHTML=`<h2>Ποιοι παίζετε</h2>${TVNet.crew(ppl,HV||{u:uidMe,L:LD},!one)}<p class="nt">${one?'Παίζετε όλοι από αυτό το κινητό, άρα αρχηγός είναι όποιος το κρατάει.':'Κωδικός για όποιον έρθει τώρα: <b>'+TVNet.show(CODE)+'</b>. Αν φύγεις για λίγο, μένεις αρχηγός.'}</p><button type="button" class="cx">Κλείσιμο</button>`;TVNet.crewW(d,to=>handTo(to,to));if(!d.open)d.showModal()};
const bkSoon=()=>{if(!bkW)bkW=setTimeout(bkGo,Math.max(300,3000-(Date.now()-bkT)))};
/* ---------- ρυθμός ---------- */
let MO=null;
function kick(now){if(!on||mute||froz)return;if(queued)return;queued=1;const w=now===1?0:Math.max(30,170-(performance.now()-lastSend));setTimeout(()=>{queued=0;lastSend=performance.now();try{bar();cmGo();build();bkSoon()}catch(e){console.error('tv',e)}},w)}
/* στη σελίδα των ρυθμίσεων μπαίνουν μόνα τους τα ονόματα όσων συνδέθηκαν */
let fed='';function feed(){if(!S||S.phase!=='setup'||isT())return;const L=everyone().map(x=>x.n),k=L.join('|');if(!L.length||k===fed)return;const cur=(S.names||[]).filter(x=>x&&x.trim());if(cur.some(x=>!fed.split('|').includes(x)&&!L.includes(x)))return;fed=k;S.names=L.slice(0,20);S.n=Math.max(L.length,1);renderSetup();save()}
{const _s=show;show=function(){const r=_s.apply(this,arguments);if(on){if(S.phase!=='setup')fed='';else setTimeout(feed,0);kick()}return r}}
/* τι κάνει ο καθένας από το κινητό του, σε κάθε παιχνίδι */
const PHN={classic:'Στη σειρά σου διαλέγεις κάρτα από το κινητό σου. Λες την απάντηση δυνατά και ο αρχηγός πατάει αν τη βρήκες.',
 hub:'Το κινητό σου ανάβει όταν έρθει η σειρά σου. Τις λέξεις για παντομίμα και Ταμπού τις βλέπεις μόνο εσύ.',custom:'Το κινητό σου ανάβει όταν έρθει η σειρά σου. Τις λέξεις για παντομίμα και Ταμπού τις βλέπεις μόνο εσύ.',
 floor:'Όταν μονομαχείς, λες την απάντηση δυνατά και πατάς «Πάσο» από το κινητό σου. Όποιος δεν παίζει βλέπει τη σωστή απάντηση και πατάει «Σωστό». Με δύο παίκτες κρίνει ο αντίπαλος.',
 deal:'Όταν παίζεις εσύ, ανοίγεις κουτιά και απαντάς στον τραπεζίτη από το κινητό σου.',
 ntm:'Στη σειρά σου ξεκινάς τον χρόνο από το κινητό σου. Ο φωτογράφος τραβάει με το δικό του. Μετά βαθμολογείς τους άλλους.',drag:'Στη σειρά σου ξεκινάς τον χρόνο από το κινητό σου. Ο φωτογράφος τραβάει με το δικό του. Μετά βαθμολογείς τις άλλες.',
 wl:'Στη σειρά σου απαντάς δυνατά και πατάς «Τράπεζα» όποτε θέλεις. Ένας άλλος βλέπει την απάντηση και κρίνει. Στο τέλος του γύρου ψηφίζεις κρυφά.',
 tvl:'Στη σειρά σου διαλέγεις κατηγορία, απάντηση και βοήθειες από το κινητό σου.',tvw:'Στη σειρά σου γυρνάς τον τροχό και διαλέγεις γράμμα από το κινητό σου.',
 tvt:'Στη σειρά σου βάζεις την κάρτα στη θέση της από το κινητό σου. Αν κάποιος κάνει λάθος, πάτα πρώτος το ✋ για να την κλέψεις.',
 ntt:'Μόλις βρεις το τραγούδι, πάτα το κουμπί σου. Όποιος πατήσει πρώτος, απαντάει. Η μουσική βγαίνει από το κινητό του αρχηγού.',
 trt:'Κράτα πατημένο για να δεις τον ρόλο σου. Από εκεί ψηφίζεις κιόλας κρυφά. Μη δείξεις σε κανέναν την οθόνη σου.',
 bb:'Στο κινητό σου έρχεται η κρυφή αποστολή σου, και από εκεί ψηφίζεις ποιος φεύγει. Μη δείξεις σε κανέναν την οθόνη σου.',
 sv:'Κρυφά είδωλα, συμμαχίες και ψήφοι βγαίνουν μόνο στο κινητό σου. Μη δείξεις σε κανέναν την οθόνη σου.',
 lsb:'Όσοι δεν είναι στη σκηνή ψηφίζουν τον νικητή από το κινητό τους. Το τραγούδι το ανοίγει ο αρχηγός.',
 us:'Γράφεις κρυφά τις απαντήσεις σου στο κινητό. Μετά μαντεύεις τι είπαν οι άλλοι.',ovs:'Όταν παίζεις εσύ, απαντάς και διαλέγεις βοήθειες από το κινητό σου.',
 brn:'Ο γρίφος βγαίνει στην τηλεόραση. Απαντάς από το κινητό σου πριν τελειώσει ο χρόνος.',
 kid:'Στο κινητό σου έχεις ρόλο, μυστικό, στόχο και στοιχεία. Από εκεί ανταλλάσσεις και ψηφίζεις. Μη δείξεις σε κανέναν την οθόνη σου.',
 agents:'Αν είσαι αρχηγός, βλέπεις κρυφά ποιες λέξεις είναι δικές σας. Αν δεν είσαι, εκεί πατάς τις λέξεις που διάλεξε η ομάδα σου.',
 chase:'Με το ρολόι απαντάς δυνατά και ένας άλλος κρίνει. Στο κυνηγητό διαλέγεις απάντηση από το κινητό σου.',
 ppz:'Τη λέξη τη βλέπεις μόνο εσύ. Ζωγραφίζεις με το δάχτυλο στο κινητό σου και το σχέδιο βγαίνει στην τηλεόραση.',
 lift:'Στη σειρά σου πατάς «Πάνω» ή «Κάτω» από το κινητό σου.',bach:'Οι κρυφές αποφάσεις και τα τριαντάφυλλα βγαίνουν μόνο στο κινητό όποιου διαλέγει.'};
let howG='';{const _h=showHow;showHow=function(g,go){howG=g;const k=S.htSkip;S.htSkip={};try{_h(g,go)}finally{S.htSkip=k}const d=$('panel').querySelector('.how');if(PHN[g]&&d&&$('htGo'))d.insertAdjacentHTML('beforeend',`<div class="tvhw"><i>📱</i><span><b>Στο κινητό σου:</b> ${esc(PHN[g])}</span></div>`);const s=$('htNo');if(s)s.closest('label').remove(),$('htGo').onclick=()=>{close2();go()}}}
/* η κάρτα «δώσε το κινητό» δεν χρειάζεται όταν ο παίκτης έχει το δικό του: τα κουμπιά είναι ήδη εκεί */
async function begin(){{const s=document.createElement('script');s.src=new URL('../tv/qr.js',location.href).href;s.onload=()=>{window.TVQRF=tvQR};document.head.append(s)}document.body.append(CV,PB,BAR);BAR.textContent='📺 Σύνδεση…';
  uidMe=await TVNet.start();room=TVNet.ref('r/'+CODE);
  const h=(await room.child('h').once('value')).val();if(h&&h.L===uidMe&&h.u!==uidMe&&h.on===1){TVNet.mark(CODE,'');location.replace('../tv/#'+CODE);return}/* LD: ο αρχηγός της παρέας. Εγώ μπορεί απλώς να κρατάω το παιχνίδι όσο λείπει */LD=h&&h.u===uidMe&&h.L||uidMe;if(h&&h.u&&h.u!==uidMe&&(h.on===1||TVNet.ago(h)&&TVNet.ago(h)<18e4)&&!confirm('Αυτό το δωμάτιο έχει ήδη αρχηγό. Να γίνεις εσύ;')){BAR.remove();return}
  await room.child('h').set({u:uidMe,on:1,t:firebase.database.ServerValue.TIMESTAMP,L:LD});room.child('im/_hb').remove().catch(()=>{});TVNet.bye(room.child('h/on'));TVNet.mark(CODE,location.href);const tkU=new URLSearchParams(location.search).get('tk');if(tkU&&tkU!==uidMe)setTimeout(()=>{if(on&&ppl[tkU]&&ppl[tkU].on!==1){skip[tkU]=1;kick()}},6e4);if(BK0&&BK0.b)Object.assign(bind,BK0.b);try{if(NAME&&!localStorage.getItem('tv-name'))localStorage.setItem('tv-name',NAME)}catch(e){}setInterval(()=>TVNet.mark(CODE,location.href),30000);
  const nm=NAME||'Αρχηγός',mr=room.child('p/'+uidMe);const hi=()=>{if(awy)return;mr.update({n:nm,on:1});TVNet.bye(mr.child('on'));room.child('h/on').set(1);TVNet.bye(room.child('h/on'))};
  TVNet.ref('.info/connected').on('value',s=>{if(s.val()){hi();if(on)kick()}BAR.classList.toggle('off',!s.val())});
  /* αν πήρε άλλος το παιχνίδι όσο έλειπα, μπαίνω σαν παίκτης */
  room.child('h').on('value',s=>{const h=s.val();if(h)HV=h;if(on&&h&&h.u!==uidMe&&h.on===1){on=false;clearInterval(beatT);try{localStorage.setItem('tv-name',nm)}catch(e){}TVNet.mark(CODE,'');try{if(S.phase==='us'&&S.us&&S.us.tmp)usDropTmp(S.p.map(p=>p.n))}catch(e){}const w=()=>location.replace('../tv/#'+CODE);Promise.race([room.child('h/on').onDisconnect().cancel(),new Promise(r=>setTimeout(r,1500))]).then(w,w)}
    else if(on&&!awy&&h&&h.u===uidMe&&h.on!==1&&!document.hidden)hi()});
  /* έκλεισε η οθόνη ή άνοιξε άλλη εφαρμογή: το κινητό παγώνει, άρα το λέμε αμέσως και αφήνουμε το πιο φρέσκο αντίγραφο. Όχι όταν βγάζει φωτογραφία για το παιχνίδι */
  document.addEventListener('click',e=>{if(e.target.closest&&(e.target.matches('input[type=file]')||e.target.closest('label')&&e.target.closest('label').querySelector('input[type=file]')))camT=Date.now()},true);
  document.addEventListener('visibilitychange',()=>{if(!on)return;if(document.hidden){if(!inGame()||TVNet.one(CODE)||Date.now()-camT<12e4||!others())return;awy=1;froz=0;lastB=0;bkGo();mr.child('on').set(firebase.database.ServerValue.TIMESTAMP);beat();clearInterval(beatT);beatT=setInterval(beat,1000)}
    else if(awy){clearInterval(beatT);froz=1;back()}});
  /* γύρισα: πριν στείλω οτιδήποτε, ρωτάω αν το κρατάει στο μεταξύ άλλος. Αν όχι, συνεχίζω σαν να μην έφυγα */
  const back=()=>room.child('h').get().then(s=>{const h=s.val();if(!on||h&&h.u!==uidMe)return;awy=0;froz=0;room.child('im/_hb').remove().catch(()=>{});hi();stage.reset();late.splice(0).forEach(a=>run(a.u,a));kick(1)},()=>setTimeout(back,1200));
  stage=new TVNet.Out(room.child('s'));
  room.child('p').on('value',s=>{ppl=s.val()||{};const n=everyone().length;barN=n;bar();feed();kick()});
  room.child('a').on('child_added',s=>{const a=s.val();s.ref.remove();if(!a||!a.u)return;if(a.k==='rq'){if(a.u===LD&&a.u!==uidMe)handTo(a.u,LD);return}if(froz)late.push(a);else run(a.u,a)});
  if(sessionStorage.tvHi!==CODE)setTimeout(()=>{sessionStorage.tvHi=CODE;if(S.phase==='menu'&&!$('ov2').classList.contains('show')){open2(`<h2>👑 Είσαι ο αρχηγός</h2><div class="how"><div><i>1️⃣</i><span>Περίμενε να μπουν όλοι. Τα ονόματά τους φαίνονται στην τηλεόραση.</span></div><div><i>2️⃣</i><span>Διάλεξε παιχνίδι από εδώ. Τα ονόματα μπαίνουν μόνα τους.</span></div><div><i>3️⃣</i><span>Παίζεις κι εσύ κανονικά. Εσύ πατάς και το «Συνέχεια» για όλους.</span></div><div><i>⚠️</i><span>Αν δεις ένα μήνυμα, οι άλλοι συνεχίζουν. Μόλις γυρίσεις σε αυτή τη σελίδα, είσαι πάλι εσύ ο αρχηγός.</span></div></div>${TVNet.oneH}<div class="row"><button class="go" id="tvHi" style="flex:1">Κατάλαβα</button></div>`);TVNet.oneW($('panel'),CODE,()=>kick(1));const b=$('tvHi');if(b)b.onclick=close2}},1300);
  on=true;/* ήχοι από την τηλεόραση: όταν παίζει εκείνη, το κινητό σωπαίνει */
  room.child('t/s').on('value',s=>{tvS=s.val()===1;bar()});/* quiet: οι αλλαγές που άφησε πίσω του το ίδιο το κρυφό ζωγράφισμα. Χωρίς αυτό ξαναζωγράφιζε ασταμάτητα */MO=new MutationObserver(()=>{if(!quiet)kick()});MO.observe(document.body,{subtree:true,childList:true,attributes:true,characterData:true,attributeFilter:['class','style','disabled','src','hidden']});
  setInterval(()=>{if($('pzCv')&&vis($('pzCv')))kick()},400);document.addEventListener('visibilitychange',()=>{if(!document.hidden){stage.reset();kick()}});
  try{const nv=performance.getEntriesByType('navigation')[0];if((sessionStorage.tvIn===CODE||/[?&]b=1/.test(location.search))&&nv&&(nv.type==='reload'||/[?&]b=1/.test(location.search))&&!SALON&&S&&S.phase==='menu'&&S.resume)setTimeout(()=>$('mResume').click(),900);sessionStorage.tvIn=CODE}catch(e){}
  {const g=$('introGo'),t=setInterval(()=>{if(g.disabled)return;clearInterval(t);if(!$('intro').classList.contains('hide'))g.click();kick()},120)}
  try{keepAwake()}catch(e){}
  {const m=$('hdMenu');if(m&&!$('crwM')){const b=document.createElement('button');b.id='crwM';b.textContent='👥 Ποιοι παίζετε, αλλαγή αρχηγού';b.onclick=crewM;m.prepend(b)}
   /* πάνω στο κάλυμμα, εκεί που δεν φαίνεται το μενού του παιχνιδιού */if(!$('crwF')){const f=document.createElement('button');f.id='crwF';f.type='button';f.textContent='👥';f.setAttribute('aria-label','Ποιοι παίζετε, αλλαγή αρχηγού');f.onclick=crewM;document.body.append(f)}}
  BAR.onclick=()=>open2(`<h2>📺 Παρέα και ρυθμίσεις</h2><p>Κωδικός: <b style="font-size:26px;letter-spacing:4px">${TVNet.show(CODE)}</b></p><div class="tvqr">${window.TVQRF?TVQRF(new URL('../tv/',location.href).href.split('?')[0]+'#'+CODE):''}</div>${tvS?'':'<p>🔇 Για να παίξει ήχο η τηλεόραση, πάτα μία φορά <b>OK</b> στο τηλεκοντρόλ της.</p>'}<p>Όποιος έρθει τώρα σκανάρει αυτό ή το τετράγωνο της τηλεόρασης. Αν έχει το ίδιο όνομα με παίκτη, παίρνει τη θέση του.</p><h3>👥 Ποιοι είναι μέσα</h3><div id="crwB"></div>${live().filter(x=>ppl[x.u].on!==1).map(x=>`<div class="tvaw"><span><b>${esc(x.n)}</b> λείπει για λίγο</span><button class="soft" data-skip="${esc(x.u)}">Παίζω εγώ για λίγο</button></div>`).join('')}${TVNet.oneH}<div class="row"><button class="soft" id="tvQuit">Τέλος, κλείνω την τηλεόραση</button><button class="go" id="tvOk">Συνέχεια</button></div>`)||setTimeout(()=>{crewO();TVNet.oneW($('panel'),CODE,()=>{kick(1);crewO()});if($('tvOk'))$('tvOk').onclick=close2;document.querySelectorAll('[data-skip]').forEach(b=>b.onclick=()=>{skip[b.dataset.skip]=1;b.textContent='Οκ!';b.disabled=true;kick(1)});if($('tvQuit'))$('tvQuit').onclick=()=>{if(!confirm('Τέλος το παιχνίδι στην τηλεόραση για όλους;'))return;on=false;TVNet.mark('','');Promise.race([room.remove().then(()=>Promise.all([room.child('h/on').onDisconnect().cancel(),room.child('p/'+uidMe+'/on').onDisconnect().cancel()])).catch(()=>{}),new Promise(r=>setTimeout(r,2000))]).then(()=>{location.href=location.pathname+(SALON?'?g='+SALON:'')})}},0);
  kick(1)}
const st=document.createElement('style');st.textContent=`#mTvb{display:none!important}#tvBar{position:fixed;left:50%;bottom:calc(6px + env(safe-area-inset-bottom));transform:translateX(-50%);z-index:9990;border:3px solid #1d1033;background:#fff;color:#1d1033;border-radius:99px;padding:7px 14px;font:800 14px system-ui,sans-serif;box-shadow:0 3px 0 #1d1033}#tvBar.in{position:static;transform:none;width:44px;height:44px;padding:0;font-size:20px;border-radius:12px;border-width:0;box-shadow:none}#tvBar.off{background:#ffb3b3}.tvqr svg{display:block;width:210px;height:210px;margin:8px auto;background:#fff;border:4px solid #1d1033;border-radius:16px;padding:8px;box-sizing:border-box}.tvaw{display:flex;align-items:center;justify-content:space-between;gap:10px;margin:8px 0}.tvaw button{flex:none;width:auto}
#tvCover{position:fixed;inset:0;z-index:99990;overflow:auto;background:#14123c;color:#fff;-webkit-overflow-scrolling:touch}#tvCover.hide{display:none}#crwF{display:none;position:fixed;right:12px;top:calc(12px + env(safe-area-inset-top));z-index:99995;width:48px;height:48px;border:3px solid #fff;border-radius:14px;background:#1d1033;color:#fff;font:20px/1 system-ui;padding:0;box-shadow:none}html.tvcov #crwF{display:block}#tvPollB{position:fixed;left:8px;right:8px;bottom:calc(8px + env(safe-area-inset-bottom));z-index:500;background:#14123c;color:#fff;border:4px solid #1d1033;border-radius:22px;padding:12px;max-width:560px;margin:auto;max-height:46vh;overflow:auto}#tvPollB.hide{display:none}#tvPollB .tvmine{grid-template-columns:1fr 1fr;gap:8px}#tvPollB .tvmine button{min-height:52px;font-size:17px!important}#tvPollB .tvmine button:only-child{grid-column:1/3;min-height:70px;font-size:24px!important}#tvPollB h2,.tvpoll h2{margin:0 0 10px;font:800 20px system-ui,sans-serif;text-align:center;color:#fff}.tvop,.tvbz{border:4px solid #1d1033!important;background:#fff!important;color:#1d1033!important;border-radius:18px!important;font:800 18px system-ui,sans-serif;padding:12px;width:100%}.tvbz{background:#ffd23c!important}[data-pin]{width:100%;box-sizing:border-box;border:4px solid #1d1033;border-radius:16px;padding:12px;font:700 20px system-ui,sans-serif;margin-bottom:8px;color:#1d1033;background:#fff}.tvhw{background:#ffd23c;color:#1d1033!important;border-radius:14px;padding:10px 12px!important;border:0!important}.tvhw *{color:#1d1033!important}html.tvcov,html.tvcov body{overflow:hidden!important}.tvcin{min-height:100%;box-sizing:border-box;padding:calc(18px + env(safe-area-inset-top)) 14px 90px;max-width:640px;margin:auto;display:flex;flex-direction:column;justify-content:center;gap:16px}
#tvCover .tvbody>.ov{position:static!important;display:block!important;opacity:1!important;background:none!important;visibility:visible!important}#tvCover .tvbody section{display:block!important;min-height:0!important}
.tvmsg{text-align:center;display:grid;gap:10px;justify-items:center}.tvmsg i{font:normal 64px/1 system-ui}.tvmsg b{font:800 26px/1.2 system-ui,sans-serif}.tvmsg span{font:600 18px/1.35 system-ui,sans-serif;opacity:.85}
.tvgo{border:4px solid #1d1033;background:#ffd257;color:#1d1033;border-radius:18px;font:800 20px system-ui,sans-serif;padding:16px;width:100%}.tvlnk{background:none;border:0;color:#cfd0ff;font:700 16px system-ui,sans-serif;text-decoration:underline;padding:14px}.tvfor{text-align:center;font:700 18px system-ui;margin:0}
.tvmine{display:grid;gap:12px}.tvmine button{min-height:74px;font-size:22px!important;width:100%}`;
document.head.append(st);
begin().catch(e=>{BAR.textContent='📺 Δεν συνδέθηκε';BAR.classList.add('off');BAR.onclick=()=>location.reload();console.error(e)});
/* φεύγει για το σαλόνι: το δωμάτιο μένει ανοιχτό και κανείς δεν βλέπει «χάσαμε τον αρχηγό» */
window.TVLEAVE=()=>{if(!on)return null;on=false;return Promise.all([room.child('h/on').onDisconnect().cancel(),room.child('p/'+uidMe+'/on').onDisconnect().cancel(),room.child('h/on').set(1)])};
window.TVH={ev:window.__TVTEST?c=>eval(c):0,build,route:()=>route(),par,live,views:()=>views,sig};
})();
