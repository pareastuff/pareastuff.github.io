/* Οι Βασίλισσες της Παρέας στη μεγάλη οθόνη. Τα κοινά με την Πασαρέλα (πασαρέλα, κριτική, αποτελέσματα) έρχονται από το ntm.tv.js. */
const DC_=(a,b,c)=>[0,1].map(k=>at_(k?1280:0,0,[k?-1:1,1],p_('M0-10H250Q240 300 190 440Q230 600 224 730H0Z',a,9)+[50,100,150,196].map(x=>l_(`M${x} 0Q${x+8} 300 ${x-14} 730`,b,9,'opacity=".7"')).join('')+p_('M96 430Q160 470 212 430L208 460Q160 496 98 462Z',c,6))).join('')+p_('M0 0H1280V50'+n_(13,i=>`Q${1230-i*100} 112 ${1180-i*100} 50`)+'Z',a,9)+l_('M0 54'+n_(13,i=>`Q${50+i*100} 116 ${100+i*100} 54`),c,8);
const LP_=(x,y,s)=>lips_(x,y,s);
TVW={
 ext:()=>B_('url(#dN)')+n_(40,i=>c_((i*173)%1280,(i*61)%300,1.5+i%3*.7,'#fff',0,'opacity=".7"'))+BM_(['#fff','#ffc52e'],[60,1230])+r_(300,250,680,420,16,'#ff9bd0',10)+n_(9,i=>r_(322+i*76,262,30,400,8,'#ff5ca8',6))+p_('M264 282H1016L980 180H300Z','#ffc52e',10)+bulbs_(290,268,990,268,24)+LP_(640,232,.5)+r_(560,400,160,270,12,'#3a0a4a',9)+`<path d="M560 670L380 730H900L720 670Z" fill="#d61f78" stroke="${K_}" stroke-width="9"/>`+FL_(700,'#5c0a45'),
 wer:()=>B_('url(#dW)')+ST_('#fff',.2)+FL_(610,'#a8105f')+mir_(110,640,1.1,'#ffc52e')+mir_(1176,640,1.1,'#ffc52e')+LP_(110,110,.6),
 run:x=>B_('#5c0a45')+BM_(['#ffc52e','#fff','#5ff0ea'],[90,x-170,x+170,1010,1200])+bulbs_(30,64,1250,64,26)+CW_(x,452,96,330,'#ffc52e','#ff9bd0','#fff')+[[x-330,640,1.2,1.2],[x+330,640,1.2,3.6]].map(a=>cam2_(...a)).join(''),
 jud:()=>B_('#a8105f')+ST_('#c22a78')+BM_(['#fff','#ffc52e'],[180,1100])+bulbs_(30,64,1250,64,26),
 lip:()=>B_('#2b0638')+`<path d="M340-20L120 700H560ZM940-20L720 700H1160Z" fill="#fff" opacity=".16"/>`+DC_('#8a0f57','#5c0a45','#ffc52e')+`<ellipse cx="640" cy="690" rx="560" ry="60" fill="#ff2f6d" stroke="${K_}" stroke-width="10"/><ellipse cx="640" cy="676" rx="520" ry="46" fill="#ff9bd0"/>`,
 thr:()=>B_('url(#dN)')+DC_('#a8105f','#7a0a45','#ffc52e')+FL_(630,'#5c0a45'),
 cro:()=>B_('#ffc52e')+n_(12,i=>`<path d="M300 330L${300+1500*Math.cos(i*Math.PI/6)} ${330+1500*Math.sin(i*Math.PI/6)}L${300+1500*Math.cos(i*Math.PI/6+.26)} ${330+1500*Math.sin(i*Math.PI/6+.26)}Z" fill="#fff" opacity=".35"/>`)+CF_(['#d61f78','#fff','#5ff0ea','#ff5ca8'])};
TVSC={};
const NTL_=TVLAYS;
TVLAYS=K=>{const V=TVK(K),{E,q,qq,kids,need,T,bg,H,PK,CT,MU,tt,zt,card,rib,host,bub,tx,noe,fc,pol,talk}=V,song=()=>{const t=q('.drtrack');return t?[tx(t.querySelector('b')),tx(t.querySelector('span'))]:null};
 const songBox=(x,y,w,h)=>{const s=song();if(!s)return;bg(x,y,w,h,'sxk','border-radius:24px!important');bg(x+16,y+h/2-32,64,64,'','background:#d61f78;border:4px solid #1d1033;border-radius:50%');T('♪',x+22,y+h/2-30,52,56,{max:44});T(s[0],x+96,y+6,w-116,h*.54,{max:44,l:1,col:IN});T(s[1],x+96,y+h*.56,w-116,h*.36,{max:28,l:1,col:'#7a3a5e'})};
 const own=[
 /* επεισόδιο: Mini challenge, Maxi challenge, θέμα πασαρέλας */
 ['#ntm .drmini',()=>{if(q('.ntname'))throw 0;const M=q('.drmini'),rw=q('.drrw'),hs=q('.nthost'),mt=noe(tx(M.querySelector('b'))),P=[].slice.call(M.querySelectorAll('.ntsm')).map(tx),w=M.querySelector('.drpick .on'),V9=qq('.ntvar span')[0],ch=q('.ntchips'),tw=qq('.nttwist,.ntcard>.ntsm').map(e=>noe(tx(e))).filter(t=>/σοκολάτα|ασυλία/i.test(t))[0];host(14,150,350,530);if(hs)bub(noe(tx(hs)),14,6,410,140,'b',{max:30});
  const y1=ch?572:652;card(440,14,816,y1-14);rib(tx(q('.ntkick')),690,22,318,42,{max:26,r:-1});tt(tx(q('.ntconcept b')),466,64,764,78,{max:64});T(tx(q('.ntst')),480,144,736,74,{max:28,col:CT,st:'font-weight:700!important'});if(V9)rib(tx(V9),466,224,764,66,{max:40,r:-.5});
  const y2=304,hh=y1-y2-24-(tw?46:0),W=rw?376:764;bg(466,y2,W,hh,'sxo','');T('Mini challenge',480,y2+6,W-28,32,{max:24,col:MU});tt(mt,480,y2+38,W-28,50,{max:42});if(w)rib('Κέρδισε: '+winner_(w),484,y2+hh-62,W-36,48,{max:30,c:'#ffc52e',i:'#1d1033'});T(P[0],480,y2+90,W-28,hh-98-(w?62:0),{max:26,col:CT,st:'font-weight:700!important'});
  if(rw){const t=(rw.textContent.match(/«[^»]*»/)||[tx(rw)])[0];bg(854,y2,376,hh,'sxo','');T('Η πασαρέλα απόψε',868,y2+6,348,32,{max:24,col:MU});tt(t,868,y2+42,348,hh-52,{max:44})}
  if(tw)T(tw,470,y1-66,756,44,{max:24,col:PK});chips_(V,588)}],
 /* lip sync: μονομαχία */
 ['#ntm .drvs',()=>{const P=qq('.drvs>span').map(tx),k=qq('.ntkick').map(e=>noe(tx(e))).filter(t=>/Lip/.test(t))[0]||'Lip Sync',out=q('.drout');zt(k,250,0,780,92,{max:60});P.slice(0,2).forEach((n,i)=>{const x=i?770:150;pol(null,n,x,100,360,400,i?3:-3,{t:n})});bg(564,220,152,152,'','background:#ffc52e;border:7px solid #1d1033;border-radius:50%;z-index:4;box-shadow:0 9px 0 #1d1033');T('VS',576,232,128,128,{max:72,col:'#1d1033',st:V.Z,z:5});songBox(300,528,680,out?84:112);if(out)rib(noe(tx(out)),120,620,1040,44,{max:22,c:'#ff2f6d'})}],
 /* επιστροφή */
 ['#ntm [data-ret]',()=>{const B=qq('.drpick button:not(.no)').map(b=>names_(b).replace(/^\S*\s*Γυρίζει\s*/,'')),n=B.length,w=Math.min(250,1160/n);zt('Επιστροφή!',240,0,800,92,{max:78});bub(tx(q('.ntbig')),160,100,960,96,'',{max:36});B.forEach((m,i)=>pol(null,m,640-n*w/2+i*w+8,214,w-16,Math.min(300,(w-16)*1.24),[-3,2,-1,3][i%4],{t:m}));songBox(300,548,680,104)}],
 /* αποτέλεσμα του lip sync */
 ['#ntm .drdark .ntbig',()=>{if(q('.drsong'))throw 0;const B=qq('.ntbig'),st=q('.ntst'),pk=qq('.drpick.big button').map(names_);const L=B.map(e=>{const b=e.querySelector('b'),n=b&&!/both|και οι δύο/i.test(tx(b))?tx(b):'',t=noe(tx(e));return{n,t:n&&t.indexOf(n)===0?t.slice(n.length).replace(/^[:\s]+/,''):t,stay:/💖/.test(e.textContent)||!!e.querySelector('img[alt^="💖"]')||/Condrag/.test(t)}}),k=noe(tx(q('.ntkick')));zt(k,250,0,780,92,{max:60});
  if(pk.length){bub(L[0].t,200,104,880,100,'',{max:40});if(st)rib(tx(st),340,216,600,54,{max:32});const n=pk.length;pk.forEach((m,i)=>pol(null,m,640-n*170+i*340+20,286,300,366,[-3,3][i%2],{t:m}));return}
  if(L.length===1&&!L[0].n&&st){const N=[].slice.call(st.querySelectorAll('b')).map(tx);zt(L[0].t,140,92,1000,120,{max:64});N.slice(0,2).forEach((m,i)=>pol(null,m,i?690:270,226,320,400,i?3:-3,{t:m}));return}
  const n=L.length,h=Math.min(260,548/n);L.forEach((r,i)=>{const y=104+i*h,s=Math.min(180,h-46);bg(130,y,1020,h-18,'sxc',r.stay?'':'background:#5c0a45!important');fc(r.n,160,y+(h-18-s)/2,s);const x=190+s,w=930-s;tt(r.n,x,y+8,w,(h-18)*.42,{max:72,l:1,col:r.stay?PK:'#ffc52e'});T(r.t,x,y+(h-18)*.44,w,(h-18)*.5,{max:42,l:1,col:r.stay?CT:'#fff'})})}],
 V.common.com,V.common.info];
 const names_=b=>{const c=b.cloneNode(true);c.querySelectorAll('.fcw,.drreal,img').forEach(e=>e.remove());return c.textContent.replace(/[👑💄🏆]/gu,'').replace(/\s+/g,' ').trim()},winner_=names_;
 return own.concat(NTL_(K))};
/* πόντοι σεζόν κάτω κάτω */
const chips_=(V,y)=>{const C=V.qq('.ntchips>span'),n=C.length;if(!n)return;const g=8,ro=n>4?2:1,co=Math.ceil(n/ro),w=Math.min(250,(870-g*(co-1))/co),h=ro>1?38:62;C.forEach((e,i)=>{const r=Math.floor(i/co),k=i%co,m=r===ro-1&&n%co?n%co:co,x=820-(m*w+(m-1)*g)/2+k*(w+g),Y=y+(ro>1?r*(h+5)-12:0),t=V.tx(e).split('·'),nm=t[0].replace(/^[^\p{L}\p{N}]+/u,'').trim(),s=h-14;V.bg(x,Y,w,h,'sxk',e.classList.contains('out')?'opacity:.65':'');if(n<=10)V.fc(nm,x+8,Y+7,s);const a=n>10?12:s+13;V.T(nm.length>14?nm.slice(0,13)+'.':nm,x+a,Y+4,w-a-56,h-8,{max:28,l:1,col:IN});V.T((t[t.length-1].match(/\d+/)||[''])[0],x+w-54,Y+4,46,h-8,{max:28,col:V.PK})})};
