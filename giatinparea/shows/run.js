/* Κοινός μηχανισμός: είσοδος, σκηνικό ανά φάση, παρουσιαστής, αλλαγή σκηνής. Μόνο εμφάνιση.
   Τρέχει ΜΕΣΑ στο παιχνίδι (eval, όπως το tv/host.js). Δεν αλλάζει κανόνες, κείμενα ή αποθήκευση. */
const css_=el_('link');css_.rel='stylesheet';css_.href='shows/show.css';document.head.append(css_);
document.body.classList.add('sh-'+SHOW.id);window.SHSC=()=>!SHOW.st?'':S.phase===SHOW.sec?SHOW.id+':'+SHOW.st()+':'+SHOW.scene():S.phase==='setup'?SHOW.id+':cfg:'+SHOW.setup:'';if(SHOW.light)document.body.classList.add('shLt');for(const k in SHOW.css)document.body.style.setProperty('--z'+k,SHOW.css[k]);
const calm_=matchMedia('(prefers-reduced-motion:reduce)').matches;
const LOGO_=SHOW.logo();
const host_=(vb,cls='')=>window.ART?`<svg class="shO up ${SHOW.host[1]} ${cls}" viewBox="${vb}" aria-hidden="true">${ART.DEFS}${ART[SHOW.host[0]](true)}</svg>`:'';
const bg_=el_('div');bg_.id='shBg';document.body.prepend(bg_);const lid_=el_('div','',SHOW.wipe||'<i></i><i></i>');lid_.id='shLid';document.body.append(lid_);
let cur_='',lst_=null;const on_=()=>S.phase===SHOW.sec||S.phase==='setup';
const blink_=()=>{if(calm_)return;lid_.classList.remove('go');void lid_.offsetWidth;lid_.classList.add('go')};
const ico_={back:'<svg viewBox="0 0 24 24"><path d="M15 4l-8 8 8 8" fill="none" stroke="currentColor" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/></svg>',menu:'<svg viewBox="0 0 24 24"><path d="M3 6h18M3 12h18M3 18h18" stroke="currentColor" stroke-width="3.4" stroke-linecap="round"/></svg>'};
/* βγάζει το μικρό emoji μόνο από την αρχή τίτλων και από τα λόγια του παρουσιαστή */
const noem_=e=>{const f=e.firstChild;if(f&&f.nodeType===3&&/[\p{L}\p{N}]/u.test(f.data))f.data=f.data.replace(/^[^\p{L}\p{N}«]+/u,'')};
const HL_='.tvhost,.nthost';
function dress_(){
 const on=on_();document.body.classList.toggle('shw',on);document.documentElement.classList.toggle('shw',on);if(!on)return;
 let k=S.phase==='setup'?SHOW.setup:SHOW.scene()||SHOW.setup;if(k!==cur_){cur_=k;bg_.innerHTML=frame_(k,SHOW.sc[k]())}
 const bk=$('backBtn');if(!bk.querySelector('svg')){bk.innerHTML=ico_.back;bk.setAttribute('aria-label','Πίσω')}const mb=$('hdBtn');if(mb&&!mb.querySelector('svg'))mb.innerHTML=ico_.menu;
 const E=$(SHOW.sec);if(S.phase!==SHOW.sec)return;E.classList.add('shS');
 E.querySelectorAll('.tvlogo:not(.shl),.ntlogo:not(.shl)').forEach(lg=>{const B=[...lg.querySelectorAll('button')];lg.innerHTML=LOGO_;B.forEach(b=>lg.append(b));lg.classList.add('shl')});
 E.classList.toggle('shBig',!!(SHOW.big&&SHOW.big()));
 E.querySelectorAll('.tvh,.nth').forEach(noem_);
 const h=[...E.querySelectorAll(HL_)].find(x=>!x.matches('.good')&&x.textContent.trim().length>24);
 if(h&&!E.querySelector('.shT')){noem_(h);const w=el_('div','shT',host_(SHOW.host[2]));h.before(w);w.append(h)}
 if(SHOW.dress)SHOW.dress(E)}
{const _s=show;show=function(){const r=_s.apply(this,arguments);dress_();return r}}
SHOW.wrap(_r=>function(){const r=_r.apply(this,arguments),k=on_()?SHOW.scene():null;if(lst_&&k&&k!==lst_&&S.phase===SHOW.sec){blink_();snd('whoosh')}lst_=k;dress_();return r});
function open_(){const o=el_('div','',`<div class="shBgI">${frame_('ext',SHOW.sc.ext())}</div><button class="shBk" aria-label="Πίσω στο σαλόνι">${ico_.back}</button><div class="shLo">${LOGO_}</div><div class="shOl"><p class="shSay">${pick(SHOW.say)}</p>${host_(SHOW.host[3])}</div><div class="shGo"><button id="shGo">Πάμε!</button><button id="shHow">Πώς παίζεται</button></div>`);o.id='shIn';o.setAttribute('role','dialog');o.setAttribute('aria-label',SHOW.name);document.body.append(o);
 o.querySelector('.shBk').onclick=()=>toSalon();$('shGo').onclick=()=>{o.classList.add('out');blink_();snd('reveal');setTimeout(()=>o.remove(),calm_?0:200)};/* η αφίσα φαίνεται για λίγο και προχωράει μόνη της. Όποιος ανοίξει τις οδηγίες, τη συνεχίζει με το χέρι */const go_=setTimeout(()=>{if(o.isConnected&&!o.classList.contains('out'))$('shGo').click()},calm_?900:2200);$('shHow').onclick=()=>{clearTimeout(go_);showHow(SHOW.id==='drag'?'drag':SHOW.id,()=>{})}}
(async()=>{if(!window.ART){await js_('../saloni/art.js');await js_('../saloni/art2.js');await js_('../saloni/retire.js')}
 try{await document.fonts.load('40px Zen','Αδελφή')}catch(e){}
 const t=setInterval(()=>{if(!document.documentElement.classList.contains('ok'))return;clearInterval(t);dress_();if(S.phase==='setup')open_()},50)})();
