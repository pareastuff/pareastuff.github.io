/* Σαλόνι LIVE, «Το ρετιρέ»: έπιπλα, παράθυρα στη νυχτερινή πόλη και ρούχα στα χρώματα κάθε παιχνιδιού.
   Τα σώματα είναι στα art.js και art2.js, εδώ αλλάζουν μόνο χρώματα. Κάθε έπιπλο έχει το (0,0) στο πάτωμα. */
(function(){
const A=window.ART,K=A.K,{cir,blob,at}=A;
const P=(d,f,w=8,x='')=>`<path d="${d}" fill="${f}" stroke="${K}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round" ${x}/>`;
const L=(d,c,w=6,x='')=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${x}/>`;
const R=(x,y,w,h,r,f,s=8)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}"${s?` stroke="${K}" stroke-width="${s}"`:''}/>`;
const C=(x,y,r,f,w=7)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}"${w?` stroke="${K}" stroke-width="${w}"`:''}/>`;
const N=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
const G=(id,a,b)=>`<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`;
/* ---- ρούχα ---- */
const rep=(s,o)=>{for(const k in o)s=s.split(k).join(o[k]);return s};
const CLO={
 voula:{'#ff8226':'#e0b54a','#24203f':'#2d0b1b','#4a4575':'#8e2c48','#5a5385':'#7d3b50','font-size="12.500"':'font-size="9.600"'},
 zizel:{'#e2590f':'#c2185b','#ff8226':'#ff6fa8','#8f2f04':'#7a0d3c','#ffc58c':'#ffc2da','#b23c06':'#9c1149','#ffd2a3':'#ffd9e8','#ff9a2e':'#ff4fa3','#2f7bff':'#ffffff'},
 olga:{'#24203f':'#262b38','#4a4575':'#4d556b','#5a5385':'#4d556b','#7a4be0':'#ff4fd0','#4b2aa8':'#8a1a72','#a37bff':'#ff9be6','#c9b1ff':'#ffd9f6','#ff8226':'#ff4fd0','#d44d0a':'#a81c86','#8d2a63':'#ff4fd0'},
 romaios:{'#24203f':'#c8234a','#4a4575':'#8c0f30','#8b86c4':'#ffb3c4','#ff8226':'#ffc1cf','#2a2150':'#3a1420','#7f78c8':'#8f4a5c','#4a4185':'#6b2c3c'},
 babis:{'#3f86ff':'#ff7a1a','#163a9c':'#a33f05','#ff4f6d':'#1f9d57','#2f7bff':'#1d4a8f','#a9ccff':'#7fa8e0','#7b6a3c':'#1c3a6b','#8f7c48':'#24508f','#0b1a55':'#0c1c3d'},
 alfa:{'url(#gGo)':'url(#gAl)','#2459d8':'#4d2d18','#3f86ff':'#7a4c28','#9cc3ff':'#e0b04c','#0d2a80':'#1c0e06','#0a1546':'#22124f'},
 vasilo:{'url(#gGo)':'url(#gVa)','url(#pSq)':'url(#pVa)','url(#gWg)':'url(#gWv)','#f2600f':'#e0287f','#ff8a26':'#ff5fae','#ffd59a':'#ffd6ea','#b23c06':'#a80f58','#a53a08':'#8a0f57','#ff8226':'#8a0f57','#2f7bff':'#d61f78','#a9ccff':'#ffb3d6','#6fb0ff':'#ffd34d','#0d2a80':'#4a0330','#b9d5ff':'#ffb3d6','#ff9a2e':'#ffd34d'}};
for(const id in CLO){const f=A[id];A[id]=x=>rep(f(x),CLO[id])}
{const f=A.twins;A.twins=()=>{let s=f().replace('fill="#ff8226" stroke="'+K+'" stroke-width="5" transform="skewY(4)"','data-r="1" stroke="'+K+'" stroke-width="5" transform="skewY(4)"').replace('fill="#2f7bff" stroke="'+K+'" stroke-width="5" transform="skewY(-4)"','data-b="1" stroke="'+K+'" stroke-width="5" transform="skewY(-4)"');
 return rep(s,{'#ff8226':'#c99a5c','#c9460b':'#8a5f33','#ffb671':'#ecd2a4','#2f7bff':'#6b431f','#163a9c':'#432711','#8db4ff':'#b98a56','data-r="1"':'fill="#e0453a"','data-b="1"':'fill="#2f7bff"'})}}
const DEFS=A.DEFS+`<defs>${G('gAl','#7a4c28','#2e1a0e')}${G('gVa','#d61f78','#6d0a45')}${G('gWv','#ffa3d2','#ff3d94')}${G('gSk','#1c1350','#c2418f')}${G('gYe','#ffcf45','#f29a12')}${G('gPi','#ff6fb0','#e02f7d')}<pattern id="pVa" width="22" height="20" patternUnits="userSpaceOnUse"><g fill="#ff9bcf" fill-opacity=".65"><circle cx="5" cy="5" r="4"/><circle cx="16" cy="15" r="4"/></g><g fill="#4a0330" fill-opacity=".4"><circle cx="16" cy="5" r="4"/><circle cx="5" cy="15" r="4"/></g></pattern></defs>`;
const shadow=(rx,ry)=>`<ellipse cx="0" cy="2" rx="${rx}" ry="${ry}" fill="${K}" opacity=".35"/>`;
/* παράθυρο w x h με την πόλη. (0,0) πάνω αριστερά, το κάτω μέρος είναι το περβάζι */
const HS=[[20,90,.42,1],[120,70,.55,2],[205,110,.37,3],[330,80,.63,4],[425,100,.47,5],[540,70,.34,6],[625,110,.56,7],[750,80,.44,8],[845,120,.62,9],[980,80,.4,10],[1075,100,.52,11],[1190,70,.38,12],[1275,110,.6,13],[1400,90,.45,14],[1505,100,.5,15]];
function win(w,h){let s=`<rect width="${w}" height="${h}" fill="url(#gSk)"/>`+N(Math.round(w/34),i=>C((i*173)%w,20+(i*67)%(h*.4),1.5+i%3,'#fff',0));
 for(const[x,bw,p,n]of HS){if(x>w)break;const bh=h*p,W=Math.min(bw,w-x);s+=`<path d="M${x} ${h}V${h-bh}H${x+W}V${h}Z" fill="${n%2?'#3d2a86':'#4e379f'}"/>`;let y='',q='';for(let a=0;a<Math.floor(W/26);a++)for(let b=0;b<Math.floor(bh/36);b++)if((a*7+b*5+n*3)%4<2){const r=`M${x+10+a*26} ${h-bh+12+b*36}h12v17h-12Z`;(a+b+n)%5?y+=r:q+=r}s+=`<path d="${y}" fill="#ffd23c"/><path d="${q}" fill="#ff9ac6"/>`}
 return s}
const frame=(x,y,h)=>R(x-13,y,26,h,4,'#8d7bff',8);
/* γιρλάντα με λαμπάκια */
const garl=(w,y,n)=>{const k=w/n;let d=`M-10 ${y}`;for(let i=0;i<n;i++)d+=`Q${k*(i+.5)} ${y+84} ${k*(i+1)} ${y}`;return L(d,K,8)+N(n*4,i=>{const t=(i%4+.5)/4,x=k*(Math.floor(i/4)+t),v=y+84*2*t*(1-t);return`<g class="tw${i%2?' t2':''}">${C(x,v+16,13,['#ffd23c','#ff4f9a','#5ff0ea','#fff'][i%4],6)}</g>`})};
function sofa(w){const h=w/2,a=66,n=w>900?3:2;return shadow(h+8,26)+[-h+100,h-100].map(x=>P(`M${x-17}-58L${x-10} 0H${x+10}L${x+17}-58Z`,'#ffd23c',8)).join('')
 +P(`M${-h+44}-70V-270Q${-h+44}-420 ${-h+190}-420H${h-190}Q${h-44}-420 ${h-44}-270V-70Z`,'url(#gYe)',12)+L(`M${-h+92}-270Q${-h+100}-366 ${-h+205}-372H${-h+w*.42}`,'#fff3c0',13,'opacity=".8"')+N(n-1,i=>L(`M${-h+44+(w-88)*(i+1)/n}-404V-196`,'#c97a06',9))
 +R(-h+54,-198,w-108,98,40,'#ffd23c',12)+L(`M${-h+118}-166H${-h+w*.4}`,'#fff3c0',12)+R(-h+44,-120,w-88,74,32,'#e88f0c',12)
 +[-h,h-132].map(x=>R(x,-270,132,232,a,'url(#gYe)',13)+L(`M${x+38}-222V-108`,'#fff3c0',11)).join('')+`<g transform="translate(${h-215} -208) rotate(12)">${R(-56,-56,112,112,24,'#5ff0ea',10)}${L('M-34-30Q0-38 32-32','#d6fffb',9)}</g>`}
function chair(){return shadow(170,18)+L('M0-60V-8M0-30L-90-4M0-30L90-4',K,24)+L('M0-60V-8M0-30L-90-4M0-30L90-4','#d7ccff',9)+P('M-150-190Q-176-420 0-420Q176-420 150-190Q140-60 0-60Q-140-60-150-190Z','url(#gPi)',11)+P('M-104-190Q-116-370 0-370Q116-370 104-190Z','#ff9ccb',7)+R(-122,-176,244,78,38,'#ffc4e0',9)+L('M-86-150Q0-160 60-150','#fff',9,'opacity=".7"')}
function plant(){return`<g fill="#1fa86a" stroke="${K}" stroke-width="8" stroke-linejoin="round">${[[-70,-430],[70,-440],[0,-500],[-96,-330],[96,-340]].map(([x,y])=>`<path d="M0-190Q${x*1.3} ${(y-190)/2} ${x} ${y}Q${x*.2} ${(y-190)/2-20} 0-190Z"/>`).join('')}</g>${R(-74,-150,148,150,18,'#8d7bff',9)}${P('M-62-196H62L70-146H-70Z','#ffd23c',8)}`}
/* ροζ τηλεόραση. inner: η λευκή οθόνη είναι από -200 έως 122 και από -124 έως 132 */
const EYES=`<g transform="translate(-39 4)"><g stroke="${K}" stroke-width="8" fill="#fff"><ellipse cx="-44" rx="38" ry="46"/><ellipse cx="44" rx="38" ry="46"/></g><g class="look"><circle cx="-38" cy="10" r="18" fill="${K}"/><circle cx="50" cy="10" r="18" fill="${K}"/><circle cx="-44" cy="3" r="5" fill="#fff"/><circle cx="44" cy="3" r="5" fill="#fff"/></g></g>`;
function tv(inner,legs){return L('M-60-150L-116-226M60-150L116-226',K,20)+L('M-60-150L-116-226M60-150L116-226','#fff',7)+C(-116,-230,16,'#ffd23c',8)+C(116,-230,16,'#ffd23c',8)+(legs?L(`M-120 160L-150 ${legs}M120 160L150 ${legs}`,K,24)+L(`M-120 160L-150 ${legs}M120 160L150 ${legs}`,'#8d7bff',9):'')+R(-234,-158,468,324,62,'#ff4f9a',12)+R(-200,-124,322,256,40,'#fff',10)+C(178,-72,24,'#ffd23c',8)+C(178,-4,24,'#5ff0ea',8)+L('M160 60H198M160 80H198M160 100H198',K,7)+L('M178-72L188-84M178-4L166-10',K,6)+inner}
const recol={'url(#gCh)':'#d7ccff','url(#gCv)':'#8d7bff','#e2590f':'#ff4f9a','#ff9a45':'#5ff0ea'};
const uncle=()=>rep(A.uncle0(),{'url(#gCh)':'#ffd23c','#ff9a45':'#ff9ac6'}),door=()=>rep(A.door0(),recol);
A.uncle0=A.uncle;A.door0=A.door;
const rug=(x,y,rx,ry)=>[[1,'#ff7fb8'],[.86,'#ffe3f0'],[.72,'#ff7fb8'],[.46,'#ff9ccb']].map(([k,c],i)=>`<ellipse cx="${x}" cy="${y}" rx="${rx*k}" ry="${ry*k}" fill="${c}"${i?'':` stroke="${K}" stroke-width="10"`}/>`).join('');
const floor=(y,h,W,n=6)=>`<rect x="-1200" y="${y}" width="${W+2400}" height="${h}" fill="#5b3a9e"/>`+N(n,i=>L(`M-1200 ${y+h*(i+1)*(i+1)/n/n}H${W+1200}`,'#40277c',7))+N(15,i=>{const x=W*(i-2)/10;return L(`M${x} ${y+5}L${W/2+(x-W/2)*1.6} ${y+h}`,'#40277c',7)});
const table=()=>rep(A.table0(),{'url(#gCh)':'#d7ccff','#7488a0':'#7b68e0','#cfdae6':'#8d7bff'});A.table0=A.table;
Object.assign(A,{DEFS,win,frame,garl,sofa,chair,plant,tv,EYES,uncle,door,rug,floor,table,R,C2:C});
})();
