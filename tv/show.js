/* Τα παιχνίδια του σαλονιού με τη δική τους εμφάνιση στην τηλεόραση και στα κινητά των παικτών.
   Τα σχέδια είναι ένα και μόνο: έρχονται από το giatinparea/shows. Αν κάτι δεν φορτώσει, μένει η απλή εμφάνιση. */
(function(){
var D={ntm:1,bb:1,sv:1,drag:1,bach:1,trt:1,agents:1},M={},O='../giatinparea/shows/',A9=0,cur='',lid=null,bgE=null,calm=window.matchMedia&&matchMedia('(prefers-reduced-motion:reduce)').matches;
function js(u){return new Promise(function(ok,no){var e=document.createElement('script');e.src=u;e.onload=ok;e.onerror=no;document.head.appendChild(e)})}
function css(u){if(document.querySelector('link[href="'+u+'"]'))return;var e=document.createElement('link');e.rel='stylesheet';e.href=u;document.head.appendChild(e)}
function art(){return A9=A9||js('../saloni/art.js').then(function(){return js('../saloni/art2.js')}).then(function(){return js('../saloni/retire.js')})}
/* φορτώνει μία φορά το παιχνίδι g και μετά ξαναζωγραφίζει */
function load(g,phone,again){if(!D[g])return null;var m=M[g];if(m&&m.ok)return m;if(m){if(again)m.w=again;return null}m=M[g]={w:again};
  if(phone)css(O+'show.css');css('show.css');
  Promise.all(['kit',g].concat(phone?[]:['tvkit'].concat(g==='drag'?['ntm.tv']:[],g+'.tv')).map(function(f){return fetch(O+f+'.js').then(function(r){if(!r.ok)throw f;return r.text()})}).concat(phone?[]:[art()])).then(function(t){
    var src=t.filter(function(x){return typeof x==='string'}).join('\n');
    m.v=new Function('TVHOST',src+'\n;return{SHOW:SHOW,frame:frame_,defs:GL_+(SHOW.defs||""),W:typeof TVW==="undefined"?0:TVW,SC:typeof TVSC==="undefined"?0:TVSC,X:typeof TVX_==="undefined"?0:TVX_,LAYS:typeof TVLAYS==="undefined"?0:function(K,l){TVLOGO=l;return TVLAYS(K)}};var TVLOGO')(function(vb){return'<svg class="shO up '+m.v.SHOW.host[1]+'" viewBox="'+vb+'" aria-hidden="true">'+ART.DEFS+ART[m.v.SHOW.host[0]](true)+'</svg>'});
    m.logo=m.v.SHOW.logo();m.host=function(){return'<svg class="shO up '+m.v.SHOW.host[1]+'" viewBox="'+m.v.SHOW.host[3]+'" aria-hidden="true">'+ART.DEFS+ART[m.v.SHOW.host[0]](true)+'</svg>'};
    var z=function(){m.ok=1;m.w&&m.w()};if(document.fonts&&document.fonts.load)Promise.race([document.fonts.load('40px Zen','Πασαρέλα'),new Promise(function(r){setTimeout(r,2500)})]).then(z,z);else z()}).catch(function(e){if(window.__TVTEST)console.log('SHOW',e);m.bad=1});return null}
function svg(m,k,x){return'<svg viewBox="0 0 1280 720" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs>'+m.v.defs+'</defs>'+m.v.W[k](x)+'</svg>'}
function back(h,k,old){if(!bgE){bgE=document.createElement('div');bgE.id='shW';document.body.insertBefore(bgE,document.body.firstChild);lid=document.createElement('div');lid.id='shLid';lid.innerHTML='<i></i><i></i>';document.body.appendChild(lid)}
  if(k===cur)return;var was=cur;cur=k;bgE.innerHTML=h;if(was&&!calm){lid.className='';void lid.offsetWidth;lid.className='go'}}
function vars(m){var c=m.v.SHOW.css;for(var k in c)document.body.style.setProperty('--z'+k,c[k])}
function off(){document.body.classList.remove('shx');document.documentElement.classList.remove('shw');if(cur){cur='';bgE.innerHTML=''}}
window.TVSH={off:function(){if(window.NSM)NSM.tv('');off()},art:art,pre:function(g,ph,again){load(g,ph,again)},
 /* μεγάλη οθόνη, μέσα στο παιχνίδι */
 stage:function(f,again){var s=(f.sc||'').split(':'),m=s[0]&&load(s[0],0,again);if(window.NSM)NSM.tv(f.sc,f.h);if(!m){off();return}var k=m.v.SC&&m.v.SC[s[1]]||s[2],x=s[1]==='second'?840:m.v.X?m.v.X(k):0;if(!m.v.W[k])k='ext';vars(m);back(svg(m,k,x),s[0]+k+x);document.body.classList.add('shx')},
 lays:function(f,K){var s=(f.sc||'').split(':'),m=s[0]&&M[s[0]];return m&&m.ok?m.v.LAYS(K,m.logo):[]},
 /* μεγάλη οθόνη, όσο ο αρχηγός ετοιμάζει το παιχνίδι: αφίσα */
 intro:function(g,again){var m=load(g,0,again);if(!m)return'';vars(m);back(svg(m,'ext'),g+'ext');document.body.classList.add('shx');return{logo:m.logo,host:m.host(),say:m.v.SHOW.say}},
 has:function(g){return!!D[g]&&!(M[g]&&M[g].bad)},
 /* κινητό παίκτη */
 phone:function(f,again){var s=((f&&f.sc)||'').split(':'),m=s[0]&&load(s[0],1,again);if(!m){off();return}var S9=m.v.SHOW,b=document.body;vars(m);var k=S9.sc[s[2]]?s[2]:S9.setup;
   back(m.v.frame.length?frameOf(m,k):'',s[0]+k);b.classList.add('shx','shw','sh-'+s[0]);if(S9.light)b.classList.add('shLt');document.documentElement.classList.add('shw')}};
function frameOf(m,k){return m.v.frame(k,m.v.SHOW.sc[k]())}
window.TVSHX=function(f,K){return TVSH.lays(f,K)};
})();
