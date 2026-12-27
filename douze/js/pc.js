/* From Demo to Douze στον υπολογιστή: καρτέλες στο πλάι, δεξιά στήλη με ταμείο, τραγούδι και ιστορικό, πλήκτρα.
   Φορτώνει μετά το game.js. Δεν γράφει τίποτα στην καριέρα: διαβάζει από το window.__t, και αν λείπει μένουν μόνο οι καρτέλες. Εμφάνιση στο pc.css. */
(()=>{'use strict';
const Q=matchMedia('(hover:hover) and (pointer:fine) and (min-width:1000px)'),R=document.documentElement,q=s=>document.querySelector(s),app=q('#app'),nav=q('#nav'),dlg=q('#sheet');
if(!app||!nav)return;
const L=document.createElement('aside'),K=document.createElement('aside');L.id='dzl';K.id='dzk';L.setAttribute('aria-hidden','true');K.setAttribute('aria-label','Με μια ματιά');document.body.append(L,K);
const esc=t=>String(t==null?'':t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'})[c]),G=()=>window.__t,
safe=(f,d='')=>{try{const x=f();return x==null?d:x}catch(e){return d}},flag=c=>c&&c.length===2?[...c].map(x=>String.fromCodePoint(127397+x.toUpperCase().charCodeAt(0))).join(''):'';
const SC=[['hook','Ρεφρέν'],['composition','Μελωδία'],['lyrics','Στίχοι'],['production','Παραγωγή'],['staging','Σκηνή']];
function left(t,S){const st=[...app.querySelectorAll('.tb .prog li')];
 return`<div class="zme"><i>${flag(S.c)}</i><span><b>${esc(safe(()=>t.CN[S.c],S.c))}</b><small>Σεζόν ${S.year}</small></span></div>${st.length>1?`<ol>${st.map(l=>{const s=l.querySelector('.tby'),n=s?l.textContent.replace(s.textContent,''):l.textContent;return`<li class="${l.className}">${esc(n.trim())}</li>`}).join('')}</ol>`:''}`}
function right(t,S){let h='';
 /* τα λεφτά βγαίνουν από το κουμπί της πάνω μπάρας, για να λένε πάντα το ίδιο: ταμείο, εθνικός τελικός ή διοργάνωση */
 const m=app.querySelector('.tb .pill');if(m){const v=m.querySelector('strong'),w=v?v.textContent.trim():'',n=v?m.textContent.replace(v.textContent,'').trim():'';if(w)h+=`<section class="zmon"><button data-a="${esc(m.dataset.a||'bills')}"><h2>${esc(n||'Ταμείο')}</h2><strong class="${/^[-−]|€[-−]/.test(w)?'neg':''}">${esc(w)}</strong><small>Πάτα για να δεις πού πάνε</small></button></section>`}
 if(S.pick)h+=safe(()=>{const s=t.mine(),a=t.art(s.artist);return`<section><h2>Το τραγούδι μας</h2><div class="zsg">${t.face(a)}<span><b>${esc(s.title)}</b><small>${esc(a.name)}</small></span></div><dl>${SC.filter(([k])=>s.scores[k]!=null).map(([k,n])=>{const v=Math.round(s.scores[k]);return`<div><dt>${n}</dt><dd class="zbr"><i style="width:${Math.max(0,Math.min(100,v))}%"></i></dd><dd>${v}</dd></div>`}).join('')}</dl></section>`});
 const H=(S.hist||[]).filter(x=>x&&x.y).slice(-5).reverse();
 if(H.length)h+=`<section><h2>Οι χρονιές μας</h2><ul class="zhs">${H.map(x=>`<li><b>${x.y}</b><span>${esc(x.t||'')}<small>${esc(x.a||'')}</small></span><em class="${x.f?'':'x'}">${x.f?x.p+'η':'Ημ.'}</em></li>`).join('')}</ul></section>`;
 const N=(S.nl||[]).filter(x=>x.y===S.year).slice(-4).reverse();
 if(N.length)h+=`<section><h2>Τελευταία νέα</h2><ul class="znw">${N.map(x=>`<li>${esc(x.t)}</li>`).join('')}</ul></section>`;
 return h}
let was='';
function pc(){const on=Q.matches,t=G(),S=t&&t.S,start=document.body.classList.contains('start'),n=on&&!nav.hidden&&!start,c=R.classList;
 const r=n&&S?safe(()=>right(t,S)):'';
 c.toggle('dzp',on);c.toggle('dzn',n);c.toggle('dzr',n&&!!r&&innerWidth>=1260&&!document.body.classList.contains('s3pg'));c.toggle('dzs',on&&start);c.toggle('dzv',on&&!n&&!start);
 if(!n){L.innerHTML=K.innerHTML=was='';nav.querySelectorAll('kbd').forEach(k=>k.remove());return}
 L.innerHTML=S?safe(()=>left(t,S)):'';if(r!==was){const y=K.scrollTop;K.innerHTML=was=r;K.scrollTop=y}
 let i=0;nav.querySelectorAll('button').forEach(b=>{let k=b.querySelector('kbd');if(b.hidden){if(k)k.remove();return}if(!k){k=document.createElement('kbd');k.setAttribute('aria-hidden','true');b.append(k)}k.textContent=++i})}
let w=0;const soon=()=>{if(!w){w=1;queueMicrotask(()=>{w=0;pc()})}};
const O=new MutationObserver(soon);O.observe(app,{childList:true});O.observe(nav,{attributes:true,attributeFilter:['hidden']});O.observe(document.body,{attributes:true,attributeFilter:['class']});
Q.addEventListener('change',pc);addEventListener('resize',soon);
/* πλήκτρα: πατάνε το ίδιο κουμπί που βλέπεις. Το Esc κλείνει ήδη μόνο του τα παράθυρα */
document.addEventListener('keydown',e=>{if(!R.classList.contains('dzp')||e.repeat||e.ctrlKey||e.metaKey||e.altKey||e.defaultPrevented)return;const T=e.target;
 if(/^(INPUT|TEXTAREA|SELECT)$/.test(T.tagName)||T.isContentEditable||q('dialog[open]'))return;
 const d=/^(?:Digit|Numpad)([1-6])$/.exec(e.code);let b;
 if(d&&R.classList.contains('dzn'))b=[...nav.querySelectorAll('button:not([hidden])')][d[1]-1];
 else if(e.key==='Enter'&&(T===document.body||T===R))b=q('#app>.cta .b.go');
 if(b&&!b.disabled&&b.offsetParent!==null){e.preventDefault();b.click()}});
pc()})();
