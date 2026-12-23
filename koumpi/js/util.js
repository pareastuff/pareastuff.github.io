/* Τυχαία με seed, ελληνική γραμματική, διάβασμα δεδομένων. */
(function(){
const K = globalThis.K = globalThis.K || {};
const clamp=K.clamp=(v,a,b)=>v<a?a:v>b?b:v;
K.hash=function(s){let h=2166136261;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619);}h^=h>>>13;h=Math.imul(h,1540483477);return (h^(h>>>15))>>>0;};
K.h01=(id,k)=>K.hash(id+'|'+k)/4294967296;
/* γεννήτρια: η κατάσταση ζει μέσα στο S.rs, άρα αποθηκεύεται */
const R=K.R=function(S){S.rs=(S.rs+0x6D2B79F5)|0;let t=Math.imul(S.rs^(S.rs>>>15),1|S.rs);t=(t+Math.imul(t^(t>>>7),61|t))^t;return ((t^(t>>>14))>>>0)/4294967296;};
K.ri=(S,n)=>Math.floor(R(S)*n);
K.rr=(S,a,b)=>a+R(S)*(b-a);
K.pick=(S,a)=>a[Math.floor(R(S)*a.length)];
K.chance=(S,p)=>R(S)<p;
K.shuffle=function(S,a){a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(R(S)*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
/* δεν ξαναλέει το ίδιο στην ίδια σεζόν. null αν τελείωσαν και δεν επιτρέπεται επανάληψη */
K.fresh=function(S,key,arr,strict){
  const u=S.used[key]||(S.used[key]=[]); let free=[];
  for(let i=0;i<arr.length;i++) if(!u.includes(i)) free.push(i);
  if(!free.length){ if(strict) return null; S.used[key]=[]; free=arr.map((_,i)=>i); }
  const i=free[Math.floor(R(S)*free.length)]; S.used[key].push(i); return arr[i];
};
/* ---- ελληνικά ---- g: m, f, n */
const gi=g=>g==='m'?0:g==='f'?1:2;
const vow=/^[αεηιουωάέήίόύώΑΕΗΙΟΥΩΆΈΉΊΌΎΏκπτξψΚΠΤΞΨ]|^(μπ|ντ|γκ|τσ|τζ|Μπ|Ντ|Γκ|Τσ|Τζ|[AEIOUaeiouKPTXCDBG])/;
function acc(n,g){if(g==='m'){if(/ος$/.test(n))return n.slice(0,-1);if(/ός$/.test(n))return n.slice(0,-1);if(/[ηαεουήάέίύω]ς$/.test(n))return n.slice(0,-1);}return n;}
function gen(n,g){if(g==='m'){if(/ος$/.test(n))return n.slice(0,-2)+'ου';if(/ός$/.test(n))return n.slice(0,-2)+'ού';if(/ς$/.test(n))return n.slice(0,-1);return n;}if(g==='f'&&/[αεηιουωάέήίόύώ]$/.test(n))return n+'ς';return n;}
K.G={
  acc,gen,
  N:(n,g)=>['ο ','η ','το '][gi(g)]+n,
  A:(n,g)=>{const x=acc(n,g);return g==='m'?'τον '+x:g==='f'?(vow.test(x)?'την ':'τη ')+x:'το '+x;},
  G:(n,g)=>['του ','της ','του '][gi(g)]+gen(n,g),
  S:(n,g)=>{const x=acc(n,g);return g==='m'?'στον '+x:g==='f'?(vow.test(x)?'στην ':'στη ')+x:'στο '+x;},
  t:(g,s)=>{const p=s.split('|');return p[gi(g)]!==undefined?p[gi(g)]:p[0];}
};
const cap=K.cap=s=>s.charAt(0).toUpperCase()+s.slice(1);
/* {N} ονομαστική με άρθρο, {A} αιτιατική, {G} γενική, {S} «στον/στη», {n} σκέτο. 2 = δεύτερο πρόσωπο, J κριτής, M μέντορας.
   {ton} {tou} αντωνυμίες. [ος|η|ο] κατάληξη. ^ κεφαλαίο. */
K.fmt=function(str,o){
  if(!str) return '';
  const who={'':o.a,'2':o.b,'J':o.j,'M':o.m,'Y':o.y};
  str=str.replace(/\{(\^?)([JMY]?)(N|A|G|S|n|ton|tou|se)(2?)\}/g,(m,c,p,f,t)=>{
    const w=who[p||t]; if(!w) return '…';
    let r; const n=w.n||w.name,g=w.g;
    if(f==='n') r=n; else if(f==='ton') r=K.G.t(g,'τον|την|το'); else if(f==='tou') r=K.G.t(g,'του|της|του'); else if(f==='se') r=K.G.t(g,'αυτόν|αυτήν|αυτό');
    else r=K.G[f](n,g);
    return c?cap(r):r;
  });
  str=str.replace(/\[([2JMY]?):?([^\[\]|]*\|[^\[\]|]*\|[^\[\]|]*)\]/g,(m,p,body)=>{const w=who[p]||{g:'n'};return K.G.t(w.g,body);});
  return str;
};
/* προσθήκη δεδομένων σε γραμμές «α|β|γ» */
K.lines=t=>t.split('\n').map(x=>x.trim()).filter(x=>x&&x[0]!=='/');
K.pct=function(raws){ /* ποσοστά με ένα δεκαδικό που αθροίζουν ακριβώς στο 100 */
  const s=raws.reduce((a,b)=>a+b,0), t=raws.map(r=>r/s*1000), f=t.map(Math.floor); let left=1000-f.reduce((a,b)=>a+b,0);
  t.map((v,i)=>[v-f[i],i]).sort((a,b)=>b[0]-a[0]).forEach(([,i])=>{if(left>0){f[i]++;left--;}}); return f;
};
K.pc=n=>(n/10).toFixed(1).replace('.',',')+'%';
})();
