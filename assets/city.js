/* Θέμα «Πόλη»: ουρανός, πολυκατοικίες, εποχή και ώρα της ημέρας. Το παλιό θέμα «Ταμπλό» μένει όπως ήταν και διαλέγεται στις Ρυθμίσεις.
   Φορτώνει πρώτο, πριν φανεί η σελίδα, για να μην αλλάζουν χρώματα μπροστά στα μάτια. */
const cJ=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))||d}catch(e){return d}};
const cSET=()=>Object.assign({epoxi:'auto',th:'city',ora:'auto'},cJ('seira-set',{}));
const cQ=k=>new URLSearchParams(location.search).get(k);
function season(d=new Date()){const q=cQ('epoxi');if(['xmas','winter','spring','summer','autumn'].includes(q))return q;const e=cSET().epoxi;if(e!=='auto')return e;const m=d.getMonth()+1,n=d.getDate();return m===12||m===1&&n<=7?'xmas':m<=2?'winter':m<=5?'spring':m<=8?'summer':'autumn'}
const isCity=()=>cSET().th!=='old';
/* ---------- ώρα ---------- */
const ORA=['dawn','noon','sunset','night'],ORN={dawn:'Πρωί',noon:'Μεσημέρι',sunset:'Ηλιοβασίλεμα',night:'Βράδυ'};
/* ανατολή και δύση για την Ελλάδα, σε λεπτά της ημέρας */
function sunT(d){const a=new Date(d.getFullYear(),0,1),n=Math.round((d-a)/864e5)+1,B=2*Math.PI*(n-81)/364,eq=9.87*Math.sin(2*B)-7.53*Math.cos(B)-1.5*Math.sin(B),dec=.4093*Math.sin(2*Math.PI*(n-81)/365),h=Math.acos((Math.sin(-.01454)-Math.sin(.6629)*Math.sin(dec))/(Math.cos(.6629)*Math.cos(dec)))*720/Math.PI,
  std=Math.max(a.getTimezoneOffset(),new Date(d.getFullYear(),6,1).getTimezoneOffset()),mid=745-eq+std-d.getTimezoneOffset();return[mid-h,mid+h]}
function autoOra(d=new Date()){const[r,s]=sunT(d),m=d.getHours()*60+d.getMinutes();return m<r-25||m>=s+30?'night':m<Math.max(r+150,600)?'dawn':m<s-75?'noon':'sunset'}
/* αλλαγή με το χέρι: κρατάει μέχρι την επόμενη φυσική αλλαγή */
function ora(){const q=cQ('ora');if(ORA.includes(q))return q;const s=cSET().ora,a=autoOra(),h=cJ('seira-ora',0);if(ORA.includes(s))return s;return h&&h.a===a&&Date.now()-h.t<864e5&&ORA.includes(h.w)?h.w:a}
const TOP={dawn:'#ffc9a6',noon:'#5dbdf3',sunset:'#47318f',night:'#0f1240'};
/* ---------- σκηνικό ---------- */
const cR=s=>()=>(s=(s*16807)%2147483647)/2147483647;
function layer(W,H,seed,h0,h1,w0,w1,gap,step,lit){const r=cR(seed);let b='',w='',l='',x=-12;const R=[];
  while(x<W+10){const bw=Math.round(w0+r()*(w1-w0)),bh=Math.round((h0+r()*(h1-h0))*H),y=H-bh;b+=`M${x} ${H}V${y}h${bw}V${H}Z`;R.push([x,y,bw]);
    const n=Math.floor((bw-10)/step),o=(bw-n*step+step*.45)/2;for(let i=0;i<n;i++)for(let j=y+14;j<H-24;j+=step*1.55){const q=`M${(x+o+i*step).toFixed(1)} ${j.toFixed(1)}h${(step*.55).toFixed(1)}v${(step*.8).toFixed(1)}h-${(step*.55).toFixed(1)}Z`;w+=q;if(r()<lit)l+=q}
    x+=bw+gap}return{b,w,l,R}}
const cT={ /* δέντρα κάθε εποχής, με βάση το 0,0 */
 xmas:i=>`<path d="M-4 0h8v-9h-8Z" fill="#5a3520"/><path d="M-24-8L0-40 24-8ZM-19-28L0-56 19-28ZM-14-46L0-72 14-46Z" fill="#1f7a4a"/><path d="M-7-61L0-72 7-61Q3-57 0-61Q-4-57-7-61ZM-10-42Q0-34 10-42M-14-18Q0-10 14-18" fill="#fff"/><g class="glow">${[[-12,-14],[6,-20],[13,-12],[-8,-34],[7,-38],[0,-50]].map(([x,y],k)=>`<circle cx="${x}" cy="${y}" r="3" fill="${['#ffd23c','#ff4f6d','#6bd0ff'][(k+i)%3]}"/>`).join('')}</g><path d="M0-83l3 7 7 .8-5 5 1.500 7L0-67l-6.500 3.800 1.500-7-5-5 7-.8Z" fill="#ffd23c"/>`,
 winter:()=>'<path d="M0 0V-34M0-18L-14-36M0-24L13-44M0-34L-6-52M-9-29L-20-32M8-36L20-40" stroke="#5a4a5e" stroke-width="5" stroke-linecap="round" fill="none"/><path d="M-21-34l10 3M8-39l12-4M-9-39l6 1" stroke="#fff" stroke-width="4" stroke-linecap="round"/>',
 spring:i=>`<path d="M-3 0h6v-26h-6Z" fill="#6b4020"/><g fill="${i%2?'#ff9ec4':'#ffc4dc'}"><circle cx="-13" cy="-32" r="14"/><circle cx="13" cy="-34" r="15"/><circle cy="-46" r="16"/></g><g fill="#fff" opacity=".7"><circle cx="-14" cy="-37" r="3"/><circle cx="4" cy="-52" r="3.500"/><circle cx="15" cy="-34" r="3"/></g>`,
 summer:()=>'<path d="M-3 0Q5-26-2-54" fill="none" stroke="#9a6431" stroke-width="7"/><path d="M-2-54Q-22-72-36-48Q-18-56-2-54Q-20-44-22-26Q-6-38-2-54Q14-40 16-24Q14-46-2-54Q18-60 34-44Q24-70-2-54Z" fill="#2f9d57"/>',
 autumn:i=>`<path d="M-3 0h6v-24h-6Z" fill="#6b4020"/><g fill="${['#e0702c','#d0492a','#e9a02c'][i%3]}"><circle cx="-12" cy="-30" r="14"/><circle cx="12" cy="-32" r="15"/><circle cy="-44" r="15"/></g>`};
let cW=0,cS='',cH=0;
function buildCity(){const c=document.getElementById('cty');if(!c)return;const W=innerWidth,VH=Math.max(innerHeight,document.documentElement.clientHeight),H=Math.round(VH*.56),big=W>=1000,k=big?1.35:1,s=season();cW=W;cS=s;cH=VH;
  const A=layer(W,H,7,.62,.98,42*k,74*k,4,13*k,.3),B=layer(W,H,23,.36,.7,46*k,80*k,3,14*k,.36),C=layer(W,H,41,.16,.4,58*k,96*k,2,17*k,.45),r=cR(99);
  const snow=s==='xmas'||s==='winter',roof=(R,t)=>R.map(([x,y,w])=>`<path d="M${x-2} ${y+t}Q${x-4} ${y-t*.8} ${x+w*.3} ${y-t*.6}T${x+w+2} ${y+t}q-${w*.16} ${t*.9}-${w*.34} 0t-${w*.34} 0t-${w*.34} 0Z"/>`).join('');
  /* ταράτσες: κεραίες, θερμοσίφωνες, και ό,τι φέρνει η εποχή */
  const tops=B.R.map(([x,y,w],i)=>i%3?`<path d="M${x+w*.3} ${y}v-20m-8 4h16m-13 6h10" class="wire"/>`:`<path d="M${x+w*.25} ${y}l12-13 6 0 0 13Z" class="n2"/><rect x="${x+w*.25+8}" y="${y-19}" width="17" height="8" rx="4" class="tank"/>`).join('');
  const deco=C.R.map(([x,y,w],i)=>{const m=x+w*.5;
    if(s==='summer'&&i%2)return`<path d="M${m} ${y}v-24" stroke="#fff" stroke-width="3"/><path d="M${m-20} ${y-20}Q${m} ${y-44} ${m+20} ${y-20}Z" fill="${['#ff4f6d','#ffcd38','#22b8cf'][i%3]}"/>`;
    if(s==='spring')return`<g>${[.2,.4,.6,.8].map((q,j)=>`<circle cx="${x+w*q}" cy="${y-3}" r="7" fill="#6fbf4a"/><circle cx="${x+w*q}" cy="${y-6}" r="3.500" fill="${['#ff7fb0','#ffd23c','#fff','#c9a4ff'][(i+j)%4]}"/>`).join('')}</g>`;
    if(s==='autumn'&&i%2)return`<path d="M${m-8} ${y}v-17h16v17Z" class="n2"/><g class="smk"><circle cx="${m}" cy="${y-24}" r="6"/><circle cx="${m+6}" cy="${y-37}" r="8"/><circle cx="${m+15}" cy="${y-53}" r="10"/></g>`;
    return''}).join('');
  /* τέντες στα μπαλκόνια */
  const aw=C.R.map(([x,y,w],i)=>`<g>${[0,1].map(j=>`<path d="M${x+7} ${y+42*k+j*52*k}h${w-14}l5 11h-${w-4}Z" fill="${['#ff8a5c','#7fd3c4','#ffd257','#ff9ec4','#9fb4ff'][(i+j)%5]}"/>`).join('')}</g>`).join('');
  /* γιορτινά φωτάκια από ταράτσα σε ταράτσα */
  let xl='';if(s==='xmas'){const n=Math.ceil(W/150),st=W/n,y=H*.5;let d=`M0 ${y}`,g='';for(let i=0;i<n;i++){d+=`Q${(i+.5)*st} ${y+46} ${(i+1)*st} ${y}`;for(let j=0;j<6;j++){const t=(j+.5)/6;g+=`<circle cx="${((i+t)*st).toFixed(1)}" cy="${(y+92*t*(1-t)+5).toFixed(1)}" r="4.500" fill="${['#ff4f6d','#ffd23c','#4fd08a','#6bd0ff'][(i*6+j)%4]}"/>`}}xl=`<path d="${d}" fill="none" class="wire"/><g class="glow">${g}</g>`}
  /* λόφος με αρχαίο ναό, πίσω από όλα */
  const hx=W*.6,hy=H*.02,hill=`<path class="hl" d="M${hx-190*k} ${H}Q${hx-120*k} ${hy+70} ${hx-62*k} ${hy+34}H${hx+62*k}Q${hx+130*k} ${hy+80} ${hx+200*k} ${H}Z"/><g transform="translate(${hx} ${hy+34}) scale(${k})" class="tm"><path d="M-42 0h84v-5h-84ZM-39-27h78v-6h-78ZM-40-33L0-48 40-33Z"/>${[-36,-24,-12,0,12,24,36].map(x=>`<path d="M${x-3}-5h6v-22h-6Z"/>`).join('')}</g>`;
  const n=Math.ceil(W/(big?150:84)),T=Array.from({length:n},(_,i)=>`<g transform="translate(${((i+.35+r()*.3)*W/n).toFixed(0)} ${H-9}) scale(${((big?1.15:.85)+r()*.25).toFixed(2)})">${cT[s](i)}</g>`).join(''),
   L=Array.from({length:Math.ceil(n/2)},(_,i)=>{const x=((i*2+.95)*W/n).toFixed(0);return`<g transform="translate(${x} ${H-6})"><path d="M0 0v-46q0-8 9-8" class="lp"/><circle class="gl2" cx="11" cy="-49" r="17"/><circle class="gl1" cx="11" cy="-50" r="5"/></g>`}).join('');
  const g=(q,i)=>`<path class="b${i}" d="${q.b}"/><path class="w${i}" d="${q.w}"/><path class="l l${i}" d="${q.l}"/>`;
  const st=cR(5),star=Array.from({length:big?110:55},()=>`<circle cx="${(st()*W).toFixed(0)}" cy="${(st()*VH*.6).toFixed(0)}" r="${(.7+st()*1.4).toFixed(1)}" opacity="${(.45+st()*.55).toFixed(2)}"/>`).join('');
  const cl='<svg viewBox="0 0 76 30"><path d="M0 30Q0 14 16 14Q20 0 38 2Q54 4 56 16Q74 14 76 30Z"/></svg>';
  const sea=s==='summer'?`<g class="sea"><path d="M0 ${H-52}Q${W*.125} ${H-60} ${W*.25} ${H-52}T${W*.5} ${H-52}T${W*.75} ${H-52}T${W} ${H-52}V${H}H0Z" fill="#23aecb"/><path d="M0 ${H-34}Q${W*.125} ${H-42} ${W*.25} ${H-34}T${W*.5} ${H-34}T${W*.75} ${H-34}T${W} ${H-34}V${H}H0Z" fill="#5fd3e2"/><path d="M0 ${H-16}H${W}V${H}H0Z" fill="#ffe0a0"/><g transform="translate(${W*.52} ${H-46})"><path d="M-22 0h44l-9 13h-26Z" fill="#e5483f"/><path d="M0-3v-36l22 32Z" fill="#fff"/><path d="M-3-3v-26l-14 22Z" fill="#ffe8b0"/></g></g>`:`<path class="gr" d="M0 ${H-10}H${W}V${H}H0Z"/>`;
  c.innerHTML=ORA.map(o=>`<i class="sk sk-${o}"></i>`).join('')+`<svg class="str" width="${W}" height="${Math.round(VH*.6)}" fill="#fff">${star}</svg><i class="sun"></i><i class="moon"></i><div class="cls">${[1,2,3,4].map(i=>`<i class="cd c${i}">${cl}</i>`).join('')}</div><svg class="twn" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">${hill}${g(A,1)}${tops}${g(B,2)}${snow?`<g class="sn">${roof(A.R,5)}${roof(B.R,6)}</g>`:''}${xl}${g(C,3)}${aw}${deco}${snow?`<g class="sn">${roof(C.R,8)}</g>`:''}${sea}${L}${T}</svg>`}
function fall(s){ /* χιόνι, πέταλα, φύλλα */
  if(s==='summer')return'';const sn=s==='xmas'||s==='winter',n=innerWidth>=1000?(sn?26:14):(sn?14:8),K={spring:['#ff9ec4','#ffd3e4','#fff'],autumn:['#e0702c','#d0492a','#e9a02c']}[s];
  return Array.from({length:n},(_,i)=>`<i ${K?'class="lf"':''} style="left:${(i*37+11)%100}%;animation-duration:${(K?13:11)+i*7%9}s;animation-delay:-${i*13%19}s;width:${K?11+i%3*2:6+i%3*3}px;height:${K?11+i%3*2:6+i%3*3}px${K?';background:'+K[i%3]:''}"></i>`).join('')}
/* ---------- βάζει θέμα, εποχή και ώρα ---------- */
function setCity(force){const b=document.body,on=isCity(),w=ora(),s=season();b.dataset.th=on?'city':'old';b.dataset.w=w;b.dataset.s=s;
  if(on&&(force||cW!==innerWidth||cS!==s||!document.getElementById('cty').innerHTML))buildCity();
  document.querySelector('meta[name=theme-color]').content=on?TOP[w]:'#0f7b6c';const o=document.getElementById('ora');if(o&&!o.classList.contains('go')){o.dataset.w=w;o.setAttribute('aria-label','Ώρα της ημέρας: '+ORN[w]+'. Πάτα για αλλαγή')}}
/* ---------- η μπάλα που κυλάει ---------- */
let oT=0,oP=0;
function rollOra(){const o=document.getElementById('ora'),s=cSET(),w=ORA[(ORA.indexOf(ora())+1)%4],a=autoOra(),lock=ORA.includes(s.ora);
  try{if(lock)localStorage.setItem('seira-set',JSON.stringify({...cJ('seira-set',{}),ora:w}));else if(w===a)localStorage.removeItem('seira-ora');else localStorage.setItem('seira-ora',JSON.stringify({w,a,t:Date.now()}))}catch(e){}
  const calm=matchMedia('(prefers-reduced-motion:reduce)').matches||document.body.classList.contains('calm');clearTimeout(oT);clearTimeout(oP);o.classList.remove('go');void o.offsetWidth;if(!calm)o.classList.add('go');setCity();
  oT=setTimeout(()=>{o.dataset.w=w;o.setAttribute('aria-label','Ώρα της ημέρας: '+ORN[w]+'. Πάτα για αλλαγή')},calm?0:430);
  const p=document.getElementById('orp');p.innerHTML=`<b>${ORN[w]}</b><span>${lock?'Μένει έτσι, από τις Ρυθμίσεις':w===a?'Όπως είναι έξω τώρα':'Μετά συνεχίζει μόνο του'}</span>`;p.classList.add('on');oP=setTimeout(()=>{p.classList.remove('on');o.classList.remove('go')},2600);setTimeout(()=>o.classList.remove('go'),950)}
setCity();
setInterval(()=>setCity(),3e4);document.addEventListener('visibilitychange',()=>{if(!document.hidden)setCity()});addEventListener('pageshow',()=>setCity());
