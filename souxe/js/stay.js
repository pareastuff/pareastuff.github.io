/* Το Σουξέ: η σελίδα δεν κουνιέται στα πατήματα. Σε κάθε draw(1) το κουμπί που πάτησες μένει στο ίδιο σημείο της οθόνης, ό,τι κι αν άλλαξε από πάνω του.
   Φορτώνει μετά το τελευταίο ui και πριν το site.js. Κάθε νέα δόση να το κρατάει. */
'use strict';
{let tap=null;const IN_=t=>[...document.querySelectorAll('#app [data-a]')].filter(x=>x.dataset.a===t);
document.addEventListener('click',e=>{const t=e.target.closest&&e.target.closest('#app [data-a]');tap=null;if(!t||t.closest('.foot,.bar,.sl23,.fw23,.tb23'))return;const a=t.dataset.a;tap={a,i:IN_(a).indexOf(t),y:t.getBoundingClientRect().top};setTimeout(()=>{tap=null},0)},true);
let no=0;const f=draw,where=q=>{const L=IN_(q.a),t=L[q.i]||L[0];return t?t.getBoundingClientRect().top-q.y:null};
draw=k=>{if(!k||!S)return f(k);const y=scrollY,B=document.body,r=document.scrollingElement||document.documentElement,q=tap,n=++no,w=window.scrollTo;
 /* το ύψος δεν μικραίνει όσο ξαναγράφεται η σελίδα. Και η θέση μπαίνει μία φορά, στο τέλος, όταν έχουν μπει και οι γραμμές πάνω: αλλιώς το iPhone προσθέτει το ύψος τους σε κάθε πάτημα */
 B.style.minHeight=r.scrollHeight+'px';window.scrollTo=()=>{};try{f(k)}finally{window.scrollTo=w}
 scrollTo(0,y);if(q){const d=where(q);if(d!=null&&Math.abs(d)>.5&&Math.abs(d)<innerHeight)scrollTo(0,scrollY+d)}B.style.minHeight='';
 /* αν το κινητό τη μετακίνησε μόνο του μετά, γυρίζει */
 if(q)requestAnimationFrame(()=>requestAnimationFrame(()=>{if(n!==no||!scrollY)return;const d=where(q);if(d!=null&&Math.abs(d)>25&&Math.abs(d)<90)scrollTo(0,scrollY+d)}))}}
/* νέα έκδοση: στο μενού φορτώνει μόνη της, μέσα στην καριέρα βγάζει κουμπί. Χωρίς αυτό φαινόταν μόνο στο δεύτερο άνοιγμα */
if('serviceWorker'in navigator&&navigator.serviceWorker.controller)navigator.serviceWorker.addEventListener('controllerchange',()=>{if(!S&&!U.st.length)return location.reload();if($('.nv25'))return;const e=document.createElement('button');e.className='nv25';e.textContent='Ήρθε νέα έκδοση. Πάτα για να μπει';e.onclick=()=>{if(S)save(1);location.reload()};document.body.append(e)});
