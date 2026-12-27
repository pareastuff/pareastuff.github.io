/* Η εμφάνιση της τηλεόρασης και στο κινητό. Δείγμα: μόνο ο Αδύναμος Κρίκος.
   Το παιχνίδι μένει όπως είναι: εδώ μπαίνουν μόνο σκηνικό, αφίσα και εικόνες γύρω από τα ίδια κουμπιά. */
(function(){
const K='#1d1033';
const N=(n,g)=>Array.from({length:n},(_,i)=>g(i)).join('');
const beam=(x,t,w,o)=>`<path d="M${x-12}-10H${x+12}L${t+w} 760H${t-w}Z" fill="#9db8ff" opacity="${o}"/>`;
const chain=(x,m)=>N(17,i=>`<g transform="translate(${x} ${-10+i*54}) rotate(${i%2?0:90})">${i%2?`<rect x="-10" y="-38" width="20" height="76" rx="10" fill="#dfe8f5" stroke="${K}" stroke-width="5"/>`:`<ellipse rx="35" ry="20" fill="none" stroke="${K}" stroke-width="19"/><ellipse rx="35" ry="20" fill="none" stroke="${m}" stroke-width="10"/>`}</g>`);
const SC=`<svg viewBox="0 0 390 844" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="390" height="844" fill="#101a45"/>${beam(70,150,90,.2)+beam(195,195,120,.18)+beam(320,240,90,.2)}<ellipse cx="195" cy="852" rx="330" ry="110" fill="#0a1030" stroke="${K}" stroke-width="6"/><ellipse cx="195" cy="838" rx="310" ry="92" fill="#22356f"/>${chain(0,'#dfe8f5')+chain(390,'#aebcd6')}</svg>`;
const TILE=`<svg viewBox="0 0 100 100" aria-hidden="true"><g transform="rotate(-6 50 50)"><rect x="5" y="9" width="90" height="90" rx="24" fill="${K}"/><rect x="5" y="3" width="90" height="90" rx="24" fill="#e2b64c" stroke="${K}" stroke-width="5"/><g transform="translate(18 16) scale(1.333)"><path d="M20 28l-6 6a7 7 0 0 1-10-10l8-8a7 7 0 0 1 10 0" fill="none" stroke="#ffd23f" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><path d="M28 20l6-6a7 7 0 0 1 10 10l-8 8a7 7 0 0 1-10 0" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></g></g></svg>`;
const $=i=>document.getElementById(i),TV=/[?&]tv=/.test(location.search),wl=()=>{const c=document.body.classList;return!TV&&c.contains('wl')&&!c.contains('pcm')};
let art=0;const js=u=>new Promise((ok,no)=>{const e=document.createElement('script');e.src=u;e.onload=ok;e.onerror=no;document.head.append(e)});
function need(){if(art)return;art=1;(window.ART?Promise.resolve():js('../saloni/art.js')).then(()=>js('../saloni/art2.js')).then(()=>js('../saloni/retire.js')).then(()=>{const h=$('kxP');if(h)h.querySelector('.kxh').innerHTML='<svg viewBox="-150 -570 300 400" aria-hidden="true">'+ART.DEFS+ART.paris(true)+'</svg>'}).catch(()=>{})}
/* οδηγίες: τέσσερις εικόνες με δυο λόγια· οι αναλυτικές ανοίγουν με ένα πάτημα */
const HOW=[['Αλυσίδα','Κάθε σωστή ανεβαίνει, ένα λάθος τη σπάει'],['«Τράπεζα!»','Πες το πριν την ερώτηση και σώσε τους πόντους'],['Ψηφοφορία','Κρυφά: ποιος φεύγει;'],['Τελικός','Οι δύο τελευταίοι. Ένας τα παίρνει όλα']];
const EMO=/^((?:[\u2139-\u3299]|[\ud83c-\ud83e][\udc00-\udfff])[\ufe0f\u200d]*2?)\s*(.*)$/;
const LAB=[[/^Χρόνος/,'Χρόνος'],[/^Αλυσίδα/,'Σκαλιά'],[/^Πόσοι φεύγουν/,'Φεύγουν'],[/^Ερωτήσεις τελ/,'Ερωτήσεις τελικού'],[/Διπλοί/,'Διπλοί στο τέλος'],[/^Εφέ/,'Ήχοι']];
function paint(){const b=document.body;if(!wl()){if(b.classList.contains('kx')){b.classList.remove('kx');b.removeAttribute('data-kx')}return}
  b.classList.add('kx');if(!$('kxW')){const d=document.createElement('div');d.id='kxW';d.innerHTML=SC;b.insertBefore(d,b.firstChild)}
  const st=S.phase==='setup'?'setup':S.wl?S.wl.st:'';if(b.dataset.kx!==st)b.dataset.kx=st;
  if(!$('kxP')){const d=document.createElement('div');d.id='kxP';d.innerHTML=`<i class="kxi">${TILE}</i><b>Ο πιο αδύναμος<br>κρίκος</b><span class="kxh"></span>`;const s=$('setup');s.parentNode.insertBefore(d,s)}
  need();
  document.querySelectorAll('#wl .orh>span:not(.kxd)').forEach(s=>{s.classList.add('kxd');const m=s.textContent.trim().match(EMO);if(!m)return;const l=LAB.find(x=>x[0].test(m[2]));s.parentNode.setAttribute('aria-label',m[2]+': '+s.nextSibling.textContent);s.innerHTML='<i></i><em></em>';s.firstChild.textContent=m[1];s.lastChild.textContent=l?l[1]:m[2]});
  const L=document.querySelector('#wl .wlh+.wlst');
  if(st==='cfg'&&L&&!L.dataset.kd){L.dataset.kd=1;L.className='kxf';L.innerHTML=S.p.map((p,i)=>`<span>${faceAny(p.n,i,46)}<u>${esc(p.n)}</u></span>`).join('')}
  if(st==='rintro'){const c=document.querySelector('#wl .wlcard');if(c&&!c.querySelector('.kxr')){const W=S.wl,n=wlOutN(W.alive.length),d=document.createElement('div');d.className='kxr';d.innerHTML=`<span><i>⏱️</i><b>${wlClock(wlTime(W.r))}</b>χρόνος</span><span><i>💰</i><b>${W.tot}</b>ταμείο</span><span><i>👋</i><b>${n}</b>${n>1?'φεύγουν':'φεύγει'}</span>`;c.insertBefore(d,$('wlGo'));
     const t=document.createElement('div');t.className='kxt';t.innerHTML=W.cfg.host===0?'<i>📱</i>Το κινητό το κρατάει ο προηγούμενος':'<i>🎙️</i>Διάβασε δυνατά και πάτα ✅ ή ❌';c.insertBefore(t,$('wlGo'))}}
  const h=document.querySelector('#ov2.show .how:not(.kxd)');if(h&&/Αδύναμος κρίκος/.test(h.parentNode.textContent)){h.classList.add('kxd');const I=[...h.children].map(x=>x.querySelector('i').textContent),g=document.createElement('div');g.className='kxhow';g.innerHTML=HOW.map((x,i)=>`<div><i>${I[i]}</i><b>${x[0]}</b><span>${x[1]}</span></div>`).join('');const d=document.createElement('details');d.innerHTML='<summary>Αναλυτικά</summary>';h.before(g,d);d.append(h);const q=h.closest('.panel').querySelector('h2');if(q)q.textContent='Πώς παίζεται'}
}
let q=0;const go=()=>{if(q)return;q=requestAnimationFrame(()=>{q=0;try{paint()}catch(e){console.error(e)}})};
new MutationObserver(go).observe(document.body,{attributes:true,attributeFilter:['class']});
['wl','setup','ov2'].forEach(i=>{const e=$(i);if(e)new MutationObserver(go).observe(e,{childList:true,subtree:true,attributes:true,attributeFilter:['class']})});go();
})();
