/* Κοινά για τη μεγάλη οθόνη: σκηνικά 1280x720 και κομμάτια για το στήσιμο κάθε οθόνης (περιοχή 1280x670 κάτω από τη γραμμή τίτλου). */
const B_=f=>`<rect width="1280" height="720" fill="${f}"/>`;
const FL_=(y,f)=>`<rect y="${y}" width="1280" height="${720-y}" fill="${f}"/><path d="M0 ${y}H1280" stroke="${K_}" stroke-width="9"/>`;
const ST_=(f,o=1)=>n_(17,i=>`<rect x="${i*80}" width="40" height="720" fill="${f}" opacity="${o}"/>`);
const BM_=(C,xs)=>`<g class="shB">${xs.map((x,i)=>`<path d="M${x} 40L${x-150+i%3*50} 700H${x+110+i%3*50}Z" fill="${C[i%C.length]}" opacity=".15"/>`).join('')}</g>`+xs.map((x,i)=>at_(x,62,1,r_(-22,-34,44,46,8,'#39405a',6)+c_(0,14,15,C[i%C.length],5))).join('');
const CW_=(x,y0,w0,w1,a,b,l)=>`<path d="M${x-w0} ${y0}L${x-w1} 730H${x+w1}L${x+w0} ${y0}Z" fill="${a}" stroke="${K_}" stroke-width="10"/><path d="M${x-w0*.72} ${y0}L${x-w1*.72} 730H${x+w1*.72}L${x+w0*.72} ${y0}Z" fill="${b}"/>`+n_(6,i=>{const t=i/5,y=y0+18+t*(700-y0),w=w0*.86+t*(w1-w0)*.86;return c_(x-w,y,6+t*8,l,4,`class="shT${i%2+1}"`)+c_(x+w,y,6+t*8,l,4,`class="shT${(i+1)%2+1}"`)});
const SB_=(x,y,z)=>at_(x,y,[z,1],l_('M0 0V260M0 260L-44 330M0 260L44 330',K_,13)+p_('M-70 0Q-60-96 40-92L20 20Z','#39405a',9)+p_('M-70 0L20 20L40-92Z','#fff6c9',8));
/* κομμάτι από σκηνή του κινητού (900x844) σε όλο το πλάτος, ξεκινώντας από το ύψος y */
const SLC=(s,y)=>`<svg width="1280" height="720" viewBox="0 ${y} 900 506" preserveAspectRatio="xMidYMid slice">${s}</svg>`;
const CF_=C=>n_(30,i=>`<rect class="shF" style="animation-delay:-${(i*.37)%5}s" x="${20+(i*131)%1240}" y="-30" width="14" height="22" rx="3" fill="${C[i%4]}"/>`);
const IN='#22102e';
/* χρώμα κειμένου: PK τίτλοι, CT μέσα σε κάρτα, MU δεύτερο κείμενο σε κάρτα, IN πάνω σε άσπρο */
const TVK=K=>{const{E,q,qq,kids,need,put,txt,T,bg,faceP,pl,H}=K,CS=SHOW.css,PK=CS.tt,CT=CS.ct,MU=CS.cs,Z='font-family:Zen,system-ui,sans-serif;font-weight:400!important;',O=(c,s=5)=>Z+`color:${c};text-shadow:${[[1,0],[-1,0],[0,1],[0,-1],[.7,.7],[-.7,.7],[.7,-.7],[-.7,-.7]].map(([a,b])=>`${(a*s).toFixed(1)}px ${(b*s).toFixed(1)}px 0 ${K_}`).join(',')},0 ${s+6}px 0 ${K_}`;
 const tt=(t,x,y,w,h,o={})=>T(t,x,y,w,h,{st:Z+'-webkit-text-stroke:.6px;'+(o.s||''),col:PK,...o});
 const zt=(t,x,y,w,h,o={})=>T(t,x,y,w,h,{st:O(o.c||'#fff',o.w||6),...o});
 const card=(x,y,w,h,s)=>bg(x,y,w,h,'sxc',s||'');
 const rib=(t,x,y,w,h,o={})=>{bg(x,y,w,h,'sxr',(o.c?`background:${o.c}!important;`:'')+`transform:rotate(${o.r||0}deg)`);T(t,x+22,y+3,w-44,h-6,{max:o.max||44,col:o.i||'#fff',st:`transform:rotate(${o.r||0}deg)`})};
 const host=(x,y,w,h)=>{const d=E(`<div class="sxz">${TVHOST(SHOW.host[3])}</div>`);d.style.cssText=`position:absolute;left:${x}px;top:${y}px;width:${w}px;height:${h}px;z-index:2`;H().appendChild(d)};
 /* φούσκα με ουρά: d = l αριστερά, b κάτω */
 const bub=(t,x,y,w,h,d,o={})=>{bg(x,y,w,h,'sxb '+(d||''),'');T(t,x+26,y+10,w-52,h-20,{max:o.max||44,col:IN,st:(o.z?Z:'font-weight:800!important;'),z:3})};
 /* κείμενο χωρίς το αρχικό γράμμα που μπαίνει στο κυκλάκι κάθε ονόματος */
 const tx=e=>{if(!e)return'';const c=e.cloneNode(true);c.querySelectorAll('.fcw,button,.drreal').forEach(f=>f!==c&&f.remove());return c.textContent.replace(/\s+/g,' ').replace(/ !/g,'!').trim()},nof=tx;
 const noe=t=>t.replace(/^[^\p{L}\p{N}«]+/u,'');
 /* από το drag όνομα στον παίκτη, για το πρόσωπό του */
 const real=n=>{const p=K.PLS().find(p=>p.n===n||p.d&&p.d===n);return p?p.n:n};
 const names=t=>t.split(/\s*&\s*|,\s*/).filter(Boolean);
 /* φωτογραφία σε polaroid· χωρίς φωτογραφία μπαίνει το πρόσωπο */
 const pol=(im,n,x,y,w,h,r,o={})=>{if(im&&!im.getAttribute('src')&&!im.dataset.w)im=null;const d=E(`<div class="sxp${o.c||''}" style="position:absolute;left:${x}px;top:${y}px;width:${w}px;height:${h}px;transform:rotate(${r||0}deg)"><div class="sxi"></div>${o.t?`<b></b>`:''}</div>`),i=d.firstChild;H().appendChild(d);const ih=h-(o.t?Math.max(44,h*.17):h*.05)-w*.05;i.style.cssText=`left:${w*.05}px;top:${w*.05}px;width:${w*.9}px;height:${ih}px`;
  if(im){const m=E('<img alt="">');if(im.getAttribute('src'))m.setAttribute('src',im.getAttribute('src'));else m.dataset.w=im.dataset.w;i.appendChild(m);K.pics(i)}else{const N=names(n),s=Math.min(ih*.74,w*.74/(N.length>1?1.7:1));N.slice(0,3).forEach((nm,j)=>{const p=faceP(real(nm),x+w/2-s/2+(j-(Math.min(3,N.length)-1)/2)*s*.72,y+w*.05+(ih-s)/2,s);if(p){p.style.transform=`rotate(${r||0}deg)`;p.style.zIndex=3}})}
  if(o.t){const b=d.querySelector('b');b.textContent=o.t;b.style.cssText=`height:${h-ih-w*.05}px;line-height:${h-ih-w*.05}px;font-size:${Math.min((h-ih)*.62,w*1.5/Math.max(4,o.t.length))}px`}return d};
 const fc=(n,x,y,s)=>{const p=faceP(real(n),x,y,s);if(p){p.style.zIndex=3}return p};
 const med=(i,x,y)=>{bg(x,y,42,42,'',`background:${['#ffd23c','#d7dcf2','#ff9d5c'][i]||'#ffdcea'};border:4px solid #1d1033;border-radius:50%`);T(i+1,x+3,y+3,36,36,{max:26,col:IN})};
 const logo=(x,y,w)=>{const d=E(`<div class="sxl">${TVLOGO}</div>`);d.style.cssText=`position:absolute;left:${x}px;top:${y}px;width:${w}px;z-index:2`;H().appendChild(d)};

 const tmr=(e,id,x,y,s)=>{if(!e)return;const v=tx(e),lo=e.classList.contains('low')?' low':'';bg(x,y,s,s,'sxt'+lo,'');txt(E(`<div id="${id}" class="sxn${lo}">${v}</div>`),x+14,y+14,s-28,s-28,{max:s*(v.length>2?.42:.56),st:Z,z:3})};
 /* παίκτες και γράμματα για την πρώτη οθόνη */
 const crew=(x0,y0,W,Hh)=>{const P=K.PLS(),n=P.length,co=n>12?6:n>8?5:n>6?4:Math.min(n,3),ro=Math.ceil(n/co),cw=W/co,ch=Math.min(168,Hh/ro),s=Math.min(cw-26,ch-44,116);P.forEach((p,i)=>{const r=Math.floor(i/co),m=r===ro-1&&n%co?n%co:co,x=x0+(W-m*cw)/2+(i%co)*cw,y=y0+r*ch;fc(p,x+(cw-s)/2,y,s);zt(p.n,x+3,y+s,cw-6,38,{max:30,w:3})})};
 const rowsOf=(L,x,y,w,h)=>{const n=L.length,co=n>8?2:1,ro=Math.ceil(n/co),rh=Math.min(n<4?120:92,h/ro),W=w/co;L.forEach((r,i)=>{const X=x+Math.floor(i/ro)*W,Y=y+(i%ro)*rh,s=Math.min(90,rh-14),t=co>1,on=i===0;if(on)bg(X,Y,W-6,rh-4,'','background:#ffd23c;border:4px solid #1d1033;border-radius:20px');med(i,X+12,Y+(rh-4)/2-21);fc(r[0],X+68,Y+(rh-4-s)/2,s);T(r[0],X+80+s,Y,W-s-(t?200:290),rh-6,{max:t?30:44,l:1,col:on?IN:CT});tt(r[1],X+W-(t?120:210),Y,t?108:196,rh-6,{max:t?30:46,col:on?IN:PK})})};
 /* ίδια σε όλα: ρυθμίσεις, λόγια σε παράθυρο, τελική κατάταξη, απλή ομιλία */
 const common={
  cfg:s=>[s,()=>{logo(76,4,420);crew(20,342,500,318);card(548,14,706,642);tt('Ο αρχηγός στήνει το παιχνίδι',580,30,642,64,{max:48});const R=qq(s.split(' ').pop()).filter(e=>e.querySelector('.orh,.on')),h=530/R.length;R.forEach((e,i)=>{const l=e.querySelector('.orh span,p'),on=e.querySelector('.on')||e.querySelector('.orh b'),y=108+i*h;bg(576,y,650,h-14,'sxo','');T(noe(tx(l)),600,y+6,600,(h-20)*.34,{max:32,col:MU});tt(on?noe(tx(on)):'',600,y+(h-20)*.34,600,(h-20)*.62,{max:62})})}],
  com:['#panel .com',()=>{const h=noe(tx(q('.comh'))),P=qq('.comb p').map(tx).filter(Boolean);talk(h,P)}],
  info:['#panel h2',()=>{const p=q('#panel');if(p.querySelector('.how,input,canvas,textarea,img:not(.tvem),video,.modes'))throw 0;const P=[].slice.call(p.querySelectorAll('p')).map(tx).filter(Boolean);need(P[0]);if(P.length>4)throw 0;talk(noe(tx(q('#panel h2'))),P)}],
  say:s=>[s,()=>{const h=q('.tvh'),P=qq('.tvhost,.tvsub').map(e=>noe(tx(e))).filter(t=>t.length>3);need(P[0]);talk(h?noe(tx(h)):'',P.slice(0,4))}],
  pod:['.pod',()=>{const h=q('.tvh'),R=kids('.lbd').map(e=>[tx(e.querySelector('.ln')),tx(e.querySelector('.lv'))]),ex=qq('.usaw>div').map(e=>[noe(tx(e.querySelector('b'))),tx(e.querySelector('span'))]),li=qq('.nttlist li').map(e=>noe(tx(e)));zt(h?noe(tx(h)):'',330,0,920,92,{max:70});logo(26,20,300);host(26,250,300,420);const X=ex.length?ex:li.slice(0,4).map(t=>['Συμμαχία',t]),y1=X.length?500:654;card(350,98,906,y1-98);rowsOf(R,366,112,874,y1-130);X.slice(0,4).forEach((e,i)=>{const n=Math.min(4,X.length),w=(906-12*(n-1))/n,x=350+i*(w+12);bg(x,520,w,134,'sxb','');T(e[0],x+14,528,w-28,56,{max:26,col:'#6d4a5e'});T(e[1],x+14,584,w-28,60,{max:44,col:IN})})}]};
 const talk=(h,P,o={})=>{host(6,60,380,640);if(h)zt(h,400,6,860,104,{max:78});const n=P.length,y0=o.y||128,Hh=(o.h||652-y0);bg(420,y0,836,Hh,'sxb l','');const L=P.map(p=>Math.max(30,p.length)),S=L.reduce((a,b)=>a+b,0);let y=y0+16;P.forEach((p,i)=>{const hh=(Hh-36)*L[i]/S;T(p,456,y+6,764,hh-12,{max:n>1?46:62,col:i===n-1&&n>1?'#8a1a5c':IN,st:'font-weight:800!important',z:3});y+=hh})};
 return{E,q,qq,kids,need,put,txt,T,bg,faceP,pl,H,PK,CT,MU,Z,O,tt,zt,card,rib,host,bub,tx,nof,noe,names,pol,fc,med,logo,tmr,crew,rowsOf,common,talk,PLS:K.PLS}};
/* κάλπη: το χαρτί στη μέση, το σκορ δεξιά */
const BALLOT=(V,v,L)=>{const{T,zt,tt,bg,host,bub,med,fc,rib,nof,noe,tx,card,CT,PK}=V;host(6,70,340,620);const w=L.length?500:860;
 if(!v){bub('Οι ψήφοι αποκαλύπτονται μία μία…',400,190,820,260,'l',{max:64});return}
 const S=[].slice.call(v.querySelectorAll('small')).map(tx),b=nof(v.querySelector('b'));bg(364,120,w,460,'sxv','');T(S[0]||'',390,140,w-52,64,{max:34,col:'#5c4a86'});fc(b,364+w/2-70,216,140);tt(b,384,366,w-40,130,{max:110,col:'#1d1033'});if(S[1])rib(noe(S[1]),390,508,w-52,56,{max:32,c:'#ff3b4e'});
 card(888,112,368,540);const n=L.length,h=Math.min(104,512/Math.max(1,n));L.forEach((r,i)=>{const y=126+i*h,s=h-22;fc(r[0],904,y+8,s);T(r[0],912+s+8,y+4,258-s,h-12,{max:42,l:1,col:CT});tt(r[1],1176,y+4,66,h-12,{max:60,col:PK})})};
