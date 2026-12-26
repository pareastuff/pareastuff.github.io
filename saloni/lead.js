/* Ο αρχηγός μέσα στο σαλόνι: κρατάει το δωμάτιο, δείχνει στην τηλεόραση ποιον χαρακτήρα κοιτάει και ανοίγει το παιχνίδι για όλους. */
(()=>{
const $=i=>document.getElementById(i),C=SALONI.TV,NAME=SALONI.NM||'Αρχηγός';let room,out,uid,ppl={},cur='',say=null,gone=0;
const top=$('ldB');top.hidden=false;
const st=t=>{$('ldP').textContent=t},names=()=>Object.values(ppl).filter(p=>TVNet.here(p)).map(p=>p.n);
const send=go=>out&&out.send({g:'saloni',c:cur,q:say,go:go||''});
const paint=()=>{const n=names();st('Κωδικός '+C+' · '+(n.length===1?'μόνο εσύ':n.length+' μέσα: '+n.join(', ')))};
window.SALONI_LEAD={
 /* φεύγει: είτε κλείνει για όλους, είτε αφήνει τη θέση του αρχηγού σε άλλον */
 async end(all){gone=1;try{TVNet.mark('','');if(room&&uid){const w=(all?room.remove():room.child('h').remove()).then(()=>Promise.all([room.child('h/on').onDisconnect().cancel(),room.child('p/'+uid+'/on').onDisconnect().cancel()])).then(()=>all||room.child('p/'+uid).remove());await Promise.race([w,new Promise(r=>setTimeout(r,2000))])}}catch(e){}location.href='../'},pick(c,q){if(gone)return;cur=c;say=q==null?null:q;send()},
 /* το δωμάτιο μένει ανοιχτό όσο φορτώνει το παιχνίδι */
 go(c,t){gone=1;cur=c;send(t||(SALONI.CH.find(x=>x.id===c)||{}).game);if(!room)return null;return Promise.race([Promise.all([room.child('h/on').onDisconnect().cancel(),room.child('p/'+uid+'/on').onDisconnect().cancel(),room.child('h/on').set(1)]),new Promise(r=>setTimeout(r,1500))])}};
(async()=>{uid=await TVNet.start();room=TVNet.ref('r/'+C);
 const t=(await room.child('t').once('value')).val();if(!t){st('Η τηλεόραση έκλεισε το δωμάτιο. Μπες ξανά με τον νέο κωδικό.');room=null;return}
 const h=(await room.child('h').once('value')).val();if(h&&h.u&&h.u!==uid&&(h.on===1||TVNet.ago(h)&&TVNet.ago(h)<18e4)&&!confirm('Αυτό το δωμάτιο έχει ήδη αρχηγό. Να γίνεις εσύ;')){location.replace('../tv/#'+C);return}
 TVNet.mark(C,'');await room.child('h').set({u:uid,on:1,t:firebase.database.ServerValue.TIMESTAMP});
 const me=room.child('p/'+uid),hi=()=>{if(gone)return;me.update({n:NAME.slice(0,18),on:1});TVNet.bye(me.child('on'));room.child('h').update({u:uid,on:1});TVNet.bye(room.child('h/on'));out.reset();send()};
 out=new TVNet.Out(room.child('s'));TVNet.ref('.info/connected').on('value',s=>{if(s.val())hi();else st('Χάθηκε η σύνδεση, ξαναπροσπαθώ…');if(s.val())paint()});
 room.child('c').remove().catch(()=>{});try{sessionStorage.removeItem('sal-c')}catch(e){}
 {const u=SALONI.cur();if(u[0]){cur=u[0];say=u[1];send()}}
 room.child('p').on('value',s=>{ppl=s.val()||{};paint()});
 /* έγινε άλλος αρχηγός */
 room.child('h').on('value',s=>{const h=s.val();if(h&&h.u!==uid&&h.on===1&&!gone){gone=1;location.replace('../tv/#'+C)}});
 try{navigator.wakeLock&&navigator.wakeLock.request('screen').catch(()=>{})}catch(e){}
 /* από πόσα κινητά παίζουν: ό,τι διάλεξαν πριν συνδεθούν, και αλλάζει όποτε θέλουν */
 const oB=$('ldO'),oT=()=>{oB.textContent=TVNet.one(C)?'Παίζετε από ένα κινητό · Αλλαγή':'Παίζει ο καθένας από το δικό του · Αλλαγή'};try{const w=+localStorage.getItem('tv-one-w');if(w&&Date.now()-w<18e5)TVNet.one(C,true);localStorage.removeItem('tv-one-w')}catch(e){}
 oT();oB.hidden=false;oB.onclick=()=>{SALONI.open(TVNet.oneH+'<p class="nt">Με ένα κινητό, γράφεις εσύ τα ονόματα όλων όταν ανοίξει το παιχνίδι.</p><button class="go" data-x style="margin-top:14px">Εντάξει</button>');TVNet.oneW($('dg'),C,oT)};
 if(sessionStorage.tvHi!==C){sessionStorage.tvHi=C;if(!$('dg').open){SALONI.open('<h2>Είσαι ο αρχηγός</h2><ol><li>Περίμενε να μπουν όλοι. Τα ονόματά τους φαίνονται ψηλά.</li><li>Πάτα έναν χαρακτήρα ή ένα κουτί της βιβλιοθήκης και μετά «Πάμε!». Ανοίγει για όλους.</li><li>Για άλλο παιχνίδι, γύρνα στο Σαλόνι με το «Πίσω». Ο κωδικός μένει ο ίδιος.</li></ol>'+TVNet.oneH+'<button class="go" data-x style="margin-top:14px">Εντάξει</button>');TVNet.oneW($('dg'),C,oT)}}
})().catch(e=>{console.error(e);st('Δεν συνδέθηκα. Πάτα εδώ για να ξαναπροσπαθήσω.');top.onclick=()=>location.reload()});
})();
