/* Το δωμάτιο όπως φαίνεται στην τηλεόραση όσο ο αρχηγός διαλέγει (skini.html). Η σελίδα του Σαλονιού για κινητά και υπολογιστές είναι στο neo.js. */
(function(){
const A=window.ART,K=A.K,$=i=>document.getElementById(i),DEMO=!!window.SALONI_DEMO;
/* ?tv=ΚΩΔΙΚΟΣ&n=ΟΝΟΜΑ: ο αρχηγός διαλέγει για όλους · ?scene: η ίδια ζωγραφιά μέσα στη σελίδα της τηλεόρασης */
const Q=new URLSearchParams(location.search),TV=DEMO?'':(Q.get('tv')||'').replace(/\D/g,'').slice(0,5),NM=Q.get('n')||'',SCN=!DEMO&&Q.has('scene');
const url=g=>{const a=[];if(g)a.push('g='+g);if(TV)a.push('tv='+TV,'n='+encodeURIComponent(NM));return'../giatinparea/'+(a.length?'?'+a.join('&'):'')};
/* στάση: x, y στο πάτωμα, s μέγεθος, για κινητό (m) και μεγάλη οθόνη (d) */
const CH=[
 {id:'zizel',g:'ntm',c:'ziz',who:'Η Ζιζέλ',game:'Πασαρέλα στο Σαλόνι',pl:'3-20 παίκτες',txt:'Ντύνεστε με ό,τι έχει το σπίτι, βγαίνετε στην πασαρέλα και σας βαθμολογεί η παρέα.',m:[402,2436,.84],d:[118,822,.72],h:700,w:270,
  say:['Αυτό είναι ραντεβού με την ιστορία. Και με την κουρτίνα.','Δεν χαμογελάω. Μου χαλάει το σαλόνι.','Μπήκα από την πόρτα; Όχι. Έκανα είσοδο.','Ποιος κρυώνει; Εγώ φοράω το παράθυρο.','Στροφή, παύση, βλέμμα. Έτσι πάω και στο ψυγείο.']},
 {id:'twins',g:'agents',c:'twi',who:'Σούλα και Τούλα',game:'Οι Πράκτορες',pl:'2-12 παίκτες',txt:'Δύο ομάδες, 25 λέξεις και ένα στοιχείο κάθε φορά. Μην πέσετε στον δολοφόνο.',m:[640,2414,.72],d:[304,838,.62],h:440,w:360,
  say:['Δεν είμαστε εδώ. Κι η Τούλα δεν είναι ούτε εκεί.','Η αγελάδα πίνει καφέ. Επαναλαμβάνω, σκέτο.','Διαβάζουμε ειδήσεις. Του 1987, αλλά με ενδιαφέρον.','Αν ρωτήσει κανείς, είμαστε λάμπες.','Σούλα, μας βλέπουν. Ξέρω, Τούλα. Γύρνα σελίδα.']},
 {id:'olga',g:'bb',c:'olg',who:'Η Όλγα',game:'Η Μεγάλη Αδελφή',pl:'4-14 παίκτες',txt:'Κρυφές αποστολές, εξομολογήσεις και ψηφοφορίες. Κάποιος φεύγει απόψε.',m:[142,1656,.84],d:[474,770,.7],h:600,w:250,seat:1,
  say:['Σε είδα που πήρες το τελευταίο κουλουράκι.','Εγώ δεν κοιτάω. Παρατηρώ.','Το γράφω. Κι αυτό το γράφω.','Στις 21:04 γέλασες ψεύτικα. Το έχω στο ντοσιέ.','Κάτσε άνετα. Σε βλέπω έτσι κι αλλιώς.']},
 {id:'paris',c:'par',who:'Ο Πάρης',game:'Η βιβλιοθήκη',pl:'1-20 παίκτες',txt:'Κουίζ, μουσική και χαβαλές. Παίζεται και με ένα κινητό.',g:'',m:[390,1656,.9],d:[656,770,.74],h:600,w:270,seat:1,
  say:['Κάτσε όπου θες, εκτός από εκεί. Εκεί έχει σάλτσα.','Μία ερώτηση ακόμα και πάμε για ύπνο. Το λέω από τις δέκα.','Πατατάκι; Το έχω ήδη δαγκώσει, αλλά ελάχιστα.','Ξέρω όλες τις απαντήσεις. Απλώς όχι με τη σωστή σειρά.','Φέρτε κι άλλους! Έχουμε ακόμα δύο καρέκλες κι ένα σκαμπό.']},
 {id:'romaios',g:'bach',c:'rom',who:'Ο Ρωμαίος',game:'Ένα Τριαντάφυλλο για Σένα',pl:'4-12 παίκτες',txt:'Ένας ψάχνει τον έρωτα, οι άλλοι τον διεκδικούν. Όποιος δεν πάρει τριαντάφυλλο, φεύγει.',m:[640,1656,.84],d:[842,770,.7],h:610,w:270,seat:1,
  say:['Πιστεύω στον έρωτα με την πρώτη ματιά. Και με τη δεύτερη. Και με την τρίτη.','Μμμφ. Συγγνώμη, είχα αγκάθι.','Εσύ κι εγώ. Κι άλλοι δέκα, αλλά κυρίως εσύ.','Το φωτιστικό μού έριξε ματιά. Θα δούμε.','Έχω μόνο ένα τριαντάφυλλο. Και τρία στο αυτοκίνητο.']},
 {id:'babis',g:'sv',c:'bab',who:'Ο Μπάμπης',game:'Άγιος Καναπές',pl:'6-16 παίκτες',txt:'Δύο φυλές, αγωνίσματα μέσα στο σπίτι και συμβούλιο. Ένας μένει στον καναπέ.',m:[146,2410,.8],d:[1062,834,.66],h:460,w:350,
  say:['Μέρα τρίτη στον καναπέ. Τελείωσαν τα γαριδάκια.','Έφαγα το τηλεκοντρόλ. Ήταν αγώνας για επιβίωση.','Αυτό το μαξιλάρι είναι δικό μας έδαφος!','Άναψα φωτιά με δύο κουτάλια. Μετά βρήκα τον αναπτήρα.','Η φυλή μίλησε. Θέλει πίτσα.']},
 {id:'alfa',g:'trt',c:'alf',who:'Ο Κύριος Άλφα',game:'Κάποιος Λέει Ψέματα',pl:'6-20 παίκτες',txt:'Οι προδότες χτυπούν τη νύχτα, οι πιστοί ψηφίζουν τη μέρα. Μην εμπιστεύεσαι κανέναν.',m:[424,964,.74],d:[1204,760,.62],h:530,w:260,
  say:['Εγώ; Προδότης; Με αυτά τα μάγουλα;','Μην κοιτάς τη σκιά. Είναι λίγο θεατρίνα.','Κάποιος εδώ λέει ψέματα. Δεν λέω ποιος. Εγώ.','Το κερί είναι για την ατμόσφαιρα. Και για το δράμα.','Κοιμηθείτε ήσυχοι. Κάποιοι από εσάς, δηλαδή.']},
 {id:'vasilo',g:'drag',c:'vas',who:'Η Βασίλω Λάμψη',game:'Οι Βασίλισσες της Παρέας',pl:'3-20 παίκτες',txt:'Φτιάχνεις την queen σου, ανεβαίνεις στην πασαρέλα και παλεύεις για το στέμμα.',m:[176,964,.72],d:[1388,806,.68],h:800,w:300,
  say:['Η περούκα έχει δικό της διαμέρισμα. Με θέα.','Δεν άργησα, αγάπη μου. Εσείς ήρθατε νωρίς.','Χαμηλώστε τα φώτα. Λάμπω και μόνη μου.','Το στέμμα δεν βγαίνει. Κυριολεκτικά, έχει κολλήσει.','Κάτσε ίσια, παιδί μου. Σε βλέπει το φωτιστικό.']},
 /* παιχνίδια που δεν υπάρχουν ακόμα: φαίνονται μόνο όταν ο διακόπτης γίνει true */
 {id:'voula',g:'kid',c:'vou',who:'Η Θεία Βούλα',game:'Η Κηδεία του Θείου',pl:'4-8 παίκτες',txt:'Είστε όλοι συγγενείς και κάποιος έκρυψε τη διαθήκη. Πείτε δυο καλά λόγια, ένα ψέμα και βρείτε ποιος.',m:[180,3056,.84],d:[1706,812,.72],h:560,w:290,
  say:['Κάτσε, παιδί μου. Εσένα δεν σου άφησε τίποτα.','Τον έκλαψα πολύ. Από τις πέντε ως τις πεντέμισι.','Τη διαθήκη δεν την άνοιξα. Μόνο με ατμό.','Ήταν άγιος άνθρωπος. Τις Τρίτες.','Πιες το καφεδάκι σου. Εγώ δεν θα το έπινα.']},
 {id:'thomas',g:'kouzina',c:'tho',who:'Ο Μάστρο-Θωμάς',game:'Πανικός στην Κουζίνα',pl:'2-6 παίκτες',txt:'Παραγγελίες, φωτιές και μια γάτα που κλέβει. Κρατήστε την κουζίνα όρθια.',m:[506,3056,.76],d:[1935,808,.68],h:610,w:330,
  say:['Δεν καίγεται. Καπνίζεται.','Ποιος πήρε το ψάρι; Όχι εσύ. Εσύ, με τα μουστάκια!','Το μυστικό είναι η αγάπη. Και το βούτυρο. Κυρίως το βούτυρο.','Δύο λεπτά και βγαίνει! Το λέω από το μεσημέρι.','Αν χτυπήσει ο συναγερμός, σημαίνει ότι ψήθηκε.']}];
const live=c=>c.on!==false||(DEMO&&SALONI_DEMO.all);
const big=()=>SCN||innerWidth>=900&&innerHeight>=480;
let screen=A.EYES;
const who=(c,p,f)=>`<g id="c-${c.id}" class="${c.c}" transform="translate(${p[0]} ${p[1]}) scale(${p[2]})">${A[c.id](f)}</g>`;
let W,H,OX=0,OY=0,S=1,sel=null;
const figs=(k,L)=>L.map(n=>CH.find(c=>c.id===n)).filter(live).map(c=>who(c,c[k],k==='d')).join('');
function draw(){const B=big(),k=B?'d':'m',TH=live(CH.find(c=>c.id==='thomas')),VO=CH.find(c=>c.id==='voula'),X=live(VO)||TH;if(!TH)VO.m[0]=390;W=B?TH?2160:X?1870:1600:780;H=B?900:X?3160:2550;let g=A.DEFS;
 if(B){g+=`<rect x="-1200" y="-900" width="4000" height="1550" fill="#2b1d66"/>${A.at(0,64,1,A.win(1290,580))}<g fill="#35206f"><circle cx="640" cy="180" r="60" fill="#ffe9a8"/></g>${[0,560,960,1290].map(x=>A.frame(x,60,590)).join('')}`
  +`${A.R(-1200,50,4000,28,6,'#8d7bff',8)}${A.R(-1200,610,4000,38,6,'#8d7bff',8)}<g transform="translate(-1200 0)">${A.R(0,78,1187,532,0,'#3a2782',8)}</g>${A.R(1303,78,1500,532,0,'#3a2782',8)}`+A.floor(646,256,1600)+A.garl(1600,92,4)
  +A.rug(760,848,680,74)+A.at(SCN?330:352,SCN?262:262,SCN?1.06:.84,A.tv(screen,SCN?0:450))+A.at(960,250,.86,A.uncle())+A.at(1524,646,1.02,A.door())
  +A.at(748,776,.8,A.sofa(1230))+A.at(1486,812,1,A.chair())+figs(k,['alfa','olga','romaios','paris','vasilo','babis','zizel','twins','voula','thomas'])}
 else{g+=`<rect width="780" height="880" fill="#2b1d66"/>${A.at(0,60,1,A.win(780,790))}${[0,390,780].map(x=>A.frame(x,60,790)).join('')}${A.R(-10,46,800,26,6,'#8d7bff',8)}${A.R(-10,842,800,38,6,'#8d7bff',8)}${A.garl(780,84,2)}`+A.floor(878,150,780,3)
  +A.at(546,300,.92,A.tv(screen,0))+A.at(100,300,.74,A.uncle())+A.at(692,884,.94,A.door())+`<ellipse cx="216" cy="962" rx="230" ry="28" fill="#ff7fb8" stroke="${K}" stroke-width="8"/><ellipse cx="216" cy="962" rx="178" ry="18" fill="#ffe3f0"/>`
  +A.at(276,968,.84,A.chair())+figs(k,['alfa','vasilo'])
  +`${A.R(-10,1044,800,22,0,'#8d7bff',8)}${A.R(-10,1064,800,330,0,'#3a2782',8)}${A.garl(780,1080,2)}${A.floor(1390,H-1390,780,X?14:9)}`
  +A.rug(390,2274,430,X?250:240)+A.at(390,1700,1,A.sofa(860))+figs(k,['olga','romaios','paris'])+A.at(660,1952,.6,A.table())+figs(k,['twins','babis','zizel'])+(X?A.rug(390,3056,360,60)+figs(k,['voula','thomas']):'')}
 $('room').innerHTML=`<svg viewBox="0 0 ${W} ${H}" ${B?'preserveAspectRatio="xMidYMax meet"':''} aria-hidden="true">${g}</svg>`+CH.map((c,i)=>live(c)?`<button class="ch" data-i="${i}" aria-label="${c.who}: ${c.game}, ${c.pl}"></button><span class="nm" data-n="${i}" aria-hidden="true">${c.game}</span>`:'').join('');
 $('room').querySelectorAll('.ch').forEach(b=>b.onclick=()=>pick(+b.dataset.i));place();if(sel!=null)mark()}
function place(){const R=$('room'),B=big(),w=R.clientWidth,h=B?R.clientHeight:w*H/W;S=B?Math.min(w/W,h/H):w/W;OX=(w-W*S)/2;OY=B?h-H*S:0;
 CH.forEach((c,i)=>{if(!live(c))return;const p=B?c.d:c.m,b=R.querySelector(`[data-i="${i}"]`),n=R.querySelector(`[data-n="${i}"]`);n.style.fontSize=(B?Math.max(11.5,Math.min(24,17.5*S)):Math.max(12,Math.min(17,27*S)))+'px';n.style.maxWidth=(B?Math.max(104,172*S):242*S)+'px';
  b.style.cssText=`left:${OX+(p[0]-c.w/2*p[2])*S}px;top:${OY+(p[1]-c.h*p[2])*S}px;width:${c.w*p[2]*S}px;height:${c.h*p[2]*S}px`;
  n.style.left=Math.max(n.offsetWidth/2+6,Math.min(w-n.offsetWidth/2-6,OX+p[0]*S))+'px';n.style.top=OY+(p[1]+(c.seat?(B?44:56):12))*S+'px'})}
const last={};
function mark(){document.querySelectorAll('.up').forEach(x=>x.classList.remove('up'));document.querySelectorAll('.nm').forEach(n=>{const i=+n.dataset.n;n.classList.toggle('on',i===sel);n.classList.toggle('no',sel!=null&&i!==sel)});if(sel!=null)$('c-'+CH[sel].id).classList.add('up')}
function shut(f){if(window.SALONI_LEAD)SALONI_LEAD.pick('');$('room').style.marginBottom='';const c=$('card');if(c)c.remove();document.querySelectorAll('.say').forEach(x=>x.remove());const o=sel;sel=null;mark();if(f&&o!=null)$('room').querySelector(`[data-i="${o}"]`).focus({preventScroll:true})}
/* λογότυπο κάθε παιχνιδιού, αυτοκόλλητο πάνω στην κάρτα */
const LGS=c=>c.g?'logo/'+c.g+'.svg':'../giatinparea/icon-512.png';addEventListener('load',()=>setTimeout(()=>CH.forEach(c=>{if(c.on!==false)new Image().src=LGS(c)}),1500));
function pick(i,q){const hl=window.SALONI_LEAD;window.SALONI_LEAD=null;shut();window.SALONI_LEAD=hl;sel=i;mark();const c=CH[i],B=big(),p=B?c.d:c.m,R=$('room');let n=q;if(n==null)do n=Math.floor(Math.random()*c.say.length);while(n===last[i]);last[i]=n;if(window.SALONI_LEAD)SALONI_LEAD.pick(c.id,n);
 const s=document.createElement('div');s.className='say';s.setAttribute('role','status');s.textContent=c.say[n];R.append(s);
 const x=OX+p[0]*S,l=Math.max(s.offsetWidth/2+(SCN?innerHeight*.32:8),Math.min(R.clientWidth-s.offsetWidth/2-8,x));s.style.left=l+'px';s.style.setProperty('--tx',Math.max(26,Math.min(s.offsetWidth-34,x-l+s.offsetWidth/2))+'px');
 s.style.top=Math.max(s.offsetHeight+(B?84:8),OY+(p[1]-(c.h+(c.seat?45:22))*p[2])*S)+'px';
 if(SCN)return;
 const d=document.createElement('div');d.id='card';d.setAttribute('role','dialog');d.setAttribute('aria-label',c.game);d.innerHTML=`<button class="cl" aria-label="Κλείσιμο">✕</button><img class="lg" src="${LGS(c)}" alt=""><h2>${c.game}</h2><p class="wh">${c.who}</p><p>${c.txt}</p><div class="r"><span class="pl">${c.pl}</span><button class="go">Πάμε!</button></div>`;
 if(B&&p[0]>W*.6)d.className='lf';document.body.append(d);d.querySelector('.cl').onclick=()=>shut(1);d.querySelector('.go').onclick=()=>window.SALONI_ASK?SALONI_ASK.play(c,()=>go(c)):go(c);d.querySelector('.go').focus({preventScroll:true});
 if(!B){R.style.marginBottom=d.offsetHeight+'px';const t=R.offsetTop+s.offsetTop-s.offsetHeight-$('top').offsetHeight-6;scrollTo({top:t,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'})}}
function go(c){const o=$('off');o.className='on';o.innerHTML='<b>'+c.game+'</b>';const bye=window.SALONI_LEAD?SALONI_LEAD.go(c.id):null;setTimeout(()=>{if(!DEMO&&c.g!=null){const f=()=>{location.href=url(c.g)};bye?bye.then(f,f):f();return}o.innerHTML='<b>Εδώ θα ανοίγει το παιχνίδι.</b>';setTimeout(()=>{o.className='';o.innerHTML='';shut()},1700)},1300)}
document.addEventListener('keydown',e=>{if(e.key==='Escape')shut(1)});
document.addEventListener('click',e=>{if(sel!=null&&!e.target.closest('#card,.ch,#top,dialog'))shut()});
const tvgo=r=>()=>{if(DEMO)return alert_('Αυτό το κουμπί κάνει ό,τι κάνει και σήμερα. Στο δείγμα δεν συνδέεται.');try{localStorage.setItem('tv-role',r)}catch(e){}location.href='/tv/'};
function alert_(t){const o=$('off');o.className='on';o.innerHTML='<b>'+t+'</b>';setTimeout(()=>{o.className='';o.innerHTML=''},3200)}
if(DEMO)$('home').onclick=e=>{e.preventDefault();shut();SALONI_DEMO.home()};$('join').onclick=()=>window.SALONI_ASK?SALONI_ASK.code():tvgo('p')();$('big').onclick=tvgo('tv');$('how').onclick=()=>$('dl').showModal();$('dl').querySelector('.cl').onclick=()=>$('dl').close();$('dl').onclick=e=>{if(e.target===$('dl'))$('dl').close()};
let B0=big();addEventListener('resize',()=>{if(big()!==B0){B0=big();draw()}else place()});draw();addEventListener('load',place);window.SALONI={pick,shut,draw,CH,TV,NM,
 /* η μεγάλη οθόνη: κωδικός μέσα στη ζωγραφισμένη τηλεόραση, ποιος διαλέγει και τι κοιτάει */
 scene(o){const k=o.code+o.qr.length;if(o.qr&&k!==this._k){this._k=k;screen=o.qr.replace('<svg ','<svg x="-130" y="-122" width="184" height="184" ')+`<text x="-37" y="108" text-anchor="middle" font-family="system-ui,sans-serif" font-weight="900" font-size="50" letter-spacing="5" fill="#1d1033">${o.code}</text>`;sel=null;draw()}
  const i=CH.findIndex(c=>c.id===o.sel);if(i<0){if(sel!=null)shut()}else if(sel!==i||last[i]!==o.say)pick(i,o.say==null?0:o.say);
  $('scT').textContent=o.txt;const L=$('scP');const h=o.L.map(p=>'<div><img alt="" src="'+p.src+'"><b></b></div>').join('');if(L._h!==h+o.L.map(p=>p.n).join()){L._h=h+o.L.map(p=>p.n).join();L.innerHTML=h;o.L.forEach((p,j)=>L.children[j].lastChild.textContent=p.n);L.className=o.L.length>8?'m':''}
  const f=$('off');if(!!o.go!==(f.className==='on')){f.className=o.go?'on':'';f.innerHTML=o.go?'<b></b>':'';if(o.go)f.firstChild.textContent=o.go}}};
/* γύρισε με το «πίσω» του κινητού: ανάβουν πάλι τα φώτα */
addEventListener('pageshow',e=>{if(!e.persisted)return;if(TV)return location.reload();$('off').className='';$('off').innerHTML='';shut()});
{const c=Q.get('c'),i=CH.findIndex(x=>x.id===c&&live(x));if(i>=0&&!SCN)setTimeout(()=>pick(i),600)}
if(SCN){document.body.classList.add('scn');if(Q.get('scene')==='old')document.body.classList.add('still');parent.postMessage('saloni','*')}
if(!TV&&!SCN&&!DEMO){const e=document.createElement('script');e.src='ask.js';document.body.append(e)}
if(TV&&!SCN){const e=document.createElement('script');e.src='../tv/net.js';e.onload=()=>{const x=document.createElement('script');x.src='lead.js';document.body.append(x)};document.body.append(e)}
})();
