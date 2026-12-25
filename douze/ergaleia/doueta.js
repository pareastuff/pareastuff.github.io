/* ---------- Ντουέτα από δύο καλλιτέχνες (25/12). Περίπου ένα τον χρόνο, και στον εθνικό ένα ανά 42 αιτήσεις.
   Ο κωδικός είναι du_a153_a13 και ο «καλλιτέχνης» φτιάχνεται κάθε φορά από τους δύο (duo7), με a.du=[ο ένας, ο άλλος]. Δεν μπαίνει στη λίστα καλλιτεχνών.
   S.d7a = η καριέρα έχει ντουέτα (από αρχή σεζόν). S.du7={m:{ζευγάρι:{y,ok}}} όσα ανέβηκαν. S.D.duq = ποιος λέει το ρεφρέν, όταν δεν τα βρίσκουν. ---------- */
const prt7=id=>String(id).startsWith('du_')?String(id).split('_').slice(1):[id],DC7=new Map();
function duo7(L,id){const[p,q]=prt7(id).map(x=>aI(L,x));if(!p||!q)return undefined;const c=DC7.get(id);if(c&&c.p===p&&c.q===q)return c.a;
 const st={};for(const k in p.stats){const a=p.stats[k],b=q.stats[k];st[k]=Math.round(k==='vocals'?Math.max(a,b)*.65+Math.min(a,b)*.35:k==='star'?Math.min(98,Math.max(a,b)+3):(a+b)/2)}
 const gf={};for(const k in p.genreFit)gf[k]=Math.round(Math.max(p.genreFit[k],q.genreFit[k]||0)*.6+Math.min(p.genreFit[k],q.genreFit[k]||0)*.4);
 const sh=p.genres.filter(g=>q.genres.includes(g)),gs=[...new Set([...sh,...p.genres,...q.genres])].slice(0,4),gn=x=>(G[x.genres[0]]||'').toLowerCase();
 const a={...p,id,name:`${p.name} & ${q.name}`,kind:'d',age:Math.round((p.age+q.age)/2),genres:gs,tier:Math.max(p.tier||1,q.tier||1),stats:st,genreFit:gf,el:p.el&&q.el?1:0,du:[p,q],bio:gn(p)===gn(q)?`Δύο φωνές, ${gn(p)}.`:`${p.name} με ${gn(p)}, ${q.name} με ${gn(q)}.`,up:'δύο κοινά μαζί',dn:'λίγος χρόνος για να δέσουν',out:0};
 DC7.set(id,{p,q,a});return a}
/* πρόσωπα και ρούχα: το καθένα με το δικό του */
const dm7=(a,i)=>a&&a.du&&a.du[i];
{const p0=p6,l0=look,w0=wear8;p6=(a,i=0)=>dm7(a,i)?p0(a.du[i],0):p0(a,i);look=(a,i=0)=>dm7(a,i)?l0(a.du[i],0):l0(a,i);wear8=(a,i,it,o)=>dm7(a,i)?w0(a.du[i],0,it,o):w0(a,i,it,o)}
/* χημεία 15 ως 95. Σταθερή για κάθε ζευγάρι, δεν τη λέει κανείς πριν από τις πρόβες */
const dk7=id=>prt7(id).slice().sort().join('+'),hsd7=()=>((S.du7||{}).m||{}),
 chm7=(a,id)=>{const[p,q]=a.du,h=E.hash('chm7'+S.seed+dk7(id))%61,m=hsd7()[dk7(id)];return cl(27+h+p.genres.filter(g=>q.genres.includes(g)).length*5-Math.abs(p.age-q.age)*.35+(m&&m.ok?14:0),15,95)},
 duM7=()=>S&&S.pick&&S.songs&&mine()&&String(mine().artist).startsWith('du_')?me():null;
const duFx=D=>{const a=duM7();if(!a)return null;const c=chm7(a,mine().artist),x={buzz:3.5,presence:(c-55)*.11,charisma:(c-55)*.11,consistency:(c-55)*.1,mood:0,trust:0};if(c<45){const q=D.duq;x.mood=q==='s'?1:q==='o'?-5:-3;if(q==='s'){x.hook=-2;x.consistency+=3}else if(q==='o'){x.hook=2;x.trust=-4}}return x};
/* ποιοι ταιριάζουν: δύο μόνοι τους, κοινό είδος, κοντινή φήμη, κανένα πολύ μεγάλο όνομα */
const okD7=(p,q,g)=>p.id!==q.id&&[p,q].every(x=>(x.kind==='f'||x.kind==='m')&&x.stats.star<88)&&Math.abs(p.stats.star-q.stats.star)<=24&&Math.abs(p.age-q.age)<=26&&p.genres.slice(0,3).some(z=>q.genres.slice(0,3).includes(z))&&(!g||q.genres.includes(g)||(q.genreFit||{})[g]>55)&&p.name.length+q.name.length<=31;
function mkD7(salt){if(!S.d7a||S.sc||!S.songs||!S.songs.length||S.songs.some(s=>prt7(s.artist).length>1))return;const r=RND('du7',salt),n=salt==='nf'?Math.max(1,Math.round(S.songs.length/42)):1,ot=afOut(),H=hsd7(),done=[];
 for(let i=0;i<n;i++){const inn=new Set(S.songs.flatMap(s=>prt7(s.artist))),pool=live4().filter(a=>!ot.has(a.id)&&!inn.has(a.id)&&!onl6(a)&&!(S.nf&&((S.nf.h||[]).includes('hm'+a.id)||S.nf.guest==='ga'+a.id))&&!(S.world[a.id]&&S.world[a.id].esc.some(e=>e[0]===S.year-1))).map(a=>art(a.id)),C=[];
  for(const s of S.songs){if(s.cp7||s.pr||s.inv||prt7(s.artist).length>1)continue;const p=art(s.artist);if(onl6(p))continue;for(const q of pool)if(okD7(p,q,s.genre)){const m=H[dk7('du_'+p.id+'_'+q.id)];if(m&&(!m.ok||S.year-m.y<2))continue;C.push([s,p,q,(p.kind!==q.kind?3:1)*(m?6:1)])}}
  if(!C.length)break;/* πρώτα ο καλλιτέχνης, μετά το ταίρι, για να μην κερδίζουν όσοι ταιριάζουν με πολλούς */const S1=[...new Set(C.map(x=>x[0]))],s=r.pick(S1),x=r.weighted(C.filter(z=>z[0]===s),z=>z[3]);
  s.artist='du_'+x[1].id+'_'+x[2].id;if(s.off)s.off=Math.round((s.off+15)/5)*5;done.push(x);const A=ar7(x[1],'n',1);addNews('σου',`${A} και ${ar7(x[2],'n')} έγραψαν κάτι μαζί`)}
 if(done.length)memo.clear()}
{const r0=A.route,n0=A.nfcall;A.route=v=>{const x=r0(v);if(v==='in'&&!(S.cm7&&S.cm7.y===S.year&&S.cm7.dm))mkD7('in');return x};A.nfcall=()=>{const x=n0();mkD7('nf');return x}}
/* ετικέτα στο τραγούδι */
const duT7=s=>{if(!s||prt7(s.artist).length<2)return'';const m=S&&hsd7()[dk7(s.artist)];return`<p class="cpt">Ντουέτο, ${m?`ξανά μαζί μετά το ${m.y}`:'πρώτη φορά μαζί'}</p>`};
/* στις πρόβες φαίνεται αν δένουν */
const duC7=()=>{const a=duM7();if(!a)return'';const c=chm7(a,mine().artist),[p,q]=a.du,n=x=>ar7(x,'n'),o=S.D.duq,B=(v,t,h)=>`<button role="radio" data-a="duq" data-v="${v}" aria-checked="${o===v}"><strong>${t}</strong><span>${h}</span></button>`;
 return card(`<div class="du7">${face(p)}${face(q)}</div><h2>${c>74?'Μοιάζουν να τραγουδούν χρόνια μαζί':c>58?'Δένουν καλά':c>=45?'Ακόμα ψάχνονται':'Δεν τα βρίσκουν'}</h2><p>${c>74?'Κοιτάζονται στο ρεφρέν και σταματούν όλοι ό,τι κάνουν.':c>58?'Οι φωνές ταιριάζουν. Θέλουν λίγη δουλειά στην κίνηση.':c>=45?'Ο καθένας τραγουδά για τον εαυτό του. Οι πρόβες βοηθούν.':`${ar7(p,'n',1)} και ${n(q)} θέλουν και οι δύο το τελευταίο ρεφρέν. Αποφάσισε εσύ.`}</p>${c<45?`<div class="dq7" role="radiogroup" aria-label="Ποιος λέει το ρεφρέν">${B('s','Το λένε μαζί','Ησυχάζουν, αλλά χάνει λίγη δύναμη.')}${B('o','Το λέει ο ένας','Πιο δυνατό ρεφρέν, πιο βαρύ κλίμα.')}</div>`:''}`)};
A.duq=v=>{S.D.duq=v;memo.clear();return 2};
{const v0=V.s4;V.s4=()=>{const h=v0(),c=duC7();if(!c)return h;const i=h.lastIndexOf('<div class="cta">');return i<0?h+c:h.slice(0,i)+c+h.slice(i)};
 const s0=A.season;A.season=to=>{const y=S.year,H=S.hist.filter(h=>h.y===y).slice(-1)[0],P=S.pend,K=S.du7;let k=K;
  if(H&&P&&prt7(P.id).length>1){const ok=!!H.f&&H.p<=10;k={m:{...(K||{}).m,[dk7(P.id)]:{y,ok}}};for(const id of prt7(P.id)){const w={d:0,esc:[],...S.world[id]};w.d=cl(w.d+(P.w.d-((S.world[P.id]||{}).d||0))*.7,-20,40);w.esc=[...w.esc,P.w.esc[P.w.esc.length-1]];S.world[id]=w}}
  const r=s0(to);if(S&&k&&!to)S.du7=k;return r}}
/* και στις άλλες χώρες, σπάνια: ένα ντουέτο στις περίπου 40 συμμετοχές */
function duF7(en){if(!S.d7a||oS())return;const r=RND('du7f');if(!r.chance(.8))return;const C=Object.keys(en).filter(c=>c!==S.c&&!en[c].back&&!en[c].artist.rid&&!en[c].artist.n6&&['f','m'].includes(en[c].artist.kind));if(!C.length)return;
 const c=r.pick(C),a=en[c].artist,L=roster(c).filter(x=>!x.out&&['f','m'].includes(x.kind)&&x.name!==a.name&&x.name.length+a.name.length<=31),M=L.filter(x=>x.kind!==a.kind);if(!L.length)return;const q=r.pick(M.length?M:L),p={...a};a.du=[p,q];a.name=`${p.name} & ${q.name}`;a.kind='d';a.stats={...a.stats,star:Math.round(cl(a.stats.star+3,5,98))}}
{const on=()=>{if(S&&S.nk&&!S.d7a&&!S.sc&&!S.pick&&['asst','brief','wave','route'].includes(S.step)){S.d7a=1;memo.clear()}},r1=render;render=function(k){on();return r1(k)}}
