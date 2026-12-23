/* Υπολογιστής με μεγάλη οθόνη: η ίδια σελίδα απλώνεται και μεγαλώνει ώστε να γεμίζει το παράθυρο χωρίς κύλισμα.
   Δεν τρέχει σε κινητό, σε tablet ή όταν το παιχνίδι παίζει στην τηλεόραση. */
(function(){
var MQ=matchMedia('(min-width:1024px) and (min-height:560px) and (hover:hover) and (pointer:fine)');
if(/[?&]tv=/.test(location.search)||!('zoom' in document.documentElement.style))return;
var B=document.body,SK=/^(intro|menu)$/,last=null,busy=0,raf=0,sigL='';
function vis(e){return e&&!e.classList.contains('hide')&&e.getClientRects().length>0}
function clear(e){if(!e)return;['width','max-width','zoom','max-height','margin'].forEach(function(p){e.style.removeProperty(p)});e.removeAttribute('data-pcz')}
function set(e,p,v){e.style.setProperty(p,v,'important')}
/* δοκιμάζει πλάτη και κρατάει αυτό που δίνει τα πιο μεγάλα γράμματα */
function best(e,W,H,ws,mx,hOf){var b=null;set(e,'max-width','none');set(e,'zoom','1');ws.forEach(function(w){if(w>W)w=W;set(e,'width',w+'px');var h=hOf(e),z=Math.min(W/w,H/h,mx);if(!b||z>b.z*1.04)b={w:w,z:z,h:h}});return b}
function hs(e){return e.scrollHeight}
function fit(force){raf=0;if(!MQ.matches){if(B.classList.contains('pcm')){B.classList.remove('pcm');document.querySelectorAll('[data-pcz]').forEach(clear)}return}
  B.classList.add('pcm');B.style.setProperty('--pz',Math.min(1.75,innerHeight/640).toFixed(2));B.style.setProperty('--pf',Math.min(1.9,innerHeight/560).toFixed(2));var o2=document.getElementById('ov2'),o1=document.getElementById('ov'),t=null,k='';
  if(o2&&o2.classList.contains('show')){t=o2.querySelector('.pw');k='p'}else if(o1&&o1.classList.contains('show')){t=o1.querySelector('.stage');k='c'}
  if(!t){t=[].slice.call(document.querySelectorAll('body>section')).filter(function(s){return!SK.test(s.id)&&vis(s)})[0];k='s'}
  if(!t)return;
  var sig=k+t.id+innerWidth+'x'+innerHeight+'|'+[].slice.call(t.querySelectorAll('*')).filter(function(e){return e.offsetParent}).length+'|'+t.textContent.replace(/\d+/g,'').length;
  if(sig===sigL&&last===t&&!force)return;sigL=sig;last=t;busy=1;var y=scrollY,b,W=innerWidth,H=innerHeight;t.setAttribute('data-pcz','1');
  if(k==='s'){var hd=document.querySelector('body>header'),top=hd&&vis(hd)?hd.getBoundingClientRect().bottom+scrollY:0;b=best(t,W-48,H-top-10,/^(setup|cbuild)$/.test(t.id)?[900]:t.id==='hub'?[1240]:[1240,1060,900,760,640,540],1.9,hs);if(b.z<1.25){if(/^(setup|cbuild|hub)$/.test(t.id))b.z=t.id==='hub'?Math.min(1.15,(W-60)/b.w):1.3;else if(b.z<.84){b.z=1;b.w=1000}}var fr=(H-top-10-b.h*b.z)*.4;set(t,'margin',(fr>8?(fr/b.z).toFixed(1):0)+'px auto 0')}
  else if(k==='p'){var pn=t.querySelector('.panel');set(pn,'max-height','none');if(t.querySelector('.flfull,.dlfull')){clear(t);clear(pn)}else{b=best(t,W*.94,H*.93,[1100,900,760,640,520],1.9,hs);if(b.z<.84){b.z=1;b.w=900;set(pn,'max-height',(H*.92)+'px')}pn.setAttribute('data-pcz','1')}}
  else{clear(t);b=null;var r=t.getBoundingClientRect(),z=Math.min(W*.92/r.width,H*.9/r.height,1.9);if(z>1.02)set(t,'zoom',z.toFixed(3))}
  if(b){set(t,'width',b.w+'px');set(t,'zoom',b.z.toFixed(3))}
  if(t.querySelector('#pzCv')&&window.pzCanvas)try{pzCanvas()}catch(e){}
  if(scrollY!==y)scrollTo(0,y);MO.takeRecords();busy=0}
function ask(){if(!raf&&!busy)raf=requestAnimationFrame(function(){fit()})}
var MO=new MutationObserver(ask);MO.observe(B,{childList:true,subtree:true,attributes:true,attributeFilter:['class']});
addEventListener('resize',function(){sigL='';ask()});addEventListener('load',function(){sigL='';ask()},true);if(MQ.addEventListener)MQ.addEventListener('change',function(){sigL='';ask()});ask();window.PCFIT=fit;
})();
