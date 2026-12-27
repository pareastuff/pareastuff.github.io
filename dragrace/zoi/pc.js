/* Drag Life · υπολογιστής: όλο το παράθυρο, η queen δεξιά, πλήκτρα. Δεν αλλάζει κανόνες ούτε save. */
(()=>{const H=document.documentElement,MQ=matchMedia('(hover:hover) and (pointer:fine) and (min-width:1000px) and (min-height:520px)');
const pc=()=>MQ.matches;let q=0,FC=['',''];
const vis=e=>e&&!e.disabled&&e.getClientRects().length>0;
const rail=document.createElement('aside');rail.id='dlr';rail.setAttribute('aria-label','Η queen σου');$('app').insertBefore(rail,$('mb'));
const pic=()=>{const d=!!(L.on&&L.on.dress),k=JSON.stringify([L.id,L.face,L.on,L.mk,mkSt(),d]);if(FC[0]!==k){const s=d?queenS(L):boyS(L);FC=[k,fig(s)]}return FC[1]};
/* όπου υπάρχει ήδη μεγάλη φιγούρα ή καθρέφτης, η δεξιά στήλη κρύβεται για να έχει χώρο το παιχνίδι */
const wants=()=>!!L&&!U.menu&&!$('nav').hidden&&!!L.dn&&!$('v').querySelector('.fxv,.mrr,.mrr2,.room:not(.sm),.stk');
const side=()=>{const on=wants();H.classList.toggle('dlrl',on);if(!on)return;const lv=lvOf(),a=lv>=10?null:LV[lv],b=LV[lv-1][1],p=a?Math.max(0,Math.min(100,(L.nm-b)/(a[1]-b)*100)):100,ob=obl6().slice(0,3),ms=L.msgs.filter((m,i,A)=>m.n&&A.findIndex(x=>x.n&&x.p===m.p)===i).slice(0,2),j=L.job&&JOBS[L.job];
 const h=loc(`<button class="fg" data-v2="ward" aria-label="Ντουλάπα">${pic()}</button><div><h2>${esc(L.dn)}</h2><div class="lv"><span>${esc(TT(lv))}</span><b>Επίπεδο ${lv}</b></div><span class="pb"><i style="width:${p}%"></i></span><small>${a?`${Math.ceil(a[1]-L.nm)} πόντοι ακόμα για «${esc(a[0])}»`:'Στην κορυφή'}</small></div><div><h3>Αυτή την εβδομάδα</h3>${j?`<small>${esc(j[0])}: ${L.worked||0} ${L.worked===1?'βάρδια':'βάρδιες'}</small>`:''}${ob.map(o=>`<button class="rw" ${o.at}>${I(o.ic)}<span><b>${esc(o.t)}</b><small>${esc(o.d)}</small></span></button>`).join('')||(j?'':'<small>Καμία υποχρέωση.</small>')}</div>${ms.length?`<div><h3>Μηνύματα</h3>${ms.map(m=>`<button class="rw" data-pcm="${esc(m.id)}">${I('phone')}<span><b>${esc(pName(m.p))}</b></span></button>`).join('')}</div>`:''}`);
 if(rail._h!==h){rail._h=h;rail.innerHTML=h}};
rail.addEventListener('click',e=>{const b=e.target.closest('[data-pcm]');if(!b)return;e.stopPropagation();U.th=b.dataset.pcm;U.tab='phone';U.ph='msg';U.v=null;shut();ui()});
/* το πάνω πάνω στρώμα δέχεται τα πλήκτρα */
const layer=()=>['md','sc','sh'].map($).find(e=>e&&!e.hidden&&e.innerHTML!=='')||null;
const raceOn=()=>{const r=$('race');return r&&!r.hidden};
const picks=()=>{const l=layer(),r=l||$('v');if(l&&l.id==='md')return[];if(!l&&!$('nav').hidden)return[];return[...r.querySelectorAll('.sop button,.a:not(.lk):not(.of),.op:not(.lk):not(.of)')].filter(vis).slice(0,9)};
const paint=()=>{q=0;const on=pc();H.classList.toggle('dlp',on);if(!on){H.classList.remove('dlrl');document.querySelectorAll('[data-pk]').forEach(x=>x.removeAttribute('data-pk'));return}
 const z=Math.max(1,Math.min(1.7,innerWidth/1340,innerHeight/740));H.style.setProperty('--z',z<1.06?1:z.toFixed(3));
 try{side()}catch(e){console.error(e);H.classList.remove('dlrl')}
 const P=picks();document.querySelectorAll('#app [data-pk]').forEach(x=>P.includes(x)||x.closest('#nav')||x.removeAttribute('data-pk'));P.forEach((x,i)=>x.dataset.pk!==String(i+1)&&(x.dataset.pk=i+1));
 $('nav').querySelectorAll('button').forEach((x,i)=>x.dataset.pk=i<4?i+1:'M')};
const ask=()=>{if(!q)q=requestAnimationFrame(paint)};
new MutationObserver(ask).observe($('app'),{childList:true,subtree:true,attributes:true,attributeFilter:['hidden']});
addEventListener('resize',ask);MQ.addEventListener('change',ask);if(pc())H.classList.add('dlp');ask();
const hit=e=>{if(vis(e)){e.click();return 1}return 0};
addEventListener('keydown',e=>{if(!pc()||raceOn()||e.repeat||e.ctrlKey||e.metaKey||e.altKey||e.defaultPrevented)return;const t=e.target;if(t.matches&&t.matches('input,textarea,select'))return;
 const l=layer(),v=$('v'),k=e.code,nav=!$('nav').hidden;let d=0;
 const zm=$('zm');if(zm){if(k==='Escape')zm.querySelector('[data-zx]').click();return}
 if(k==='Escape'){if(l&&l.id==='md')d=hit(l.querySelector('[data-ok2]'))||hit(l.querySelector('[data-ok]'));else if(!l)d=hit(v.querySelector('[data-bk],[data-m4=back]'))}
 else if(k==='Enter'||k==='NumpadEnter'||k==='Space'){if(t!==document.body&&t.closest&&t.closest('button,a,[tabindex],summary'))return;const b=[...(l||v).querySelectorAll('.pri')].filter(vis),P=picks();d=b.length?hit(b[0]):P.length===1?hit(P[0]):!L||U.menu?hit(v.querySelector('.mnc')):0}
 else if(/^(Digit|Numpad)[1-9]$/.test(k)){const n=+k.slice(-1)-1,P=picks();d=P.length?hit(P[n]):!l&&nav&&n<4?hit($('nav').querySelectorAll('[data-tab]')[n]):0}
 else if(l)return;
 else if(k==='ArrowLeft'||k==='ArrowRight'){const s=k==='ArrowRight'?1:0,b=v.querySelectorAll('.mp button,.pgr button,.ar');if(b.length>=2)d=hit(b[s?b.length-1:0])}
 else if(k==='KeyM')d=hit(document.querySelector('#nav [data-m4=open],#hud [data-m4=open]'));
 if(d)e.preventDefault()})})();
