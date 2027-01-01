/* Πανικός στην Κουζίνα: το κινητό του παίκτη. */
(function(R){
var E=KE,D=KD,A=KA,App,H,root,cache={},ph='',tab='',W={},sel=0,drag=null,tst=0,raf=0,cloud=0,mashN=0,mashT=0,trI=0,trL=null,evSeen=-1,pr=null,flash={};
var $=function(i){return document.getElementById(i)},snd=function(k,a){KSnd.play(k,a)},buzz=function(n){KSnd.buzz(n)};
var learned=function(){try{return JSON.parse(localStorage.getItem('kz-ok'))||{}}catch(e){return{}}};
var set=function(id,h){var e=$(id);if(e&&cache[id]!==h){cache[id]=h;e.innerHTML=h}return e};
function toast(t){var e=$('toast');e.textContent=t;e.className='on';clearTimeout(tst);tst=setTimeout(function(){e.className=''},1900)}
var chip=function(i,x){var p=App.S.P[i];return'<span class="tag" style="background:'+D.COL[i]+'">'+A.emb(i)+'<b>'+H(p?p.n:'')+'</b>'+(x||'')+'</span>'};
var opN=function(k){var S=App.S,r=S&&D.RS[S.rs];return r&&r.nm&&r.nm[k]||D.OPS[k].n};
var lab=function(t,s){if(s==='x')return'κάρβουνο';var o=D.OPS[s.slice(-1)];return o&&o.a?o.a[D.ING[t].g]:''};
/* ---------- οι κινήσεις των σταθμών, ίδιες στο παιχνίδι και στη δοκιμή ---------- */
var need=function(op,pr){var S=App.S,up=function(u){return S&&!pr&&E.has(S,u)};var h=up('heria')?.55:1;return op==='k'?up('maxairi')?5:10:op==='b'?up('koutala')?1.7:3:op==='g'?2:op==='w'?Math.round(5*h):op==='m'?Math.round(12*h):op==='d'?h<1?4:6:op==='z'||op==='o'?(op==='z'?1100:1000)*h:0};
/* βούλες του στολίσματος, σε ποσοστά */
var DOT=[[22,24],[74,18],[50,48],[18,72],[80,70],[50,86]];
/* η βελόνα της σχάρας πάει κι έρχεται */
var NDL=function(){var x=(performance.now()/1150)%2;return x>1?2-x:x};var gz=function(pr){return!pr&&App.S&&E.has(App.S,'skara')?[.3,.7]:[.38,.62]};
var zone=function(pr){return!pr&&App.S&&E.has(App.S,'tigani')?[.5,.86]:[.6,.84]};
var TM=['f','a','q'],OV=function(pr,op){var o=D.OPS[op||'f'].ov;return(op||'f')==='f'&&!pr&&App.S&&E.has(App.S,'fournos')?[4500,10500,13500]:o};
function work(op,w,pr){var n=w&&D.ING[w.t].n;
 if(op==='k')return w?'<div class="kop" data-g="k"><div class="board"></div><div class="big_i">'+A.it(w.t,w.s)+'</div>'+A.ic('knife','kn')+'<div class="pb"><i id="wp"></i></div><p class="how">Πάτα γρήγορα!</p></div>':empty('k');
 if(op==='t'){var z=zone(pr);return w?'<div class="tig" data-g="t"><div class="pan"><div class="big_i">'+A.it(w.t,w.s)+'</div></div><div class="ga"><u style="left:'+z[0]*100+'%;width:'+(z[1]-z[0])*100+'%"></u><i id="wp"></i></div><p class="how">Κράτα πατημένο, άφησε στο πράσινο</p></div>':empty('t')}
 var bi=w&&'<div class="big_i">'+A.it(w.t,w.s)+'</div>',pb='<div class="pb"><i id="wp"></i></div>',hw='<p class="how">'+D.OPS[op].how+'</p>';
 if(op==='g'){var z=gz(pr);return w?'<div class="tig gri" data-g="g"><div class="pan">'+bi+'</div><div class="ga"><u style="left:'+z[0]*100+'%;width:'+(z[1]-z[0])*100+'%"></u><em id="ndl"></em></div><p class="how">'+(w.n?'Γύρισε! Άλλη μία στο πράσινο':'Πάτα όταν η βελόνα είναι στο πράσινο')+'</p></div>':empty('g')}
 if(op==='w')return w?'<div class="kop wra" data-g="w"><div class="board"></div>'+bi+'<div class="arr">⬆</div>'+pb+hw+'</div>':empty('w');
 if(op==='z')return w?'<div class="kop pla" data-g="z"><div class="board"></div>'+bi+'<div class="pin_" id="wsp">'+A.ic('z')+'</div>'+pb+hw+'</div>':empty('z');
 if(op==='o')return w?'<div class="tig wok" data-g="o"><div class="pan" id="wsp">'+bi+'</div>'+pb+hw+'</div>':empty('o');
 if(op==='m')return w?'<div class="mix" data-g="m"><span data-h="0" class="'+((w.n||0)%2?'':'nx')+'">◀</span><div>'+bi+pb+'</div><span data-h="1" class="'+((w.n||0)%2?'nx':'')+'">▶</span></div>':empty('m');
 if(op==='d')return w?'<div class="kop dec" data-g="d">'+bi+DOT.slice(0,need('d',pr)).map(function(d,i){return'<i class="dt'+(w.h&&w.h[i]?' on':'')+'" style="left:'+d[0]+'%;top:'+d[1]+'%"></i>'}).join('')+'</div>':empty('d');
 if(op==='b')return w?'<div class="kat" data-g="b"><div class="potr"><div class="big_i">'+A.it(w.t,w.s)+'</div><div class="spoon" id="wsp"></div></div><div class="pb"><i id="wp"></i></div><p class="how">Γύρνα το δάχτυλο γύρω γύρω</p></div>':empty('b')}
function oven(op,L,pr){var o=OV(pr,op),m=o[2];return'<div class="fou o_'+op+'">'+L.map(function(w,i){return w?'<button class="ovs" data-ov="'+op+i+'">'+'<span class="big_i">'+A.it(w.t,w.s)+'</span><span class="ga"><u style="left:'+o[0]/m*100+'%;width:'+(o[1]-o[0])/m*100+'%"></u><i id="ov'+op+i+'"></i></span><b>Βγάλ’ το</b></button>':'<div class="ovs em" data-to="w"><span>'+A.ic(op)+'</span><b>Άδεια θέση</b></div>'}).join('')+'</div>'}
var empty=function(op){return'<div class="emp">'+A.ic(op)+'<p>Σύρε εδώ ένα υλικό</p><small>'+D.OPS[op].how+'</small></div>'};
/* gesture: κρατάει τη δουλειά που γίνεται με το δάχτυλο. done(ok) όταν τελειώσει */
var hold=0,ang=null;
function gDown(op,w,e,done,pr){if(op==='k'){w.n=(w.n||0)+1;snd('chop');buzz(12);var k=document.querySelector('.kn');if(k){k.classList.remove('hit');void k.getBoundingClientRect();k.classList.add('hit')}prog(w.n/need('k',pr));if(w.n>=need('k',pr))done(1)}
 if(op==='t'){hold={w:w,t:performance.now(),d:done,pr:pr,s:0};var g=document.querySelector('.tig');if(g)g.classList.add('on')}
 if(op==='b')ang={w:w,d:done,a:null,pr:pr,el:document.querySelector('.potr')};
 if(op==='g'){var x=NDL(),q=gz(pr);if(x>=q[0]&&x<=q[1]){w.n=(w.n||0)+1;snd('sizz');buzz(25);var gr=document.querySelector('.gri .big_i');if(gr)gr.style.transform='scaleY('+(w.n%2?-1:1)+')';if(w.n>=2)done(1);else{var hh=document.querySelector('.gri .how');if(hh)hh.textContent='Γύρισε! Άλλη μία στο πράσινο'}}else{w.m=(w.m||0)+1;snd('no');buzz([30,30,30]);if(w.m>=3)done(0);else toast(w.m===1?'Λάθος στιγμή! Περίμενε το πράσινο.':'Πρόσεχε, με άλλο ένα λάθος καίγεται!')}}
 if(op==='m'){var b=e.target.closest('[data-h]'),h=b?+b.dataset.h:e.clientX>innerWidth/2?1:0;if(h===(w.n||0)%2){w.n=(w.n||0)+1;snd('chop');buzz(10);prog(w.n/need('m',pr));[].forEach.call(document.querySelectorAll('.mix [data-h]'),function(s){s.className=+s.dataset.h===w.n%2?'nx':''});if(w.n>=need('m',pr))done(1)}}
 if(/^[wzod]$/.test(op)){ges={op:op,w:w,d:done,pr:pr,x:e.clientX,y:e.clientY,y0:e.clientY};if(op==='d')dots(e)}}
/* σύρσιμο: τύλιγμα προς τα πάνω, πλάστης δεξιά αριστερά, γουόκ πάνω κάτω, στόλισμα από όλες τις βούλες */
var ges=null;
function dots(e){var w=ges.w;w.h=w.h||{};[].forEach.call(document.querySelectorAll('.dec .dt'),function(d,i){var r=d.getBoundingClientRect(),dx=e.clientX-r.left-r.width/2,dy=e.clientY-r.top-r.height/2;if(!w.h[i]&&dx*dx+dy*dy<1500){w.h[i]=1;d.classList.add('on');snd('tap');buzz(10)}});w.n=Object.keys(w.h).length;if(w.n>=need('d',ges.pr)){var f=ges.d;ges=null;f(1)}}
function gesMove(e){var g=ges,w=g.w,n=need(g.op,g.pr),p=$('wsp');if(g.op==='d')return dots(e);
 if(g.op==='w'){if(e.clientY>g.y0)g.y0=e.clientY;if(g.y0-e.clientY>55){g.y0=e.clientY;w.n=(w.n||0)+1;snd('tap');buzz(12)}}
 if(g.op==='z'){w.n=(w.n||0)+Math.abs(e.clientX-g.x);if(p)p.style.transform='translateX('+Math.max(-60,Math.min(60,e.clientX-innerWidth/2))+'px)'}
 if(g.op==='o'){w.n=(w.n||0)+Math.abs(e.clientY-g.y);if(p)p.style.transform='translateY('+Math.max(-26,Math.min(26,(e.clientY-g.y0)/2))+'px)';if(Math.abs(e.clientY-g.y)>14&&Math.random()<.2)snd('sizz')}
 g.x=e.clientX;g.y=e.clientY;prog((w.n||0)/n);if((w.n||0)>=n){var f=g.d;ges=null;f(1)}}
function gMove(e){if(!ang||!ang.el)return;var r=ang.el.getBoundingClientRect(),x=e.clientX-r.left-r.width/2,y=e.clientY-r.top-r.height/2;if(Math.abs(x)+Math.abs(y)<16)return;var a=Math.atan2(y,x);if(ang.a!=null){var d=a-ang.a;if(d>Math.PI)d-=6.2832;if(d<-Math.PI)d+=6.2832;if(Math.abs(d)<1.4)ang.w.n=(ang.w.n||0)+Math.abs(d)/6.2832}ang.a=a;var s=$('wsp');if(s)s.style.transform='rotate('+(a*57.3)+'deg)';prog((ang.w.n||0)/need('b',ang.pr));if(ang.w.n>=need('b',ang.pr)){var f=ang.d;ang=null;f(1)}}
function gUp(){ang=null;ges=null;if(hold){var h=hold,p=h.p||0,z=zone(h.pr);hold=0;var g=document.querySelector('.tig');if(g)g.classList.remove('on');if(p>=z[0]&&p<=z[1])h.d(1);else if(p>z[1])h.d(0);else{prog(0);toast('Νωρίς! Θέλει κι άλλο.')}}}
var prog=function(p){var e=$('wp');if(e)e.style.width=Math.min(100,p*100)+'%'};
var frT=0;
function frame(){raf=requestAnimationFrame(frame);var t=performance.now(),dt=t-frT;frT=t;
 /* στην παύση ο φούρνος δεν καίει */
 if(ph==='night'&&App.S&&App.S.pau)TM.forEach(function(k){if(W[k])W[k].forEach(function(w){if(w)w.t0+=dt})});
 var nd=$('ndl');if(nd)nd.style.left=NDL()*100+'%';
 if(hold){hold.p=(t-hold.t)/2600;prog(hold.p);if(t-hold.s>170){hold.s=t;snd('sizz')}if(hold.p>=1){var h=hold;hold=0;h.d(0)}}
 TM.forEach(function(op){var L=pr?pr.op===op?pr.L:null:W[op],o=OV(pr,op);if(L)L.forEach(function(w,i){if(!w)return;var p=(t-w.t0)/o[2],e=$('ov'+op+i);if(e)e.style.width=Math.min(100,p*100)+'%';if(!w.b&&t-w.t0>o[0]){w.b=1;snd('ok');buzz(40)}if(!w.b2&&t-w.t0>o[1]-900){w.b2=1;snd('alarm');buzz([60,40,60])}if(p>=1)ovenOut(op,i,1)})});
 clock()}
function ovenOut(op,i,auto){var L=pr&&pr.op===op?pr.L:W[op],w=L&&L[i];if(!w)return;var o=OV(pr,op),d=performance.now()-w.t0;if(d<o[0])return toast('Ωμό ακόμα. Περίμενε το πράσινο.');var ok=d<=o[1]?1:0;if(auto)ok=0;L[i]=null;if(pr){prDone(ok);return}commit(op,w,ok)}
function clock(){if(ph!=='night')return;var S=App.S,g=App.g(),e=$('kt');if(!e||!S)return;var s=Math.max(0,Math.ceil((E.len(S)-g)/1000)),t=Math.floor(s/60)+':'+('0'+s%60).slice(-2);if(e.textContent!==t){e.textContent=t;e.className=s<=20?'hot':''}
 var c=$('cnt');if(c){var n=g<0?Math.ceil(-g/1000):0;if(c.dataset.n!==''+n){c.dataset.n=n;c.hidden=!n;c.firstChild.textContent=n;if(n)snd('tap')}}}
/* ---------- παιχνίδι ---------- */
function commit(op,w,ok){if(TM.indexOf(op)<0)W[op]=null;App.send({k:'pr',i:w.i,o:op,v:ok});flash[w.i]=ok?'good':'bad';setTimeout(function(){delete flash[w.i];kitchen()},600);snd(ok?'ok':'burnt');buzz(ok?30:[80,40,120]);if(!ok)toast('Κάηκε! Πέταξέ το στον κάδο.');kitchen()}
var busy=function(id){for(var k in W){if(TM.indexOf(k)>=0){if(W[k]&&W[k].some(function(w){return w&&w.i===id}))return k}else if(W[k]&&W[k].i===id)return k}return''};
var mine=function(id){var V=App.view(),r=null;V.I.forEach(function(x){if(x[0]===id&&x[3]===App.me)r=x});return r};
var blocked=function(op){var T=App.S.tr;return T&&(T.k==='fotia'&&op==='t'?'Φωτιά! Περίμενε να τη σβήσουν οι άλλοι':T.k==='vrysi'&&op==='b'?'Δεν έχει νερό! Κλείστε πρώτα τη βάνα':'')};
function load(op,id){var x=mine(id);if(!x)return;var b=blocked(op);if(b)return toast(b+'.');if(!E.can(x[1],x[2],op)){snd('no');return toast(x[2]==='x'?'Αυτό είναι κάρβουνο. Στον κάδο!':D.OPS[op].no+(x[2].slice(-1)===op?' άλλο':'')+'.')}
 var w={i:id,t:x[1],s:x[2],n:0};if(TM.indexOf(op)>=0){if(!W[op]){W[op]=[];for(var q=0;q<D.OPS[op].slots;q++)W[op].push(null)}var j=W[op].indexOf(null);if(j<0)return toast('Δεν χωράει άλλο εκεί.');w.t0=performance.now();W[op][j]=w}else{if(W[op])return toast('Έχει ήδη κάτι εκεί.');W[op]=w}snd('tap');tab=op;kitchen()}
function drop(id,to){var x=mine(id),me=App.me,V=App.view();if(!x||busy(id))return;var k=to[0],v=to.slice(1);sel=0;
 if(k==='p'){v=+v;if(!V.P[v].on)return toast('Λείπει τώρα.');if(E.bench(V,v).length>=E.cap(V)){snd('no');return toast('Γεμάτος ο πάγκος: '+V.P[v].n)}App.send({k:'ps',i:id,p:v});snd('go');buzz(15);fly(v)}
 else if(k==='b'){App.send({k:'bn',i:id});snd('burnt')}
 else if(k==='s'){if(v==='s'){tab='s';sel=id;kitchen();return}load(v,id)}
 else if(k==='w'){if(tab==='s')toast('Διάλεξε σε ποιο τραπέζι πάει.');else load(tab,id)}
 else if(k==='o'){v=+v;var o=V.O.filter(function(o){return o.i===v})[0],ok=o&&E.comps(o).some(function(c,j){return!o.h[j]&&c===x[1]+'.'+x[2]});App.send({k:'pl',i:id,o:v});if(ok){snd('ok');buzz(20)}else{snd('no');buzz([40,40,40]);toast(x[2]==='x'?'Κάρβουνο δεν σερβίρουμε!':'Δεν το θέλει έτσι το τραπέζι '+v+'. Νευρίασε λίγο.')}}
 kitchen()}
function fly(p){var e=document.querySelector('[data-to="p'+p+'"]');if(e){e.classList.remove('hop');void e.offsetWidth;e.classList.add('hop')}}
/* φωτάκι: τι είναι πιο βιαστικό για μένα */
var hn=null,HN=function(to){return hn&&hn.to===to?' hn':''};
function hintUp(V){if(drag)return;var S=App.S,l=E.lv(S).help;hn=(l||S.reh===1)&&!S.tr?E.hint(V,App.me,function(id){return!!busy(id)},App.g(),l===1&&S.reh!==1):null}
function kitchen(){if(ph!=='night'||!$('mates'))return;var V=App.view(),me=App.me,P=V.P[me];if(!P)return;
 /* ό,τι έφυγε από τα χέρια μου δεν μένει στον σταθμό */
 Object.keys(W).forEach(function(k){var f=function(w){if(!w)return null;var x=mine(w.i);return x&&x[2]===w.s&&P.st.indexOf(k)>=0?w:null};if(TM.indexOf(k)>=0){if(W[k])W[k]=W[k].map(f)}else W[k]=f(W[k])});
 if(P.st.indexOf(tab)<0)tab=P.st[0]||'';if(sel&&!mine(sel))sel=0;
 hintUp(V);var mt=$('mtb');if(mt)mt.hidden=!(E.lv(App.S).help&&!V.mt&&App.S.reh!==1&&V.O.length);
 set('mates',V.P.map(function(p,i){return i===me?'':'<button class="mate'+(p.on?'':' off')+(sel?' hot':'')+HN('p'+i)+'" data-to="p'+i+'" style="background:'+D.COL[i]+'">'+A.emb(i)+'<b>'+H(p.n)+'</b></button>'}).join('')+'<button class="mate bin'+(sel?' hot':'')+HN('b')+'" data-to="b">'+A.ic('bin')+'<b>Κάδος</b></button>');
 $('mates').className=V.P.length>4?'two':'';var many=P.st.length>1;$('tabs').hidden=!many;
 set('tabs',P.st.map(function(k){var n=TM.indexOf(k)>=0?(W[k]||[]).filter(Boolean).length:W[k]?1:k==='s'?V.O.filter(function(o){return o.h.indexOf(0)<0}).length:0,s=sel&&mine(sel),can=s&&k!=='s'&&E.can(s[1],s[2],k);return'<button class="tab'+(k===tab?' on':'')+(can?' hot':'')+(HN('s'+k)||k==='s'&&hn&&/^[ov]/.test(hn.to)&&tab!=='s'?' hn':'')+'" data-to="s'+k+'">'+A.ic(k)+'<b>'+opN(k)+'</b>'+(n?'<i>'+n+'</i>':'')+'</button>'}).join(''));
 var w='',b=blocked(tab);if(!tab)w='<div class="emp"><p>Δεν έχεις σταθμό τώρα. Μοίραζε υλικά!</p></div>';else if(b)w='<div class="emp bl">'+A.ic(tab==='t'?'fire':'valve')+'<p>'+b+'!</p></div>';
 else if(tab==='s')w=V.O.length?'<div class="pls n'+Math.min(4,V.O.length)+'">'+V.O.map(function(o){var full=o.h.indexOf(0)<0,C=E.comps(o);return full?'<button class="plt full'+HN('v'+o.i)+'" data-sv="'+o.i+'"><em>'+o.i+'</em>'+A.ic('bell','bl_')+'<b>ΝΤΙΝ!</b></button>':'<button class="plt'+(sel?' hot':'')+HN('o'+o.i)+'" data-to="o'+o.i+'"><em>'+o.i+'</em><span class="in">'+C.map(function(c,j){return'<u>'+(o.h[j]?A.it(c.split('.')[0],c.split('.')[1]):'')+'</u>'}).join('')+'</span></button>'}).join('')+'</div>':'<div class="emp">'+A.ic('s')+'<p>Δεν έχει πιάτα ακόμα</p><small>'+D.OPS.s.how+'</small></div>';
 else if(TM.indexOf(tab)>=0)w=oven(tab,W[tab]||new Array(D.OPS[tab].slots).fill(null));else w=work(tab,W[tab]);
 var ck=tab+'|'+w;if(cache.work!==ck){cache.work=ck;var we=$('work');we.innerHTML='<h3>'+(many||!tab?'':opN(tab))+'</h3>'+w;we.className='st_'+tab;if(W[tab]&&W[tab].n)prog(W[tab].n/need(tab))}
 $('work').classList.toggle('hot',!!sel&&tab!=='s');$('work').classList.toggle('hn',tab!=='s'&&!!HN('s'+tab)&&!W[tab]);
 var B=E.bench(V,me),cap=E.cap(V),h='';for(var i=0;i<Math.max(cap,B.length);i++){var x=B[i];if(!x){h+='<span class="slot"></span>';continue}var bz=busy(x[0]);h+='<button class="slot it'+(x[0]===sel?' sel':'')+(hn&&hn.it===x[0]?' hn':'')+(bz?' bz':'')+(flash[x[0]]?' '+flash[x[0]]:'')+'" data-it="'+x[0]+'">'+A.it(x[1],x[2])+'<span><b>'+D.ING[x[1]].n+'</b><small>'+(bz?opN(bz):lab(x[1],x[2])||(x[4]!==me&&V.P[x[4]]?'από '+H(V.P[x[4]].n):'σκέτ'+['ος','η','ο','α'][D.ING[x[1]].g]))+'</small></span></button>'}
 set('bench',h);set('crates',P.cr.map(function(t){return'<button class="crate'+(hn&&hn.cr===t?' hn':'')+'" data-cr="'+t+'">'+A.it(t,'')+'<b>'+D.ING[t].n+'</b></button>'}).join(''));
 trouble(V)}
/* ---------- μπελάδες στο κινητό ---------- */
function trouble(V){var T=App.S.tr,me=App.me,e=$('trb');if(!e)return;if(!T||App.g()<T.t0){if(cache.trb!==''){cache.trb='';e.innerHTML='';e.className=''}trI=0;return}
 if(trI!==T.i){trI=T.i;trL={n:0};cloud=0;if(D.TR[T.k].m!=='see'){buzz([90,50,90]);snd('alarm')}}
 var X=D.TR[T.k],full='',ban='';
 if(X.m==='mash'&&!(T.not.indexOf(me)>=0))full='<div class="tr_m" data-g="mash">'+(T.k==='gata'?A.cat('tcat'):A.ic(A.TRI[T.k],'tcat'))+'<b>'+X.b+'</b><p>'+X.n+' Πατάτε όλοι!</p><div class="pb"><i id="tp"></i></div></div>';
 else if(X.m==='hold')full='<div class="tr_m dark" data-g="thold">'+A.ic('bolt','tcat')+'<b>'+(T.h[me]?'Κράτα…':X.b)+'</b><p>Όλοι μαζί, την ίδια στιγμή</p><div class="hs">'+V.P.map(function(p,i){return p.on?'<span class="'+(T.h[i]?'on':'')+'" style="background:'+D.COL[i]+'">'+A.emb(i)+'</span>':''}).join('')+'</div></div>';
 else if(X.m==='each'&&!T.h[me]&&!trL.ok)full='<div class="fog" data-g="fog">'+new Array(36).fill('<i></i>').join('')+'<b>'+X.b+'</b></div>';
 else if(X.m==='one'&&T.who===me&&!trL.ok)full=T.k==='vrysi'?'<div class="tr_m" data-g="valve"><div class="vlv" id="vlv">'+A.ic('valve')+'</div><b>'+X.b+'</b><p>Γύρω γύρω, γρήγορα</p><div class="pb"><i id="tp"></i></div></div>':'<div class="tr_m" data-g="call">'+A.ic('phone','tcat ring')+'<b>'+X.b+'</b><p>«Ναι, ταβέρνα, λέγετε…»</p><div class="pb"><i id="tp"></i></div></div>';
 else ban='<div class="ban">'+(T.k==='gata'?A.cat():A.ic(A.TRI[T.k]))+'<b>'+(T.k==='fotia'?'Φωτιά! Φώναξε να τη σβήσουν!':X.m==='one'?X.n+' '+H(V.P[T.who].n)+', τρέχα!':X.n)+'</b></div>';
 var k=trI+full+ban;if(cache.trb!==k){cache.trb=k;e.className=full?'full':'';e.innerHTML=full||ban;if(X.m==='mash')tprog((T.c+mashN)/T.need)}else if(X.m==='mash')tprog((T.c+mashN)/T.need)}
var tprog=function(p){var e=$('tp');if(e)e.style.width=Math.min(100,p*100)+'%'};
function flushM(){mashT=0;if(!mashN||!App.S.tr)return void(mashN=0);var n=mashN;mashN=0;App.send({k:'tm',t:trI,n:Math.min(12,n)})}
var tg=null;
function trDown(g,e){var T=App.S.tr;if(!T)return;if(g==='mash'){mashN++;snd('tap');buzz(12);var c=document.querySelector('.tcat');if(c){c.classList.remove('hit');void c.getBoundingClientRect();c.classList.add('hit')}tprog((T.c+mashN)/T.need);if(!mashT)mashT=setTimeout(flushM,320)}
 if(g==='thold'){tg={g:g};App.send({k:'th',t:T.i,v:1});buzz(20)}
 if(g==='call')tg={g:g,t:setInterval(function(){trL.n+=.05;tprog(trL.n/2.4);if(trL.n>=2.4)trOk()},50)};
 if(g==='valve')tg={g:g,a:null};if(g==='fog'){tg={g:g};fog(e)}}
function trOk(){if(tg&&tg.t)clearInterval(tg.t);tg=null;if(trL.ok)return;trL.ok=1;App.send({k:'to',t:trI});snd('ok');kitchen()}
function fog(e){var x=document.elementsFromPoint?document.elementsFromPoint(e.clientX,e.clientY):[];var f=document.querySelector('.fog');if(!f)return;[].forEach.call(f.querySelectorAll('i:not(.g)'),function(i){var r=i.getBoundingClientRect(),dx=e.clientX-r.left-r.width/2,dy=e.clientY-r.top-r.height/2;if(dx*dx+dy*dy<3600){i.className='g';cloud++}});if(cloud>=31)trOk()}
function trMove(e){if(!tg)return;if(tg.g==='fog')fog(e);else if(tg.g==='valve'){var el=$('vlv');if(!el)return;var r=el.getBoundingClientRect(),a=Math.atan2(e.clientY-r.top-r.height/2,e.clientX-r.left-r.width/2);if(tg.a!=null){var d=a-tg.a;if(d>Math.PI)d-=6.2832;if(d<-Math.PI)d+=6.2832;if(Math.abs(d)<1.4)trL.n+=Math.abs(d)/6.2832}tg.a=a;el.style.transform='rotate('+a*57.3+'deg)';tprog(trL.n/3);if(trL.n>=3)trOk()}}
function trUp(){if(!tg)return;var g=tg.g;if(tg.t)clearInterval(tg.t);tg=null;if(g==='thold'&&App.S.tr)App.send({k:'th',t:App.S.tr.i,v:0})}
/* ---------- δάχτυλο: σύρσιμο ή δύο πατήματα (υλικό, μετά πού πάει) ---------- */
function target(x,y){var e=document.elementFromPoint(x,y);if(!e)return null;var t=e.closest('[data-to]');if(t)return t;var w=e.closest('#work');return w}
var toOf=function(e){return e?e.dataset.to||(e.id==='work'?'w':''):''};
function down(e){if(e.button)return;var c=e.target.closest?e.target:null;if(!c)return;
 if(pr){var pg=c.closest('[data-g]');if(pg&&pr.w){e.preventDefault();gDown(pr.op,pr.w,e,prDone,true)}return}
 if(ph!=='night'||!App.S||App.S.pau||App.g()<0)return;
 var tq=c.closest('#trb [data-g]');if(tq){e.preventDefault();trDown(tq.dataset.g,e);return}
 var it=c.closest('[data-it]'),cr=c.closest('[data-cr]');if(it||cr){e.preventDefault();drag={x:e.clientX,y:e.clientY,id:it?+it.dataset.it:0,cr:cr?cr.dataset.cr:'',el:it||cr,on:0,p:e.pointerId};return}
 var g=c.closest('#work [data-g]');if(g&&W[tab]&&!sel){e.preventDefault();var w=W[tab],op=tab;gDown(op,w,e,function(ok){commit(op,w,ok)});return}
 if(c.closest('#work')&&sel&&tab!=='s'&&!c.closest('[data-to],[data-ov]')){e.preventDefault();drop(sel,'w')}}
function move(e){if(ang)gMove(e);if(ges)gesMove(e);if(tg)trMove(e);if(!drag)return;var dx=e.clientX-drag.x,dy=e.clientY-drag.y;if(!drag.on&&dx*dx+dy*dy>90){if(drag.id&&busy(drag.id)){drag=null;return toast('Τελείωσέ το πρώτα.')}drag.on=1;var g=document.createElement('div');g.id='ghost';g.innerHTML=drag.el.querySelector('svg').outerHTML;document.body.appendChild(g);drag.g=g;drag.el.classList.add('lift');document.body.classList.add('drg')}
 if(drag.on){drag.g.style.transform='translate('+(e.clientX-38)+'px,'+(e.clientY-62)+'px)';var t=target(e.clientX,e.clientY);if(t!==drag.t){if(drag.t)drag.t.classList.remove('ovr');if(t)t.classList.add('ovr');drag.t=t}}}
function up(e){gUp();trUp();if(!drag)return;var d=drag;drag=null;if(d.g)d.g.remove();document.body.classList.remove('drg');if(d.el)d.el.classList.remove('lift');if(d.t)d.t.classList.remove('ovr');if(e.type==='pointercancel')return;
 if(d.on){var to=toOf(target(e.clientX,e.clientY));if(d.cr){if(to){var a=take(d.cr);if(a)drop(App.me*100000+a.s,to)}else{var u=document.elementFromPoint(e.clientX,e.clientY);if(u&&u.closest('#bench'))take(d.cr)}}else if(to)drop(d.id,to);return}
 if(d.cr)return void take(d.cr);if(busy(d.id)){tab=busy(d.id);sel=0}else{sel=sel===d.id?0:d.id;snd('tap')}kitchen()}
function take(t){var V=App.view();if(E.bench(V,App.me).length>=E.cap(V)){snd('no');toast('Γέμισε ο πάγκος σου. Στείλε ή πέτα κάτι.');return null}snd('get');buzz(10);var a=App.send({k:'tk',t:t});kitchen();return a}
function click(e){var c=e.target.closest('[data-c],[data-to],[data-sv],[data-ov],[data-pt]');if(!c)return;var x=c.dataset,S=App.S;
 if(x.pt!=null){prTap(x.pt);return}
 if(x.ov!=null){if(sel&&!pr)drop(sel,'w');else ovenOut(x.ov[0],+x.ov.slice(1));return}
 if(x.sv&&!S.pau){App.send({k:'sv',o:+x.sv});snd('bell');buzz([40,30,80]);kitchen();return}
 if(x.to&&ph==='night'){if(S.pau||App.g()<0)return;if(sel&&x.to!=='w'){drop(sel,x.to)}else if(sel)drop(sel,'w');else if(x.to[0]==='s'){tab=x.to.slice(1);kitchen()}else if(x.to[0]==='o')toast('Πιάσε πρώτα ένα υλικό από τον πάγκο.');else if(x.to[0]!=='w')toast('Πιάσε πρώτα ένα υλικό και σύρ’ το εδώ.');return}
 var k=x.c;if(!k)return;snd('tap');
 if(k==='start')App.start();if(k==='next')App.next();if(k==='take')App.take();if(k==='pause')App.pause();if(k==='reh'){App.reh();var mm=$('mnu');if(mm)mm.remove()}if(k==='lv'){App.level(+x.v);var mm=$('mnu');if(mm){mm.remove();menu()}else{cache.pg='';paint()}}if(k==='rs'){App.resto(x.v);cache.pg='';paint()}if(k==='mt'){App.send({k:'mt'});snd('bell');buzz([40,40,40]);kitchen();return}if(k==='menu')menu();if(k==='close'){var m=$('mnu');if(m)m.remove()}
 if(k==='quit')App.quit();if(k==='bye'){if(x.sure)App.bye();else{e.target.closest('[data-c]').dataset.sure=1;e.target.closest('[data-c]').textContent='Σίγουρα;'}return}if(k==='again')App.start();if(k==='rd'){App.send({k:'rd',v:S.rd[App.me]?0:1});App.S&&paint()}if(k==='vt'){App.send({k:'vt',v:x.v});paint()}
 if(k==='try')practice(x.o);if(k==='prx')prClose();if(k==='ok'){var L=learned();L[x.o]=1;App.ls.s('kz-ok',JSON.stringify(L));if(pr)prClose();cache.pg='';paint()}
 if(k==='name'){App.ls.s('kz-in','');location.href='./?r=p#'+App.code}}
/* τι εστιατόριο ανοίγουμε */
var rests=function(){var c=App.S.rs||'tav';return'<div class="rss">'+Object.keys(D.RS).map(function(r){return'<button data-c="rs" data-v="'+r+'" class="'+(r===c?'on':'')+'" aria-pressed="'+(r===c)+'">'+A.dish(D.RS[r].d[D.RS[r].d.length-1])+'<b>'+D.RS[r].n+'</b></button>'}).join('')+'</div>'};
/* τρία επίπεδα. Στη μέση της βραδιάς ισχύει από την επόμενη */
var lvls=function(){var S=App.S,c=S.nlv?S.nlv-1:S.lv==null?1:S.lv;return'<div class="lvs">'+D.LV.map(function(l,i){return'<button data-c="lv" data-v="'+i+'" class="'+(i===c?'on':'')+'" aria-pressed="'+(i===c)+'">'+l.n+'</button>'}).join('')+'</div><p class="lvd">'+D.LV[c].d+'</p>'};
function menu(){var m=document.createElement('div');m.id='mnu';var N=App.S&&App.S.ph==='night';m.innerHTML='<div><h2>Αρχηγός</h2>'+(N?'<button class="big" data-c="pause">'+(App.S.pau?'Συνέχεια':'Παύση')+'</button>'+(App.S.reh===1?'<button class="big alt" data-c="reh">Τέλος πρόβας</button>':''):'')+(App.S&&App.S.P.length?'<h3>Επίπεδο'+(N?' από την επόμενη βραδιά':'')+'</h3>'+lvls():'')+'<button class="big alt" data-c="quit">Πίσω στο Σαλόνι για όλους</button><button class="lk" data-c="close">Κλείσιμο</button></div>';m.onclick=function(e){if(e.target===m||e.target.closest('[data-c=pause]'))setTimeout(function(){m.remove()},0)};root.appendChild(m)}
/* ---------- δοκιμή μία φορά ---------- */
function practice(op){var it={k:['tom',''],t:['pot','k'],f:['psa',''],b:['mak',''],s:['fet',''],g:['xoi',''],w:['pit','g'],z:['zym',''],m:['gal',''],d:['fra',''],o:['kar','k'],a:['riz',''],q:['pso','']}[op];pr={op:op,w:{i:0,t:it[0],s:it[1],n:0},st:0,L:null};if(TM.indexOf(op)>=0)pr.L=[{i:0,t:it[0],s:it[1],t0:performance.now()}];prDraw()}
function prDraw(){var o=$('prc');if(!o){o=document.createElement('div');o.id='prc';root.appendChild(o)}var op=pr.op,b='';
 if(pr.end!=null)b='<div class="emp">'+(pr.end?A.it(pr.w.t,pr.w.s+(op==='s'?'':op)):A.it(pr.w.t,'x'))+'<p>'+(pr.end?'Αυτό ήταν! Το έχεις.':'Κάηκε! Εδώ δεν μετράει.')+'</p></div>';
 else if(TM.indexOf(op)>=0)b=oven(op,pr.L,true);else if(op==='s')b='<div class="prs"><button class="slot it'+(pr.st===1?' sel':'')+'" data-pt="i"'+(pr.st>1?' hidden':'')+'>'+A.it('fet','')+'<span><b>Φέτα</b><small>1. πιάσ’ την</small></span></button><div class="pls n1">'+(pr.st>1?'<button class="plt full" data-pt="b"><em>3</em>'+A.ic('bell','bl_')+'<b>ΝΤΙΝ!</b></button>':'<button class="plt'+(pr.st?' hot':'')+'" data-pt="p"><em>3</em><span class="in"><u></u></span></button>')+'</div></div>';else b=work(op,pr.w,true);
 o.innerHTML='<h2>Δοκιμή: '+opN(op)+'</h2><p class="hw">'+D.OPS[op].how+'.</p><div id="pwork" class="st_'+op+'">'+b+'</div><div class="bt">'+(pr.end!=null?'<button class="big" data-c="ok" data-o="'+op+'">Το έμαθα, μην το ξαναδείξεις</button><button class="big alt" data-c="try" data-o="'+op+'">Άλλη μία</button>':'')+'<button class="lk" data-c="prx">Πίσω</button></div>'}
function prDone(ok){if(!pr)return;pr.end=ok?1:0;snd(ok?'ok':'burnt');buzz(30);prDraw()}
function prTap(k){if(k==='i')pr.st=1;else if(k==='p'){if(!pr.st)return toast('Πιάσε πρώτα τη φέτα.');pr.st=2;snd('ok')}else{snd('bell');return prDone(1)}prDraw()}
function prClose(){pr=null;hold=0;ang=null;var o=$('prc');if(o)o.remove()}
/* ---------- οθόνες ---------- */
function page(h,cls){if(cache.pg!==h){cache.pg=h;var p=$('prc');root.className=cls||'';root.innerHTML=h;if(p&&pr)root.appendChild(p);cache.trb=cache.work=cache.mates=cache.tabs=cache.bench=cache.crates=null}}
var top=function(t){return'<header class="ht"><b>'+t+'</b>'+(App.host?'<button data-c="menu" aria-label="Μενού αρχηγού">Μενού</button>':'<button data-c="bye">Έξοδος</button>')+'</header>'};
var wait=function(){var l=App.lead();return'<p class="wt">'+(l?'Συνεχίζει ο αρχηγός: '+H(l)+'.':'Περιμένουμε τον αρχηγό.')+'</p>'};
function paint(){if(!root||!App)return;var S=App.S,me=App.me,np=S?S.ph:'lob';
 if(np!==ph){if(np!=='ready')prClose();ph=np;W={};sel=0;tab='';hold=0;ang=null;ges=null;tg=null;mashN=0;if(np==='vote'||np==='ready')scrollTo(0,0)}
 over(S);
 if(!S||ph==='lob'){var L=App.on(),has=App.h&&App.h.on&&App.lead();
  return page('<div class="pg">'+top('Πανικός στην Κουζίνα')+'<div class="th">'+A.thomas()+'</div><div class="card"><h2>'+(App.host?L.length<2?'Θέλει τουλάχιστον 2 μάγειρες':'Είστε όλοι μέσα;':has?'Είσαι μέσα!':'Ποιος θα είναι ο αρχηγός;')+'</h2><p>'+(App.host?'Το κινητό σου κρατάει το παιχνίδι. Μην το κλειδώσεις.':has?'Κοίτα τη μεγάλη οθόνη. '+H(App.lead())+' ξεκινάει το παιχνίδι.':'Ξεκινάει το παιχνίδι για όλους. Παίζει κι αυτός.')+'</p><div class="nms">'+L.map(function(p,i){return'<span class="'+(i>5?'ex':'')+'">'+H(p.n)+'</span>'}).join('')+'</div>'+(L.length>6?'<p>Παίζουν οι 6 πρώτοι, οι άλλοι φωνάζουν.</p>':'')+(App.host&&S?'<h3>Τι εστιατόριο ανοίγουμε;</h3>'+rests()+'<h3>Πόσο δύσκολα;</h3>'+lvls():'')+(App.host?'<button class="big" data-c="start"'+(L.length<2?' disabled':'')+'>Ανοίγουμε!</button>':has?'':'<button class="big" data-c="take">Εγώ!</button>')+'</div>'+(App.host?'':'<button class="lk" data-c="name">Άλλαξε όνομα</button>')+'</div>','gin')}
 if(me<0)return page('<div class="pg">'+top('Πανικός στην Κουζίνα')+'<div class="card"><h2>Η βραδιά έχει ξεκινήσει</h2><p>'+(S.P.length>=6?'Η κουζίνα χωράει 6. Εσύ φωνάζεις από το σαλόνι.':'Μπαίνεις στην επόμενη βραδιά. Μέχρι τότε, φώναζε!')+'</p></div></div>','gin');
 var P=S.P[me];
 if(ph==='ready'){var K=learned(),rd=App.view().rd[me];
  return page('<div class="pg">'+top('Βραδιά '+(S.n+1)+' από 5')+(App.host&&!S.n?'<div class="card reh"><p>'+(S.reh?'Θέλετε άλλη μία πρόβα;':'Πρώτη φορά; Κάντε πρόβα ενός λεπτού. Δεν μετράει.')+'</p><button class="big alt" data-c="reh">Πρόβα</button></div>':'')+'<div class="card">'+(S.n?'':'<p class="nt">Οι παραγγελίες βγαίνουν μόνο στη μεγάλη οθόνη. Σύρε ένα υλικό πάνω σε ένα όνομα και του το στέλνεις. Ποιος έχει το τηγάνι; Φώναξε!'+(E.lv(S).help?'<br><b>Κίτρινο φως</b>: '+(E.lv(S).help>1?'δείχνει τι να κάνεις τώρα':'ανάβει μόνο όταν κάτι βιάζεται')+'.<br><b>Μάστορα!</b>: μία φορά τη βραδιά, ένα πιάτο έτοιμο.':'')+'</p>')+'<h2>Απόψε έχεις</h2>'+P.st.map(function(k){return'<div class="stc">'+A.ic(k)+'<div><b>'+opN(k)+'</b>'+(K[k]?'':'<small>'+D.OPS[k].how+'</small>')+'<span><button class="mini" data-c="try" data-o="'+k+'">'+(K[k]?'Δοκιμή':'Δοκίμασέ το μία φορά')+'</button>'+(K[k]?'':'<button class="lk2" data-c="ok" data-o="'+k+'">Το ξέρω, μην το δείχνεις</button>')+'</span></div></div>'}).join('')+'<h2>Τα υλικά σου</h2><div class="crs">'+P.cr.map(function(t){return'<span>'+A.it(t,'')+'<b>'+D.ING[t].n+'</b></span>'}).join('')+'</div></div></div><div class="ft"><button class="big'+(rd?' done':'')+'" data-c="rd">'+(rd?'Έτοιμος! Περίμενε τους άλλους':'Φόρεσα ποδιά, πάμε!')+'</button>'+(App.host&&rd&&S.P.some(function(p,i){return p.on&&!S.rd[i]})?'<button class="lk" data-c="next">Ξεκίνα χωρίς να περιμένεις</button>':'')+'</div>','gin')}
 if(ph==='night'){page('<div class="kz"><header class="kh"><span class="tag" style="background:'+D.COL[me]+'">'+A.emb(me)+'<b>'+H(P.n)+'</b></span><b id="kt"></b><button id="mtb" data-c="mt" hidden>Μάστορα!</button>'+(App.host?'<button data-c="menu" aria-label="Μενού αρχηγού">Μενού</button>':'<span class="sp"></span>')+'</header><div id="mates"></div><div id="tabs"></div><div id="work"></div><div id="bench"></div><div id="crates"></div><div id="trb"></div></div><div id="cnt" hidden><b></b><p>Κοίτα τη μεγάλη οθόνη!</p></div>','ktc');kitchen();clock();return}
 if(ph==='res'){var s=S.stars[S.stars.length-1],st=[0,1,2].map(function(i){return A.star(i<s)}).join('');return page('<div class="pg">'+top('Τέλος βραδιάς '+(S.n+1))+'<div class="card c"><div class="sts">'+st+'</div><h2>'+(s?(S.ok===1?'1 πιάτο βγήκε':S.ok+' πιάτα βγήκαν'):S.ok?S.ok+(S.ok===1?' πιάτο βγήκε':' πιάτα βγήκαν')+', για αστέρι ήθελε '+S.goal[0]:'Σήμερα δεν βγήκε')+'</h2><p>'+(S.fall?'Το χάος έφτασε στο 100 δεύτερη φορά και κλείσατε νωρίς.'+(s?' Κρατάτε ό,τι είχατε κερδίσει.':''):S.lost?'Έφυγαν θυμωμένοι: '+S.lost+'.':'Δεν έφυγε κανένας θυμωμένος!')+'</p><p class="eu">+'+S.ne+' €</p>'+(App.host?'<button class="big" data-c="next">'+(S.n>=4?'Στα βραβεία':'Στο μαγαζί')+'</button>':wait())+'</div></div>','gin')}
 if(ph==='vote'){var V2=App.view(),v=V2.vt[me],hf=Math.floor(E.active(S).length/2)+1;return page('<div class="pg">'+top('Στο μαγαζί')+'<div class="card c wal"><b>'+S.eu+' €</b><p>Ό,τι θέλουν '+(hf===E.active(S).length?'όλοι':'τουλάχιστον '+hf)+', αγοράζεται αμέσως.</p></div>'+S.opts.map(function(u){var n=V2.vt.filter(function(x){return x===u}).length,no=D.UP[u].p>S.eu;return'<button class="upc'+(v===u?' on':'')+(no?' nope':'')+'" data-c="vt" data-v="'+u+'"'+(no?' disabled':'')+'>'+A.ic(A.UPI[u])+'<span><b>'+D.UP[u].n+'</b><small>'+D.UP[u].d+'</small><em>'+D.UP[u].p+' €'+(no?', δεν φτάνουν':'')+'</em></span>'+(n?'<i>'+n+'</i>':'')+'</button>'}).join('')+(S.opts.length?'':'<div class="card c"><p>Τα πήρατε όλα!</p></div>')+(App.host?'<button class="big" data-c="next">Τέλος τα ψώνια, επόμενη βραδιά</button>':'')+'</div>','gin')}
 if(ph==='end'){var a=S.aw&&S.aw[me],w=a&&(a[0]==='a'?D.AW:D.AW2)[a[1]],T=E.total(S);return page('<div class="pg">'+top(T>=E.WIN?'Το μαγαζί σώθηκε!':'Λουκέτο…')+(w?'<div class="card c aw">'+A.ic(w.i,'awi')+'<small>Το βραβείο σου</small><h2>'+w.n+'</h2><p>'+w.d.replace('#',a[2])+'</p></div>':'')+'<div class="card c"><h2>'+T+' από 15 αστέρια</h2><p>'+(T>=E.WIN?'Ήθελε '+E.WIN+', και βγάλατε '+S.te+' €. Μπράβο σε όλους.':'Ήθελε '+E.WIN+'. Βγάλατε και '+S.te+' €, για τα έξοδα της κηδείας.')+'</p>'+(App.host?'<h3>Τι εστιατόριο ανοίγουμε μετά;</h3>'+rests()+'<h3>Πόσο δύσκολα;</h3>'+lvls()+'<button class="big" data-c="again">Άλλη μία σεζόν</button><button class="big alt" data-c="quit">Πίσω στο Σαλόνι</button>':wait())+'</div></div>','gin')}}
function over(S){var h='';if(App.lost())h='<b>Χάσαμε τον αρχηγό</b><p>Αν κλείδωσε το κινητό του, ας το ανοίξει. Αλλιώς συνεχίζεις εσύ, από εκεί που μείνατε.</p><button class="big" data-c="take">Συνεχίζω εγώ</button>';
 else if(S&&S.pau&&S.ph==='night')h=S.pau==='out'?'<b>Όλοι έξω!</b><p>Πάρτε μια ανάσα. Γυρνάτε σε λίγο με μισό χάος. Αν ξαναφτάσει στο 100, κλείνετε.</p>':S.pau==='few'?'<b>Παύση</b><p>Έμεινε μόνο ένας στην κουζίνα. Περιμένουμε να γυρίσει κάποιος.</p>':S.pau==='lead'?'<b>Παύση</b><p>Κλείδωσε το κινητό του αρχηγού.</p>':'<b>Παύση</b><p>Πιείτε λίγο νερό.</p>'+(App.host?'<button class="big" data-c="pause">Συνέχεια</button>':'');
 var e=$('ovr');if(!e){e=document.createElement('div');e.id='ovr';document.body.appendChild(e);e.addEventListener('click',click)}if(cache.ovr!==h){cache.ovr=h;e.innerHTML=h?'<div class="card c">'+h+'</div>':'';e.className=h?'on':''}}
function init(r){App=KApp;H=App.H;root=r;cache={};root.addEventListener('pointerdown',down);document.addEventListener('pointermove',move);document.addEventListener('pointerup',up);document.addEventListener('pointercancel',up);root.addEventListener('click',click);root.addEventListener('contextmenu',function(e){e.preventDefault()});document.addEventListener('touchmove',function(e){if(ph==='night'||pr)e.preventDefault()},{passive:false});frame()}
R.KPhone={init:init,paint:paint};
})(this);
