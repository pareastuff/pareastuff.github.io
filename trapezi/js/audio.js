// Μουσική δική μας, με Web Audio. Κλειστή στην αρχή.
(function(G){
let ctx,out,on=false,timer,next=0,step=0,style='λαϊκό';
// κλίμακα χιτζάζ από ρε
const S=[146.83,155.56,185,196,220,233.08,261.63,293.66,311.13,369.99,392,440];
const P={'μπαλάντα':{t:.36,n:[0,-1,4,-1,7,-1,5,4,3,-1,2,-1,1,-1,0,-1],b:[0,-1,-1,-1,4,-1,-1,-1],d:[]},
'λαϊκό':{t:.21,n:[4,5,4,3,2,-1,3,4,5,-1,4,3,2,1,0,-1],b:[0,-1,4,-1,0,-1,4,-1],d:[0,4]},
'ζεϊμπέκικο':{t:.3,n:[0,-1,4,3,2,3,-1,1,0,-1,7,6,5,4,-1,3,2,-1],b:[0,-1,0,4,-1,0,4,-1,4],d:[0,3,6,8]},
'τσιφτετέλι':{t:.155,n:[4,4,5,4,3,-1,2,3,4,-1,7,-1,5,4,3,2],b:[0,-1,-1,0,-1,-1,4,-1],d:[0,3,4,6]},
'ποπ':{t:.118,n:[7,-1,7,-1,5,-1,4,-1,5,-1,9,-1,7,-1,-1,-1],b:[0,-1,0,-1,0,-1,0,4],d:[0,2,4,6]},
'σουξέ':{t:.17,n:[7,-1,5,4,-1,5,7,-1,9,-1,7,5,4,-1,2,-1],b:[0,0,-1,0,4,-1,4,-1],d:[0,2,4,6]}};
const pluck=(f,t,v,d)=>{const o=ctx.createOscillator(),o2=ctx.createOscillator(),g=ctx.createGain(),fl=ctx.createBiquadFilter();o.type='sawtooth';o2.type='triangle';o.frequency.value=f;o2.frequency.value=f*2.003;fl.type='lowpass';fl.frequency.setValueAtTime(3200,t);fl.frequency.exponentialRampToValueAtTime(500,t+d);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.006);g.gain.exponentialRampToValueAtTime(.0008,t+d);o.connect(fl);o2.connect(fl);fl.connect(g);g.connect(out);o.start(t);o2.start(t);o.stop(t+d);o2.stop(t+d)};
const drum=(t,hi)=>{const o=ctx.createOscillator(),g=ctx.createGain();o.frequency.setValueAtTime(hi?340:150,t);o.frequency.exponentialRampToValueAtTime(hi?200:55,t+.12);g.gain.setValueAtTime(hi?.1:.24,t);g.gain.exponentialRampToValueAtTime(.001,t+.16);o.connect(g);g.connect(out);o.start(t);o.stop(t+.17)};
const tick=()=>{const p=P[style]||P['λαϊκό'];while(next<ctx.currentTime+.25){const i=step%p.n.length,j=step%p.b.length;if(p.n[i]>=0){const f=S[p.n[i]]*2;pluck(f,next,.09,.5);if(step%4===0)pluck(f*1.5,next+.02,.035,.4)}if(p.b[j]>=0)pluck(S[p.b[j]]/2,next,.14,.6);if(p.d.includes(j))drum(next,j%4!==0);next+=p.t;step++}};
G.MUSIC={get on(){return on},style(x){if(P[x]&&x!==style){style=x;step=0}},toggle(v){on=v??!on;if(on){try{if(!ctx){ctx=new(G.AudioContext||G.webkitAudioContext)();out=ctx.createGain();out.gain.value=.5;out.connect(ctx.destination)}ctx.resume();next=ctx.currentTime+.05;clearInterval(timer);timer=setInterval(tick,70)}catch(e){on=false}}else{clearInterval(timer);if(ctx)ctx.suspend()}return on}};
if(G.document)document.addEventListener('visibilitychange',()=>{if(!ctx||!on)return;if(document.hidden){clearInterval(timer);ctx.suspend()}else{ctx.resume();next=ctx.currentTime+.05;timer=setInterval(tick,70)}});
})(globalThis);
