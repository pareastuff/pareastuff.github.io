/* Ο οδηγός: η γάτα δείχνει ένα ένα τα σημεία μιας σελίδας. Κάθε βήμα: [τι φωτίζει, τίτλος, κείμενο, τι γίνεται πριν]. Κοινός για κεντρική και Σαλόνι. */
window.ODIGOS=(()=>{
let G=null,i=0,end=null,el_=null;const $=s=>document.querySelector(s),still=()=>matchMedia('(prefers-reduced-motion:reduce)').matches||document.body.classList.contains('calm');
function box(){if($('#gd'))return;const d=document.createElement('div');d.id='gd';d.hidden=true;d.innerHTML='<div class="gh_"></div><div class="gb" role="dialog" aria-modal="true" aria-label="Οδηγός"></div>';document.body.append(d);
 d.addEventListener('click',e=>{if(e.target.closest('[data-gx]'))return stop();if(e.target.closest('[data-gn]')){if(++i>=G.length)return stop();step()}})}
addEventListener('keydown',e=>{if(G&&e.key==='Escape'){e.preventDefault();stop()}});
function go(L,f){box();G=L.filter(s=>!s[0]||$(s[0]));i=0;end=f;$('#gd').hidden=false;document.body.classList.add('gon');document.documentElement.classList.add('tour');step()}
function stop(){if(!G)return;G=null;$('#gd').hidden=true;document.body.classList.remove('gon');document.documentElement.classList.remove('tour');scrollTo({top:0,behavior:still()?'auto':'smooth'});if(end)end()}
addEventListener('resize',()=>{if(G)step()});
async function step(){const[q,t,p,pre]=G[i],n=G.length,h=$('#gd .gh_'),b=$('#gd .gb'),me=i;let el=q&&$(q);
 if(pre){pre();await new Promise(r=>setTimeout(r,320))}
 else if(el){let f=0;for(let e=el;e&&e!==document.body;e=e.parentElement)if(/fixed|sticky/.test(getComputedStyle(e).position)||e.classList.contains('top'))f=1;
  if(!f){const R=el.getBoundingClientRect(),H=innerHeight,want=Math.max(80,(H-250-R.height)/2);scrollTo({top:Math.max(0,scrollY+R.top-want),behavior:'instant'})}}
 else scrollTo({top:0,behavior:'instant'});
 if(!G||me!==i)return;await new Promise(r=>requestAnimationFrame(r));if(!G||me!==i)return;el=q&&$(q);const R=el&&el.getBoundingClientRect(),low=!R||R.top+R.height/2<innerHeight*.56;
 if(R){const m=q==='#stage'?0:9;h.style.cssText=`left:${Math.max(3,R.left-m)}px;top:${Math.max(3,R.top-m)}px;width:${Math.min(innerWidth-6,R.width+2*m)}px;height:${Math.min(innerHeight-6,R.height+2*m)}px`;h.className='gh_ on'}else{h.style.cssText='';h.className='gh_'}
 b.className='gb'+(!el?' mid':low?'':' top');
 b.innerHTML=`<span class="gc">${MY()}</span><div><b class="gt">${t}</b><p>${p}</p><div class="gn"><button data-gx>${i===n-1?'':'Παράλειψη'}</button><span>${G.map((_,k)=>`<i class="${k===i?'on':''}"></i>`).join('')}</span><button class="nx" data-gn>${i===n-1?'Πάμε!':'Επόμενο'}</button></div></div>`;b.querySelector('[data-gn]').focus({preventScroll:true})}
return{go,stop,on:()=>!!G}})();
