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
 const P={intro:['ep','Επεισόδιο '+S.ep,c.title||''],mini:['mini','Mini Challenge',''],challenge:['maxi','Maxi Challenge',n],walk:['maxi','Maxi Challenge',n],work:['maxi','Maxi Challenge',n],perf:['maxi','Maxi Challenge',n],runway:c.look?['show','Category is…',th]:['rw','Runway','Ώρα για το look σου'],judge:['judge','Οι κριτές','Τι είπαν για σένα'],untucked:['unt','Untucked',''],results:['res','Η απόφαση',''],lipsync:['ls','Lip Sync','']}[st];
 return P&&[S.no+'-'+S.ep+'-'+P[0],P[1],P[2]]}
const calm=()=>auto()||M.set&&M.set.fast||!tvOn();
/* swap: σβήνει απαλά η παλιά οθόνη, αλλάζει από πίσω, και ανοίγει απαλά η νέα */
function curtain(swap){const p=phase();if(!p||G.season.ph23===p[0])return false;G.season.ph23=p[0];document.querySelectorAll('.tr23').forEach(e=>e.remove());const H=document.documentElement;H.classList.remove('w23');if(calm())return false;
 const o=document.createElement('div');o.className='tr23';if(!swap){o.style.transition='none';o.classList.add('in')}o.innerHTML=`<b>${esc(p[1])}</b>${p[2]?`<span>${esc(p[2])}</span>`:''}`;document.body.append(o);H.classList.add('w23');let ready=!swap,gone=0;
 const end=()=>{if(gone||!ready)return;gone=1;o.style.transition='';void o.offsetWidth;o.classList.add('out');if(document.querySelectorAll('.tr23:not(.out)').length===0)H.classList.remove('w23');setTimeout(()=>o.remove(),720)};
 if(swap){void o.offsetWidth;o.classList.add('in');setTimeout(()=>{ready=1;try{swap()}catch(e){bad(e)}},470)}o.onclick=end;setTimeout(end,swap?1750:1500);return true}
resume=(b=>function(){const A=arguments;try{if(curtain(()=>b.apply(this,A)))return}catch(e){bad(e)}return b.apply(this,A)})(resume);
R=(b=>function(){const a=$('app');a&&a.classList.remove('rw23');document.querySelectorAll('.zm23').forEach(e=>e.remove());const r=b.apply(this,arguments);try{curtain()}catch(e){bad(e)}return r})(R);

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
fitS22=(b=>function(){const a=$('app');if(a&&a.classList.contains('rw23'))return;const r=b.apply(this,arguments),st=a&&a.querySelector(':scope>.st22');if(st&&st.querySelector('.eprog'))st.style.height=parseFloat(st.style.height)+24+'px';return r})(fitS22);

/* ---- 9β. κριτική: look χωρίς βαθμό, challenge με βαθμό ---- */
function build(){const c=G.season.cur,T=talk();if(T.done)return T;const M0=myCritique(true),host=CC().host,crit=CC().critic,l=myLook(),strip=h=>{const d=document.createElement('div');d.innerHTML=h;return d.textContent.replace(/^[^\p{L}\p{N}«]+/u,'').trim()};
 const L=[],C=[],names=[host,crit,c.guest,...(c.judges||[])].filter(Boolean),full=n=>{n=strip(n);if(n==='Ru')return host;if(n==='Michelle')return crit;return names.find(x=>strip(x).split(' ')[0]===n.split(' ')[0])||n},add=(A,n,t)=>{t=strip(t||'');if(!t)return;t=t.replace(/^«|»$/g,'');n=strip(full(n));const e=A.find(x=>x[0]===n);if(e){if(e[1].length<2&&!e[1].includes(t))e[1].push(t)}else if(A.length<4)A.push([n,[t]])};
 const line=h=>{const m=h.match(/<b>(.*?):?<\/b>:?\s*(.*)$/s);if(m)return[m[1],m[2]];return/«/.test(h)?[(c.judges||[host])[0],h.slice(h.indexOf('«'))]:null};
 (T.n||[]).map(line).filter(Boolean).forEach(x=>add(L,...x));
 const CR=M0.find(x=>x[0].includes('💄'));if(CR)add(L,crit,CR[1]);
 if(l)lookCrit(l,c).map(line).filter(Boolean).forEach(x=>add(L,...x));
 M0.filter(x=>x!==CR).forEach(([n,t])=>{const m=t.match(/^Λατρεύω το [^!]*! ?|Δεν είμαι fan του .*? αλλά το τόλμησες\. ?/);if(m)t=t.replace(m[0],'');add(C,n,t)});
 const p=Math.max(1,Math.min(10,c.perf.me??5)),v=Math.max(2,Math.min(10,.5*p+.5*(9.6-5.8*rankPct(c.perf,'me'))));T.sc=Math.round(v*2)/2;const base=Math.floor(T.sc);T.pads=[0,1,2,3,4].map(i=>Math.max(1,Math.min(10,Math.round(T.sc+[0,.5,-.5,1,-1][i]))));T.L=L;T.C=C;T.done=1;delete T.n;saveG();return T}
judgeScreen=(b=>function(){const r=b.apply(this,arguments);try{const a=$('app'),S=G.season,c=S.cur,J=q('.judges',a);if(!J||!c.place||!c.place.me||!c.perf)return r;const T=build(),P=c.place,l=myLook();
 a.querySelectorAll('.jpad').forEach((e,i)=>e.textContent=T.pads[i%5]);
 const ids=c.sorted.filter(x=>['WIN','TOP2','HIGH'].includes(P[x])).concat(c.sorted.filter(x=>['LOW','BTM2'].includes(P[x])));
 [...a.querySelectorAll('.crit')].forEach((e,i)=>{if(e.classList.contains('me'))return e.remove();const f=e.firstElementChild;if(f&&ids[i]&&c.npcL&&c.npcL[ids[i]])f.dataset.z23=ids[i]});
 /* πάνε στα «Περισσότερα»: ζωγραφίζονται τώρα, αλλιώς μένουν κενές */
 a.querySelectorAll('.crit img[data-p21]').forEach(e=>{const w=WAIT21.get(e.dataset.p21);if(w){e.removeAttribute('data-p21');e.src=url21(...w)}});
 a.querySelectorAll('.card').forEach(e=>{[...e.querySelectorAll('p')].forEach(p=>{if(/Στο backstage|είναι safe αυτή/.test(p.textContent))p.remove()});e.querySelectorAll('.mn').forEach(m=>m.className='qn')});
 const nr=q(':scope>.narr',a);nr&&nr.remove();const top=['WIN','TOP2','HIGH'].includes(P.me),low=['LOW','BTM2'].includes(P.me),cm=A=>A.map(([n,t])=>`<p class="cm23"><b>${esc(n)}</b>${t.map(x=>'«'+esc(x)+'»').join(' ')}</p>`).join('');
 J.insertAdjacentHTML('afterend',`<section class="cq23"><header><div><b>Το look σου</b><small>${esc(c.theme?c.theme[0]:'')}</small></div></header><div class="lk23"><button onclick="zoomMe23()">${thumb23(l)}Από κοντά</button><div>${cm(T.L)}</div></div></section>
 <section class="cq23"><header><div><b>Το challenge σου</b><small>${esc(CH[c.type].n)}</small></div><span class="sc23">${String(T.sc).replace('.',',')}<i>/10</i></span></header>${cm(T.C)}</section>
 <div class="vd23">${top?'Είσαι στις κορυφαίες της εβδομάδας.':low?(c.group?'Είσαι στις πιο αδύναμες της βραδιάς.':'Είσαι στις πιο αδύναμες της εβδομάδας.'):'Είσαι safe αυτή την εβδομάδα.'}</div>`);J.remove()}catch(e){bad(e)}return r})(judgeScreen);
})();
