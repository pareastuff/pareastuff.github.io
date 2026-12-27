/* Drag Race · υπολογιστής: σκηνή δίπλα στις επιλογές, λωρίδα κατάστασης, πλήκτρα. Δεν αλλάζει κανόνες ούτε save. */
(()=>{const H=document.documentElement,MQ=matchMedia('(hover:hover) and (pointer:fine) and (min-width:1000px) and (min-height:520px)');
const pc=()=>MQ.matches,Z=()=>window.BIGZ||1;let q=0;
const OVS='.uic,.tippop,.sh22,.sheet,.crowning,#fr23,.intro90';
const vis=e=>!e.disabled&&e.getClientRects().length>0;
const over=()=>[...document.querySelectorAll(OVS)].filter(e=>vis(e)&&getComputedStyle(e).pointerEvents!=='none').pop();
const opts=()=>{const o=over();if(o)return[];const a=$('app');return[...a.querySelectorAll('.op22 .opt,.op22 button')].filter((e,i,l)=>vis(e)&&l.indexOf(e)===i).slice(0,9)};
/* η σκηνή έχει σταθερό ύψος: μόνο οι φιγούρες μεγαλώνουν */
const stage=()=>{const a=$('app'),st=a&&a.querySelector(':scope>.st22'),n=st&&st.querySelector('.in22');a&&a.style.removeProperty('--drtop');if(!st)return;
 const W=st.clientWidth,HH=st.clientHeight,top=st.querySelector('.eprog')?100:st.querySelector('.sbar')?66:30;
 if(n)n.style.transform=`translateX(-50%) scale(${Math.min(W/390*1.05,(HH-top)/(st.dataset.h||330)).toFixed(3)})`;
 /* λίγο κείμενο: πιο κοντά στη μέση */
 a.style.minHeight='0';const free=innerHeight/Z()-a.offsetHeight;a.style.minHeight='';a.style.setProperty('--drtop',Math.round(8+Math.max(0,free)*.36)+'px')};
const room=()=>{const r=document.querySelector('#app>.rm22'),i=r&&r.querySelector('.ri22');if(!i)return;const W=r.clientWidth,h=r.clientHeight,k=Math.max(W/390,h/426);i.style.transform=`translate(${Math.round((W-390*k)/2)}px,${Math.round(Math.min(0,(h-426*k)/2))}px) scale(${k.toFixed(3)})`};
const strip=()=>{let e=$('drstrip');const st=document.querySelector('#app>.st22'),me=st&&G&&G.season&&G.season.cast&&meQ();if(!me){e&&e.classList.remove('on');return}
 if(!e){e=document.createElement('div');e.id='drstrip';document.body.append(e)}
 const c=G.season.cur||{},b=(n,v)=>`<div class="br"><span>${n}<em style="font-style:normal">${Math.round(v)}</em></span><i><u style="width:${Math.max(0,Math.min(100,v))}%"></u></i></div>`;
 const h=`<div><b>${esc(me.name)}</b><small>${G.season.cast.filter(x=>x.alive).length} queens μένουν</small></div>${b('Confidence',me.conf??55)}${b('Ενέργεια',me.en??100)}${c.theme?`<div><small>Runway</small><b>${esc(c.theme[0])}</b></div>`:''}<div><small>Λεφτά</small><b>${fmt(G.me.money)}€</b></div>`;
 if(e._h!==h){e._h=h;e.innerHTML=h}e.classList.add('on')};
const paint=()=>{q=0;const on=pc();if(H.classList.contains('drp')!==on){H.classList.toggle('drp',on);if(!on){const e=$('drstrip');e&&e.classList.remove('on');document.querySelectorAll('[data-pk]').forEach(x=>x.removeAttribute('data-pk'));typeof fitS22==='function'&&fitS22();typeof fitR22==='function'&&document.querySelector('.rm22')&&fitR22();return}}
 if(!on)return;const L=opts();document.querySelectorAll('#app [data-pk]').forEach(x=>L.includes(x)||x.removeAttribute('data-pk'));L.forEach((x,i)=>x.dataset.pk!==String(i+1)&&(x.dataset.pk=i+1));
 document.querySelectorAll('#bnav button').forEach((x,i)=>x.dataset.pk=i+1);strip();stage();room()};
const ask=()=>{if(!q)q=requestAnimationFrame(paint)};
new MutationObserver(ask).observe(document.body,{childList:true,subtree:true});
addEventListener('resize',()=>setTimeout(ask,0));MQ.addEventListener('change',ask);
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(ask);
if(pc())H.classList.add('drp');ask();
const hit=e=>{if(e){e.click();return 1}return 0};
const CLOSE=/^(✕|×|Κλείσιμο|Άκυρο|Όχι|Πίσω|ΟΚ|OK)/;
const main=r=>{const b=[...r.querySelectorAll('button')].filter(vis);return b.find(x=>x.matches('.pri,.bigcta'))||b.find(x=>x.matches('.gold:not(.au22b)'))||(b.length===1?b[0]:null)};
addEventListener('keydown',e=>{if(!pc()||e.repeat||e.ctrlKey||e.metaKey||e.altKey||e.defaultPrevented)return;const t=e.target;if(t.matches&&t.matches('input:not([type=range]):not([type=checkbox]),textarea,select')){return}
 const o=over(),a=$('app'),k=e.code;let done=0;
 const tr=document.querySelector('.tr23:not(.out)');if(tr){if(/^(Enter|NumpadEnter|Space)$/.test(k)){tr.click();e.preventDefault()}return}
 if(k==='Escape'){if(o&&!o.matches('#fr23,.crowning,.intro90')){const b=[...o.querySelectorAll('button')].filter(vis).find(x=>CLOSE.test(x.textContent.trim()));done=b?hit(b):(o.click(),1)}}
 else if(k==='Enter'||k==='NumpadEnter'||k==='Space'){if(t!==document.body&&t.closest&&t.closest('button,a,[onclick],summary'))return;if(o)done=hit(main(o));else{const L=opts();done=hit(L.length===1&&!a.querySelector('.b.pri')?L[0]:main(a))}}
 else if(o)return;
 else if(/^(Digit|Numpad)[1-9]$/.test(k)){const n=+k.slice(-1)-1,L=opts();done=L.length?hit(L[n]):hit(document.querySelectorAll('#bnav button')[n])}
 else if(k==='ArrowLeft'||k==='ArrowRight'){if(t.matches&&t.matches('input'))return;const r=k==='ArrowRight',p=a.querySelectorAll('.pg22 button,.pgo22 button,.hnav');if(p.length>=2)done=hit([p[0],p[p.length-1]][+r])}
 else if(k==='KeyI')done=hit(a.querySelector('.mr22'));
 if(done)e.preventDefault()})})();
