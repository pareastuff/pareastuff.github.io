/* Μουσική που γράφεται την ώρα που παίζει. MUS.to('cook') αλλάζει διάθεση, MUS.heart(1.2) χτύποι, MUS.hit('win') μεγάλες στιγμές */
{let C=null,M=null,D=null,on=false,mood='',st=0,nt=0,tm=0,lv=0,hb=0,hr=1,mel=null,nb=null;
const mt=n=>440*2**((n-69)/12),now=()=>C.currentTime,
env=(t,a,p,d)=>{const g=C.createGain();g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(p,t+a);g.gain.exponentialRampToValueAtTime(.0001,t+a+d);g.connect(D);return g},
osc=(ty,f,t,d,g,dt=0)=>{const o=C.createOscillator();o.type=ty;o.frequency.setValueAtTime(f,t);if(dt)o.detune.value=dt;o.connect(g);o.start(t);o.stop(t+d+.05);return o},
lp=(f,q=1)=>{const b=C.createBiquadFilter();b.type='lowpass';b.frequency.value=f;b.Q.value=q;return b},
noise=()=>{if(nb)return nb;nb=C.createBuffer(1,C.sampleRate*.5,C.sampleRate);const d=nb.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;return nb},
I={
kick:(t,v=.5)=>{const g=env(t,.003,v,.22),o=osc('sine',130,t,.25,g);o.frequency.exponentialRampToValueAtTime(42,t+.16)},
hat:(t,v=.07,d=.04)=>{const s=C.createBufferSource(),b=C.createBiquadFilter();s.buffer=noise();b.type='highpass';b.frequency.value=7500;s.connect(b);b.connect(env(t,.001,v,d));s.start(t);s.stop(t+d+.06)},
snr:(t,v=.17)=>{const s=C.createBufferSource(),b=C.createBiquadFilter();s.buffer=noise();b.type='bandpass';b.frequency.value=1900;s.connect(b);b.connect(env(t,.001,v,.13));s.start(t);s.stop(t+.2);osc('triangle',190,t,.08,env(t,.001,v*.7,.07))},
bass:(t,n,d,v=.2)=>{const f=lp(420,3);f.connect(env(t,.008,v,d));osc('sawtooth',mt(n),t,d,f);osc('sine',mt(n),t,d,f)},
plk:(t,n,v=.12,d=.32)=>{const f=lp(2600);f.frequency.setValueAtTime(3400,t);f.frequency.exponentialRampToValueAtTime(700,t+d);f.connect(env(t,.004,v,d));osc('triangle',mt(n),t,d,f);osc('square',mt(n),t,d,f,6).type='sawtooth'},
bell:(t,n,v=.1,d=1.1)=>{const g=env(t,.004,v,d);osc('sine',mt(n),t,d,g);osc('sine',mt(n)*2.01,t,d*.6,env(t,.004,v*.35,d*.5))},
pad:(t,ns,d,v=.05)=>{const f=lp(900),g=C.createGain();g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v,t+d*.35);g.gain.linearRampToValueAtTime(.0001,t+d*1.1);f.connect(g);g.connect(D);for(const n of ns)for(const x of [-7,7])osc('sawtooth',mt(n),t,d*1.1,f,x)},
brs:(t,n,d,v=.12)=>{const f=lp(1800,2);f.frequency.setValueAtTime(500,t);f.frequency.linearRampToValueAtTime(2600,t+.09);f.connect(env(t,.03,v,d));for(const x of [-8,0,8])osc('sawtooth',mt(n),t,d,f,x)}},
/* συγχορδίες: ρίζα μπάσου και νότες */
Q={am:[45,[57,60,64]],F:[41,[57,60,65]],Cc:[48,[55,60,64]],G:[43,[55,59,62]],dm:[50,[57,62,65]],E:[40,[56,59,64]],em:[40,[55,59,64]],Bb:[46,[58,62,65]],D:[50,[57,62,66]],A:[45,[57,61,64]]},
/* κάθε διάθεση: ταχύτητα, συγχορδίες, τι παίζει σε κάθε όγδοο (s: 0-7 στο μέτρο, b: μέτρο) */
MD={
hub:{t:104,c:['am','F','Cc','G'],f:(t,s,b,q,d)=>{if(s%4===0)I.kick(t,.34);if(s%4===2)I.snr(t,.09);I.hat(t,s%2?.035:.05);if([0,3,6].includes(s))I.bass(t,q[0],d*1.6,.15);I.plk(t,q[1][[0,1,2,1,0,2,1,2][s]]+12,.055)}},
cook:{t:118,c:['am','am','dm','E'],f:(t,s,b,q,d)=>{if(s%2===0)I.kick(t,s?.2:.36);I.hat(t,.04+(s%4===3?.03:0));I.bass(t,q[0]+(s===5?12:0),d*.8,.13);if([0,3,6].includes(s))I.plk(t,q[1][(s/3|0)%3]+12,.07,.2);if(b%4===3&&s>5)I.snr(t,.08)}},
tense:{t:134,c:['am','Bb','am','E'],f:(t,s,b,q,d)=>{I.bass(t,q[0]-(s%2?0:0),d*.6,.15);if(s%4===0)I.kick(t,.42);I.hat(t,.05,.03);if(s===0)I.pad(t,q[1],d*8,.035);if(s===4)I.bell(t,q[1][2]+24,.035,.5)}},
sad:{t:66,c:['am','F','dm','E'],f:(t,s,b,q,d)=>{if(s===0)I.pad(t,q[1],d*8,.06);if(s===0)I.bass(t,q[0],d*5,.1);if([2,4,5].includes(s))I.bell(t,q[1][(s+b)%3]+12,.06,1.6)}},
warm:{t:84,c:['Cc','G','am','F'],f:(t,s,b,q,d)=>{if(s===0){I.pad(t,q[1],d*8,.045);I.bass(t,q[0],d*4,.11)}I.plk(t,q[1][[0,2,1,2,0,2,1,2][s]]+12,.05,.5)}},
trip:{t:100,c:['am','am','dm','am'],f:(t,s,b,q,d)=>{if(s===0||s===3||s===6)I.kick(t,.22);if(s%2)I.hat(t,.04);if(s===0||s===4)I.bass(t,q[0],d*2,.13);const m=mel||[440,523,587,659];if(b%2===0||s%2===0){const f=m[(s+b*3)%m.length],n=69+12*Math.log2(f/440);I.plk(t,n,.075,.34)}}},
fin:{t:112,c:['am','F','dm','E'],f:(t,s,b,q,d)=>{if(s%4===0)I.kick(t,.4);if(s===0)I.pad(t,q[1],d*8,.05);I.bass(t,q[0]+(s%4===3?12:0),d*.9,.14);if(lv>0){I.hat(t,.045);if(s%4===2)I.snr(t,.12)}if(lv>1)I.plk(t,q[1][(s*2+b)%3]+(s>3?24:12),.06,.2);if(lv>2&&(s===0||s===3))I.brs(t,q[1][2],d*2.5,.05)}},
win:{t:126,c:['Cc','G','am','F','Cc','G','F','G'],f:(t,s,b,q,d)=>{if(s%4===0)I.kick(t,.44);if(s%4===2)I.snr(t,.15);I.hat(t,.05);I.bass(t,q[0],d*.9,.15);if(s===0)I.pad(t,q[1],d*8,.05);const m=[[7,4,7,9,7,4,2,4],[2,-1,2,4,2,-1,-5,2],[0,4,7,9,12,9,7,4],[5,9,12,9,5,4,2,0]][b%4][s];I.brs(t,72+m,d*.95,.06)}},
mrk:{t:92,c:['Cc','am','F','G'],f:(t,s,b,q,d)=>{if(s===0)I.bass(t,q[0],d*3,.1);if(s%2===0)I.plk(t,q[1][(s/2+b)%3]+12,.06,.4);if(s===4)I.snr(t,.04)}}},
tick=()=>{if(!C||!on)return;if(C.state!=='running'||document.hidden){nt=now()+.1;return}const m=MD[mood];if(m){const d=60/m.t/2;if(nt<now())nt=now()+.06;while(nt<now()+.28){const b=st>>3,q=Q[m.c[b%m.c.length]];m.f(nt,st%8,b,q,d);nt+=d;st++}}if(hr&&hb){while(hb<now()+.28){I.kick(hb,.75);I.kick(hb+.17,.5);hb+=hr}}};
globalThis.MUS={use(c){if(C===c&&M)return;C=c;M=c.createGain();M.gain.value=.0001;const k=c.createDynamicsCompressor();k.threshold.value=-18;D=c.createGain();D.gain.value=.9;D.connect(M);M.connect(k);k.connect(c.destination);clearInterval(tm);tm=setInterval(tick,90)},
set(v){on=!!v;if(!C||!M)return;M.gain.cancelScheduledValues(now());M.gain.setTargetAtTime(on?.62:.0001,now(),.15);if(on)nt=0},
to(m,l=0,s){lv=l;mel=s||mel;if(m===mood)return;mood=m;st=0;hr=0;hb=0;if(C&&M&&on){D.gain.cancelScheduledValues(now());D.gain.setValueAtTime(.0001,now());D.gain.linearRampToValueAtTime(.9,now()+(m==='sad'?1.2:.5));nt=now()+.12}},
heart(s){mood='';hr=s||0;hb=C&&s?now()+.1:0;if(C&&D)D.gain.setValueAtTime(.9,now())},beat(s){hr=s},
hit(k){if(!C||!on||C.state!=='running')return;const t=now()+.02;if(k==='win'){[60,64,67,72].forEach((n,i)=>I.brs(t+i*.13,n,.3,.13));[72,76,79,84].forEach(n=>I.brs(t+.56,n,1.5,.09));I.kick(t+.56,.9);I.hat(t+.56,.25,1.1)}if(k==='boom'){I.kick(t,.95);I.pad(t,[33,45],1.6,.12)}if(k==='rise'){for(let i=0;i<16;i++)I.snr(t+i*.09,.02+i*.011)}if(k==='env'){I.hat(t,.16,.18);I.bell(t+.18,76,.09,.7);I.bell(t+.3,83,.07,.9)}if(k==='ten'){[72,76,79,84,88].forEach((n,i)=>I.bell(t+i*.07,n,.12,1.6))}if(k==='low'){I.brs(t,45,1.2,.12);I.brs(t+.02,44,1.3,.09)}if(k==='lid'){I.bell(t,88,.1,1.4);I.hat(t,.12,.5)}if(k==='slip'){I.hat(t,.1,.07);I.plk(t+.05,64,.08,.15)}if(k==='off'){I.kick(t,.6);I.brs(t,38,.7,.09)}},is:()=>mood}}
