/* ---- Ό,τι είναι κοινό με τα άλλα παιχνίδια του «Σειρά σου!»: αρχική, μενού σε κάθε οθόνη, ρυθμίσεις, καθαρισμός.
   Μπαίνει μέσα στο παιχνίδι από το prosarmogi.py, λίγο πριν ξεκινήσει. ---- */
let front=1;
const B3='<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><path d="M3 6h18M3 12h18M3 18h18" stroke="currentColor" stroke-width="3" stroke-linecap="round"/></svg>';
const SBAR='<a class="allg" href="../" aria-label="Άλλα παιχνίδια: Σειρά σου!"><img src="all-games.png" alt=""></a><button class="gear" data-a="ssets" aria-label="Ρυθμίσεις">'+B3+'</button><h1 class="logoi"><img src="title.png" alt="From Demo to Douze, a Eurovision game" width="640" height="295"></h1>';
const lastS=()=>DB.last!=null&&DB.slots[DB.last]?DB.last:DB.slots.findIndex(Boolean);
const homeV=V.home;
V.home=function(){
  if(cq||cmpO||pickN)return homeV.call(V);
  const h=homeV.call(V),cut=h.indexOf('</section>'),i=lastS(),s=i>=0&&DB.slots[i];
  if(cut<0||!h.includes('class="slots"'))return h;
  const top=h.slice(0,cut).replace(/<h1[\s\S]*?<\/h1>/,SBAR).replace(/<p class="sub">[\s\S]*?<\/p>/,'')+'</section>';
  if(front)return `<div class="hm fr">${top}<section class="ent"><p class="intr">Είσαι ο επικεφαλής αποστολής μιας χώρας στη Eurovision. Παίρνεις ένα ποσό και έναν στόχο από το κανάλι σου. Ακούς τραγούδια και διαλέγεις μόνος σου ή κάνεις εθνικό τελικό. Μετά βρίσκεις ομάδα, στήνεις τη σκηνή, κλείνεις ρούχα, κάνεις πρόβες και λύνεις ό,τι στραβώσει. Στο τέλος κάθεσαι στο green room και περιμένεις τους βαθμούς, χώρα προς χώρα. Αν κερδίσεις, του χρόνου διοργανώνεις εσύ. Αν όχι, ξαναπροσπαθείς, με ό,τι έμαθες και όσα λεφτά σου έμειναν.</p>${btn('senter','Πάμε!','','go wide')}${btn('ssets','Ρυθμίσεις','','wide')}</section></div>`;
  return `<div class="hm">${top}${s?btn('load',`Συνέχεια: ${s.sc?'ιστορία, ':''}${fl(s.c||'gr')} ${cn(s.c||'gr')} ${s.year}`,i,'go wide cont'):''}${h.slice(cut+10)}</div>`};
/* κουμπί μενού σε κάθε οθόνη, στην πάνω μπάρα */
const drawS=render;
render=function(keep){drawS(keep);const hm=app.querySelector('.home');if(hm)return;let t=app.querySelector('.tb');if(!t){t=document.createElement('div');t.className='tb only';app.prepend(t)}
  if(!t.querySelector('.mnb'))t.insertAdjacentHTML('beforeend',`<button class="ic mnb" data-a="smenu" aria-label="Μενού">${B3}</button>`)};
const outS=()=>{if(dlg.open)dlg.close();save()};
Object.assign(A,{
 smenu(){sheet(`<h2>Μενού</h2><p>${S?'Η καριέρα σου σώζεται μόνη της. Θα συνεχίσεις από εδώ.':'Μπορείς να γυρίσεις στην αρχική όποτε θέλεις.'}</p>${btn('close','Συνέχισε','','go wide')}${btn('shome','Αρχική οθόνη','','wide')}<button class="b wide" data-shr>Στείλ’ το σε φίλο</button>${btn('sgames','Όλα τα παιχνίδια','','wide')}${btn('ssets','Ρυθμίσεις','','wide')}`);return 1},
 ssets(){sheet(`<h2>Ρυθμίσεις</h2><label class="chk"><input type="checkbox" id="osn2" ${SND.mute?'':'checked'}> Ήχος</label>${snd7()}${S?btn('scar','Ρυθμίσεις της καριέρας','','wide'):''}<details class="asfd"><summary>Βοηθός</summary>${asfC('h3')}</details>${bkN()?btn('bkp','Κράτα αντίγραφο','','wide'):''}${btn('bkin','Άνοιξε αντίγραφο','','wide')}<button class="b wide" data-shr>Στείλ’ το σε φίλο</button>${btn('sgames','Όλα τα παιχνίδια','','wide')}${btn('swipe','Καθαρισμός δεδομένων','','wide')}${btn('close','Κλείσιμο','','go wide')}`);return 1},
 swipe(){sheet(`<h2>Να ξεκινήσεις από την αρχή;</h2><p>Θα σβηστούν όλες οι καριέρες, οι ιστορίες, τα ρεκόρ και τα τραγούδια που έβαλες. Δεν γυρνάνε πίσω.</p>${btn('swipe2','Σβήσ’ τα όλα','','wide')}${btn('close','Άσ’ το','','go wide')}`);return 1},
 swipe2(){stopT();SND.stop();try{Object.keys(localStorage).filter(k=>k.startsWith('dodeka-')).forEach(k=>localStorage.removeItem(k))}catch(e){}try{indexedDB.deleteDatabase('dodeka-music')}catch(e){}location.reload();return 1},
 senter(){front=0},
 scar(){dlg.close();A.tab('menu')},
 sgames(){outS();location.replace('../');return 1}
});
{const h0=A.home,l0=A.load;A.home=v=>{if(DB.cur>=0)DB.last=DB.cur;front=0;return h0(v)};A.load=v=>{DB.last=+v;return l0(v)};
 A.shome=()=>{outS();cq=cmpO=null;pickN=null;A.home()}}
document.addEventListener('change',e=>{if(e.target.id!=='osn2')return;SND.mute=!e.target.checked;DB.mute=SND.mute;const y=scrollY;render(1);scrollTo(0,y)});
/* μικρή περίληψη για την κεντρική σελίδα: πού βρίσκεσαι, νίκες, θέσεις */
const saveS=save;save=function(){saveS();if(S&&DB.cur>=0)DB.last=DB.cur;try{
  const L=DB.slots.filter(Boolean),i=lastS(),s=i>=0&&DB.slots[i];if(!s){localStorage.removeItem('dodeka-now');return}
  const st=x=>Math.max(0,STG.findIndex(z=>z[1].split(' ').includes(x.step))),H=L.filter(x=>!x.sc).flatMap(x=>x.hist||[]),n=STG[st(s)][0],o={s:`${s.year}, ${n.toLowerCase()}`,l:`${cn(s.c||'gr')} ${s.year}, στάδιο: ${n}`,m:L.reduce((a,x)=>a+(x.hist||[]).length*10+st(x)+1,0),y:H.length,f:H.filter(h=>h.f).length,b:H.reduce((a,h)=>h.f&&h.p<a?h.p:a,99)};
  localStorage.setItem('dodeka-now',JSON.stringify(o))}catch(e){}};
/* το παιχνίδι ανοίγει πάντα στην αρχική. Η καριέρα που έπαιζες περιμένει στο «Συνέχεια». */
try{const x=JSON.parse(localStorage.getItem(KEY));if(x&&x.cur>=0){x.last=x.cur;x.cur=-1;localStorage.setItem(KEY,JSON.stringify(x))}}catch(e){}
