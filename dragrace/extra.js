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
html.tv .op22:not(.g2) .opt.on:not(.row):has(>.rk+b>.x22:first-child),html.tv .op22:not(.g2) .opt.on.ld22:not(.row){padding-left:62px!important}
html.tv .op22:not(.g2) .opt.on:not(.row)>.rk+b>.x22:first-child,html.tv .op22:not(.g2) .opt.on.ld22:not(.row)>b>.x22:first-child{position:absolute;margin:0;left:10px;top:50%;transform:translateY(-50%);width:40px;height:40px;display:grid;place-items:center;border-radius:6px;background:#fff!important;color:var(--p)!important;font-size:1.45rem}
html.tv .op22:not(.g2) .opt.on:not(.row){border:2px solid #fff!important;padding-right:34px!important}
html.tv .op22 .opt.on:has(>.rk):after{display:none!important}
html.tv .op22:not(.g2) .opt.on>.rk{top:50%;right:7px;transform:translateY(-50%);background:#fff;color:#1a0a02;margin:0}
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
html.tv #app:has(.cm23) .b.pri{position:static!important}
.cm23 b{display:block;color:var(--l);font-weight:700;font-size:.95rem}
.vd23{background:var(--p);color:var(--on);border-radius:8px;padding:11px 14px;font:700 1.08rem/1.35 Com;margin:6px 0 14px}
.vd23 *{color:var(--on)!important}
.crit [data-z23]{cursor:zoom-in}
.su23{margin:2px 0 8px!important;font:600 1.05rem/1.3 Com;color:var(--l)}
.hs23{display:flex;justify-content:space-between;align-items:center;gap:12px;margin-bottom:10px}
/* αποτελέσματα: μικρότερες κάρτες */
html.tvs #app{padding-bottom:calc(12px + env(safe-area-inset-bottom))}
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
html.tv .st22.dl22 .duel:not(.bt23){bottom:58px!important}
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
/* lip sync: η δεύτερη queen δεν είναι κουμπί */
html.tv .duel .dq.b,html.tv .duel .dq.b:active{background:none!important;box-shadow:none!important;min-height:0;transform-origin:50% 100%}
html.tv .duel .dq.b:before,html.tv .duel .dq.b:after{display:none!important}
/* αρχική σελίδα */
#fr23{position:fixed;inset:0;z-index:1500;background:#1b0620;color:#fff;overflow-y:auto;display:flex;flex-direction:column;align-items:center}
#fr23 .bg{position:absolute;inset:0 0 auto;height:62%;overflow:hidden}#fr23 .bg svg{width:100%;height:100%;object-fit:cover}#fr23 .bg::after{content:"";position:absolute;inset:0;background:linear-gradient(#1b062066,#1b062000 45%,#1b0620)}
#fr23 .allg{left:14px;top:calc(14px + env(safe-area-inset-top))}#fr23 .allg img{width:100%;height:100%;display:block}
#fr23 .sk25{position:relative;display:block;margin:4px 0 0;text-align:center;font:800 1.45rem/1.2 Com,sans-serif;color:#ffd34d;text-shadow:0 2px 8px #000}
#fr23 .lg{position:relative;width:min(38vw,17svh,190px);height:auto;margin-top:calc(12px + env(safe-area-inset-top));flex:none;filter:drop-shadow(0 4px 14px #0008)}
#fr23 .wh{position:relative;flex:1 1 190px;min-height:170px;max-height:380px;display:flex;justify-content:center;align-items:flex-end;gap:0}#fr23 .wh>div{height:100%;margin:0 -8px}#fr23 .wh svg{height:100%!important;width:auto!important;display:block}#fr23 .wh>div:nth-child(2){order:2}
#fr23 .tx{position:relative;flex:none;width:100%;max-width:520px;box-sizing:border-box;padding:10px 16px calc(14px + env(safe-area-inset-bottom));background:#1b0620}
@media(max-height:700px){#fr23 p{font-size:14.5px!important;line-height:1.34!important}#fr23 .wh{min-height:110px}}
#fr23 p{margin:0 0 12px;font:400 15.5px/1.42 Com,system-ui,sans-serif}html #fr23 .b{position:static!important;margin:0 0 8px;width:100%;text-align:center;justify-content:center}
@media (min-width:1000px) and (min-height:520px){
#fr23{display:grid;grid-template-columns:minmax(0,1.2fr) minmax(0,1fr);grid-template-rows:auto auto minmax(0,1fr);justify-items:center;overflow:hidden}#fr23 .bg{height:100%;right:auto;width:58%}#fr23 .bg::after{background:linear-gradient(90deg,#1b062000 72%,#1b0620)}
#fr23 .lg{grid-column:2;grid-row:1;width:min(22vw,34vh,320px);margin-top:6vh;align-self:end}#fr23 .wh{grid-column:1;grid-row:1/-1;height:72vh;max-height:none;align-self:end;margin-bottom:5vh}#fr23 .wh{--q:min(68vh,40vw)}#fr23 .wh>div{height:auto;margin:0 -8px}#fr23 .wh>div>*{height:var(--q)!important;width:calc(var(--q)*.463)!important;max-width:none!important;display:block}#fr23 .wh .qbox>*{display:block;width:100%!important;height:100%!important}#fr23 .wh svg{width:100%!important;height:100%!important}
#fr23 .sk25{grid-column:2;grid-row:2;font-size:30px;margin-top:8px}#fr23 .tx{grid-column:2;grid-row:3;background:none;max-width:600px;padding:20px 48px 30px 0;align-self:start}#fr23 p{font-size:19px!important;line-height:1.55!important;margin-bottom:22px}html #fr23 .b{min-height:60px;font-size:22px}
}
@media (min-width:1000px) and (max-height:760px){#fr23 .lg{width:22vh;margin-top:3vh}#fr23 .tx{padding-top:10px}#fr23 p{font-size:16.5px!important;line-height:1.45!important;margin-bottom:14px}html #fr23 .b{min-height:50px}}
/* κεντρική σελίδα */
.lgx{position:relative}.allg{position:absolute;left:0;top:6px;z-index:4;display:block;box-sizing:border-box;width:50px;height:50px;border:3px solid #fff;border-radius:15px;overflow:hidden;box-shadow:0 5px 0 #1d1033;-webkit-tap-highlight-color:transparent}.allg:active{transform:translateY(5px);box-shadow:none}html .lgx .allg img{width:100%;height:100%;display:block;filter:none}
/* τέλος σεζόν */
.end23{margin-top:14px}
html .end23 .b,html.tv .end23 .b.pri{position:relative!important;inset:auto!important}
.mem23{margin:12px 0 0;border:2px solid var(--p);border-radius:8px;padding:0 12px}
.mem23 summary{font:700 1.12rem/1.3 Com;color:#fff;padding:14px 0;cursor:pointer;min-height:48px;box-sizing:border-box}
.mem23[open]{padding-bottom:12px}
/* τελικός */
html.tv .st22 .duel.bt23{min-height:0;bottom:66px!important;overflow:visible;gap:0}
.bt23 .dq{animation:none!important}
.bt23 .fg23{height:var(--fh,220px);width:44vw;max-width:190px;animation:bt23 1.1s ease-in-out infinite alternate}
.bt23 .dq.b .fg23{animation-delay:-.55s}
.bt23 .fg23 svg{width:100%;height:100%;display:block;overflow:visible}
@keyframes bt23{from{transform:translateY(0) rotate(-1.5deg)}to{transform:translateY(-7px) rotate(1.5deg)}}
.bt23.hit1 .dq.a .fg23{animation:hit23 .8s ease-out,bt23 1.1s .8s ease-in-out infinite alternate}
.bt23.hit2 .dq.a .fg23{animation:mis23 .6s ease-out,bt23 1.1s .6s ease-in-out infinite alternate}
@keyframes hit23{30%{transform:translateY(-34px) scale(1.1) rotate(5deg)}60%{transform:translateY(0) scale(1.02)}}
@keyframes mis23{25%{transform:rotate(-9deg)}55%{transform:rotate(7deg)}}
.bm23{position:absolute;inset:0;overflow:hidden;pointer-events:none;mix-blend-mode:screen}
.bm23 i{position:absolute;top:-12%;left:50%;width:120px;height:130%;margin-left:-60px;transform-origin:50% 0;background:linear-gradient(rgba(255,226,150,.55),rgba(255,226,150,0) 85%);clip-path:polygon(44% 0,56% 0,100% 100%,0 100%);animation:bm23 4.5s ease-in-out infinite alternate}
.bm23 i:nth-child(1){left:14%}.bm23 i:nth-child(3){left:86%;animation-direction:alternate-reverse}.bm23 i:nth-child(2){animation-duration:6s}
@keyframes bm23{from{transform:rotate(-20deg)}to{transform:rotate(20deg)}}
.py23{position:absolute;inset:0;pointer-events:none;z-index:3}
.py23 i{position:absolute;bottom:40px;width:60px;height:78%;background:radial-gradient(ellipse at 50% 100%,#fff3c0,#ffb52e 35%,rgba(255,90,60,0) 72%);transform-origin:50% 100%;animation:py23 1.5s ease-out both;filter:blur(1px)}
.py23 i:nth-child(1){left:-6px}.py23 i:nth-child(2){right:-6px}.py23 i:nth-child(3){left:22%;animation-delay:.18s}.py23 i:nth-child(4){right:22%;animation-delay:.18s}
@keyframes py23{0%{transform:scaleY(0);opacity:1}30%{transform:scaleY(1)}100%{transform:scaleY(.75);opacity:0}}
.mt23{height:26px!important;margin:12px 0 10px!important}
.mt23 span{top:4px!important;font:700 .92rem/1.2 Com!important}
.lg23{margin:0 0 10px;padding-left:12px;border-left:4px solid var(--p)}
.lg23.ok{border-color:#ffd34d}
.lg23 b{display:block;font:700 1.12rem/1.35 Com;color:#fff}
.lg23 span{font:400 1rem/1.35 Com;color:var(--l)}
.pr23 .pf23{position:absolute;left:0;right:0;bottom:19%;height:66%;display:grid;place-items:center;animation:pf23 .9s cubic-bezier(.2,.9,.3,1) both}
.pr23 .pf23 svg{height:100%;width:100%}
.pr23 .pn23{position:absolute;left:0;right:0;bottom:8%;text-align:center;color:#fff;animation:tr23t .6s .35s ease-out both}
.pr23 .pn23 small{display:block;font:600 1.05rem/1.2 Com;opacity:.85}
.pr23 .pn23 b{display:block;font:900 2.9rem/1.05 Sof}
.pr23 .pn23 span{font:600 1.05rem/1.4 Com;color:#ffd98a}
@keyframes pf23{from{transform:translateY(60px) scale(.82);opacity:0}}
body:has(.mo22) .toast,body:has(.crowning) .toast{display:none!important}
html.tv .op22.g2.bg23{margin-top:0}
html.tv .op22.g2.bg23 .opt{min-height:78px}
@media(prefers-reduced-motion:reduce){.bt23 .fg23,.bm23 i{animation:none!important}}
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
/* η σκηνή παίρνει το αρχικό της μέγεθος και το κρατάει όσο μένεις στην ίδια οθόνη */
let FK='',FV=null;
fitS22=(b=>function(){const a=$('app');if(a&&a.classList.contains('rw23'))return;try{once23(a)}catch(e){bad(e)}const r=b.apply(this,arguments);try{const st=a&&q(':scope>.st22',a);if(!st)return r;const n=q('.in22',st),S=G&&G.season,k=S&&NAV!=='menu'?[S.no,S.ep,S.stage,(q('.top .tt',a)||{}).textContent,(q('.tt22',a)||{}).textContent,st.className,innerWidth,innerHeight].join('|'):'';
 if(st.classList.contains('fn23')){const H=Math.max(parseFloat(st.style.height),Math.min(400,innerHeight/(window.BIGZ||1)*.46));st.style.height=H+'px';st.style.setProperty('--fh',Math.round(H-66-30-(q('.top',a)||{offsetHeight:62}).offsetHeight-6)+'px');return r}
 if(k&&k===FK&&FV){st.style.height=FV[0];if(n)n.style.transform=FV[1]}else{if(q('.eprog',st)&&a.offsetHeight>innerHeight/(window.BIGZ||1)+2)st.style.height=parseFloat(st.style.height)+24+'px';FK=k;FV=[st.style.height,n?n.style.transform:'']}}catch(e){bad(e)}return r})(fitS22);

/* ---- 9β. κριτική: look χωρίς βαθμό, challenge με βαθμό ---- */
/* ==== ΚΕΙΜΕΝΑ ΚΡΙΤΩΝ ==== g καλό, m μέτριο, b κακό */
const KB={
act:{g:['Μπήκες στη σκηνή και οι άλλες έγιναν ντεκόρ.','Κάθε παύση σου είχε λόγο. Αυτό δεν μαθαίνεται εύκολα.','Ξέχασα ότι είσαι εσύ. Έβλεπα μόνο αυτή την τρελή γυναίκα.','Έδινες πάσες στις άλλες και πάλι έβαζες εσύ τα γκολ.','Πήρες μια απλή ατάκα και την έκανες στιγμή.','Θα πλήρωνα εισιτήριο για αυτόν τον χαρακτήρα. Και ποπ κορν.'],m:['Ο χαρακτήρας είχε περούκα και φωνή. Του έλειπε η ψυχή.','Ξεκίνησες δυνατά και μετά έψαχνες την έξοδο.','Σε είδα να σκέφτεσαι την επόμενη ατάκα πριν πεις αυτή.','Ήσουν αστεία με τα μάτια. Θέλω το ίδιο και με το στόμα.','Είχες μια πολύ καλή στιγμή. Θέλαμε άλλες τρεις.','Έπαιξες σωστά. Το «σωστά» όμως δεν το θυμάται κανείς το πρωί.'],b:['Άκουγα τα λόγια σου, αλλά δεν έβλεπα κανέναν να τα λέει.','Στεκόσουν στη σκηνή σαν να περιμένεις το λεωφορείο.','Κάποιος σου έδωσε χρυσή ατάκα και την άφησες στο πάτωμα.','Μιλούσες, αλλά η σκηνή είχε ήδη φύγει χωρίς εσένα.','Έκανες τη δική σου φωνή, λίγο πιο δυνατά. Αυτό δεν είναι χαρακτήρας.','Σε κάθε σκηνή κοίταζες το πάτωμα. Τι σου έχει κάνει;']},
film:{g:['Στο μοντάζ δεν κόψαμε ούτε δευτερόλεπτο δικό σου.','Έκλαψες με το ένα μάτι για να μη χαλάσει το άλλο. Σεβασμός.','Μία λήψη. Μία. Οι άλλες ακόμα γυρίζουν.','Ήξερες πού είναι το φως και πήγες να το βρεις.','Έκανες τον δεύτερο ρόλο πρώτο, χωρίς να ρωτήσεις.','Το βλέμμα σου στο τέλος άξιζε όλη την ταινία.'],m:['Η ερμηνεία ήταν για θέατρο. Η κάμερα ήταν στα δύο μέτρα.','Στο πλάνο ήσουν όμορφη. Ήθελα να είσαι και επικίνδυνη.','Κάθε λήψη ίδια με την προηγούμενη. Πού είναι οι ιδέες;','Είπες την ατάκα όπως ήταν γραμμένη. Εμείς θέλαμε όπως δεν ήταν.','Καλή στα ομαδικά πλάνα, χαμένη στα κοντινά.','Άρχισες την ταινία ως κωμωδία και την τέλειωσες ως ντοκιμαντέρ.'],b:['Κοίταξες την κάμερα τρεις φορές. Σε είδε κι εκείνη.','Ο σκηνοθέτης ζήτησε καφέ. Μετά ζήτησε κάτι πιο δυνατό.','Στο μοντάζ ψάχναμε πλάνο σου να κρατήσουμε.','Διάβαζες το σενάριο με τα μάτια. Φαινόταν.','Ήταν δραματική σκηνή και γέλασε όλο το συνεργείο.','Ξέχασες την ατάκα και μας κοίταξες σαν να φταίμε.']},
sing:{g:['Το ρεφρέν σου το τραγουδούσε ο οπερατέρ.','Έγραψες στίχους που λένε ποια είσαι. Κι έχουν και ρυθμό.','Μπήκες στο μικρόφωνο σαν να σου ανήκε.','Χορεύεις, τραγουδάς και σώζεις την περούκα που έφευγε. Όλα μαζί.','Τον στίχο σου θα τον γράψω σε μπλουζάκι.','Σε κάθε χτύπο είχες κάτι να μας δείξεις.'],m:['Οι στίχοι ήταν καλοί. Τους είπες όμως σαν λίστα για ψώνια.','Ήσουν μέσα στον ρυθμό, αλλά όχι μπροστά του.','Στο ρεφρέν ζωντάνεψες. Στο κουπλέ περίμενες το ρεφρέν.','Το στόμα τραγουδούσε, το σώμα είχε ρεπό.','Ωραία μελωδία. Τι ήθελες να μας πεις με αυτήν;','Θέλω να ακούσω εσένα, όχι την αγαπημένη σου τραγουδίστρια.'],b:['Ο ρυθμός πήγαινε δεξιά κι εσύ είχες άλλα σχέδια.','Ομοιοκαταλήκτησες το «queen» με το «queen».','Ακούσαμε τον στίχο. Μακάρι να μην τον ακούγαμε.','Κουνούσες το κεφάλι για να βρεις πού μπαίνεις.','Οι άλλες έκαναν τραγούδι. Εσύ έκανες sound check.','Το κομμάτι κράτησε τρία λεπτά. Εσύ κράτησες το ένα.']},
dance:{g:['Έπεσες στο πάτωμα και το πάτωμα είπε ευχαριστώ.','Δεν μετρούσες βήματα, τα έλεγες.','Τα τακούνια σου δούλευαν υπερωρίες και δεν παραπονέθηκαν.','Χόρευες στην πίσω σειρά κι εγώ κοιτούσα την πίσω σειρά.','Η χορογράφος μας είπε ένα πράγμα: «αυτήν».','Κάθε κίνηση είχε αρχή, μέση και απειλή.'],m:['Έμαθες τη χορογραφία. Τώρα ξέχασέ την και χόρεψε.','Τα πόδια ήταν εκεί. Το πρόσωπο μετρούσε ως το οκτώ.','Ήσουν μισό χτύπο πίσω. Μόνο μισό, αλλά πάντα.','Καθαρές κινήσεις, λίγο ευγενικές.','Στα γρήγορα χανόσουν, στα αργά με κέρδιζες.','Χόρεψες για να μην κάνεις λάθος. Φαίνεται αυτό.'],b:['Όλες πήγαν αριστερά. Έκανες μια βόλτα μόνη σου.','Η χορογραφία είχε 32 μέτρα. Είδαμε γύρω στα 12.','Τα χέρια σου ήταν σε άλλο τραγούδι.','Κοίταζες τα πόδια σου σαν να τα γνώρισες σήμερα.','Στη στροφή σε χάσαμε. Κι εσύ εμάς.','Χόρευες με φόβο. Ο φόβος δεν έχει ρυθμό.']},
comedy:{g:['Έκλαψα. Μου χρωστάς ένα mascara.','Το πρώτο αστείο έπιασε. Το δεύτερο με σκότωσε.','Μας πείραξες όλους και σε ευχαριστήσαμε.','Περίμενες το γέλιο, το άκουσες, και μετά έδωσες κι άλλο.','Είπες αυτό που σκεφτόμαστε όλοι, αλλά με καλύτερη περούκα.','Ο διπλανός μου έπεσε από την καρέκλα. Δεν τον σήκωσα.'],m:['Το αστείο ήταν καλό. Η εξήγηση μετά, όχι.','Γέλασα με το πρόσωπό σου πιο πολύ από την ατάκα.','Πήδηξες στο επόμενο αστείο πριν τελειώσουμε με το προηγούμενο.','Μισό σετ αστείο, μισό σετ ανακοινώσεις.','Έχεις χιούμορ. Απόψε ήρθε με καθυστέρηση.','Είχες το κοινό και του γύρισες την πλάτη.'],b:['Άκουσα έναν γρύλο. Και βαριόταν.','Γέλασε μόνο η μαμά σου, και δεν ήταν εδώ.','Διάβαζες τα αστεία σαν όρους χρήσης.','Το αστείο το ξέραμε. Το τέλος το ξέραμε. Εσύ δεν το ήξερες.','Ήταν κακία χωρίς χιούμορ. Χρειάζονται και τα δύο.','Όταν δεν γέλασε κανείς, το ξαναείπες.']},
design:{g:['Το γύρισα μέσα έξω και ήταν εξίσου όμορφο.','Από αυτά τα πράγματα εγώ θα έφτιαχνα σακούλα.','Κάθεται πάνω σου σαν να το γέννησες.','Έχει ιδέα, έχει ραφή, έχει κίνηση. Τέλος.','Κάποια το φαντάστηκε και μετά το κατάφερε κιόλας.','Αυτό θα το έβλεπα σε βιτρίνα και θα έμπαινα μέσα.'],m:['Μπροστά είναι φόρεμα. Πίσω είναι συγγνώμη.','Η ιδέα ήταν για επτά μέρες, ο χρόνος για μία.','Το πάνω μέρος και το κάτω δεν έχουν συστηθεί.','Καλό ράψιμο, αλλά έπαιξες με ό,τι ήδη ξέρεις.','Βάλε κάτι ή βγάλε κάτι. Τώρα είναι στη μέση.','Το κοιτάω και σκέφτομαι «καλό». Ήθελα να σκεφτώ «αχ».'],b:['Μια κλωστή κρέμεται. Και από αυτήν κρέμεται όλο το φόρεμα.','Η θερμόκολλα θέλει κι αυτή τα credits της.','Περπατούσες προσεκτικά. Κατάλαβα γιατί.','Δεν είναι τελειωμένο. Ούτε αρχινισμένο, αν είμαι ειλικρινής.','Τύλιξες το ύφασμα γύρω σου και ευχήθηκες.','Τα υλικά κέρδισαν αυτή τη μάχη.']},
photo:{g:['Αυτή τη φωτογραφία τη θέλω στον τοίχο μου.','Ο φωτογράφος έκανε ένα κλικ και πήγε σπίτι.','Πούλησες το ρούχο, το φόντο και την καρέκλα.','Μέχρι και τα δάχτυλά σου πόζαραν.','Σε ακίνητη φωτογραφία σε είδα να κινείσαι.','Κάθε καρέ, άλλη γυναίκα. Όλες επικίνδυνες.'],m:['Το πρόσωπο δούλευε. Τα χέρια δεν ήξεραν πού να πάνε.','Όμορφη φωτογραφία. Την ξέχασα στη σκάλα.','Βρήκες μια καλή πόζα και την κράτησες όμηρο.','Στο τρίτο κλικ χαλάρωσες. Το ήθελα από το πρώτο.','Μου έδωσες όμορφη. Θέλω και λίγη τρέλα.','Καλή γωνία, άδεια μάτια.'],b:['Μοιάζει με φωτογραφία διαβατηρίου. Και έχει λήξει.','Ο ανεμιστήρας πόζαρε καλύτερα.','Σε όλα τα καρέ ρωτάς «τώρα;».','Βρήκα το φως στη φωτογραφία. Ήταν δίπλα σου.','Έκλεισες τα μάτια σε έξι από τις οκτώ.','Πόζαρες με το σώμα και ξέχασες το κεφάλι.']},
talent:{g:['Δεν ήταν νούμερο, ήταν ανακοίνωση: ήρθες.','Για δύο λεπτά ξέχασα ότι δουλεύω.','Έχτισες το νούμερο ως το τέλος και μετά το ανατίναξες.','Αυτό δεν το έχει κάνει καμία. Και τώρα δεν θα τολμήσει.','Χειροκροτούσαν και οι τεχνικοί στα φώτα.','Μας έδειξες ποια είσαι χωρίς να το πεις.'],m:['Το ταλέντο υπάρχει. Το νούμερο γύρω του λείπει.','Το καλύτερο ήρθε στο τέλος και κράτησε τρία δευτερόλεπτα.','Κράτησες κάτι πίσω. Για ποια το φυλάς;','Το έχεις κάνει σε μπαρ και σκίζει. Εδώ θέλει κι άλλο.','Ωραία ιδέα. Τη λύσαμε στα πρώτα δέκα δευτερόλεπτα.','Ήσουν άνετη. Λίγο παραπάνω από όσο έπρεπε.'],b:['Περίμενα να αρχίσει. Μετά τελείωσε.','Η μουσική έκανε όλη τη δουλειά και ζητάει αύξηση.','Το νούμερο ήθελε πρόβα. Ή άλλο νούμερο.','Είδα το άγχος σου να κάνει σόλο.','Έφυγε ένα κομμάτι από το κοστούμι. Ήταν το πιο ενδιαφέρον σημείο.','Μας έδειξες κάτι που κάνεις. Όχι κάτι που μπορείς.']}};
const KGEN={g:['Απόψε δεν ήρθες να διαγωνιστείς. Ήρθες να μας το θυμίσεις.','Σε κοιτάζω και βλέπω πόσο άλλαξες από την πρώτη μέρα.','Έτσι μοιάζει η αυτοπεποίθηση όταν έχει κάνει πρόβα.','Μη φτιάξεις τίποτα. Κάν\' το ξανά.','Αν ήμουν στις άλλες, θα είχα ανησυχήσει.','Το ευχαριστιόσουν. Κι όταν το ευχαριστιέσαι εσύ, τελειώσαμε κι εμείς.','Πήρα σημειώσεις. Λένε μόνο «ναι».','Αυτή είναι η queen που ήθελα να γνωρίσω.','Δεν έχω κάτι να πω, κι εγώ πάντα έχω κάτι να πω.','Ήσουν ακριβής χωρίς να είσαι κρύα. Δύσκολο αυτό.'],m:['Ξέρω ότι έχεις κι άλλο. Γιατί μου το κρύβεις;','Είσαι τόσο κοντά, που με εκνευρίζει.','Σταμάτα να ρωτάς αν το κάνεις σωστά.','Σε έβλεπα να ακούς τη φωνή στο κεφάλι σου. Κλείσ\' την.','Κάνε ένα λάθος, αλλά κάν\' το μεγάλο.','Δεν βαρέθηκα. Αλλά δεν έσκυψα και μπροστά.','Μου δίνεις το εβδομήντα και με κοιτάς σαν να είναι εκατό.','Κράτα το πρώτο λεπτό. Πέτα τα άλλα δύο.','Κάτι σε κρατούσε. Ελπίζω να μην ήταν ο κορσές.','Έχεις τα υλικά. Δεν άναψες τον φούρνο.'],b:['Πού πήγε η queen που μπήκε από εκείνη την πόρτα;','Το κεφάλι σου ήταν αλλού και πήρε και το σώμα μαζί.','Ζήτησες συγγνώμη με τα μάτια πριν καν ξεκινήσεις.','Ξέρω ότι το ξέρεις. Γι\' αυτό στο λέω.','Δεν θυμώνω. Στεναχωριέμαι, κι αυτό είναι χειρότερο.','Σε καταλαβαίνω, είχες δύσκολη εβδομάδα. Η σκηνή όμως δεν το ξέρει.','Παραδόθηκες στη μέση. Σε είδα.','Αυτό θέλει δουλειά, και η δουλειά θέλει ύπνο. Κοιμήσου.','Προσπαθούσες τόσο πολύ που δεν πρόλαβες να το κάνεις.','Ρώτα τον εαυτό σου τι ήθελες να μας πεις. Εγώ δεν το βρήκα.']};
const KL={
th:{y:['«{t}», είπαμε. «{t}» μας έφερες. Σε ευχαριστώ.','Το θέμα ήταν {t} και το διάβασες καλύτερα από εμάς.','Κοιτάω το look και ακούω τη λέξη: {t}.','Έπιασες το {t} χωρίς να πέσεις στο προφανές.','{t} από την κορυφή ως το τακούνι.','Αν το {t} είχε αφίσα, θα ήσουν εσύ.','Δεν χρειάστηκε να μας εξηγήσεις τίποτα. Είναι {t}, τελεία.'],n:['Το θέμα ήταν {t}. Αυτό ποιο θέμα είναι;','Πες μου πού κρύβεται το {t}. Παίρνω και φακό.','Ωραίο ρούχο, λάθος βραδιά. Απόψε είχαμε {t}.','Το {t} το άκουσες ή σου το είπαν;','Χρειάζομαι δύο προτάσεις εξήγηση για να φτάσω στο {t}.','Είναι look. Δεν είναι {t}.','Έφερες αυτό που ήθελες εσύ, όχι αυτό που ζητήσαμε.']},
st:{g:['Το {s} σου έχει άποψη, όχι μόνο στρας.','Αυτό το {s} δεν το φοράς. Το διοικείς.','Έχω δει πολύ {s}. Αυτό θα το θυμάμαι.','Το {s} είναι εύκολο να γίνει φτηνό. Το δικό σου είναι ακριβό.','Μπήκες με {s} και κάθισα πιο ίσια.','Κάθε λεπτομέρεια μιλάει στην επόμενη.','Αυτό είναι look για κλείσιμο σόου.','Περπάτησες και το ρούχο ήξερε τον δρόμο.'],m:['Το {s} είναι στη σωστή διεύθυνση, αλλά δεν χτύπησε κουδούνι.','Καλό {s}. Τώρα κάν\' το δικό σου.','Από μακριά, ναι. Από κοντά, έχω ερωτήσεις.','Αν έβγαζες ένα πράγμα, θα έλαμπαν τα υπόλοιπα.','Είναι όμορφο. Περίμενα και λίγο κίνδυνο.','Το {s} το έχουμε δει έτσι. Θέλω να το δω αλλιώς.','Μου αρέσει η ιδέα πιο πολύ από το ρούχο.'],b:['Το ρούχο μπήκε πρώτο κι εσύ ακολουθούσες.','Αυτό το {s} μοιάζει να ντύθηκε στο σκοτάδι.','Βλέπω πέντε ιδέες και καμία δεν θέλει την άλλη.','Κάτι έγινε στο δρόμο από το μυαλό σου ως εδώ.','Το {s} ζητάει θράσος. Εσύ του έδωσες φερμουάρ.','Δεν το μισώ. Απλώς δεν ξέρω τι είναι.','Σε έχω δει με καλύτερα. Χθες, στο πρωινό.']},
like:['Εγώ με το {s} έχω αδυναμία, κι εσύ το ήξερες.','{s}! Επιτέλους κάποια με σκέφτηκε.','Θα το δανειζόμουν. Και δεν θα το επέστρεφα.','Το {s} είναι ο τρόπος να με κερδίσεις. Με κέρδισες.','Μόλις σε είδα σε {s}, έκλεισα το μπλοκ μου.'],
hate:['Με το {s} δεν τα πάω καλά. Προσπάθησες να με πείσεις, το εκτιμώ.','Το {s} δεν είναι το φλιτζάνι μου. Ούτε το πιατάκι μου.','Κάποια θα το λατρέψει. Εγώ είμαι στη διπλανή καρέκλα.','Αν μου άρεσε το {s}, αυτό θα μου άρεσε. Μάλλον.'],
silY:['Βλέπω τη σκιά σου στον τοίχο και ξέρω ποια είναι.','Μέση, γοφός, δράμα. Με αυτή τη σειρά.','Το σχήμα διαβάζεται από το μπαλκόνι.','Αυτές οι αναλογίες δεν έγιναν τυχαία.','Το κόψιμο είναι αυτό που ζητάει το {s}.','Το σχήμα κάνει τη μισή δουλειά, κι εσύ την άλλη μισή.','Η γραμμή σου είναι καθαρή από κάθε γωνία.','Το σώμα που έφτιαξες εδώ θέλει δική του ταυτότητα.'],silN:['Εκεί που ήθελα καμπύλη, βρήκα γωνία.','Το ρούχο είναι φαρδύ εκεί που έπρεπε να είναι τολμηρό.','Χάνω τη μέση σου. Τη βρίσκω. Την ξαναχάνω.','Στην κούκλα θα δούλευε. Πάνω σου κάτι τραβάει.','Το κόψιμο μαλώνει με το {s}.','Το σχήμα σε κόβει εκεί που δεν πρέπει.','Άλλη σιλουέτα και θα μιλούσαμε για νίκη.','Το ρούχο έχει γνώμη για το σώμα σου. Διαφωνώ μαζί του.'],
shoeY:['Τέτοιο τακούνι θέλει άδεια οπλοφορίας.','Κατέβηκα με τα μάτια ως το πάτωμα και άξιζε.','Κάποια θυμήθηκε ότι υπάρχουν και πόδια. Επιτέλους.','Το παπούτσι μόνο του περνάει στον επόμενο γύρο.','Κοίτα παπούτσι! Κάποια ντύθηκε ως το πάτωμα.','Το παπούτσι τελειώνει την πρόταση. Μπράβο.','Τα πόδια σου ξέρουν το θέμα.'],shoeN:['Το φόρεμα πάει στα Όσκαρ, το παπούτσι στο περίπτερο.','Κάλυψε τα πόδια σου ή κάλυψε εμένα.','Τα παπούτσια μπήκαν τελευταία στιγμή. Το ξέρουν κι αυτά.','Από το γόνατο και κάτω είναι άλλη queen.','Όλα καλά μέχρι τον αστράγαλο.','Το παπούτσι ήρθε από άλλο πάρτι.','Άλλαξε παπούτσι και ξαναπέρνα.'],
mkY:['Το contour σου έχει δικό του διευθυντή φωτισμού.','Αυτό το μάτι θέλω να το μάθω. Απόψε.','Το χείλος δένει με το ρούχο χωρίς να το φωνάζει.','Το πρόσωπο είναι ζωγραφική. Μη σε πιάσει βροχή.','Τα μάτια σου συνεχίζουν το ρούχο. Πανέξυπνο.','Αυτό το μακιγιάζ φαίνεται από το τελευταίο κάθισμα.'],mkN:['Το φρύδι ρωτάει κάτι που το ρούχο δεν απαντάει.','Το πρόσωπο έχει μείνει στο προηγούμενο επεισόδιο.','Βλέπω πού τελειώνει το μακιγιάζ. Δεν πρέπει.','Το πρόσωπο πάει σε γάμο, το ρούχο σε κλαμπ.','Λίγο ακόμα blending και θα ήμασταν φίλες.','Το μακιγιάζ δεν πήρε το μήνυμα για το look.'],
motY:['Το σχέδιο πάνω στο ρούχο λέει όλη την ιστορία.','Αυτή η λεπτομέρεια στο ύφασμα με έστειλε.'],motN:['Το σχέδιο πάνω στο ρούχο λέει άλλη ιστορία.','Αν έλειπε το σχέδιο, θα έλειπε και το πρόβλημα.'],
wowY:['Το «{w}» και πάει ο σφυγμός μου.','Με το «{w}» κατάλαβα ότι το σκέφτηκες ως το τέλος.','Και τότε είδα το «{w}» και έχασα τα λόγια μου.','Το «{w}» είναι η στιγμή σου. Την πήρες.','Χρειαζόταν το «{w}»; Όχι. Χαίρομαι που το έκανες; Πολύ.'],wowN:['Κοιτούσα το «{w}» και έχασα εσένα.','Το «{w}» είναι επιδόρπιο. Εμείς δεν είχαμε φάει ακόμα.','Το «{w}» φώναζε πάνω από σένα.','Χωρίς το «{w}» θα σε έβλεπα καλύτερα.','Το «{w}» ήθελε δικό του look.'],
rep:['Το {s} είναι το καταφύγιό σου. Βγες λίγο έξω.','Σε {s} σε ξέρω. Θέλω να σε ξαναγνωρίσω.','Το {s} το ξέρουμε πια με το μικρό του όνομα. Δείξε μας κάτι άλλο.','Πάλι {s}; Η ντουλάπα σου έχει κι άλλες πόρτες.'],fake:['Αυτό δεν το έραψες εσύ. Μου το είπε η ραφή.','Ωραίο. Πόσο κάνει στο μαγαζί;'],
slit:['Αυτό το σκίσιμο θέλει δική του εκπομπή.','Το πόδι μπήκε πέντε λεπτά πριν από σένα.']};

/* διαλέγει το κείμενο που έχει να ακουστεί περισσότερο καιρό */
function take23(P){const L=M.sd23=M.sd23||[],h=P.map(x=>sd22(x)%1e6),fresh=P.filter((x,i)=>!L.includes(h[i]));let x;if(fresh.length)x=pick(fresh);else{const at=h.map(k=>L.lastIndexOf(k));x=P[at.indexOf(Math.min(...at))]}L.push(sd22(x)%1e6);if(L.length>420)L.splice(0,L.length-420);return x}
const tone23=x=>x>=7.5?'g':x>=5?'m':'b',tn23=a=>a<=.34?'g':a<=.66?'m':'b';
function cat23(c){const m=c.type==='roast'||c.type==='snatch'?'comedy':CH[c.type]&&CH[c.type].special==='ball'?'design':chCat(c.type);return KB[m]?m:'act'}
function perf23(m,t){const old=((JL.perf[m]||{})[t]||[]).concat(...(ASPECT[m]||[]).map(x=>x[2][t]));return Math.random()<.68?take23(KB[m][t]):take23(old.length?old:KB[m][t])}
function looks23(l,c,t){const s0=STYLES[l.st]?STYLES[l.st].n:'look',s=/[Α-Ωα-ωά-ώ]/.test(s0)?s0+' look':s0,w=l.wow&&l.wow!=='none'?(WOWS.find(e=>e[2]===l.wow)||[''])[0].replace(/^\S+\s/,''):'',f=x=>x.replace(/\{t\}/g,c.theme?c.theme[0]:'θέμα').replace(/\{s\}/g,s).replace(/\{w\}/g,w),D=[];
 const add=(P,z=1)=>D.push([z,()=>f(take23(P))]);
 if(l.sil!=null||l.silFit!=null)add(l.silFit?KL.silY:KL.silN,l.silFit?1:2);if(l.shoe)add(l.shoeFit?KL.shoeY:KL.shoeN,l.shoeFit?1:2);if(l.mk===1)add(KL.mkY);if(l.mk===0||l.mk===-1)add(KL.mkN,2);if(l.mot)add(l.motFit?KL.motY:KL.motN,2);if(w)add(l.wowFit?KL.wowY:KL.wowN,3);if(l.slit)add(KL.slit);if(l.styleRep||l.rep)add(KL.rep,4);if(l.fake)add(KL.fake,4);
 const det=shuffle(D).sort((a,b)=>b[0]*Math.random()-a[0]*Math.random()).slice(0,3).map(x=>x[1]());return{th:f(take23(l.match?KL.th.y:KL.th.n)),st:f(take23(KL.st[t])),g:l.like?f(take23(KL.like)):l.hate?f(take23(KL.hate)):'',det}}
function build(){const c=G.season.cur,T=talk();if(T.done===2)return T;const host=CC().host,crit=CC().critic,l=myLook(),P=[...new Set([host,crit,c.guest,...(c.judges||[])].filter(Boolean))],rest=shuffle(P.filter(x=>x!==host&&x!==c.guest));
 const p=Math.max(1,Math.min(10,c.perf.me??5)),v=Math.max(2,Math.min(10,.5*p+.5*(9.6-5.8*rankPct(c.perf,'me'))));T.sc=Math.round(v*2)/2;T.pads=[0,.5,-.5,1,-1].map(d=>Math.max(1,Math.min(10,Math.round(T.sc+d))));
 const t=tone23(T.sc),m=cat23(c),L=[],C=[];
 if(l){const lt=c.rwS?tn23(rankPct(c.rwS,'me')):'m',k=looks23(l,c,lt),who=[host,...rest];const a=Math.random()<.5?0:1;L.push([who[a],[k.th]]);L.push([who[1-a]||c.guest,[k.st]]);if(k.g&&c.guest)L.push([c.guest,[k.g]]);const free=[...rest.slice(1),...(k.g?[]:[c.guest])].filter(Boolean);k.det.forEach((x,i)=>{if(free[i]&&L.length<4)L.push([free[i],[x]]);else if(i===0)L[1][1].push(x)})}
 /* τα ειδικά σχόλια του παιχνιδιού (Snatch Game, ball, makeover, στιγμή) μένουν */
 let sp='',mo='';try{const M0=myCritique(true),txt=x=>{const d=document.createElement('div');d.innerHTML=x;return d.textContent.trim()};let h=txt(M0[0][1]);Object.values(JL.verdict).forEach(x=>h=h.split(x).join('').trim());if(['snatch','makeover'].includes(c.type)||CH[c.type].special==='ball'||c.extra&&CH[c.type].mat)sp=h.replace(/(«[^»]*») σε [^«»]*»/,'$1');const z=txt(M0[M0.length-1][1]);const q1=z.match(/Εκείνη η στιγμή, .*?βραδιάς!|Είδαμε ότι κάτι στράβωσε στη μέση\. [^.]*\./);if(q1)mo=q1[0]}catch(e){bad(e)}
 const J=[host,...shuffle([crit,c.guest,...(c.judges||[])].filter((x,i,A)=>x&&x!==host&&A.indexOf(x)===i)).slice(0,2)];J.forEach((n,i)=>{const A=[i===0&&sp?sp:i===2&&Math.random()<.5?take23(KGEN[t]):perf23(m,t)];if(i===0&&!sp&&Math.random()<.6)A.push(take23(KGEN[t]));if(i===1&&mo)A.push(mo);C.push([n,A])});
 T.L=L;T.C=C;T.done=2;delete T.n;saveM();saveG();return T}
/* οι άλλες queens ακούν κι αυτές καινούρια πράγματα */
function npc23(c,id,w){c.nc23=c.nc23||{};if(!c.nc23[id]){const l=c.npcL&&c.npcL[id],J=shuffle([CC().critic,...(c.judges||[]),c.guest].filter(Boolean)),A=[[J[0],perf23(cat23(c),tn23(rankPct(c.perf,id)))]];if(l&&J[1]&&J[1]!==J[0])A.push([J[1],looks23(l,c,tn23(rankPct(c.rwS,id))).st]);c.nc23[id]=A;saveG()}return c.nc23[id].map(([n,t])=>`<p><b>${esc(n)}:</b> «${esc(t)}»</p>`).join('')}
window.judge23=n=>{G.season.cur.jp23=n;saveG();judgeScreen()};
judgeScreen=(b=>function(){if(!auto()&&ask23())return;const r=b.apply(this,arguments);try{const a=$('app'),S=G.season,c=S.cur,J=q('.judges',a);if(!J||!c.place||!c.place.me||!c.perf)return r;const T=build(),P=c.place,l=myLook(),two=!auto(),pg=two?c.jp23||0:2;
 a.querySelectorAll('.jpad').forEach((e,i)=>e.textContent=T.pads[i%5]);
 const ids=c.sorted.filter(x=>['WIN','TOP2','HIGH'].includes(P[x])).concat(c.sorted.filter(x=>['LOW','BTM2'].includes(P[x])));
 [...a.querySelectorAll('.crit')].forEach((e,i)=>{if(e.classList.contains('me'))return e.remove();const f=e.firstElementChild;if(f&&ids[i]&&c.npcL&&c.npcL[ids[i]])f.dataset.z23=ids[i]});
 /* πάνε στα «Περισσότερα»: ζωγραφίζονται τώρα, αλλιώς μένουν κενές */
 a.querySelectorAll('.crit img[data-p21]').forEach(e=>{const w=WAIT21.get(e.dataset.p21);if(w){e.removeAttribute('data-p21');e.src=url21(...w)}});
 /* καμία ένδειξη θέσης: φεύγουν safe, tops, bottoms, νικήτρια ομάδα, και οι άλλες μπαίνουν ανακατεμένες */
 a.querySelectorAll('.card,h3').forEach(e=>e.remove());const nr=q(':scope>.narr',a);nr&&nr.remove();const cr=[...a.querySelectorAll('.crit')];if(cr.length){J.insertAdjacentHTML('afterend','<h3>Για τις άλλες queens</h3>');cr.map(e=>[sd22(S.ep,q('.qn',e)?q('.qn',e).textContent:''),e]).sort((x,y)=>x[0]-y[0]).reverse().forEach(x=>q('h3',a).after(x[1]))}
 [...a.querySelectorAll('.crit [data-z23]')].forEach(e=>{const p=e.nextElementSibling;if(p){p.querySelectorAll('p').forEach(z=>z.remove());p.insertAdjacentHTML('beforeend',npc23(c,e.dataset.z23))}});
 const cm=A=>A.map(([n,t])=>`<p class="cm23"><b>${esc(n)}</b>${t.map(x=>'«'+esc(x)+'»').join(' ')}</p>`),L=cm(T.L),C=cm(T.C);
 const look=`<h2>Το look σου</h2><p class="su23">${esc(c.theme?c.theme[0]:'')}</p><div class="lk23"><button onclick="zoomMe23()">${thumb23(l)}Από κοντά</button><div>${L.slice(0,2).join('')}</div></div>${L.slice(2).join('')}`,ch=`<h2>Το challenge σου</h2><div class="hs23"><p class="su23">${esc(CH[c.type].n)}</p><span class="sc23">${String(T.sc).replace('.',',')}<i>/10</i></span></div>${C.join('')}`;
 J.insertAdjacentHTML('afterend',pg===2?look+ch:pg===1?ch:look);J.remove();if(pg===0){const n=q('button.b.pri',a);n.textContent='Για το challenge ›';n.setAttribute('onclick','judge23(1)')}else if(pg===1){const n=q('.top .ib',a);n&&n.setAttribute('onclick','judge23(0)')}}catch(e){bad(e)}return r})(judgeScreen);

/* ---- μικρές προσαρμογές ανά οθόνη ---- */
function once23(a){const st=a&&q(':scope>.st22',a);if(!st||!G||!G.season||auto())return;const c=G.season.cur||{};
 if(G.season.stage==='untucked'||c.ak23&&!c.ak23.done&&G.season.stage==='judge')a.querySelectorAll('.mr22').forEach(e=>e.remove());
 const cf=q('[data-cf23]',a);if(cf&&!st.dataset.cf){st.dataset.cf=1;const w=Qid(cf.dataset.cf23),n=q('.in22',st);st.dataset.h=368;if(w&&n)n.innerHTML=solo22(w,{pose:11,expr:cf.dataset.ex||'smirk'},null)}
 const du=q('.duel.bt23',a);if(du&&du.closest('.st22')!==st){const n=q('.in22',st);n&&n.remove();st.querySelectorAll('.sbar,.bu22').forEach(e=>e.remove());st.classList.add('dl22','fn23');st.insertAdjacentHTML('beforeend','<div class="bm23"><i></i><i></i><i></i></div>');st.append(du);if(q('.mt23',a)){const o=q('.op22',a);o&&o.children.length===4&&o.classList.add('g2','bg23')}}
 if(G.season.stage==='finale')a.querySelectorAll('.mr22').forEach(e=>e.remove());
 const rv=q('.rv',a);if(rv){rv.classList.toggle('m23',rv.children.length>9);a.querySelectorAll('.why17,:scope>.narr,.mr22').forEach(e=>e.remove())}}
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

/* ==== Ο ΤΕΛΙΚΟΣ ==== */
/* [κείμενο, στατιστικό, δύναμη, ρίσκο, αν πετύχει, αν όχι] */
const MV={
open:[['Ακίνητη. Μόνο τα μάτια.','charisma',.7,.25,'Δεν έχεις κουνηθεί και ήδη σε κοιτάνε όλοι.','Η ακινησία κράτησε πολύ. Κάποιος έβηξε.'],['Μπαίνεις κατρακυλώντας','dance',1,.7,'Σηκώνεσαι στον χτύπο. Ουρλιαχτά.','Σηκώνεσαι, αλλά όχι στον χτύπο.'],['Ψιθυρίζεις τον πρώτο στίχο στην κάμερα','acting',.8,.35,'Στην οθόνη φαίνεται κάθε βλεφαρίδα.','Η κάμερα ήταν στην άλλη.'],['Πετάς το παλτό','runway',.8,.4,'Από κάτω έχει άλλο look. Φυσικά.','Το μανίκι δεν βγήκε. Χορεύεις με ένα μανίκι.'],['Ανοίγεις βεντάλια ακριβώς στο «μπαμ»','lipsync',.75,.35,'Ακούστηκε σαν πυροβολισμός.','Άνοιξε λίγο μετά. Πολύ λίγο.'],['Χαιρετάς την αντίπαλο με υπόκλιση','comedy',.6,.2,'Το κοινό γελάει. Εκείνη όχι.','Δεν το πρόσεξε κανείς, ούτε εκείνη.']],
verse:[['Κάθε συλλαβή, κάθε ανάσα','lipsync',.7,.2,'Νομίζουν ότι τραγουδάς εσύ.','Σου ξέφυγε μία λέξη. Την είδε η μπροστινή σειρά.'],['Τραγουδάς σε έναν άνθρωπο στο κοινό','charisma',.8,.35,'Κλαίει. Κλαίνε και οι διπλανοί του.','Κοιτούσε το κινητό του.'],['Παίζεις τον στίχο σαν σκηνή χωρισμού','acting',.85,.4,'Όλοι θυμήθηκαν τον πρώην τους.','Ήταν χαρούμενο τραγούδι.'],['Βόγκ στο πάτωμα','dance',.9,.5,'Τα χέρια σου γράφουν το όνομά σου.','Το φόρεμα κόλλησε στο πάτωμα.'],['Κάνεις τα φωνητικά και την κιθάρα','comedy',.75,.35,'Η αόρατη κιθάρα παίρνει χειροκρότημα.','Η αόρατη κιθάρα έμεινε αόρατη.'],['Περπατάς ως την άκρη και σταματάς','runway',.65,.25,'Ένα βήμα και σιωπή. Τους έχεις.','Σταμάτησες εκτός φωτός.']],
chorus:[['Death drop','dance',1.1,.75,'Το πάτωμα τρίζει. Το κοινό όρθιο!','Έπεσες. Απλώς έπεσες.'],['Διπλή στροφή και σπαγκάτο','dance',1,.65,'Κανείς δεν ανέπνευσε στη μέση.','Έκανες τη μία στροφή.'],['Περούκα κάτω από την περούκα','runway',1.1,.7,'Και από κάτω, άλλη μία. ΟΧΙ!','Βγήκαν και οι δύο μαζί.'],['Τους βάζεις να τραγουδήσουν','charisma',.85,.35,'Όλο το θέατρο τραγουδάει για σένα.','Τραγουδάει μία κυρία. Σε άλλο τόνο.'],['Hair flip στον κάθε χτύπο','lipsync',.75,.3,'Οκτώ χτύποι, οκτώ flip. Σηκώνεται αέρας.','Στο έκτο ζαλίστηκες.'],['Μιμείσαι τον host','comedy',.9,.5,'Ο host χτυπάει το τραπέζι.','Ο host πίνει νερό. Αργά.']],
last:[['Reveal: το φόρεμα γίνεται φτερά','runway',1.3,.75,'Ανοίγουν τα φτερά και χάνεται η σκηνή πίσω σου.','Άνοιξε το ένα φτερό.'],['Γονατίζεις και σταματάς τα πάντα','acting',1,.4,'Ένα δάκρυ, μία νότα, σιωπή. Μετά χαμός.','Σηκώθηκες πριν τελειώσει η νότα.'],['Άλμα από τη σκάλα','dance',1.35,.85,'Προσγειώνεσαι στον τελευταίο χτύπο. ΤΙ ΗΤΑΝ ΑΥΤΟ;','Προσγειώθηκες στον προτελευταίο.'],['Δείχνεις την κορώνα και μετά εσένα','charisma',1,.45,'Το κοινό φωνάζει το όνομά σου.','Η κορώνα ήταν από την άλλη μεριά.'],['Τελευταία λέξη, κατευθείαν στην κάμερα','lipsync',.95,.35,'Η χώρα ολόκληρη ανατρίχιασε.','Η κάμερα είχε ήδη γυρίσει.'],['Πέφτεις στην αγκαλιά της αντιπάλου','comedy',.9,.4,'Εκείνη σε πιάνει. Το θέατρο λιώνει.','Εκείνη έκανε ένα βήμα πίσω.']]};
const EV=[['Σπάει το τακούνι σου.',[['Πετάς και το άλλο','charisma',1,.4,'Ξυπόλητη και ακόμα πιο ψηλή.','Τώρα κουτσαίνεις και στα δύο.'],['Χορεύεις στη μύτη του ποδιού','dance',1.1,.65,'Κανείς δεν κατάλαβε ότι έσπασε.','Το κατάλαβαν όλοι.'],['Το κάνεις μικρόφωνο','comedy',1,.45,'Το τακούνι παίρνει δικό του χειροκρότημα.','Ήταν λίγο κοντό για μικρόφωνο.']]],['Η αντίπαλος μπαίνει μπροστά σου.',[['Την κάνεις μπαλέτο σου','charisma',1.1,.55,'Τώρα μοιάζει με δική σου χορεύτρια.','Αρνήθηκε τον ρόλο.'],['Της αφήνεις χώρο και κρατάς το φως','acting',.9,.35,'Εκείνη κινείται. Εσύ κοιτάς. Κερδίζεις.','Το φως την ακολούθησε.'],['Χορεύεις γύρω της','dance',1,.5,'Κύκλος, στροφή, και είσαι πάλι μπροστά.','Μπλέχτηκαν οι ουρές σας.']]],['Για μια στιγμή χάνεται η μουσική.',[['Συνεχίζεις σαν να παίζει','lipsync',1.1,.5,'Η μουσική γυρίζει κι είσαι ακριβώς πάνω της.','Η μουσική γύρισε σε άλλο σημείο.'],['Σηκώνεις το χέρι και ζητάς παλαμάκια','charisma',1,.4,'Το κοινό γίνεται η μουσική σου.','Τρία παλαμάκια. Όχι μαζί.'],['Κοιτάς τον DJ. Πολύ ώρα.','comedy',.95,.4,'Ο DJ ζητάει συγγνώμη με τα χέρια.','Ο DJ σου έγνεψε γεια.']]],['Πέφτουν χιλιάδες χαρτάκια πριν την ώρα τους.',[['Γυρίζεις μέσα τους σαν να το ζήτησες','runway',1,.35,'Το πλάνο της χρονιάς.','Ένα κόλλησε στο δόντι σου.'],['Τα μαζεύεις και τα πετάς ξανά στο ρεφρέν','acting',1,.45,'Τέλειος συγχρονισμός με το ταβάνι.','Τα πέταξες στα μάτια σου.'],['Γλιστράς πάνω τους επίτηδες','dance',1.2,.75,'Δέκα μέτρα γλίστρα στα γόνατα. Τρέλα!','Το «επίτηδες» δεν φάνηκε.']]]];
const RV=[['κάνει spin και το κοινό σηκώνεται.',1],['πετάει το γάντι στην πρώτη σειρά.',1],['βγάζει ένα reveal από το πουθενά.',1.3],['δεν χάνει ούτε μία λέξη.',.9],['κάνει σπαγκάτο και σου κλείνει το μάτι.',1.2],['κοιτάζει την κάμερα και παγώνει το θέατρο.',1],['μπερδεύει τον στίχο και χαμογελάει.',-.7],['πατάει το φόρεμά της.',-1],['χάνει τον χτύπο για ένα δευτερόλεπτο.',-.6],['κάνει ό,τι έκανε και στον ημιτελικό.',-.5]];
const RN=[['Κουπλέ','verse'],['Ρεφρέν','chorus'],['Το φινάλε','last']],RF=[['Η πρώτη νότα','open'],['Κουπλέ','verse'],['Ρεφρέν','chorus'],['Το απρόοπτο','event'],['Τελευταία νότα','last']];
const ENT=[['Κατεβαίνεις από το ταβάνι σε χρυσό κρίκο','runway','Ο κρίκος γυρίζει, η ουρά ακουμπάει τη σκηνή. Το θέατρο δεν ακούγεται από τις φωνές.','Ο κρίκος σταματάει λίγο ψηλά. Πηδάς. Με στιλ.'],['Βγαίνεις από τούρτα τριών ορόφων','comedy','Έχεις σαντιγί στο φρύδι και όλο το κοινό στο τσεπάκι.','Η τούρτα άνοιξε από πίσω.'],['Μόνη, στο σκοτάδι, με ένα φως','charisma','Κανείς δεν μιλάει. Μετά μιλάνε όλοι.','Το φως άργησε. Το κατάλαβες μόνο εσύ. Ίσως.'],['Με δώδεκα χορευτές και καπνό','dance','Δεκατρία σώματα, ένας χτύπος. Εσύ στη μέση.','Ο καπνός ήταν πολύς. Σε βρήκαν στο δεύτερο κουπλέ.']];
const SP=[['«Γιατί αυτή την κορώνα τη σχεδίαζα στα τετράδιά μου.»','acting'],['«Γιατί ήρθα με μία βαλίτσα και φεύγω με οικογένεια.»','charisma'],['«Γιατί έχω ήδη παραγγείλει το κουτί για να τη βάλω.»','comedy'],['«Για κάθε παιδί που φοράει την πετσέτα για μαλλιά.»','acting'],['«Γιατί δούλεψα πιο πολύ από όλες και το ξέρουν όλες.»','charisma'],['«Κοίτα με. Τώρα κοίτα την κορώνα. Βλέπεις;»','runway'],['«Γιατί αν δεν την πάρω, θα μιλάω γι\' αυτό δέκα χρόνια.»','comedy'],['«Γιατί κάθε εβδομάδα έπεφτα και σηκωνόμουν στον χτύπο.»','lipsync']];
const VS23=[['Την αφιερώνεις στη μαμά σου','Η μαμά σου κλαίει στην πρώτη σειρά. Κλαίει και ο κάμεραμαν.',{fans:.1,conf:4}],['Φωνάζεις μία μία όλες τις queens στη σκηνή','Δεκατέσσερις αγκαλιές, τρεις χαμένες βλεφαρίδες.',{fans:.07,conf:6}],['«Σας το είπα από το πρώτο επεισόδιο.»','Το θέατρο γελάει. Αύριο θα είναι σε κάθε κινητό.',{fans:.13,conf:2}]];
const ok23=(st,risk)=>Math.random()<clamp(.36+.06*(meQ().st[st]||5)-.32*risk,.15,.93),stl=(st,risk)=>`${STATS[st][0]} ${STATS[st][1]} · ρίσκο ${riskTxt(risk)}`;
const flk=id=>{const f=G.season.fin;if(id==='me')return f.look||null;f.nl23=f.nl23||{};if(!f.nl23[id])f.nl23[id]=npcLook(Qid(id),THEME_FINAL);return f.nl23[id]};
const PZ=[[4,11],[3,13],[13,4],[14,3],[11,14],[4,13]];
function duel23(p,r,hit){const z=PZ[r%PZ.length];return`<div class="duel bt23${hit?' hit'+hit:''}">${p.map((id,i)=>{const w=Qid(id);return`<div class="dq ${i?'b':'a'}"><div class="fg23">${mfig22(w,{pose:z[i],expr:i?'joy':'joy'},flk(id))}</div><small>${esc(w.name)}</small></div>`}).join('<div class="vs">VS</div>')}</div>`}
const meter=(m,o)=>`<div class="lsm mt23"><div class="lsmb" style="width:${m}%"></div><span class="l">${esc(G.me.name.split(' ')[0])}</span><span class="r">${esc(o.name.split(' ')[0])}</span></div>`;
const roundName=f=>f.r<2?`Ημιτελικός ${f.r+1}`:'Για την κορώνα';
function battle23(f,t){const S=G.season,B=t.bt23=t.bt23||{r:0,m:50,used:[],log:null,opts:null},RR=f.r<2?RN:RF,op=Qid(t.m.find(x=>x!=='me')),pair=['me',op.id],h=hdr(roundName(f));
 const lg=B.log?`<div class="lg23 ${B.log[0]?'ok':'no'}"><b>${esc(B.log[1])}</b><span>Η ${esc(op.name.split(' ')[0])} ${B.log[2]}</span></div>`:'';
 if(B.r>=RR.length)return R(`${h}<h2>Η μουσική σταματάει</h2>${duel23(pair,B.r,B.log&&B.log[0]?1:0)}${meter(B.m,op)}${lg}${btn(f.r<2?'Ποια περνάει ›':'Οι κριτές αποφασίζουν ›','btEnd23()','pri')}`,'stage');
 const k=RR[B.r][1];if(!B.opts){if(k==='event'){B.ev=ri(0,EV.length-1);B.opts=[0,1,2]}else B.opts=shuffle(MV[k].map((x,i)=>i).filter(i=>!B.used.includes(k+i)&&!(S.mv23||[]).includes(k+i))).slice(0,4);if(k!=='event'&&B.opts.length<4)B.opts=shuffle(MV[k].map((x,i)=>i)).slice(0,4);saveG()}
 const L=k==='event'?EV[B.ev][1]:MV[k];
 R(`${h}<h2>${RR[B.r][0]}</h2>${duel23(pair,B.r,B.log?B.log[0]?1:2:0)}${meter(B.m,op)}${lg}${k==='event'?`<p class="cq22b">${EV[B.ev][0]}</p>`:''}${B.opts.map(i=>`<button class="opt" onclick="btPick23(${i})"><b>${L[i][0]}</b><small>${stl(L[i][1],L[i][3])}</small></button>`).join('')}`,'stage')}
window.btPick23=i=>{const S=G.season,f=S.fin,t=f.cur,B=t.bt23,RR=f.r<2?RN:RF,k=RR[B.r][1],x=(k==='event'?EV[B.ev][1]:MV[k])[i],win=ok23(x[1],x[3]),big=f.r<2?1:1.15,rv=pick(RV.filter(z=>z[0]!==(B.log||[])[2]));B.m=clamp(Math.round(B.m+(win?13*x[2]:-12*x[3]-2)*big-7*rv[1]),6,94);B.log=[win?1:0,win?x[4]:x[5],rv[0]];if(k!=='event'){B.used.push(k+i);S.mv23=(S.mv23||[]).concat(k+i).slice(-9)}B.r++;B.opts=null;snd(win?'win':'gasp');saveG();battle23(f,t);if(win&&FX22())boom23(k==='last'||x[3]>=.65)};
function boom23(big){const st=q('#app>.st22');if(!st)return;const d=document.createElement('div');d.className='py23';d.innerHTML='<i></i><i></i>'+(big?'<i></i><i></i>':'');st.append(d);setTimeout(()=>d.remove(),1700);if(big)confetti()}
window.btEnd23=()=>{const t=G.season.fin.cur;t.bt23.done=1;t.twist=(t.bt23.m-50)/50*2.6;t.twistQ=null;saveG();finaleScreen()};
const pick4=(P,key)=>{const f=G.season.fin;if(!f[key])f[key]=shuffle(P.map((x,i)=>i)).slice(0,4);return f[key]};
window.enPick23=i=>{const f=G.season.fin,x=ENT[i],w=ok23(x[1],.35);f.en23=2;f.enT=[x[0],w?x[2]:x[3],w?1:0];f.iconB=(f.iconB||0)+(w?.14:-.03);f.enF=eff({conf:w?5:0,fans:w?.05:.02});saveG();snd(w?'win':'gasp');finaleScreen();if(w)confetti()};
window.spPick23=i=>{const f=G.season.fin,x=SP[i],w=ok23(x[1],.2);f.sp23=1;f.spT=[x[0],w?1:0];f.bonus.me=(f.bonus.me||0)+(w?.2:-.04);f.spF=eff({conf:w?4:0,fans:w?.05:.01});saveG();snd(w?'win':'ooh');finaleScreen()};
/* είσοδος των φιναλίστ, μία μία, σε όλη την οθόνη */
function parade23(){const S=G.season,f=S.fin,A=alive().slice().sort((a,b)=>(a.me?1:0)-(b.me?1:0));let i=0;const nx=()=>{const w=A[i++];if(!w||!G.season||G.season.stage!=='finale')return;snd('runway');mom22('pr23',`${bgd22('throne')}<div class="bm23"><i></i><i></i><i></i></div><div class="pf23">${mfig22(w,{pose:[4,11,13,3][i%4],expr:'joy'},flk(w.id))}</div><div class="pn23"><small>${w.me?'Και…':`Φιναλίστ ${i}`}</small><b>${esc(w.name)}</b><span>${w.wins?w.wins+(w.wins===1?' νίκη':' νίκες'):'Χωρίς νίκη, με πείσμα'}</span></div>`,2300,nx)};nx()}
const quiet=f=>{const s=snd,c=confetti;snd=()=>{};confetti=()=>{};try{return f()}finally{snd=s;confetti=c}};
finaleScreen=(b=>function(){const S=G.season,A=arguments;if(auto()||!tvOn()||!meQ()||!meQ().alive)return b.apply(this,A);let f=S.fin;
 if(f&&f.step==='song'&&!f.song.length&&f.en23!==3){if(f.en23===2)return R(`${hdr('Finale')}<h2>${f.enT[2]?'Τι είσοδος!':'Μπήκες!'}</h2><p class="cq22b">${f.enT[1]}</p><p class="fx23">${f.enF||''}</p>${btn('Στο τραγούδι σου ›',"G.season.fin.en23=3;saveG();finaleScreen()",'pri')}`,'stage');
  return R(`${hdr('Finale')}<h2>Η είσοδός σου</h2><p class="muted">Τρεις χιλιάδες άνθρωποι περιμένουν. Πώς βγαίνεις;</p>${ENT.map((x,i)=>`<button class="opt" onclick="enPick23(${i})"><b>${x[0]}</b><small>${stl(x[1],.35)}</small></button>`).join('')}`,'stage')}
 if(f&&f.bonusDone&&!f.cur&&f.r===0&&f.sp23!==2){if(f.sp23===1)return R(`${hdr('Finale')}<h2>Η απάντησή σου</h2><p class="cq22b">${f.spT[0]}</p><p>${f.spT[1]?'Σιωπή. Μετά κάποιος στην τελευταία σειρά φωνάζει το όνομά σου, και ακολουθούν όλοι.':'Ευγενικό χειροκρότημα. Θα τους κερδίσεις στο lip sync.'}</p><p class="fx23">${f.spF||''}</p>${btn('Στο Smackdown ›',"G.season.fin.sp23=2;saveG();finaleScreen()",'pri')}`,'stage');
  return R(`${hdr('Finale')}<h2>Γιατί εσύ;</h2><p class="cq22b">${esc(CC().host)}: «${esc(G.me.name)}, γιατί να είσαι εσύ η επόμενη Drag Superstar;»</p>${pick4(SP,'spO').map(i=>`<button class="opt" onclick="spPick23(${i})"><b>${SP[i][0]}</b><small>${STATS[SP[i][1]][0]} ${STATS[SP[i][1]][1]}</small></button>`).join('')}`,'stage')}
 if(f&&f.bonusDone&&f.sp23===2){const m=f.r<2?f.m[f.r]:f.final;if(m){if(!f.cur){f.cur={m,song:nextSong(),strat:null,twistQ:null,twist:null};saveG()}const t=f.cur,me=m.includes('me'),song=`<div class="song">🎵 ${esc(t.song[0])} · ${esc(t.song[1])}</div>`;
  if(!t.done){t.twistQ=null;
   if(me){const p=['me',m.find(x=>x!=='me')];if(t.strat===null)return R(`${hdr(roundName(f))}<h2>${f.r<2?'Lip Sync Smackdown':'Το τελευταίο lip sync'}</h2>${duel23(p,5)}${song}<p class="muted">Πώς θα το παίξεις;</p>${stratButtons('finStrat')}`,'stage');if(!t.bt23||!t.bt23.done)return battle23(f,t)}
   else if(!t.pf23)return R(`${hdr(roundName(f))}<h2>${f.r<2?'Δίνουν τα πάντα!':'Ένα τραγούδι, μία κορώνα'}</h2>${duel23(m,f.r+1)}${song}${btn(f.r<2?'Ποια περνάει ›':'Οι κριτές αποφασίζουν ›',"G.season.fin.cur.pf23=1;saveG();finaleScreen()",'pri')}`,'stage')}
  /* στον τελικό η νικήτρια λέγεται μόνο στη στέψη */
  if(f.r===2){quiet(()=>b.apply(this,A));return R(`${hdr('Για την κορώνα')}<h2>Οι κριτές αποφάσισαν</h2>${duel23(me?['me',m.find(x=>x!=='me')]:m,4)}<p class="cq22b">Τα φώτα χαμηλώνουν. ${me?'Κρατιέστε':'Κρατιούνται'} από το χέρι. Ο φάκελος είναι ήδη στη σκηνή.</p>${btn('Η στέψη ›','finNext()','pri')}`,'stage')}}}
 const r=b.apply(this,A);f=S.fin;if(f&&f.step==='intro'&&!f.pr23&&FX22()){f.pr23=1;saveG();try{parade23()}catch(e){bad(e)}}return r})(finaleScreen);
/* η νικήτρια αποκαλύπτεται μία φορά: στη στέψη */
let CR23=0;
st21=(b=>function(av,l,...z){if(CR23&&!l&&G&&G.season&&G.season.fin&&G.season.fin.nl23){const w=G.season.cast.find(x=>x.av===av);if(w&&G.season.fin.nl23[w.id])l=G.season.fin.nl23[w.id]}return b.call(this,av,l,...z)})(st21);
crownAnim=(b=>function(){if(!tvOn())return b.apply(this,arguments)})(crownAnim);
window.vsPick23=i=>{const S=G.season;S.vs23=[i,eff(VS23[i][2])];saveG();saveM();confetti();seasonEnd()};
seasonEnd=(b=>function(){const S=G.season,first=!S.cele;if(auto()||!tvOn())return b.apply(this,arguments);if(first)CR23=1;const r=first?quiet(()=>b.apply(this,arguments)):b.apply(this,arguments);try{
 const a=$('app'),h=a.querySelector('.res p.muted');if(h&&/είναι…/.test(h.textContent))h.textContent='Η κορώνα έχει κάτοχο';
 if(S.winner==='me'&&!S.vs23)R(`${hdr(seasonName(S))}<h2>Ο λόγος σου</h2><p class="cq22b">Η κορώνα είναι βαριά. Το μικρόφωνο είναι ανοιχτό. Τι λες;</p>${VS23.map((x,i)=>`<button class="opt" onclick="vsPick23(${i})"><b>${x[0]}</b></button>`).join('')}`,'stage');
 else if(S.vs23&&!S.vs23[2]){S.vs23[2]=1;saveG();toast(VS23[S.vs23[0]][1])}
 if(first&&q('.mo22,.crowning')){a.style.visibility='hidden';snd('tension');const t=setInterval(()=>{if(q('.mo22,.crowning'))return;clearInterval(t);CR23=0;a.style.visibility=''},80)}else CR23=0}catch(e){$('app').style.visibility='';bad(e)}return r})(seasonEnd);
/* όταν έχεις φύγει νωρίς, η περίληψη δεν προδίδει τη νικήτρια */
R=(b=>function(h,...z){try{const S=G&&G.season;if(S&&S.stage==='end'&&!S.cele&&typeof h==='string'&&!auto())h=h.replace(/(🏁 <b>Finale:<\/b>)[^<]*/,'$1 δύο queens, ένα τραγούδι. Η στέψη ξεκινά τώρα.')}catch(e){bad(e)}return b.call(this,h,...z)})(R);

/* ==== ΤΕΛΟΣ ΣΕΖΟΝ ==== μένουν τα βασικά. Αφίσα, looks, κάρτες και Drag Awards μαζεύονται στις «Αναμνήσεις» */
seasonEnd=(b=>function(){const r=b.apply(this,arguments);try{const a=$('app'),S=G&&G.season;if(DLID||!S||!S.saved||q('.mem23',a)||!q('[onclick*="endSeasonHome"]',a))return r;
 const all=[...a.querySelectorAll('button.b')].filter(e=>!e.closest('.keepg')),by=k=>all.find(e=>(e.getAttribute('onclick')||'').includes(k)),news=by('newsScreen('),hm=by('endSeasonHome('),rest=all.filter(e=>e!==news&&e!==hm);
 const m=document.createElement('details');m.className='mem23';m.innerHTML='<summary>Αναμνήσεις της σεζόν</summary>';m.insertAdjacentHTML('beforeend',btn('🏆 Drag Awards της χρονιάς','dragAwards()'));rest.forEach(e=>{e.classList.remove('gold','pri');m.append(e)});
 const box=document.createElement('div');box.className='end23';box.innerHTML=btn('💖 Ζήσε τη ζωή της στο Drag Life','toLife23()','gold')+btn('▶️ Νέα σεζόν','newFrom23()','pri');a.append(box);news&&box.append(news);hm&&(hm.classList.remove('pri'),box.append(hm));box.append(m);a.querySelectorAll('.b.stick').forEach(e=>e.classList.remove('stick'))}catch(e){bad(e)}return r})(seasonEnd);
/* παίρνει μαζί αυτή την queen, ως αντίγραφο. Εδώ δεν αλλάζει τίποτα */
window.toLife23=()=>{try{const w=M.queens.find(x=>x.id===G.me.id)||G.me,n=w.av.n||QX&&dif21(st21({...w.av})),c={};for(const k of['id','name','roles','arch','st','money','fans','history','crowns'])c[k]=w[k];c.av={n};localStorage.setItem('dl-bring',JSON.stringify(c))}catch(e){bad(e)}location.href='zoi/'};
window.newFrom23=()=>{endSeasonHome();newSeasonPick()};

/* κουμπί προς τη Γειτονιά, στην αρχική */
homeV54=(b=>function(){const r=b.apply(this,arguments);try{const e=q('.lgx',$('app'));if(e&&!q('.allg',e))e.insertAdjacentHTML('afterbegin','<a class="allg" href="../" aria-label="Άλλα παιχνίδια: Στου Ζάρη"><img src="all-games.png" alt=""></a>')}catch(e){bad(e)}return r})(homeV54);

/* ==== ΑΡΧΙΚΗ ΣΕΛΙΔΑ ==== τι είναι το παιχνίδι, «Πάμε!» και ρυθμίσεις. Όχι μέσα στο Drag Life */
window.front23=go=>{const f=document.getElementById('fr23');f&&f.remove();document.body.style.overflow='';if(go==='set')settings();else home()};
if(!DLID)setTimeout(()=>{try{const L=M.queens,w=L.find(x=>x.id===M.feat)||L[0],P=PRESETS.map(p=>p[4]),avs=w?[w.av]:[P[1],P[0],P[2]].filter(Boolean),d=document.createElement('div');d.id='fr23';
 d.innerHTML=`<div class="bg">${bgSVG('stage')}</div><a class="allg" href="../" aria-label="Άλλα παιχνίδια: Στου Ζάρη"><img src="all-games.png" alt=""></a><img class="lg" src="logo.png" alt="Η Κούρσα του Στέμματος" width="568" height="575"><b class="sk25">Σκίσε, Βασίλισσα!</b><div class="wh">${avs.map(a=>`<div>${avatarFull(a,150)}</div>`).join('')}</div><div class="tx"><p>Γίνεσαι drag queen και μπαίνεις στον διαγωνισμό. Φτιάχνεις τη δική σου queen, ή παίρνεις μια έτοιμη, και παίζεις μια ολόκληρη σεζόν απέναντι σε άλλες. Κάθε επεισόδιο έχει μια μικρή δοκιμασία, μια μεγάλη, και μετά πασαρέλα με look που διαλέγεις εσύ. Οι κριτές βγάζουν τη νικήτρια, και οι δύο χειρότερες κάνουν lip sync για να μείνουν. Στα παρασκήνια κάνεις φίλες, εχθρές και πολύ δράμα. Αν φτάσεις στον τελικό, παίζεις για το στέμμα.</p><button class="b pri" onclick="front23()">Πάμε!</button><button class="b" onclick="front23('set')">Ρυθμίσεις</button></div>`;
 document.body.append(d);document.body.style.overflow='hidden'}catch(e){bad(e)}},0);
})();
