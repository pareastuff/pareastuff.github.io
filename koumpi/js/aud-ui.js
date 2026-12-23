/* Η ακρόαση όπως τη ζεις: η φωνή είναι φως, η αυλαία ανοίγει, και οι κριτές παλεύουν μπροστά σου. */
(function(){
const K=globalThis.K,{U,V,F,per,judge,song,esc,on,btn,face,jf,l3,page,icon:ic,clamp,later,keep}=K;
const $=i=>document.getElementById(i),calm=()=>U.db.opts.calm;
const DUR={slow:14000,normal:8000,fast:5500,step:9000};
/* ---------- η κορδέλα ---------- */
const TC={r:'#E0784A',c:'#7FD3E8',w:'#F0B04E',m:'#B9C6DA',a:'#BFB2F0',d:'#8C6BC4',s:'#F08FB0',l:'#F3DE8A',b:'#D9626B',e:'#A9B86A'};
const noise1=(x,s)=>{const f=i=>{const v=Math.sin(i*127.1+s*311.7)*43758.5453;return v-Math.floor(v);},i=Math.floor(x),t=x-i,u=t*t*(3-2*t);return (f(i)*(1-u)+f(i+1)*u)*2-1;};
/* από νότες σε καμπύλη: ύψος, πάχος, τρέμουλο, σπάσιμο */
K.ribbon=function(plan){
  const N=520,pts=[];let y=plan.notes[0].y,w=0,k=0;
  for(let i=0;i<=N;i++){const t=i/N;while(k<plan.notes.length-1&&plan.notes[k+1].t<=t)k++;const n=plan.notes[k],u=(t-n.t)/n.d,inn=u>=0&&u<.97;let ty=n.y,tw=inn?.25+n.pow*.95:.06,cut=0;
    if(inn){ if(n.big){tw*=1.3;if(n.bad){if(u>.42)ty-=(u-.42)*.42;if(u>.52&&u<.74)cut=1;if(u>.74)tw*=.45;}} else if(n.bad){ty-=.085;if(u>.3&&u<.62)cut=1;} if(n.orn)ty+=Math.sin(u*Math.PI*4)*.05*(u>.35&&u<.8?1:0); if(n.big&&!n.bad)ty+=Math.sin(t*230)*.006;}
    y+=(ty-y)*.2;w+=(tw-w)*.14;pts.push({t,y:y+(inn?noise1(i*.62,plan.notes.length)*.075*n.nerv:0),w,cut:cut||!inn,bad:cut,big:n.big&&!n.bad&&inn});}
  return pts;
};
function drawRibbon(cv,L,t,o){
  const dpr=Math.min(3,window.devicePixelRatio||1),W=cv.clientWidth,H=cv.clientHeight;if(cv.width!==Math.round(W*dpr)){cv.width=Math.round(W*dpr);cv.height=Math.round(H*dpr);}
  const c=cv.getContext('2d');c.setTransform(dpr,0,0,dpr,0,0);c.clearRect(0,0,W,H);
  c.strokeStyle='rgba(255,255,255,.07)';c.lineWidth=1;[.25,.5,.75].forEach(y=>{c.beginPath();c.moveTo(0,H*y);c.lineTo(W,H*y);c.stroke();});
  const X=q=>6+q*(W-16),Y=(q,off)=>H-16-(q+off)*(H-42);
  L.forEach(({pts,col,off,sc})=>{const n=Math.min(pts.length-1,Math.floor(t*(pts.length-1)));
    const pass=(mul,al,color)=>{c.lineCap='round';for(let i=1;i<=n;i++){const a=pts[i-1],b=pts[i];if(b.cut&&!b.bad&&b.w<.12)continue;c.globalAlpha=al*(b.bad?.22:1);c.strokeStyle=b.bad?'#E8606E':color;c.lineWidth=Math.max(1.2,b.w*15*sc*mul*(b.bad?.35:1));c.beginPath();c.moveTo(X(a.t),Y(a.y,off));c.lineTo(X(b.t),Y(b.y,off));c.stroke();}};
    pass(2.6,.1,col);pass(1,.95,col);pass(.32,.8,'#FFFFFF');c.globalAlpha=1;
    let was=0;for(let i=1;i<=n;i++){if(pts[i].bad&&!was){const x=X(pts[i].t),y=Y(pts[i].y,off);c.strokeStyle='#E8606E';c.lineWidth=2.5;c.beginPath();c.moveTo(x-5,y-13);c.lineTo(x+5,y-3);c.moveTo(x+5,y-13);c.lineTo(x-5,y-3);c.stroke();}was=pts[i].bad;}
    if(t<1){const p=pts[n],x=X(p.t),y=Y(p.y,off),r=5+p.w*9*sc,g=c.createRadialGradient(x,y,1,x,y,r*2.6);g.addColorStop(0,'#fff');g.addColorStop(.35,col);g.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=g;c.beginPath();c.arc(x,y,r*2.6,0,7);c.fill();}
  });c.globalAlpha=1;
}
const statOf=(S,id)=>{const p=per(S,id),P=S.P[id]||{};return Object.assign({},p.st,{tech:Math.min(97,p.st.tech+(P.dt||0)),emo:p.st.emo+(P.de||0)});};
/* υπόμνημα: τέσσερα μικρά σχέδια */
const LG=[['M4 26C16 26 18 6 40 6',4,'Ψηλά','ψηλές νότες'],['M4 16C14 10 28 22 40 14',12,'Χοντρή','δύναμη'],['M4 16l4-5 4 9 4-10 4 11 4-10 4 9 4-8 4 5',3.500,'Τρέμει','άγχος'],['M4 14C10 12 14 16 17 18M29 20C33 16 36 14 40 14',5,'Σπάει','φάλτσο']];
const legend=()=>`<div class="lgd">${LG.map((l,i)=>`<div><svg viewBox="0 0 44 32" width="44" height="32" aria-hidden="true"><path d="${l[0]}" fill="none" stroke="#F0B04E" stroke-width="${l[1]}" stroke-linecap="round" stroke-linejoin="round"/>${i===3?'<path d="M19 6l8 8M27 6l-8 8" stroke="#E8606E" stroke-width="2.500"/>':''}</svg><span><b>${l[2]}</b><small>${l[3]}</small></span></div>`).join('')}</div>`;
K.fakeAud=S=>({fake:1,id:'demo',song:null,ai:[{j:1,t:.62}],bluff:{j:2,t:.88},segs:[{t:'Κράτησε τη μεγάλη νότα ως το τέλος.'}]});
V.audition=function(p,go,S){
  const mini=S.cfg.mini.button!==false;
  K.mini('button',{t:'Το κουμπί',s:'Η φωνή φαίνεται σαν φως.'+legend()+'Αν σε πείσει, πατάς. Αν δεις χέρι να πλησιάζει, κάποιος άλλος ίσως πατήσει πριν από εσένα.',skip:!mini,auto:()=>go(K.auto(S)),practice:back=>K.audScreen(K.fakeAud(S),r=>back(r.press?(r.t<.62?'Πάτησες πριν από τον διπλανό σου.':'Πάτησες, αλλά ο διπλανός σου είχε προλάβει.')+' Η κορδέλα ήταν χοντρή και σταθερή: καλή φωνή.':'Δεν πάτησες. Ήταν καλή φωνή: χοντρή κορδέλα, σταθερή ως το τέλος.'),true),
    play:()=>{if(U.opened===p.id+S.seed||calm()){K.audScreen(p,go,false);return;}U.opened=p.id+S.seed;curtain(p,S,()=>K.audScreen(p,go,false));}});
};
/* ---------- η είσοδος ---------- */
const SPN={duo:['Ντουέτο','Δύο φωνές. Παίρνεις και τους δύο ή κανέναν.'],back:['Έχει ξανάρθει','Αυτή τη φωνή την έχεις ξανακούσει. Δεν είχες γυρίσει.']};
function curtain(p,S,then){
  let x=false;const go=()=>{if(x)return;x=true;then();},sp=SPN[p.sp],fig=c=>`<path d="M${c-26} 200 v-58 q0-24 18-28 v-6 a17 17 0 1116 0 v6 q18 4 18 28 v58z" fill="#05060C"/>`,D=sp?2900:2100;
  page({type:'audition'},`<button class="curt" aria-label="Προχώρα" ${on(go)}><p class="hot">Ακρόαση ${Math.min(S.feat||1,99)}</p><svg viewBox="0 0 340 230" aria-hidden="true"><defs><radialGradient id="cl" cx=".5" cy=".45" r=".6"><stop offset="0" stop-color="#F6DFA6"/><stop offset=".5" stop-color="#B9804A"/><stop offset="1" stop-color="#2A1520"/></radialGradient></defs><rect width="340" height="230" rx="18" fill="url(#cl)"/><g class="walk">${p.sp==='duo'?fig(140)+fig(200):fig(170)}</g><g class="cur l">${[0,1,2,3,4].map(i=>`<path d="M${i*36} 0h36v230h-36z" fill="${i%2?'#6F2436':'#8C3046'}"/>`).join('')}</g><g class="cur r">${[0,1,2,3,4].map(i=>`<path d="M${160+i*36} 0h36v230h-36z" fill="${i%2?'#6F2436':'#8C3046'}"/>`).join('')}</g><path d="M0 0h340v22q-28 16-57 0q-28 16-57 0q-28 16-56 0q-28 16-57 0q-28 16-57 0q-28 16-56 0z" fill="#571A2A"/></svg>${sp?`<p class="big gold" style="margin:14px 0 2px">${sp[0]}</p><p>${sp[1]}</p>`:'<p class="big" style="margin-top:14px">Το κοινό σωπαίνει.</p>'}</button>`);
  K.snd('hush');[250,680,1110,1540].forEach((d,i)=>later(()=>K.snd('step',.5+i*.17),d));if(sp)later(()=>K.snd('gold'),1700);later(go,D);
}
/* ---------- η ακρόαση ---------- */
K.audScreen=function(p,go,fake){
  const S=U.S,s=p.song?song(S,p.song):{title:'Τραγούδι δοκιμής',genre:'bal',id:'demo'},T=S.T[0],q=p.fake?{timbre:'w'}:per(S,p.id),st=p.fake?{tech:84,nerv:52,power:78,hi:80,lo:50,agil:70}:statOf(S,p.id),o=U.db.opts,step=o.pace==='step',D=DUR[o.pace]||DUR.normal;
  let t=0,mine=null,blk=null,done=false,lit={},over=0,hb=0,stop=step?1/3:1,said=0,burst={};
  const plan=K.voicePlan(s.genre,p.id+s.id,st,D/1000,p.sp),L=[{pts:K.ribbon(plan),col:TC[q.timbre]||TC.w,off:0,sc:1}],plans=[plan];
  if(p.sp==='duo'&&q.duo){const b=per(S,q.duo[1]),pl=K.voicePlan(s.genre,p.id+s.id,Object.assign({},b.st,{hi:Math.max(30,b.st.hi-26)}),D/1000);plans.push(pl);L.push({pts:K.ribbon(pl),col:TC[b.timbre]===L[0].col?'#8FB8E8':TC[b.timbre],off:-.16,sc:.62});}
  const riv=p.ai.map(a=>({j:a.j,t:a.t})).concat(p.bluff?[{j:p.bluff.j,t:p.bluff.t,b:1}]:[]).sort((a,b)=>a.t-b.t),need=fake?[]:K.needs(S).filter(x=>!x.ok),nw0=need.filter(x=>x.g===s.genre).concat(need.filter(x=>x.g!==s.genre)).slice(0,2);
  const chair=j=>`<div id="ch${j}">${K.chairBack(false)}<span class="${j===0?'me':''}">${j===0?'Εσύ':esc(judge(S,j).n)}</span></div>`,tb=q.duo?'Δύο φωνές':K.cap(K.TIMBRE[q.timbre])+' φωνή';
  page({type:'audition'},`<div class="aud"></div>${fake?'<p class="tag r">Δοκιμή, δεν μετράει</p>':''}<div class="row sp nw ainf"><span class="agen" style="--g:${K.genCol(s.genre)}">${K.genIcon(s.genre,18)} ${K.GENRES[s.genre]}</span><span class="atim" style="color:${L[0].col}">${tb}</span>${fake?'':`<span class="dim sm" style="white-space:nowrap">${T.m.length} στις ${S.rec.phases[0].end}</span>`}</div>
  ${need.length?`<p class="sm needl">Σου λείπει: ${nw0.map(x=>`<b class="${x.g===s.genre?'hit':''}">${esc(x.t)}</b>`).join(', ')}</p>`:fake?'':'<p class="sm needl">Η ομάδα σου τα έχει όλα.</p>'}
  <canvas id="rb" class="rb" role="img" aria-label="Η φωνή σαν φως"></canvas><p class="aline" id="heard" aria-live="polite"></p>
  <div class="vs"><div class="chairs">${[0,1,2,3].map(chair).join('')}</div><div class="riv" id="riv" aria-live="polite"></div></div>`,
  `<button class="kbtn" id="kb" aria-label="Το κουμπί. Γυρίζω!">${K.buttonSvg()}</button><p class="c gold" id="kmsg" style="margin:0">Πάτα για να γυρίσεις</p>
  <div class="row" style="justify-content:center" id="ops"></div>`);
  const cv=$('rb');
  const ops=()=>{const e=$('ops');if(!e)return;let h='';
    if(mine===null&&!done){if(step&&t<.999)h+=`<button class="btn s" ${on(()=>{if(t>=stop-.001)stop=Math.min(1,stop+1/3);loop();})}>Άκου κι άλλο</button>`;h+=`<button class="btn s g" ${on(()=>{done=true;end();})}>Δεν γυρίζω</button>`;if(!fake)h+=`<button class="btn s g" aria-label="Προσπέρασε την ακρόαση" ${on(()=>{done=true;end.x=1;go(K.auto(S));})}>${ic('ff',18)} Skip</button>`;if(!fake&&T.golden)h+=`<button class="btn s k" ${on(()=>press(true))}>${ic('star')} Χρυσό Κουμπί</button>`;}
    if(!fake&&T.blocks>0&&!done)h+=`<button class="btn s ${blk?'k':'g'}" ${on(()=>{blk=blk===null?1:blk===3?null:blk+1;ops();})}>${ic('block',18)} ${blk?esc(judge(S,blk).n):'Μπλόκο'}</button>`;e.innerHTML=h;};
  const lite=j=>{if(lit[j])return;lit[j]=1;const c=$('ch'+j);if(c){c.classList.add('hit');c.querySelector('svg').outerHTML=K.chairBack(true);const x=c.querySelector('span');x.textContent=j===0?'Γύρισες':x.textContent+' γύρισε';}};
  const press=gold=>{if(mine!==null||end.x)return;const f=!Object.keys(lit).length;mine={t:clamp(t,.05,1),gold};done=false;lite(0);K.snd('bam');K.snd(gold?'gold':'turn');const k=$('kb');k.querySelector('.koumpi').classList.add('down');k.disabled=true;$('kmsg').textContent=gold?'Χρυσό Κουμπί! Πάει κατευθείαν στα live.':f?'Μπαμ! Γύρισες '+(S.role==='judge'?K.G.t(judge(S,0).g,'πρώτος|πρώτη|πρώτο'):'πρώτα')+'.':'Μπαμ! Γύρισες κι εσύ.';if(navigator.vibrate)try{navigator.vibrate(60);}catch(e){}ops();if(gold||t>.97)later(end,1100);else if(step){stop=1;loop();}};
  let rk='';const rival=()=>{const e=$('riv');if(!e)return 0;const last=riv.filter(a=>a.t<=t).slice(-1)[0],nx=riv.find(a=>a.t>t&&a.t-t<.34);let key='',c=0;
    if(nx){c=1-(nx.t-t)/.34;key='n'+nx.j;}else if(last&&t-last.t<.3)key=(last.b?'b':'h')+last.j;
    if(key!==rk){rk=key;const J=nx||last?judge(S,(nx||last).j):null;e.className='riv'+(key?' on':'')+(key[0]==='h'?' hot2':'');if(key)e.innerHTML=`${jf(J.id,'s')}<div class="grow"><b>${esc(key[0]==='n'?K.fmt('{^JN} απλώνει το χέρι…',{j:J}):key[0]==='b'?K.fmt('{^JN} το μετάνιωσε. Τράβηξε το χέρι.',{j:J}):K.fmt('{^JN} πάτησε!',{j:J}))}</b><div class="trk"><i id="hnd">${K.handSvg}</i><u class="${key[0]==='h'?'dn':''}"></u></div></div>`;}
    const h=$('hnd');if(h)h.style.left=(key[0]==='n'?c*72:key[0]==='h'?76:8)+'%';return key[0]==='n'?c:0;};
  const big=plan.notes.find(n=>n.big);
  const paint=()=>{if(!$('rb'))return;drawRibbon(cv,L,t);
    if(big&&!burst.b&&t>big.t+big.d*.62){burst.b=1;if(!big.bad){K.snd('clap',.32,1.6);cv.classList.add('glow');}else cv.classList.add('fail');}
    if(!said&&t>.84){said=1;$('heard').textContent=p.segs[p.segs.length-1].t;}
    p.ai.forEach(a=>{if(a.t<=t&&!lit[a.j]){lite(a.j);K.snd('soft');}});
    const cl=rival(),nw=performance.now(),gap=780-cl*430;if(cl&&!mine&&!done&&nw-hb>gap){hb=nw;K.snd('heart',.5+cl*.4);}};
  const end=()=>{if(end.x)return;end.x=1;done=true;go(mine?{press:true,t:mine.t,gold:mine.gold,block:blk}:{});};
  let run=false;const loop=()=>{if(run)return;run=true;let last=0;const f=n=>{if(!$('rb')||end.x){run=false;return;}if(!last)last=n;const dt=Math.min(120,n-last);last=n;if(K.held()){U.t.push(requestAnimationFrame(f));return;}
    if(t<1){t=Math.min(mine?1:stop,t+dt/D*(mine?1.9:1));paint();if(t>=1&&!mine){$('kmsg').textContent='Τώρα ή ποτέ!';K.snd('roll',1,1.1);ops();}if(step&&!mine&&t>=stop&&t<1){run=false;ops();return;}}
    else{over+=dt;if(over>(mine?500:step?1e9:1400)&&!(mine&&mine.gold)){run=false;end();return;}}
    U.t.push(requestAnimationFrame(f));};U.t.push(requestAnimationFrame(f));};
  K.music(s.genre,{seed:p.id+s.id,tb:q.timbre,tb2:q.duo?per(S,q.duo[1]).timbre:null,plan,plans});
  $('kb').onclick=()=>press(false);ops();paint();loop();
};
/* ---------- η μάχη για τον παίκτη ---------- */
V.pitch=function(p,go,S){
  if(p.cur&&U.turned!==p.id+S.seed){U.turned=p.id+S.seed;K.reveal(p,true,'Γυρίσατε '+p.js.length+'. Ποιος είναι;',()=>V.pitch(p,go,S));return;}
  if(!p.rows0){const D={id:p.id,js:p.js,opts:p.opts,mood:p.mood};K.mini('pitch',{t:'Η πειθώ',s:'Διαβάζεις ποιος είναι, λες μία ατάκα και κάνεις την τελευταία κίνηση.',skip:S.cfg.mini.pitch===false,auto:()=>go({v:4}),practice:b=>K.pitchScreen(D,true,()=>b('Στο κανονικό μετράει.')),play:()=>K.pitchScreen(p,false,go)});return;}
  const demo=()=>({id:p.id,js:p.js,fake:1,opts:[{t:'«Σε θέλω στην ομάδα μου.»',v:4},{t:'«Θα γίνουμε διάσημοι μαζί.»',v:-7},{t:'«Άκουσα τι ήθελες να πεις.»',v:12}],mood:'laugh',rows0:p.rows0,ctr:p.ctr,say:p.say});
  K.mini('pitch',{t:'Η μάχη',s:'Γυρίσατε πολλοί. Κάθε κριτής έχει μια μπάρα: πόσο τον θέλει η φωνή. Λες μια ατάκα που ταιριάζει στον άνθρωπο, ο άλλος απαντάει, και κάνεις την τελευταία κίνηση. Συνήθως κερδίζει η ψηλότερη μπάρα.',skip:S.cfg.mini.pitch===false,auto:()=>go({v:4}),practice:b=>arena(demo(),true,r=>b(r.v>9?'Πολύ πειστικό.':'Κοίτα τι λέει για τον εαυτό του ο άνθρωπος. Εκεί κρύβεται η σωστή ατάκα.')),play:()=>arena(p,false,go)});
};
function arena(p,fake,done){
  const S=U.S,q=per(S,p.id),val=(r,skip)=>r.r.reduce((a,x)=>a+(skip.includes(x[0])?0:x[1]),0),hide=['Ένστικτο','Τι του είπε'],rows=p.rows0.slice().sort((a,b)=>a.j-b.j),B={};rows.forEach(r=>{B[r.j]=val(r,hide);});
  const mx=Math.max(...rows.map(r=>val(r,['Ένστικτο'])+18),50),pct=v=>clamp(v/mx*100,4,100),ai=rows.filter(r=>r.j!==0);let v=0;
  page({type:'pitch'},`${fake?'<p class="tag r">Δοκιμή, δεν μετράει</p>':''}<div class="row nw" style="align-items:flex-start">${face(p.id,'m')}<div class="grow">${l3(q.name+(q.duo?'':', '+q.age),q.job)}<p class="quote" style="font-size:17px;margin:8px 0 0">«${esc(q.quote)}»</p></div></div><p class="sm" style="margin:8px 0">${esc(q.why)}</p>
  <div class="arn">${rows.map(r=>`<div class="abr ${r.j===0?'me':''}" id="ab${r.j}">${jf(judge(S,r.j).id,'s')}<div class="grow"><b>${r.j===0?'Εσύ':esc(judge(S,r.j).n)}</b><div class="abt"><i style="width:${pct(B[r.j])}%"></i></div></div></div>`).join('')}</div><div class="bub" id="bub" aria-live="polite"></div><div id="ao"></div>`);
  const bump=(j,d)=>{B[j]+=d;const e=$('ab'+j);if(!e)return;e.querySelector('i').style.width=pct(B[j])+'%';e.classList.remove('up','dn');void e.offsetWidth;e.classList.add(d>=0?'up':'dn');const top=Math.max(...rows.map(r=>B[r.j]));rows.forEach(r=>{const z=$('ab'+r.j);if(z)z.classList.toggle('lead',B[r.j]>=top-.01);});},bub=(j,t)=>{const e=$('bub');if(e)e.innerHTML=(j===null?face(p.id,'s'):jf(judge(S,j).id,'s'))+`<p>${esc(t)}</p>`;},ask=h=>{const e=$('ao');if(e){e.innerHTML=h;const r=e.getBoundingClientRect(),z=innerHeight-74;if(r.bottom>z)window.scrollBy({top:Math.min(r.bottom-z,Math.max(0,$('bub').getBoundingClientRect().top-150)),behavior:calm()?'auto':'smooth'});}},W=calm()?1:1500;
  const quick=()=>ask(fake?'':`<div class="mt">${btn('Παίξ’ το για μένα',()=>{done({v:4});},'g w')}</div>`);
  /* πρώτα μιλάνε οι άλλοι */
  let i=0,sk=false;const talk=()=>{if(i>=ai.length){mineTurn();return;}const r=ai[i++],e=r.r.find(x=>x[0]==='Τι του είπε');bub(r.j,'«'+(p.say&&p.say[r.j]||'Έλα.')+'»');bump(r.j,e?e[1]:0);K.snd('ok');ask(`<div class="mt">${btn(i<ai.length?'Ο επόμενος':'Μιλάω εγώ',()=>{const k=talk;talkT=0;k();},'g w')}</div>`);};let talkT=1;
  const mineTurn=()=>{ask(`<h3 class="mt">Τι λες εσύ;</h3><div class="stk mt" style="gap:8px">${p.opts.map(o=>`<button class="opt" ${on(()=>said(o))}><b>${esc(o.t)}</b></button>`).join('')}</div>${fake?'':`<div class="mt">${btn('Παίξ’ το για μένα',()=>done({v:4}),'g w')}</div>`}`);};
  const said=o=>{v=o.v;bump(0,v);K.snd(v>=9?'save':v>=0?'ok':'no');const m=K.moods[p.mood],t=fake?m.t[0]:K.fresh(S,'mood'+p.mood,m.t);bub(null,t);ask(`<p class="big ${v>=9?'gold':v>=0?'':'hot'} mt">${v>=9?'Έπιασε τόπο.':v>=0?'Το σκέφτεται.':'Δεν ήταν αυτό που ήθελε να ακούσει.'}</p>${btn('Συνέχεια',()=>counter(m),'p w')}`);};
  const counter=m=>{if(p.ctr){bub(p.ctr.j,'«'+p.ctr.t+'»');bump(p.ctr.j,p.ctr.v);K.snd('soft');}ask(`<h3 class="mt">Τελευταία κίνηση</h3><p class="dim sm">Θυμήσου πώς αντέδρασε: ${esc(p.mood==='doubt'?'με αμφιβολία':p.mood==='moved'?'με συγκίνηση':'με γέλιο')}.</p><div class="stk" style="gap:8px">${Object.entries(K.moves).map(([k,x])=>`<button class="opt" ${on(()=>{const good=k===m.best,d=good?6:-1;v+=d;bump(0,d);K.snd(good?'save':'no');ask('');later(()=>done({v,promise:!fake&&k==='promise'}),calm()?50:900);})}><b>${x.n}</b><small>${x.s}</small></button>`).join('')}</div>`);};
  rows.forEach(r=>bump(r.j,0));later(talk,calm()?1:500);
}
})();
