/* Ο Ζάρης μέσα στα παιχνίδια: περνάει, κάθεται, κάνει τα δικά του. Φοράει ό,τι έχει στην ντουλάπα (seira-pawn).
   ΔΕΝ αλλάζει τίποτα στο παιχνίδι: ζει σε δικό του στρώμα πάνω από τη ζωγραφιά, δεν πιάνει πατήματα από κουμπιά, και κρύβεται μόλις κάτι ανοίξει μπροστά του.
   Στο πάτημα νιαουρίζει. Εμφανίζεται λίγες φορές: το πολύ μία κάθε GAP δευτερόλεπτα.
   Κάθε σκηνή: {on: σε ποια ζωγραφιά (selector), if: πότε, do: walk | sit, και πώς: size (ύψος σαν μέρος της σκηνής), y (πού πατάει, 1 = κάτω άκρη), x, prop, face, back (πίσω από τι βγαίνει), p (πόσο συχνά), wait} */
(function(){
if(window.ZARIS)return;
var here=location.pathname,g=(here.match(/^\/(masterchef|ploio|primetime|dragrace\/zoi|dragrace|ekpompi|vivliopoleio|giatinparea|tv|koumpi|douze|blackout|rififi|souxe|soldout|trapezi|velonia|topmodel|rantevou|eisitirio|dailies)\//)||[])[1];
var K='#1d1033',FISH='<g transform="translate(23 19) rotate(8)"><path d="M-3 0Q5-9 15-1L22-7V8L15 2Q5 9-3 0Z" fill="#7fd0f2" stroke="'+K+'" stroke-width="2.400" stroke-linejoin="round"/><circle cx="2.500" cy="-1" r="1.300" fill="'+K+'"/><path d="M8-3Q10 0 8 3" fill="none" stroke="'+K+'" stroke-width="1.400"/></g>';
var WIG='<svg viewBox="0 0 120 104" class="zw"><path d="M60 8C28 0 8 22 14 44C-2 56 4 84 24 86C30 104 90 104 96 86C116 84 122 56 106 44C112 22 92 0 60 8Z" fill="#ff5fb0" stroke="'+K+'" stroke-width="5" stroke-linejoin="round"/><path d="M30 30Q44 18 58 26M24 58Q36 46 50 54M70 30Q84 22 94 34M72 58Q86 48 98 60M42 80Q58 68 76 80" fill="none" stroke="#ffb3dc" stroke-width="5" stroke-linecap="round"/></svg>';
/* σακίδιο μπροστά του, ώστε να βγαίνει από μέσα */
var BAG='<svg viewBox="0 0 120 104" class="zw"><path d="M36 22Q36 4 60 4T84 22" fill="none" stroke="'+K+'" stroke-width="8"/><path d="M14 40Q16 16 60 16T106 40V88Q106 100 94 100H26Q14 100 14 88Z" fill="#2f8f7a" stroke="'+K+'" stroke-width="5"/><path d="M14 44Q60 66 106 44" fill="none" stroke="'+K+'" stroke-width="5"/><rect x="34" y="62" width="52" height="28" rx="7" fill="#ffcf5c" stroke="'+K+'" stroke-width="5"/><path d="M34 72H86" stroke="'+K+'" stroke-width="4"/></svg>';
var MIC='<g><path d="M-25 26Q-60 34-90 44T-170 45" fill="none" stroke="'+K+'" stroke-width="2.600"/><g transform="translate(24 18) rotate(20)"><rect x="-3" y="-2.500" width="15" height="6" rx="2.500" fill="#39405a" stroke="'+K+'" stroke-width="2"/><circle cx="14" cy=".5" r="5.500" fill="#dfe3f1" stroke="'+K+'" stroke-width="2.200"/></g></g>',
CARN='<g transform="translate(25 18)"><path d="M-5 2Q4 6 10-2" fill="none" stroke="'+K+'" stroke-width="4.600" stroke-linecap="round"/><path d="M-5 2Q4 6 10-2" fill="none" stroke="#2eb872" stroke-width="2.200" stroke-linecap="round"/><path d="M10-1q-7-1-6-6 0-4 4-4 3-4 6 0 5-1 5 4 1 6-9 6Z" fill="#e5283f" stroke="'+K+'" stroke-width="2.200" stroke-linejoin="round"/></g>',
SPOOL='<g transform="translate(-4 38)"><circle r="7" fill="#ff4f9a" stroke="'+K+'" stroke-width="2.600"/><path d="M-5-2.500Q0 1 5-2.500M-6 1.500Q0 5 6 1.500" fill="none" stroke="#ffb3d6" stroke-width="1.400"/><circle r="1.800" fill="'+K+'"/></g>';
var BND={h:'bandit',f:'none',g:'none'};
var S={
koumpi:[{on:'.cvw',do:'sit',size:.2,y:.915,x:.42,p:.6,say:['Αυτό το κουμπί είναι ζεστό. Μένω.','Γύρισα. Για την κροκέτα, όχι για τη φωνή.']}],
douze:[{on:'header.hero',do:'sit',x:.74,size:.46,y:.985,prop:MIC,p:.5,say:['Zaris, twelve νιάου.','Αυτό το καλώδιο το χρειάζεστε;']}],
blackout:[{on:'#cv',do:'eyes',size:.075,y:.735,x:.7,p:.75,say:['Εγώ είμαι. Σβήσε τον φακό.','Στο σκοτάδι βλέπω καλύτερα από σένα.']}],
rififi:[{on:'.pan',do:'walk',size:.27,y:.99,wear:BND,p:.5,say:['Δεν με είδες. Δεν σε είδα.','Εγώ ήμουν ήδη μέσα.']},{on:'#app .hero>svg',do:'sit',size:.24,y:.99,x:.02,wear:BND,p:.5,say:['Ποιο διαμάντι; Αυτό το είχα από πριν.']}],
souxe:[{on:'svg.sofa',do:'sit',size:.32,y:.985,x:.5,face:'sleep',p:.5,say:['Μμμ. Η μπαλάντα θέλει πιο αργά.','Εγώ είμαι ο παραγωγός. Απλώς ξαπλώνω.']}],
soldout:[{on:'svg.stage',do:'sit',size:.3,y:.97,x:.05,p:.6,say:['Το ηχείο είναι δικό μου. Σας το δανείζω.','Είμαι με το συγκρότημα.']},{on:'svg.office',do:'sit',size:.42,y:.985,x:.06,p:.4,say:['Έκοψα τα εισιτήρια. Με τα δόντια.']}],
trapezi:[{on:'.play .shot',do:'walk',size:.27,y:.99,prop:CARN,p:.4,say:['Το γαρίφαλο ήταν για μένα.','Παραγγελιά: μία σαρδέλα.']}],
velonia:[{on:'#stage',do:'sit',size:.15,y:.985,x:.24,prop:SPOOL,p:.5,say:['Το καρούλι έφυγε μόνο του.','Αυτό το ύφασμα θέλει τρίχα γάτας.']}],
topmodel:[{on:'.led,.ph .ons',do:'walk',size:.24,y:.99,p:.4,say:['Smize. Με μουστάκια.','Η πασαρέλα ήταν λίγη για μένα.']}],
'dragrace/zoi':[{on:'.qf',do:'sit',size:.24,y:.985,x:.03,p:.35,say:['Η κυρία έχει ωραία κουρτίνα. Θα την ξύσω.','Κι εγώ βάφομαι. Με τη γλώσσα.']},{on:'.club',do:'sit',size:.28,y:.985,x:.05,p:.5,say:['Μπράβο, μαμά. Τώρα φαγητό.']},{on:'.sbg',do:'sit',size:.17,y:.985,x:.05,face:'sleep',p:.4,say:['Στη βαλίτσα κοιμάμαι καλύτερα.']}],
rantevou:[{on:'.shot',if:function(e){return e.clientWidth>220},do:'sit',size:.62,y:1.3,x:.03,p:.3,say:['Μην τη στείλεις. Βγήκα καλύτερος.','Εγώ θα έλεγα όχι. Αλλά δεν με ρωτάς.']}],
eisitirio:[{on:'.play .shot,.pc .ph',do:'wig',box:BAG,size:.42,y:.985,x:.4,p:.35,say:['Ούτε εγώ έχω εισιτήριο.','Φτάσαμε; Τώρα;']}],
dailies:[{on:'#city',do:'walk',size:.085,y:.985,p:.7,prop:FISH,say:['Ένα ψάρι για κάθε μέρα. Αυτή είναι η συμφωνία.']}],
masterchef:[{on:'#stage',do:'walk',size:.24,y:.99,prop:FISH,p:.5,say:['Το ψάρι; Ποιο ψάρι;','Νιάου. Λίγο λεμόνι ήθελε.']}],
ploio:[{on:'.map',do:'sit',size:.15,y:.97,x:.03,p:.5,say:['Εγώ ξέρω ποιος το έκανε. Κανείς δεν ρωτάει εμένα.','Το νησί είναι δικό μου. Σας το δανείζω.']},{on:'.map',do:'walk',size:.14,y:.985,p:.4,say:['Νιάου. Η προβλήτα είναι από εκεί.']}],
primetime:[{on:'.tv .scr',do:'walk',size:.36,y:.99,p:.45,say:['Έκτακτη είδηση: πεινάω.','Καλησπέρα σας από τα κεντραρίσματα.']}],
dragrace:[{on:'.hubbg,.rwstage',do:'wig',size:.46,y:.985,x:.03,p:.4,say:['Αυτή η περούκα έχει ένοικο.','Shantay, εγώ μένω.']}],
ekpompi:[{on:'.stage',do:'sit',size:.4,y:.985,x:.05,face:'sleep',p:.5,say:['Μμμ. Πέντε λεπτά ακόμα.']}],
vivliopoleio:[{on:'.scene',do:'sit',size:.3,y:function(e){return/Βιβλιοπωλείο/.test(e.textContent)?.865:.71},x:.07,p:.5,say:['Μέσα έχει ζέστη. Και έναν Κόμμα.']}],
giatinparea:[{on:'.pod',do:'win'}],tv:[{on:'.pod',do:'win'}]};
var GAP=80,last=0,cur=null,CAT=null,A=window.AudioContext||0;
var rd=function(a){return a[Math.floor(Math.random()*a.length)]},calm=window.matchMedia&&matchMedia('(prefers-reduced-motion:reduce)').matches;
/* η γάτα έρχεται από το pawn.js της κεντρικής, κλεισμένη σε δική της συνάρτηση για να μην μπλέκει με τα ονόματα του παιχνιδιού */
function load(){if(CAT)return CAT;return CAT=fetch('/assets/pawn.js').then(function(r){if(!r.ok)throw 0;return r.text()}).then(function(t){
 return new Function('window','self','var J=function(k,d){try{var v=JSON.parse(localStorage.getItem(k));return v==null?d:v}catch(e){return d}},JS=function(){},st=function(){return Object.assign({rolls:0,days:0},J("seira-st",{}))},opens=function(){return J("seira-op",{})},season=function(){return""},still=true,busy=false;'+t.replace(/window\.CAT_(SIT|WALK)=/g,'var CAT_$1=window.CAT_$1=').replace(/\}\)\(\);\s*\/\* MY\(1\)/,'})();var CAT_SIT=window.CAT_SIT,CAT_WALK=window.CAT_WALK;/* MY(1)')+';return MY')({},{})}).catch(function(){CAT=null;return null})}
var css=0;function style(){if(css)return;css=1;var s=document.createElement('style');s.textContent='.zrL{position:fixed;overflow:hidden;pointer-events:none;z-index:30;margin:0;padding:0}.zrL.fr{overflow:visible;z-index:99980}.zrC{position:absolute;left:0;top:0;will-change:transform}.zrC i{display:block;height:100%}.zrC i>svg{display:block;height:100%;width:auto;max-width:none}.zrC .klg{animation:zlg .62s ease-in-out infinite alternate}.zrC .klg.k2{animation-direction:alternate-reverse}@keyframes zlg{from{transform:rotate(-24deg)}to{transform:rotate(24deg)}}.zrC .kbd{animation:zbd .31s ease-in-out infinite alternate}@keyframes zbd{to{transform:translateY(-1.300px)}}.zrC .ktl{animation:ztl 1.500s ease-in-out infinite alternate}@keyframes ztl{from{transform:rotate(-9deg)}to{transform:rotate(11deg)}}.zrC .khd{animation:zhd 5s ease-in-out infinite;transform-origin:15px 20px}@keyframes zhd{0%,30%,100%{transform:rotate(0)}36%,56%{transform:rotate(-9deg)}64%,84%{transform:rotate(9deg)}}.zrC.zz .khd,.zrC.zz .ktl{animation-duration:3.600s}.zrC .zw{position:absolute;left:-14%;bottom:-6%;width:128%;height:auto}.zrC.ze i{opacity:0;transition:opacity .5s}.zrC.ze.on i{opacity:.85}.zrC .zy{position:absolute;left:0;top:0;height:100%;width:auto;transition:opacity .4s}.zrC.on .zy{opacity:0}.zyb{transform-origin:15px 10px;animation:zyb 3.200s steps(1) infinite}@keyframes zyb{0%,100%{transform:none}46%{transform:scaleY(.08)}50%{transform:none}54%{transform:scaleY(.08)}58%{transform:none}}.zrB{position:absolute;background:#fff;color:#1d1033;border:3px solid #1d1033;border-radius:14px;padding:6px 11px;font:700 14px/1.25 system-ui,sans-serif;width:max-content;max-width:190px;z-index:2}.tvp .zrB{font-size:3vh;max-width:40vh;border-radius:2vh;padding:1vh 2vh}@media(prefers-reduced-motion:reduce){.zrC *{animation:none!important}}';document.head.appendChild(s)}
/* φαίνεται η ζωγραφιά; δίνει το ορατό κομμάτι της */
function box(e){if(!e||!e.isConnected)return null;var r=e.getBoundingClientRect();if(r.width<100||r.height<90)return null;var cs=getComputedStyle(e);if(cs.visibility==='hidden'||cs.display==='none'||+cs.opacity<.2)return null;return r}
function clear(e,x,y){var t=document.elementFromPoint(x,y);if(!t)return true;if(t.closest('button,a,input,select,textarea,[role=button]'))return false;var d=t.closest('dialog,[role=dialog],[aria-modal]');if(d&&!d.contains(e))return false;var f=t;while(f&&f!==document.body&&!f.contains(e)){if(getComputedStyle(f).position==='fixed'){var q=f.getBoundingClientRect();if(q.width>innerWidth*.95&&q.height>innerHeight*.9)return false}f=f.parentElement}
 if(t instanceof SVGElement)return true;for(var n=t.firstChild;n;n=n.nextSibling)if(n.nodeType===3&&n.data.trim()){var a=document.createRange();a.selectNode(n);var c=a.getClientRects();for(var j=0;j<c.length;j++)if(x>c[j].left-26&&x<c[j].right+26&&y>c[j].top-14&&y<c[j].bottom+14)return false}return true}
function find(q){var L=document.querySelectorAll(q);for(var i=0;i<L.length;i++){var r=box(L[i]);if(r&&r.bottom>90&&r.top<innerHeight-90)return L[i]}return null}
function gone(){var c=cur;if(!c)return;cur=null;clearInterval(c.iv);cancelAnimationFrame(c.raf);c.l.style.transition='opacity .25s';c.l.style.opacity=0;setTimeout(function(){c.l.remove()},300)}
/* στον δρόμο του δεν υπάρχει κείμενο ή κουμπί */
function free(s,e){var r=box(e);if(!r)return false;if(s.do==='win')return true;var y=r.top+r.height*((typeof s.y==='function'?s.y(e):s.y||1)-s.size*.35),L=s.do==='walk'?[.1,.25,.4,.55,.7,.85]:[s.x+.06];y=Math.min(innerHeight-3,r.bottom-4,y);return L.every(function(k){return clear(e,r.left+r.width*k,y)})}
function show(s,e){return load().then(function(MY){if(!MY||cur||!box(e))return false;style();
 var pw={c:'#ff9a2e',h:'none',m:'none',f:'none',n:'none',s:'none',b:'none',g:'none',e:'none'};try{Object.assign(pw,JSON.parse(localStorage.getItem('seira-pawn')||'{}'))}catch(x){}
 if(s.wear)Object.assign(pw,s.wear);
 var walk=s.do==='walk',l=document.createElement('div'),c=document.createElement('div'),i=document.createElement('i');l.className='zrL'+(s.do==='win'?' fr':'');c.className='zrC'+(s.face==='sleep'?' zz':'');l.setAttribute('aria-hidden','true');
 var h=MY(walk?1:0,pw);if(s.prop)h=h.replace(/<\/g><\/svg>$/,s.prop+'</g></svg>');
 if(s.face==='sleep')h=h.replace(/<g class="kbl">[\s\S]*?<\/g><circle[^>]*\/><circle[^>]*\/><\/g>/,'<path d="M8.500 10.500q2.500 2 5 0M16.500 10.500q2.500 2 5 0" fill="none" stroke="'+K+'" stroke-width="1.700" stroke-linecap="round"/><g fill="#fff" stroke="'+K+'" stroke-width="2.200" paint-order="stroke" font-family="system-ui" font-weight="900"><text x="27" y="0" font-size="9">z</text><text x="33" y="-7" font-size="12">Z</text></g>');
 i.innerHTML=h;c.appendChild(i);if(s.do==='wig')c.insertAdjacentHTML('beforeend',s.box||WIG);if(s.do==='eyes'){c.classList.add('ze');c.insertAdjacentHTML('beforeend','<svg class="zy" viewBox="-6 -9 46 56"><g class="zyb"><ellipse cx="10.500" cy="10" rx="4" ry="3.300" fill="#ffe15a"/><ellipse cx="20" cy="10" rx="4" ry="3.300" fill="#ffe15a"/><ellipse cx="10.500" cy="10" rx="1.100" ry="3" fill="#0b0f22"/><ellipse cx="20" cy="10" rx="1.100" ry="3" fill="#0b0f22"/></g></svg>')}l.appendChild(c);document.body.appendChild(l);
 var me=cur={l:l,c:c,s:s,e:e,raf:0,iv:0},dir=Math.random()<.5?1:-1,t0=0,held=0,Yy=typeof s.y==='function'?s.y(e):s.y||1,DUR=walk?(calm?4200:7600):s.do==='win'?1e9:calm?5000:9000,bub=null,H=0,W=0,X=0,Y=0;
 function size(r){H=Math.max(44,Math.min(170,r.height*s.size));if(s.do==='win')H=Math.max(48,Math.min(170,r.height*.42));c.style.height=H+'px';W=c.offsetWidth||H*.9}
 function frame(t){if(cur!==me)return;var r=box(e);if(!r)return gone();if(!t0){t0=t;size(r)}
  l.style.left=r.left+'px';l.style.top=r.top+'px';l.style.width=r.width+'px';l.style.height=r.height+'px';
  if(held&&t<held)t0+=t-(me.pt||t);me.pt=t;var k=(t-t0)/DUR;if(k>=1)return gone();
  Y=r.height*Yy-H;
  if(walk){X=calm?r.width*.5-W/2:(dir>0?-W+(r.width+W)*k:r.width-(r.width+W)*k)}
  else if(s.do==='win'){var z=e.lastElementChild;z=z?z.getBoundingClientRect().right-r.left:r.width*.7;X=Math.min(innerWidth-r.left-W-8,z+4);Y=r.height-H}
  else{X=r.width*(s.x||.1);var o=calm?1:Math.min(1,k*7,(1-k)*9),b=o<1?1-Math.pow(1-o,3):1;if(s.do==='eyes')c.style.opacity=b;else Y+=(1-b)*H*(s.do==='wig'?.62:1.1)}
  c.style.transform='translate3d('+X+'px,'+Y+'px,0)';i.style.transform=walk&&dir<0?'scaleX(-1)':s.do==='wig'?'translateY('+(-(calm?1:Math.min(1,Math.max(0,k*7-.4),(1-k)*9))*46)+'%)':'';
  me.raf=requestAnimationFrame(frame)}
 me.raf=requestAnimationFrame(frame);
 /* αν ανοίξει κάτι μπροστά, φεύγει */
 me.iv=setInterval(function(){var r=c.getBoundingClientRect();if(r.width&&r.left>=0&&r.right<=innerWidth&&!clear(e,r.left+r.width/2,Math.min(innerHeight-2,r.top+r.height/2,(box(e)||r).bottom-8)))gone()},250);
 me.hit=function(x,y){var r=c.getBoundingClientRect();return x>r.left-6&&x<r.right+6&&y>r.top-6&&y<r.bottom+6};
 me.pet=function(){c.classList.add('on');setTimeout(function(){c.classList.remove('on')},2300);if(window.IHOI)IHOI.play('meow');held=(me.pt||0)+2400;if(bub)bub.remove();var L=s.say||['Νιάου!'];bub=document.createElement('div');bub.className='zrB';bub.textContent=rd(L);l.appendChild(bub);var w=bub.offsetWidth,q=l.getBoundingClientRect();bub.style.left=Math.max(6,Math.min(q.width-w-6,X+W/2-w/2))+'px';bub.style.top=Math.max(4,Y-bub.offsetHeight-8)+'px';var z=bub;setTimeout(function(){z.remove()},2400)};
 last=Date.now();return true})}
/* το πάτημα το πιάνουμε μόνο αν δεν ήταν για κουμπί */
document.addEventListener('click',function(ev){if(!cur||!ev.isTrusted&&!window.ZTEST)return;var t=ev.target;if(t.closest&&t.closest('button,a,input,select,textarea,[role=button],[onclick]'))return;if(cur.hit(ev.clientX,ev.clientY)){ev.stopPropagation();cur.pet()}},true);
document.addEventListener('visibilitychange',function(){if(document.hidden)gone()});
var seen=[],R=S[g]||[];
function look(){if(document.hidden)return;
 for(var i=0;i<R.length;i++){var s=R[i],e=find(s.on);
  if(s.do==='win'){if(e&&!cur&&seen.indexOf(e)<0&&(!s.if||s.if(e))){seen.push(e);show(s,e)}continue}
  if(!e||cur||Date.now()-last<GAP*1000)continue;
  /* κάθε νέα ζωγραφιά ρίχνει ζάρι μία φορά */
  var k=(e.innerHTML||'').length+'|'+i;if(e.zrK===k)continue;e.zrK=k;if((!s.if||s.if(e))&&free(s,e)&&Math.random()<(s.p||.4)){show(s,e);return}}}
if(R.length){last=Date.now()-(GAP-14)*1000;setInterval(look,1500)}
/* μόνο η ζωγραφιά του, για παιχνίδια που έχουν ήδη δική τους σκηνή με γάτα */
function cat(w,fish){return load().then(function(MY){if(!MY)return'';style();var pw={c:'#ff9a2e',h:'none',m:'none',f:'none',n:'none',s:'none',b:'none',g:'none',e:'none'};try{Object.assign(pw,JSON.parse(localStorage.getItem('seira-pawn')||'{}'))}catch(x){}var h=MY(w?1:0,pw);return fish&&w?h.replace(/<\/g><\/svg>$/,FISH+'</g></svg>'):h})}
window.ZARIS={cat:cat,show:show,gone:gone,find:find,S:S,now:function(i){var s=R[i||0],e=s&&find(s.on);gone();cur=null;return e&&free(s,e)?show(s,e):Promise.resolve(null)}};
})();
