/* Ήχος: όλα φτιάχνονται τη στιγμή που παίζουν, χωρίς κανένα αρχείο ήχου.
   Δύο ρυθμιστές: εφέ του σόου και μουσική. Οι μελωδίες είναι τυχαίες, δικές μας, ανά είδος. */
(function(){
const K=globalThis.K;
const o=()=>(K.U&&K.U.db&&K.U.db.opts)||{snd:true,vs:.8,vm:.6};
let C=null,out=null,sfx=null,mus=null,rev=null,noise=null,claps=null,el=null,cur=null;
const now=()=>C.currentTime;
/* γράφημα: πηγές → εφέ ή μουσική → συμπιεστής → ηχείο */
function build(ctx){
  C=ctx; out=C.createDynamicsCompressor(); out.threshold.value=-16; out.ratio.value=5; out.attack.value=.004; out.release.value=.2; const m=C.createGain(); m.gain.value=1.1; out.connect(m); m.connect(C.destination);
  sfx=C.createGain(); mus=C.createGain(); sfx.connect(out); mus.connect(out); vol(true);
  const sr=C.sampleRate; noise=C.createBuffer(1,sr*2,sr); let d=noise.getChannelData(0); for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;
  /* χειροκρότημα: εκατοντάδες μικρές παλάμες */
  claps=C.createBuffer(2,sr*3,sr); for(let c=0;c<2;c++){d=claps.getChannelData(c); for(let k=0;k<620;k++){const at=Math.floor(Math.random()*(d.length-sr*.03)),n=Math.floor(sr*(.004+Math.random()*.012)),a=.12+Math.random()*.5; for(let i=0;i<n;i++)d[at+i]+=(Math.random()*2-1)*a*Math.exp(-i/n*4);}}
  const ir=C.createBuffer(2,sr*1.3,sr); for(let c=0;c<2;c++){d=ir.getChannelData(c);for(let i=0;i<d.length;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/d.length,3.2);}
  rev=C.createConvolver(); rev.buffer=ir; const rg=C.createGain(); rg.gain.value=.22; rev.connect(rg); rg.connect(mus);
}
function vol(hard){ if(!C)return; const p=o(),t=now(),on=p.snd!==false?1:0; [[sfx,on*(p.vs===undefined?.8:p.vs)*1.1],[mus,on*(p.vm===undefined?.6:p.vm)*.9]].forEach(([g,v])=>{ if(hard)g.gain.value=v; else {g.gain.cancelScheduledValues(t);g.gain.setTargetAtTime(v,t,.03);} }); }
K.sndVol=()=>vol(false);
/* Τα κινητά ανοίγουν τον ήχο μόνο μέσα σε πάτημα. Το ζητάμε σε κάθε πάτημα, ώσπου να ανοίξει. */
function mode(){ let loud=false; try{if(!localStorage.getItem('seira-loud2')){localStorage.removeItem('seira-loud');localStorage.setItem('seira-loud2','1');}loud=localStorage.getItem('seira-loud')==='1';}catch(e){} const mix=!loud; try{ if(navigator.audioSession){navigator.audioSession.type=mix?'ambient':'playback';return;} }catch(e){}
  /* παλιότερα iPhone: ένας σιωπηλός ήχος κάνει τη σελίδα να ακούγεται και με κλειστό διακόπτη */
  try{ if(mix){ if(el){el.pause();el=null;} return; } if(!el&&/iP(hone|ad|od)/.test(navigator.userAgent)){ const n=800,b=new Uint8Array(44+n),w=(i,s)=>{for(let k=0;k<s.length;k++)b[i+k]=s.charCodeAt(k);},u=(i,v,l)=>{for(let k=0;k<l;k++)b[i+k]=v>>(8*k)&255;}; w(0,'RIFF');u(4,36+n,4);w(8,'WAVEfmt ');u(16,16,4);u(20,1,2);u(22,1,2);u(24,8000,4);u(28,8000,4);u(32,1,2);u(34,8,2);w(36,'data');u(40,n,4);b.fill(128,44); el=new Audio(URL.createObjectURL(new Blob([b],{type:'audio/wav'}))); el.loop=true; } if(el&&el.paused)el.play().catch(()=>{}); }catch(e){} }
K.sndMode=mode;
function unlock(){ if(typeof window==='undefined'||o().snd===false&&!C)return; try{ if(!C){const A=window.AudioContext||window.webkitAudioContext;if(!A)return;mode();build(new A());} if(C.state!=='running'&&C.resume){mode();C.resume().then(()=>{if(cur&&!cur.iv)cur.go();}).catch(()=>{});} }catch(e){} }
K.sndUnlock=unlock;
K.sndState=()=>!C?'off':C.state;
if(typeof document!=='undefined'){ ['pointerdown','touchend','click','keydown'].forEach(e=>document.addEventListener(e,unlock,true));
  document.addEventListener('visibilitychange',()=>{ if(!C)return; try{ if(document.hidden){C.suspend();if(el)el.pause();} else C.resume().catch(()=>{}); }catch(e){} }); }
/* ---- μικρά εργαλεία ---- */
const env=(g,t,a,p,d)=>{g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(Math.max(.0002,p),t+a);g.gain.exponentialRampToValueAtTime(.0001,t+a+d);};
function osc(type,f,t,a,p,d,to,f2){const x=C.createOscillator(),g=C.createGain();x.type=type;x.frequency.setValueAtTime(f,t);if(f2)x.frequency.exponentialRampToValueAtTime(f2,t+a+d*.7);env(g,t,a,p,d);x.connect(g);g.connect(to);x.start(t);x.stop(t+a+d+.03);return x;}
function nz(t,a,p,d,to,type,f,q,f2){const x=C.createBufferSource(),g=C.createGain(),b=C.createBiquadFilter();x.buffer=noise;x.loop=true;b.type=type;b.frequency.setValueAtTime(f,t);b.Q.value=q||.7;if(f2)b.frequency.exponentialRampToValueAtTime(f2,t+a+d);env(g,t,a,p,d);x.connect(b);b.connect(g);g.connect(to);x.start(t,Math.random());x.stop(t+a+d+.03);}
const mf=m=>440*Math.pow(2,(m-69)/12);
/* ---- τα εφέ του σόου ---- */
const FX={
  bam(t,v){v=v||1;osc('sine',190,t,.003,v,.42,sfx,55);osc('square',420,t,.002,.55*v,.16,sfx,130);nz(t,.002,1.3*v,.14,sfx,'bandpass',1500,.6);nz(t+.01,.004,.4*v,.4,sfx,'lowpass',900,.5);[523,784,1046].forEach((f,i)=>osc('triangle',f,t+.03+i*.012,.004,.16*v,.7,sfx));},
  soft(t){FX.bam(t,.5);},
  turn(t){nz(t,.25,.4,.75,sfx,'bandpass',380,1.1,1500);osc('sawtooth',92,t,.2,.12,.85,sfx,190);osc('triangle',240,t,.2,.12,.8,sfx,430);nz(t+1.02,.003,.6,.12,sfx,'lowpass',1400);osc('sine',150,t+1.02,.003,.6,.2,sfx,70);},
  clap(t,v,len){v=v||.75;len=len||2.6;const x=C.createBufferSource(),g=C.createGain(),b=C.createBiquadFilter();x.buffer=claps;x.loop=true;b.type='bandpass';b.frequency.value=1700;b.Q.value=.35;g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(v,t+.25);g.gain.setValueAtTime(v,t+len*.5);g.gain.exponentialRampToValueAtTime(.0001,t+len);x.connect(b);b.connect(g);g.connect(sfx);x.start(t,Math.random()*2);x.stop(t+len+.05);},
  wow(t){FX.clap(t,1,3.8);[330,415,494,622].forEach((f,i)=>osc('sawtooth',f*(1+Math.random()*.02),t+i*.05,.35,.035,1.3,sfx,f*1.25));nz(t,.4,.22,1.6,sfx,'bandpass',900,.8,1600);},
  heart(t,v){v=v||1;osc('sine',150,t,.01,.9*v,.16,sfx,70);nz(t,.004,.85*v,.09,sfx,'bandpass',480,1);osc('triangle',480,t,.005,.4*v,.08,sfx,230);osc('triangle',200,t,.008,.3*v,.09,sfx,110);osc('sine',130,t+.19,.01,.65*v,.18,sfx,62);nz(t+.19,.004,.55*v,.08,sfx,'bandpass',420,1);osc('triangle',400,t+.19,.005,.26*v,.08,sfx,200);osc('triangle',170,t+.19,.008,.2*v,.09,sfx,100);},
  tick(t){osc('square',1250,t,.002,.32,.05,sfx);},
  tock(t){osc('square',880,t,.002,.36,.08,sfx);},
  gold(t){[784,988,1175,1568,1976,2349].forEach((f,i)=>{osc('triangle',f,t+i*.07,.005,.26,.9,sfx);osc('sine',f*2,t+i*.07,.005,.08,.6,sfx);});FX.clap(t+.3,.8,3);},
  buzz(t){osc('sawtooth',147,t,.01,.4,.55,sfx,110);osc('square',233,t,.01,.2,.5,sfx,175);nz(t,.005,.2,.3,sfx,'bandpass',700,.8);},
  steal(t){nz(t,.45,.4,.08,sfx,'bandpass',400,1.4,3600);FX.bam(t+.5,.7);FX.clap(t+.7,.65,2.2);},
  save(t){[523,659,784,1046].forEach((f,i)=>osc('triangle',f,t+i*.08,.006,.3,.5,sfx));FX.clap(t+.35,.6,2);},
  sad(t){[[440,0],[392,.28],[349,.56],[294,.9]].forEach(([f,d])=>{osc('triangle',f,t+d,.03,.26,.55,sfx);osc('sine',f/2,t+d,.03,.2,.55,sfx);});},
  ok(t){[659,880].forEach((f,i)=>osc('triangle',f,t+i*.09,.005,.24,.25,sfx));},
  no(t){[330,262].forEach((f,i)=>osc('triangle',f,t+i*.12,.005,.26,.28,sfx));},
  sting(t){[[523,0],[659,.1],[784,.2],[1046,.34]].forEach(([f,d])=>{osc('sawtooth',f,t+d,.01,.09,.35,sfx);osc('triangle',f/2,t+d,.01,.2,.4,sfx);});nz(t+.34,.004,.2,.5,sfx,'highpass',5000);},
  step(t,v){osc('sine',150,t,.004,.5*(v||1),.09,sfx,70);nz(t,.002,.5*(v||1),.05,sfx,'bandpass',700,.8);},
  hush(t){const x=C.createBufferSource(),g=C.createGain(),b=C.createBiquadFilter();x.buffer=noise;x.loop=true;b.type='bandpass';b.frequency.setValueAtTime(700,t);b.frequency.exponentialRampToValueAtTime(320,t+1.7);b.Q.value=.6;g.gain.setValueAtTime(.16,t);g.gain.exponentialRampToValueAtTime(.0001,t+1.8);x.connect(b);b.connect(g);g.connect(sfx);x.start(t);x.stop(t+1.9);},
  roll(t,v,len){len=len||1.4;for(let i=0;i<len/.055;i++)nz(t+i*.055,.002,.16+.5*i*.055/len,.07,sfx,'bandpass',1100,.7);},
  fan(t){const br=(f,d,l,v)=>{osc('sawtooth',f,t+d,.03,v||.09,l,sfx);osc('sawtooth',f*1.005,t+d,.03,(v||.09)*.7,l,sfx);osc('triangle',f/2,t+d,.02,.1,l,sfx);};[[392,0,.16],[392,.18,.1],[392,.3,.12],[523,.45,.45],[659,.45,.45],[784,.95,.22],[659,1.2,.18],[784,1.4,1.5],[1046,1.4,1.6],[523,1.4,1.6],[659,1.4,1.6]].forEach(x=>br(...x));FX.roll(t,1,.45);nz(t+1.4,.005,.4,1.6,sfx,'highpass',4500);FX.wow(t+1.5);}
};
K.snd=function(n,v,len){ if(!C||C.state!=='running'||o().snd===false||!FX[n])return; try{FX[n](now()+.01,v,len);}catch(e){} };
/* ---- μουσική: ρυθμός, δρόμος, όργανα ανά είδος. n = υποδιαιρέσεις στο μέτρο ---- */
const MAJ=[0,2,4,5,7,9,11],MIN=[0,2,3,5,7,8,10],DOR=[0,2,3,5,7,9,10],HIJ=[0,1,4,5,7,8,10],HAR=[0,2,3,5,7,8,11],BLU=[0,2,3,5,7,9,10];
const G={
 pop:{b:112,n:8,s:MAJ,r:60,p:[0,4,5,3],k:'0 3 4',h:'0 1 2 3 4 5 6 7',c:'2 6',B:'0 3 4 6',ch:'pluck',ld:'saw'},
 bal:{b:72,n:8,s:MAJ,r:58,p:[0,5,3,4],k:'0 5',h:'2 6',c:'4',B:'0 4',ch:'piano',ld:'vox',lg:1},
 rock:{b:132,n:8,s:MIN,r:57,p:[0,5,2,6],k:'0 3 4',h:'0 2 4 6',c:'2 6',B:'0 1 2 3 4 5 6 7',ch:'dist',ld:'gtr'},
 lai:{b:92,n:9,sub:1,s:HIJ,r:62,p:[0,0,3,0],k:'0 4 6',h:'2 5 8',c:'3 7',B:'0 2 4 6 7',ch:'pluck',ld:'bouz'},
 ent:{b:84,n:6,s:HAR,r:57,p:[0,3,4,0],k:'0',h:'2 4',c:'',B:'0 3',ch:'pluck',ld:'vox',lg:1},
 hip:{b:90,n:16,s:MIN,r:55,p:[0,0,5,4],k:'0 3 8 10',h:'0 2 4 6 8 10 12 14',c:'4 12',B:'0 3 8 10',ch:'piano',ld:'vox'},
 trap:{b:70,n:16,s:HAR,r:56,p:[0,0,5,4],k:'0 6 10',h:'0 1 2 3 4 5 6 7 8 10 11 12 13 14 15',c:'8',B:'0 6 10',sub8:1,ch:'bell',ld:'bell'},
 ele:{b:126,n:8,s:MIN,r:57,p:[0,5,6,4],k:'0 2 4 6',h:'1 3 5 7',c:'2 6',B:'1 3 5 7',ch:'stab',ld:'saw'},
 soul:{b:102,n:16,s:DOR,r:58,p:[0,3,0,4],k:'0 6 8 11',h:'0 2 4 6 8 10 12 14',c:'4 12',B:'0 3 6 8 11 14',ch:'ep',ld:'brass'},
 jazz:{b:132,n:6,sw:1,s:BLU,r:58,p:[1,4,0,5],k:'0',h:'0 2 3 5',c:'',B:'0 2 3 5',ch:'ep',ld:'brass'},
 par:{b:132,n:7,s:DOR,r:62,p:[0,6,0,3],k:'0 3 5',h:'2 4 6',c:'3 5',B:'0 3 5',ch:'drone',ld:'clar'},
 nis:{b:150,n:8,s:MAJ,r:62,p:[0,4,0,4],k:'0 4',h:'2 3 6 7',c:'2 6',B:'0 2 4 6',ch:'pluck',ld:'viol'},
 mus:{b:120,n:8,s:MAJ,r:60,p:[0,5,1,4],k:'0 4',h:'2 6',c:'',B:'0 2 4 6',ch:'piano',ld:'brass'},
 lyr:{b:66,n:8,s:HAR,r:58,p:[0,3,4,0],k:'',h:'',c:'',B:'0 4',ch:'str',ld:'op',lg:1},
 duo:{b:80,n:8,s:MAJ,r:58,p:[0,3,5,4],k:'0 4',h:'2 6',c:'4',B:'0 4',ch:'piano',ld:'vox',lg:1,two:1}
};
K.GSND=G;
const set=s=>new Set(String(s).split(' ').filter(Boolean).map(Number));
/* όργανα. Όλα κρατάνε ενέργεια πάνω από 300 Hz, για να ακούγονται σε ηχείο κινητού */
const flt=(f,q)=>{const b=C.createBiquadFilter();b.type='lowpass';b.frequency.value=f;b.Q.value=q||.7;return b;};
const VW={r:['sawtooth',1700,.012],c:['triangle',4200,.006],w:['sawtooth',1300,.007],m:['square',2800,.006],a:['sine',3500,.010],d:['sawtooth',1000,.007],s:['triangle',2600,.009],l:['sawtooth',2300,.014],b:['square',1500,.013],e:['sawtooth',1500,.008]};
function lead(kind,m,t,d,to,v,tb,q){
  const g=C.createGain(),f=flt(2600),W=VW[tb]||VW.w;let ty='sawtooth',vib=.007,a=.03,det=(q===undefined?0:(1-q)*.02)*(Math.random()*2-1);
  if(kind==='vox'){ty=W[0];f.frequency.value=W[1]*1.35;vib=W[2];a=.06;}else if(kind==='bouz'||kind==='bell'){a=.004;ty=kind==='bell'?'sine':'sawtooth';f.frequency.value=kind==='bell'?6000:3400;}else if(kind==='clar'){ty='square';f.frequency.value=1900;vib=.011;}else if(kind==='viol'){f.frequency.value=3000;vib=.012;a=.05;}else if(kind==='brass'){f.frequency.value=1700;a=.035;}else if(kind==='gtr'){ty='square';f.frequency.value=2100;vib=.009;a=.01;}else if(kind==='op'){f.frequency.value=2100;vib=.018;a=.1;}
  else f.frequency.value=2400;
  const x=C.createOscillator(),x2=C.createOscillator(),fr=mf(m)*(1+det);x.type=ty;x2.type=kind==='bell'?'sine':ty;x.frequency.setValueAtTime(fr,t);x2.frequency.setValueAtTime(fr*(kind==='bell'?3.01:1.004),t);
  const l=C.createOscillator(),lg=C.createGain();l.frequency.value=5.4;lg.gain.setValueAtTime(0,t);lg.gain.linearRampToValueAtTime(fr*vib,t+Math.min(.35,d));l.connect(lg);lg.connect(x.frequency);lg.connect(x2.frequency);
  if(kind==='bouz'&&d>.3){ /* τρέμουλο */ g.gain.setValueAtTime(.0001,t);for(let k=0;k*.085<d;k++){g.gain.setValueAtTime(v,t+k*.085);g.gain.exponentialRampToValueAtTime(v*.35,t+k*.085+.08);}g.gain.setTargetAtTime(.0001,t+d,.03);}
  else if(a<.01){env(g,t,a,v*1.25,Math.max(.25,d));}
  else{g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v,t+a);g.gain.setValueAtTime(v*.85,t+Math.max(a,d*.8));g.gain.linearRampToValueAtTime(.0001,t+d+.05);}
  const g2=C.createGain();g2.gain.value=kind==='bell'?.25:.5;x.connect(f);x2.connect(g2);g2.connect(f);f.connect(g);g.connect(to);g.connect(rev);[x,x2,l].forEach(z=>{z.start(t);z.stop(t+d+.3);});
}
function chord(kind,ms,t,d,to){
  if(kind==='drone')ms=[ms[0],ms[0]+7];
  ms.forEach((m,i)=>{const g=C.createGain(),f=flt(kind==='dist'?1900:kind==='str'?1500:kind==='stab'?2300:2600),x=C.createOscillator();x.type={piano:'triangle',pluck:'sawtooth',ep:'sine',str:'sawtooth',dist:'sawtooth',stab:'sawtooth',bell:'sine',drone:'sawtooth'}[kind]||'triangle';x.frequency.value=mf(m);const v={piano:.17,pluck:.075,ep:.17,str:.05,dist:.075,stab:.07,bell:.1,drone:.05}[kind]||.1,st=t+(kind==='pluck'?i*.018:0);
    if(kind==='str'||kind==='drone'||kind==='dist'){g.gain.setValueAtTime(.0001,st);g.gain.linearRampToValueAtTime(v,st+.08);g.gain.setValueAtTime(v,st+d*.8);g.gain.linearRampToValueAtTime(.0001,st+d);}else env(g,st,.006,v*1.5,kind==='stab'?.16:kind==='pluck'?.45:d);
    x.connect(f);f.connect(g);g.connect(to);if(kind!=='dist')g.connect(rev);x.start(st);x.stop(st+d+.1);if(kind==='ep'||kind==='piano'){const y=C.createOscillator(),h=C.createGain();y.frequency.value=mf(m)*2;env(h,st,.004,v*.4,d*.5);y.connect(h);h.connect(to);y.start(st);y.stop(st+d+.1);}});
}
/* βγάζει το ένα μέτρο μετά το άλλο λίγο πριν χρειαστούν */
function Song(genre,op){
  const g=G[genre]||G.pop,h=K.hash?K.hash(String(op.seed||genre)):7;let s=h>>>0||1;const R=()=>{s=(s*1664525+1013904223)>>>0;return s/4294967296;};
  const st=60/g.b/(g.n===16?4:2)*(g.n===9?1.0:1),K1=set(g.k),H1=set(g.h),C1=set(g.c),B1=set(g.B),root=g.r+Math.floor(R()*5)-2,bus=C.createGain();bus.gain.value=.0001;bus.connect(mus);bus.gain.setTargetAtTime(op.plan?.5:1,now(),.12);const vbus=C.createGain();vbus.connect(mus);
  const deg=d=>{const l=g.s.length,q=Math.floor(d/l);return g.s[d-q*l]+12*q;};
  /* δύο φράσεις, Α Α Β Α */
  const phrase=()=>{const r=[];let d=[0,2,4][Math.floor(R()*3)]+3,i=0;while(i<g.n*2){const L=g.lg?[2,3,4]:g.n===16?[2,2,3,4,1]:[1,1,2,2,3];const l=Math.min(L[Math.floor(R()*L.length)],g.n*2-i);const rest=i>0&&R()<.16;if(!rest)r.push([i,l,d]);d+=[-2,-1,-1,1,1,2,3,-3][Math.floor(R()*8)];d=Math.max(0,Math.min(10,d));i+=l;}const e=r[r.length-1];e[2]=[4,7,0][Math.floor(R()*3)];return r;};
  const A=phrase(),B=phrase().map(x=>[x[0],x[1],Math.min(11,x[2]+2)]),form=[A,A,B,A];let bar=0,t=now()+.06;
  const one=()=>{const c=g.p[bar%4],ph=form[Math.floor(bar/2)%4],off=(bar%2)*g.n,ch=[0,2,4].map(k=>{let m=root+deg(c+k);while(m<root-3)m+=12;while(m>root+10)m-=12;return m;});
    const at=i=>t+i*st+(g.sw&&i%3===2?0:0);
    for(let i=0;i<g.n;i++){const T=at(i);
      if(K1.has(i)){osc('sine',genre==='trap'?120:155,T,.003,.75,genre==='trap'?.5:.2,bus,50);nz(T,.001,.16,.02,bus,'bandpass',2200,.8);}
      if(H1.has(i))nz(T,.001,genre==='trap'?.12:.14,.045,bus,'highpass',6500);
      if(C1.has(i)){nz(T,.002,.42,.13,bus,'bandpass',genre==='par'||genre==='nis'?900:1900,.7);osc('triangle',210,T,.002,.25,.09,bus,150);}
      if(B1.has(i)){const m=root-12+deg(c)+(i%4===3&&!g.lg?7:0),f=flt(900),x=C.createOscillator(),y=C.createGain();x.type='sawtooth';x.frequency.value=mf(m<38?m+12:m);env(y,T,.006,.26,st*(g.lg?4:g.n===16?2.4:1.6));x.connect(f);f.connect(y);y.connect(bus);x.start(T);x.stop(T+st*4+.2);}
    }
    if(g.ch==='stab')[1,3,5,7].forEach(i=>chord('stab',ch,at(i),st,bus));else if(g.ch==='pluck')(g.n===9?[2,5,8]:g.n===6?[0,2,4]:[0,3,6]).forEach(i=>chord('pluck',ch,at(i),st*2,bus));else if(g.ch==='ep')(g.n===6?[2,5]:[0,7]).forEach(i=>chord('ep',ch.concat(root+deg(c+6)),at(i),st*3,bus));else chord(g.ch,ch,at(0),st*g.n*.95,bus);
    if(!op.plan&&(!op.intro||bar>0))ph.forEach(([i,l,d])=>{if(i>=off&&i<off+g.n){let m=root+12+deg(d);while(m>84)m-=12;const tb=g.two&&Math.floor(bar/2)%2?'d':op.tb;lead(op.tb&&g.ld!=='bell'&&g.ld!=='bouz'&&g.ld!=='op'&&R()<2&&op.vox?'vox':g.ld,m,at(i-off),l*st*.94,bus,op.vox?.23:.19,tb,op.q);}});
    t+=g.n*st;bar++;};
  this.go=()=>{if(this.iv)return;t=Math.max(t,now()+.06);if(op.plan&&!this.sung){this.sung=1;(op.plans||[op.plan]).forEach((pl,k)=>sing(pl,k?op.tb2||'c':op.tb,t+(op.late||0),vbus,k?.5:.85));}const f=()=>{try{while(t<now()+.55)one();}catch(e){}};f();this.iv=setInterval(f,120);};
  this.stop=()=>{clearInterval(this.iv);this.iv=0;try{bus.gain.cancelScheduledValues(now());bus.gain.setTargetAtTime(.0001,now(),.12);vbus.gain.setTargetAtTime(.0001,now(),.08);setTimeout(()=>{try{bus.disconnect();vbus.disconnect();}catch(e){}},900);}catch(e){}};
  this.bars=n=>{for(let i=0;i<n;i++)one();return t;};
}
K.music=function(genre,op){ K.musicStop(); const p=o(); if(!C||p.snd===false||p.vm===0)return; try{cur=new Song(genre,op||{});if(C.state==='running')cur.go();}catch(e){cur=null;} };
K.musicStop=function(){ if(cur){cur.stop();cur=null;} };
/* ένας τόνος που ακολουθεί το δάχτυλο, για τη «Νότα» */
K.tone=function(){ if(!C||C.state!=='running'||o().snd===false)return {set(){},stop(){}}; const x=C.createOscillator(),f=flt(2600),g=C.createGain(),l=C.createOscillator(),lg=C.createGain();x.type='sawtooth';x.frequency.value=330;l.frequency.value=5.5;lg.gain.value=4;l.connect(lg);lg.connect(x.frequency);g.gain.value=.0001;x.connect(f);f.connect(g);g.connect(sfx);x.start();l.start();let dead=false;
  return {set(y,ok){if(dead)return;const t=now();x.frequency.setTargetAtTime(262*Math.pow(2,y*1.25),t,.03);g.gain.setTargetAtTime(ok?.2:.11,t,.05);f.frequency.setTargetAtTime(ok?3400:1100,t,.05);},stop(){if(dead)return;dead=true;try{g.gain.setTargetAtTime(.0001,now(),.05);x.stop(now()+.4);l.stop(now()+.4);}catch(e){}}}; };
/* για δοκιμή χωρίς ηχείο */
/* ---- η φωνή ως σχέδιο: οι ίδιες νότες ζωγραφίζονται και ακούγονται ----
   st: χαρακτηριστικά, sec: διάρκεια. Κάθε νότα: t και d σε κλάσμα, m νότα, y ύψος 0 ως 1, bad φάλτσο, big η μεγάλη νότα */
K.voicePlan=function(genre,seed,st,sec,sp){
  const g=G[genre]||G.pop,h=K.hash(String(seed));let s=h||1;const R=()=>{s=(s*1664525+1013904223)>>>0;return s/4294967296;};
  const step=60/g.b/(g.n===16?4:2),n=Math.max(10,Math.floor(sec/step)),l=g.s.length,deg=d=>{const q=Math.floor(d/l);return g.s[d-q*l]+12*q;},root=g.r+12+Math.round((st.hi-st.lo)/22),peak=6+Math.round(clamp01((st.hi-40)/50)*6),at=i=>{const e=sp==='late'?(i/n<.48?-1:1):0;return {tech:clampv(st.tech+(e<0?-34:e*10),20,98),nerv:clampv(st.nerv+(e<0?34:-e*22),5,98),power:clampv(st.power+(e<0?-26:e*12),15,98)};};
  const out=[];let i=0,d=3+Math.floor(R()*3);const bs=Math.round(n*.64),bl=Math.max(3,Math.round(n*.2));
  while(i<n){ if(i===bs){const z=at(i),hold=z.tech*.55+st.hi*.45,ok=hold>=62;out.push({i,l:bl,d:peak,big:1,ok,z,bad:ok?0:1});i+=bl;d=peak-2;continue;}
    let w=(g.lg?[2,3,3,4]:g.n===16?[2,2,3,4]:[1,2,2,3])[Math.floor(R()*4)];if(i<bs&&i+w>bs)w=bs-i;w=Math.min(w,n-i);const z=at(i);
    if(R()>.1||i===0)out.push({i,l:w,d,z,bad:R()<Math.pow(Math.max(0,86-z.tech)/60,1.35)*.85?1:0,orn:st.agil>66&&R()<(st.agil-55)/70&&w>1?1:0});
    d+=[-2,-1,1,1,2,3,-3,-1][Math.floor(R()*8)];if(i<bs)d+=i/bs>.6&&d<peak-3?1:0;d=Math.max(0,Math.min(peak-1,d));i+=w; }
  return {dur:n*step,notes:out.map(x=>({t:x.i/n,d:x.l/n,m:root+deg(x.d),y:Math.pow(clamp01((deg(x.d)+1)/22),.82),pow:clamp01((x.z.power-35)/58)*(x.big?1:.8),nerv:clamp01((x.z.nerv-38)/45)*(1-.55*x.i/n),bad:x.bad,big:x.big||0,ok:x.ok,orn:x.orn||0}))};
};
const clampv=(v,a,b)=>Math.max(a,Math.min(b,v)),clamp01=v=>clampv(v,0,1);
/* μία ανάσα τραγουδιού: πηγή, τρία φωνήεντα φίλτρα, και ό,τι ακούγεται όταν κάτι πάει στραβά */
const FM={r:[620,1080,2300],c:[760,1350,2900],w:[600,980,2350],m:[820,1650,3100],a:[700,1500,3200],d:[500,860,2150],s:[680,1450,2800],l:[640,1150,2900],b:[600,1250,2400],e:[560,930,2250]};
function sing(plan,tb,t0,to,gain){
  const f=FM[tb]||FM.w,x=C.createOscillator(),x2=C.createOscillator(),g=C.createGain(),mix=C.createGain(),lp=flt(tb==='a'?1500:tb==='d'?900:1300),W=VW[tb]||VW.w;x.type='sawtooth';x2.type=W[0]==='sine'?'triangle':'sawtooth';x2.detune.value=tb==='r'||tb==='b'?22:7;mix.gain.value=1;
  const src=C.createGain();src.gain.value=.5;x.connect(src);x2.connect(src);f.forEach((q,i)=>{const b=C.createBiquadFilter(),k=C.createGain();b.type='bandpass';b.frequency.value=q;b.Q.value=5;k.gain.value=[1.5,1,.55][i];src.connect(b);b.connect(k);k.connect(mix);});src.connect(lp);const lk=C.createGain();lk.gain.value=.3;lp.connect(lk);lk.connect(mix);
  if(tb==='r'||tb==='a'||tb==='b'){const n=C.createBufferSource(),b=C.createBiquadFilter(),k=C.createGain();n.buffer=noise;n.loop=true;b.type='bandpass';b.frequency.value=2100;b.Q.value=.8;k.gain.value=tb==='a'?.09:.06;n.connect(b);b.connect(k);k.connect(mix);n.start(t0);n.stop(t0+plan.dur+.4);}
  mix.connect(g);g.connect(to);g.connect(rev);g.gain.setValueAtTime(.0001,t0);
  const vb=C.createOscillator(),vg=C.createGain(),jt=C.createOscillator(),jg=C.createGain();vb.frequency.value=5.6;jt.type='triangle';jt.frequency.value=9.5;vg.gain.value=0;jg.gain.value=0;vb.connect(vg);jt.connect(jg);[x,x2].forEach(o=>{vg.connect(o.frequency);jg.connect(o.frequency);});
  let pf=mf(plan.notes[0].m);[x,x2].forEach(o=>o.frequency.setValueAtTime(pf,t0));
  plan.notes.forEach(q=>{const a=t0+q.t*plan.dur,d=q.d*plan.dur,fr=mf(q.m),v=gain*(.5+.6*q.pow),off=q.bad?(q.big?.94:.955):1;
    [x,x2].forEach(o=>{o.frequency.setTargetAtTime(fr*(q.bad&&!q.big?off:1),a,.022);if(q.orn){o.frequency.setTargetAtTime(fr*1.122,a+d*.45,.012);o.frequency.setTargetAtTime(fr,a+d*.62,.012);}if(q.bad&&q.big){o.frequency.setTargetAtTime(fr*off,a+d*.42,.1);o.frequency.setTargetAtTime(fr*.86,a+d*.72,.06);}});
    vg.gain.setTargetAtTime(d>.45&&!(q.bad&&q.big)?fr*W[2]*1.3:fr*.002,a+Math.min(.25,d*.4),.08);jg.gain.setTargetAtTime(fr*.02*q.nerv,a,.04);
    g.gain.setTargetAtTime(v,a,.03);if(q.bad&&q.big){g.gain.setTargetAtTime(v*.25,a+d*.55,.05);g.gain.setTargetAtTime(v*.5,a+d*.7,.04);}if(q.bad&&!q.big&&d>.2)g.gain.setTargetAtTime(v*.55,a+d*.4,.03);g.gain.setTargetAtTime(.0001,a+d*.9,.03);});
  const e=t0+plan.dur+.35;[x,x2,vb,jt].forEach(o=>{o.start(t0);o.stop(e);});
}
K.sndTest=(ctx,what,arg)=>{if(what==='vo'){build(ctx);sing(K.voicePlan('pop',arg+'z',{hi:75,lo:50,tech:arg==='bad'?45:88,nerv:arg==='bad'?80:30,power:70,agil:70},7),'w',.05,mus,.5);return;}build(ctx);if(what==='fx')FX[arg](.01);else new Song(arg,{seed:'x',vox:1,tb:'w'}).bars(4);};
})();
