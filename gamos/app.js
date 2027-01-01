/* Ο Γάμος: δωμάτιο και ρόλοι. Το κινητό του αρχηγού κρατάει την αλήθεια (S) και τη γράφει στο r/<κωδικός>/s.
   Τα κινητά στέλνουν κινήσεις στο r/<κωδικός>/a με αύξοντα αριθμό. Τα βήματα του χορού (st) πάνε χωρίς αριθμό: μετράει το τελευταίο. */
(function(){
var E=GE,Q=new URLSearchParams(location.search),$=function(i){return document.getElementById(i)},root=$('app');
var ls={g:function(k){try{return localStorage.getItem(k)}catch(e){return null}},s:function(k,v){try{localStorage.setItem(k,v)}catch(e){}}};
var H=function(s){return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;')};
var room=null,code='',uid='',name='',tv=false,S=null,gotS=false,ppl={},h=null,gotH=false,host=false,out=null,pend=[],seq=0,conn=true,left=false,pubT=0,beat=0,loop=0,aRef=null,aFn=null,offT={},lph='',asking=0,gone=0,sent=0;
var PIC={},SAL=TVNet.read(Q.get('tv'))||'',seenG=false;
var T=function(){return TVNet.now()},On=function(x){return!!x&&x.on===1};
var App=window.GApp={H:H,ls:ls,$:$,now:T,get S(){return S},get code(){return code},get name(){return name},get uid(){return uid},get host(){return host},get tv(){return tv},
 get me(){var r=-1;if(S&&S.P)S.P.forEach(function(p,i){if(p.u===uid)r=i});return r},
 get lost(){return!host&&gone&&Date.now()-gone>4000},
 lead:function(){return h&&ppl[h.u]?ppl[h.u].n:''},isLead:function(u){return!!h&&h.u===u},
 on:function(){return Object.keys(ppl).filter(function(u){return On(ppl[u])&&ppl[u].n}).sort().map(function(u){return{u:u,n:ppl[u].n}})},
 send:function(a){if(!S||tv)return;if(a.k==='st'){if(host){if(E.act(S,uid,a,T()))changed()}else push(a);return}
  if(!pend.length)seq=Math.max(seq,(S.q||{})[uid]||0);a.s=++seq;if(host){run(uid,a);return}pend.push(a);sent=Date.now();push(a)},
 start:function(){if(!host||S.ph!=='lob')return;var L=App.on();if(!S.bots&&L.length<2)return;var q=S.q;S=E.start(L,S,T());S.q=q;changed()},
 bots:function(){if(host&&S.ph==='lob'){S.bots=S.bots?0:1;changed()}},
 pause:function(){if(!host)return;if(S.pau)E.resume(S,T());else E.pause(S,'man',T());changed()},
 couple:function(v){if(host&&S.ph==='lob'&&GD.ZE[v]){S.cp=v;changed()}},
 place:function(v){if(host&&S.ph==='lob'&&GD.PL[v]){S.pl=v;changed()}},traitor:function(){if(host&&S.ph==='lob'){S.trt=S.trt?0:1;changed()}},
 /* δικό σας ζευγάρι: {a:{n,f},b:{n,f}} */custom:function(z){if(host&&S.ph==='lob'){S.cz=z;S.cp=3;changed()}},
 len:function(){if(host&&S.ph==='lob'){S.len=S.len===3?5:3;changed()}},
 again:function(){if(!host)return;var o=S;S=E.lobby();S.side=o.side||{};S.sk=1;PIC={};room.child('im').remove().catch(function(){});S.q=o.q||{};S.bots=o.bots;S.len=o.len;S.cp=o.cp|0;S.pl=o.pl|0;S.cz=o.cz||null;S.trt=o.trt?1:0;changed()},
 /* ήρθαμε από το Σαλόνι: ο αρχηγός μας γυρίζει όλους πίσω */
 get sal(){return SAL.length===5},
 quit:function(){if(!host||!App.sal)return;left=true;clearInterval(loop);clearTimeout(pubT);var go=function(){location.href='../saloni/?tv='+code+'&n='+encodeURIComponent(name)};Promise.race([Promise.all([room.child('im').remove(),room.child('h/g').remove(),room.child('h/on').onDisconnect().cancel(),room.child('p/'+uid+'/on').onDisconnect().cancel()]),new Promise(function(r){setTimeout(r,1500)})]).then(function(){room.child('s').set({b:JSON.stringify({g:'menu'}),bv:1,d:null}).catch(function(){});setTimeout(go,350)},go)},
 /* η φωτογραφία ενός παίκτη, ή κενό μέχρι να έρθει */
 pic:function(k){if(!k)return'';if(PIC[k]&&PIC[k]!==1)return PIC[k];if(!PIC[k]){PIC[k]=1;var n=0,g=function(){room.child('im/'+k).once('value').then(function(s){var v=s.val();if(v){PIC[k]=v;paint()}else if(n++<20)setTimeout(g,700)},function(){})};g()}return''},
 take:take};
function push(a){var o={u:uid};for(var k in a)o[k]=a[k];room.child('a').push(o).catch(function(){})}
function paint(){if(left||!room)return;if(S)GD.set(S.cp|0,S.cz,S.pl|0);(tv?GTV:GPhone).paint()}
/* ---------- αρχηγός ---------- */
function run(u,a){S.q=S.q||{};if(a.k!=='st'){if(a.s!==(S.q[u]||0)+1){if(a.s<=(S.q[u]||0))return;/* χάθηκε κάτι στη μέση: δεν κολλάμε */}S.q[u]=a.s}
 /* φωτογραφία: μπαίνει χωριστά στο δωμάτιο, στο S μένει μόνο το όνομά της */
 if(a.k==='sel'){var x=String(a.x||'');if(!/^data:image\/(jpeg|webp|png);base64,/.test(x)||x.length>160000)return;var ky='sf'+T().toString(36)+Math.floor(Math.random()*1e4);PIC[ky]=x;room.child('im/'+ky).set(x).catch(function(){});a={k:'sel',x:ky}}
 E.act(S,u,a,T());changed()}
function changed(){if(!pubT)pubT=setTimeout(publish,S.ph==='dan'&&S.ph===lph?300:30);lph=S.ph;paint()}
function publish(){clearTimeout(pubT);pubT=0;if(!host||left)return;beat=Date.now();out.send(S)}
function take(){room.child('h').set({u:uid,on:1,t:firebase.database.ServerValue.TIMESTAMP,g:'gamos'}).catch(function(){})}
function beHost(){if(host||left||!gotS)return;host=true;gone=0;out=new TVNet.Out(room.child('s'));room.child('h/on').set(1).catch(function(){});TVNet.bye(room.child('h/on'));room.child('h/g').set('gamos').catch(function(){});
 if(!S){S=E.lobby()}else if(S.pau&&S.pau.w==='lead')E.resume(S,T());
 var keep=pend;pend=[];keep.forEach(function(a){run(uid,a)});seq=Math.max(seq,(S.q||{})[uid]||0);
 aRef=room.child('a');aFn=function(s){var a=s.val();s.ref.remove().catch(function(){});if(!host||!a||!a.u||!a.k)return;run(a.u,a)};aRef.on('child_added',aFn,function(){});
 clearInterval(loop);loop=setInterval(tick,200);changed()}
function noHost(){if(!host)return;host=false;clearInterval(loop);clearTimeout(pubT);pubT=0;if(aRef)aRef.off('child_added',aFn);paint()}
function tick(){if(!host||left)return;if(document.hidden&&!S.pau&&!/^(lob|end)$/.test(S.ph)){E.pause(S,'lead',T());publish();return}var c=folk();if(E.tick(S,T()))c=true;if(c)changed();else if(Date.now()-beat>4000)publish()}
/* ποιος είναι εδώ, ποιος έφυγε, ποιος γύρισε, ποιος ήρθε στη μέση */
function folk(){if(!S.P||S.ph==='lob')return false;var ch=false;S.P.forEach(function(p){if(p.bot)return;var x=ppl[p.u],on=On(x);if(on){delete offT[p.u];if(!p.on){p.on=1;ch=true}}else if(p.on){offT[p.u]=offT[p.u]||Date.now();if(Date.now()-offT[p.u]>7000){p.on=0;ch=true}}});
 App.on().forEach(function(q){if(S.P.some(function(p){return p.u===q.u}))return;var j=-1;S.P.forEach(function(p,i){if(!p.bot&&!On(ppl[p.u])&&TVNet.norm(p.n)===TVNet.norm(q.n))j=i});
  /* όποιος έρθει αργά παίρνει τη θέση ενός βοηθού */
  if(j<0&&S.ph!=='end')S.P.forEach(function(p,i){if(p.bot&&(j<0||E.team(S,p.t).filter(function(k){return!S.P[k].bot}).length<E.team(S,S.P[j].t).filter(function(k){return!S.P[k].bot}).length))j=i});
  if(j>=0){S.P[j].u=q.u;S.P[j].n=q.n;S.P[j].bot=0;S.P[j].on=1;if(S.bt)delete S.bt[j];ch=true}});return ch}
/* ---------- όλοι ---------- */
function onState(f){if(host||left)return;gotS=true;if(f&&f.g!=='gamos')f=null;S=f;if(S){var q=(S.q||{})[uid]||0;pend=pend.filter(function(a){return a.s>q})}roles();paint()}
function roles(){if(tv||!gotH||!gotS||left)return;if(!h){var L=App.on();if(L.length&&L[0].u===uid&&!asking){asking=1;room.child('h').get().then(function(s){asking=0;if(!s.val())take()},function(){asking=0})}return}if(h.u===uid)beHost();else noHost()}
/* το Σαλόνι άλλαξε παιχνίδι: πάμε κι εμείς */
function back(){if(left||host)return;left=true;if(tv){ls.s('tv-role','tv');ls.s('tv-room',code);location.href='../tv/'}else{ls.s('tv-role','p');ls.s('tv-name',name);ls.s('tv-in',code);location.href='../tv/#'+code}}
function onLead(){if(h&&h.g==='gamos')seenG=true;else if(App.sal&&seenG&&h&&h.on===1)return back();if(h&&h.on!==1&&h.u!==uid)gone=gone||Date.now();else gone=0;roles();paint()}
setInterval(function(){if(!room||left)return;roles();
 if(!tv&&!host&&pend.length&&conn&&Date.now()-sent>2500){sent=Date.now();pend.forEach(push)}
 /* ο αρχηγός χάθηκε: αναλαμβάνει μόνο του ο πρώτος που είναι εδώ */
 if(!tv&&gone&&conn&&Date.now()-gone>9000){var L=App.on().filter(function(p){return!h||p.u!==h.u});if(L.length&&L[0].u===uid){gone=Date.now();take()}}paint()},500);
function common(){TVNet.ref('.info/connected').on('value',function(s){conn=!!s.val();clearTimeout(common.t);if(conn){$('net').hidden=true;hi()}else common.t=setTimeout(function(){$('net').hidden=false},2500)});
 room.child('p').on('value',function(s){ppl=s.val()||{};if(!tv&&conn&&ppl[uid]&&!On(ppl[uid]))room.child('p/'+uid+'/on').set(1).catch(function(){});roles();paint()});
 room.child('h').on('value',function(s){h=s.val();gotH=true;if(host&&conn&&h&&h.u===uid&&h.on!==1)room.child('h/on').set(1).catch(function(){});onLead()});TVNet.watch(room.child('s'),onState);
 try{if(navigator.wakeLock){var w=function(){navigator.wakeLock.request('screen').catch(function(){})};w();document.addEventListener('visibilitychange',function(){if(!document.hidden)w()})}}catch(e){}}
function hi(){if(tv||left||!room)return;var me=room.child('p/'+uid);me.update({n:name,on:1}).catch(function(){});TVNet.bye(me.child('on'));
 if(host)room.child('h').get().then(function(s){var x=s.val();if(x&&x.u!==uid&&x.on===1){h=x;noHost();return}room.child('h/on').set(1).catch(function(){});TVNet.bye(room.child('h/on'));out.reset();publish()},function(){})}
document.addEventListener('visibilitychange',function(){if(!room||left||!host)return;if(document.hidden){if(E.pause(S,'lead',T()))publish()}else if(S.pau&&S.pau.w==='lead')room.child('h').get().then(function(s){var x=s.val();if(x&&x.u!==uid&&x.on===1){h=x;noHost();return}E.resume(S,T());out.reset();changed()},function(){})});
function msg(a,b,btn,f){root.className='';root.innerHTML='<div class="wait"><b>'+a+'</b>'+(b?'<p>'+b+'</p>':'')+(btn?'<button class="gb">'+btn+'</button>':'')+'</div>';if(btn)root.querySelector('button').onclick=f}
/* ---------- μεγάλη οθόνη ---------- */
async function screen_(){tv=true;document.body.className='tv';await TVNet.start();uid=TVNet.uid();var stamp={u:uid,t:firebase.database.ServerValue.TIMESTAMP},old=App.sal?SAL:ls.g('gm-room');
 if(old&&/^\d{5}$/.test(old)){var r=TVNet.ref('r/'+old),t=(await r.child('t').once('value').catch(function(){return{val:function(){return null}}})).val();if(t&&t.u===uid&&T()-t.t<3*36e5){code=old;room=r}}
 for(var k=0;k<6&&!code;k++){var n=TVNet.code(),q=TVNet.ref('r/'+n),x=(await q.child('t').once('value')).val();if(x&&T()-x.t<12*36e5)continue;try{await q.remove().catch(function(){});await q.child('t').set(stamp);code=n;room=q}catch(e){}}
 if(!code)return msg('Δεν άνοιξε δωμάτιο','Δες αν έχει ίντερνετ η οθόνη.','Ξαναδοκίμασε',function(){location.reload()});
 if(!App.sal)ls.s('gm-room',code);GTV.init(root);common();paint();try{room.child('im').onDisconnect().remove()}catch(e){}setInterval(function(){room.child('t').set(stamp).catch(function(){})},60000)}
function join(err){document.body.className='ph';var c=code||SAL||TVNet.read(decodeURIComponent(location.hash.slice(1)))||'';
 root.className='';root.innerHTML='<form class="join"><img src="art/icon.png" alt=""><h1>Τα Συμπεθεριά</h1><label>Οι 5 αριθμοί της οθόνης<input id="jc" inputmode="numeric" maxlength="6" autocomplete="off" placeholder="12345" value="'+H(c)+'"></label><label>Πώς σε λένε;<input id="jn" maxlength="14" autocomplete="off" placeholder="π.χ. Μαρία" value="'+H(name||ls.g('tv-name')||'')+'"></label><p class="err" role="alert">'+H(err||'')+'</p><button class="gb">Μπαίνω στον γάμο</button><button type="button" class="lk" id="jt">Αυτή είναι η μεγάλη οθόνη</button></form>';
 $('jt').onclick=function(){location.href='./?r=tv'};root.querySelector('form').onsubmit=function(e){e.preventDefault();var c=TVNet.read($('jc').value),n=$('jn').value.trim().replace(/\s+/g,' '),er=root.querySelector('.err');if(c.length!==5)return er.textContent='Ο κωδικός είναι 5 αριθμοί.';if(!n)return er.textContent='Γράψε το όνομά σου.';enter(c,n)}}
async function enter(c,n){code=c;name=n.slice(0,14);document.body.className='ph';msg('Βάζουμε τα καλά μας…');
 try{await TVNet.start();uid=TVNet.uid();room=TVNet.ref('r/'+c);if(!(await room.child('t').once('value')).val()){room=null;return join('Δεν βρήκα οθόνη με αυτόν τον κωδικό.')}
  var all=(await room.child('p').once('value')).val()||{};for(var k in all)if(k!==uid&&On(all[k])&&TVNet.norm(all[k].n)===TVNet.norm(name)){room=null;return join('Υπάρχει ήδη «'+n+'». Γράψε κάτι λίγο διαφορετικό.')}}
 catch(e){room=null;return join('Δεν συνδέθηκα. Δες το ίντερνετ και ξαναδοκίμασε.')}
 ls.s('tv-name',name);ls.s('gm-in',c);if(!App.sal)history.replaceState(null,'','#'+c);GPhone.init(root);common();paint();
 room.child('t').on('value',function(s){if(s.val())return;setTimeout(function(){room.child('t').once('value').then(function(x){if(!x.val()){left=true;clearInterval(loop);msg('Η οθόνη έκλεισε το δωμάτιο','Ανοίξτε την ξανά και μπείτε με τον νέο κωδικό.','Νέος κωδικός',function(){location.href='./?r=p'})}})},4000)})}
var small=matchMedia('(pointer:coarse)').matches&&Math.min(innerWidth,innerHeight)<600,hc=SAL||TVNet.read(decodeURIComponent(location.hash.slice(1))),r=Q.get('r');
addEventListener('pageshow',function(e){if(e.persisted)location.reload()});addEventListener('hashchange',function(){var c=TVNet.read(location.hash.slice(1));if(!tv&&!App.sal&&c.length===5&&c!==code)location.reload()});
if(r==='tv'||(!r&&!hc&&!small))screen_().catch(function(e){console.error(e);msg('Δεν συνδέθηκε','Δες το ίντερνετ και ξαναφόρτωσε τη σελίδα.','Ξαναδοκίμασε',function(){location.reload()})});
else{var n=Q.get('n')||(ls.g('gm-in')===hc?ls.g('tv-name'):'');if(hc.length===5&&n)enter(hc,n);else join()}
})();
