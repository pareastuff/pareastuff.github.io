/* Πανικός στην Κουζίνα χωρίς τηλεόραση: ό,τι έδειχνε η μεγάλη οθόνη, μέσα στα κινητά.
   Φορτώνει μόνο από το kinita.html, πριν από το phone.js. Οι κανόνες και η σύνδεση μένουν ίδια. */
(function(R){
var D=KD,A=KA,E=KE,$=function(i){return document.getElementById(i)},H=function(s){return KApp.H(s)},pick=function(a){return a[Math.floor(Math.random()*a.length)]};
var cache={},foc=0,man=0,big=0,evL=-1,sayT=0,pn=0,din={u:0};
var raw=function(c){return c.split('.')},gen=function(t){return'σκέτ'+['ος','η','ο','α'][D.ING[t].g]};
/* ένα υλικό της παραγγελίας: τι είναι και από ποια πόστα περνάει με τη σειρά */
var comp=function(c,ok,full){var p=raw(c),o=p[1]?p[1].split(''):[];return'<div class="nc'+(ok?' ok':'')+'">'+A.it(p[0],full?p[1]:'')+(full?'<b>'+D.ING[p[0]].n+'</b>':'')+'<span>'+(ok?'<i>✓</i>':o.length?o.map(function(x){return A.ic(x)}).join(''):'<em>'+gen(p[0])+'</em>')+'</span></div>'};
var pat=function(o,g){return Math.max(0,Math.min(1,(o.end-g)/(o.end-o.t0)))};
var link=function(){return location.origin+location.pathname+'#'+KApp.code};
/* ---------- η βραδιά: χάος, στόχος, παραγγελίες ---------- */
function night(S,g){var b=$('nbar');if(!b||!S||!S.O)return;if(!b.onclick)b.onclick=tap;
 var X=KApp.X,opp='';if(X.duo){var o=X.K[1-S.dk];opp=' · Απέναντι '+o.ok}
 var inf=S.reh===1?'Πρόβα, δεν μετράει':'<b>'+S.ok+'</b> '+(S.ok===1?'πιάτο':'πιάτα')+(S.duo?opp:(S.goal||[]).map(function(x){return'<span class="'+(S.ok>=x?'on':'')+'">'+A.star(S.ok>=x)+x+'</span>'}).join(''))+(S.run>1?' · Σερί '+S.run:'');
 put('ninf',din.u>Date.now()?'<b class="din">'+din.t+'</b>':inf);var ch=$('nch');if(ch){ch.style.width=S.ch+'%';ch.className=S.ch>=75?'c3':S.ch>=50?'c2':S.ch>=25?'c1':'';put('ncht',S.reh===1?'':'Χάος '+Math.round(S.ch))}
 var T=S.tr,dark=T&&g>=T.t0&&T.k==='revma',L=S.O.slice().sort(function(a,b){return a.i-b.i});
 if(man&&!L.some(function(o){return o.i===man}))man=0;
 /* μπροστά μένει η πιο βιαστική που θέλει ακόμα κάτι, εκτός αν διαλέξεις άλλη */
 var F=L.filter(function(o){return o.i===man})[0]||L.filter(function(o){return o.i===foc&&o.h.indexOf(0)>=0&&pat(o,g)>.15})[0]||L.slice().sort(function(a,b){return(b.h.indexOf(0)>=0)-(a.h.indexOf(0)>=0)||a.end-b.end})[0];foc=F?F.i:0;
 if(big&&(dark||!L.some(function(o){return o.i===big})))big=0;
 var h=dark?'<div class="ndk">Σκοτάδι! Θυμάστε τι παρήγγειλαν;</div>':!L.length?'<div class="ndk em">Περιμένουμε παραγγελία…</div>':L.map(function(o){var C=E.comps(o),n=o.h.filter(Boolean).length,cu=o.k&&D.CU[o.k],on=o.i===foc;
  return'<button class="nt_'+(on?' on':'')+(o.big?' fin':'')+(C.length>5?' mny':'')+(T&&T.k==='pethera'&&T.o===o.i?' chg':'')+'" data-t="'+o.i+'" aria-label="Τραπέζι '+o.i+': '+D.DISH[o.d].n+'"'+(cu?' style="--cu:'+cu.c+'"':'')+'><em>'+o.i+'</em>'+(on?'<div class="nh"><b>'+D.DISH[o.d].n+'</b>'+(cu?'<small>'+cu.n+'</small>':o.big?'<small class="f">ΦΙΝΑΛΕ</small>':'')+'</div><div class="ncs">'+C.map(function(c,j){return comp(c,o.h[j])}).join('')+'</div>':A.dish(o.d)+'<small>'+n+'/'+C.length+'</small>')+'<u><i></i></u></button>'}).join('');
 if(put('ntk',h))cache.bars=null;if(!dark)L.forEach(function(o){var e=document.querySelector('[data-t="'+o.i+'"]');if(!e)return;var p=pat(o,g);e.querySelector('u i').style.width=p*100+'%';e.classList.toggle('mad',p<.2);e.classList.toggle('mid',p>=.2&&p<.5)});
 var B=L.filter(function(o){return o.i===big})[0];put('nbig',B?'<div class="nb_"><h2>Τραπέζι '+B.i+': '+D.DISH[B.d].n+'</h2>'+(B.k?'<p><b>'+D.CU[B.k].n+'.</b> '+D.CU[B.k].d+'.</p>':'')+'<div>'+E.comps(B).map(function(c,j){return comp(c,B.h[j],1)}).join('')+'</div><p class="c">Πάτα για να κλείσει</p></div>':'');
 var s=Math.ceil((E.len(S)-g)/1000);if(KApp.host)KSnd.music(!S.pau&&g>0,1+S.ch/130+(s<30?.25:0))}
function put(id,h){var e=$(id);if(!e)return false;if(e._h===h)return false;e._h=h;e.innerHTML=h;return true}
function tap(e){if(e.target.closest('#nbig')){big=0;return}var b=e.target.closest('[data-t]');if(!b)return;var i=+b.dataset.t;KSnd.play('tap');if(i===foc)big=big===i?0:i;else{man=i;big=0;clearTimeout(tap.t);/* μετά από λίγο ξαναδιαλέγει μόνο του */tap.t=setTimeout(function(){man=0},9000)}}
/* ---------- ο Μάστρο-Θωμάς φωνάζει. Ήχους για όλους βγάζει μόνο το κινητό του αρχηγού ---------- */
function say(t,ms){var e=$('nsay');if(!e){e=document.createElement('div');e.id='nsay';e.setAttribute('aria-live','polite');document.body.appendChild(e)}e.innerHTML='<b>Μάστρο-Θωμάς</b>'+H(t);e.className='on'+(pn==='night'?'':' lo');clearTimeout(sayT);sayT=setTimeout(function(){e.className=e.className.replace('on','')},ms||3000)}
var ln=function(k,n){return pick(D.SAY[k]).replace('#',n)},snd=function(k,a){if(KApp.host)KSnd.play(k,a)};
function hear(S){var ph=S?S.ph:'';if(ph!=='night'){if(pn==='night'){KSnd.music(0);man=big=foc=0;var s=$('nsay');if(s)s.className='lo'}if(ph==='vote'||ph==='end'){var z=$('nsay');if(z&&pn==='res')z.className='lo'}if(ph==='res'&&pn==='night'&&!S.duo)setTimeout(function(){say(S.fall&&!S.stars[S.stars.length-1]?pick([].concat(D.SAY.fall)):pick([].concat(D.SAY.res[S.stars[S.stars.length-1]])),6000)},700)}pn=ph;
 if(!S||!S.ev)return;if(evL<0||S.en<evL){evL=S.en;return}
 S.ev.forEach(function(e){if(e[0]<=evL)return;var k=e[1],a=e[2],b=e[3],o=S.O.filter(function(o){return o.i===a})[0];
  if(k==='start')say(pick(D.SAY.start),3600);if(k==='reh')say(pick(D.SAY.reh||D.SAY.start),3600);
  if(k==='order'){snd('order');if(o&&o.k)say(pick(D.CU[o.k].s).replace('#',a),3600)}
  if(k==='serve'){snd('bell');din={u:Date.now()+1700,t:'ΝΤΙΝ!'+(S.reh===1?'':' +'+b+' €')}}
  if(k==='lost'){snd('lost');say(ln('lost',a))}if(k==='krino'){snd('lost');say(ln('kri',a),3800)}if(k==='chg'){snd('order');say(ln('chg',a),3800)}
  if(k==='wrong')say(ln('wrong',a),2400);if(k==='run'){snd('star',1);say('Σερί '+a+'! Το χάος πέφτει.',2600)}if(k==='mt')say(pick(D.SAY.mt));
  if(k==='out'){snd('alarm');say(pick(D.SAY.out),5000)}if(k==='fin'){snd('alarm');say(D.RS[S.rs].fs,6000)}if(k==='finok'){snd('win');say(pick(D.SAY.fin),7000)}
  if(k==='buy'){snd('bell');say('Πήραμε: '+D.UP[a].n+'! Με απόδειξη!')}if(k==='tr')say(pick(D.TR[a].s),3800);if(k==='trok'||k==='trno'){var t=k==='trok'?D.TR[a].ok:D.TR[a].no||D.TR[a].ok;if(t)say(t)}
  if(k==='gone'&&S.P[a])say('Έφυγε '+S.P[a].n+'! Οι σταθμοί μοιράστηκαν!');if(k==='back'&&S.P[a])say('Γύρισε '+S.P[a].n+'! Πάρε πίσω το πόστο σου!')});evL=S.en}
/* ---------- πριν και μετά ---------- */
function lobby(page,top,L,has,opts){var h=KApp.host;page('<div class="pg">'+top('Πανικός στην Κουζίνα')+'<div class="card nlb"><h2>'+(h?L.length<2?'Φώναξε τους μάγειρες':'Είστε όλοι μέσα;':'Είσαι μέσα!')+'</h2><p>'+(h?'Σκανάρουν το τετράγωνο, ή μπαίνουν με τον κωδικό.':has?H(KApp.lead())+' ξεκινάει το παιχνίδι.':'Κάποιος πρέπει να γίνει αρχηγός.')+'</p><div class="nq">'+(KApp.code?tvQR(link()):'')+'<div><small>Κωδικός</small><b>'+KApp.code+'</b><button class="mini" id="nshr">Στείλε σύνδεσμο</button></div></div><div class="nms">'+L.map(function(p){return'<span>'+H(p.n)+'</span>'}).join('')+'</div>'+(h?'<p>Παίζουν 2 ως 6. Το κινητό σου κρατάει το παιχνίδι, μην το κλειδώσεις.</p>'+opts+'<button class="big" data-c="start"'+(L.length<2?' disabled':'')+'>'+(L.length<2?'Θέλει τουλάχιστον 2':'Ανοίγουμε!')+'</button>':has?'':'<button class="big" data-c="take">Εγώ!</button>')+'</div>'+(h?'':'<button class="lk" data-c="name">Άλλαξε όνομα</button>')+'</div>','gin');
 var b=$('nshr');if(b)b.onclick=function(){var u=link(),t='Πανικός στην Κουζίνα: έλα να μαγειρέψουμε!';if(navigator.share)navigator.share({title:'Πανικός στην Κουζίνα',text:t,url:u}).catch(function(){});else if(navigator.clipboard)navigator.clipboard.writeText(u).then(function(){b.textContent='Αντιγράφηκε!'},function(){b.textContent=u});else b.textContent=u}}
function menu(S){return'<div class="card"><h2>Απόψε σερβίρετε</h2>'+(S.n===4?'<p class="nt">Στο τέλος έχει φινάλε: '+D.DISH[D.RS[S.rs].f].n+', ένα πιάτο για όλους μαζί!</p>':'')+S.menu.map(function(d,i){return'<div class="nmn">'+A.dish(d)+'<div><b>'+D.DISH[d].n+(S.mo&&i>=S.mo?' <i>ΝΕΟ</i>':'')+'</b><div>'+D.DISH[d].c.map(function(c){return comp(c,0,1)}).join('')+'</div></div></div>'}).join('')+'<h2>Ποιος έχει τι</h2>'+S.P.map(function(p,i){return p.on?'<p class="nwh"><span class="tag" style="background:'+D.COL[i]+'">'+A.emb(i)+'<b>'+H(p.n)+'</b></span>'+p.st.map(function(k){return A.ic(k)}).join('')+'</p>':''}).join('')+'</div>'}
function awards(S,me){return'<div class="card"><h2>Τα βραβεία της κουζίνας</h2>'+S.P.map(function(p,i){var a=S.aw&&S.aw[i];if(!a||i===me)return'';var w=(a[0]==='a'?D.AW:D.AW2)[a[1]];return'<div class="naw">'+A.ic(w.i)+'<div><b>'+H(p.n)+': '+w.n+'</b><p>'+w.d.replace('#',a[2])+'</p></div></div>'}).join('')+'</div>'}
/* πρώτη οθόνη: ανοίγω ή μπαίνω */
/* μήνυμα για όποιον ανοίγει τον σκέτο σύνδεσμο. Όποιος ήρθε με QR (κωδικός στη διεύθυνση) σημειώνεται και δεν το βλέπει ποτέ, ούτε όταν κλείσει η κουζίνα */
function love(c,err){var g=function(s,k,v){try{if(v===undefined)return s.getItem(k);s.setItem(k,v)}catch(e){}return null};if(c){if(!err)g(localStorage,'kz-guest','1');return}if(err||g(localStorage,'kz-guest')||g(sessionStorage,'kz-love'))return;g(sessionStorage,'kz-love','1');
 var d=document.createElement('button');d.id='nlove';d.innerHTML='<svg viewBox="0 0 100 92" aria-hidden="true"><path d="M50 88C18 64 4 46 4 28C4 13 15 4 27 4C37 4 45 9 50 19C55 9 63 4 73 4C85 4 96 13 96 28C96 46 82 64 50 88Z" fill="#e0304e" stroke="#7a0f26" stroke-width="5" stroke-linejoin="round"/><path d="M19 30Q20 19 30 17" stroke="#fff" stroke-width="6" stroke-linecap="round" fill="none" opacity=".8"/></svg><b>σ\' αγαπώ ματάκια μου</b><small>Πάτα για να μαγειρέψουμε</small>';d.onclick=function(){d.remove()};document.body.appendChild(d);d.focus()}
function join(root,o){root.className='';var c=o.code;love(c,o.err);root.innerHTML='<form class="join"><h1>Πανικός στην Κουζίνα</h1><p class="njt">Χωρίς τηλεόραση. Χρειάζεστε μόνο τα κινητά σας.</p><label>Πώς σε λένε;<input id="jn" maxlength="18" autocomplete="off" placeholder="π.χ. Μαρία" value="'+H(o.name)+'"></label><label id="jl"'+(c?'':' hidden')+'>Ο κωδικός της κουζίνας<input id="jc" inputmode="numeric" maxlength="6" autocomplete="off" placeholder="12345" value="'+H(c)+'"></label><p class="err" role="alert">'+H(o.err||'')+'</p><button class="big" id="j1">'+(c?'Μπαίνω στην κουζίνα':'Ανοίγω κουζίνα')+'</button><button type="button" class="big alt" id="j2">'+(c?'Ανοίγω δική μου':'Έχω κωδικό')+'</button></form>';
 var has=!!c,nm=function(){var n=$('jn').value.trim().replace(/\s+/g,' ');if(!n){root.querySelector('.err').textContent='Γράψε το όνομά σου.';$('jn').focus()}return n},set=function(){$('jl').hidden=!has;$('j1').textContent=has?'Μπαίνω στην κουζίνα':'Ανοίγω κουζίνα';$('j2').textContent=has?'Ανοίγω δική μου':'Έχω κωδικό';root.querySelector('.err').textContent=''};
 $('j2').onclick=function(){has=!has;set();if(has)$('jc').focus()};root.querySelector('form').onsubmit=function(e){e.preventDefault();var n=nm();if(!n)return;if(!has)return o.open(n);var k=TVNet.read($('jc').value);if(k.length!==5)return root.querySelector('.err').textContent='Ο κωδικός είναι 5 αριθμοί.';o.enter(k,n)}}
R.KNT={night:night,hear:hear,lobby:lobby,menu:menu,awards:awards,join:join,
 bar:'<div id="nbar"><div class="nin"><span id="ninf"></span><div class="nchm"><i id="nch"></i><b id="ncht"></b></div></div><div id="ntk"></div><div id="nbig"></div></div>',
 /* ποιος έχει τι, πάνω στο όνομά του */
 has:function(p){return'<i class="nst">'+p.st.map(function(k){return A.ic(k)}).join('')+'</i>'},
 why:function(X,T,V){return X.m!=='see'?'':'<p>'+X.d+(T.k==='vardia'&&V.P[T.a]?' '+H(V.P[T.a].n)+' και '+H(V.P[T.b].n)+'.':'')+'</p>'}};
})(window);
