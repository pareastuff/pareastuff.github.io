/* Σαλόνι LIVE: εξηγεί ότι τα παιχνίδια είναι ομαδικά και ρωτάει πώς θα παίξουν. Δύο φορές: μόλις μπεις, και σε κάθε παιχνίδι. */
(function(){
const K='#1d1033',ss={g:k=>{try{return sessionStorage.getItem(k)}catch(e){return null}},s:(k,v)=>{try{v==null?sessionStorage.removeItem(k):sessionStorage.setItem(k,v)}catch(e){}}};
const phone=matchMedia('(pointer:coarse)').matches&&Math.min(innerWidth,innerHeight)<600;
const ph=(x,y,s,c)=>`<g transform="translate(${x} ${y}) scale(${s})"><rect x="-15" y="-27" width="30" height="54" rx="7" fill="${c}" stroke="${K}" stroke-width="6"/><path d="M-4 18H4" stroke="${K}" stroke-width="5" stroke-linecap="round"/></g>`;
const svg=h=>`<svg viewBox="0 0 96 80" aria-hidden="true">${h}</svg>`;
const tvs=`<path d="M34 6l12 12L58 6" fill="none" stroke="${K}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/><rect x="10" y="18" width="72" height="44" rx="10" fill="#ff4f9a" stroke="${K}" stroke-width="6"/><rect x="19" y="26" width="42" height="28" rx="5" fill="#fff" stroke="${K}" stroke-width="4"/>`;
const IC={one:svg(ph(48,40,1.2,'#ffd23c')+`<path d="M12 28Q4 40 12 52M84 28Q92 40 84 52" fill="none" stroke="${K}" stroke-width="6" stroke-linecap="round"/>`),tv:svg(tvs+ph(20,62,.52,'#ffd23c')+ph(48,65,.52,'#5ff0ea')+ph(76,62,.52,'#fff')),scr:svg(`<rect x="12" y="10" width="72" height="46" rx="8" fill="#5ff0ea" stroke="${K}" stroke-width="6"/><path d="M4 68H92" stroke="${K}" stroke-width="8" stroke-linecap="round"/>`),code:svg(`<rect x="6" y="20" width="84" height="40" rx="10" fill="#fff" stroke="${K}" stroke-width="6"/><text x="48" y="49" text-anchor="middle" font-family="system-ui,sans-serif" font-weight="900" font-size="24" fill="${K}">12345</text>`)};
let D;const box=h=>{if(!D){D=document.createElement('dialog');D.id='ask';document.body.append(D);D.addEventListener('click',e=>{if(e.target===D)D.close()})}D.innerHTML='<button class="cl" aria-label="Κλείσιμο">✕</button>'+h;D.querySelector('.cl').onclick=()=>D.close();if(!D.open)D.showModal();D.scrollTop=0;const f=D.querySelector('.op');if(f)f.focus({preventScroll:true})};
const op=(k,ic,t,d,tag)=>`<button class="op" data-k="${k}">${IC[ic]}<span><b>${t}</b>${tag?`<em>${tag}</em>`:''}<small>${d}</small></span></button>`;
const role=r=>{try{localStorage.setItem('tv-role',r)}catch(e){}};
/* c: ο χαρακτήρας που διάλεξε, αν έχει διαλέξει. one: τι γίνεται όταν παίζουν όλοι από αυτή τη συσκευή */
function opts(c,one){
 return(phone?op('tv','tv','Σε τηλεόραση ή laptop','Βλέπετε όλοι τη μεγάλη οθόνη και ο καθένας παίζει από το κινητό του.','Το καλύτερο')+op('one','one','Με ένα κινητό','Αυτό εδώ για όλους, από χέρι σε χέρι.')
  :op('big','tv','Αυτή η οθόνη και τα κινητά σας','Το παιχνίδι φαίνεται εδώ και ο καθένας παίζει από το κινητό του.','Το καλύτερο')+op('one','scr','Μόνο αυτή η οθόνη','Παίζετε όλοι μαζί από εδώ, χωρίς κινητά.'))
  +op('code','code','Έχω ήδη κωδικό','Η παρέα ξεκίνησε και μπαίνω κι εγώ.')}
function wire(c,one,back){D.querySelectorAll('.op').forEach(b=>b.onclick=()=>{const k=b.dataset.k;
 if(k==='one'){D.close();one();return}
 ss.s('sal-c',c&&k!=='code'?c.id:null);
 if(k==='big'){role('tv');location.href='../tv/';return}
 steps(k==='code',back)})}
/* τι κάνεις για να παίξετε στη μεγάλη οθόνη */
function steps(has,back){const f=`<form class="cf"><label for="askC">${has?'Οι 5 αριθμοί που δείχνει η οθόνη':'Γράψε εδώ τους 5 αριθμούς'}</label><div><input id="askC" inputmode="numeric" pattern="[0-9 ]*" maxlength="6" autocomplete="off" placeholder="12345"><button class="go">Μπαίνω</button></div><p role="alert"></p></form>`;
 box(has?`<h2>Μπες στην παρέα</h2>${f}<button class="bk">‹ Πίσω</button>`:`<h2>Στήστε τη μεγάλη οθόνη</h2><ol class="st"><li>Στην τηλεόραση ή στο laptop άνοιξε το ίντερνετ και γράψε<b class="ad">pareastuff.gr/tv</b></li><li>Θα βγει ένας κωδικός με 5 αριθμούς.</li><li>Γράψ’ τον εδώ από κάτω. Οι άλλοι κάνουν το ίδιο ή σκανάρουν το τετράγωνο της οθόνης με την κάμερα.</li><li>Ένας πατάει «Εγώ!» και γίνεται αρχηγός. Αυτός διαλέγει παιχνίδι για όλους.</li></ol>${f}<button class="bk">‹ Πίσω</button>`);
 const i=D.querySelector('#askC');if(has)i.focus();D.querySelector('.bk').onclick=back;
 D.querySelector('form').onsubmit=e=>{e.preventDefault();const v=i.value.replace(/\D/g,'');if(v.length!==5){D.querySelector('[role=alert]').textContent='Ο κωδικός είναι 5 αριθμοί.';i.focus();return}role('p');location.href='../tv/#'+v}}
function hello(){box(`<h2>Εδώ παίζετε παρέα</h2><p>Τα παιχνίδια στο σαλόνι είναι ομαδικά, φτιαγμένα για τηλεόραση και κινητά. Παίζονται και από μία συσκευή.</p><h3>Πώς θα παίξετε;</h3>${opts()}`);wire(null,()=>{},hello)}
function play(c,one){const f=()=>{box(`<h2>${c.game}</h2><p class="wh">${c.pl}</p><h3>Πώς θα το παίξετε;</h3>${opts(c)}`);wire(c,one,f)};f()}
window.SALONI_ASK={hello,play,code(){steps(true,hello)}};
/* βγαίνει όταν έρχεσαι από την αρχική, όχι κάθε φορά που γυρίζεις από παιχνίδι */
const fresh=ss.g('sal-w')!=='0';ss.s('sal-w','0');if(fresh&&!new URLSearchParams(location.search).get('c'))setTimeout(hello,350);
})();
