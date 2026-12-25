/* ---------- 5% πιο δύσκολα, μόνο στην κορυφή (24/12, όγδοη παρτίδα). S.h9 μπαίνει σε νέα καριέρα και από την επόμενη σεζόν των παλιών.
   Ένα ή δύο πραγματικά φαβορί κάθε χρόνο, και δύο χρόνια πίεση μετά από δική μας νίκη. Χωρίς νέα τυχαία από τα παλιά RND ---------- */
const lw9=()=>{const L=(S.hist||[]).filter(h=>h.f&&h.p===1&&(h.c||'gr')===S.c&&h.y<S.year&&S.year-h.y<=2);return L.length?S.year-L[L.length-1].y:0};
const top9=(en,f)=>{if(!S.h9||oS())return;const r=RND('top9'),v=id=>{const p=parts(en[id],f);return p.jury+p.pub},L=Object.keys(en).map(id=>[id,v(id)]).sort((a,b)=>b[1]-a[1]).map(x=>x[0]),lw=lw9(),n=r.chance(.5)?2:1,up=(id,k)=>{const e=en[id],z=e.song.scores;for(const q of['hook','composition','lyrics','production'])z[q]=Math.round(cl(z[q]+k));for(const q of['vocals','charisma','consistency'])e.artist.stats[q]=Math.round(cl(e.artist.stats[q]+k));for(const q of['concept','effects','camera'])e.stage[q]=cl(e.stage[q]+k)};
 r.shuffle(L.slice(0,5)).slice(0,n).forEach(id=>up(id,K9.fav));if(lw)L.slice(0,8).forEach(id=>up(id,lw===1?K9.y1:K9.y2))};
/* μετά από ένα σημείο, το ακριβότερο δεν ανεβάζει ανάλογα: πάνω από το 86, μετράει το 75% */
const mon9=st=>{if(S.h9&&!oS())for(const k of['concept','effects','camera','costume'])if(st[k]>K9.cap)st[k]=K9.cap+(st[k]-K9.cap)*.75;return st};
const K9={fav:3,y1:2.5,y2:1.5,cap:86};
