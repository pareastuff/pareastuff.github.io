/* Η κοινή τράπεζα ήχων «Στου Ζάρη». Όλα φτιάχνονται τη στιγμή που παίζουν: κανένα αρχείο ήχου, κανένα <audio>, άρα δεν σταματάει ποτέ η μουσική του κινητού
   (το αν ακούγονται στο αθόρυβο το αποφασίζει το ixos.js, που φορτώνει πάντα πρώτο).
   IHOI.play('dbig')  παίζει έναν ήχο.   IHOI.use(ctx)  μοιράζεται τον ήχο που άνοιξε ήδη το παιχνίδι.   IHOI.on()  αν μπορεί να ακουστεί τώρα.
   Όλοι οι ήχοι έχουν κάτι πάνω από τα 300 Hz: τα μικρά ηχεία σε κινητά και τηλεοράσεις δεν βγάζουν τα πολύ χαμηλά. */
(function(){
if(window.IHOI)return;
var AC=window.AudioContext||window.webkitAudioContext,C=null,G=null,NB={},CL={},vol=1;
function graph(c){if(c.ihG)return c.ihG;var k=c.createDynamicsCompressor(),g=c.createGain();k.threshold.value=-14;k.ratio.value=5;k.attack.value=.003;k.release.value=.18;g.connect(k);k.connect(c.destination);return c.ihG=g}
function use(c){C=c;G=graph(c)}
/* ΚΑΝΟΝΑΣ: σε κινητό αυτό το αρχείο δεν ανοίγει ΠΟΤΕ ήχο μόνο του, γιατί σταμάτησε τη μουσική του Τζώρτζη (26/12). Ανοίγει μόνο αν ο παίκτης το ζητήσει από τον διακόπτη «Ήχοι» (κλειδί ihoi-on).
   Τηλεόραση και υπολογιστής παίζουν κανονικά. Όποιο παιχνίδι είχε δικό του ήχο από πριν δίνει τον δικό του με use(). */
function phone(){var n=navigator;if(/smart-?tv|web0s|webos|tizen(?!.*mobile)|netcast|hbbtv|googletv|android ?tv|bravia|aft[a-z]{1,3}\b|crkey|viera|vidaa|hisense|roku/i.test(n.userAgent))return false;return/iP(hone|ad|od)|Android|Mobile/.test(n.userAgent)||n.platform==='MacIntel'&&n.maxTouchPoints>1}
function hush(){if(!phone())return false;try{return localStorage.getItem('ihoi-on')!=='1'}catch(e){return true}}
function ctx(){if(!C){if(!AC||hush())return null;use(new AC())}return C}
function env(p,t,a,v,d){p.setValueAtTime(.0001,t);p.exponentialRampToValueAtTime(Math.max(.0002,v),t+a);p.exponentialRampToValueAtTime(.0001,t+Math.max(a+.01,d))}
/* τόνος: f συχνότητα, d διάρκεια, v ένταση, o {ty, f2 πού καταλήγει, a πόσο αργά μπαίνει, lp φίλτρο} */
function T(t,f,d,v,o){o=o||{};var s=C.createOscillator(),g=C.createGain();s.type=o.ty||'sine';s.frequency.setValueAtTime(f,t);if(o.f2)s.frequency.exponentialRampToValueAtTime(o.f2,t+(o.fd||d));env(g.gain,t,o.a||.006,v,d);var e=s;if(o.lp){var q=C.createBiquadFilter();q.type='lowpass';q.frequency.setValueAtTime(o.lp,t);if(o.lp2)q.frequency.exponentialRampToValueAtTime(o.lp2,t+d);s.connect(q);e=q}e.connect(g);g.connect(o.to||G);s.start(t);s.stop(t+d+.05)}
function noise(){var k=C.sampleRate;if(!NB[k]){var b=C.createBuffer(1,k*2,k),x=b.getChannelData(0);for(var i=0;i<x.length;i++)x[i]=Math.random()*2-1;NB[k]=b}return NB[k]}
function N(t,d,f,v,o){o=o||{};var s=C.createBufferSource(),q=C.createBiquadFilter(),g=C.createGain();s.buffer=noise();s.loop=true;q.type=o.ty||'bandpass';q.Q.value=o.q||1;q.frequency.setValueAtTime(f,t);if(o.f2)q.frequency.exponentialRampToValueAtTime(o.f2,t+d);env(g.gain,t,o.a||.004,v*(o.ty==='lowpass'?1.3:2.4),d);s.connect(q);q.connect(g);g.connect(o.to||G);s.start(t,Math.random());s.stop(t+d+.05)}
function bell(t,f,v,d){[[1,1,1],[2,.45,.7],[2.76,.28,.45],[5.4,.12,.25]].forEach(function(p){T(t,f*p[0],d*p[2],v*p[1],{a:.003})})}
function brass(t,f,d,v,o){o=o||{};[-4,5].forEach(function(c){T(t,f*Math.pow(2,c/1200),d,v*.6,{ty:'sawtooth',a:.03,lp:f*3+900,lp2:f*2+300,f2:o.f2?o.f2*Math.pow(2,c/1200):0})});T(t,f*2,d,v*.12,{ty:'triangle',a:.03})}
/* κοινό που φωνάζει. f2/f: κατεβαίνει = «ωωω», ανεβαίνει = «ααα!» */
function crowd(t,d,v,up){var F=up?[780,1250]:[430,820],m=C.createGain();m.gain.value=1;F.forEach(function(f,i){var q=C.createBiquadFilter();q.type='bandpass';q.Q.value=3.2;q.frequency.setValueAtTime(f*(up?.8:1.15),t);q.frequency.linearRampToValueAtTime(f*(up?1.1:.85),t+d);var g=C.createGain();g.gain.value=i?.75:1;m.connect(q);q.connect(g);g.connect(G)});
 for(var i=0;i<12;i++){var w=i%3===0,f=(w?235:128)*(1+Math.random()*.42),s=t+Math.random()*.13,e=d*(.72+Math.random()*.28);T(s,f*(up?.88:1.08),e,v*.34,{ty:'sawtooth',a:.09+Math.random()*.08,f2:f*(up?1.28:.7),to:m})}N(t,d*.9,900,v*.22,{q:.6,a:.12,to:m})}
/* χειροκρότημα: πολλά μικρά «κλαπ» σε έναν ήχο που φτιάχνεται μία φορά */
function claps(t,d,v){var k=C.sampleRate;if(!CL[k]){var L=k*3,b=C.createBuffer(1,L,k),x=b.getChannelData(0),n=0;while(n<430){var p=Math.random(),at=Math.floor(p*(L-k*.05)),a=(.25+Math.random()*.75)*(p<.06?p/.06:1),r=.0016+Math.random()*.0035,z=0,m=.35+Math.random()*.4;for(var i=0;i<k*.03;i++){z+=m*((Math.random()*2-1)-z);x[at+i]+=z*a*Math.exp(-i/(k*r))}n++}CL[k]=b}
 var s=C.createBufferSource(),q=C.createBiquadFilter(),g=C.createGain();s.buffer=CL[k];q.type='bandpass';q.frequency.value=1500;q.Q.value=.5;g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v*2.2,t+.12);g.gain.setValueAtTime(v*2.2,t+d*.55);g.gain.linearRampToValueAtTime(.0001,t+d);s.connect(q);q.connect(g);g.connect(G);s.start(t,Math.random()*Math.max(0,2.9-d));s.stop(t+d+.02)}
function boom(t,v){T(t,150,.75,v,{f2:42});T(t,520,.34,v*.6,{ty:'triangle',f2:120});N(t,.28,700,v*.7,{ty:'lowpass',f2:140});N(t,.05,2600,v*.35)}
/* τύμπανα που δυναμώνουν για d δευτερόλεπτα */
function roll(t,d,v){for(var x=0,i=0;x<d;x+=.043,i++){var k=.25+.75*x/d;N(t+x,.07,1900+(i%2)*350,v*k*.8,{q:.8});T(t+x,205+(i%2)*18,.07,v*k*.45,{ty:'triangle',f2:150})}}
function arp(t,L,s,v,d,ty){L.forEach(function(f,i){T(t+i*s,f,d,v,{ty:ty||'triangle'});T(t+i*s,f*2,d*.6,v*.25)})}
function chord(t,L,d,v){L.forEach(function(f){brass(t,f,d,v)})}
function fan(t,v){[[523,.12],[523,.12],[523,.12]].forEach(function(x,i){brass(t+i*.13,x[0],x[1],v)});chord(t+.4,[523,659,784],.75,v*.62);T(t+.4,1047,.8,v*.4,{ty:'triangle',a:.02})}
function coin(t,v){T(t,1319,.09,v,{ty:'square',lp:4000});T(t+.07,1760,.32,v,{ty:'square',lp:4200})}
function till(t,v){N(t,.05,2600,v);N(t+.07,.06,1700,v*.8);bell(t+.13,1568,v*.8,.7)}
function buzz(t,d,v,f){f=f||155;T(t,f,d,v*.5,{ty:'sawtooth',lp:1500});T(t,f*1.06,d,v*.5,{ty:'square',lp:1300})}
function meow(t,p,v,d){d=d||.62;var o=C.createOscillator(),o2=C.createOscillator(),q=C.createBiquadFilter(),g=C.createGain();o.type='sawtooth';o2.type='triangle';[o,o2].forEach(function(x){x.frequency.setValueAtTime(430*p,t);x.frequency.linearRampToValueAtTime(760*p,t+d*.32);x.frequency.linearRampToValueAtTime(690*p,t+d*.6);x.frequency.linearRampToValueAtTime(400*p,t+d);x.connect(q)});q.type='bandpass';q.Q.value=2.6;q.frequency.setValueAtTime(650*p,t);q.frequency.linearRampToValueAtTime(1900*p,t+d*.38);q.frequency.linearRampToValueAtTime(800*p,t+d);g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v,t+d*.2);g.gain.setValueAtTime(v,t+d*.6);g.gain.linearRampToValueAtTime(.0001,t+d);q.connect(g);g.connect(G);o.start(t);o2.start(t);o.stop(t+d+.02);o2.stop(t+d+.02)}
function heart(t,v){[0,.19].forEach(function(x,i){T(t+x,130,.16,v*(i?.7:1),{f2:58});T(t+x,390,.06,v*.4,{ty:'triangle',f2:160});N(t+x,.05,420,v*.6,{ty:'lowpass'})})}
function tock(t,v,hi){N(t,.025,hi?3200:2300,v,{q:4});T(t,hi?1500:1100,.035,v*.55,{ty:'triangle'})}
var S={
 tap:function(t){N(t,.025,2600,.09,{q:2});T(t,900,.04,.11,{ty:'triangle',f2:620})},
 pop:function(t){T(t,420,.1,.34,{f2:940});N(t,.02,1800,.08)},
 pick:function(t){T(t,660,.07,.16,{ty:'triangle'});T(t+.055,990,.12,.16,{ty:'triangle'})},
 open:function(t){N(t,.24,500,.16,{f2:2400,a:.05});T(t+.08,523,.09,.17,{ty:'triangle'});T(t+.16,784,.2,.19,{ty:'triangle'})},
 ok:function(t){bell(t,784,.2,.35);bell(t+.09,1175,.24,.75)},
 okb:function(t){arp(t,[784,988,1175,1568],.07,.2,.32);claps(t+.12,1.2,.2)},
 no:function(t){buzz(t,.17,.3,196);buzz(t+.2,.36,.32,147)},
 bad:function(t){[392,370,349].forEach(function(f,i){brass(t+i*.2,f,.2,.24)});brass(t+.6,330,.7,.26,{f2:262});},
 buzz:function(t){buzz(t,.55,.36)},
 end:function(t){bell(t,587,.34,1.1);bell(t+.02,440,.26,1.3);buzz(t,.4,.13,220)},
 tick:function(t){tock(t,.55,1)},
 pass:function(t){N(t,.2,2200,.2,{f2:600,a:.03});T(t,620,.14,.11,{ty:'triangle',f2:380})},
 coin:function(t){coin(t,.13)},
 cash:function(t){till(t,.32);coin(t+.3,.07)},
 bank:function(t){till(t,.3);arp(t+.16,[784,1047,1319],.07,.15,.3)},
 lose:function(t){[659,523,415,330].forEach(function(f,i){T(t+i*.09,f,.16,.18,{ty:'triangle'})});boom(t+.36,.22)},
 win:function(t){fan(t,.3);claps(t+.35,2.2,.34);crowd(t+.45,1.1,.13,1)},
 grand:function(t){roll(t,.7,.26);boom(t+.72,.35);fan(t+.72,.32);arp(t+1.5,[1047,1319,1568,2093],.08,.15,.6);claps(t+.9,2.9,.42);crowd(t+1,1.7,.2,1)},
 claps:function(t){claps(t,1.9,.36)},
 aww:function(t){crowd(t,1.15,.34)},
 yay:function(t){arp(t,[659,784,1047],.07,.2,.26);claps(t+.1,1.5,.3);crowd(t+.05,.7,.13,1)},
 bonus:function(t){arp(t,[784,988,1175,1568,1976],.055,.18,.4);N(t+.2,.5,5200,.07,{a:.1})},
 reveal:function(t){N(t,.45,400,.2,{f2:3800,a:.3});bell(t+.4,988,.25,.8);bell(t+.4,1319,.18,.8)},
 drum:function(t){[0,.13].forEach(function(x){N(t+x,.1,1500,.28);T(t+x,210,.13,.36,{ty:'triangle',f2:120})});boom(t+.28,.3)},
 roll:function(t){roll(t,.96,.4)},
 rolls:function(t){roll(t,1.9,.42)},
 ring:function(t){[0,.95].forEach(function(x){for(var i=0;i<15;i++){T(t+x+i*.04,i%2?1480:1180,.05,.17,{ty:'triangle'})}})},
 boom:function(t){boom(t,.5);brass(t+.03,147,.8,.22,{f2:104})},
 heart:function(t){heart(t,.5)},
 dim:function(t){T(t,392,.9,.22,{ty:'triangle',f2:131,lp:1600});N(t,.6,1300,.12,{f2:220,ty:'lowpass'});brass(t+.05,196,.8,.12,{f2:130})},
 up:function(t){arp(t,[523,659,784,1047,1319],.07,.2,.3)},
 tape:function(t){N(t,.4,2600,.22,{f2:300});T(t,700,.4,.12,{ty:'sawtooth',f2:110,lp:1800})},
 horn:function(t){chord(t,[392,494,587],.2,.2);chord(t+.24,[523,659,784],.65,.22)},
 conch:function(t){brass(t,233,1.2,.3,{f2:262});T(t,466,1.1,.1,{a:.2,f2:524});N(t,1.1,600,.06,{a:.25})},
 torch:function(t){N(t,.7,900,.3,{f2:200,ty:'lowpass',a:.02});N(t+.05,.5,4200,.12,{f2:900})},
 fire:function(t){N(t,.5,300,.26,{f2:1500,a:.2});for(var i=0;i<6;i++)N(t+.1+Math.random()*.5,.02,2600,.18)},
 ding:function(t){bell(t,1319,.24,.6);bell(t+.09,1760,.22,.9)},
 ding3:function(t){bell(t,880,.26,.5);bell(t+.16,698,.24,.5);bell(t+.32,587,.28,1.1)},
 toll:function(t){[0,.75].forEach(function(x){bell(t+x,294,.34,1.5);bell(t+x,440,.13,1.2)})},
 doom:function(t){boom(t,.36);chord(t+.05,[147,175,208],1.25,.2);N(t,1.1,350,.12,{a:.4})},
 stab:function(t){chord(t,[196,233,277],.16,.24);chord(t+.3,[185,220,262],.16,.24);chord(t+.6,[175,208,294],.95,.26);boom(t+.6,.26)},
 rose:function(t){arp(t,[784,988,1175,1480,1568],.1,.14,.7,'sine');N(t+.1,.9,6000,.03,{a:.4})},
 stamp:function(t){boom(t,.3);N(t+.01,.09,1300,.4)},
 type:function(t){N(t,.018,3400,.2,{q:3})},
 dice:function(t){for(var i=0,x=0;i<7;i++){N(t+x,.03,1700+Math.random()*1500,.32*(1-i*.08),{q:3});x+=.05+i*.012}},
 step:function(t){T(t,620,.07,.2,{ty:'triangle',f2:880})},
 fall:function(t){T(t,980,.75,.2,{ty:'triangle',f2:110});boom(t+.72,.42)},
 lift:function(t){N(t,.8,300,.13,{f2:900,a:.3});T(t,180,.8,.12,{ty:'triangle',f2:360});bell(t+.8,1175,.2,.7)},
 catch_:function(t){[330,262,208].forEach(function(f,i){brass(t+i*.13,f,.15,.26)});boom(t+.4,.46);crowd(t+.5,.9,.24)},
 whoosh:function(t){N(t,.34,500,.24,{f2:2800,a:.12})},
 page:function(t){N(t,.16,3200,.13,{f2:1500,a:.03,q:.7})},
 snip:function(t){N(t,.03,4200,.24);N(t+.08,.04,3300,.26)},
 cam:function(t){N(t,.03,3600,.32);N(t+.06,.05,2200,.26);N(t+.02,.35,7000,.05,{a:.02})},
 msg:function(t){T(t,880,.07,.16);T(t+.08,1319,.18,.16)},
 send:function(t){T(t,560,.13,.16,{f2:1180});N(t,.12,2400,.07,{a:.04})},
 like:function(t){arp(t,[988,1319,1760],.06,.13,.3,'sine')},
 match:function(t){arp(t,[659,831,988,1319],.08,.18,.5,'sine');heart(t+.4,.2)},
 mic:function(t){T(t,210,.05,.2,{ty:'triangle'});N(t,.07,900,.2);T(t+.12,2350,.35,.05,{a:.1})},
 crowd:function(t){crowd(t,1.5,.2,1);claps(t,1.8,.24)},
 amp:function(t){[196,294,392].forEach(function(f){T(t,f,1.1,.13,{ty:'sawtooth',lp:2600,lp2:700});T(t,f*1.004,1.1,.09,{ty:'square',lp:2200,lp2:600})})},
 train:function(t){[311,370,466].forEach(function(f){T(t,f,.7,.12,{ty:'sawtooth',lp:1700,a:.04})});for(var i=0;i<6;i++)N(t+.75+i*.13,.06,700,.2*(1-i*.1))},
 plane:function(t){N(t,1.5,300,.26,{f2:1700,a:.7,q:.6});T(t,140,1.4,.08,{ty:'sawtooth',f2:300,lp:900,a:.6})},
 ship:function(t){brass(t,147,1.2,.3);brass(t,185,1.2,.2);N(t+.3,1.2,500,.08,{a:.5})},
 car:function(t){T(t,95,1,.24,{ty:'sawtooth',f2:230,lp:900,a:.08});N(t,.9,380,.1,{a:.2});},
 horn2:function(t){[0,.2].forEach(function(x){T(t+x,415,.14,.15,{ty:'square',lp:1900});T(t+x,523,.14,.15,{ty:'square',lp:1900})})},
 sip:function(t){T(t,300,.12,.15,{f2:620});T(t+.16,340,.12,.15,{f2:700})},
 eat:function(t){[0,.15,.3].forEach(function(x){N(t+x,.07,1500,.26,{f2:700})})},
 sizzle:function(t){N(t,.9,5200,.14,{q:.6,a:.03});N(t,.1,1200,.2)},
 purr:function(t){for(var i=0;i<26;i++)N(t+i*.042,.036,340,.24*(i<13?i/13:(26-i)/13)+.01,{q:1.2})},
 meow:function(t){meow(t,.95+Math.random()*.16,.5)},
 meow2:function(t){meow(t,1.18,.4,.26);meow(t+.3,1.05,.45,.5)},
 /* 24 Κουτιά: όσο πιο μεγάλο το ποσό που κάηκε, τόσο πιο βαρύ */
 dmid:function(t){boom(t,.2);T(t+.02,523,.13,.18,{ty:'triangle'});T(t+.14,440,.24,.18,{ty:'triangle'})},
 dbig:function(t){boom(t,.42);chord(t+.02,[196,233],.55,.2);crowd(t+.14,1.2,.34)},
 dhuge:function(t){boom(t,.56);[392,370,349].forEach(function(f,i){brass(t+i*.24,f,.24,.25)});brass(t+.72,330,1,.28,{f2:247});crowd(t+.18,1.9,.44);boom(t+.74,.4)},
 dmil:function(t){boom(t,.6);T(t,1200,1.1,.16,{ty:'triangle',f2:120});crowd(t+.12,1,.42,1);boom(t+1.05,.6);chord(t+1.05,[131,156,185],1.7,.24);crowd(t+1.25,2.1,.5);[0,.55].forEach(function(x){bell(t+1.6+x,220,.3,1.5)})},
 dlow:function(t){arp(t,[659,784,988,1319],.06,.2,.28);claps(t+.08,1.7,.36);crowd(t+.06,.8,.15,1)},
 dgift:function(t){N(t,.4,1500,.12,{f2:6000,a:.2});arp(t+.05,[784,988,1175,1568,1976,2349],.06,.18,.45)}
};
/* πόσο κρατάει το καθένα, για να μη βγαίνουν πολλά μεγάλα μαζί */
var last={},busy=0;
function go(k,v){var f=S[k];if(!f)return false;var n=Date.now();if(k==='win'&&n-(last.grand||0)<2500)return true;if(last[k]&&n-last[k]<(k==='tap'||k==='type'?30:90))return true;last[k]=n;
 try{var g=C.createGain(),m=G;g.gain.value=(v==null?1:v)*vol*1.5;g.connect(m);G=g;IHOI.b=1;f(C.currentTime+.015);IHOI.b=0;G=m;setTimeout(function(){try{g.disconnect()}catch(e){}},5200)}catch(e){}return true}
function play(k,v){try{if(!S[k]||!ctx())return false;if(C.state==='running')return go(k,v);var t0=Date.now(),p=C.resume();if(p&&p.then)p.then(function(){if(C.state==='running'&&Date.now()-t0<400)go(k,v)},function(){});return true}catch(e){return false}}
/* «Πάτα OK για ήχο»: οι browsers θέλουν ένα πάτημα πριν βγάλουν ήχο. Μεγάλο στην αρχή, μικρό στη γωνία αν ο ήχος χαθεί αργότερα. told(1|0) λέει στο παιχνίδι αν ακούγεται. */
var TVU=/smart-?tv|web0s|webos|tizen(?!.*mobile)|netcast|hbbtv|googletv|android ?tv|bravia|aft[a-z]{1,3}\b|crkey|viera|vidaa|hisense|roku/i.test(navigator.userAgent),B=null;
function ask(told){if(B)return B;var had=0,was=null,st=document.createElement('style');st.textContent='#okSnd{position:fixed;left:50%;bottom:4vh;z-index:99990;transform:translateX(-50%);display:flex;align-items:center;margin:0;background:#ffd23c;color:#1d1033;border:.8vh solid #1d1033;border-radius:4vh;padding:2vh 4.4vh;font:800 5.4vh/1.1 system-ui,sans-serif;box-shadow:0 1.1vh 0 #1d1033;cursor:pointer;white-space:nowrap;width:auto;height:auto;animation:okS 1.3s ease-in-out infinite}#okSnd svg{width:6.6vh;height:6.6vh;margin-right:2vh;flex:none}#okSnd.sm{left:auto;right:1.6vh;bottom:1.6vh;transform:none;font-size:2.8vh;padding:1.2vh 2.4vh;border-width:.6vh;border-radius:2.4vh;box-shadow:0 .7vh 0 #1d1033;animation:none}#okSnd.sm svg{width:3.4vh;height:3.4vh;margin-right:1vh}#okSnd:focus{outline:.8vh solid #ff4f9a;outline-offset:.5vh}#okSnd[hidden]{display:none}@keyframes okS{50%{transform:translateX(-50%) scale(1.06)}}@media(orientation:portrait){#okSnd{font-size:5vw;padding:3vw 5vw;bottom:5vw}#okSnd svg{width:7vw;height:7vw}}@media(prefers-reduced-motion:reduce){#okSnd{animation:none}}';document.head.appendChild(st);
 B=document.createElement('button');B.id='okSnd';B.type='button';B.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="#1d1033" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9.5v5h3.6L12.500 19V5L7.600 9.500z" fill="#1d1033"/><path d="M16 9a4.500 4.500 0 0 1 0 6M18.800 6.300a8.300 8.300 0 0 1 0 11.400"/></svg><span></span>';B.lastChild.textContent=TVU?'Πάτα OK για ήχο':'Κάνε ένα κλικ για ήχο';
 var see=function(){var r=!!C&&C.state==='running';B.hidden=r;if(r===was)return;was=r;if(r){if(!had){had=1;B.className='sm';IHOI.play('up',.8)}}else if(TVU)try{B.focus()}catch(e){}if(told)told(r?1:0)};
 (document.body||document.documentElement).appendChild(B);B.onclick=function(){setTimeout(see,120)};wake();see();setInterval(function(){see();if(!B.hidden&&TVU&&document.activeElement!==B&&!/INPUT|TEXTAREA/.test((document.activeElement||{}).tagName||''))try{B.focus({preventScroll:true})}catch(e){}},700);return B}
window.IHOI={phone:phone,hush:hush,play:play,use:use,ctx:ctx,ask:ask,has:function(k){return!!S[k]},names:Object.keys(S),on:function(){return!!C&&C.state==='running'},vol:function(v){if(v!=null)vol=v;return vol}};
function wake(){try{if(!C)ctx();if(C&&C.state!=='running')C.resume().catch(function(){})}catch(e){}}
['pointerdown','touchend','keydown','click'].forEach(function(e){document.addEventListener(e,wake,{capture:true,passive:true})});
/* όποιο παιχνίδι ανοίξει κανείς στον browser της τηλεόρασης ζητάει το OK μόνο του */
if(TVU&&!/^\/(tv\/|$|saloni\/|geitonia\/)/.test(location.pathname)&&window===window.top){var auto=function(){ask()};if(document.body)auto();else document.addEventListener('DOMContentLoaded',auto)}
})();
