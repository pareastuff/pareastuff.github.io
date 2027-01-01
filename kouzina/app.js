/* Πανικός στην Κουζίνα: σύνδεση στο δωμάτιο του Σαλονιού και ρόλοι.
   Το κινητό του αρχηγού κρατάει την αλήθεια και τη γράφει στο r/<κωδικός>/s. Όλοι διαβάζουν το ίδιο.
   Τα κινητά στέλνουν ό,τι κάνουν στο r/<κωδικός>/a, με αύξοντα αριθμό: κάθε κίνηση μετράει μία φορά, ακόμα κι αν σταλεί δύο. */
(function(){
var E=KE,Q=new URLSearchParams(location.search),$=function(i){return document.getElementById(i)},root=$('app');
var ls={g:function(k){try{return localStorage.getItem(k)}catch(e){return null}},s:function(k,v){try{localStorage.setItem(k,v)}catch(e){}}};
var H=function(s){return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;')};
var room=null,code='',uid='',name='',tv=false,S=null,seen=false,gotS=false,ppl={},h=null,host=false,out=null,pend=[],seq=0,lastS=0,conn=true,offT={},loop=0,pubT=0,beat=0,V=null,Vk='',left=false,aRef=null,aFn=null,hostGone=0,waking=false,lat=[],sentAt={},dw=0;
var T=function(){return TVNet.now()};
/* NT: η εκδοχή χωρίς τηλεόραση. Το δωμάτιο το ανοίγει ένα κινητό, και κανείς δεν πάει στο Σαλόνι */
var NT=window.KNT,HOME='kinita.html',mine_=0;
/* S: ό,τι έχει το δωμάτιο. Με δύο κουζίνες (S.duo) κάθε κινητό δουλεύει με τη δική του, kit(uid) */
var kits=function(){return!S?[]:S.duo?S.K:[S]},kit=function(u){var r=null;kits().forEach(function(K){if(K.P)K.P.forEach(function(p,i){if(p.u===u)r={K:K,m:i}})});return r},mineK=function(){if(!S||!S.duo||tv)return S;var k=kit(uid);return k?k.K:S.K[0]};
/* στο site, on: 1 = εδώ, ώρα = πότε χάθηκε */
var On=function(x){return!!x&&x.on===1};
var App=window.KApp={H:H,ls:ls,$:$,
 get S(){return mineK()},get X(){return S},get dw(){return dw},get code(){return code},get name(){return name},get ppl(){return ppl},get h(){return h},get host(){return host},get uid(){return uid},get pend(){return pend.length},
 get me(){var k=kit(uid);return k?k.m:-1},
 g:function(){var K=mineK();return K&&K.ck?E.now(K,T()):S&&S.duo?E.now(S.K[0],T()):0},
 lat:function(){if(!lat.length)return 0;var a=lat.slice().sort(function(x,y){return x-y});return Math.round(a[Math.floor(a.length/2)])},
 lead:function(){return h&&ppl[h.u]?ppl[h.u].n:''},
 lost:function(){return!host&&!!S&&seen&&S.ph!=='end'&&hostGone&&Date.now()-hostGone>3500},
 on:function(){return Object.keys(ppl).filter(function(u){return On(ppl[u])}).sort(function(a,b){return(h&&h.u===b?1:0)-(h&&h.u===a?1:0)||(a<b?-1:1)}).map(function(u){return{u:u,n:ppl[u].n}})},
 /* ό,τι βλέπω: η αλήθεια του αρχηγού συν όσα έκανα εγώ και δεν γύρισαν ακόμα */
 view:function(){var K=mineK();if(!S||!pend.length||App.me<0)return K;var k=lastS+'|'+pend[pend.length-1].s+'|'+pend.length;if(k!==Vk){Vk=k;V=E.clone(K);var g=App.g(),m=App.me;pend.forEach(function(a){E.act(V,m,a,g)})}return V},
 send:function(a){var m=App.me;if(m<0||!S)return null;if(!pend.length)seq=mineK().q[m]||0;a.s=++seq;if(host){run(uid,a);return a}pend.push(a);sentAt[a.s]=Date.now();push(a);paint();return a},
 start:function(){if(!host)return;var two=dw&&App.on().length>3,L=App.on().slice(0,two?12:6);if(L.length<2)return;var old=S.duo?{rs:S.rs,lv:S.lv,seenD:S.seenD,P:S.K[0].P.concat(S.K[1].P),q:S.K[0].q.concat(S.K[1].q),en:0,up:[]}:S;if(two){S=E.duo(old,L);changed();return}S=E.season(old,L);/* τι έχετε ήδη μαγειρέψει, για να βγαίνουν πρώτα τα άλλα */ls.s('kz-seen',JSON.stringify(S.seenD.concat(S.book.slice(0,5)).filter(function(x,i,a){return a.indexOf(x)===i}).slice(-40)));changed()},
 /* επίπεδο: το θυμάται για την επόμενη φορά */
 level:function(v){if(!host)return;if(S.duo){S.lv=v;ls.s('kz-lv',v);changed();return}ls.s('kz-lv',v);if(E.level(S,v))changed();else paint()},
 resto:function(r){if(!host)return;ls.s('kz-rs',r);if(S.duo){S.rs=r;changed();return}if(E.resto(S,r))changed();else paint()},
 reh:function(){if(host&&(S.ph==='ready'?E.rehearse(S,T()):E.rehEnd(S)))changed()},
 next:function(){if(host&&(S.duo?E.duoNext(S,T()):E.next(S,T())))changed()},
 duel:function(){if(host){dw=dw?0:1;ls.s('kz-dw',dw);paint()}},
 pause:function(){if(!host||S.pau==='out')return;var on_=kits().some(function(K){return K.pau==='man'||K.pau==='lead'||K.pau==='few'});kits().forEach(function(K){if(K.pau==='out')return;if(on_)E.resume(K,T());else if(K.ph==='night')E.pause(K,'man',T())});changed()},
 take:function(){room.child('h').set({u:uid,on:1,t:firebase.database.ServerValue.TIMESTAMP,g:'kouzina'}).catch(function(){})},
 /* παίκτης που φεύγει μόνος του */
 bye:function(){if(host)return;left=true;if(NT)return void Promise.race([room.child('p/'+uid).remove(),new Promise(function(r){setTimeout(r,1500)})]).then(function(){location.href=HOME},function(){location.href=HOME});TVNet.mark('','');Promise.race([room.child('p/'+uid+'/on').onDisconnect().cancel().then(function(){return room.child('p/'+uid).remove()}),new Promise(function(r){setTimeout(r,1500)})]).then(function(){location.href='../saloni/'},function(){location.href='../saloni/'})},
 quit:function(){if(!host)return;left=true;clearInterval(loop);clearTimeout(pubT);var go=function(){if(NT)return void(location.href=HOME);location.href='../saloni/?tv='+code+'&n='+encodeURIComponent(name)};Promise.race([Promise.all([room.child('h/g').remove(),room.child('h/on').onDisconnect().cancel(),room.child('p/'+uid+'/on').onDisconnect().cancel()]),new Promise(function(r){setTimeout(r,1500)})]).then(function(){out.send({g:'menu'});setTimeout(go,350)},go)}};
function push(a){var o={u:uid};for(var k in a)o[k]=a[k];room.child('a').push(o).catch(function(){})}
function paint(){if(left)return;(tv?KTV:KPhone).paint()}
/* ---------- αρχηγός ---------- */
function run(u,a){var k=kit(u);if(!k||a.s!==(k.K.q[k.m]||0)+1)return;k.K.q[k.m]=a.s;E.act(k.K,k.m,a,E.now(k.K,T()));changed()}
function changed(){lastS++;if(!pubT)pubT=setTimeout(publish,25);paint()}
function publish(){pubT=0;if(!host||left)return;kits().forEach(function(K){K.sv=K.ph==='night'?Math.round(E.now(K,T())):0});beat=Date.now();out.send(S)}
function wake(){kits().forEach(function(K){K.P.forEach(function(p){if(p.on===undefined)p.on=1});if(K.ph==='night'){K.ck={t0:0,p:K.sv};K.pau='';E.resume(K,T()+2500)}else if(K.pau)K.pau=''})}
function beHost(){if(host||left||!gotS)return;host=true;hostGone=0;out=new TVNet.Out(room.child('s'));room.child('h/on').set(1).catch(function(){});TVNet.bye(room.child('h/on'));room.child('h/g').set('kouzina').catch(function(){});
 if(S&&S.g==='kouzina'){pend.slice().forEach(function(){});var keep=pend;pend=[];wake();if(App.me>=0){keep.forEach(function(a){run(uid,a)});seq=mineK().q[App.me]||0}}else{S=E.lobby(null);var lv=ls.g('kz-lv');if(/^[012]$/.test(lv||''))S.lv=+lv;if(KD.RS[ls.g('kz-rs')])S.rs=ls.g('kz-rs');try{S.seenD=JSON.parse(ls.g('kz-seen'))||[]}catch(e){S.seenD=[]}}dw=ls.g('kz-dw')==='1'?1:0;
 seen=true;aRef=room.child('a');aFn=function(s){var a=s.val();s.ref.remove().catch(function(){});if(!host||!a||!a.u||!a.s)return;run(a.u,a)};aRef.on('child_added',aFn,function(){});
 clearInterval(loop);loop=setInterval(tick,200);people();changed()}
function noHost(){if(!host)return;host=false;clearInterval(loop);clearTimeout(pubT);pubT=0;if(aRef)aRef.off('child_added',aFn);pend=[];paint()}
function tick(){if(!host||left)return;if(document.hidden&&S.ph==='night'&&kits().some(function(K){return!K.pau&&K.ph==='night'})){kits().forEach(function(K){if(!K.pau&&K.ph==='night')E.pause(K,'lead',T())});changed();return}people();if(S.duo?E.duoTick(S,T()):E.tick(S,T()))changed();else if(S.ph==='night'&&Date.now()-beat>4000)publish()}
/* ποιος είναι εδώ, ποιος έφυγε, ποιος γύρισε */
function people(){if(!host||!S)return;if(!S.duo)return folk(S);var ch=false;S.K.forEach(function(K){ch=folk(K,1)||ch});
 /* δύο κουζίνες: αν μείνει άδεια η μία, περιμένουν και οι δύο */
 if(S.ph==='night'){var few=S.K.some(function(K){return!E.active(K).length});S.K.forEach(function(K){if(K.ph!=='night')return;if(few&&!K.pau){E.pause(K,'few',T());ch=true}else if(!few&&K.pau==='few'){E.resume(K,T());ch=true}})}if(ch)changed()}
function folk(S,two){if(!S.P||!S.P.length)return;var ch=false,g=E.now(S,T());
 S.P.forEach(function(p,i){var x=ppl[p.u],on=On(x);if(on){delete offT[p.u];if(!p.on)ch=E.setOn(S,i,1,g)||ch;if(x.n!==p.n){p.n=x.n;ch=true}}else if(p.on){offT[p.u]=offT[p.u]||Date.now();if(Date.now()-offT[p.u]>8000){delete offT[p.u];ch=E.setOn(S,i,0,g)||ch}}});
 /* μπήκε από άλλο κινητό ή browser με το ίδιο όνομα: παίρνει τη θέση του */
 App.on().forEach(function(q){if(kit(q.u))return;var j=-1;S.P.forEach(function(p,i){var x=ppl[p.u];if(!On(x)&&TVNet.norm(p.n)===TVNet.norm(q.n))j=i});if(j>=0){S.P[j].u=q.u;if(!S.P[j].on)E.setOn(S,j,1,g);ch=true;return}
  if(!two&&S.P.length<6&&/^(ready|res|vote)$/.test(S.ph)){E.addP(S,[q]);if(S.ph==='ready'){E.deal(S);E.goals(S);S.rd=[]}ch=true}});
 if(two)return ch;
 var n=E.active(S).length;if(S.ph==='night'){if(n<2&&!S.pau){E.pause(S,'few',T());ch=true}else if(n>1&&S.pau==='few'){E.resume(S,T());ch=true}}
 if(ch)changed()}
/* ο αρχηγός κλείδωσε το κινητό: παύση. Όταν γυρίσει, κοιτάμε πρώτα αν πήρε άλλος τη θέση του */
document.addEventListener('visibilitychange',function(){if(!room||left)return;if(document.hidden){if(host&&S.ph==='night'&&!S.pau){kits().forEach(function(K){if(K.ph==='night'&&!K.pau)E.pause(K,'lead',T())});publish()}return}
 if(host&&!waking){waking=true;check(function(){waking=false;if(host&&kits().some(function(K){return K.pau==='lead'})){kits().forEach(function(K){if(K.pau==='lead')E.resume(K,T()+1500)});out.reset();changed()}})}});
function check(f){room.child('h').get().then(function(s){var x=s.val();if(x&&x.u!==uid&&x.on===1){h=x;noHost()}f()},function(){setTimeout(function(){check(f)},1200)})}
/* ---------- όλοι ---------- */
function onState(f){gotS=true;if(host||left){return}
 if(!f||f.g!=='kouzina'){if(seen)return leave();S=null;roles();paint();return}
 seen=true;S=f;lastS++;hostGone=0;lastRx=Date.now();var m=App.me;if(m>=0){var q=mineK().q[m]||0;pend=pend.filter(function(a){if(a.s<=q){if(sentAt[a.s]){lat.push(Date.now()-sentAt[a.s]);if(lat.length>25)lat.shift();delete sentAt[a.s]}return false}return true})}
 roles();paint()}
var lastRx=0,lone=0;
function roles(){if(tv||!h||!gotS)return;if(h.u===uid)beHost();else noHost()}
function onLead(){if(h&&h.on!==1)hostGone=hostGone||Date.now();else if(h)hostGone=0;roles();paint()}
function leave(){if(left)return;left=true;if(NT)return void(location.href=HOME);if(tv){ls.s('tv-role','tv');ls.s('tv-room',code);location.href='../tv/'}else{ls.s('tv-role','p');ls.s('tv-name',name);ls.s('tv-in',code);location.href='../tv/#'+code}}
setInterval(function(){if(!room||left)return;
 /* ήρθα από το Σαλόνι, αλλά ο αρχηγός δεν είναι πια στην κουζίνα */
 if(Q.get('tv')&&!host&&!seen&&gotS&&h&&h.on&&h.u!==uid&&h.g!=='kouzina'){if(++lone>8)return leave()}else lone=0;
 if(!host&&pend.length&&conn){var o=pend[0];if(Date.now()-(sentAt[o.s]||0)>2600&&!App.lost()){pend.forEach(function(a){if(!sentAt[a.s])sentAt[a.s]=Date.now();push(a)});sentAt[o.s]=Date.now()}}
 /* δεν ήρθε τίποτα από τον αρχηγό εδώ και ώρα */
 if(!host&&S&&S.ph==='night'&&conn&&mineK().pau!=='man'&&mineK().pau!=='few'&&Date.now()-lastRx>12000)hostGone=hostGone||Date.now();paint()},500);
function common(){TVNet.ref('.info/connected').on('value',function(s){conn=!!s.val();clearTimeout(common.t);if(conn){$('net').hidden=true;hi()}else common.t=setTimeout(function(){$('net').hidden=false},2500)});
 room.child('p').on('value',function(s){ppl=s.val()||{};if(!tv&&!left&&conn&&ppl[uid]&&!On(ppl[uid]))room.child('p/'+uid+'/on').set(1).catch(function(){});people();paint()});room.child('h').on('value',function(s){h=s.val();if(host&&!left&&conn&&h&&h.u===uid&&h.on!==1)room.child('h/on').set(1).catch(function(){});onLead()});TVNet.watch(room.child('s'),onState);
 try{if(navigator.wakeLock){var w=function(){navigator.wakeLock.request('screen').catch(function(){})};w();document.addEventListener('visibilitychange',function(){if(!document.hidden)w()})}}catch(e){}}
function hi(){if(tv||left||!room)return;var me=room.child('p/'+uid);me.update({n:name,on:1}).catch(function(){});TVNet.bye(me.child('on'));
 if(host)check(function(){if(!host)return;room.child('h/on').set(1).catch(function(){});TVNet.bye(room.child('h/on'));out.reset();publish()})}
function msg(a,b,btn,f){root.className='';root.innerHTML='<div class="wait"><b>'+a+'</b>'+(b?'<p>'+b+'</p>':'')+(btn?'<button class="big">'+btn+'</button>':'')+'</div>';if(btn)root.querySelector('button').onclick=f}
/* ---------- μεγάλη οθόνη: μπαίνει στο δωμάτιο που ήδη υπάρχει ή ανοίγει καινούριο, όπως η /tv/ ---------- */
async function screen_(){tv=true;document.body.className='tv';await TVNet.start();uid=TVNet.uid();var c=TVNet.read(Q.get('tv'))||'',stamp={u:uid,t:firebase.database.ServerValue.TIMESTAMP};
 var old=c||ls.g('tv-room');if(old&&/^\d{5}$/.test(old)){var r=TVNet.ref('r/'+old),t=(await r.child('t').once('value').catch(function(){return{val:function(){return null}}})).val();if(t&&t.u===uid&&T()-t.t<6*36e5){code=old;room=r}}
 for(var k=0;k<6&&!code;k++){var n=TVNet.code(),q=TVNet.ref('r/'+n),x=(await q.child('t').once('value')).val();if(x&&T()-x.t<12*36e5)continue;try{await q.remove().catch(function(){});await q.child('t').set(stamp);code=n;room=q}catch(e){}}
 if(!code)return msg('Δεν άνοιξε δωμάτιο','Δες αν έχει ίντερνετ η οθόνη.','Ξαναδοκίμασε',function(){location.reload()});
 ls.s('tv-room',code);room.child('t').on('value',function(s){if(!s.val())room.child('t').set(stamp).catch(function(){})});KTV.init(root);common();paint();
 setInterval(function(){room.child('t').set(stamp).catch(function(){})},60000);
 setInterval(function(){if(left||!seen||!h||h.on===1||!conn)return;if(TVNet.ago(h)&&TVNet.ago(h)<18e4)return;left=true;Promise.race([Promise.all([room.child('h').remove(),room.child('s').remove()]),new Promise(function(r){setTimeout(r,1500)})]).then(function(){location.href='../tv/'},function(){location.href='../tv/'})},5000)}
function join(err){document.body.className='ph'+(NT?' nt':'');if(NT)return NT.join(root,{err:err,code:code||TVNet.read(decodeURIComponent(location.hash.slice(1)))||'',name:name||ls.g('tv-name')||'',enter:enter,open:open_});var c=code||TVNet.read(Q.get('tv'))||TVNet.read(decodeURIComponent(location.hash.slice(1)))||'';
 root.className='';root.innerHTML='<form class="join"><h1>Πανικός στην Κουζίνα</h1><label>Οι 5 αριθμοί της οθόνης<input id="jc" inputmode="numeric" maxlength="6" autocomplete="off" placeholder="12345" value="'+H(c)+'"></label><label>Πώς σε λένε;<input id="jn" maxlength="18" autocomplete="off" placeholder="π.χ. Μαρία" value="'+H(name||ls.g('tv-name')||'')+'"></label><p class="err" role="alert">'+H(err||'')+'</p><button class="big">Μπαίνω στην κουζίνα</button><button type="button" class="lk" id="jt">Αυτή είναι η μεγάλη οθόνη</button><a class="lk" href="../saloni/">Πίσω στο Σαλόνι</a></form>';
 $('jt').onclick=function(){location.href='./?r=tv'};root.querySelector('form').onsubmit=function(e){e.preventDefault();var c=TVNet.read($('jc').value),n=$('jn').value.trim().replace(/\s+/g,' ');if(c.length!==5)return root.querySelector('.err').textContent='Ο κωδικός είναι 5 αριθμοί.';if(!n)return root.querySelector('.err').textContent='Γράψε το όνομά σου.';enter(c,n)}}
/* ένα κινητό ανοίγει δωμάτιο, όπως θα το άνοιγε η τηλεόραση */
async function open_(n){document.body.className='ph nt';msg('Ανοίγουμε κουζίνα…');var c='';try{await TVNet.start();uid=TVNet.uid();for(var k=0;k<6&&!c;k++){var t=TVNet.code(),q=TVNet.ref('r/'+t),x=(await q.child('t').once('value')).val();if(x&&T()-x.t<12*36e5)continue;try{await q.remove().catch(function(){});await q.child('t').set({u:uid,t:firebase.database.ServerValue.TIMESTAMP});c=t}catch(e){}}}catch(e){c=''}if(!c)return join('Δεν άνοιξε κουζίνα. Δες το ίντερνετ και ξαναδοκίμασε.');mine_=1;enter(c,n)}
async function enter(c,n){code=c;name=n.slice(0,18);document.body.className='ph'+(NT?' nt':'');msg('Φοράμε ποδιά…');
 try{await TVNet.start();uid=TVNet.uid();room=TVNet.ref('r/'+c);if(!(await room.child('t').once('value')).val()){room=null;return join(NT?'Δεν βρήκα κουζίνα με αυτόν τον κωδικό.':'Δεν βρήκα οθόνη με αυτόν τον κωδικό.')}
  var all=(await room.child('p').once('value')).val()||{};for(var k in all)if(k!==uid&&On(all[k])&&TVNet.norm(all[k].n)===TVNet.norm(name)){room=null;return join('Υπάρχει ήδη «'+n+'». Γράψε κάτι λίγο διαφορετικό.')}}
 catch(e){room=null;return join('Δεν συνδέθηκα. Δες το ίντερνετ και ξαναδοκίμασε.')}
 ls.s('tv-name',name);ls.s('kz-in',c);if(!Q.get('tv'))history.replaceState(null,'','#'+c);KPhone.init(root);common();if(NT){if(mine_){App.take();setInterval(function(){if(!left)room.child('t').set({u:uid,t:firebase.database.ServerValue.TIMESTAMP}).catch(function(){})},60000)}}else{TVNet.mark(c);setInterval(function(){if(!left)TVNet.mark(c)},30000)}
 room.child('t').on('value',function(s){if(!s.val()){clearTimeout(enter.t);enter.t=setTimeout(function(){room.child('t').once('value').then(function(x){if(!x.val()){left=true;if(NT)return msg('Η κουζίνα έκλεισε','Ανοίξτε μία καινούρια και μπείτε ξανά.','Καινούρια κουζίνα',function(){location.href=HOME});msg('Η μεγάλη οθόνη έκλεισε το δωμάτιο','Ανοίξτε την ξανά και μπείτε με τον νέο κωδικό.','Νέος κωδικός',function(){location.href='./?r=p'})}})},4000)}});paint()}
var small=matchMedia('(pointer:coarse)').matches&&Math.min(innerWidth,innerHeight)<600,hc=TVNet.read(decodeURIComponent(location.hash.slice(1))),qc=TVNet.read(Q.get('tv')),r=Q.get('r');
window.addEventListener('pageshow',function(e){if(e.persisted)location.reload()});
if(NT){if(hc.length===5&&ls.g('kz-in')===hc&&ls.g('tv-name'))enter(hc,ls.g('tv-name'));else join()}
else if(r==='tv'||(!r&&!qc&&!hc&&!small))screen_().catch(function(e){console.error(e);msg('Δεν συνδέθηκε','Δες το ίντερνετ και ξαναφόρτωσε τη σελίδα.','Ξαναδοκίμασε',function(){location.reload()})});
else{var c=qc||hc,n=Q.get('n')||(ls.g('kz-in')===c||qc?ls.g('tv-name'):'');if(c.length===5&&n)enter(c,n);else join()}
})();
