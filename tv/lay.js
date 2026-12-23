/* Διατάξεις για μεγάλη οθόνη: παίρνουν την οθόνη του παιχνιδιού όπως έρχεται και ξαναστήνουν τα ίδια κομμάτια σε 1280x670.
   Αν κάτι δεν ταιριάζει, το TVLAY γυρίζει false και η σελίδα δείχνει την οθόνη με τον παλιό τρόπο. */
(function(){
var W0=1280,H0=670,old,H,miss,cacheT={},cacheP={},dim={},onload=null,host=null;
function E(h){var d=document.createElement('div');d.innerHTML=h.trim();return d.firstElementChild}
function esc(s){return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;')}
function q(s){return old.querySelector(s)}
function qq(s){return [].slice.call(old.querySelectorAll(s))}
function kids(s){var e=typeof s==='string'?q(s):s;return e?[].slice.call(e.children):[]}
function need(e,s){if(!e)throw new Error('λείπει '+(s||''));return e}
var BOX='position:absolute!important;margin:0!important;padding:0!important;background:none!important;border:0!important;box-shadow:none!important;max-width:none!important;min-height:0!important;animation:none!important;transform:none;';
/* ένα κομμάτι όπως είναι, μεγεθυμένο ώστε να χωράει ακριβώς στο κουτί */
function put(s,x,y,w,h,o){o=o||{};var e=typeof s==='string'?q(s):s;if(!e)return null;
  var b=document.createElement('div'),i=document.createElement('div');b.className=o.c||'';b.style.cssText=BOX+'display:block!important;left:'+x+'px;top:'+y+'px;width:'+w+'px;height:'+h+'px;z-index:'+(o.z||1)+';'+(o.bs||'');
  i.style.cssText='position:absolute;left:0;top:0;width:'+(o.nw?o.nw+'px':'max-content')+';transform-origin:0 0;';e.style.margin='0';if(o.st)e.style.cssText+=';'+o.st;if(o.nw)e.style.width='100%';
  if(e.tagName==='IMG'){var d=dim[e.getAttribute('src')]||[3,4];e.style.cssText+=';width:'+(o.nw||400)+'px!important;height:'+(o.nw||400)*d[1]/d[0]+'px!important;max-width:none!important;max-height:none!important'}
  i.appendChild(e);b.appendChild(i);H.appendChild(b);
  if(o.sx){var k=w/o.nw;e.style.setProperty('height',h/k+'px','important');e.style.setProperty('min-height','0','important');e.style.setProperty('max-height','none','important');e.style.boxSizing='border-box';i.style.transform='scale('+k+')';return b}
  var key=w+'|'+h+'|'+i.outerHTML,c=cacheP[key];if(!c){c=[Math.max(i.offsetWidth,o.nw||0,1),Math.max(i.offsetHeight,1)];if(key.length<20000)cacheP[key]=c}
  var z=Math.min(w/c[0],h/c[1],o.max||99);i.style.transform='translate('+(o.l?0:o.r?w-c[0]*z:(w-c[0]*z)/2)+'px,'+(o.t?0:o.b?h-c[1]*z:(h-c[1]*z)/2)+'px) scale('+z+')';return b}
/* κείμενο: κρατάει το στιλ του και παίρνει τα πιο μεγάλα γράμματα που χωράνε */
function txt(s,x,y,w,h,o){o=o||{};var e=typeof s==='string'?q(s):s;if(!e)return null;var b=document.createElement('div');b.className=o.c||'';
  b.style.cssText=BOX+'display:flex!important;align-items:'+(o.t?'flex-start':'center')+';justify-content:'+(o.l?'flex-start':o.r?'flex-end':'center')+';left:'+x+'px;top:'+y+'px;width:'+w+'px;height:'+h+'px;z-index:'+(o.z||1);
  e.style.cssText+=';margin:0!important;text-align:'+(o.l?'left':'center')+'!important;max-width:100%;line-height:1.14!important;width:auto;flex:none;box-sizing:border-box;'+(o.st||'');b.appendChild(e);H.appendChild(b);
  var key=w+'|'+h+'|'+(o.max||110)+'|'+b.innerHTML.replace(/>\d{1,2}([.:]\d+)?</g,'>00<'),f=cacheT[key];if(!f){var lo=12,hi=o.max||110;while(hi-lo>1){f=(lo+hi+1)>>1;e.style.setProperty('font-size',f+'px','important');if(e.offsetHeight<=h&&e.scrollHeight<=h+2&&e.scrollWidth<=e.clientWidth+1&&e.offsetWidth<=w)lo=f;else hi=f-1}
    e.style.setProperty('font-size',hi+'px','important');f=e.offsetHeight<=h&&e.scrollWidth<=e.clientWidth+1?hi:lo;cacheT[key]=f}
  e.style.setProperty('font-size',f+'px','important');return b}
function T(t,x,y,w,h,o){o=o||{};return txt(E('<div style="font-weight:900;color:'+(o.col||'#fff')+'">'+esc(t)+'</div>'),x,y,w,h,o)}
function bg(x,y,w,h,c,st){var d=document.createElement('div');d.className=c==null?'tvcard':c;d.style.cssText='position:absolute!important;left:'+x+'px;top:'+y+'px;width:'+w+'px!important;height:'+h+'px!important;margin:0!important;padding:0!important;max-width:none!important;min-height:0!important;box-sizing:border-box;z-index:0;'+(st||'');H.appendChild(d);return d}
var COL=['#a52f1d','#1b625e','#7a3fa0','#b0560a','#2458a6','#a02863','#3d6b1c','#6b4a1c','#4b4fae','#8c2f4f','#1f6f8b','#5c5c5c'],PLS=[];
function pl(n){n=String(n||'').replace(/\s+/g,' ').trim();for(var i=0;i<PLS.length;i++)if(PLS[i].n===n)return PLS[i];return null}
function face(n,s){var p=typeof n==='object'&&n||pl(n)||{n:n,k:'#5b4a8a'},l=p.l||String(p.n||'?').charAt(0).toUpperCase();return '<span class="fcw" style="--k:'+esc(p.k||COL[Math.max(0,PLS.indexOf(p))%12])+';width:'+s+'px;height:'+s+'px;font-size:'+Math.round(s*.46)+'px">'+esc(l)+'</span>'}
function faceP(n,x,y,s,o){var p=typeof n==='object'&&n||pl(n),e=E(face(n,s));if(p&&p.f){var im=document.createElement('img');im.className='pfc';im.alt='';im.setAttribute('src',p.f);im.style.cssText='width:'+s+'px;height:'+s+'px';e.textContent='';e.appendChild(im);if(LP)LP(e)}var b=document.createElement('div');b.className=(o&&o.c)||'';b.style.cssText=BOX+'display:block!important;left:'+x+'px;top:'+y+'px;width:'+s+'px;height:'+s+'px;z-index:'+((o&&o.z)||1)+';'+((o&&o.bs)||'');b.appendChild(e);H.appendChild(b);return b}
var LP=null;
/* αποτέλεσμα ή σχόλιο κάτω κάτω, όταν υπάρχει */
function note(sel,x,y,w,h,o){var e=q(sel);if(!e)return false;e.querySelectorAll('button').forEach(function(b){b.remove()});txt(e,x,y,w,h,Object.assign({max:38,st:'padding:8px 22px;border-radius:18px'},o||{}));return true}
function css(t){var s=document.createElement('style');s.textContent=t;H.appendChild(s)}
function opts(list,x,y,w,h,cols,c,nw,g){g=g||12;var n=list.length,r=Math.ceil(n/cols),cw=(w-g*(cols-1))/cols,ch=(h-g*(r-1))/r;list.forEach(function(e,i){put(e,x+(i%cols)*(cw+g),y+Math.floor(i/cols)*(ch+g),cw,ch,{nw:nw,c:c,sx:1})})}
/* ---------- τα παιχνίδια ---------- */
var L=[
/* 1. Ποιος Τα Ξέρει Όλα: κάρτα και σκορ κάτω */
['#ov #flip',function(){var bk=q('#flip').classList.contains('r'),sc=PLS.length>1&&PLS[0].s!=null,h=sc?480:638;
  if(bk){bg(24,16,1232,h,'face back','border-radius:34px;transform:none;display:block');var a=q('#back');txt(a.querySelector('.tag'),80,36,1120,60,{max:44});txt(need(a.querySelector('.a')),80,100,1120,h-120,{max:104,st:'font-weight:900;color:#22102e'})}
  else{bg(24,16,1232,h,'face','border-radius:34px;background:#fff');var im=q('.qmid .pic,.qmid .spq,.qmid img'),st=q('.stealbar');
    put(q('#pbar'),50,34,460,74,{nw:300,l:1});if(st)put(st,540,38,540,66);else if(q('#sbar'))put('#sbar',540,40,380,60);if(q('#qr'))put('#qr',1100,30,120,120);
    var spq=q('.qmid .spq');if(spq)im=null;var Q=need(q('.qmid .q'));if(im){txt(Q,70,136,1120,76,{max:60,st:'color:#22102e;font-weight:900'});put(im,90,216,1100,h-216-14+0,im.tagName==='IMG'?{}:{})}else txt(Q,90,142,1100,h-172,{max:100,st:'color:#22102e;font-weight:900'});
    var tg=q('#front .tag');if(tg)txt(tg,520,98,570,36,{max:27})}
  if(sc){var n=PLS.length,w=Math.min(300,(1232-(n-1)*10)/n),x0=640-(n*w+(n-1)*10)/2;PLS.forEach(function(p,i){var x=x0+i*(w+10),on=p.t;bg(x,514,w,140,'pl'+(on?' on':''),'--pc:'+esc(p.pc||'#2b6cff')+';border-radius:18px;display:block');var s=Math.min(74,w*.36);faceP(p,x+12,528,s);T(p.n,x+s+20,522,w-s-28,54,{max:32,l:1});T(p.s,x+s+20,580,w-s-28,68,{max:58,l:1})})}}],
/* 2. The Floor και κάθε μονομαχία: ίδιο στήσιμο, πιο μεγάλο */
['.flfull #fit',function(){bg(300,70,680,530,'fitem','background:#fff;border-radius:28px;display:block');var F=q('#fit'),im=F.querySelector('img,svg,.flemo,.flsw'),pre=F.querySelector('.flpre'),t=F.querySelector('.fltxt,.big2'),y=90;
  txt('.flcat',300,6,680,56,{max:44,st:'color:#fff'});if(pre){txt(pre,320,84,640,t&&!im?120:70,{max:46,st:'color:#6a5878;font-weight:700'});y=t&&!im?210:160}
  if(im){if(im.tagName==='svg')put(im,324,y,632,590-y,{nw:300,st:'height:300px;max-height:none;color:#22102e'});else put(im,324,y,632,590-y,im.tagName==='IMG'?{}:{})}else if(t)txt(t,326,y,628,590-y,{max:120,st:'color:#22102e;font-weight:900'});
  ['0','1'].forEach(function(k){var i=+k,c=need(q('#fc'+k)),x=i?994:16,on=c.classList.contains('on'),lo=c.classList.contains('low'),f=c.querySelector('.fcw'),b=c.querySelector('b');if(f){f.style.cssText=f.style.cssText.replace(/(width|height|font-size):[^;]+;?/g,'')+';width:92px;height:92px;font-size:42px';put(f,x+35,56,200,200,{bs:on?'':'opacity:.45'})}
    txt(q('#ft'+k),x,272,270,140,{max:104,st:'font-weight:900;color:'+(lo?'#ffd23f':'#fff')+(on?'':';opacity:.55')});txt(b,x,420,270,70,{max:46,st:'color:#fff;font-weight:900'+(on?'':';opacity:.55')})});
  var a=q('#fans');if(a&&a.textContent.replace(/\u00a0/g,'').trim())txt(a,300,606,680,58,{max:46,st:'color:#ffd23f;font-weight:900'})}],
/* 3. Ένας Εναντίον Όλων: ερώτηση αριστερά, τοίχος δεξιά */
['#ovs .ovarc',function(){var o=qq('.ovopt'),Q=q('.ovq');put('.ovarc',670,120,590,340,{nw:420});put('.ovpl',690,484,550,80);if(q('.timer'))txt('.timer',890,16,150,90,{max:84});
  if(!Q){bg(24,60,630,540,'tvcard');put(need(q('.tvcat')),64,200,550,250);txt('.tvsub',50,90,580,90,{max:36});return}
  var n=q('.ovres')||q('.tvhost'),d=n?1:0;txt(Q,40,24,610,d?170:220,{max:60,l:1,st:'font-weight:900'});opts(o,40,d?206:262,610,d?280:350,1,'ovopts',330);
  if(q('.ovres'))note('.ovres',40,506,610,150,{max:34});else if(d)note('.tvhost',40,506,610,150,{max:32})}],
/* 4. Αδύναμος κρίκος */
['#wl .wlplay .wlladder',function(){var L=q('.wlladder'),b=need(L.querySelector('.bank')),R=kids(L).filter(function(e){return e!==b}),n=R.length,s=Math.min(56,500/n);R.forEach(function(e,i){put(e,24,10+i*s,176,s-2,{c:'wlladder',nw:88})});put(b,24,520,176,140,{c:'wlladder',nw:100});
  if(q('.wlring'))put('.wlring',1110,12,140,140);put('.wlrow',330,10,640,120,{nw:260});put('.wlplate',490,128,320,62);var wt=q('.wltop small');if(wt){var wb=wt.querySelector('b');T('Ταμείο',216,30,150,40,{max:30,col:'#cfe0ff'});T(wb?wb.textContent:'',216,70,150,70,{max:60,col:'#ffd23f'})};
  bg(220,206,1036,448,'wlq','border-radius:26px');txt(need(q('.wlq p')),270,226,936,408,{max:92,st:'font-weight:900'})}],
/* 5. Κυνηγητό: η σκάλα */
['#chase .chdg .chlad',function(){bg(20,14,280,642,'','background:#070912;border:3px solid #ffffff2a;border-radius:24px');var R=kids('.chlad'),s=(642-14)/R.length;R.forEach(function(e,i){put(e,32,22+i*s,256,s-6,{nw:110,c:'chdg',st:'min-height:0;font-size:14px;border-radius:8px;display:flex;align-items:center;justify-content:center',sx:1})});
  bg(320,14,936,642,'tvcard');if(q('.chdg .tvchip'))put('.chdg .tvchip',344,28,300,46,{l:1});if(q('.chT,#chT'))txt('#chT',1110,24,130,70,{max:64});var h=q('.tvhost,.chres'),d=h?1:0;txt(need(q('.chq')),360,80,856,d?150:180,{max:76,st:'font-weight:900'});
  opts(qq('.chopt'),352,d?240:284,872,d?300:350,1,'chopts',460);if(d)txt(h,352,554,872,90,{max:32,st:'padding:8px 20px;border-radius:16px'})}],
/* 6. Το Μυαλό της Παρέας */
['#brn .brlad ~ .tvcard .brq',function(){put('.brlad',24,4,1232,118,{nw:800});var P=kids('.brppl'),n=P.length,o=qq('.ovopt'),sv=q('.brsvg'),an=q('.brans'),hs=q('.ovres')||an;bg(24,126,1232,370,'tvcard');var tm=!!q('.timer');if(tm)txt('.timer',1080,134,150,84,{max:76});
  var x=sv?70:90,w=sv?600:tm&&!o.length?960:1100,hq=o.length?120:hs?200:310;txt('.brq',x,150,o.length&&!sv?980:w,hq,{max:o.length?62:100,st:'font-weight:900'});if(sv)put(sv,700,140,370,342);
  if(o.length)opts(o,x-20,278,w+40,hs?112:200,sv?2:Math.min(4,o.length),'ovopts',o.length>3&&!sv?150:230);if(hs)txt(hs,x,o.length?398:372,w,o.length?94:104,{max:54,st:'padding:6px 22px;border-radius:16px'});
  var s=Math.min(200,1220/n);P.forEach(function(e,i){put(e,640-n*s/2+i*s+6,506,s-12,156,{c:'brppl'})})}],
/* 7. Μεγάλη Σκάλα: σκάλα αριστερά, ερώτηση δεξιά */
['#tvl .tvlx.glass ~ .tvlmain,#tvl .tvlx ~ .tvlmain',function(){var g=q('.tvlx');put(g,24,16,500,638,{nw:360,st:'height:459px;width:360px'});bg(544,16,712,638,'tvcard');var Q=q('.tvq'),o=kids('.tvans');
  if(!Q||!o.length){var c=need(q('.tvlmain>.tvcard'));c.style.cssText+=';background:none!important;box-shadow:none!important;border:0!important';put(c,560,30,680,610,{nw:430});return}
  var tm=!!q('.tvtime');if(tm)put('.tvtime',1130,30,106,86);var ch=qq('.tvqtop .tvchip');if(ch[1]||ch[0])put(ch[1]||ch[0],566,40,280,52,{l:1});var h=q('.tvhost'),d=h?1:0;txt(Q,576,tm?124:40,650,d?170:180,{max:62,st:'font-weight:900'});opts(o,566,d?224:320,668,d?300:320,1,'tvans',360,8);if(d)txt(h,566,538,668,104,{max:30,st:'padding:8px 18px;border-radius:16px'})}],
/* 8. Τροχός: η φράση πάνω, ο τροχός μισός κάτω */
['#tvw .tvboard',function(){var W=q('.tvwheel'),R=qq('.tvrow');if(R.length>=4)[R[0],R[3]].forEach(function(r){if(!r.querySelector('.l'))r.remove()});var ro=qq('.tvrow').length;put('.tvwtop',340,8,600,52);put('.tvboard',24,66,1232,ro>2?300:226,{nw:760});
  var M=q('.tvwmsg'),s=kids('.tvwsc');if(!W){s.forEach(function(e,i){put(e,24+i*(1232/s.length),ro>2?376:304,1232/s.length-10,84,{c:'tvwsc'})});var P=q('.tvwplay')||q('.tvcard');if(P){put(P,60,ro>2?466:396,1160,ro>2?196:264,{nw:620})}return}
  put(W,ro>2?390:290,ro>2?378:318,ro>2?500:700,ro>2?500:700,{st:'width:380px;height:380px'});var n=s.length,lh=Math.ceil(n/2),st=Math.min(120,330/lh);s.forEach(function(e,i){put(e,i<lh?16:1000,(ro>2?390:380)+(i%lh)*st,264,st-14,{c:'tvwsc'})});H.style.overflow='hidden';if(M&&M.textContent.trim())txt(M,340,ro>2?368:296,600,60,{max:40,z:5,st:'background:#1d1033;color:#ffd23c;border-radius:16px;padding:6px 20px;font-weight:900'})}],
/* 9. Γραμμή του Χρόνου: το σκοινί σε όλο το πλάτος */
['#tvt .tvrope .tvpin',function(){var s=kids('.tvtsc'),n=s.length,w=Math.min(250,1248/n);s.forEach(function(e,i){put(e,640-n*w/2+i*w,10,w-10,60,{c:'tvtsc'})});var big=q('.tvcard .tvpol'),h=q('.tvhost'),P=qq('.tvrope .tvpin'),t=q('.tvcard .tvsub');
  if(big){put(big,500,78,280,280);if(h)txt(h,800,120,450,190,{max:38,st:'padding:12px 22px;border-radius:20px'});if(t&&!h)txt(t,30,110,440,200,{max:58,l:1,st:'font-weight:900;opacity:1'})}else{var c=need(q('.tvcard'));put(c,240,80,800,274,{nw:520})}
  bg(16,368,1248,14,'','background:#8a5a2b;border-radius:9px;border:2px solid #3a2412');var m=P.length,cw=Math.min(300,1240/m);P.forEach(function(e,i){put(e,640-m*cw/2+i*cw,366,cw,298,{c:'tvrope',t:1})})}],
/* 10. Ασανσέρ: οι δύο κάρτες δίπλα δίπλα */
['#lift .lfb2 ~ .tvcard .lfcard ~ .lfcard',function(){var s=kids('.lfsc'),n=s.length,w=Math.min(204,1012/n),c=qq('.lfcard'),S='display:flex;flex-direction:column;justify-content:center;align-items:center';s.forEach(function(e,i){put(e,250+i*w,12,w-8,52,{c:'lfsc'})});put('.lfb2',24,16,200,640,{nw:84});
  put(c[0],244,84,496,470,{nw:300,sx:1,st:S});put(c[1],760,84,496,470,{nw:300,sx:1,st:S});var r=q('.ovres'),v=q('.lfvs');if(r)txt(r,244,566,1012,92,{max:42,st:'padding:8px 24px;border-radius:18px'});else if(v)T('Το επόμενο είναι πάνω ή κάτω;',244,568,1012,84,{max:54,col:'#22102e'})}],
/* 11. Name That Tune: ο δίσκος αριστερά */
['#ntt .rddisc ~ .rdpl',function(){var h=q('#nttMain h1')||q('h1'),D=q('.rddisc'),P=kids('.rdpl'),n=P.length,co=n>8?3:2,R=Math.ceil(n/co),t=q('.rdtip'),bd=q('.rdnote'),cl=(q('#nttMain')||{}).className||'rd';D.style.cssText+=';height:326px;flex:none';put(D,10,40,620,600,{c:cl+' '+D.className.replace('rddisc',''),nw:350});
  if(h)txt(h,640,16,616,110,{max:64,c:'rd'});var cw=(616-10*(co-1))/co,ch=(430-10*(R-1))/R;P.forEach(function(e,i){put(e,644+(i%co)*(cw+10),136+Math.floor(i/co)*(ch+10),cw,ch,{nw:Math.min(200,cw*200/ch*.75),c:'rd rdpl n'+n,sx:1})});T(bd?'Η μουσική δεν φορτώνει. Δείτε το κινητό του αρχηγού.':t&&!/Πάτα/.test(t.textContent)?t.textContent:'Όποιος το ξέρει, πατάει το κινητό του!',644,580,612,76,{max:32,col:'#22102e'})}],
/* 12. Lip Sync: ένας απέναντι στον άλλον, ζωντανή μπάρα */
['#lsb .lsbstage',function(){var st=q('.lsbstage'),nm=qq('.lsbvs .a,.lsbvs .b').map(function(e){return e.textContent.replace(/\s+/g,' ').trim()}),who=need(st.querySelector('b')).textContent,sm=st.querySelector('small');if(nm.length<2)throw 0;var solo=nm.indexOf(who.trim())>=0&&who.indexOf('&')<0?who.trim():'';st.querySelector('b').remove();if(sm)sm.remove();
  put(st,60,14,1160,540,{nw:560,sx:1});nm.forEach(function(n,i){var x=i?910:190,dimm=solo&&solo!==n;faceP(n,x,250,180,{z:3,bs:dimm?'opacity:.35':''});T(n,x-85,436,350,86,{max:62,z:3,col:i?'#7ad0ff':'#ff7a93'})});if(q('.timer'))txt('.timer',540,270,200,170,{max:140,z:3});
  var v=FR.v||[0,0],s=v[0]+v[1],p=s?Math.round(100*v[0]/s):50;bg(60,574,1160,78,'','background:#38b6ff;border:5px solid #fff;border-radius:99px;overflow:hidden').innerHTML='<div style="position:absolute;left:0;top:0;bottom:0;width:'+p+'%;background:#ff5f86;transition:width .5s"></div>';T(v[0],90,580,200,66,{max:50,l:1,z:2});T(v[1],990,580,200,66,{max:50,r:1,z:2});if(!s)T('Στηρίξτε από τα κινητά σας!',300,582,680,62,{max:38,z:2,col:'#1d1033'})}],
/* 13. Προδότες: το τραπέζι σε όλη την οθόνη */
['#trt .trtring',function(){var R=q('.trtring'),n=kids(R).length-1,s=n>14?66:n>9?78:92,h=q('.tvh'),v=q('.trtvote'),t=q('.timer');if(h)txt(h,30,12,v?380:460,60,{max:38,l:1});if(t)txt(t,1080,12,170,100,{max:88});R.style.setProperty('--s',s+'px');
  R.querySelectorAll('.fcw').forEach(function(e){e.style.width=e.style.height=s+'px';e.style.fontSize=s*.46+'px'});R.querySelectorAll('img').forEach(function(e){e.style.width=e.style.height=s+'px'});R.querySelectorAll('small').forEach(function(e){e.style.fontSize='19px'});R.querySelectorAll('.tb i').forEach(function(e){e.remove()});var b=R.querySelector('.tb b');if(b)b.style.fontSize='44px';put(R,60,88,1160,574,{nw:860,sx:1});
  if(v){if(b)b.style.visibility='hidden';put(v,470,290,340,190,{z:6})}else{var x=q('.trtleft,.tvsub');if(x&&!t&&x.textContent.trim())txt(x,860,14,400,64,{max:30})}}],
/* 14. Πράκτορες: οι λέξεις παντού */
['#agents .aggrid',function(){var B=kids('.agbar'),g=qq('.agc'),co=5,ro=Math.ceil(g.length/co),SB={nw:130,c:'agbar',sx:1,st:'display:grid;place-items:center;font-size:22px;line-height:1;padding:0;transform:none'},c=q('.agcl'),r=q('.ovres'),sm=[];var a=q('.agbar .r'),b=q('.agbar .b');if(a)put(a,20,10,260,86,SB);if(b)put(b,1000,10,260,86,SB);
  if(r)txt(r,300,8,680,90,{max:40,st:'padding:6px 20px;border-radius:14px'});else if(c)txt(c,300,6,680,92,{max:46});else if(q('.ovqtop'))put('.ovqtop',300,18,680,70,{nw:260});
  var ch=(556-8*(ro-1))/ro;g.forEach(function(e,i){var n=e.textContent.trim().length;e.style.fontSize=(n>9?13.5:n>8?14.5:n>7?16:18)+'px';put(e,20+(i%co)*250,106+Math.floor(i/co)*(ch+8),240,ch,{nw:150,c:'aggrid',sx:1})})}],
/* 15. Dealer: ποσά στις άκρες, κουτιά στη μέση */
['#deal .dlst2 ~ .dlgrid',function(){var g=qq('.dlgrid .dlbox'),n=g.length,co=6,ro=Math.ceil(n/co);put('.dlcol.lo',20,14,230,642,{nw:104,sx:1,st:'grid-auto-rows:1fr'});put('.dlcol.hi',1030,14,230,642,{nw:112,sx:1,st:'grid-auto-rows:1fr'});put('.dlscr',270,14,170,116,{nw:170,st:'height:116px;min-height:0'});var s=q('.dlsay');if(s)txt(s,450,16,410,108,{max:36});if(q('.dlmid .fcw'))put('.dlmid .fcw',890,14,112,112);
  var ch=(516-10*(ro-1))/ro;g.forEach(function(e,i){put(e,270+(i%co)*125,140+Math.floor(i/co)*(ch+10),116,ch,{nw:62,c:'dlgrid',sx:1})})}],
/* 16. Next Top Model: φωτογραφία και κάρτες κριτών · 17. Drag Race: η φωτογραφία σε όλο το ύψος */
['#ntm .ntov,#ntm .ntovres',function(){var dr=document.body.classList.contains('dr'),im=qq('.ntgal img'),col=dr?'#7a0f4f':'#c2185b',nm=need(q('.ntname')),fw=nm.querySelector('.fcw'),R=qq('.ntovr'),G=qq('.ntgiven .ntmini'),nt=(q('.ntcard .ntsm')||{}).textContent||'',J=R.length?R.map(function(r){var s=r.querySelector('.sel');return{n:r.querySelector('b').textContent,v:s?s.textContent:null}}):G.map(function(g){return{n:g.querySelector('small').textContent,v:g.querySelector('b').textContent}}),got=J.filter(function(j){return j.v!=null}).length,all=got===J.length&&!R.length,av=q('.ntovavg'),host=q('.nthost');
  if(fw)fw.remove();var name=nm.textContent.replace(/\s+/g,' ').trim(),pw=im.length>1?620:im.length?540:0;im.slice(0,2).forEach(function(e,i,A){put(e,20+i*(A.length>1?300:0),dr||A.length>1?10:56,A.length>1?292:500,A.length>1?650:dr?650:604,{nw:400})});
  var x=pw?pw+10:24,w=1256-x;
  if(dr){put('.ntlogo',x,14,w,130);bg(x,160,w,av?210:300,'ntcard');if(av){T(name,x+20,170,w*.55,190,{max:64,col:col});put(av,x+w*.6,170,w*.36,190)}else{if(fw)put(fw,x+20,190,pw?200:240,240);T(name,x+(fw?240:20),190,w-(fw?260:40),140,{max:72,col:col});T(nt,x+(fw?240:20),340,w-(fw?260:40),90,{max:34,col:'#22102e'})}
    if(av){var g=J.length,c=g>6?4:Math.min(g,3),r=Math.ceil(g/c),cw=(w-10*(c-1))/c,ch=(280-10*(r-1))/r;J.forEach(function(j,i){var X=x+(i%c)*(cw+10),Y=384+Math.floor(i/c)*(ch+10);bg(X,Y,cw,ch,'ntcard');T(j.v,X+8,Y+4,cw-16,ch*.66,{max:90,col:col});T(j.n,X+8,Y+ch*.66,cw-16,ch*.3,{max:28,col:'#22102e'})})}
    else T('🗳️ Ψήφισαν '+got+' από '+J.length,x,490,w,130,{max:58,col:col})}
  else{if(im.length===1)T(name,20,2,500,52,{max:44,col:col});put('.ntlogo',x,6,av?w*.6:w,av?110:110);if(av)put(av,x+w*.64,4,w*.34,114);if(!pw||im.length>1)T(name,x,118,w,46,{max:38,col:col});
    var y0=!pw||im.length>1?170:128,g=J.length,c=g>9?4:g>4?3:2,r=Math.ceil(g/c),cw=(w-10*(c-1))/c,ch=(660-y0-10*(r-1))/r;J.forEach(function(j,i){var X=x+(i%c)*(cw+10),Y=y0+Math.floor(i/c)*(ch+10),s=Math.min(84,ch*.32,cw*.26);bg(X,Y,cw,ch,'ntcard');faceP(j.n,X+14,Y+12,s);T(j.n,X+s+22,Y+10,cw-s-34,s+4,{max:38,l:1,col:'#22102e'});T(all?j.v:j.v!=null?'✓':'?',X+14,Y+s+14,cw-28,ch-s-22,{max:128,col:all||j.v==null?col:'#1fa35b'})})}}],
/* η φωτογραφία την ώρα της πασαρέλας και της κριτικής */
['#ntm .ntgal img,#ntm .ntslot img',function(){if(q('.ntcer,.ntres,.ntlist,.ntfin'))throw 0;var im=qq('.ntgal img,.ntslot img'),nm=need(q('.ntname')),dr=document.body.classList.contains('dr'),col=dr?'#7a0f4f':'#c2185b',cr=q('.ntcrit'),t=q('.nttimer,.timer,.ntclock'),n=Math.min(3,im.length);if(!cr&&qq('.ntname').length>1)throw 0;
  var pw=n>1?Math.min(820,n*400):540,x=pw+20,w=1256-x;im.slice(0,n).forEach(function(e,i){put(e,16+i*(pw/n),10,pw/n-8,650,{nw:400})});put('.ntlogo',x,10,w,120);var fw=nm.querySelector('.fcw');if(fw)fw.remove();bg(x,146,w,508,'ntcard');T(nm.textContent.replace(/\s+/g,' ').trim(),x+16,160,w-32,100,{max:72,col:col});
  if(cr)txt(cr,x+24,270,w-48,360,{max:46});else{var P=qq('.ntv,.ntvar,.ntbar,.nttask').slice(0,3),y=270;if(t){put(t,x+w/2-90,480,180,160)}P.forEach(function(e){put(e,x+16,y,w-32,(t?200:360)/P.length-8,{nw:Math.min(430,w*.8)});y+=(t?200:360)/P.length})}}],
/* 18. Μεγάλη Αδελφή: οι κάμερες γεμίζουν την οθόνη */
['#bb .bbhouse',function(){var h=q('.bbhouse'),n=kids(h).length,co=n<=2?2:n<=6?3:n<=8?4:5,nom=!!h.querySelector('.nom'),t=q('.tvh'),ho=q('.tvhost'),ey=q('.bbeyes'),ro=Math.ceil(n/co),fr=n%co!==0&&!nom&&n>2,top=nom||!fr?80:0,bot=nom&&ho?100:0,H1=670-top-bot-20,cw=n<=2?300:n<=6?208:180;h.style.cssText+=';display:grid;grid-template-columns:repeat('+co+',1fr);gap:8px';css('.bbhouse>div::before{height:128px!important}.bbhouse .bbface{margin:22px 0!important}');
  if(top&&t)txt(t,40,10,1200,64,{max:48});put(h,16,top+10,1248,H1,{nw:cw*co+8*(co-1)});if(fr){var fx=(n%co)/co*1000+150+130/co;if(ey)put(ey,960-(co>3?20:0),70+(ro-1)*H1/ro,co>3?260:300,140);if(t)txt(t,930,220+(ro-1)*H1/ro,340,80,{max:48})}if(bot)txt(ho,60,576,1160,84,{max:36,st:'padding:8px 24px;border-radius:18px'})}],
/* 19. Survivor: οι δάδες τεράστιες */
['#sv .svtorches',function(){var P=kids('.svtorches'),n=P.length,w=Math.min(340,1200/n),Q=qq('.svq p');if(q('.tvh'))txt('.tvh',140,8,1000,80,{max:58});P.forEach(function(e,i){put(e,640-n*w/2+i*w+8,92,w-16,Q.length?420:540,{c:'svtorches'})});if(Q.length){bg(60,526,1160,128,'tvcard');txt(Q[Math.floor(Date.now()/9000)%Q.length],90,536,1100,108,{max:44,st:'font-style:normal;opacity:1'})}}],
/* 20. Εργένης: οι μνηστήρες στη σειρά */
['#bach .trtnames button',function(){var B=qq('.trtnames button').filter(function(b){return b.querySelector('.fcw')}),n=B.length;if(!n)throw 0;var h=need(q('.bcbox')||q('.tvhost')),t=q('.timer'),co=n>6?Math.ceil(n/2):n,ro=Math.ceil(n/co),w=Math.min(312,1240/co),ch=(404-10*(ro-1))/ro,bw=t?1040:1232;bg(24,14,bw,220,'tvcard');txt(h,60,24,bw-72,200,{max:54,st:'background:none;padding:0'});if(t){bg(1076,14,180,220,'tvcard');txt(t,1086,34,160,180,{max:96})}
  B.forEach(function(b,i){var r=Math.floor(i/co),c=r<ro-1?co:n-co*(ro-1),x=640-c*w/2+(i%co)*w+6,y=250+r*(ch+10),f=b.querySelector('.fcw'),s=Math.min(w-60,ch*.52);bg(x,y,w-12,ch,'tvcard');f.style.cssText=f.style.cssText.replace(/(width|height|font-size):[^;]+;?/g,'')+';width:90px;height:90px;font-size:41px;margin:0';f.classList.remove('in');put(f,x+(w-12-s)/2,y+ch*.08,s,s);T(b.textContent.trim(),x+8,y+ch*.66,w-28,ch*.26,{max:46,col:'#5a1226'})})}],
/* 21. Για ΕΜΑΣ: χαρτάκι αριστερά, φάτσες δεξιά */
['#usg .usquote',function(){var N=qq('.ussc>div').map(function(d){return[d.querySelector('b').textContent.trim(),(d.querySelector('span')||{}).textContent||'']}),n=need(N.length,'παίκτες')&&N.length,rv=q('.usreveal'),sel={},c=n>6?2:1,r=Math.ceil(n/c),h=(642-8*(r-1))/r,lw=c>1?660:760,x0=lw+44,cw=(1256-x0-8*(c-1))/c;qq('.uscard button.on,.uscard button.sel').forEach(function(b){sel[b.textContent.trim()]=1});
  bg(24,12,lw,642,'uscard');txt(need(q('.ussub')),54,22,lw-60,112,{max:38});put('.usquote',64,150,lw-80,rv?360:480,{nw:rv?360:300,sx:1,st:'display:grid;place-items:center;font-size:'+(q('.usquote').textContent.length>70?24:32)+'px;line-height:1.15'});if(rv)txt(rv,50,526,lw-52,116,{max:42,st:'padding:8px 20px;border-radius:18px;margin:0'});
  var own=rv?rv.textContent:'';N.forEach(function(p,i){var x=x0+(i%c)*(cw+8),y=12+Math.floor(i/c)*(h+8),s=Math.min(92,h-20),me=rv&&own.indexOf(p[0])>=0;bg(x,y,cw,h,'uscard',me?'outline:7px solid #e8542a;outline-offset:-7px':'');faceP(p[0],x+14,y+(h-s)/2,s);T(p[0],x+s+26,y+6,cw-s-120,h-12,{max:42,l:1,col:'#22102e'});T(sel[p[0]]?'✓':p[1],x+cw-96,y+6,84,h-12,{max:sel[p[0]]?64:40,col:sel[p[0]]?'#1fa35b':'#c8371f'})})}],
/* 22. Πες το, Παίξ' το: η ζωγραφιά παντού */
['#ppz #pzCv',function(){var c=q('#pzCv');bg(20,14,1240,642,'tvcard','background:#fff!important');var pb=document.createElement('div');pb.style.cssText='position:absolute!important;left:40px;top:24px;width:1200px;height:622px';c.style.cssText='display:block;width:1200px!important;height:622px!important;max-width:none!important;max-height:none!important;object-fit:contain;border:0!important;margin:0';pb.appendChild(c);H.appendChild(pb);if(q('.tvchip'))put('.tvchip',40,26,360,60,{l:1,z:3});if(q('.timer'))txt('.timer',1080,20,170,96,{max:84,z:3})}],
/* 23. Game night: όλα τα πλακάκια μαζί */
['#hub .hbgrid .hbg',function(){var g=qq('.hbg'),n=g.length,co=n>21?8:7,ro=Math.ceil(n/co),s=kids('.hbscore'),k=s.length,sw=Math.min(186,920/k),bgs=g.map(function(e){return getComputedStyle(e).background||getComputedStyle(e).backgroundColor});put('.hblogo',20,8,300,80);s.forEach(function(e,i){put(e,340+i*sw,8,sw-8,84,{c:'hbscore'})});var cw=(1248-8*(co-1))/co,ch=(556-8*(ro-1))/ro;
  g.forEach(function(e,i){e.querySelectorAll('small,em').forEach(function(x){x.remove()});var b=e.querySelector('b');if(b)b.style.fontSize='12.5px';e.style.setProperty('background',bgs[i],'important');put(e,16+(i%co)*(cw+8),104+Math.floor(i/co)*(ch+8),cw,ch,{nw:122,c:'hbgrid',sx:1})})}]
];
/* ---------- */
var TM=/^(ft0|ft1|qt|qr|wlClk|wlArc|ovT|chT|brT|tvlT|tvlCT|lsbT|trtT|pzT|bcT|bbT|svT|agT|tvtST|tvwFT|bt)$/,FR={},lastK='',lastOn=false;
function key(h){return h.replace(/<([a-z]+)([^>]*\bid="([A-Za-z0-9]+)"[^>]*)>([^<]*)/g,function(m,t,a,id){return TM.test(id)?'<'+t+'#'+id+'>':m}).replace(/tvcv:[a-z0-9]+/g,'tvcv')}
/* μόνο το ρολόι άλλαξε: δεν ξαναστήνεται τίποτα */
function ticks(lay,h){var d=document.createElement('template');d.innerHTML=h;d.content.querySelectorAll('[id]').forEach(function(s){if(!TM.test(s.id))return;var t=lay.querySelector('#'+s.id);if(!t)return;if(!s.children.length&&t.textContent!==s.textContent)t.textContent=s.textContent;var p=s.style&&s.style.getPropertyValue('--p');if(p)t.style.setProperty('--p',p);var o=s.getAttribute('stroke-dashoffset');if(o)t.setAttribute('stroke-dashoffset',o);
  ['low','hot','red'].forEach(function(c){t.classList.toggle(c,s.classList.contains(c))})})}
function warm(root){root.querySelectorAll('img').forEach(function(e){var s=e.getAttribute('src');if(!s||dim[s])return;if(e.naturalWidth){dim[s]=[e.naturalWidth,e.naturalHeight];return}var i=new Image();i.onload=function(){dim[s]=[i.naturalWidth||3,i.naturalHeight||4];lastK='';if(onload)onload()};i.src=s})}
window.TVLAY=function(stg,f,pics,again){
  onload=again;var lay=document.getElementById('layh'),h=f.h||'',fail=function(){lastK='';lastOn=false;if(lay)lay.style.display='none';return false};if(!h||f.m&&!f.h)return fail();
  if(!lay){lay=document.createElement('div');lay.id='layh';lay.innerHTML='<div id="tvfit" class="tvly"></div>';stg.appendChild(lay);host=document.createElement('div');host.id='lbh';host.innerHTML='<div id="tvfit" class="tvly"></div>';stg.appendChild(host)}
  var show=function(){lay.style.display='';var k=Math.min(stg.clientWidth/W0,stg.clientHeight/H0);lay.style.transform='translate('+(stg.clientWidth-W0*k)/2+'px,'+(stg.clientHeight-H0*k)/2+'px) scale('+k+')';return true};
  var k=f.b+key(h)+JSON.stringify(f.p||0)+JSON.stringify(f.v||0);if(k===lastK){if(lastOn)ticks(lay.firstChild,h);return lastOn?show():false}
  lastK=k;lastOn=false;var box=host.firstChild;box.innerHTML='';var t=document.createElement('template');t.innerHTML=h;t.content.querySelectorAll('.quip').forEach(function(e){e.remove()});pics(t.content);LP=pics;PLS=f.p||[];FR=f;
  var fn=null;for(var i=0;i<L.length&&!fn;i++)if(t.content.querySelector(L[i][0]))fn=L[i][1];if(!fn){lay.style.display='none';return false}
  var tries=L.filter(function(l){return t.content.querySelector(l[0])}),src=t.innerHTML;
  for(i=0;i<tries.length;i++){try{box.innerHTML='';t=document.createElement('template');t.innerHTML=src;var r0=t.content.firstElementChild,all=[].slice.call(t.content.children);if(all.length>1)r0=all.filter(function(e){return e.matches(tries[i][0].split(' ')[0])||e.querySelector(tries[i][0].split(' ').pop())})[0]||r0;
    r0.classList.remove('show');r0.classList.add('tvlyr');r0.style.cssText='display:block!important;position:absolute!important;left:0;top:0;width:1280px!important;height:670px!important;padding:0!important;margin:0!important;transform:none!important;animation:none!important;max-width:none!important;max-height:none!important;overflow:visible!important';
    old=document.createElement('div');old.className='tvlyo';old.style.cssText='position:absolute;left:0;top:0;width:900px;visibility:hidden';while(r0.firstChild)old.appendChild(r0.firstChild);H=document.createElement('div');H.style.cssText='position:absolute;left:0;top:0;width:1280px;height:670px';r0.appendChild(old);r0.appendChild(H);box.appendChild(r0);warm(old);if(window.TVOLD)window.TVOLD(box);
    tries[i][1]();old.remove();if(r0.classList.contains('ov'))r0.classList.add('show');var d=document.createElement('div');d.appendChild(r0);tvMorph(lay.firstChild,d);lastOn=true;return show()}catch(e){if(window.__TVTEST)console.log('LAY '+tries[i][0]+' '+(e&&e.message||e))}}
  lay.style.display='none';return false};
window.TVLAYfit=function(stg){var l=document.getElementById('layh');if(l&&lastOn){var k=Math.min(stg.clientWidth/W0,stg.clientHeight/H0);l.style.transform='translate('+(stg.clientWidth-W0*k)/2+'px,'+(stg.clientHeight-H0*k)/2+'px) scale('+k+')'}};
})();
