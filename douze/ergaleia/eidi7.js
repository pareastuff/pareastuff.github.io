/* ---------- ΝΕΑ ΕΙΔΗ, διακόπτης (25/12). Χώρες που τα στέλνουν συχνά, και τι μετράει φέτος ---------- */
const CG7={synthpop:'se no lv lt is lu',disco:'es it au gb sm mt',afrobeats:'fr pt nl be',soul:'gb mt il ch at',country:'dk ie nl ca',hyperpop:'fi ee pl no',techno:'de nl be ua at ge',balkan:'rs ba mk bg md ro me al hr si'},cgB7=Object.fromEntries(Object.keys(E.D.byId).map(c=>[c,E.D.byId[c].genres])),ngA7=E.D.genres.genres.slice();
let ngO7=null;
const ng7c=()=>{const on=!!(S&&S.ng7);if(on===ngO7)return;ngO7=on;SONGS.ng(on?1:0);E.D.genres.genres=ngA7.filter(x=>on?!GRO7.includes(x.id):!PG7[x.id]);
 for(const c in cgB7)if(E.D.byId[c])E.D.byId[c].genres=on?[...(cgB7[c]||['pop']),...Object.keys(CG7).filter(k=>CG7[k].split(' ').includes(c))]:cgB7[c];if(S)memo.clear()};
{const r1=render;render=function(k){if(S&&S.nk&&!S.ng7&&!S.pick&&['asst','brief','wave','route'].includes(S.step)&&!(S.songs||[]).length)S.ng7=1;ng7c();return r1(k)};
 for(const k of['start','season']){const f=A[k];if(f)A[k]=function(...q){const x=f.apply(this,q);ng7c();return x}}ng7c()}
