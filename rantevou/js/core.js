// Κατάσταση, αποθήκευση, κείμενα με σωστή κλίση, πόντοι.
const VER='1.1.0',SV=1;
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const app=$('#app'),nav=$('#nav'),ov=$('#ov');
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt()+';'),pick=a=>a[Math.random()*a.length|0],cl=(n,a,b)=>Math.max(a,Math.min(b,n)),shuf=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const sp=s=>s.split(/\|(?![^{]*\})/),sg=n=>(n>0?'+':n<0?'−':'')+Math.abs(n);
const cmap=Object.fromEntries(CH.map(c=>[c.k,c]));
let S=null,SLOT=0,FAST=false;
const LS={get(k){try{return JSON.parse(localStorage.getItem('ep7:'+k))}catch(e){return null}},set(k,v){try{localStorage.setItem('ep7:'+k,JSON.stringify(v));return true}catch(e){return false}},del(k){try{localStorage.removeItem('ep7:'+k)}catch(e){}}};
const defMe=()=>({nm:'',g:'w',tr:0,ac:0,pr:1,lk:'wmn',a:29,job:'office',home:'alone',pet:'cat',music:'pop',seek:'dunno',ex:'long',int:['music','food','film','coffee','night'],ts:[0,1,3],fl:0,se:'novel',xn:'',xg:'',xs:0,xf:null,looks:[null,null,null],
f:{s:'#e8b08c',h:'#5a2b10',t:'wavy',c:'#d3183c',e:'#4a2513',sh:0,m:0,n:0,lp:0,ey:0,bw:0,ea:0,la:1,fk:0,ml:0,sc:0,ag:0,b:0,hat:'',hc:'#7a2a6b',h2:'',w:0,ht:1,bt:0,wh:0,pr:0,ha:0,k:'v',sl:1,bo:'jeans',bc:'#1c3a5a',sho:'sneak',shc:'#16100e',co:'',cc:'#40101f',mk:'',l:'',ln:0,bl:0,na:'',ta:0,pc:0,g:0,r:'',rt:0,nk:0}});
const defS=()=>({v:SV,me:defMe(),wk:0,ch:{},lies:[],mem:[],dates:[],fn:{i:0,log:[],asked:-1},fani:{call:0,fol:0,r:0},tips:{},rm:{k:'',i:0,st:''},rv:{k:'',t:'',i:0,p:0,st:''},xx:{i:0,log:[],asked:-1,p:0,st:'',d:0,dw:0},hang:-1,ev:0,wrong:0,evs:[],learn:{},end:null,made:0,t:Date.now()});
const defC=()=>({sg:'',ch:40,tr:15,log:[],un:{},dates:0,qu:[],tp:[],lw:0,del:0,lt:0,asked:'',mem:'',lie:-1,tru:0,red:0,fd:0,fav:0});
// Παλιά αποθηκευμένα συμπληρώνονται με ό,τι καινούριο προστέθηκε, δεν χαλάνε.
const mig=s=>{const d=defS(),m=defMe();if(!s||typeof s!='object'||!s.me)return null;s={...d,...s};s.me={...m,...s.me};s.me.f={...m.f,...s.me.f};s.fn={...d.fn,...s.fn};s.fani={...d.fani,...s.fani};['rm','rv','xx'].forEach(k=>s[k]={...d[k],...s[k]});exInit(s.me);for(const k in s.ch){if(!cmap[k])delete s.ch[k];else s.ch[k]={...defC(),...s.ch[k]}}s.lies=s.lies.filter(l=>cmap[l.k]);s.v=SV;return s};
const save=()=>{if(!S||!S.made)return;S.t=Date.now();for(const k in S.ch)if(S.ch[k].log.length>70)S.ch[k].log=S.ch[k].log.slice(-70);if(!LS.set('s'+SLOT,S)&&!save.w){save.w=1;toast('Προσοχή','Ο browser δεν αφήνει αποθήκευση. Κράτα κωδικό μεταφοράς.')}};
const b64=u=>{let s='';u.forEach(b=>s+=String.fromCharCode(b));return btoa(s).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'')},ub64=s=>Uint8Array.from(atob(s.replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt());
const pipe=async(u,T)=>new Uint8Array(await new Response(new Blob([u]).stream().pipeThrough(T)).arrayBuffer());
const toCode=async s=>{s=JSON.parse(JSON.stringify(s));for(const k in s.ch)s.ch[k].log=s.ch[k].log.slice(-8);s.fn.log=s.fn.log.slice(-6);s.xx.log=s.xx.log.slice(-6);const u=new TextEncoder().encode(JSON.stringify(s));return window.CompressionStream?'7RZ'+b64(await pipe(u,new CompressionStream('deflate-raw'))):'7RP'+b64(u)};
const fromCode=async c=>{c=c.replace(/\s/g,'');try{const u=ub64(c.slice(3));return mig(JSON.parse(new TextDecoder().decode(c.startsWith('7RZ')?await pipe(u,new DecompressionStream('deflate-raw')):c.startsWith('7RP')?u:[])))}catch(e){return null}};
// ονόματα και άρθρα
const accN=c=>c.acc||(c.g=='m'?c.n.replace(/ς$/,''):c.n),
nom=c=>c.g=='n'?c.n:(c.g=='w'?'η ':'ο ')+c.n,Nom=c=>{const s=nom(c);return s[0].toUpperCase()+s.slice(1)},
acc=c=>c.g=='n'?accN(c):c.g=='m'?'τον '+accN(c):(/^[ΑΕΗΙΟΥΩΆΈΉΊΌΎΏΚΠΤΞΨ]|^(Μπ|Ντ|Γκ)/.test(c.n)?'την ':'τη ')+c.n;
const voc=n=>{n=n.trim();if(!n)return'εσύ';if(/[οό]ς$/.test(n))return n.replace(/ος$/,n.length>7?'ε':'ο').replace(/ός$/,'ό');return/[αηιάήί]ς$/.test(n)&&S.me.pr!=1?n.slice(0,-1):n};
const say=(k,id)=>(W[k].find(x=>x[0]==id)||W[k][0])[2];
const tx=(s,c)=>{const m=S.me;s=String(s).replace(/\{~([^{}|]*)\|([^{}|]*)\|([^{}|]*)\}/g,(_,a,b,n)=>c?{m:a,w:b,n}[c.g]:a).replace(/\{([^{}|]*)\|([^{}|]*)\|([^{}|]*)\}/g,(_,a,b,n)=>[a,b,n][m.pr]);if(c)s=s.replace(/\{O\}/g,Nom(c)).replace(/\{o\}/g,nom(c)).replace(/\{A\}/g,acc(c)).replace(/\{N\}/g,c.n);return s.replace(/\{nm\}/g,voc(m.nm)).replace(/\{job\}/g,say('jobs',m.job)).replace(/\{wk\}/g,S.wk)};
const noAcc=s=>s.normalize('NFD').replace(/\u0301/g,'').normalize('NFC');
// γενικές φράσεις, ειπωμένες με τον τρόπο του καθενός
const sty=(c,t)=>{const k=c.k;if(c.caps)return noAcc(t).toUpperCase();if(['lydia','leo','ismini','fani'].includes(k))return t.toLowerCase().replace(/\.$/,'');if(k=='alex')return noAcc(t.toLowerCase()).replace(/\.$/,'');if(k=='vasilis')return t+' Βασίλης';if(k=='roi'){const p=t.split(/(?<=[.;!]) /);return p.length>1?p.map((x,i)=>`${i+1}. ${x.replace(/\.$/,'')}`).join('\n'):t}if(k=='thaleia')return t.replace(/,/g,'.').replace(/!/g,'.').replace(/\. (.)/g,(m,a)=>'. '+a.toUpperCase());if(k=='marina')return t.replace(/\.$/,'')+', χρυσό μου.';if(k=='melina')return t.replace(/[.]$/,'')+', όβερ.';if(k=='noel')return'(παύση) '+t;if(k=='kostis')return'Και 5, 6, 7, 8… '+t;if(k=='chloe')return t+' (ζωγράφισα μια πάπια που γνέφει)';return t};
const fc=()=>S.me.f;
const okm=c=>S.me.lk.includes(c.g)&&c.at.includes(S.me.g);
const cs=k=>S.ch[k]||(S.ch[k]=defC());
const has=k=>!!S.ch[k]&&!!S.ch[k].sg;
const isF=k=>has(k)&&(S.ch[k].fr||!okm(cmap[k]));
const role=c=>S.rm.k==c.k&&S.rm.st!='left'?1:S.rv.k==c.k&&S.rv.st!='out'?2:0;
const partner=c=>cmap[c.link];
const trait=st=>S.me.ts.some(i=>W.traits[i][0]==st);
const mem=(k,t)=>{S.mem.unshift({k,t,w:S.wk})};
const unl=(k,x)=>{const s=cs(k);if(s.un[x])return false;s.un[x]=1;return true};
// Αλλάζει χημεία και εμπιστοσύνη. Επιστρέφει τι και γιατί.
const add=(k,dc,dt)=>{const s=cs(k),a=s.ch,b=s.tr;s.ch=cl(s.ch+dc,0,100);s.tr=cl(s.tr+dt,0,100);s.lw=S.wk;const n=[];if(s.tr>=28&&unl(k,'L'))n.push('Έμαθες τι αγαπάει');if(s.tr>=42&&unl(k,'X'))n.push('Έμαθες την κόκκινη γραμμή');return{c:s.ch-a,t:s.tr-b,n}};
const TR={a:2,e:6,t:1,r:5,x:-9};
const score=(k,st,mul)=>{const c=cmap[k];if(st=='x'){const s=cs(k);s.red++;const r=add(k,-14,-9);if(unl(k,'X'))r.n.push('Βρήκες την κόκκινη γραμμή');r.w=`Κόκκινη γραμμή: ${c.X}.`;return r}const v=c.aff[st]||0,tb=trait(st)?1:0,d=Math.round((v-2)*(mul||1))+(v>2?tb:0),r=add(k,d,TR[st]);r.w=`${Nom(c)}: ${W.why[st][v>=3?0:1]}${tb&&v>2?', και βοήθησε το προτέρημά σου':''}.`;return r};
const pills=r=>`<div class="dl">${r.c?`<span class="${r.c<0?'n':''}">Χημεία ${sg(r.c)}</span>`:''}${r.t?`<span class="${r.t<0?'n':'t'}">Εμπιστοσύνη ${sg(r.t)}</span>`:''}${!r.c&&!r.t?'<span class="n">Καμία αλλαγή</span>':''}</div>${r.w?`<p class="sm">${esc(r.w)}</p>`:''}${r.n&&r.n.length?`<p class="sm"><b>${r.n.join('. ')}.</b></p>`:''}`;
const rtxt=r=>`${r.c?`Χημεία ${sg(r.c)}. `:''}${r.t?`Εμπιστοσύνη ${sg(r.t)}. `:''}${r.w||''}${r.n&&r.n.length?' '+r.n.join('. ')+'.':''}`;
const lieTo=(k,f,kind)=>{S.lies.push({k,f:tx(f),kind,st:'live',w:S.wk});const i=S.lies.length-1;mem(k,`Είπες ψέμα: ${tx(f)}`);return i};
let tq=0;const toast=(h,t,cb)=>{const d=document.createElement('div');d.className='toast in';d.setAttribute('role','status');d.innerHTML=`<div><b>${h}</b><br>${t}</div><button>Εντάξει</button>`;$$('.toast').forEach(x=>x.remove());document.body.append(d);$('button',d).onclick=()=>{d.remove();cb&&cb()};const id=++tq,off=()=>{d.remove();document.removeEventListener('click',off,true)};setTimeout(()=>d.isConnected&&document.addEventListener('click',off,true),400);setTimeout(()=>{if(tq==id)off()},8000)};
const tip=k=>{if(S.tips[k])return;S.tips[k]=1;save();toast(...W.tips[k])};
const pop=(html,on)=>{ov.innerHTML=`<div class="pop" role="dialog" aria-modal="true"><div class="card">${html}</div></div>`;const x=ov.firstChild;const c=()=>{ov.innerHTML=''};$$('[data-x]',x).forEach(b=>b.onclick=c);on&&on(x,c);const f=$('button',x);f&&f.focus({preventScroll:true})};
const set=(h,keep)=>{app.innerHTML=h;if(!keep)window.scrollTo(0,0)};
const on=(s,f,r=app)=>$$(s,r).forEach(b=>b.onclick=e=>f(b,e));
