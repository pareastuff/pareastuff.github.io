/* Αλλαγές του site πάνω στο Drag Race. Φορτώνει μετά το παιχνίδι, ώστε να μένουν και σε νέες εκδόσεις. */
document.head.insertAdjacentHTML('beforeend',`<style>
/* 1. στάδια επεισοδίου */
html.tv .st22 .eprog{top:calc(102px + env(safe-area-inset-top));padding:6px 8px;gap:5px;background:rgba(12,2,12,.86)!important;z-index:6}
html.tv .st22 .eprog span{flex:1 1 auto;margin:0;padding:5px 4px 6px!important;border:0!important;border-radius:4px!important;background:rgba(255,255,255,.14)!important;color:#fff!important;font:600 13px/1.25 Com!important;text-align:center;text-shadow:none;opacity:1}
html.tv .st22 .eprog span.done{background:rgba(255,255,255,.32)!important}
html.tv .st22 .eprog span.now{background:var(--p)!important;color:var(--on)!important;font-weight:800!important;box-shadow:0 0 0 2px #fff}
/* 2. επιλογές σαν κουμπιά */
html.tv .op22:not(.g2){display:grid;gap:9px;margin:10px 0}
html.tv .op22 .opt,html.tv .op22.g2 .opt{background:rgba(255,255,255,.15)!important;background:color-mix(in srgb,var(--p) 30%,var(--d))!important;border:2px solid var(--p)!important;border-radius:8px!important;box-shadow:0 3px 0 rgba(0,0,0,.45)!important;position:relative}
html.tv .op22:not(.g2) .opt{padding:11px 34px 11px 14px!important;min-height:58px}
html.tv .op22:not(.g2) .opt b{font-weight:700;font-size:1.14rem}
html.tv .op22 .opt small{color:rgba(255,255,255,.92)}
html.tv .op22:not(.g2) .opt.ld22:not(.row){padding-left:62px!important}
html.tv .op22:not(.g2) .opt.ld22:not(.row)>b>.x22:first-child{left:10px;top:50%;transform:translateY(-50%);width:40px;height:40px;display:grid;place-items:center;border-radius:6px;background:var(--p);color:var(--on);font-size:1.45rem}
html.tv .op22:not(.g2) .opt:after{display:block!important;content:"›"!important;position:absolute;right:13px;left:auto;top:50%;transform:translateY(-54%);font:700 1.7rem/1 Com;color:var(--l);background:none;width:auto;height:auto}
html.tv .op22 .opt.on{background:var(--p)!important;border-color:#fff!important}
html.tv .op22 .opt.on b,html.tv .op22 .opt.on small,html.tv .op22 .opt.on:after{color:var(--on)!important}
html.tv .op22 .opt:active{transform:translateY(3px);box-shadow:none!important}
/* 6. «Περισσότερα» */
html.tv .mr22{background:var(--q);color:var(--d);border-radius:8px;padding:10px 14px;margin:14px 0 4px;min-height:50px;font-weight:600;box-shadow:0 3px 0 rgba(0,0,0,.45)}
html.tv .mr22 b{font-weight:800;white-space:nowrap}
html.tv .mr22 *{color:var(--d)!important}
html.tv .mr22:active{transform:translateY(3px);box-shadow:none}
/* 4. «Έτοιμο» στον σχεδιαστή */
html.tv .ft22 .dn23{flex:0 0 auto;width:auto!important;background:var(--q)!important;color:var(--d)!important;font:900 1.3rem/1 Sof!important;padding:6px 12px}
.ft22.h23 .pri{width:auto;min-width:0}
.ft22.h23 .au22b{flex:0 0 27%;padding:6px 4px}
html.tv .ft22.h23 .au22b{font-size:1rem!important}
/* 8-9. πασαρέλα: όλη η οθόνη για το look */
html.tv #app.rw23{display:flex;flex-direction:column;height:100vh;height:100dvh;min-height:560px!important;padding-bottom:0;box-sizing:border-box}
#app.rw23>.top{flex:none}
html.tv #app.rw23>.st22{flex:1 1 0;min-height:0;height:auto!important}
#app.rw23 .tt22,#app.rw23 .mr22,#app.rw23 .thd,#app.rw23 .sbar{display:none!important}
html.tv #app.rw23 .st22 .eprog{top:calc(62px + env(safe-area-inset-top))}
html.tv #app.rw23 .st22.full .rwstage{height:calc(100% - 112px - env(safe-area-inset-top))}
#app.rw23 .rwwalk{cursor:zoom-in}
#app.rw23 .fd22{height:26px}
.zh23{position:absolute;right:12px;bottom:12px;z-index:5;border:0;border-radius:8px;background:rgba(12,2,12,.82);color:#fff;font:700 .95rem/1 Com;padding:11px 13px;min-height:44px}
.rp23{flex:none;padding:6px 0 calc(12px + env(safe-area-inset-bottom));position:relative;z-index:2}
.rp23 .pz22{margin:0;padding:0}
.rp23 .pt23{display:flex;justify-content:space-between;gap:10px;align-items:baseline;margin:0 0 6px;font:700 1.05rem/1.25 Com;color:#fff}
.rp23 .pt23 small{font:500 .9rem/1.25 Com;color:var(--l)}
.ps23{display:flex;gap:8px;overflow-x:auto;margin:0 -14px;padding:0 14px 4px;scrollbar-width:none}
.ps23::-webkit-scrollbar{display:none}
.ps23 .c22{flex:0 0 78px}
.ps23 .pic22{height:86px!important}
.rp23 .fr22{margin:3px 0}
.rp23 .ch23{display:flex;gap:8px;overflow-x:auto;margin:6px -14px 8px;padding:0 14px;scrollbar-width:none}
.rp23 .ch23::-webkit-scrollbar{display:none}
.ch23 button{flex:none;border:0;border-radius:8px;background:rgba(255,255,255,.16);color:#fff;font:600 .92rem/1 Com;padding:0 12px;min-height:40px}
.rp23 .b.pri{width:100%;margin:0;position:static!important}
/* 9. κριτική */
.st22 .sc22{display:none}
.cq23{margin:14px 0 18px}
.cq23>header{display:flex;justify-content:space-between;align-items:center;gap:12px;border-bottom:3px solid var(--p);padding-bottom:7px;margin-bottom:10px}
.cq23>header b{font:900 1.5rem/1.1 Sof;color:#fff}
.cq23>header small{display:block;font:500 .95rem/1.3 Com;color:var(--l)}
.sc23{flex:none;background:#fff;color:#1a0a02;font:900 1.9rem/1 Sof;padding:8px 12px;border-radius:6px;transform:rotate(-3deg)}
.sc23 i{font:700 1rem/1 Com;font-style:normal}
.lk23{display:flex;gap:14px;align-items:flex-start}
.lk23>button{flex:none;border:2px solid var(--p);border-radius:8px;background:rgba(255,255,255,.1);padding:4px 4px 8px;color:#fff;font:600 .85rem/1.2 Com;width:112px;cursor:zoom-in;overflow:hidden}
.lk23>button img{display:block;margin:0 auto 4px;width:100px;height:auto}
.lk23>div{flex:1;min-width:0}
.cm23{margin:0 0 11px;font:400 1.03rem/1.4 Com;color:#fff}
.cm23 b{display:block;color:var(--l);font-weight:700;font-size:.95rem}
.vd23{background:var(--p);color:var(--on);border-radius:8px;padding:11px 14px;font:700 1.08rem/1.35 Com;margin:6px 0 14px}
.vd23 *{color:var(--on)!important}
.crit [data-z23]{cursor:zoom-in}
.su23{margin:2px 0 8px!important;font:600 1.05rem/1.3 Com;color:var(--l)}
.hs23{display:flex;justify-content:space-between;align-items:center;gap:12px;margin-bottom:10px}
/* σελίδες αντί για scroll */
html.tvs #app{padding-bottom:calc(12px + env(safe-area-inset-bottom))}
.hd23{display:none!important}
.st22.sm23 .sbar{display:none}
html.tv .st22.sm23 .eprog{top:calc(62px + env(safe-area-inset-top))}
html.tv .nx23{width:100%;margin:10px 0 0;position:static!important}
#app.pg23>:not(.top):not(.st22){animation:pg23 .35s ease-out}
@keyframes pg23{from{opacity:0}}
html.tvs #app .rv{gap:6px}
#app .ms23{display:grid!important;grid-template-columns:repeat(5,1fr)!important;gap:4px!important}
#app .ms23>*{padding:4px 2px!important;margin:0!important;min-height:0!important}
#app .ms23 small{display:none}
#app .ms23 b,#app .ms23 .mn,#app .ms23 .qn{font-size:.74rem!important;line-height:1.1}
#app .ms23 .av,#app .ms23 .qa{width:46px!important;height:46px!important}
html.tvs #app .rv.m23{grid-template-columns:repeat(5,1fr);gap:5px}
html.tvs #app .rv.m23 .fc{height:102px}
html.tvs #app .rv.m23 .fr b,html.tvs #app .rv.m23 .fr .mn{font-size:.66rem!important;text-align:center}
html.tvs #app .rv.m23 .badge{font-size:.62rem;padding:2px 5px}
html.tvs #app .rv.m23 .fr>.av,html.tvs #app .rv.m23 .fr>.qa,html.tvs #app .rv.m23 .fr>.qbox{width:46px!important;height:46px!important}
html.w23 .rv .fc{animation:none!important}
.st22.dl22 .duel{bottom:62px}
.st22.sm23 .bu22{display:none}
.duel .dq small{background:rgba(12,2,12,.8);color:#fff;padding:1px 9px}
/* δράμα */
.fx23{color:var(--l);font:600 1rem/1.4 Com;margin:4px 0 10px!important}
.cq22b{font:500 1.35rem/1.4 Com!important;color:#fff;margin:6px 0 12px!important}
/* 5. look από κοντά */
.zm23{position:fixed;inset:0;z-index:9999;background:radial-gradient(circle at 50% 38%,#6b4a78,#1c0c22 75%);display:flex;flex-direction:column;padding:env(safe-area-inset-top) 0 env(safe-area-inset-bottom);touch-action:manipulation}
.zm23 header{display:flex;justify-content:space-between;align-items:center;padding:10px 14px;color:#fff;font:800 1.2rem/1.2 Com}
.zm23 button{border:0;border-radius:8px;min-height:46px;font:700 1rem/1 Com;padding:0 14px;background:rgba(255,255,255,.18);color:#fff}
.zm23 .zv23{flex:1;min-height:0;display:flex;justify-content:center;align-items:center;overflow:hidden}
.zm23 .zv23>svg,.zm23 .zv23>*{width:100%!important;height:100%!important;max-width:none}
.zm23 .zv23 svg{width:100%!important;height:100%!important}
.zm23 footer{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;padding:10px 14px 14px}
.zm23 footer button{padding:0 4px;font-size:.95rem}
.zm23 footer .on{background:#fff;color:#1c0c22}
/* 7. αλλαγή στιγμής */
.tr23{position:fixed;inset:0;z-index:9990;display:grid;place-content:center;text-align:center;background:radial-gradient(circle at 50% 45%,#e82a84,#b3125f 85%);color:#fff;opacity:0;transition:opacity .45s ease-in-out}
.tr23.in{opacity:1}
.tr23.out{opacity:0;transition-duration:.7s;pointer-events:none}
.tr23>*{padding:0 24px;opacity:0;animation:tr23t .7s .2s ease-out forwards}
.tr23 b{font:900 3.1rem/1.05 Sof;color:#fff}
.tr23 span{font:500 1.15rem/1.4 Com;margin-top:10px;color:#ffe3ef;animation-delay:.35s}
@keyframes tr23t{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}
html.w23 .rwwalk,html.w23 .rwwalk *,html.w23 .rwflash{animation:none!important}
html.w23 .rwwalk{opacity:0}
@media(prefers-reduced-motion:reduce){@keyframes tr23t{to{opacity:1}}}
</style>`);
(()=>{
const q=(s,r=document)=>r.querySelector(s),bad=e=>console.error('extra',e),auto=()=>{try{return typeof AUTO!=='undefined'&&!!AUTO}catch(e){return false}};

/* ---- 7. κάρτα όταν αλλάζει η στιγμή ---- */
function phase(){const S=G&&G.season,c=S&&S.cur;if(!c||NAV==='menu')return;const n=CH[c.type]?CH[c.type].n:'',th=c.theme?c.theme[0]:'',st=S.stage;
 const P={intro:['ep','Επεισόδιο '+S.ep,c.title||''],mini:pend23()?['wr','Werk Room','Κάτι συμβαίνει…']:['mini','Mini Challenge',''],challenge:['maxi','Maxi Challenge',n],walk:['maxi','Maxi Challenge',n],work:['maxi','Maxi Challenge',n],perf:['maxi','Maxi Challenge',n],runway:c.look?['show','Category is…',th]:['rw','Runway','Ώρα για το look σου'],judge:['judge','Οι κριτές','Ώρα για σχόλια'],untucked:['unt','Untucked',''],results:['res','Η απόφαση',''],lipsync:['ls','Lip Sync','']}[st];
 return P&&[S.no+'-'+S.ep+'-'+P[0],P[1],P[2]]}
const face=p=>`<b>${esc(p[1])}</b>${p[2]?`<span>${esc(p[2])}</span>`:''}`;
const calm=()=>auto()||M.set&&M.set.fast||!tvOn();
/* swap: σβήνει απαλά η παλιά οθόνη, αλλάζει από πίσω, και ανοίγει απαλά η νέα */
let inSwap=null;
function curtain(swap){const p=phase();if(!p||G.season.ph23===p[0])return false;G.season.ph23=p[0];if(inSwap&&inSwap.isConnected){inSwap.innerHTML=face(p);return false}document.querySelectorAll('.tr23').forEach(e=>e.remove());const H=document.documentElement;H.classList.remove('w23');if(calm())return false;
 const o=document.createElement('div');o.className='tr23';if(!swap){o.style.transition='none';o.classList.add('in')}o.innerHTML=face(p);document.body.append(o);H.classList.add('w23');let ready=!swap,gone=0;
 const end=()=>{if(gone||!ready)return;gone=1;o.style.transition='';void o.offsetWidth;o.classList.add('out');if(document.querySelectorAll('.tr23:not(.out)').length===0)H.classList.remove('w23');setTimeout(()=>o.remove(),720)};
 if(swap){void o.offsetWidth;o.classList.add('in');setTimeout(()=>{ready=1;inSwap=o;try{swap()}catch(e){bad(e)}inSwap=null},470)}o.onclick=end;setTimeout(end,swap?1750:1500);return true}
resume=(b=>function(){const A=arguments;try{if(curtain(()=>b.apply(this,A)))return}catch(e){bad(e)}return b.apply(this,A)})(resume);
R=(b=>function(){const a=$('app');a&&a.classList.remove('rw23');if(a)a.style.visibility='';document.querySelectorAll('.zm23').forEach(e=>e.remove());const r=b.apply(this,arguments);try{curtain()}catch(e){bad(e)}return r})(R);

/* ---- 3. παρασκήνια: το πολύ μία φορά ανά 3-4 επεισόδια ---- */
runwayScreen=(b=>function(){const S=G.season,c=S.cur;if(!c.look&&!c.bs&&!auto()){if(S.ep-(S.bsEp||0)<3)c.bs=1;const r=b.apply(this,arguments);if(c.bsI!=null)S.bsEp=S.ep;c.bs=1;saveG();return r}return b.apply(this,arguments)})(runwayScreen);

/* ---- 4. «Έτοιμο» από οποιοδήποτε βήμα ---- */
ui22=(b=>function(){const r=b.apply(this,arguments);try{const x=$('x22'),f=x&&x.parentNode;if(f){let d=q('.dn23',f);const last=(D22().t22||0)>=6;if(last){d&&d.remove();f.classList.remove('h23')}else if(!d){d=document.createElement('button');d.className='b dn23';d.textContent='Έτοιμο';d.onclick=()=>step22(7);x.before(d);f.classList.add('h23')}}}catch(e){bad(e)}return r})(ui22);

/* ---- 5. το look από κοντά ---- */
window.zoom23=function(av,look,name){let s;try{s={...st21(av,look)};if(look&&look.n21&&look.n21.pose!=null)s.pose=look.n21.pose;if(look&&look.po22&&look.po22.length)s.pose=look.po22[look.po22.length-1]}catch(e){return bad(e)}
 const vb=QX.vbOf(s),V=[['Ολόκληρη',vb.startsWith('0')?'-20 -68 440 950':vb],['Πρόσωπο',QX.faceVB(s)],['Πάνω','10 60 380 460'],['Κάτω','0 440 400 460']];
 const o=document.createElement('div');o.className='zm23';o.innerHTML=`<header><span>${esc(name||'')}</span><button>Κλείσιμο</button></header><div class="zv23"></div><footer>${V.map(v=>`<button>${v[0]}</button>`).join('')}</footer>`;
 const v=q('.zv23',o),B=[...o.querySelectorAll('footer button')];let at=0;const show=i=>{at=i;v.innerHTML=QX.live(s,V[i][1],{});B.forEach((e,k)=>e.classList.toggle('on',k===i))};B.forEach((e,i)=>e.onclick=()=>show(i));v.onclick=()=>show((at+1)%V.length);q('header button',o).onclick=()=>o.remove();document.body.append(o);show(0)};
const myLook=()=>{const c=G.season.cur;return c.look||c.ball&&c.ball[2]||null};
const thumb23=l=>{const s=st21(meQ().av,l);return img21(s,'cq23',()=>QX.lite(QX.draw(s,'0 -90 400 970')),100,240)};
window.zoomMe23=()=>zoom23(meQ().av,myLook(),G.me.name);
addEventListener('click',e=>{const t=e.target;if(!t.closest)return;if(t.closest('.rwwalk')&&t.closest('#app.rw23'))return zoomMe23();
 const z=t.closest('[data-z23]');if(z){const x=Qid(z.dataset.z23);return x&&zoom23(x.av,G.season.cur.npcL&&G.season.cur.npcL[x.id],x.name)}
 const l=t.closest('.li22');if(l){const i=[...document.querySelectorAll('.li22')].indexOf(l),L=(G.season.looks||[]).slice().reverse()[i];L&&zoom23(G.me.av,L,L.theme||'')}});

/* ---- 8-9α. πασαρέλα και πόζα, χωρίς κριτική ---- */
const talk=()=>{const c=G.season.cur;return c.lc23||(c.lc23={})};
pzH22=(b=>function(){if(!tvOn())return b.apply(this,arguments);const c=G.season.cur,l=c.look,S=l.po22||[],h=document.createElement('div');h.innerHTML=b.apply(this,arguments);
 if(S.length>=3){const f=c.fr22;return`<div id="pz22" class="pz22"><div class="pt23"><span>Το κοινό</span><small>+${fans(f.n)} followers</small></div>${f.t.slice(0,2).map((t,i)=>`<div class="fr22"><b>@${f.h[i]}</b><span>${t}</span></div>`).join('')}</div>`}
 return`<div id="pz22" class="pz22"><div class="pt23"><span>Πόζα ${S.length+1} από 3</span><small>Ό,τι ταιριάζει στο ${STYLES[l.st].n}</small></div><div class="ps23">${(q('.pg3',h)||{}).innerHTML||''}</div></div>`})(pzH22);
window.sig23=()=>{document.querySelectorAll('.sh22').forEach(e=>e.remove());const o=document.createElement('div');o.className='sh22';o.innerHTML=`<div class="sb22"><header><h2>Signature</h2><button class="cl22">Κλείσιμο</button></header><div class="bd22">${sgH22()}</div></div>`;o.onclick=e=>{if(e.target===o||e.target.closest('.cl22'))o.remove()};document.body.append(o)};
runwayShow=(b=>function(){const r=b.apply(this,arguments);try{const a=$('app'),c=G.season.cur,l=c.look,w=q('.rwwalk',a),stg=w&&w.closest('.rwstage');if(!l||!a)return r;
 const n=q('.narr',a);if(n&&!talk().n){talk().n=n.innerHTML.split(/<br\s*\/?>/);saveG()}
 if(!tvOn()||!stg)return r;const top=q('.top',a),ep=q('.eprog',a),scn=q(':scope>.scn',a);[...a.children].forEach(e=>{if(e!==top&&e!==ep&&e!==scn)e.remove()});const tt=q('.tt',top);if(tt)tt.textContent=c.theme?c.theme[0]:'Runway';
 a.append(stg);stg.insertAdjacentHTML('beforeend','<button class="zh23" onclick="zoomMe23()">Από κοντά</button>');
 a.insertAdjacentHTML('beforeend',`<div class="rp23">${l.n21?pzH22():''}<div class="ch23"><button onclick="runwayShow()">Ξανά το περπάτημα</button><button onclick="lookPng()">Αποθήκευση look</button>${l.n21?'<button onclick="sig23()">Signature</button>':''}<button onclick="lbk22()">Lookbook</button></div>${btn('Στους κριτές ›',"go('judge')",'pri')}</div>`);a.classList.add('rw23')}catch(e){bad(e)}return r})(runwayShow);
let fitT=0;const refit=n=>{const a=$('app');if(!a||!a.isConnected||a.classList.contains('rw23')||!document.documentElement.classList.contains('tvs'))return;if(!a.querySelector('details[open]')&&a.getBoundingClientRect().height>innerHeight+2)try{fit23(a)}catch(e){bad(e)}if(n<2)fitT=setTimeout(()=>refit(n+1),250)};
fitS22=(b=>function(){const a=$('app');if(a&&a.classList.contains('rw23'))return;const r=b.apply(this,arguments);try{fit23(a);clearTimeout(fitT);fitT=setTimeout(()=>refit(0),50)}catch(e){bad(e)}return r})(fitS22);

/* ---- 9β. κριτική: look χωρίς βαθμό, challenge με βαθμό ---- */
function build(){const c=G.season.cur,T=talk();if(T.done)return T;const M0=myCritique(true),host=CC().host,crit=CC().critic,l=myLook(),strip=h=>{const d=document.createElement('div');d.innerHTML=h;return d.textContent.replace(/^[^\p{L}\p{N}«]+/u,'').trim()};
 const VD=Object.values(JL.verdict),NO=/Bottom|κορυφή|Ελπίζαμε σε περισσότερα|ανέβηκες από|Είπες στον|Σε ανέβασε|κέρδισε, αλλά/i;
 M0.forEach(x=>{VD.forEach(v=>x[1]=x[1].split(v).join(''));x[1]=(x[1].match(/[^.!;…]+[.!;…]+[»)]*|[^.!;…]+$/g)||[]).filter(z=>!NO.test(z)).join('').trim()});
 const L=[],C=[],names=[host,crit,c.guest,...(c.judges||[])].filter(Boolean),full=n=>{n=strip(n);if(n==='Ru')return host;if(n==='Michelle')return crit;return names.find(x=>strip(x).split(' ')[0]===n.split(' ')[0])||n},add=(A,n,t)=>{t=strip(t||'');if(!t)return;t=t.replace(/^«|»$/g,'');n=strip(full(n));const e=A.find(x=>x[0]===n);if(e){if(e[1].length<2&&!e[1].includes(t))e[1].push(t)}else if(A.length<4)A.push([n,[t]])};
 const line=h=>{const m=h.match(/<b>(.*?):?<\/b>:?\s*(.*)$/s);if(m)return[m[1],m[2]];return/«/.test(h)?[(c.judges||[host])[0],h.slice(h.indexOf('«'))]:null};
 (T.n||[]).map(line).filter(Boolean).forEach(x=>add(L,...x));
 const CR=M0.find(x=>x[0].includes('💄'));if(CR)add(L,crit,CR[1]);
 if(l)lookCrit(l,c).map(line).filter(Boolean).forEach(x=>add(L,...x));
 M0.filter(x=>x!==CR).forEach(([n,t])=>{const m=t.match(/^Λατρεύω το [^!]*! ?|Δεν είμαι fan του .*? αλλά το τόλμησες\. ?/);if(m)t=t.replace(m[0],'');add(C,n,t)});
 const p=Math.max(1,Math.min(10,c.perf.me??5)),v=Math.max(2,Math.min(10,.5*p+.5*(9.6-5.8*rankPct(c.perf,'me'))));T.sc=Math.round(v*2)/2;const base=Math.floor(T.sc);T.pads=[0,1,2,3,4].map(i=>Math.max(1,Math.min(10,Math.round(T.sc+[0,.5,-.5,1,-1][i]))));T.L=L;T.C=C;T.done=1;delete T.n;saveG();return T}
window.judge23=n=>{G.season.cur.jp23=n;saveG();judgeScreen()};
judgeScreen=(b=>function(){if(!auto()&&ask23())return;const r=b.apply(this,arguments);try{const a=$('app'),S=G.season,c=S.cur,J=q('.judges',a);if(!J||!c.place||!c.place.me||!c.perf)return r;const T=build(),P=c.place,l=myLook(),two=!auto(),pg=two?c.jp23||0:2;
 a.querySelectorAll('.jpad').forEach((e,i)=>e.textContent=T.pads[i%5]);
 const ids=c.sorted.filter(x=>['WIN','TOP2','HIGH'].includes(P[x])).concat(c.sorted.filter(x=>['LOW','BTM2'].includes(P[x])));
 [...a.querySelectorAll('.crit')].forEach((e,i)=>{if(e.classList.contains('me'))return e.remove();const f=e.firstElementChild;if(f&&ids[i]&&c.npcL&&c.npcL[ids[i]])f.dataset.z23=ids[i]});
 /* πάνε στα «Περισσότερα»: ζωγραφίζονται τώρα, αλλιώς μένουν κενές */
 a.querySelectorAll('.crit img[data-p21]').forEach(e=>{const w=WAIT21.get(e.dataset.p21);if(w){e.removeAttribute('data-p21');e.src=url21(...w)}});
 /* καμία ένδειξη θέσης: φεύγουν safe, tops, bottoms, νικήτρια ομάδα, και οι άλλες μπαίνουν ανακατεμένες */
 a.querySelectorAll('.card,h3').forEach(e=>e.remove());const nr=q(':scope>.narr',a);nr&&nr.remove();const cr=[...a.querySelectorAll('.crit')];if(cr.length){J.insertAdjacentHTML('afterend','<h3>Για τις άλλες queens</h3>');cr.map(e=>[sd22(S.ep,q('.qn',e)?q('.qn',e).textContent:''),e]).sort((x,y)=>x[0]-y[0]).reverse().forEach(x=>q('h3',a).after(x[1]))}
 const cm=A=>A.map(([n,t])=>`<p class="cm23"><b>${esc(n)}</b>${t.map(x=>'«'+esc(x)+'»').join(' ')}</p>`),L=cm(T.L),C=cm(T.C);
 const look=`<h2>Το look σου</h2><p class="su23">${esc(c.theme?c.theme[0]:'')}</p><div class="lk23"><button onclick="zoomMe23()">${thumb23(l)}Από κοντά</button><div>${L.slice(0,2).join('')}</div></div>${L.slice(2).join('')}`,ch=`<h2>Το challenge σου</h2><div class="hs23"><p class="su23">${esc(CH[c.type].n)}</p><span class="sc23">${String(T.sc).replace('.',',')}<i>/10</i></span></div>${C.join('')}`;
 J.insertAdjacentHTML('afterend',pg===2?look+ch:pg===1?ch:look);J.remove();if(pg===0){const n=q('button.b.pri',a);n.textContent='Για το challenge ›';n.setAttribute('onclick','judge23(1)')}else if(pg===1){const n=q('.top .ib',a);n&&n.setAttribute('onclick','judge23(0)')}}catch(e){bad(e)}return r})(judgeScreen);

/* ---- σελίδες αντί για scroll: ό,τι δεν χωράει πάει στην επόμενη ---- */
const PG={k:'',p:0};
function split23(e){if(e.children.length<2||e.matches('button,.rv,.duel,.grid2,details,table,.pgo22,p,.lk23,.hs23,.chips,.song,.lsduo,.duo,.row,.kv,.lsm,.pz22,.conf-b,.mirror17,.bl,.br'))return null;const cs=getComputedStyle(e),n=cs.display.includes('grid')?cs.gridTemplateColumns.split(' ').length:1;if(cs.display==='flex'&&!cs.flexDirection.startsWith('column'))return null;
 const K=[...e.children],out=[];for(let i=0;i<K.length;i+=n){const w=e.cloneNode(false);if(i)w.removeAttribute('id');w.append(...K.slice(i,i+n));out.push(w)}e.replaceWith(...out);return out}
function stage23(a,st,H){st.style.height=H+'px';const n=q('.in22',st),ep=q('.eprog',st),sb=q('.sbar',st),t=q(':scope>.top',a);if(n){const lim=ep&&ep.offsetHeight?ep.offsetTop+ep.offsetHeight:sb&&sb.offsetHeight?sb.offsetTop+sb.offsetHeight:t?t.offsetHeight:62,k=Math.min((st.clientWidth||390)/390*1.12,Math.max(.4,(H-lim-6)/(+st.dataset.h||330)));n.style.transform=`translateX(-50%) scale(${k.toFixed(3)})`}}
function fit23(a){if(!a)return;const st=q(':scope>.st22',a);if(!st||auto()||!document.documentElement.classList.contains('tvs'))return;const c=G.season.cur||{};
 if(G.season.stage==='untucked'||c.ak23&&!c.ak23.done&&G.season.stage==='judge')a.querySelectorAll('.mr22').forEach(e=>e.remove());
 const cf=q('[data-cf23]',a);if(cf&&!st.dataset.cf){st.dataset.cf=1;const w=Qid(cf.dataset.cf23),n=q('.in22',st);st.dataset.h=368;if(w&&n)n.innerHTML=solo22(w,{pose:11,expr:cf.dataset.ex||'smirk'},null)}
 const rv=q('.rv',a);if(rv){rv.classList.toggle('m23',rv.children.length>9);a.querySelectorAll('.why17,:scope>.narr,.mr22').forEach(e=>e.remove())}
 if(G.season.stage==='mini')a.querySelectorAll(':scope>.autoB').forEach(e=>{e.remove();IN22.push(e)});a.querySelectorAll('.nx23').forEach(e=>e.remove());a.querySelectorAll('.hd23').forEach(e=>e.classList.remove('hd23'));st.classList.remove('sm23');a.classList.remove('pg23');
 const vh=innerHeight,ht=()=>{const m=a.style.minHeight;a.style.minHeight='0';const h=a.getBoundingClientRect().height;a.style.minHeight=m;return h},H0=parseFloat(st.style.height)||320;
 const grow=()=>{st.style.height='0px';const rest=ht();const H=Math.min(560,vh-rest);st.classList.toggle('sm23',H<330+(q('.top',a)?q('.top',a).offsetHeight-62:0));stage23(a,st,H);return H};
 if(ht()+(q('.eprog',st)?24:0)<=vh+1){const x=Math.min(H0+24,vh-(ht()-H0));stage23(a,st,Math.max(H0,x));return}
 st.classList.add('sm23');const ep=q('.eprog',st),HC=(ep?ep.offsetTop+ep.offsetHeight:q(':scope>.top',a).offsetHeight)+112;stage23(a,st,HC);
 if(ht()<=vh+1){grow();return}
 let B=[...a.children].filter(e=>!e.matches('.top,.st22,.tt22,.scn,.minipv')&&e.offsetHeight>0);{const D=B.filter(e=>e.matches('button.b.pri')).pop(),X=B.filter(e=>e.matches('.autoB'));if(D&&!X.includes(D))X.push(D);X.forEach(e=>a.append(e));B=B.filter(e=>!X.includes(e)).concat(X)}
 const mr=B.find(e=>e.matches('.mr22'));B=B.filter(e=>e!==mr);if(mr)a.append(mr);
 const nx=document.createElement('button');nx.className='b pri nx23';nx.textContent='Συνέχεια ›';a.append(nx);
 let first=0;const show=(L,nav)=>{const s=new Set(L);B.forEach(e=>e.classList.toggle('hd23',!s.has(e)));mr&&mr.classList.toggle('hd23',!!first);nx.classList.toggle('hd23',!nav)},ok=(L,nav)=>{show(L,nav);return ht()<=vh+1};
 const P=[];let i=0,g=0;while(i<B.length&&g++<90){if(P.length&&ok(B.slice(i),false)){P.push(B.slice(i));break}const cur=[];while(i<B.length&&ok(cur.concat(B[i]),true))cur.push(B[i++]);
  if(!cur.length){const o=split23(B[i]);if(o){B.splice(i,1,...o);continue}cur.push(B[i++])}
  const head=e=>{const n=B[B.indexOf(e)+1];return/^H\d$/.test(e.tagName)||e.children.length===1&&/^H\d$/.test(e.firstElementChild.tagName)||e.matches('.pgo22')||n&&n.matches('.op22')&&!e.matches('.op22')&&e.offsetHeight<90};
  while(cur.length>1&&i<B.length&&head(cur[cur.length-1])){cur.pop();i--}
  P.push(cur);first=1}
 const k=(G.season.no+'|'+G.season.ep+'|'+G.season.stage+'|'+(q('.tt22',a)||{}).textContent+'|'+(c.jp23||0)+'|'+((P[0]||[]).filter(e=>!e.matches('button,.op22')).map(e=>e.textContent).join('')).replace(/\d+/g,'').slice(0,160));
 if(PG.k!==k){PG.k=k;PG.p=0}PG.p=Math.min(PG.p,P.length-1);
 const go_=()=>{first=PG.p;const pg=P[PG.p]||[];nx.textContent=pg.some(e=>e.matches('.op22'))?'Κι άλλες επιλογές ›':'Συνέχεια ›';show(P[PG.p]||[],PG.p<P.length-1);grow();a.classList.remove('pg23');void a.offsetWidth;a.classList.add('pg23')};const hb=q('.top .ib',a);if(hb&&!hb.dataset.pg){hb.dataset.pg=1;hb.addEventListener('click',e=>{if(PG.p>0&&q('.nx23',a)){e.stopImmediatePropagation();e.preventDefault();PG.p--;q('.nx23',a).back()}},true)}nx.back=()=>go_();nx.onclick=()=>{PG.p++;go_();scrollTo(0,0);const im=a.querySelectorAll('img[data-p21]');im.length&&fill21()};go_()}

meet=(b=>function(){const r=b.apply(this,arguments);try{if(tvOn()){const e=q('#app .cast');if(e&&e.children.length>9)e.classList.add('ms23')}}catch(e){bad(e)}return r})(meet);

/* ---- αποτέλεσμα mini: δική του σελίδα, πριν ξεκινήσει το maxi ---- */
miniScreen=(b=>function(){const S=G.season,c=S.cur;if(auto())return b.apply(this,arguments);if(pend23())return drama23();if(c.cfm23&&!c.cfm23.done)return conf23();if(c.mini&&S.stage==='mini'){c.miniSkip=1;c.miniShown=1;saveG();return _ms180.apply(this,arguments)}return b.apply(this,arguments)})(miniScreen);

/* ---- lip sync: πρώτα η μάχη, μετά η απόφαση, μία φορά ---- */
lsResult=(b=>function(){const c=G.season.cur,l=c.ls,a=$('app');if(auto()||!l||!l.pair)return b.apply(this,arguments);const A=l.pair.map(Qid);
 if(!l.pf23&&!c.sh22&&!l.pair.includes('me')&&A[0]&&A[1]&&tvOn()){l.pf23=1;saveG();const lk=x=>c.npcL&&c.npcL[x]||null;
  R(`${hdr('Lip Sync')}<div class="center res"><h2>Δίνουν τα πάντα!</h2><div class="song">🎵 ${esc(l.song[0])} · ${esc(l.song[1])}</div><div class="duel">${A.map((e,i)=>`<div class="dq ${i?'b':'a'}">${avatarFull(e.av,150,!1,!1,lk(l.pair[i]))}<small>${esc(e.name)}</small></div>`).join('<div class="vs">VS</div>')}<div class="moves">${shuffle(['💃 Spin','🤸 Split','💀 Death drop','🔥 Hair flip','✨ Vogue hands']).slice(0,3).map((m,i)=>`<span style="animation-delay:${(.4+.9*i).toFixed(1)}s">${m}</span>`).join('')}</div></div></div>${btn('Η απόφαση ›','lsResult()','pri')}`,'stage');return}
 const first=!c.sh22,r=b.apply(this,arguments);try{const mo=q('.mo22.sh22m'),B=[...a.querySelectorAll('button.b')];if(first&&mo&&B.length===1&&!c.xNote){a.style.visibility='hidden';const n=B[0],t=setInterval(()=>{if(mo.isConnected&&!mo.classList.contains('out'))return;clearInterval(t);if(n.isConnected)n.click();a.style.visibility=''},60)}else{const d=q('.duel',a);d&&d.remove()}}catch(e){a.style.visibility='';bad(e)}return r})(lsResult);

/* ==== ΔΡΑΜΑ ==== */
/* v:1 μαζί σου, v:2 ανάμεσα σε άλλες δύο. s: «για…», j: πώς το λέει ο host */
const DR=[
{v:1,s:'για την κόλλα της περούκας',j:'κάποια έχασε την κόλλα της περούκας της',t:'Στον πάγκο λείπει κάτι.',l:'Ποια πήρε την κόλλα της περούκας μου; Και γιατί κοιτάς το πάτωμα;',o:[['«Αν ήθελα κόλλα, δεν θα έπαιρνα τη δική σου. Φαίνεται ότι δεν κολλάει.»','Ανοίγει το στόμα. Το κλείνει. Φεύγει.'],['«Ψάξε στο μέτωπό σου, εκεί είναι όλη.»','Γελάει όλο το δωμάτιο. Στο τέλος κι εκείνη, λίγο.'],['Ψάχνετε μαζί και τη βρίσκετε κάτω από την τσάντα της','«Οκ. Συγγνώμη. Έχω να κοιμηθώ από την Τρίτη.»']]},
{v:1,s:'για την εύνοια των κριτών',j:'κάποια λέει ότι σου έχουμε αδυναμία',t:'Η κουβέντα πάει στους κριτές.',l:'Ας το πούμε όλες: σε εσένα συγχωρούν πράγματα που εμάς θα μας έστελναν σπίτι.',o:[['«Δεν με συγχωρούν. Με χειροκροτούν. Υπάρχει διαφορά.»','«Ορίστε. Αυτό ακριβώς εννοώ.»'],['«Έχω φωτογραφίες τους. Μην το πεις πουθενά.»','Για τρία δευτερόλεπτα το πιστεύει.'],['«Το καταλαβαίνω. Κι εγώ το σκέφτομαι για άλλες.»','Κουνάει το κεφάλι. «Τουλάχιστον το λες.»']]},
{v:1,s:'για όσα είπες πίσω από την πλάτη της',j:'ακούστηκαν λόγια πίσω από πλάτες',t:'Κάποια μίλησε. Και το έμαθε λάθος άνθρωπος.',l:'Έμαθα ότι είπες πως το drag μου είναι «αποκριάτικο». Πες το μου τώρα, μπροστά μου.',o:[['«Αποκριάτικο. Ορίστε. Και είμαστε και εκτός εποχής.»','Κάποια αφήνει το πιρούνι της. Δεν ακούγεται τίποτα.'],['«Είπα “καρναβαλικό”. Η Βενετία είναι τέχνη.»','Δεν ξέρει αν πρέπει να θυμώσει. Αποφασίζει όχι.'],['«Το είπα και ήταν άδικο. Συγγνώμη.»','Περίμενε καβγά. Της βγαίνει μια αγκαλιά.']]},
{v:1,s:'για το ίδιο concept',j:'δύο queens είχαν την ίδια ιδέα',t:'Ανοίγεις τα υφάσματά σου. Απέναντι, ακριβώς τα ίδια.',l:'Πλάκα μου κάνεις. Αυτό το concept το έλεγα από χθες, φωναχτά!',o:[['«Το έλεγες. Εγώ θα το φορέσω.»','«Θα δούμε ποια το φόρεσε καλύτερα.» Το ψαλίδι κόβει πιο δυνατά.'],['«Ωραία, δίδυμες. Εγώ είμαι η όμορφη.»','«Εγώ είμαι αυτή με το ταλέντο.» Πάτε πάτσι.'],['Αλλάζετε και οι δύο κάτι μικρό','Βγαίνει καλύτερο και για τις δύο. Ενοχλητικό, αλλά αληθινό.']]},
{v:1,s:'για το makeup σου',j:'έπεσαν σχόλια για ένα makeup',t:'Βάφεσαι. Νιώθεις ένα βλέμμα στον καθρέφτη.',l:'Το contour σου το έκανες επίτηδες έτσι; Ρωτάω. Από αγάπη.',o:[['«Επίτηδες. Όπως κι εσύ το πρόσωπό σου.»','Ακούγεται ένα «ουουου» από τη γωνία.'],['«Είναι GPS. Δείχνει προς την κορώνα.»','Της φεύγει το γέλιο και μαζί το eyeliner.'],['«Δείξε μου πώς θα το έκανες εσύ.»','Κάθεται δίπλα σου. Ξέρει τι κάνει, η άτιμη.']]},
{v:1,s:'για τον χώρο στον πάγκο',j:'έγινε πόλεμος για έναν πάγκο',t:'Ο πάγκος σου έχει γεμίσει πούπουλα. Δεν είναι δικά σου.',l:'Χρειαζόμουν χώρο. Εσύ, έτσι κι αλλιώς, ένα φόρεμα θα κάνεις.',o:[['Σπρώχνεις τα πούπουλα στο πάτωμα','Πέφτουν αργά, σαν χιόνι. Κανείς δεν μιλάει.'],['Βάζεις ένα πούπουλο στα μαλλιά και συνεχίζεις','«Μου το χρωστάς», λέει. Χαμογελάει όμως.'],['Τραβάς μια γραμμή με ταινία στη μέση','Την τηρεί. Σχεδόν.']]},
{v:2,s:'για το ποια έπρεπε να φύγει',j:'ειπώθηκε ποια θα έπρεπε να είχε φύγει',t:'Πρωί στο Werk Room. Κανείς δεν έχει πιει καφέ.',l:'Να πω κάτι; Την προηγούμενη φορά έπρεπε να είχες φύγει εσύ.',m:'Κι όμως, εδώ είμαι. Κι εσύ ακόμα το συζητάς.',o:[['Λες ότι η {A} έχει δίκιο','Η {B} σε κοιτάζει σαν να σβήνει τον αριθμό σου.'],['Λες ότι η {B} κέρδισε τη θέση της','Η {A} γελάει, αλλά όχι με τα μάτια.'],['Φέρνεις καρέκλα και ποπ κορν','Η κάμερα γυρίζει πάνω σου. Τέλειο πλάνο.']]},
{v:2,s:'για το ροζ ύφασμα',j:'έγινε μάχη για λίγο ροζ ύφασμα',t:'Έμεινε ένα τόπι ροζ. Δύο χέρια το κρατάνε.',l:'Το είδα πρώτη. Άφησέ το.',m:'Το είδες. Εγώ το έπιασα.',o:[['Κρατάς την άκρη της {A}','Το τόπι σκίζεται. Η {A} παίρνει το μεγάλο κομμάτι.'],['Κρατάς την άκρη της {B}','Η {B} σου κλείνει το μάτι. Η {A} το είδε.'],['Παίρνεις ήσυχα το χρυσό που ξέχασαν','Όταν το καταλαβαίνουν, το έχεις ήδη κόψει.']]},
{v:2,s:'για ένα αστείο που δεν άρεσε',j:'ένα αστείο δεν άρεσε καθόλου',t:'Μια ατάκα έμεινε στον αέρα λίγο παραπάνω.',l:'Αστείο ήταν. Αν σε πείραξε, κάτι θα ξέρεις.',m:'Αστείο είναι όταν γελάει και κάποιος άλλος.',o:[['«Έλα, είχε πλάκα.»','Η {B} σηκώνεται και πάει στον άλλο πάγκο.'],['«Όχι, αυτό ήταν κακία.»','Η {A} σε κοιτάζει. «Εσένα ποια σε ρώτησε;»'],['Λες ένα χειρότερο αστείο για να ξεχαστεί','Ήταν τόσο κακό που τις ένωσε.']]},
{v:2,s:'για μια συμμαχία που έσπασε',j:'χάλασε μια φιλία',t:'Μέχρι χθες κάθονταν μαζί. Σήμερα όχι.',l:'Είπαμε ότι θα στηρίζουμε η μία την άλλη. Στους κριτές δεν άκουσα κουβέντα.',m:'Είναι διαγωνισμός, αγάπη μου. Όχι εκδρομή.',o:[['Κάθεσαι δίπλα στην {A}','Σου πιάνει το χέρι κάτω από τον πάγκο.'],['Λες ότι η {B} παίζει το παιχνίδι σωστά','«Επιτέλους κάποια», λέει η {B}. Η {A} μαζεύει τα πινέλα της.'],['Προτείνεις να το λύσουν με lip sync','Το κάνουν. Στη μέση του ρεφρέν γελάνε.']]}];
const FX1=[{a:-2,fans:.06,h:3},{conf:4,fans:.03,h:1},{a:1,conf:2,h:0}],FX2=[{a:1,b:-2,h:2},{a:-2,b:1,h:2},{fans:.05,h:1}];
const nm=id=>esc((Qid(id)||{name:';'}).name),fill=(t,d)=>t.replace(/\{A\}/g,nm(d.A)).replace(/\{B\}/g,nm(d.B)),others=()=>comp().filter(x=>!x.me);
function plan23(){const S=G.season,c=S.cur;if(c.dr23!==undefined)return;c.dr23=0;const O=others();if(auto()||S.ep<2||O.length<3)return;if(Math.random()>(S.drEp&&S.ep-S.drEp<2?.35:.65))return;
 S.drU=S.drU||[];let I=DR.map((x,i)=>i).filter(i=>!S.drU.includes(i));if(!I.length){S.drU=[];I=DR.map((x,i)=>i)}const i=pick(I),N=Qid(S.nem),byRel=O.slice().sort((x,y)=>(G.me.rel[x.id]||0)-(G.me.rel[y.id]||0)),A=N&&N.alive&&O.includes(N)&&Math.random()<.45?N:Math.random()<.5?byRel[ri(0,Math.min(2,byRel.length-1))]:pick(O),B=pick(O.filter(x=>x!==A));S.drU.push(i);S.drEp=S.ep;c.dr23={i,A:A.id,B:B.id,h:0};saveG()}
const pend23=()=>{try{const S=G.season,c=S.cur;if(S.stage!=='mini'||c.mini||auto())return false;plan23();return!!c.dr23&&!c.dr23.done}catch(e){bad(e);return false}};
const bl=(id,t)=>`<div class="bl">${avatar(Qid(id).av,38)}<div class="bb">${t}</div></div>`,br=t=>`<div class="br"><div class="bb">${t}</div></div>`;
function eff(o,A,B){const L=[];if(o.a&&A){relAdd(A,o.a);L.push(`${nm(A)}: ${o.a>0?'σε συμπαθεί περισσότερο':'σε συμπαθεί λιγότερο'}`)}if(o.b&&B){relAdd(B,o.b);L.push(`${nm(B)}: ${o.b>0?'σε συμπαθεί περισσότερο':'σε συμπαθεί λιγότερο'}`)}const t=applyFx({fans:o.fans||0,conf:o.conf||0});t&&L.push(t);return L.join(' · ')}
function drama23(){const d=G.season.cur.dr23,x=DR[d.i],chat=`<div class="sys">${x.t}</div>${bl(d.A,x.l)}${x.m?bl(d.B,x.m):''}`,done=d.p!=null,mine=done&&/^«/.test(x.o[d.p][0]);
 R(`${hdr('Werk Room')}<div class="center"><h2>${x.v===1?nm(d.A).split(' ')[0]+' εναντίον σου':nm(d.A).split(' ')[0]+' και '+nm(d.B).split(' ')[0]}</h2></div>`+(done?`<div class="chat18">${x.m?bl(d.B,x.m):bl(d.A,x.l)}${mine?br(x.o[d.p][0].slice(1,-1)):`<div class="sys">${fill(x.o[d.p][0],d)}</div>`}<div class="sys">${fill(x.o[d.p][1],d)}</div></div><p class="fx23">${d.fx}</p>${btn('Συνέχεια ›','drEnd23()','pri')}`:`<div class="chat18">${chat}</div>${x.o.map((o,i)=>`<button class="opt" onclick="drPick23(${i})"><b>${fill(o[0],d)}</b></button>`).join('')}`))}
window.drPick23=i=>{const c=G.season.cur,d=c.dr23,x=DR[d.i];if(d.p!=null)return;d.p=i;const e=(x.v===1?FX1:FX2)[i];d.fx=eff(e,d.A,d.B);d.h=e.h;d.an=x.v===2&&i===0?d.B:d.A;snd(e.h>1?'gasp':'ooh');saveG();drama23()};
window.drEnd23=()=>{const c=G.season.cur;c.dr23.done=1;if(Math.random()<.6)c.cfm23=mkConf(1);saveG();resume()};

/* ---- confessional ---- */
const CF={
 her:n=>[`Η ${n}; Μια χαρά κοπέλα. Από μακριά. Με ομίχλη.`,`Εγώ με την ${n} δεν έχω θέμα. Η ${n} έχει θέμα με εμένα. Το είδατε κι εσείς.`],
 npcBad:n=>[`Η ${n} νομίζει ότι είναι η πρωταγωνίστρια. Κάποια πρέπει να της πει ότι είναι cameo.`,`Με την ${n} δεν μαλώνω. Απλώς της λέω την αλήθεια με μεγάλη ένταση.`,`Αν η ${n} κερδίσει αυτό το πράγμα, θα το φάω το φόρεμά μου. Έχει 400 πέρλες.`],
 npcGood:n=>[`Την ${n} την αγαπώ. Αν τη δω στον δρόμο μου, θα την πατήσω με αγάπη.`,`Η ${n} είναι η μόνη εδώ μέσα που μου δανείζει βλεφαρίδες. Αυτό λέγεται οικογένεια.`],
 npcMid:n=>[`Την ${n} δεν την έχω καταλάβει ακόμα. Ή είναι ιδιοφυΐα, ή απλώς δεν άκουσε την ερώτηση.`,`Όλες κοιτάνε τις φασαριόζες. Εγώ κοιτάω την ${n}. Αυτή είναι ο κίνδυνος.`,`Η ${n} είπε «καλημέρα» και το σκέφτομαι ακόμα. Τι εννοούσε;`],
 me:[['«Κοιμάμαι τρεις ώρες, ζω με espresso και κόλλα. Δεν έχω υπάρξει πιο όμορφη.»',{conf:3}],['«Δεν ήρθα για φίλες. Αλλά αν περισσέψει καμία, την παίρνω.»',{fans:.04}],['«Παίρνω τη μαμά μου κάθε βράδυ. Μου λέει να ισιώσω την πλάτη μου.»',{fans:.03,conf:2}],['«Όταν μου λένε “be yourself”, ρωτάω: ποια από όλες;»',{fans:.04}],['«Το μυστικό μου; Κλαίω πριν το makeup, όχι μετά.»',{conf:4}],['«Μια μέρα θα τα θυμάμαι όλα αυτά και θα γελάω. Όχι σήμερα.»',{conf:2,fans:.02}]]};
function mkConf(dr){const S=G.season,d=S.cur.dr23,O=others();if(Math.random()<.5){let L=shuffle(CF.me).slice(0,2);if(dr)L=[[`«${pick(CF.her(Qid(d.an||d.A).name))}»`,{fans:.05}]].concat(L);return{w:'me',o:L}}
 const w=dr?Qid(d.an||d.A):pick(O),r=dr&&d.h>1?-3:G.me.rel[w.id]||0;return{w:w.id,l:pick((r<=-2?CF.npcBad:r>=2?CF.npcGood:CF.npcMid)(G.me.name))}}
function conf23(){const f=G.season.cur.cfm23,me=f.w==='me',w=Qid(f.w);if(!w){f.done=1;return resume()}
 R(`${hdr('Confessional')}<div class="center" data-cf23="${f.w}" data-ex="${me?'joy':'side'}"><h2>${esc(w.name)}</h2></div>`+(me&&f.p==null?`<p class="muted">Η κάμερα γράφει. Τι λες;</p>${f.o.map((o,i)=>`<button class="opt" onclick="cfPick23(${i})"><b>${esc(o[0])}</b></button>`).join('')}`:`<p class="cq22b">${me?esc(f.o[f.p][0]):'«'+esc(f.l)+'»'}</p>${f.fx?`<p class="fx23">${f.fx}</p>`:''}${btn('Συνέχεια ›','cfEnd23()','pri')}`))}
window.cfPick23=i=>{const f=G.season.cur.cfm23;if(f.p!=null)return;f.p=i;f.fx=eff(f.o[i][1]);saveG();conf23()};
window.cfEnd23=()=>{G.season.cur.cfm23.done=1;saveG();resume()};
perfScreen=(b=>function(){const c=G.season.cur;if(!auto()&&G.season.stage==='perf'){if(!c.cfr23){c.cfr23=1;if(!c.cfm23&&others().length>1&&Math.random()<.3)c.cfm23=mkConf(0);saveG()}if(c.cfm23&&!c.cfm23.done)return conf23()}return b.apply(this,arguments)})(perfScreen);
/* στη σκηνή του δράματος κάθονται αυτές που μαλώνουν */
mates22=(b=>function(n,k,f){try{const S=G.season,d=S.cur&&S.cur.dr23,on=d&&(S.stage==='mini'&&!d.done||S.stage==='untucked'&&S.cur.ud23);if(on){const L=[d.an&&S.stage==='untucked'?d.an:d.A,d.B===d.an?d.A:d.B].map(Qid).filter(x=>x&&x.alive);if(L.length>=n)return L.slice(0,n)}}catch(e){}return b.apply(this,arguments)})(mates22);

/* ---- οι κριτές ρωτάνε, πού και πού ---- */
const AK=[['Λες τι έγινε, με όνομα','{A}: «Ωραία. Θα τα πούμε μέσα.»',{a:-2,fans:.05},1],['«Τα βρήκαμε. Είμαστε επαγγελματίες.»','«Πολύ ώριμο. Και λίγο βαρετό», λέει ο {H}.',{a:1,conf:3},0],['«Ό,τι έγινε, το είδε όλη η χώρα στις εννιά.»','Ο {H} γελάει και χτυπάει το τραπέζι.',{fans:.04,conf:2},0]];
function ask23(){const S=G.season,c=S.cur,d=c.dr23;if(!d||!d.done)return false;if(c.ak23===undefined){c.ak23=d.h>0&&Qid(d.an).alive&&!(comp().length===5&&!S.whoAsked)&&Math.random()<.5?{}:0;saveG()}const k=c.ak23;if(!k||k.done)return false;
 const H=CC().host,x=DR[d.i],fh=t=>fill(t,{A:d.an,B:d.B}).replace('{H}',esc(H));R(`${hdr('Οι κριτές')}<div class="center"><h2>Ερώτηση για σένα</h2></div><p class="cq22b">${esc(H)}: «${esc(G.me.name)}, μάθαμε ότι στο Werk Room ${x.j}. Εσύ και η ${nm(d.an)}. Τι έγινε;»</p>`+(k.p==null?AK.map((o,i)=>`<button class="opt" onclick="akPick23(${i})"><b>${o[0]}</b></button>`).join(''):`<div class="chat18">${/^«/.test(AK[k.p][0])?br(AK[k.p][0].slice(1,-1)):`<div class="sys">${AK[k.p][0]}</div>`}<div class="sys">${fh(AK[k.p][1])}</div></div><p class="fx23">${k.fx}</p>${btn('Στην κριτική ›','akEnd23()','pri')}`));return true}
window.akPick23=i=>{const c=G.season.cur,k=c.ak23;if(k.p!=null)return;k.p=i;k.fx=eff(AK[i][2],c.dr23.an);c.dr23.h+=AK[i][3];saveG();judgeScreen()};
window.akEnd23=()=>{G.season.cur.ak23.done=1;saveG();judgeScreen()};

/* ---- Untucked σε κάθε επεισόδιο, σε μία οθόνη ---- */
untNeed=()=>true;
const UD=[(A,s)=>[`Η πόρτα κλείνει. Η ${A} δεν κάθεται.`,`Δεν τελειώσαμε ${s}. Ή μήπως νόμιζες ότι το ξέχασα;`],(A,s)=>[`Κάποια βάζει πάγο στα ποτήρια. Η ${A} σε περιμένει.`,`Θέλω να το λύσουμε ${s}. Τώρα. Πριν γυρίσουμε εκεί έξω.`],(A,s)=>[`Η ${A} σηκώνει το ποτήρι της, αλλά δεν τσουγκρίζει.`,`Στην υγειά όσων μιλάνε ${s} χωρίς να με κοιτάνε.`]],
 UO=[['«Έχεις δίκιο. Συγγνώμη.»','Σιωπή. Μετά σου σπρώχνει ένα ποτό. Αυτό είναι ανακωχή.',{a:3,conf:1}],['«Πες το πιο δυνατά, δεν σε άκουσε η κάμερα.»','Σηκώνονται και οι άλλες. Κάποια κρατάει τα σκουλαρίκια της.',{a:-2,fans:.08}],['Αλλάζεις καναπέ με το ποτό στο χέρι','Τέλεια έξοδος. Ακόμα κι εκείνη το παραδέχεται.',{conf:4,fans:.02}]];
untuckedScreen=(b=>function(){const S=G.season,c=S.cur,d=c.dr23;if(auto()||S.stage!=='untucked')return b.apply(this,arguments);
 if(c.ud23===undefined){const w=d&&d.done&&d.h>0&&Qid(d.an);c.ud23=w&&w.alive&&others().includes(w)&&Math.random()<(d.h>1?.8:.4)?{k:ri(0,UD.length-1)}:0;saveG()}
 const u=c.ud23;if(!u||u.done)return b.apply(this,arguments);const A=d.an,x=UD[u.k](nm(A),DR[d.i].s),done=u.p!=null;
 R(`${hdr('Untucked')}<div class="center"><h2>Untucked</h2></div><div class="chat18">${done?'':`<div class="sys">${x[0]}</div>`}${bl(A,x[1])}${done?(/^«/.test(UO[u.p][0])?br(UO[u.p][0].slice(1,-1)):`<div class="sys">${UO[u.p][0]}</div>`)+`<div class="sys">${UO[u.p][1]}</div>`:''}</div>${done?`<p class="fx23">${u.fx}</p>${btn(u.more?'Κι άλλη έχει κάτι να πει ›':'Πίσω στη σκηνή ›','udEnd23()','pri')}`:UO.map((o,i)=>`<button class="opt" onclick="udPick23(${i})"><b>${o[0]}</b></button>`).join('')}`)})(untuckedScreen);
window.udPick23=i=>{const c=G.season.cur,u=c.ud23,d=c.dr23;if(u.p!=null)return;u.p=i;u.fx=eff(UO[i][2],d.an);u.more=d.h>=3&&i===1&&Math.random()<.5?1:0;snd(i===1?'gasp':'ooh');saveG();untuckedScreen()};
window.udEnd23=()=>{const c=G.season.cur;c.ud23.done=1;saveG();c.ud23.more?untuckedScreen():go('results')};
/* η απάντηση γράφεται κάτω από την ίδια κουβέντα */
untResult=(b=>function(){const c=G.season.cur,e=c.unt;if(auto()||!e)return b.apply(this,arguments);const s=Qid(c.untQ);R(`${hdr('Untucked')}<div class="center"><h2>Untucked</h2></div><div class="chat18">${c.ul23&&s?`<div class="bl">${avatar(s.av,38)}<div class="bb">${c.ul23}</div></div>`:''}${c.untPick?br(esc(c.untPick)):''}<div class="sys">${e.txt}</div></div><p class="fx23">📸 +${fans(e.f)} followers</p>${btn('Πίσω στη σκηνή ›',"go('results')",'pri')}`)})(untResult);
untuckedScreen=(b=>function(){const r=b.apply(this,arguments);try{const c=G.season.cur,B=[...$('app').querySelectorAll('.chat18 .bb')];if(!c.unt&&(!c.ud23||c.ud23.done)&&B.length&&!c.ul23){c.ul23=B[B.length-1].innerHTML;saveG()}if(!auto()&&!c.unt&&(!c.ud23||c.ud23.done)&&B.length){const e=q('#app .chat18 .sys');e&&e.remove()}}catch(e){bad(e)}return r})(untuckedScreen);
})();
