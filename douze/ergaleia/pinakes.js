/* ---- Πίνακες ψηφοφορίας: όσες πήραν ήδη βαθμό από το κοινό έχουν δικό τους χρώμα, σε κάθε στιλ πίνακα.
   Το χρώμα βγαίνει από την παλέτα του πίνακα και ελέγχεται να ξεχωρίζει από τις άλλες γραμμές και να διαβάζονται τα γράμματα.
   Μεταβλητές: --D/--DT όσες πήραν, --PR/--PT απλή γραμμή, --ME η δική μας ---- */
const bdMix=(a,b,t)=>a.map((x,i)=>x*t+b[i]*(1-t)),bdLum=c=>{const f=c.map(x=>{x/=255;return x<=.04045?x/12.92:Math.pow((x+.055)/1.055,2.4)});return f[0]*.2126+f[1]*.7152+f[2]*.0722},
bdCon=(a,b)=>{const x=bdLum(a),y=bdLum(b);return(Math.max(x,y)+.05)/(Math.min(x,y)+.05)},
bdLab=c=>{const f=c.map(x=>{x/=255;return x<=.04045?x/12.92:Math.pow((x+.055)/1.055,2.4)}),g=t=>t>.008856?Math.cbrt(t):7.787*t+16/116,x=g((f[0]*.4124+f[1]*.3576+f[2]*.1805)/.95047),y=g(f[0]*.2126+f[1]*.7152+f[2]*.0722),z=g((f[0]*.0193+f[1]*.1192+f[2]*.9505)/1.08883);return[116*y-16,500*(x-y),200*(y-z)]},
bdDst=(a,b)=>{const p=bdLab(a),q=bdLab(b);return Math.hypot(p[0]-q[0],p[1]-q[1],p[2]-q[2])};
function bdPick(R,A,M){const W=[255,255,255],K=[16,16,28],bases=[A,M,[31,157,120],[52,104,224],[138,79,214],[214,73,122],[224,132,40]];let best=null;
 bases.forEach((c,ci)=>[.5,.6,.42,.7,.34,.85,1].forEach((t,ti)=>{const D=bdMix(c,R,t),T=bdCon(D,W)>=bdCon(D,K)?W:K,con=bdCon(D,T),d=Math.min(bdDst(D,R),bdDst(D,A)*.9,bdDst(D,M)*.9),s=Math.min(d,38)+(con>=4.5?0:-60)-(ci>1?6:ci*2)-ti*.5;if(!best||s>best.s)best={s,D,T,d,con}}));return best}
function bdDone(B){const rd=c=>{const e=document.createElement('div');e.className=c;e.style.cssText='transition:none;visibility:hidden';B.append(e);const s=getComputedStyle(e),p=x=>(x.match(/[\d.]+/g)||[0,0,0,0]).map(Number),b=p(s.backgroundColor),t=p(s.color);e.remove();
  const under=p(getComputedStyle(document.body).backgroundColor).slice(0,3),al=b.length>3?b[3]:1;return{b:bdMix(b.slice(0,3),under,al),t:t.slice(0,3)}},x=rd(''),a=rd('now'),m=rd('me'),o=bdPick(x.b,a.b,m.b),c=v=>`rgb(${v.map(Math.round).join(',')})`;
 for(const[k,v]of[['--D',o.D],['--DT',o.T],['--PR',x.b],['--PT',x.t],['--ME',m.b]])B.style.setProperty(k,c(v));return{...o,R:x.b,A:a.b,M:m.b}}
