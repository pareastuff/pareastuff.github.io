/* Το Σουξέ στον υπολογιστή: καρτέλες στο πλάι, δεξιά στήλη με λεφτά, καλλιτέχνες και chart, πλήκτρα.
   Φορτώνει μετά το stay.js και πριν το site.js. Δεν γράφει τίποτα στην καριέρα: μόνο διαβάζει. Εμφάνιση στο pc.css. */
'use strict';
{const Q=matchMedia('(hover:hover) and (pointer:fine) and (min-width:1000px)'),B=document.body,
side=document.createElement('aside'),rail=document.createElement('aside');side.className='pcs';rail.className='pcr_';rail.setAttribute('aria-label','Με μια ματιά');B.append(side,rail);
const top_=()=>U.st[U.st.length-1],
money=()=>{const q=(S.cq&&S.cq.length?S.cq:[S.cash]).slice(-16),d=q.length>1?q[q.length-1]-q[q.length-2]:0;return`<section><h2>Ταμείο</h2><button class="mny" data-a="go|mon"><b class="big ${S.cash<0?'neg':''}">${eurS(S.cash)}</b><small>${d?`<b class="${d<0?'neg':'pos'}">${d>0?'+':''}${eurS(d)}</b> την τελευταία εβδομάδα`:'Καμία αλλαγή την τελευταία εβδομάδα'}</small>${q.length>2?spk(q,270,46,d<0?'#a3261d':'#17694a'):''}</button></section>`},
arts=()=>{const M=mine();if(!M.length)return'';const L=M.slice().sort((a,b)=>AR[b].fg-AR[a].fg).slice(0,5);return`<section><h2>Οι δικοί μου${M.length>5?`<button data-a="tab|ar">Και οι ${M.length}</button>`:''}</h2>${L.map(i=>{const s=acS(i);return`<button class="q" data-a="go|art|${i}">${fc(i)}<span class="mn"><b>${esx(AR[i].n)}</b><small>${s[0]}</small></span></button>`}).join('')}</section>`},
chart=()=>{const R=S.ch.g.map((r,i)=>[i+1,r,xT(r[0])]).filter(x=>x[2]),L=R.slice(0,5);
 /* τα δικά σου που είναι πιο κάτω φαίνονται κι αυτά */
 R.slice(5).filter(x=>x[2].me).slice(0,3).forEach(x=>L.push(x));if(!L.length)return'';
 return`<section><h2>Ελλάδα, singles<button data-a="tab|ct">Όλο</button></h2>${L.map(([n,r,x])=>`<button class="q ${x.me?'me':''}" data-a="${x.me&&x.s?'go|song|'+x.s.id:x.a?'go|art|'+x.a:'tab|ct'}"><span class="p">${n}</span><span class="mn"><b>${esx(x.t)}</b><small>${esx(x.n||(AR[x.a]||{}).n||'')}</small></span><span class="n">${num(r[1])}</span></button>`).join('')}</section>`};
const key=(e,k)=>{if(!e||e.querySelector('kbd'))return;const x=document.createElement('kbd');x.textContent=k;x.setAttribute('aria-hidden','true');e.append(x)};
function pc(){const on=Q.matches,t=top_(),nav=!!S&&!!$('#app .foot nav'),l=B.classList;
 l.toggle('pc',on);l.toggle('pcn',on&&nav);l.toggle('pcf',on&&!!S&&!nav&&l.contains('l23'));l.toggle('pcx',on&&!!S&&!nav&&!l.contains('l23')&&!!t&&/^(eu|cer$)/.test(t.v));l.toggle('pcr',on&&nav&&innerWidth>=1260);l.toggle('pcm',on&&!S&&(!t||t.v==='menu'));l.toggle('pcw',on&&!S&&!!t&&t.v!=='menu');
 B.dataset.v=on&&t?t.v:'';
 if(on&&nav&&!t&&U.tab==='of'){const w=$('#app>.top+div>svg>path'),c=w&&w.getAttribute('fill');if(c){B.style.setProperty('--fl',c);B.style.setProperty('--fl2',mixc(c,'#000000',.2))}}
 if(!on||!S){side.innerHTML=rail.innerHTML='';return}
 side.innerHTML=`<div class="bn">${lgV(mtA({lg:S.lab.lg,c:S.lab.c}),52)}<b>${esx(S.lab.n)}</b></div><p>Οι καρτέλες γυρίζουν όταν τελειώσεις εδώ. Με το Esc πας πίσω.</p>`;
 if(!nav){rail.innerHTML='';return}
 document.querySelectorAll('.foot nav button').forEach((b,i)=>key(b,i+1));key($('.foot [data-a="wk"]'),'N');key($('.foot [data-a="mo"]'),'M');
 const y=rail.scrollTop,r=!t;rail.innerHTML=(r&&U.tab==='co'?'':money())+(r&&U.tab==='ar'?'':arts())+(r&&U.tab==='ct'?'':chart());rail.scrollTop=y}
const f=draw;draw=k=>{f(k);pc()};
Q.addEventListener('change',pc);addEventListener('resize',pc);
/* πλήκτρα: πατάνε το ίδιο κουμπί που βλέπεις. Με τη θέση του πλήκτρου, ώστε να δουλεύουν και σε ελληνικά και σε αγγλικά */
document.addEventListener('keydown',e=>{if(!B.classList.contains('pc')||!S||e.repeat||e.ctrlKey||e.metaKey||e.altKey||e.defaultPrevented)return;
 if(/^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName)||e.target.isContentEditable||$('.tr14')||$('.msg9.bl')||$('[aria-modal="true"]'))return;
 const d=/^(?:Digit|Numpad)([1-6])$/.exec(e.code);let b;
 if(d)b=document.querySelectorAll('.foot nav button')[d[1]-1];
 else if(e.code==='KeyN')b=$('.foot [data-a="wk"]');
 else if(e.code==='KeyM')b=$('.foot [data-a="mo"]');
 else if(e.key==='Escape')b=$('#app [data-a="back"]');
 if(b&&!b.disabled){e.preventDefault();b.click()}});
pc()}
