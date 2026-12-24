/* Ξενάγηση: το πιόνι δείχνει τη σελίδα βήμα βήμα, και ο επισκέπτης δοκιμάζει ο ίδιος.
   Βγαίνει μόνη της την πρώτη φορά. Ξαναπαίζει από Μενού, Πώς παίζεται. */
(function(){
const E=i=>document.getElementById(i),calm=()=>matchMedia('(prefers-reduced-motion:reduce)').matches||document.body.classList.contains('calm');
let i=-1,B=null,T=null,raf=0,trying=0,tm=0,lastR='';
/* el: τι φωτίζει · at: πού στην οθόνη το φέρνει · go: τι δοκιμάζει ο ίδιος, και πότε πέτυχε */
const tile=()=>document.querySelector('.tile[data-i="0"] .face')||document.querySelector('.tile .face');
const S=[
 {t:'Καλώς ήρθες!',p:'Είμαι το πιόνι σου. Εδώ έχει παιχνίδια για έναν και για παρέα. Έλα να σου δείξω πώς παίζεις.',big:1,next:'Πάμε!'},
 {el:tile,t:'Κάθε πλακίδιο, ένα παιχνίδι',p:'Πατάς πάνω του και ξεκινάς. Δεν χρειάζεται ούτε εγγραφή ούτε κατέβασμα.'},
 {el:()=>document.querySelector('.say[data-s]'),r:16,t:'Τι είναι αυτό;',p:'Το συννεφάκι σου λέει τι παίζεις, με εικόνες.',go:{sel:()=>document.querySelector('.say[data-s]'),ask:'Πάτα το συννεφάκι',ok:()=>!!E('bub')||E('dlg').open,then(){setTimeout(()=>{if(E('dlg').open)E('dlg').close();try{shut()}catch(e){}step(i+1)},2800)},see:()=>E('bub')||(E('dlg').open?E('dlg'):null)}},
 {el:()=>document.querySelector('#track .slv')||E('slf'),t:'Είστε παρέα;',p:'Το Σαλόνι LIVE παίζεται στην τηλεόραση, με τον καθένα στο κινητό του. Το βρίσκεις πάντα και κάτω αριστερά.'},
 {el:()=>document.querySelector('.hb'),r:30,t:'Κάθε μέρα, οκτώ μικρά',p:'Τα Dailies: γυρνάς τη ροδέλα και παίζεις ό,τι κάτσει. Αύριο έχει άλλα.'},
 {el:()=>E('knd'),t:'Τι όρεξη έχεις;',p:'Μυστήριο, μουσική, μόδα; Διάλεξε είδος και μένουν μόνο αυτά.',go:{sel:()=>E('knd'),ask:'Πάτα όποιο είδος θέλεις',ok:()=>!!F.k,then(){setTimeout(()=>{F=F0();useF();step(i+1)},calm()?700:1700)}}},
 {el:()=>E('die'),r:26,t:'Δεν αποφασίζεις;',p:'Άσ’ το στην τύχη. Εγώ θα τρέξω ως εκεί που θα πει το ζάρι.',go:{sel:()=>E('die'),ask:'Ρίξε το ζάρι',ok:()=>busy||!E('play').hidden,then(){hide(1);const w=setInterval(()=>{if(busy||E('play').hidden)return;clearInterval(w);setTimeout(()=>{E('play').hidden=true;step(i+1)},1500)},150)}}},
 {el:()=>document.body.dataset.th==='city'?E('ora'):null,r:99,t:'Η πόλη αλλάζει ώρα',p:'Ξημερώνει και νυχτώνει μαζί με τον ήλιο έξω.',go:{sel:()=>E('ora'),ask:'Πάτα τη μπάλα να κυλήσει',ok:()=>E('ora').classList.contains('go')||E('ora').dataset.tw==='1',then(){setTimeout(()=>step(i+1),calm()?700:1700)}}},
 {el:()=>E('mb'),t:'Όλα τα άλλα είναι εδώ',p:'Οδηγίες για κάθε παιχνίδι, τρόπαια, αγαπημένα, και ρούχα για μένα.'},
 {t:'Αυτό ήταν!',p:'Αν ξεχάσεις κάτι, πάτα το «?» πάνω πάνω. Τι παίζουμε πρώτα;',big:1,end:1}];
const steps=()=>S.filter(s=>!s.el||s.el());
let L=[];
function build(){if(T)return;T=document.createElement('div');T.id='tour';T.innerHTML='<div id="tH"></div><div id="tB" tabindex="-1" role="dialog" aria-modal="true" aria-labelledby="tT" aria-describedby="tP"><i id="tW" aria-hidden="true"></i><div id="tD" aria-hidden="true"></div><h2 id="tT"></h2><p id="tP"></p><b id="tA"></b><div id="tN"></div></div>';document.body.append(T);
 document.documentElement.classList.add('tour');addEventListener('keydown',key,true);document.addEventListener('click',gate,true);addEventListener('wheel',stop,{passive:false});addEventListener('touchmove',stop,{passive:false});loop()}
const stop=e=>{if(T&&!(e.target.closest&&e.target.closest('dialog,#bub')))e.preventDefault()};
const key=e=>{if(e.key==='Escape'){e.preventDefault();e.stopPropagation();done()}};
/* όσο τρέχει, πατιούνται μόνο τα κουμπιά της και αυτό που ζητάει να δοκιμάσεις */
const gate=e=>{if(!T||T.contains(e.target))return;const g=L[i]&&L[i].go,t=trying&&g&&g.sel();if(t&&t.contains(e.target))return;e.preventDefault();e.stopPropagation()};
function hide(v){T.classList.toggle('off',!!v)}
function step(n){clearInterval(tm);L=L.length?L:steps();if(n>=L.length)return done();i=n;const s=L[i],b=E('tB');trying=0;hide(0);T.className=s.big?'tbig':'';
 E('tW').innerHTML=pawnSvg();E('tT').textContent=s.t;E('tP').textContent=s.p;E('tA').textContent=s.go?s.go.ask:'';E('tD').innerHTML=L.map((_,k)=>`<u class="${k<=i?'on':''}"></u>`).join('');
 E('tN').style.display='';E('tN').innerHTML=s.end?'<button class="y" data-k="solo">Παίζω μόνος μου</button><button class="y p" data-k="team">Είμαστε παρέα</button><button class="s" data-k="x">Κοιτάω πρώτα</button>':`<button class="s" data-k="x">Παράλειψη</button><button class="y${s.go?' q':''}" data-k="n">${s.next||(s.go?'Άσ’ το, επόμενο':'Επόμενο')}</button>`;
 E('tN').querySelectorAll('button').forEach(x=>x.onclick=()=>{const k=x.dataset.k;if(k==='n')step(i+1);else{done();if(k==='solo')quiz({w:'solo'},1);if(k==='team')location.href='saloni/'}});
 b.classList.remove('in');void b.offsetWidth;b.classList.add('in');const w=E('tW');w.classList.remove('jump');void w.offsetWidth;w.classList.add('jump');
 const el=s.el&&s.el();if(el){const r=el.getBoundingClientRect(),fx=getComputedStyle(el).position==='fixed'||el.closest('#slf,.drd-fl');if(!fx)scrollTo({top:Math.max(0,r.top+scrollY-Math.max(70,(innerHeight-r.height)*(s.go?.3:.28))),behavior:calm()?'auto':'smooth'})}else if(i===0)scrollTo(0,0);
 lastR='';b.focus({preventScroll:true});
 if(s.go){if(el)el.dataset.tw='';trying=1;try{hush(0)}catch(e){}const N=i;tm=setInterval(()=>{if(i!==N)return clearInterval(tm);if(!s.go.ok())return;clearInterval(tm);trying=0;E('tA').textContent='Τέλεια!';E('tN').style.display='none';T.classList.add('won');s.go.then()},90);}}
/* η τρύπα και το συννεφάκι ακολουθούν ό,τι δείχνουν, και στην κύλιση */
function loop(){if(!T)return;raf=requestAnimationFrame(loop);const s=L[i];if(!s)return;const g=s.go&&T.classList.contains('won')&&s.go.see&&s.go.see(),el=g||(s.el&&s.el()),H=E('tH'),b=E('tB'),W=innerWidth,Hh=innerHeight;let k;
 if(!el){k='c'+W+Hh+b.offsetHeight;if(k===lastR)return;lastR=k;H.style.cssText='left:50%;top:50%;width:0;height:0;border-width:0';b.style.cssText=`left:${(W-b.offsetWidth)/2}px;top:${Math.max(60,(Hh-b.offsetHeight)/2)}px`;b.dataset.p='';return}
 const r=el.getBoundingClientRect(),m=g?0:8;k=[r.left,r.top,r.width,r.height,W,Hh,b.offsetHeight].map(Math.round).join();if(k===lastR)return;lastR=k;
 H.style.cssText=`left:${Math.max(3,r.left-m)}px;top:${r.top-m}px;width:${Math.min(W-6-Math.max(0,r.left-m),r.width+2*m)}px;height:${r.height+2*m}px;border-radius:${s.r||24}px`;
 const bh=b.offsetHeight,bw=b.offsetWidth,dn=r.bottom+m+64,up=r.top-m-bh-20,below=dn+bh<Hh-8||up<56,x=Math.max(10,Math.min(W-bw-10,r.left+r.width/2-bw/2));
 b.style.cssText=`${g?'visibility:hidden;':''}left:${x}px;top:${below?Math.min(Hh-bh-10,dn):up}px`;b.dataset.p=below?'d':'u';T.classList.toggle('lf',r.left+r.width/2-x>bw-110);b.style.setProperty('--ax',Math.max(26,Math.min(bw-26,r.left+r.width/2-x))+'px')}
function done(){if(!T)return;clearInterval(tm);cancelAnimationFrame(raf);T.remove();T=null;L=[];i=-1;trying=0;document.documentElement.classList.remove('tour');removeEventListener('keydown',key,true);document.removeEventListener('click',gate,true);removeEventListener('wheel',stop);removeEventListener('touchmove',stop);try{set('seira-tour','1');E('play').hidden=true;hush(500)}catch(e){}scrollTo({top:0,behavior:calm()?'auto':'smooth'})}
window.TOUR={go(){if(T||!D||!D.games.length)return;if(E('dlg').open)E('dlg').close();if(nF()||F.k){F=F0();useF()}L=[];build();step(0)},
 auto(){const q=/[?&]xenagisi/.test(location.search);if(!q&&(/^#m=/.test(location.hash)||!FIRST||get('seira-tour')||(window.TVB&&TVB.isTV)||/smart-?tv|web0s|webos|tizen(?!.*mobile)|hbbtv|googletv|android ?tv|bravia|vidaa/i.test(navigator.userAgent)))return;setTimeout(()=>TOUR.go(),900)}};
})();
