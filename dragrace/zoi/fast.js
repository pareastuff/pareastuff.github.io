/* Drag Life · ταχύτητα. Τα μεγάλα σχέδια φτιάχνονται μία φορά και μένουν στη θέση τους· σε κάθε πάτημα αλλάζει μόνο ό,τι άλλαξε. */
(()=>{const memo=(f,n)=>{const m=new Map();return(s,vb,o)=>{let k;try{k=(vb||'')+'|'+(o?JSON.stringify(o):'')+JSON.stringify(s)}catch(e){return f(s,vb,o)}let r=m.get(k);if(r){m.delete(k);m.set(k,r);return r}r=f(s,vb,o);m.set(k,r);if(m.size>n)m.delete(m.keys().next().value);return r}};
 QX.draw=memo(QX.draw,30);QX.live=memo(QX.live,12);QX.icon=memo(QX.icon,20)})();
const VWX={},snd4s={};const HVY=new Map(),HVN=new Map();let hvI=0;
/* κάθε μεγάλο svg γίνεται μια μικρή ετικέτα */
const stub=(h,c)=>{let o='',i=0;for(;;){const a=h.indexOf('<svg',i);if(a<0)return o+h.slice(i);let d=1,p=a+4;while(d){const e=h.indexOf('</svg>',p);if(e<0)return o+h.slice(i);const n=h.indexOf('<svg',p);if(n>=0&&n<e){d++;p=n+4}else{d--;p=e+6}}if(p-a<2500)o+=h.slice(i,p);else{const s=h.slice(a,p),k=c+s;let v=HVY.get(k);if(v){HVY.delete(k);HVY.set(k,v)}else{v={i:'h'+(++hvI),s};HVY.set(k,v);if(HVY.size>60)HVY.delete(HVY.keys().next().value)}HVN.set(v.i,HVN.get(v.i)||{s,el:null});o+=h.slice(i,a)+`<svg data-h="${v.i}"></svg>`}i=p}};
const hvT=document.createElement('template');
const hvEl=y=>{const id=y.getAttribute('data-h'),v=HVN.get(id);if(!v)return y;if(v.el&&!v.el.isConnected&&!v.el.parentNode)return v.el;hvT.innerHTML=loc(v.s);const e=hvT.content.firstChild;e.setAttribute('data-h',id);e.remove();v.el=e;return e};
const hvAll=n=>{if(n.nodeType!==1)return n;if(n.hasAttribute('data-h')&&!n.firstChild)return hvEl(n);n.querySelectorAll('svg[data-h]:empty').forEach(y=>y.replaceWith(hvEl(y)));return n};
const morph=(a,b)=>{let x=a.firstChild,y=b.firstChild;while(y){const ny=y.nextSibling;if(!x)a.appendChild(hvAll(y));else{const nx=x.nextSibling,h1=x.nodeType===1&&x.getAttribute('data-h'),h2=y.nodeType===1&&y.getAttribute('data-h');
 if(x.nodeType!==y.nodeType||x.nodeName!==y.nodeName||h1!==h2)a.replaceChild(hvAll(y),x);
 else if(x.nodeType!==1){if(x.data!==y.data)x.data=y.data}
 else if(!h1&&!x.isEqualNode(y)){if(/^(INPUT|TEXTAREA|svg)$/.test(x.nodeName))a.replaceChild(hvAll(y),x);else{for(const t of [...x.attributes])if(!y.hasAttribute(t.name))x.removeAttribute(t.name);for(const t of y.attributes)if(x.getAttribute(t.name)!==t.value)x.setAttribute(t.name,t.value);morph(x,y)}}
 x=nx}y=ny}while(x){const n=x.nextSibling;x.remove();x=n}};
const paint=(v,h,keep)=>{const t=document.createElement('template');t.innerHTML=loc(stub(h,(L&&L.c||'')+(L&&L.org||'')));if(keep)morph(v,t.content);else{v.querySelectorAll('svg[data-h]').forEach(e=>e.remove());v.replaceChildren(t.content);v.querySelectorAll('svg[data-h]:empty').forEach(y=>y.replaceWith(hvEl(y)))}
 if(HVN.size>44){const live=new Set([...v.querySelectorAll('[data-h]')].map(e=>e.getAttribute('data-h')));for(const k of HVN.keys()){if(HVN.size<=24)break;if(!live.has(k))HVN.delete(k)}}};
