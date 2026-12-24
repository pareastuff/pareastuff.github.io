(function(){
const A=window.ART,K=A.K,$=i=>document.getElementById(i),DEMO=!!window.SALONI_DEMO;
/* στάση: x, y στο πάτωμα, s μέγεθος, για κινητό (m) και μεγάλη οθόνη (d) */
const CH=[
 {id:'paris',c:'par',who:'Ο Πάρης',game:'Για την Παρέα',pl:'1-20 παίκτες',txt:'Κουίζ, μουσική και χαβαλές. Παίζεται και με ένα κινητό.',href:'/giatinparea/',m:[390,1590,1.04],d:[770,806,.86],h:600,w:290,
  say:['Κάτσε όπου θες, εκτός από εκεί. Εκεί έχει σάλτσα.','Μία ερώτηση ακόμα και πάμε για ύπνο. Το λέω από τις δέκα.','Πατατάκι; Το έχω ήδη δαγκώσει, αλλά ελάχιστα.','Ξέρω όλες τις απαντήσεις. Απλώς όχι με τη σωστή σειρά.','Φέρτε κι άλλους! Έχουμε ακόμα δύο καρέκλες κι ένα σκαμπό.']},
 {id:'vasilo',c:'vas',who:'Η Βασίλω Λάμψη',game:'Οι Βασίλισσες της Παρέας',pl:'3-20 παίκτες',txt:'Φτιάχνεις την queen σου, ανεβαίνεις στην πασαρέλα και παλεύεις για το στέμμα.',href:'#',m:[196,962,.76],d:[1316,806,.735],h:830,w:300,
  say:['Η περούκα έχει δικό της διαμέρισμα. Με θέα.','Δεν άργησα, αγάπη μου. Εσείς ήρθατε νωρίς.','Χαμηλώστε τα φώτα. Λάμπω και μόνη μου.','Το στέμμα δεν βγαίνει. Κυριολεκτικά, έχει κολλήσει.','Κάτσε ίσια, παιδί μου. Σε βλέπει το φωτιστικό.']}];
const big=()=>innerWidth>=900&&innerHeight>=480;
const plank=(y,h,W,n)=>{let s='';for(let i=1;i<n;i++)s+=`<path d="M0 ${y+h*i*i/n/n}H${W}" stroke="#0b1a55" stroke-width="5" opacity=".6"/>`;for(let i=0;i<14;i++)s+=`<path d="M${W*(i+.5)/14} ${y}L${W/2+(W*(i+.5)/14-W/2)*1.5} ${y+h}" stroke="#0b1a55" stroke-width="4" opacity=".4"/>`;return s};
const screen=`<g class="led"><circle cx="-142" cy="-70" r="12" fill="#ff3b3b"/></g><text x="-37" y="4" text-anchor="middle" font-family="system-ui,sans-serif" font-weight="900" font-size="38" fill="#ffb347">Ποιος παίζει</text><text x="-37" y="50" text-anchor="middle" font-family="system-ui,sans-serif" font-weight="900" font-size="38" fill="#fff">απόψε;</text>`;
const who=(c,p)=>`<g id="c-${c.id}" class="${c.c}" transform="translate(${p[0]} ${p[1]}) scale(${p[2]})">${A[c.id]()}</g>`;
let W,H,OX=0,OY=0,S=1,sel=null;
function draw(){const B=big(),k=B?'d':'m',so=A.sofa(B?960:860);W=B?1600:780;H=B?900:1890;let g=A.DEFS;
 if(B){g+=`<rect x="-600" width="2800" height="640" fill="url(#gWa)"/><rect x="-600" width="2800" height="640" fill="url(#pWa)"/><rect x="-600" y="604" width="2800" height="40" fill="url(#gCh)" stroke="${K}" stroke-width="8"/><rect x="-600" y="640" width="2800" height="500" fill="#1b2f86"/>${plank(644,256,1600,6)}`
  +A.rug(770,846,600,84)+A.at(-20,96,1,A.curtain(520,120))+A.at(330,262,.92,A.tv(screen))+A.at(1010,196,.84,A.uncle())+A.at(1500,646,1.1,A.door())+A.at(770,0,1.05,A.lamp())
  +A.at(770,806,.92,so.back)+A.at(770,806,.92,so.front)+A.at(1446,810,.88,A.armchair())+who(CH[0],CH[0].d)+who(CH[1],CH[1].d)+A.at(196,868,.8,A.table())}
 else{g+=`<rect width="780" height="880" fill="url(#gWa)"/><rect width="780" height="880" fill="url(#pWa)"/><rect x="-10" y="842" width="800" height="38" fill="url(#gCh)" stroke="${K}" stroke-width="8"/><rect y="878" width="780" height="130" fill="#1b2f86"/>${plank(882,126,780,4)}`
  +A.at(228,0,.86,A.lamp())+A.at(530,300,.94,A.tv(screen))+A.at(476,632,.78,A.uncle())+A.at(664,884,.98,A.door())+`<ellipse cx="250" cy="958" rx="250" ry="30" fill="#e2590f" stroke="${K}" stroke-width="8"/><ellipse cx="250" cy="958" rx="196" ry="20" fill="#ffe7c4"/>`
  +A.at(322,966,.8,A.armchair())+who(CH[1],CH[1].m)
  +`<rect x="-10" y="1004" width="800" height="22" fill="url(#gCh)" stroke="${K}" stroke-width="8"/><rect x="-10" y="1024" width="800" height="250" fill="#16307f" stroke="${K}" stroke-width="8"/><g fill="#ff8226" stroke="${K}" stroke-width="6">${Array.from({length:7},(_,i)=>`<circle cx="${60+i*110}" cy="1064" r="13"/>`).join('')}</g><rect y="1270" width="780" height="640" fill="#1b2f86"/>${plank(1440,470,780,7)}`
  +A.rug(390,1716,430,150)+A.at(390,1590,1,so.back)+A.at(390,1590,1,so.front)+who(CH[0],CH[0].m)+A.at(570,1822,.9,A.table())}
 $('room').innerHTML=`<svg viewBox="0 0 ${W} ${H}" ${B?'preserveAspectRatio="xMidYMax slice"':''} aria-hidden="true">${g}</svg>`+CH.map((c,i)=>`<button class="ch" data-i="${i}" aria-label="${c.who}: ${c.game}, ${c.pl}"></button><span class="nm" data-n="${i}" aria-hidden="true">${c.game}</span>`).join('');
 $('room').querySelectorAll('.ch').forEach(b=>b.onclick=()=>pick(+b.dataset.i));place();if(sel!=null)mark()}
function place(){const R=$('room'),B=big(),w=R.clientWidth,h=B?R.clientHeight:w*H/W;S=B?Math.max(w/W,h/H):w/W;OX=(w-W*S)/2;OY=B?h-H*S:0;
 CH.forEach((c,i)=>{const p=B?c.d:c.m,b=R.querySelector(`[data-i="${i}"]`),n=R.querySelector(`[data-n="${i}"]`);
  b.style.cssText=`left:${OX+(p[0]-c.w/2*p[2])*S}px;top:${OY+(p[1]-c.h*p[2])*S}px;width:${c.w*p[2]*S}px;height:${c.h*p[2]*S}px`;
  n.style.left=Math.max(n.offsetWidth/2+6,Math.min(w-n.offsetWidth/2-6,OX+p[0]*S))+'px';n.style.top=OY+(p[1]+14)*S+'px'})}
const last={};
function mark(){document.querySelectorAll('.up').forEach(x=>x.classList.remove('up'));document.querySelectorAll('.nm').forEach((n,i)=>{n.classList.toggle('on',i===sel);n.classList.toggle('no',sel!=null&&i!==sel)});if(sel!=null)$('c-'+CH[sel].id).classList.add('up')}
function shut(f){const c=$('card');if(c)c.remove();document.querySelectorAll('.say').forEach(x=>x.remove());const o=sel;sel=null;mark();if(f&&o!=null)$('room').querySelector(`[data-i="${o}"]`).focus({preventScroll:true})}
function pick(i){shut();sel=i;mark();const c=CH[i],B=big(),p=B?c.d:c.m,R=$('room');let n;do n=Math.floor(Math.random()*c.say.length);while(n===last[i]);last[i]=n;
 const s=document.createElement('div');s.className='say';s.setAttribute('role','status');s.textContent=c.say[n];R.append(s);
 const x=OX+p[0]*S,l=Math.max(s.offsetWidth/2+8,Math.min(R.clientWidth-s.offsetWidth/2-8,x));s.style.left=l+'px';s.style.setProperty('--tx',Math.max(26,Math.min(s.offsetWidth-34,x-l+s.offsetWidth/2))+'px');
 s.style.top=Math.max(s.offsetHeight+(B?84:8),OY+(p[1]-(c.h+(i?20:40))*p[2])*S)+'px';
 const d=document.createElement('div');d.id='card';d.setAttribute('role','dialog');d.setAttribute('aria-label',c.game);d.innerHTML=`<button class="cl" aria-label="Κλείσιμο">✕</button><h2>${c.game}</h2><p class="wh">${c.who}</p><p>${c.txt}</p><div class="r"><span class="pl">${c.pl}</span><button class="go">Πάμε!</button></div>`;
 if(B&&p[0]>W*.6)d.className='lf';document.body.append(d);d.querySelector('.cl').onclick=()=>shut(1);d.querySelector('.go').onclick=()=>go(c);d.querySelector('.go').focus({preventScroll:true});
 if(!B){const t=R.offsetTop+s.offsetTop-s.offsetHeight-$('top').offsetHeight-6;scrollTo({top:t,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'})}}
function go(c){const o=$('off');o.className='on';o.innerHTML='<b>'+c.game+'</b>';setTimeout(()=>{if(!DEMO&&c.href!=='#'){location.href=c.href;return}o.innerHTML='<b>Εδώ θα ανοίγει το παιχνίδι.</b>';setTimeout(()=>{o.className='';o.innerHTML='';shut()},1700)},1300)}
document.addEventListener('keydown',e=>{if(e.key==='Escape')shut(1)});
document.addEventListener('click',e=>{if(sel!=null&&!e.target.closest('#card,.ch,#top,dialog'))shut()});
const tvgo=r=>()=>{if(DEMO)return alert_('Αυτό το κουμπί κάνει ό,τι κάνει και σήμερα. Στο δείγμα δεν συνδέεται.');try{localStorage.setItem('tv-role',r)}catch(e){}location.href='/tv/'};
function alert_(t){const o=$('off');o.className='on';o.innerHTML='<b>'+t+'</b>';setTimeout(()=>{o.className='';o.innerHTML=''},3200)}
if(DEMO)$('home').onclick=e=>{e.preventDefault();shut();SALONI_DEMO.home()};$('join').onclick=tvgo('p');$('big').onclick=tvgo('tv');$('how').onclick=()=>$('dl').showModal();$('dl').querySelector('.cl').onclick=()=>$('dl').close();$('dl').onclick=e=>{if(e.target===$('dl'))$('dl').close()};
let B0=big();addEventListener('resize',()=>{if(big()!==B0){B0=big();draw()}else place()});draw();addEventListener('load',place);window.SALONI={pick,shut};
})();
