/* Η Μεγάλη Αδελφή: είσοδος, σκηνικά, η Όλγα παρουσιάστρια. Μόνο εμφάνιση.
   Τρέχει ΜΕΣΑ στο παιχνίδι (eval, όπως το tv/host.js). Δεν αλλάζει κανόνες, κείμενα ή αποθήκευση. */
const K_='#1d1033',PK='#ff4fd2',el_=(t,c,h)=>{const e=document.createElement(t);if(c)e.className=c;if(h!=null)e.innerHTML=h;return e};
const js_=u=>new Promise((ok,no)=>{const e=document.createElement('script');e.src=u;e.onload=ok;e.onerror=no;document.head.append(e)});
const css_=el_('link');css_.rel='stylesheet';css_.href='shows/bb.css';document.head.append(css_);
const calm_=matchMedia('(prefers-reduced-motion:reduce)').matches;
/* ---------- σχέδιο ---------- */
const p_=(d,f,w=6,x='')=>`<path d="${d}" fill="${f}" stroke="${K_}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round" ${x}/>`;
const r_=(x,y,w,h,r,f,s=6,o='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}"${s?` stroke="${K_}" stroke-width="${s}"`:''} ${o}/>`;
const c_=(x,y,r,f,s=5)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}"${s?` stroke="${K_}" stroke-width="${s}"`:''}/>`;
const n_=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
const eye_=(s=1)=>`<g transform="scale(${s})">${p_('M-98 0Q0-86 98 0 0 86-98 0Z','#fff',9)}<g class="shP">${c_(0,0,39,'#8b2fd6',7)}${c_(0,0,18,'#120018',0)}${c_(13,-13,7,'#fff',0)}</g></g>`;
/* κάμερα που γυρνάει. z=-1 κοιτάει αριστερά */
const cam_=(x,y,z=1,s=1)=>`<g transform="translate(${x} ${y}) scale(${z*s} ${s})">${p_('M-46-34V34','none',12)}${p_('M-46 0H-14','none',12)}<g class="shC">${r_(-24,-20,70,38,10,'#e9e4ff',6)}${r_(42,-13,20,24,5,'#3a4254',6)}${c_(-8,-2,5,'#ff3b4e',3)}</g></g>`;
const stars_=n_(34,i=>`<circle cx="${(i*137)%900}" cy="${(i*61)%330}" r="${1.4+i%3*.7}" fill="#fff" opacity="${.45+i%4*.15}"/>`);
const G_=`<defs><linearGradient id="bN" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#120d33"/><stop offset=".62" stop-color="#5a2378"/><stop offset="1" stop-color="#b03a94"/></linearGradient>
<linearGradient id="bD" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ff9ad9"/><stop offset="1" stop-color="#ffd9a0"/></linearGradient>
<linearGradient id="bW" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2b3040"/><stop offset="1" stop-color="#3b4358"/></linearGradient>
<linearGradient id="bC" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8a0f46"/><stop offset="1" stop-color="#4d0830"/></linearGradient>
<radialGradient id="bL"><stop offset="0" stop-color="#fff2b0"/><stop offset="1" stop-color="#fff2b0" stop-opacity="0"/></radialGradient></defs>`;
/* παράθυρο του σπιτιού: μια κάμερα-δωμάτιο με σκιά ενοίκου */
const room_=(x,y,w,h,f,k)=>r_(x,y,w,h,12,f,7)+`<g opacity=".34" fill="${K_}">${[`<circle cx="${x+w*.5}" cy="${y+h*.45}" r="${h*.17}"/><path d="M${x+w*.24} ${y+h-4}Q${x+w*.26} ${y+h*.62} ${x+w*.5} ${y+h*.62}T${x+w*.76} ${y+h-4}Z"/>`,`<circle cx="${x+w*.3}" cy="${y+h*.5}" r="${h*.15}"/><circle cx="${x+w*.7}" cy="${y+h*.42}" r="${h*.15}"/><path d="M${x+w*.1} ${y+h-4}q0-${h*.34} ${w*.2}-${h*.34}t${w*.2} ${h*.34}ZM${x+w*.5} ${y+h-4}q0-${h*.42} ${w*.2}-${h*.42}t${w*.2} ${h*.42}Z"/>`,`<path d="M${x+w*.2} ${y+h-4}V${y+h*.55}H${x+w*.8}V${y+h-4}Z"/>`][k%3]}</g>`+`<path d="M${x+10} ${y+h*.36}L${x+w*.36} ${y+10}M${x+10} ${y+h*.6}L${x+w*.58} ${y+10}" stroke="#fff" stroke-width="6" opacity=".26" stroke-linecap="round"/>`;
const SC={
/* έξω, νύχτα: το σπίτι σε κοιτάει */
ext:()=>`<rect width="900" height="844" fill="url(#bN)"/>${stars_}${c_(700,120,40,'#fff4c4',0)}
 <path d="M0 560Q210 470 450 520T900 500V844H0Z" fill="#2a1a5c"/>
 <g class="shB"><path d="M250 380L60-40H190Z" fill="#fff6c9" opacity=".13"/><path d="M650 380L840-40H700Z" fill="#fff6c9" opacity=".13"/></g>
 ${r_(222,372,456,262,18,'url(#bW)',9)}${r_(204,346,492,40,14,'#ff4fd2',9)}<path d="M226 358H520" stroke="#ffb5ee" stroke-width="6" stroke-linecap="round"/>
 ${r_(300,300,60,48,8,'#2b3040',8)}${r_(548,286,74,62,8,'#2b3040',8)}${n_(3,i=>`<path d="M${330+i*0} 300V262" stroke="${K_}" stroke-width="9"/>`)}<circle class="shR" cx="330" cy="258" r="8" fill="#ff3b4e"/>
 ${room_(246,408,112,84,'#ffcf5c',0)}${room_(542,408,112,84,'#7fd6ff',1)}${room_(246,516,112,84,'#ff8a5c',1)}${room_(542,516,112,84,'#7de0a6',2)}
 ${r_(384,408,132,226,14,PK,8)}${r_(398,424,104,196,8,'#ffd23c',0)}<rect x="398" y="424" width="104" height="196" fill="#fff6c9" opacity=".55"/>${c_(490,530,7,'#fff',4)}
 <path d="M398 634L236 844H664L502 634Z" fill="#ff4fd2" stroke="${K_}" stroke-width="8"/><path d="M418 640L312 844M482 640L588 844" stroke="#ffb5ee" stroke-width="7" opacity=".8"/>
 <path d="M0 640Q60 596 120 628T236 634L170 844H0ZM900 640Q840 596 780 628T664 634L730 844H900Z" fill="#1c6b52" stroke="${K_}" stroke-width="8"/>${n_(12,i=>`<circle cx="${20+i*17+(i>5?650:0)}" cy="${668+i*37%120}" r="7" fill="${i%2?'#ff9be6':'#ffd23c'}"/>`)}
 ${cam_(270,372,-1,.9)}${cam_(632,372,1,.9)}`,
/* μέσα: σαλόνι. k=1 πρωί, 0 βράδυ */
liv:k=>`<rect width="900" height="844" fill="#574a9c"/>${n_(19,i=>`<rect x="${i*50}" width="25" height="844" fill="#4f4292"/>`)}
 ${r_(276,84,348,226,16,k?'url(#bD)':'url(#bN)',10)}${k?`<g class="shS">${c_(520,170,38,'#fff4c4',0)}${c_(520,170,58,'#fff4c455',0)}</g>`:c_(540,146,24,'#fff4c4',0)}<path d="M281 262L330 210H372V244L420 188H470V250L520 222H566V200H619V305H281Z" fill="${k?'#c77fd0':'#3b2a7c'}"/><path d="M450 90V305M281 200H619" stroke="#e9e4ff" stroke-width="12"/>
 ${cam_(262,54,-1,.95)}${cam_(640,54,1,.95)}
 ${[[66,150,'#7fd6ff'],[166,250,'#ffcf5c'],[690,170,'#ff8a5c'],[786,270,'#7de0a6']].map(([x,y,f])=>`<g transform="translate(${x} ${y})">${r_(0,0,76,92,8,'#1d2230',7)}${r_(9,9,58,74,4,f,0)}<g transform="translate(38 46)">${eye_(.24)}</g></g>`).join('')}
 <rect y="664" width="900" height="180" fill="#3a2b78"/><path d="M0 664H900" stroke="${K_}" stroke-width="9"/>
 ${p_('M236 812V690Q236 628 300 628H600Q664 628 664 690V812Z',PK,10)}<path d="M270 690Q272 660 306 660H440" stroke="#ffc4f1" stroke-width="10" fill="none" stroke-linecap="round"/>${r_(204,700,74,124,30,'#ff7ade',10)}${r_(622,700,74,124,30,'#ff7ade',10)}${r_(276,748,348,66,22,'#e030b4',9)}`,
/* διάδρομος: μυστικά */
hal:()=>`<rect width="900" height="844" fill="#1a1433"/>${n_(9,i=>`<rect x="${i*100}" width="50" height="844" fill="#211a40"/>`)}<ellipse cx="450" cy="330" rx="330" ry="380" fill="url(#bL)" opacity=".2"/>
 ${n_(9,i=>`<g transform="translate(${[300,600,250,650,330,570,262,640,450][i]} ${[140,170,330,360,560,590,700,730,690][i]})" class="shE" style="animation-delay:-${i*.9}s">${eye_([.2,.26,.3,.22,.24,.2,.28,.24,.34][i])}</g>`)}
 <rect y="760" width="900" height="84" fill="#120d26"/>`,
/* Δωμάτιο των Εξομολογήσεων */
con:()=>`<rect width="900" height="844" fill="url(#bC)"/>${n_(19,i=>`<path d="M${i*50} 0Q${i*50+16} 420 ${i*50} 844" stroke="#3d0526" stroke-width="13" fill="none" opacity=".75"/><path d="M${i*50+24} 0Q${i*50+38} 420 ${i*50+24} 844" stroke="#b8205f" stroke-width="7" fill="none" opacity=".6"/>`)}
 ${p_('M0 0H900V56'+n_(9,i=>`Q${850-i*100} 120 ${800-i*100} 56`)+'Z','#d61f6b',9)}<ellipse cx="450" cy="330" rx="300" ry="330" fill="url(#bL)" opacity=".16"/>
 <rect y="742" width="900" height="102" fill="#2b0419"/>${p_('M322 800V640Q322 548 450 548T578 640V800Z','#ffcf5c',10)}${n_(6,i=>c_([394,450,506,422,478,450][i],[606,596,606,648,648,694][i],7,'#c98a1c',4))}${r_(288,680,66,122,28,'#ffb52e',10)}${r_(546,680,66,122,28,'#ffb52e',10)}${r_(350,738,200,58,20,'#f29a12',9)}`,
/* το live: σκηνή, προβολείς, κοινό */
liv2:()=>`<rect width="900" height="844" fill="#1b1040"/><g class="shB">${[[300,'#ff4fd2'],[400,'#8d7bff'],[500,'#5ff0ea'],[600,'#ffd23c']].map(([x,f],i)=>`<path d="M${x} 0L${x-150+i*20} 720H${x+90+i*20}Z" fill="${f}" opacity=".15"/>`).join('')}</g>
 ${n_(4,i=>`<g transform="translate(${300+i*100} 26)">${r_(-22,-34,44,46,8,'#39405a',6)}${c_(0,14,15,['#ff4fd2','#8d7bff','#5ff0ea','#ffd23c'][i],5)}</g>`)}
 <ellipse cx="450" cy="742" rx="330" ry="58" fill="#ff4fd2" stroke="${K_}" stroke-width="10"/><ellipse cx="450" cy="730" rx="300" ry="44" fill="#ff9be6"/>
 ${n_(16,i=>`<g transform="translate(${i*60+(i%2)*8} ${800+(i%3)*10})"><circle r="25" cy="-6" fill="#0e0824"/><path d="M-40 70Q-40 16 0 16T40 70Z" fill="#0e0824"/>${i%4===1?'<path d="M22 20L40-30" stroke="#0e0824" stroke-width="15" stroke-linecap="round"/>':''}</g>`)}`,
/* η πόρτα. o=1 ανοιχτή, με βαλίτσα */
dor:o=>`<rect width="900" height="844" fill="#574a9c"/>${n_(19,i=>`<rect x="${i*50}" width="25" height="844" fill="#4f4292"/>`)}${cam_(300,70,-1,.95)}${cam_(604,70,1,.95)}
 <rect y="664" width="900" height="180" fill="#3a2b78"/><path d="M0 664H900" stroke="${K_}" stroke-width="9"/>
 ${r_(318,250,264,414,20,'#e9e4ff',10)}${o?`<rect x="340" y="272" width="220" height="392" fill="url(#bN)" stroke="${K_}" stroke-width="8"/>${n_(12,i=>`<circle cx="${354+(i*53)%196}" cy="${290+(i*37)%150}" r="2.4" fill="#fff"/>`)}<path d="M340 272L262 236V712L340 664Z" fill="${PK}" stroke="${K_}" stroke-width="9" stroke-linejoin="round"/>${c_(280,486,8,'#fff',5)}
  <path d="M350 664L250 844H650L550 664Z" fill="#fff2b0" opacity=".3"/><g transform="translate(572 752)">${p_('M-26-88V-112H26V-88','none',10)}${r_(-54,-90,108,86,14,'#ff8a3d',8)}${p_('M-54-52H54','none',7)}${r_(-9,-62,18,22,4,'#ffd23c',5)}</g>`
  :`${r_(340,272,220,392,10,PK,8)}${r_(362,300,176,140,10,'#ff7ade',6)}${r_(362,470,176,168,10,'#ff7ade',6)}<g transform="translate(450 370)">${eye_(.62)}</g>${c_(534,470,11,'#ffd23c',6)}<path d="M340 664L240 844H660L560 664Z" fill="${PK}" stroke="${K_}" stroke-width="8"/>`}`,
fin:()=>SC.liv2().replace('#1b1040','#3d1a6e')+n_(26,i=>`<rect class="shF" style="animation-delay:-${(i*.37)%5}s" x="${240+(i*83)%430}" y="-30" width="13" height="20" rx="3" fill="${['#ffd23c','#ff4fd2','#5ff0ea','#fff'][i%4]}"/>`)};
const scOf=()=>{const B=S.bb,s=S.phase==='setup'?'dor':!B?'liv':B.st;return{cfg:'dor0',setup:'dor0',dor:'dor0',enter:'dor0',day:'liv1',pq:B&&B.pq&&/vote|jury/.test(B.pq.kind)?'liv20':'hal0',hoh:'liv0',conf:'con0',mchk:'liv0',nomres:'liv20',live:'liv20',votes:'liv20',evict:B&&B.ev&&B.ev.shown?'dor1':'dor0',final:'liv20',reel:'con0',win:'fin0',end:'fin0'}[s]||'liv0'};
const draw_=k=>{const m=k==='liv20'?['liv2',0]:[k.slice(0,3),+k[3]];return`<svg viewBox="0 0 900 844" preserveAspectRatio="xMidYMax slice" aria-hidden="true">${G_}${SC[m[0]](m[1])}</svg>`};
/* ---------- λογότυπο ---------- */
const LOGO_=`<svg class="shLg" viewBox="0 0 360 246" role="img" aria-label="Η Μεγάλη Αδελφή"><g transform="translate(180 72)">${n_(9,i=>`<path d="M0-62V-80" transform="rotate(${-64+i*16})" stroke="${K_}" stroke-width="17" stroke-linecap="round"/><path d="M0-62V-80" transform="rotate(${-64+i*16})" stroke="#ff4fd2" stroke-width="7" stroke-linecap="round"/>`)}${eye_(1.02)}</g>
 <g transform="rotate(-4 180 170)" text-anchor="middle" font-family="Zen,serif" stroke-linejoin="round"><g font-size="38"><text x="138" y="146" fill="${K_}" stroke="${K_}" stroke-width="17">Η Μεγάλη</text><text x="138" y="146" fill="#ffd23c" stroke="#ffd23c" stroke-width="1.5">Η Μεγάλη</text></g><g font-size="92"><text x="180" y="221" fill="${K_}" stroke="${K_}" stroke-width="28">Αδελφή</text><text x="180" y="218" fill="#c01e96" stroke="#c01e96" stroke-width="12">Αδελφή</text><text x="180" y="211" fill="#fff" stroke="#fff" stroke-width="3">Αδελφή</text></g></g>
 <g transform="translate(282 126) rotate(6)">${r_(-38,-17,76,34,10,'#e0244f',5)}<circle class="shR" cx="-21" r="7" fill="#fff"/><text x="9" y="7" text-anchor="middle" font-family="system-ui,sans-serif" font-weight="900" font-size="19" fill="#fff">REC</text></g></svg>`;
/* ---------- η Όλγα ---------- */
const olga_=(vb,cls='')=>window.ART?`<svg class="shO olg up ${cls}" viewBox="${vb}" aria-hidden="true">${ART.DEFS}${ART.olga(true)}</svg>`:'';
const SAY_=['Σε είδα που πήρες το τελευταίο κουλουράκι.','Εγώ δεν κοιτάω. Παρατηρώ.','Το γράφω. Κι αυτό το γράφω.','Στις 21:04 γέλασες ψεύτικα. Το έχω στο ντοσιέ.','Κάτσε άνετα. Σε βλέπω έτσι κι αλλιώς.'];
/* ---------- στήσιμο ---------- */
const bg_=el_('div');bg_.id='shBg';document.body.prepend(bg_);const lid_=el_('div','','<i></i><i></i>');lid_.id='shLid';document.body.append(lid_);
let cur_='',lst_='';
const blink_=f=>{if(calm_){f();return}lid_.classList.remove('go');void lid_.offsetWidth;lid_.classList.add('go');setTimeout(f,190)};
const ico_={back:'<svg viewBox="0 0 24 24"><path d="M15 4l-8 8 8 8" fill="none" stroke="currentColor" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/></svg>',menu:'<svg viewBox="0 0 24 24"><path d="M3 6h18M3 12h18M3 18h18" stroke="currentColor" stroke-width="3.4" stroke-linecap="round"/></svg>'};
const noem=s=>s.replace(/^[^\p{L}\p{N}]+/u,'');
function dress_(){
 const on=S.phase==='bb'||S.phase==='setup';document.body.classList.toggle('shw',on);document.documentElement.classList.toggle('shw',on);if(!on)return;
 const k=scOf();if(k!==cur_){cur_=k;bg_.innerHTML=draw_(k)}
 const bk=$('backBtn');if(!bk.querySelector('svg')){bk.innerHTML=ico_.back;bk.setAttribute('aria-label','Πίσω')}const mb=$('hdBtn');if(mb&&!mb.querySelector('svg'))mb.innerHTML=ico_.menu;
 document.body.dataset.sh=S.phase==='setup'?'setup':S.bb?S.bb.st:'';
 const E=$('bb');if(S.phase!=='bb'||E.dataset.d===E.innerHTML.length+k)return;
 const lg=E.querySelector('.bblogo');if(lg){lg.innerHTML=LOGO_;lg.classList.add('shl')}
 E.querySelectorAll('.tvh').forEach(h=>{const f=h.firstChild;if(f&&f.nodeType===3)f.data=noem(f.data)});
 const h=E.querySelector('.tvhost:not(.good)');if(h&&!h.closest('.shT')){const f=h.firstChild;if(f&&f.nodeType===3)f.data=noem(f.data);const w=el_('div','shT',olga_('-114 -606 228 258'));h.before(w);w.append(h)}
 const dr=E.querySelector('.bbdrum');if(dr)dr.innerHTML=`<svg viewBox="-110 -60 220 120">${eye_(1)}</svg>`;
 E.dataset.d=E.innerHTML.length+k}
{const _s=show;show=function(){const r=_s.apply(this,arguments);dress_();return r}}
{const _r=bbRender;bbRender=function(){const st=S.bb&&S.bb.st+(S.bb.ev&&S.bb.ev.shown?1:0),go=()=>{const r=_r.apply(this,arguments);dress_();return r};if(st!==lst_&&lst_&&S.phase==='bb'&&!calm_){lst_=st;blink_(()=>{});}lst_=st;return go()}}
/* ---------- είσοδος ---------- */
function open_(){const o=el_('div','',`<div class="shBgI">${draw_('ext0')}</div><button class="shBk" aria-label="Πίσω στο σαλόνι">${ico_.back}</button><div class="shLo">${LOGO_}</div><div class="shOl"><p class="shSay">${pick(SAY_)}</p>${olga_('-150 -610 300 620')}</div><div class="shGo"><button id="shGo">Πάμε!</button><button id="shHow">Πώς παίζεται</button></div>`);o.id='shIn';o.setAttribute('role','dialog');o.setAttribute('aria-label','Η Μεγάλη Αδελφή');document.body.append(o);
 o.querySelector('.shBk').onclick=()=>toSalon();$('shGo').onclick=()=>{o.classList.add('out');blink_(()=>o.remove());if(calm_)o.remove()};$('shHow').onclick=()=>{const b=$('salHow');showHow('bb',()=>{})}}
(async()=>{if(!window.ART){await js_('../saloni/art.js');await js_('../saloni/art2.js');await js_('../saloni/retire.js')}
 try{await document.fonts.load('40px Zen','Αδελφή')}catch(e){}
 const t=setInterval(()=>{if(!document.documentElement.classList.contains('ok'))return;clearInterval(t);dress_();if(S.phase==='setup')open_()},50)})();
