// Αποθήκευση σε 3 θέσεις και κωδικός μεταφοράς
(function(G){
const K='protoTrapezi.',mem={};
const get=k=>{try{return G.localStorage.getItem(K+k)}catch(e){return mem[k]||null}},set=(k,v)=>{try{G.localStorage.setItem(K+k,v);return true}catch(e){mem[k]=v;return false}},del=k=>{try{G.localStorage.removeItem(K+k)}catch(e){}delete mem[k]};
const b64=u=>{let s='';for(let i=0;i<u.length;i+=8192)s+=String.fromCharCode(...u.subarray(i,i+8192));return btoa(s)},ub=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
const pipe=async(u,T)=>new Uint8Array(await new Response(new Blob([u]).stream().pipeThrough(T)).arrayBuffer());
const sum=s=>{let h=7;for(let i=0;i<s.length;i++)h=(h*31+s.charCodeAt(i))>>>0;return h.toString(36)};
const good=s=>s&&typeof s==='object'&&s.season>=1&&s.season<=99&&s.week>=1&&Array.isArray(s.roster)&&typeof s.cash==='number';
G.SAVE={
load(i){try{const s=JSON.parse(get('slot'+i));return good(s)?PT.migrate(s):null}catch(e){return null}},
save(i,s){s.at=Date.now();return set('slot'+i,JSON.stringify(s))},
del(i){del('slot'+i)},
meta(){try{return Object.assign({won:[],snd:0},JSON.parse(get('meta')||'{}'))}catch(e){return{won:[],snd:0}}},
setMeta(m){set('meta',JSON.stringify(m))},
async code(s){const u=new TextEncoder().encode(JSON.stringify(s));let c;if(G.CompressionStream)c='PT1.'+b64(await pipe(u,new CompressionStream('deflate-raw')));else c='PT0.'+b64(u);return c+'.'+sum(c)},
async decode(t){t=String(t).replace(/\s+/g,'');const m=t.match(/^(PT[01]\.([A-Za-z0-9+/=]+))\.([a-z0-9]+)$/);if(!m||sum(m[1])!==m[3])throw Error('code');let u=ub(m[2]);if(t[2]==='1')u=await pipe(u,new DecompressionStream('deflate-raw'));const s=JSON.parse(new TextDecoder().decode(u));if(!good(s))throw Error('state');return PT.migrate(s)}
};
})(globalThis);
