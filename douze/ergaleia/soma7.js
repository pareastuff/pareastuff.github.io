/* ---------- Σώματα που στέκονται φυσικά (25/12). Το wear8 ζωγραφίζει όπως πριν, ίσια. Εδώ κάθε σημείο του σχεδίου
   μετακινείται ομαλά (fw7): βάρος στο ένα πόδι, γοφοί και ώμοι σε αντίθετη κλίση, μέση, γόνατο, κεφάλι λίγο γερμένο.
   Έτσι ακολουθούν μαζί δέρμα, ρούχο, πτυχές, κουμπιά. Κάθε άνθρωπος και πόζα έχει δική της στάση, σταθερή. ---------- */
const bp7=(y,a,m,b)=>{if(y<=a||y>=b)return 0;const t=y<m?(y-a)/(m-a):(b-y)/(b-m);return t*t*(3-2*t)},ss7=(y,a,b)=>{const t=Math.max(0,Math.min(1,(y-a)/(b-a)));return t*t*(3-2*t)};
const fw7=(f,q,k,pose)=>{const hip=(f?25:15)*k,wa=f?.1:.03,hw=f?.13:.02,kn=(f?25:20)*k,ft=(f?19:24)*k,ti=(f?.11:.085)*k,hd=(f?.115:.085)*k*(pose==='up'||pose==='open'?1.3:1);
 return(x,y)=>{const X=x*q,ax=Math.min(1,Math.abs(X)/72),sx=Math.sign(X),b=ax*72,arm=Math.max(0,1-Math.max(0,Math.abs(X)-60)/70);
  let dx=-hip*bp7(y,165,318,740)+hip*.32*bp7(y,60,160,262),dy=0;
  dx+=sx*b*(-wa*bp7(y,190,250,300)+hw*bp7(y,262,322,470));
  const L=ss7(X,-6,34);dx+=L*(kn*bp7(y,330,500,700)+ft*ss7(y,420,730));dy-=L*(f?5:4)*k*ss7(y,560,735);
  const A=Math.max(-90,Math.min(90,X));dy+=A*ti*bp7(y,95,170,275)-Math.max(-60,Math.min(60,X))*ti*1.1*bp7(y,250,316,470)*arm;
  if(y<150)dx+=(150-y)*hd*.9*ss7(150-y,0,60);
  return[(X+dx)*q,y+dy]}};
/* διαδρομή σε απόλυτες συντεταγμένες, κομμένη σε μικρά κομμάτια, περασμένη από τη στάση */
const pw7=(d,W)=>{const T=d.match(/[a-zA-Z]|-?(?:\d*\.\d+|\d+)(?:e-?\d+)?/g)||[];let i=0,c='',x=0,y=0,sx=0,sy=0,px=0,py=0,pc='',o='';const num=()=>+T[i++],F=(a,b)=>{const p=W(a,b);return r1(p[0])+' '+r1(p[1])},
 line=(X,Y)=>{const n=Math.min(16,Math.max(1,Math.ceil(Math.hypot(X-x,Y-y)/46)));for(let k=1;k<=n;k++)o+='L'+F(x+(X-x)*k/n,y+(Y-y)*k/n);x=X;y=Y},
 cub=(a,b,e,f,X,Y)=>{const n=Math.min(6,Math.max(1,Math.ceil((Math.hypot(a-x,b-y)+Math.hypot(e-a,f-b)+Math.hypot(X-e,Y-f))/110)));let P=[[x,y],[a,b],[e,f],[X,Y]];const mx=(p,q,t)=>[p[0]+(q[0]-p[0])*t,p[1]+(q[1]-p[1])*t];for(let k=n;k>0;k--){const t=1/k,p=mx(P[0],P[1],t),q=mx(P[1],P[2],t),r=mx(P[2],P[3],t),u=mx(p,q,t),v=mx(q,r,t),z=mx(u,v,t);o+='C'+F(...p)+' '+F(...u)+' '+F(...z);P=[z,v,r,P[3]]}px=e;py=f;x=X;y=Y},
 quad=(a,b,X,Y)=>{const n=Math.min(6,Math.max(1,Math.ceil((Math.hypot(a-x,b-y)+Math.hypot(X-a,Y-b))/110)));let P=[[x,y],[a,b],[X,Y]];const mx=(p,q,t)=>[p[0]+(q[0]-p[0])*t,p[1]+(q[1]-p[1])*t];for(let k=n;k>0;k--){const t=1/k,p=mx(P[0],P[1],t),q=mx(P[1],P[2],t),z=mx(p,q,t);o+='Q'+F(...p)+' '+F(...z);P=[z,q,P[2]]}px=a;py=b;x=X;y=Y};
 while(i<T.length){if(/[a-zA-Z]/.test(T[i]))c=T[i++];const C=c.toUpperCase(),r=c!==C,X0=r?x:0,Y0=r?y:0;
  if(C==='Z'){o+='Z';x=sx;y=sy}
  else if(C==='M'){x=X0+num();y=Y0+num();sx=x;sy=y;o+='M'+F(x,y);c=r?'l':'L'}
  else if(C==='L')line(X0+num(),Y0+num());else if(C==='H')line(X0+num(),y);else if(C==='V')line(x,Y0+num());
  else if(C==='C')cub(X0+num(),Y0+num(),X0+num(),Y0+num(),X0+num(),Y0+num());
  else if(C==='S'){const a=/[CS]/.test(pc)?2*x-px:x,b=/[CS]/.test(pc)?2*y-py:y;cub(a,b,X0+num(),Y0+num(),X0+num(),Y0+num())}
  else if(C==='Q')quad(X0+num(),Y0+num(),X0+num(),Y0+num());
  else if(C==='T'){const a=/[QT]/.test(pc)?2*x-px:x,b=/[QT]/.test(pc)?2*y-py:y;quad(a,b,X0+num(),Y0+num())}
  else if(C==='A'){let a='A'+num()+' '+num()+' '+num();const fl=()=>{const z=T[i];if(z.length>1&&/^[01]\d|^[01]\./.test(z)){T[i]=z.slice(1);return z[0]}i++;return z};a+=' '+fl()+' '+fl()+' ';x=X0+num();y=Y0+num();o+=a+F(x,y)}
  else i++;pc=C}
 return o};
const wps7=(z,W)=>{const N='(-?[\\d.]+)',at=(t,k)=>{const m=t.match(new RegExp('[ ]'+k+'="'+N));return m?+m[1]:0},dl=(x,y)=>{const a=W(x,y),b=W(x,y+8);return[a[0]-x,a[1]-y,Math.atan2(-(b[0]-a[0]),b[1]-a[1])*57.3]};
 const mv=t=>t.replace(/ transform="([^"]+)"/,(m,v)=>{let q=v.match(new RegExp('^translate\\('+N+'[ ,]*'+N+'?\\)(.*)$'));if(q){const x=+q[1],y=+(q[2]||0),d=dl(x,y);return` transform="translate(${r1(x+d[0])} ${r1(y+d[1])}) rotate(${r1(d[2])})${q[3]}"`}q=v.match(new RegExp('^rotate\\('+N+'[ ,]+'+N+'[ ,]+'+N+'\\)'));if(q){const d=dl(+q[2],+q[3]);return` transform="translate(${r1(d[0])} ${r1(d[1])}) ${v}"`}return m});
 const st=[];let skip=0,first=1;return z.replace(/<(\/?)([a-zA-Z]+)([^>]*?)(\/?)>/g,(m,cl,n,a,sc)=>{
  if(/^(pattern|mask|linearGradient|radialGradient)$/.test(n)){if(cl)skip--;else if(!sc)skip++;return m}if(skip)return m;
  if(n==='g'){if(cl){st.pop();return m}const tr=/ transform="/.test(a),inn=st.includes(1),f1=first;first=0;if(sc)return m;if(!tr||inn){st.push(0);return m}if(f1){st.push(0);return m}st.push(1);return mv(m)}
  first=0;if(cl||st.includes(1))return m;if(/ transform="/.test(a))return mv(m);
  if(n==='path')return m.replace(/ d="([^"]+)"/,(_,d)=>` d="${pw7(d,W)}"`);
  if(n==='circle'||n==='ellipse'){const x=at(a,'cx'),y=at(a,'cy'),p=W(x,y);let q=m.replace(/ cx="[^"]*"/,'').replace(/ cy="[^"]*"/,'');return q.replace('<'+n,`<${n} cx="${r1(p[0])}" cy="${r1(p[1])}"`)}
  if(n==='rect'){const x=at(a,'x'),y=at(a,'y'),w=at(a,'width'),h=at(a,'height'),d=dl(x+w/2,y+h/2);if(w>70||h>70)return m.replace(/<rect/,'<path').replace(/ (x|y|width|height|rx|ry)="[^"]*"/g,'').replace('<path',`<path d="${pw7(`M${x} ${y}H${x+w}V${y+h}H${x}Z`,W)}"`);return m.replace(/ x="[^"]*"/,'').replace(/ y="[^"]*"/,'').replace('<rect',`<rect x="${r1(x+d[0])}" y="${r1(y+d[1])}" transform="rotate(${r1(d[2])} ${r1(x+w/2+d[0])} ${r1(y+h/2+d[1])})"`)}
  return m})};
let std7=0;
{const w0=wear8;wear8=(a,i,it,o={})=>{if(std7)return w0(a,i,it,o);std7=1;try{const z=w0(a,i,it,o),p=p6(a,i),h=E.hash((a.name||'')+'|st7|'+i),q=o.pose==='hip'||!o.pose?-1:h%2?1:-1,k=.75+(h>>4)%6*.09;try{return wps7(z,fw7(!!p.f,q,k,o.pose))}catch(e){return z}}finally{std7=0}}}
/* αφίσες: κανονικό σώμα με ρούχο αντί για το παλιό απλό σχήμα */
{const f0=fig;fig=(a,i=0)=>{const old=f0;try{if(S&&S.pick&&S.D&&S.D.idea&&W8[S.D.idea.co]&&a.id&&a.id===mine().artist)return old(a,i);const L=Object.values(W8),g=a.kind==='f'||p6(a,0).f?'f':'m',G=(a.genres||['pop'])[0],F=L.filter(x=>x.g===g&&!x.sp&&!x.hm&&(a.k31?w31(a):['tapl','tent','kos','rok','pop','kath']).includes(x.cat)&&!/gow|train|ball/.test(x.rec)),it=mem8(F[E.hash(a.name+'|af7')%F.length],a,i),h=E.hash(a.name+'|ps7');return`<g transform="translate(20 22) scale(1.136)">${wear8(a,i,it,{pose:i?'walk':['sing','up','heart','open','side'][h%5]})}</g>`}catch(e){return old(a,i)}}}
