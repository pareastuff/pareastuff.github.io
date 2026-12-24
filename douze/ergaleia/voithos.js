/* ---- Πόσο συχνά βγαίνει μόνη της η γνώμη του βοηθού, και οθόνη «Νέα σεζόν».
   DB.asf: all πάντα, dec στις μεγάλες αποφάσεις (από μόνο του), min ελάχιστα, off καθόλου. Ισχύει σε όλες τις καριέρες.
   Εκτός από το off, το πρόσωπό του μένει κάτω δεξιά και με ένα πάτημα λέει τη γνώμη του παντού. ---- */
const ASF=[['all','Πάντα','Βγάζει παραθυράκι σε κάθε σελίδα.'],['dec','Στις αποφάσεις','Βγάζει παραθυράκι μόνο στις μεγάλες: στόχος, τρόπος επιλογής, τραγούδι, ιδέα για τη σκηνή, απρόοπτα και κρίσεις.'],['min','Ελάχιστα','Βγάζει παραθυράκι μόνο στο τραγούδι και στις κρίσεις.'],['off','Καθόλου','Δεν εμφανίζεται πουθενά. Η γρήγορη χρονιά δουλεύει κανονικά.']],
ASD={min:['inbox','crisis','leak','leak2'],dec:['brief','route','inbox','nf','ideas','first','crisis','leak','leak2','team']},ASH=['city','co','dg','prod','vis','stage'];
const asF=()=>ASF.some(x=>x[0]===DB.asf)?DB.asf:'dec';
const asPop=()=>{const f=asF();return f==='all'||f!=='off'&&(S.step==='hs'?f==='dec'&&ASH.includes(S.hs.at):ASD[f].includes(S.step))};
const asfC=(h='h2')=>{const f=asF();return`<div class="asf"><${h}>Πόσο συχνά λέει τη γνώμη του;</${h}><div class="asfs" role="radiogroup" aria-label="Πόσο συχνά λέει τη γνώμη του">${ASF.map(([k,n])=>`<button role="radio" aria-checked="${f===k}" data-a="asf" data-v="${k}">${n}</button>`).join('')}</div><p>${ASF.find(x=>x[0]===f)[2]}${f==='dec'||f==='min'?' Στις άλλες σελίδες, πάτα το πρόσωπό του για να τον ρωτήσεις.':''}</p></div>`};
A.asf=v=>{DB.asf=v;save();const e=dlg.open&&dlg.querySelector('.asf');if(!e)return 2;e.outerHTML=asfC(e.firstElementChild.tagName.toLowerCase());const y=scrollY;render(1);scrollTo(0,y);return 1};
{const a0=A.ash;A.ash=v=>{const r=a0(v);if(dlg.open)dlg.insertAdjacentHTML('beforeend',`<details class="asfd"><summary>Πόσο συχνά να μιλάει</summary>${asfC('h3')}</details>`);return r}}
/* ---------- νέα σεζόν: ολόκληρη οθόνη, μένει ώσπου να πατήσεις ---------- */
const nsHide=()=>{const e=document.getElementById('nsz');if(e)e.remove();document.documentElement.classList.remove('nszo')};
function nsShow(y0,c0,h0){nsHide();if(window.__raw||S.qk)return;const y=S.year,n=(S.hist||[]).length+1,mv=c0!==S.c,own1=S.host===S.c,e=document.createElement('div');
 const was=h0?h0.p===1&&h0.f?'Πέρσι κερδίσαμε τη Eurovision':h0.f?`Πέρσι βγήκαμε ${h0.p}η στον τελικό`:'Πέρσι μείναμε έξω από τον τελικό':'';
 e.id='nsz';e.setAttribute('role','dialog');e.setAttribute('aria-modal','true');e.setAttribute('aria-label','Νέα σεζόν '+y);
 e.innerHTML=`<div class="nsr" aria-hidden="true"></div><div class="nsi"><p class="nsk">Νέα σεζόν</p><div class="nsy" aria-hidden="true"><s>${y0}</s><b>${y}</b></div><h2>${fl(S.c)} ${cn(S.c)}</h2><ul>${mv?`<li>Νέα χώρα, νέα ομάδα</li>`:was?`<li>${was}</li>`:''}<li>${own1?'Φέτος διοργανώνουμε εμείς':`Διοργανώνει ${the(S.host)}`}</li><li>Η ${n}η σου χρονιά</li></ul><button class="b go" data-a="nsgo">Πάμε στο ${y}</button></div>`;
 document.body.append(e);document.documentElement.classList.add('nszo');SND.crowd(.3,2.2);setTimeout(()=>{const b=e.querySelector('button');if(b&&b.isConnected)b.focus({preventScroll:true})},60)}
A.nsgo=()=>{nsHide();scrollTo(0,0);return 1};
{const s0=A.season;A.season=to=>{const y=S.year,c=S.c,h=(S.hist||[]).filter(x=>x.y===y).slice(-1)[0],r=s0(to);if(S&&S.year!==y)nsShow(y,c,h);return r};const h1=A.home;A.home=v=>{nsHide();return h1(v)}}
