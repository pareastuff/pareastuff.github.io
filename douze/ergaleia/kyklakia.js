/* ---------- Τα δύο κυκλάκια, βοηθός (#aso > #asb) και τραγούδι (#sup), μετακινούνται με το δάχτυλο (25/12).
   Κολλάνε πάντα δεξιά ή αριστερά. DB.fb={asb|sup:{l:1 αριστερά, y:0 ως 1 ύψος}}. Χωρίς αυτό μένουν εκεί που ήταν πάντα.
   Δεν ανεβαίνουν πάνω στην επάνω μπάρα ούτε κατεβαίνουν στο κάτω μενού ή στα κουμπιά που μένουν κάτω. ---------- */
const FB7={},fbT7=()=>66,fbB7=()=>{const n=$('#nav'),r=n&&!n.hidden?n.getBoundingClientRect():null,c=app.querySelector('.cta'),k=c&&['sticky','fixed'].includes(getComputedStyle(c).position)?c.getBoundingClientRect():null;let b=r&&r.height&&r.top>innerHeight*.5?r.top:innerHeight-8;if(k&&k.top>innerHeight*.5&&k.top<b)b=k.top;return b},
 fbE7=id=>document.getElementById(id),fbX7=e=>Math.max(8,(innerWidth-640)/2+8);
function fbPut7(id,p,top){const e=fbE7(id);if(!e)return;const b=id==='asb'?fbE7('aso'):e,h=e.offsetHeight||60,lo=fbT7(),hi=Math.max(lo,fbB7()-h-8),t=top!=null?Math.min(hi,Math.max(lo,top)):lo+(hi-lo)*p.y,x=fbX7()+'px';
 b.style.left=p.l?x:'auto';b.style.right=p.l?'auto':x;b.style.transform='none';
 if(id==='asb'){const up=t<230;b.classList.toggle('fl7',!!p.l);b.classList.toggle('ft7',up);b.style.top=up?t+'px':'auto';b.style.bottom=up?'auto':innerHeight-t-h+'px'}else{b.style.top=t+'px';b.style.bottom='auto'}}
/* last: ποιο μόλις μετακινήθηκε, για να κάνει στην άκρη το άλλο */
function fb7(last){if(FB7.on)return;const F=DB.fb||{},s=fbE7('sup'),a=fbE7('asb'),free=s&&s.parentNode===document.body;
 if(s&&!free)s.removeAttribute('style');if(!F.asb&&!F.sup)return;
 if(a&&F.asb)fbPut7('asb',F.asb);if(free&&F.sup)fbPut7('sup',F.sup);
 if(a&&free){const A=a.getBoundingClientRect(),B=s.getBoundingClientRect();if(A.left<B.right&&B.left<A.right&&A.top<B.bottom+6&&B.top<A.bottom+6){const mv=last==='sup'?'asb':'sup',o=mv==='sup'?A:B,h=mv==='sup'?B.height:A.height,up=o.top-h-8,l=o.left<innerWidth/2;fbPut7(mv,{l,y:0},up>=fbT7()?up:o.bottom+8)}}}
{const o0=opDraw;opDraw=function(){const r=o0();fb7();const c=app.querySelector('.cta');if(DB.fb&&DB.fb.asb&&c&&fbE7('aso'))c.style.marginTop='';return r};const s0=suPill;suPill=function(){const r=s0();fb7();return r};addEventListener('resize',()=>fb7())}
addEventListener('pointerdown',ev=>{const e=ev.target.closest&&ev.target.closest('#asb,#sup');if(!e||ev.button||e.closest('dialog'))return;const r=e.getBoundingClientRect();FB7.d={id:e.id,x:ev.clientX,y:ev.clientY,dx:ev.clientX-r.left,dy:ev.clientY-r.top,p:ev.pointerId}},true);
addEventListener('pointermove',ev=>{const d=FB7.d;if(!d||ev.pointerId!==d.p)return;if(!FB7.on&&Math.hypot(ev.clientX-d.x,ev.clientY-d.y)<9)return;const e=fbE7(d.id);if(!e)return;FB7.on=1;const b=d.id==='asb'?fbE7('aso'):e;b.classList.add('dr7');
 b.classList.remove('fl7','ft7');const w=e.offsetWidth,h=e.offsetHeight,x=Math.min(innerWidth-w-4,Math.max(4,ev.clientX-d.dx)),y=Math.min(innerHeight-h-4,Math.max(4,ev.clientY-d.dy));Object.assign(b.style,{left:x+'px',right:'auto',top:y+'px',bottom:'auto',transform:'none'});ev.preventDefault()},{passive:false});
const fbU7=ev=>{const d=FB7.d;if(!d||ev.pointerId!==d.p)return;FB7.d=null;if(!FB7.on)return;FB7.on=0;FB7.t=Date.now();const e=fbE7(d.id);if(!e)return;const b=d.id==='asb'?fbE7('aso'):e,r=e.getBoundingClientRect(),lo=fbT7(),hi=Math.max(lo+1,fbB7()-r.height-8);b.classList.remove('dr7');
 DB.fb={...DB.fb,[d.id]:{l:r.left+r.width/2<innerWidth/2?1:0,y:Math.round(Math.min(1,Math.max(0,(r.top-lo)/(hi-lo)))*1000)/1000}};save();fb7(d.id);const c=app.querySelector('.cta');if(c&&DB.fb.asb)c.style.marginTop='';
 if(!RM()){const q=e.getBoundingClientRect();e.animate([{transform:`translate(${r.left-q.left}px,${r.top-q.top}px)`},{transform:'none'}],{duration:190,easing:'cubic-bezier(.2,.8,.3,1)'})}};
addEventListener('pointerup',fbU7);addEventListener('pointercancel',fbU7);
addEventListener('click',ev=>{if(FB7.t&&Date.now()-FB7.t<350&&ev.target.closest&&ev.target.closest('#aso,#sup')){ev.stopPropagation();ev.preventDefault()}FB7.t=0},true);
