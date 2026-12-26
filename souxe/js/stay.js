/* Το Σουξέ: η σελίδα δεν κουνιέται στα πατήματα. Σε κάθε draw(1) το κουμπί που πάτησες μένει στο ίδιο σημείο της οθόνης, ό,τι κι αν άλλαξε από πάνω του.
   Φορτώνει μετά το τελευταίο ui και πριν το site.js. Κάθε νέα δόση να το κρατάει. */
'use strict';
{let tap=null;const IN_=t=>[...document.querySelectorAll('#app [data-a]')].filter(x=>x.dataset.a===t);
document.addEventListener('click',e=>{const t=e.target.closest&&e.target.closest('#app [data-a]');tap=null;if(!t||t.closest('.foot,.bar,.sl23,.fw23,.tb23'))return;const a=t.dataset.a;tap={a,i:IN_(a).indexOf(t),y:t.getBoundingClientRect().top};setTimeout(()=>{tap=null},0)},true);
const f=draw;draw=k=>{if(!k||!S)return f(k);const y=scrollY,B=document.body,r=document.scrollingElement||document.documentElement;
 /* το ύψος δεν μικραίνει όσο ξαναγράφεται η σελίδα, αλλιώς το iPhone ανεβάζει μόνο του την οθόνη */
 B.style.minHeight=r.scrollHeight+'px';f(k);let to=y;if(tap){const L=IN_(tap.a),t=L[tap.i]||L[0];if(t){const d=t.getBoundingClientRect().top-tap.y;if(Math.abs(d)<innerHeight)to=scrollY+d}}
 if(Math.abs(to-scrollY)>.5)scrollTo(0,to);B.style.minHeight=''}}
