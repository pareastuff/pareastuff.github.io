/* Η μηχανή της σεζόν. Όλη η κατάσταση είναι ένα απλό αντικείμενο S που αποθηκεύεται.
   Δουλεύει με ουρά εργασιών S.q. Όταν χρειάζεται απόφαση, γεμίζει το S.pend και σταματά.
   K.answer(S, επιλογή) απαντά και συνεχίζει ως την επόμενη απόφαση. Τρέχει και χωρίς οθόνη. */
(function(){
const K = globalThis.K = globalThis.K || {};
const {clamp,R,ri,rr,pick,chance,shuffle,fresh,fmt}=K;
const H=K.H={}, A=K.A={};      /* H = εργασίες, A = απαντήσεις */
const front=K.front=(S,...t)=>{S.q.unshift(...t);};
const ask=K.ask=(S,p)=>{S.pend=p;};
K.VERSION=3;
/* πόσες ακροάσεις παίζονται με το χέρι. Οι υπόλοιπες τρέχουν μόνες τους */
K.AUDS=12;

/* ---------- πρόσωπα ---------- */
const IDX={};
K.base=id=>{ if(IDX[id])return IDX[id]; const p=K.people.find(x=>x.id===id)||K.mysteries.find(x=>x.id===id); if(p)IDX[id]=p; return p; };
const per=K.per=(S,id)=>S.X[id]||K.base(id);
const judge=K.judge=(S,j)=>{const id=typeof j==='number'?S.T[j].judge:j; return (S.J&&S.J[id])||K.judgeBase(id);};
const mentor=K.mentor=(S,j)=>{const id=typeof j==='number'?S.T[j].mentor:j; return id?((S.M&&S.M[id])||K.mentorBase(id)):null;};
const human=K.human=(S,j)=>S.role==='judge'&&j===0;
const mates=K.mates=(S,j)=>S.T[j].m;
const song=K.song=(S,id)=>K.songs.find(s=>s.id===id)||S.XS[id]||(S.cfg.customSongs||[]).find(s=>s.id===id);
const F=(S,str,a,b,o)=>fmt(str,Object.assign({a:a?per(S,a):null,b:b?per(S,b):null},o||{}));
K.F=F;
const relKey=(a,b)=>a<b?a+'|'+b:b+'|'+a;
const rel=K.rel=(S,a,b)=>S.rel[relKey(a,b)]||0;
const addRel=K.addRel=(S,a,b,v)=>{ if(a===b)return; const j=judge(S,a),k=judge(S,b); if(v<0&&((j&&j.flawKey==='grudge')||(k&&k.flawKey==='grudge')))v*=1.5; S.rel[relKey(a,b)]=Math.round(clamp(rel(S,a,b)+v,-100,100)); };
const say=K.say=(S,o)=>front(S,Object.assign({t:'msg'},o));
H.msg=(S,t)=>ask(S,Object.assign({type:'msg'},t));
A.msg=()=>{};
const note=K.note=(S,txt)=>{S.news.push({w:S.week,t:txt}); if(S.news.length>160)S.news.shift();};
const album=K.album=(S,kind,txt,ids)=>S.album.push({s:S.season,w:S.week,k:kind,t:txt,ids:ids||[],look:(ids||[]).slice(0,2).map(i=>per(S,i)).filter(Boolean).map(p=>({n:p.name,look:p.look}))});

/* ---------- βαθμός εμφάνισης ---------- */
/* τα πέντε κομμάτια, ίδια για όλους */
K.total=p=>p.tech+p.emo+p.fit+p.stg+p.nerv+(p.luck||0);
K.fitOf=function(p,s){
  const g=K.affinity(p,s.genre), r=(s.range==='l'?p.st.lo:s.range==='h'?p.st.hi:72)/100;
  const n=s.needs.reduce((a,k)=>a+(p.st[k]||60),0)/s.needs.length/100;
  const d=1-Math.max(0,s.diff*17+8-p.st.tech)/70;
  return clamp(.45*g+.2*r+.22*n+.13*d-(s.fam-3)*.012,.15,1);
};
const Z={tech:0,emo:0,stg:0,nerv:0,fit:0};
/* πόσους από τους 20 βαθμούς δίνει το ταίριασμα: η διαφορά ανάμεσα σε καλή και κακή επιλογή φαίνεται */
K.fitPts=f=>clamp((f-.32)/.62*20,0,20);
/* ctx: prep, acoustic, luck (false = χωρίς τύχη), trust */
const BS=.74; /* η φωνή μόνη της δεν φτάνει: το υπόλοιπο το δίνουν οι αποφάσεις */
K.perf=function(S,id,s,ctx){
  ctx=ctx||{}; const p=per(S,id), P=S.P[id]||{}, pr=Object.assign({},Z,ctx.prep||{}), why=[]; const pl=K.planFx?K.planFx(S,id,s,ctx):null; let abv=0;
  if(pl){ if(pl.ab)abv=K.perf(S,id,s,Object.assign({},ctx,{luck:false,noAb:1})).raw; for(const k in Z)pr[k]+=pl.fx[k]; }
  const gr=(v,x)=>v+(x>0?x*clamp((108-v)/46,.25,1.35):x); /* όποιος έχει κενό κερδίζει περισσότερα από την πρόβα */
  let tech=clamp(gr(p.st.tech*BS+(P.dt||0),pr.tech),5,100)*.30, emo=clamp(gr(p.st.emo*BS+(P.de||0),pr.emo),5,100)*.25;
  let fit=clamp(K.fitPts(K.fitOf(p,s))+pr.fit,0,20);
  let stg=clamp(gr(p.st.stg*BS+(P.ds||0),ctx.acoustic?0:pr.stg),5,100)*.15;
  let ner=clamp(p.st.nerv+(P.dn||0)+pr.nerv-((P.trust===undefined?50:P.trust)-50)*.25,0,100)/10;
  /* η αδυναμία χτυπάει όταν το τραγούδι την αγγίζει */
  const w=K.WEAK[p.weak], left=1-clamp(P.fix||0,0,1); let hit=0;
  const on={hi:s.range==='h',lo:s.range==='l',mem:s.diff>=4,ner:true,cam:s.energy<=2,loud:s.energy<=2,rhy:s.energy>=4,stiff:s.energy>=4,bre:s.energy>=4||s.diff>=5,late:s.diff>=4,cold:s.mood==='πόνος'||s.mood==='νοσταλγία',copy:s.fam>=4}[p.weak];
  if(on){ hit=3*left; if(w.hit==='tech')tech-=hit; else if(w.hit==='emo')emo-=hit; else if(w.hit==='stg')stg-=hit*.7; else ner+=hit*.5; if(hit>1)why.push(cap1(w.n)); }
  const o={tech:Math.round(clamp(tech,0,30)),emo:Math.round(clamp(emo,0,25)),fit:Math.round(fit),stg:Math.round(clamp(stg,0,15)),nerv:-Math.round(clamp(ner,0,10)),luck:0,hit:Math.round(hit)};
  o.raw=clamp(tech,0,30)+clamp(emo,0,25)+fit+clamp(stg,0,15)-clamp(ner,0,10); if(pl&&pl.ab){o.ab=pl.ab;o.abv=o.raw-abv;}
  if(ctx.luck!==false){ const span=(s.fam<=2?4:s.fam>=4?2:3)*(ctx.risk?2.3:1); o.luck=Math.round((R(S)+R(S)-1)*span); }
  o.total=K.total(o); o.why=why; return o;
};
const cap1=K.cap;
K.band=t=>t<49?0:t<62?1:t<75?2:3;
K.bandName=t=>['Δεν βγήκε','Τίμια','Δυνατή','Μοναδική'][K.band(t)];
const HOURS=[0,7,12,16,19,21,22,23,23];
K.HAREA={tech:'Τεχνική',emo:'Συναίσθημα',stg:'Σκηνή',nerv:'Ηρεμία',weak:'Αδυναμία'};
/* από ώρες πρόβας και μέντορα σε βοήθεια στη σκηνή */
K.prepOf=function(S,j,id,h,s,kind){
  const o=Object.assign({},Z), p=per(S,id), P=S.P[id], m=mentor(S,j); h=h||{};
  const b=a=>m&&m.area===a?1+m.boost:1;
  o.tech+=HOURS[h.tech|0]*.9*b('tech'); o.emo+=HOURS[h.emo|0]*.95*b('emo'); o.stg+=HOURS[h.stg|0]*1.3*b('stg'); o.nerv-=HOURS[h.nerv|0]*2.2*b('nerv');
  if(h.weak){ P.fix=clamp((P.fix||0)+HOURS[h.weak]*.05*b('weak'),0,1); }
  if(p.weak==='late') {o.tech*=.8;o.emo*=.8;}
  if(m) switch(m.eff||m.id){
    case 'pnoi': o.tech+=3; break;
    case 'kath': o.stg+=7; o.emo-=2; break;
    case 'zozo': o.nerv-=14; P.scr=Math.max(0,P.scr-1); break;
    case 'rythm': if(s.energy>=4||s.genre==='hip'||s.genre==='trap')o.fit+=1.5; else if(s.energy<=1)o.emo-=3; break;
    case 'isid': o.emo+=5; o.tech-=2; break;
    case 'isyx': o.nerv-=18; o.stg-=4; break;
    case 'rene': P.fix=clamp((P.fix||0)+.15,0,1); o.tech+=2; P.trust=clamp(P.trust-2,0,100); break;
    case 'ntoueta': if(kind==='duo'){o.tech+=4;o.emo+=4;}else o.tech-=1; break;
    case 'dj': if(s.fam>=4)o.fit+=1.5; else if(chance(S,.25))o.fit-=2; else o.fit+=.5; break;
    case 'xara': o.stg+=9; if(p.st.power<50)o.tech-=4; break;
    case 'lefteris': if(s.range==='h')o.tech+=6; else o.tech+=1; o.tech-=Math.min(3,S.week*.2); break;
    case 'giagia': P.trust=clamp(P.trust+2,0,100); o.emo+=3; break;
  }
  if(S.guest&&S.guest.w===S.week&&S.guest.no!==id&&P.t>=0){o.tech+=3;o.emo+=3;}
  return o;
};
K.hoursFor=(S,j)=>{const m=mentor(S,j);return 8-(m&&(m.eff||m.id)==='pnoi'?1:0)+(j===0&&S.perk==='hours'?1:0)+(j===0&&S.bal?1:0);};
/* λογική μοιρασιά ωρών: ίδια για αντιπάλους και για «Παίξ’ το για μένα» */
K.autoHours=function(S,j,ids,total,sharp){
  const out={}; ids.forEach(i=>out[i]={tech:0,emo:0,stg:0,nerv:0,weak:0});
  for(let k=0;k<total;k++){
    const id=ids[k%ids.length], p=per(S,id), P=S.P[id], h=out[id];
    const need={tech:(100-p.st.tech)*.62*.3,emo:(100-p.st.emo)*.62*.25,stg:(100-p.st.stg)*.8*.15,nerv:(p.st.nerv+(P.dn||0))*.12,weak:(1-(P.fix||0))*6};
    let best=null,bv=-1; for(const a in need){const v=need[a]/(1+h[a])*(chance(S,sharp||.7)?1:R(S)*1.6); if(v>bv){bv=v;best=a;}}
    h[best]++;
  }
  return out;
};

/* ---------- τραγούδια ---------- */
K.songOk=(S,s)=>!S.usedSongs[s.id]&&!(S.cfg.banSongs||[]).includes(s.id)&&!(S.cfg.banGenres||[]).includes(s.genre);
K.bankSongs=S=>K.songs.concat(S.cfg.customSongs||[]);
const madeSong=K.madeSong=function(S,genre){
  for(let n=0;n<60;n++){
    const t=pick(S,K.titleA)+' '+pick(S,K.titleB); if(S.usedSongs['t:'+t])continue;
    S.usedSongs['t:'+t]=1; const id='m'+(++S.nx);
    return {id,title:t,genre,range:pick(S,['l','m','m','h']),diff:2+ri(S,3),energy:genre==='bal'||genre==='lyr'?1+ri(S,2):genre==='ele'||genre==='trap'||genre==='pop'||genre==='rock'?3+ri(S,3):1+ri(S,5),mood:pick(S,['χαρά','πόνος','θυμός','νοσταλγία','έρωτας','ελπίδα']),needs:[pick(S,['emo','warm','power','agil','uniq','stg'])],fam:1+ri(S,5),duet:0,peak:1+ri(S,3)};
  }
  const id='m'+(++S.nx); return {id,title:pick(S,K.titleA)+' αρ. '+id.slice(1),genre,range:'m',diff:3,energy:3,mood:'ελπίδα',needs:['emo'],fam:2,duet:0,peak:3};
};
const goodGenre=(S,p)=>p.genres.find(g=>!(S.cfg.banGenres||[]).includes(g))||p.genres[0];
/* n προτάσεις για έναν ή δύο τραγουδιστές, ταξινομημένες κατά ταίριασμα */
K.songPool=function(S,ids,o){
  o=o||{}; let L=K.bankSongs(S).filter(s=>K.songOk(S,s)&&(o.duet?true:!s.duet));
  if(o.theme) { const t=L.filter(s=>K.themeFits(o.theme,s)); if(t.length>=6)L=t; }
  if(L.length<8){ const g=ids.map(i=>goodGenre(S,per(S,i))); for(let i=0;i<8;i++){const s=madeSong(S,g[i%g.length]);S.XS[s.id]=s;L.push(s);} }
  return L.map(s=>({s,f:ids.reduce((a,i)=>a+K.fitOf(per(S,i),s),0)/ids.length+(o.duet&&s.duet?.06:0)})).sort((a,b)=>b.f-a.f);
};
const KIND={safe:'Σίγουρο',bold:'Ρίσκο',crowd:'Το κοινό το λατρεύει',own:'Προσωπικό'};
K.SKIND=KIND;
K.songOptions=function(S,ids,o){
  const L=K.songPool(S,ids,o), p=per(S,ids[0]), out=[], add=(x,k)=>{if(x&&!out.some(y=>y.s===x.s.id))out.push({s:x.s.id,k});};
  add(pick(S,L.slice(0,4)),'safe');
  add(pick(S,L.filter(x=>x.s.diff>=4||x.s.fam<=2).slice(0,8)),'bold');
  add(pick(S,L.filter(x=>x.s.fam>=4&&!out.some(y=>y.s===x.s.id)).slice(0,8)),'crowd');
  for(let i=0;out.length<3&&i<L.length;i++)add(L[i],'safe');
  return out;
};
const useSong=K.useSong=(S,id)=>{S.usedSongs[id]=1;};
K.kindBonus=k=>k==='bold'?{fit:0,nerv:4,stg:14,emo:6}:k==='crowd'?{nerv:-2,stg:4}:k==='own'?{emo:7,nerv:4}:{nerv:-4};

/* ---------- θέματα βραδιάς ---------- */
K.THEMES=[
{k:'free',n:'Ελεύθερη επιλογή',g:null},{k:'taverna',n:'Λαϊκή βραδιά',g:['lai','nis','par']},{k:'disco',n:'Νύχτα στην πίστα',g:['ele','pop','soul']},{k:'stage',n:'Βραδιά μιούζικαλ',g:['mus','duo','lyr']},
{k:'loud',n:'Ενισχυτές στο τέρμα',g:['rock','hip','trap']},{k:'words',n:'Βραδιά για τον στίχο',g:['ent','bal','hip']},{k:'smoke',n:'Μετά τα μεσάνυχτα',g:['jazz','soul','bal']},{k:'sea',n:'Βραδιά με αλάτι',g:['nis','pop','par']},
{k:'tears',n:'Χαρτομάντιλα στην είσοδο',m:['πόνος','νοσταλγία']},{k:'joy',n:'Κανείς καθιστός',m:['χαρά','ελπίδα']},{k:'love',n:'Γράμματα που δεν στάλθηκαν',m:['έρωτας','πόνος']},{k:'new',n:'Τραγούδια που δεν ξέρει κανείς',f:1}];
K.themeOf=k=>K.THEMES.find(t=>t.k===k);
K.themeFits=(t,s)=>{t=typeof t==='string'?K.themeOf(t):t; return !t||(!t.g&&!t.m&&!t.f)?true:t.g?t.g.includes(s.genre):t.m?t.m.includes(s.mood):s.fam<=2;};

/* ---------- σκηνικό ---------- */
K.SETS=[
{k:'spot',n:'Ένας προβολέας',c:1,e:1,s:'Εκείνος ο κύκλος φως και τίποτα άλλο.'},{k:'piano',n:'Σαλόνι με πιάνο',c:2,e:2,s:'Ένα χαλί, ένα πιάνο, μια λάμπα.'},{k:'rain',n:'Βροχή από φως',c:3,e:2,s:'Χίλιες κλωστές που πέφτουν.'},{k:'city',n:'Πόλη τη νύχτα',c:3,e:3,s:'Παράθυρα που ανάβουν ένα ένα.'},
{k:'sea',n:'Μόλος και κύμα',c:3,e:3,s:'Σχοινιά, βάρκα, μπλε πάτωμα.'},{k:'neon',n:'Νέον και κάγκελα',c:4,e:4,s:'Ό,τι λάμπει, βουίζει.'},{k:'stairs',n:'Μεγάλη σκάλα',c:4,e:4,s:'Δεκαοκτώ σκαλιά. Προσοχή στο έβδομο.'},{k:'fire',n:'Φλόγες στο ρεφρέν',c:5,e:5,s:'Έχουμε άδεια. Σχεδόν.'},
{k:'garage',n:'Γκαράζ με ενισχυτές',c:3,e:4,s:'Μυρίζει βενζίνη και πρώτη πρόβα.'},{k:'kafeneio',n:'Καφενείο το σούρουπο',c:2,e:2,s:'Τρία τραπεζάκια και λάμπες στη σειρά.'},{k:'stars',n:'Ουρανός με άστρα',c:3,e:1,s:'Κρέμονται όλα από μια κλωστή.'},{k:'station',n:'Σταθμός τρένου',c:3,e:2,s:'Ένα ρολόι, ένα παγκάκι, καμία άφιξη.'},{k:'temple',n:'Κολόνες στο φεγγάρι',c:4,e:3,s:'Πέτρα, σκιά και μια πολύ παλιά ησυχία.'},{k:'disco',n:'Μπάλα με καθρεφτάκια',c:4,e:5,s:'Χίλιοι μικροί ήλιοι.'},
{k:'forest',n:'Δάσος με πυγολαμπίδες',c:3,e:2,s:'Ακούγεται ένας γκιώνης. Είναι του ηχολήπτη.'},{k:'theatre',n:'Παλιό θέατρο',c:4,e:3,s:'Κόκκινη κουρτίνα που έχει δει τα πάντα.'},{k:'snow',n:'Χιόνι στο χωριό',c:3,e:1,s:'Χαρτί. Αλλά κρυώνεις.'},{k:'market',n:'Λαϊκή αγορά',c:2,e:4,s:'Τέντες, καφάσια και ένα καρπούζι πρωταγωνιστής.'},{k:'space',n:'Διάστημα',c:5,e:4,s:'Ο πλανήτης γυρίζει. Ο τεχνικός από πίσω επίσης.'},{k:'loft',n:'Ταράτσα με μπουγάδα',c:2,e:3,s:'Σεντόνια, κεραίες, μισό φεγγάρι.'}];
K.LIGHTS=[{k:'gold',n:'Χρυσό',c:'#FFC93C'},{k:'pink',n:'Ροζ',c:'#FF4FA3'},{k:'violet',n:'Μοβ',c:'#7B5CFF'},{k:'ice',n:'Ψυχρό λευκό',c:'#CFE6FF'},{k:'red',n:'Κόκκινο',c:'#FF5A4D'}];
K.BANDS=[{k:'solo',n:'Μόνο πιάνο',c:0,e:1.5},{k:'full',n:'Πλήρης μπάντα',c:2,e:3.5},{k:'elec',n:'Ηλεκτρονικά',c:1,e:4}];
K.MOVES=[{k:'still',n:'Ακίνητη ερμηνεία',c:0},{k:'walk',n:'Βόλτα στη σκηνή',c:0},{k:'dance',n:'Χορογραφία',c:2}];
K.OUTFITS=[{k:'plain',n:'Τα δικά {tou} ρούχα',c:0},{k:'smart',n:'Καλοραμμένο',c:1},{k:'wow',n:'Εντυπωσιακό',c:3}];
K.BUDGET=9;
K.stageCost=o=>K.SETS.find(x=>x.k===o.set).c+K.BANDS.find(x=>x.k===o.band).c+K.MOVES.find(x=>x.k===o.move).c+K.OUTFITS.find(x=>x.k===o.fit).c;
/* τελευταία κουβέντα πριν βγει */
K.WORDS={calm:['Ανάσα. Εγώ είμαι ακριβώς απέναντι.','Μην κερδίσεις τίποτα. Απλώς τραγούδα.','Κοίτα εμένα, όχι τα φώτα.','Ό,τι και να γίνει, μετά πάμε για φαγητό.','Τρία λεπτά είναι. Έχεις περιμένει περισσότερο σε φανάρι.','Το ξέρεις το τραγούδι. Κι αυτό σε ξέρει.','Κλείσε τα μάτια στην πρώτη λέξη. Άνοιξέ τα όταν θες.','Δεν χρωστάς τίποτα σε κανέναν εκεί έξω.'],
fire:['Απόψε μη ζητήσεις άδεια από κανέναν.','Βγες και κάν’ τους να ξεχάσουν τους προηγούμενους.','Πάρε το ταβάνι μαζί σου.','Αν κρατήσεις κάτι για αύριο, θα το δω.','Τραγούδα σαν να σε έκοψαν χθες.','Κάποιος στο σπίτι πάει να αλλάξει κανάλι. Σταμάτησέ τον.','Σήκωσέ τους. Και τους τέσσερις.','Εκεί έξω δεν έχει φρένο. Σου το λέω με χαρά.'],
own:['Πες το σε εκείνο το ένα άτομο που ξέρουμε.','Θυμάσαι γιατί έκανες την αίτηση; Αυτό τραγούδα.','Τραγούδα το όπως την πρώτη φορά, πριν σε ακούσει κανείς.','Βάλε μέσα αυτό που μου είπες την Τρίτη.','Βγες και πες το όπως το λες όταν νομίζεις ότι δεν ακούμε.','Φέρε μαζί σου το σπίτι σου. Χωράει.','Κάποιος απόψε περιμένει να ακούσει ακριβώς εσένα.','Μην το πεις ωραία. Πες το αληθινά.']};
K.stagePrep=function(S,id,s,o){
  const p=per(S,id),P=S.P[id],r=Object.assign({},Z),why=[]; if(!o)return {prep:r,why,parts:[]};
  /* κάθε επιλογή δίνει ή παίρνει κάτι, και το ξέρουμε χωριστά */
  const parts=[], add=(el,l,fx)=>{const f=Object.assign({},Z);for(const k in fx){f[k]=k==='fit'?fx[k]:fx[k]*1.7;r[k]+=f[k];}parts.push([el,l,f]);};
  const set=K.SETS.find(x=>x.k===o.set)||K.SETS[0], d=Math.abs(set.e-s.energy);
  add('set',d<=1?'Το σκηνικό έδεσε με το τραγούδι':d>=3?'Το σκηνικό δεν ταίριαζε στο τραγούδι':'Το σκηνικό',{stg:d===0?14:d===1?8:d===2?0:-10}); why.push(d<=1?'Το σκηνικό δένει με το τραγούδι':d>=3?'Το σκηνικό τραβάει αλλού από το τραγούδι':'Το σκηνικό δεν ενοχλεί');
  if(o.band==='solo'){ if(s.energy<=2)add('band','Μόνο πιάνο σε ήσυχο τραγούδι',{emo:6}); else if(s.energy>=4)add('band','Έλειπε η μπάντα σε δυνατό τραγούδι',{stg:-6,emo:-2}); }
  if(o.band==='full') add('band',p.st.power<48?'Η μπάντα σκέπασε τη φωνή':'Πλήρης μπάντα',{tech:p.st.power<48?-3:2,stg:s.energy>=4?4:0});
  if(o.band==='elec'){ if(['ele','trap','hip','pop'].includes(s.genre))add('band','Τα ηλεκτρονικά ταίριαζαν στο είδος',{fit:1.5}); else if(['par','lyr','ent','jazz'].includes(s.genre))add('band','Τα ηλεκτρονικά δεν ταίριαζαν στο είδος',{fit:-1.5}); }
  if(o.move==='dance') add('move',s.energy>=4&&p.st.stg>=58&&p.st.power>=50?'Η χορογραφία βγήκε':p.st.power<50?'Η χορογραφία έκοψε την ανάσα':'Η χορογραφία δεν ταίριαζε',{stg:s.energy>=4?(p.st.stg>=58?10:2):-6,tech:p.st.power<50?-5:0});
  if(o.move==='still'){ if(s.energy<=2)add('move','Ακίνητη ερμηνεία σε ήσυχο τραγούδι',{emo:4}); else if(s.energy>=4)add('move','Έμεινε ακίνητ'+K.G.t(p.g,'ος|η|ο')+' σε δυνατό τραγούδι',{stg:-5}); }
  if(o.move==='walk') add('move','Κινήθηκε στη σκηνή',{stg:3});
  if(o.fit==='wow') add('fit','Εντυπωσιακά ρούχα',{stg:5,emo:p.want==='truth'||p.want==='free'?-3:0}); if(o.fit==='plain')add('fit','Ένιωθε άνετα με τα ρούχα',{nerv:-5}); if(o.fit==='smart')add('fit','Προσεγμένα ρούχα',{stg:2});
  if(o.word==='calm') add('word','Η κουβέντα σου έριξε το άγχος',{nerv:-(p.st.nerv>=55?12:5)});
  if(o.word==='fire'){ if(p.st.nerv<50)add('word','Η κουβέντα σου έβαλε φωτιά',{emo:5,stg:5}); else {add('word','Η κουβέντα σου έφερε άγχος',{nerv:8});why.push('Η φλόγα που ζήτησες έγινε άγχος');} }
  if(o.word==='own'){ if(P.trust>=58){add('word','Η προσωπική κουβέντα βρήκε στόχο',{emo:8});why.push('Η τελευταία κουβέντα βρήκε στόχο');}else{add('word','Δεν ήταν ώρα για προσωπική κουβέντα',{emo:-1,nerv:3});why.push('Δεν ήταν ακόμα ώρα για τόσο προσωπική κουβέντα');} }
  return {prep:r,why,parts};
};
K.autoStage=function(S,id,s,acoustic){
  const p=per(S,id),P=S.P[id],good=chance(S,.68);
  const byE=K.SETS.slice().sort((a,b)=>Math.abs(a.e-s.energy)-Math.abs(b.e-s.energy));
  const o={set:good?byE[ri(S,2)].k:pick(S,K.SETS).k,light:pick(S,K.LIGHTS).k,band:s.energy<=2?'solo':['ele','trap','hip'].includes(s.genre)?'elec':'full',move:s.energy>=4&&p.st.stg>=58&&p.st.power>=50?'dance':s.energy<=2?'still':'walk',fit:good?'smart':pick(S,K.OUTFITS).k,word:p.st.nerv>=55?'calm':P.trust>=60?'own':'fire'};
  if(!good)o.word=pick(S,['calm','fire','own']);
  if(acoustic){o.set='spot';o.band='solo';o.move='still';}
  while(K.stageCost(o)>K.BUDGET){ if(o.fit==='wow')o.fit='smart'; else if(o.move==='dance')o.move='walk'; else o.set='spot'; }
  return o;
};
const sumPrep=(...a)=>{const r=Object.assign({},Z);a.forEach(x=>{for(const k in r)r[k]+=(x&&x[k])||0;});return r;};
K.sumPrep=sumPrep;
/* μετά από κάθε εμφάνιση */
const after=K.after=function(S,id,pf,s){
  const P=S.P[id]; if(K.planAfter)K.planAfter(S,id,s); if(s&&s.fam>=4&&pf.total>=60)P.pop=clamp(P.pop+2.5,0,100); const h=P.hist.length?P.hist.reduce((a,x)=>a+x.v,0)/P.hist.length:60; /* το κοινό αγαπάει όποιον βελτιώνεται */ P.pop=clamp(P.pop+((pf.total-66)*.1+(pf.total-h)*.55)*(s&&s.fam<=2&&pf.total>h?1.3:1),0,100); P.scr=clamp(P.scr+5+(pf.total>70?5:0),0,100);
  P.hist.push({w:S.week,s:s?s.title:'',v:pf.total,g:s?s.genre:null}); P.dn=clamp((P.dn||0)-2,-40,40);
  /* κάθε σεζόν ο καθένας εξελίσσεται με δικό του ρυθμό, άσχετο από το πόσο καλός ήρθε */
  const g=P.grow||1, b=per(S,id).st; P.dt=clamp((P.dt||0)+g*2.6*clamp((106-b.tech)/40,.3,1.3),-40,40); P.de=clamp((P.de||0)+g*2.6*clamp((106-b.emo)/40,.3,1.3),-40,40); P.ds=clamp((P.ds||0)+g*1.6,-40,40);
  if(pf.total>=80&&P.t===0&&S.role==='judge') album(S,'star',F(S,'{^N} με το «'+(s?s.title:'')+'»: όλοι όρθιοι.',id),[id]);
};
K.showLine=(S,id,t)=>F(S,fresh(S,'sh'+K.band(t),K.showText[K.band(t)]),id);

/* ---------- πώς ακούει ένας κριτής ---------- */
K.tasteOf=function(S,j,p){
  const J=judge(S,j),t=J.taste; let g=.3; p.genres.forEach((x,i)=>{g=Math.max(g,(t.g[x]||.25)*(i?.85:1));});
  let sw=0,sv=0; for(const k in t.s){sw+=t.s[k];sv+=t.s[k]*p.st[k];}
  return clamp(g*55+(sv/sw)*.45,0,100);
};
K.quality=p=>p.st.tech*.34+p.st.emo*.3+p.st.uniq*.14+p.st.stg*.1+p.st.power*.12;
const free=K.free=(S,j)=>S.rec.phases[0].end-S.T[j].m.length;
const REL=(S,j,others)=>{ if(!others.length)return 50; return clamp(50-others.reduce((a,k)=>a+rel(S,S.T[j].judge,S.T[k].judge),0)/others.length*.5,0,100); };
/* 40% γούστο, 30% ποιότητα ως εκείνη τη στιγμή, 20% ανάγκη, 10% σχέσεις, ±8 τύχη */
K.judgeScore=function(S,j,p,sec,pressed,luck){
  const noise=(4-sec)*3.2, q=clamp(K.quality(p)+luck.n*noise,0,100), f=free(S,j), left=Math.max(1,S.pool.length+1);
  const need=clamp(40+f/left*90,0,100);
  return .4*K.tasteOf(S,j,p)+.3*q+.2*need+.1*REL(S,j,pressed)+luck.l;
};
K.threshold=function(S,j){
  const f=free(S,j), left=S.pool.length+1; let t=68; const r=f/left; /* όσο αδειάζουν οι ακροάσεις, το κατώφλι πέφτει */
  t-=clamp((r-.2)*46,-9,34); const k=judge(S,j).flawKey;
  if(k==='early')t-=3; if(k==='joy'||k==='mother')t-=1.5; if(k==='snob')t+=1.5;
  return t;
};
K.voiceSegs=function(S,p,sg){
  const lv=(k)=>{const v=p.st[k]; return k==='nerv'?(v<42?0:v<64?1:2):(v<52?0:v<70?1:2);};
  const has=(key,a)=>(S.used[key]||[]).length<a.length, used=[];
  /* αν τελείωσαν οι φράσεις για ένα στοιχείο, λέει την αλήθεια για κάποιο άλλο */
  const line=(k)=>{const o=[k,'agil','warm','power','tech','emo','uniq','hi','nerv'].filter(x=>!used.includes(x)); const q=o.find(x=>has('v'+x+lv(x),K.voiceText[x][lv(x)]))||k; used.push(q); return fresh(S,'v'+q+lv(q),K.voiceText[q][lv(q)]);};
  const timb=()=>has('vt'+p.timbre,K.voiceText.timbre[p.timbre])?fresh(S,'vt'+p.timbre,K.voiceText.timbre[p.timbre]):line('warm');
  const third=sg.energy>=4?'power':sg.needs.includes('agil')||['lai','nis','soul','jazz','hip'].includes(sg.genre)?'agil':'warm';
  /* τρεις στιγμές, μία φράση η καθεμία: χροιά, αλήθεια, κορύφωση */
  return [timb(),line(chance(S,.6)?'emo':'uniq'),line(chance(S,.5)?'tech':chance(S,.5)?'hi':third)].map(t=>({t}));
};
/* ---------- έναρξη σεζόν ---------- */
K.newP=(p)=>({grow:1,t:-1,st:'pool',pop:Math.round(18+K.h01(p.id,'pop')*42),scr:10,trust:50,dt:0,de:0,ds:0,dn:0,fix:0,hist:[]});
K.newSeason=function(cfg,career,seed){
  cfg=JSON.parse(JSON.stringify(cfg));
  const S={v:K.VERSION,seed:seed>>>0,rs:seed|0,cfg,role:cfg.role||'judge',season:career?career.season+1:1,week:0,q:[],pend:null,P:{},X:{},XS:{},J:{},M:{},T:[],rel:{},used:{},usedSongs:{},news:[],album:[],outs:[],nx:0,fame:career?career.fame:50,chan:career?career.chan:50,rating:career?career.rating:24,ratings:[],career:career||null,tw:{},on:{},fu:[],evUsed:{},truce:{},stats:{turns:0,wins:0,steals:0,stolen:0,blocks:0},guide:{},done:false};
  (cfg.customPeople||[]).forEach(p=>{S.X[p.id]=K.finishCustom(JSON.parse(JSON.stringify(p)));});
  (cfg.customJudges||[]).forEach(j=>{S.J[j.id]=j;}); (cfg.customMentors||[]).forEach(m=>{S.M[m.id]=m;});
  /* ανατροπές που είναι στο «τυχαία» αποφασίζονται τώρα, μόνο όσες χωράνε */
  const tw=cfg.twists; let mode=cfg.twistMode;
  const val=k=>mode==='none'?(k==='block'||k==='steal'?(tw[k]==='no'?'no':'yes'):'no'):mode==='rand'?(k==='block'||k==='steal'?'yes':'rand'):tw[k];
  let rand=0; const chosen=[];
  shuffle(S,K.TWISTS.filter(t=>val(t.k)==='rand')).forEach(t=>{ if(rand<4&&chance(S,.55)){rand++;chosen.push(t.k);} });
  if(mode!=='rand'&&mode!=='none'&&!rand&&K.TWISTS.some(t=>val(t.k)==='rand'&&t.k!=='steal'&&t.k!=='block')) {const L=K.TWISTS.filter(t=>val(t.k)==='rand'&&t.k!=='steal'&&t.k!=='block');chosen.push(pick(S,L).k);}
  K.TWISTS.forEach(t=>{S.on[t.k]=val(t.k)==='yes'||chosen.includes(t.k);});
  const c2=Object.assign({},cfg,{twistMode:'pick',twists:Object.assign({},tw,{steal:S.on.steal?'yes':'no',golden:S.on.golden?'yes':'no'})});
  let rec=K.buildRecipe(c2); if(!rec.ok&&!S.on.steal){S.on.steal=true;c2.twists.steal='yes';rec=K.buildRecipe(c2);}
  if(!rec.ok&&S.on.golden){S.on.golden=false;c2.twists.golden='no';rec=K.buildRecipe(c2);}
  if(!rec.ok) throw new Error('Η συνταγή δεν κλείνει: '+rec.errors.join(' '));
  S.rec=rec; S.weeks=[]; rec.phases.forEach((ph,pi)=>{for(let i=0;i<ph.weeks;i++)S.weeks.push({type:ph.type,pi,wi:i,n:ph.weeks});});
  /* σχέσεις κριτών */
  K.relBase.forEach(([a,b,v])=>{S.rel[relKey(a,b)]=v;}); if(career&&career.rel)Object.assign(S.rel,career.rel);
  /* καρέκλες */
  let js=cfg.judgeMode==='draw'?shuffle(S,K.allJudges(S).filter(x=>x!==cfg.me)).slice(0,3):cfg.judges.slice(0,3);
  const four=S.role==='judge'?[cfg.me].concat(js):(cfg.judgeMode==='draw'?shuffle(S,K.allJudges(S)).slice(0,4):[cfg.me].concat(js));
  const mm=cfg.mentorMode; let ms=shuffle(S,K.allMentors(S)); if(mm!=='draw'&&cfg.mentor&&S.role==='judge')ms=[cfg.mentor].concat(ms.filter(x=>x!==cfg.mentor));
  for(let j=0;j<4;j++) S.T.push({judge:four[j],mentor:mm==='none'?null:ms[j],m:[],blocks:S.on.block?cfg.blocks:0,golden:!!S.on.golden,steals:0,won:0});
  /* ποιοι θα έρθουν */
  const need=Math.min(K.poolNeed(cfg.size),K.people.length+Object.keys(S.X).length); let ids=(cfg.people||[]).filter(id=>per(S,id)).slice(0,Math.max(need,(cfg.people||[]).length));
  const all=K.people.map(p=>p.id).concat(Object.keys(S.X)), seen=(career&&career.seen)||{};
  Object.keys(S.X).forEach(id=>{ if(!ids.includes(id)&&S.X[id].always)ids.push(id); });
  const w=all.filter(id=>!ids.includes(id)).map(id=>[R(S)*(seen[id]?.45:1),id]).sort((a,b)=>b[0]-a[0]).map(x=>x[1]);
  /* δύο με το ίδιο μικρό όνομα δεν έρχονται στην ίδια σεζόν, όσο φτάνουν οι υπόλοιποι */
  const nmK=id=>{const p=per(S,id);return p.n||p.name;}, has={}; ids.forEach(i=>{has[nmK(i)]=1;}); const spare=[];
  while(ids.length<need&&w.length){ const x=w.shift(); if(has[nmK(x)]){spare.push(x);continue;} has[nmK(x)]=1; ids.push(x); } while(ids.length<need&&spare.length) ids.push(spare.shift());
  if(S.role==='voice'&&!ids.includes(cfg.voice)) ids[0]=cfg.voice;
  ids=[...new Set(ids)];
  S.pool=shuffle(S,ids); S.pool.forEach(id=>{const p=per(S,id);S.P[id]=K.newP(p); S.P[id].grow=Math.round((.1+R(S)*R(S)*2.6)*100)/100; if(seen[id])S.P[id].back=1;});
  if(S.on.mystery){ const m=pick(S,K.mysteries), at=2+ri(S,Math.max(1,Math.floor(S.pool.length*.6))); const old=S.pool.findIndex((x,i)=>i>=at&&!(cfg.people||[]).includes(x)&&!(S.X[x])); const k=old<0?at:old; delete S.P[S.pool[k]]; S.pool[k]=m.id; S.P[m.id]=K.newP(m); }
  if(S.role==='voice'){ S.me=cfg.voice; const i=S.pool.indexOf(S.me); S.pool.splice(i,1); S.pool.splice(Math.min(S.pool.length,3+ri(S,4)),0,S.me); }
  S.poolN=S.pool.length;
  K.planTwists(S);
  S.q=[{t:'intro'},{t:'week',i:0}];
  K.run(S); return S;
};
K.allJudges=S=>K.judges.map(j=>j.id).concat(Object.keys((S&&S.J)||{}));
K.allMentors=S=>K.mentors.map(j=>j.id).concat(Object.keys((S&&S.M)||{}));
/* πότε μπαίνει κάθε ανατροπή */
K.planTwists=function(S){
  S.tw={}; S.twOff=[]; const W=S.weeks, idx=t=>W.map((w,i)=>i).filter(i=>t(W[i],i)), has=(i,k)=>(S.tw[i]||[]).includes(k), load=i=>(S.tw[i]||[]).length;
  const live=idx(w=>w.type==='live'), firstMid=W.findIndex(w=>w.type!=='blind'), lastW=W.length-1, L=S.rec.phases.find(p=>p.type==='live');
  const legal={
    duo:()=>[firstMid], second:()=>[live[0]], judgeDuet:()=>live, acoustic:()=>live, public:()=>live,
    double:()=>live.length>1&&L.total-S.rec.F>=live.length+1?live.slice(0,-1).filter(i=>!has(i,'nobody')):[],
    nobody:()=>live.slice(0,-1).filter(i=>!has(i,'double')), immune:()=>live.slice(0,-1),
    guest:()=>idx((w,i)=>i>0&&i<lastW), quit:()=>idx((w,i)=>i>0&&i<lastW&&w.type!=='blind')
  };
  ['duo','second','nobody','double','immune','judgeDuet','acoustic','public','quit','guest'].forEach(k=>{
    if(!S.on[k])return; const c=legal[k](); if(!c.length){S.twOff.push(k);S.on[k]=false;return;}
    const mn=Math.min(...c.map(load)), i=pick(S,c.filter(x=>load(x)===mn)); (S.tw[i]=S.tw[i]||[]).push(k);
  });
};
/* ---------- βρόχος ---------- */
/* ---- προσπέραση: εβδομάδα, φάση ή προετοιμασία. Οι επιλογές γίνονται μόνες τους και μετά βγαίνει σύνοψη ---- */
K.PREP=['bsong','lyrics','reh','song','hours','stage','jduet','own','direct','note','vreh'];
const STOP=['crown','seasonEnd','vEnd','vOut','skipSum'];
const mineIds=S=>S.role==='judge'?S.T[0].m.slice():[];
K.skip=function(S,scope,rnd){
  if(!S.pend||STOP.includes(S.pend.type)) return S;
  const w=S.weeks[S.week]; S.skip={scope,rnd:rnd?1:0,w:S.week,pi:w.pi,type:w.type,team:mineIds(S),list:[]};
  skipStep(S,true); while(S.skip&&S.pend) skipStep(S); return K.run(S);
};
const skipStep=function(S,first){
  const k=S.skip,p=S.pend,t=p.type;
  const out=STOP.includes(t)||(k.scope==='prep'?!K.PREP.includes(t):k.scope==='week'?S.week!==k.w:S.weeks[S.week].pi!==k.pi);
  if(!out||first){ if(p.list&&t==='msg')p.list.forEach(x=>{if(x.id&&(k.team.includes(x.id)||(S.role==='judge'?S.T[0].m.includes(x.id):x.id===S.me)))k.list.push({t:x.t,id:x.id});}); if(t==='teams')k.teams=p.rows.map(r=>({j:r.j,rank:r.rank,avg:r.avg,out:r.out})); const a=K.auto(S); S.pend=null; A[t](S,p,a); return; }
  S.skip=null; if(k.scope==='prep') return;
  const now=mineIds(S); front(S,{t:'ask',p});
  S.pend={type:'skipSum',scope:k.scope,rnd:k.rnd,ph:k.type,w:k.w,to:S.week,team:now,came:now.filter(i=>!k.team.includes(i)),left:k.team.filter(i=>!now.includes(i)),list:k.list.slice(-8),teams:k.teams||null};
};
A.skipSum=()=>{};
K.run=function(S){
  let guard=0;
  while(!S.pend&&S.q.length){ if(++guard>20000) throw new Error('Κόλλησε η σεζόν'); const t=S.q.shift(); if(!H[t.t]) throw new Error('Άγνωστη εργασία '+t.t); H[t.t](S,t);
    /* αφού αποκλειστεί η φωνή, η υπόλοιπη σεζόν τρέχει μόνη της ως τον νικητή */
    if(S.fast&&S.pend&&S.pend.type!=='vEnd'&&S.pend.type!=='vOut'){const p=S.pend,a=K.auto(S);S.pend=null;A[p.type](S,p,a);}
    else while(S.skip&&S.pend) skipStep(S); }
  return S;
};
K.answer=function(S,choice){ const p=S.pend; if(!p)return S; S.pend=null; if(!A[p.type]) throw new Error('Άγνωστη απάντηση '+p.type); A[p.type](S,p,choice||{}); return K.run(S); };

const presenter=S=>S.cfg.presenter&&S.cfg.presenter.name?S.cfg.presenter:{name:'Ηλέκτρα Βραδυνού',n:'Ηλέκτρα',g:'f',look:{skin:1,hair:'bob',hc:'#B3261E',top:'#FFC93C',ear:1,lip:'#D6336C',age:44}};
K.presenter=presenter;
H.intro=function(S){
  const r=S.rec, js=S.T.map((t,j)=>judge(S,j)), off=S.twOff.map(k=>'«'+K.twist(k).n+'»');
  const tx=[ 'Τέσσερις καρέκλες, '+(S.poolN)+' φωνές, '+S.weeks.length+' εβδομάδες. Στο τέλος μένει μία.', (S.role==='judge'?'Δίπλα σου: ':'Στις καρέκλες: ')+js.slice(S.role==='judge'?1:0).map(j=>K.G.N(j.n,j.g)).join(', ').replace(/, ([^,]*)$/,' και $1')+'.' ];
  if(off.length) tx.push((off.length>1?'Οι ανατροπές ':'Η ανατροπή ')+off.join(', ')+(off.length>1?' δεν χώρεσαν':' δεν χώρεσε')+' σε αυτή τη σεζόν, επειδή χρειάζονται περισσότερες βραδιές live.');
  if(S.season>1&&S.role==='judge') tx.push('Σεζόν '+S.season+'. Σε ξέρουν πια. Αυτό έχει δύο όψεις.');
  ask(S,{type:'msg',art:'studio',big:'Σεζόν '+S.season,title:'Καλησπέρα και καλώς ήρθατε!',from:presenter(S),lines:tx});
};
H.week=function(S,t){
  const i=t.i; if(i>=S.weeks.length){front(S,{t:'end'});return;}
  S.week=i; const w=S.weeks[i], ph=S.rec.phases[w.pi], q=[]; S.sum=[]; S.night=[]; S.audC=null; S.skipReel=false;
  if(w.wi===0&&w.type!=='blind'&&i>0){ q.push({t:'judgeSwap'},{t:'mentorSwap'}); }
  if((S.tw[i]||[]).includes('second')) q.push({t:'tw_second'});
  q.push({t:'weekStart'}); if(w.type!=='blind') q.push({t:'plans'});
  (S.tw[i]||[]).forEach(k=>{ if(['duo','guest','quit'].includes(k)) q.push({t:'tw_'+k}); });
  const ev=(slot)=>{ if(S.role==='voice'){q.push({t:'vevent',slot});return;} const p=S.cfg.drama==='mild'?.55:S.cfg.drama==='hard'?1:.85; if(chance(S,p))q.push({t:'event',slot}); };
  if(w.type==='blind'){
    if(i>0) ev('any');
    const left=S.pool.length, n=Math.ceil(left/(w.n-w.wi)); for(let k=0;k<n;k++) q.push({t:'aud'});
    if(w.wi===w.n-1) q.push({t:'blindEnd'});
  } else if(w.type==='battle'||w.type==='knock'){
    if(w.wi===0) q.push({t:'form'});
    ev('int'); q.push({t:'duels'}); if(chance(S,.6)) ev('party');
    if(w.wi===w.n-1) q.push({t:'duelEnd'});
  } else if(w.type==='playoffs'){
    if(w.wi===0) q.push({t:'poStart'});
    ev('int'); q.push({t:'po'},{t:'teamNight'});
  } else if(w.type==='cross'){
    if(w.wi===0) q.push({t:'crossStart'});
    ev('int'); q.push({t:'crossWeek'}); if(w.wi===w.n-1) q.push({t:'crossEnd'}); q.push({t:'teamNight'});
  } else if(w.type==='live'){
    q.push({t:'liveStart'}); ev('int'); q.push({t:'livePrep'}); ev('party'); ev('reh'); q.push({t:'liveShow'},{t:'teamNight'});
  } else if(w.type==='final'){ q.push({t:'liveStart'}); ev('int'); q.push({t:'finalPrep'},{t:'final'}); }
  q.push({t:'weekEnd'},{t:'week',i:i+1});
  front(S,...q);
};
H.weekStart=function(S){
  const w=S.weeks[S.week], ph=S.rec.phases[w.pi], T=S.T; let l=[];
  if(w.wi===0){ l.push(K.PHASE[w.type].s);
    if(w.type==='blind') l.push('Κάθε ομάδα θέλει '+ph.end+' φωνές.'+(S.on.block&&S.T[0].blocks&&S.role==='judge'?' Έχεις '+(S.T[0].blocks===1?'1 μπλόκο':S.T[0].blocks+' μπλόκα')+' για όλη τη σεζόν.':'')+(S.on.golden&&S.role==='judge'?' Έχεις και ένα Χρυσό Κουμπί.':''));
    if(w.type==='battle'||w.type==='knock') l.push('Από '+ph.start+' ανά ομάδα μένουν '+ph.end+'.'+(S.role!=='judge'?'':ph.saves?' Μπορείς να σώσεις '+(ph.saves===1?'έναν δικό σου':ph.saves+' δικούς σου')+'.':'')+(S.role==='judge'&&ph.steals?' Μπορείς να κλέψεις '+(ph.steals===1?'έναν':ph.steals)+' από άλλον.':''));
    if(w.type==='playoffs'||w.type==='cross') l.push('Από '+ph.start+' ανά ομάδα μένουν '+ph.end+'.');
  }
  if(w.type==='live'){ const e=K.planNight(S), n=K.alive(S).length; l.push('Στη σκηνή ανεβαίνουν '+n+'. Απόψε φεύγ'+(e===1?'ει 1':'ουν '+e)+'.'); }
  if(!l.length) l.push(w.type==='blind'?'Μένουν '+S.pool.length+' φωνές να ακουστούν.':'Συνεχίζουμε.');
  const semi=w.type==='live'&&S.cfg.preset==='greek'&&w.wi===w.n-1;
  ask(S,{type:'msg',art:'week',big:'Εβδομάδα '+(S.week+1),title:semi?'Ημιτελικός':K.PHASE[w.type].n,from:presenter(S),lines:l,phase:w.type,first:w.wi===0});
};
H.weekEnd=function(S){
  const w=S.weeks[S.week], best=S.bestW||55; S.bestW=0;
  S.rating=clamp(S.rating+(best-62)*.06+(S.fame-50)*.012+(w.type==='final'?4:w.type==='live'?.8:0)+rr(S,-1,1),8,62); S.ratings.push(Math.round(S.rating*10)/10);
  S.chan=clamp(S.chan+(S.rating>26?.8:-.8),0,100);
  if(S.audC){ const o=[1,2,3].filter(j=>S.audC[j]); if(o.length) S.sum.push({t:'Όσο δεν κοιτούσες, γέμιζαν και οι άλλες ομάδες: '+o.map(j=>K.G.N(judge(S,j).n,judge(S,j).g)+' +'+S.audC[j]).join(', ')+'.'}); }
  if(S.sum&&S.sum.length) say(S,{art:'week',title:'Τι άλλο έγινε αυτή την εβδομάδα',list:S.sum,rating:S.rating});
};
K.alive=S=>[].concat(...S.T.map(t=>t.m));
const teamOf=K.teamOf=(S,id)=>S.T.findIndex(t=>t.m.includes(id));
const join=K.join=(S,id,j)=>{ if(S.weeks[S.week]&&S.weeks[S.week].type==='blind'&&S.role==='judge'&&j===0&&K.fills)S.lastFill={id,l:K.fills(S,id).map(x=>x.t)}; S.T[j].m.push(id);const P=S.P[id];P.t=j;P.st='in';S.outs=S.outs.filter(x=>x!==id);};
const drop=K.drop=(S,id,how)=>{const j=teamOf(S,id);if(j>=0)S.T[j].m=S.T[j].m.filter(x=>x!==id);const P=S.P[id];P.st='out';P.from=j;P.out={w:S.week,type:S.weeks[S.week].type,how};P.t=-1;if(!S.outs.includes(id))S.outs.push(id);
  if(P.promise&&j===0){P.promise=0;S.fame=clamp(S.fame-4,0,100);S.sum&&S.sum.push({t:F(S,'Είχες υποσχεθεί {S} ότι θα φτάσετε μαζί στα live. Το είπε στην κάμερα. Το κοινό το κράτησε.',id),id,bad:1});}};
const best=(S,v)=>{S.bestW=Math.max(S.bestW||0,v);};

/* ---------- τυφλές ακροάσεις ---------- */
H.aud=function(S){
  if(!S.pool.length) return;
  if(S.T.every((t,j)=>free(S,j)<=0)){ if(S.pool.length){const n=S.pool.length;S.pool.forEach(id=>{S.P[id].st='late';});S.late=(S.late||[]).concat(S.pool);S.pool=[];S.sum.push({t:'Οι ομάδες γέμισαν. '+n+(n>1?' φωνές δεν πρόλαβαν':' φωνή δεν πρόλαβε')+' να ανέβει. Μένουν στην εφεδρεία.'});} return; }
  if(human(S,0)&&(!S.fw||S.fw.w!==S.week)) S.fw={w:S.week,ids:pickFeat(S)};
  let id=S.pool.shift(), sp=null;
  if(human(S,0)&&free(S,0)>0&&!(S.skip&&S.skip.rnd)&&S.fw.ids.includes(id)){const z=K.special(S,id);if(z.id!==id)S.fw.ids.push(z.id);id=z.id;sp=z.sp||null;}
  const p=per(S,id);
  let s=madeSong(S,goodGenre(S,p)); S.XS[s.id]=s;
  /* οι κριτές του υπολογιστή ακούν κομμάτι κομμάτι */
  const ai=[], pressed=[]; const lk={}; for(let j=0;j<4;j++) lk[j]={n:R(S)*2-1,l:rr(S,-8,8)};
  for(let sec=1;sec<=4;sec++) for(const j of shuffle(S,[0,1,2,3])){
    if(human(S,j)||free(S,j)<=0||pressed.includes(j)) continue;
    const fk=judge(S,j).flawKey, sc=K.judgeScore(S,j,p,sec,pressed,lk[j])+(fk==='last'&&sec===4?3:0), th=K.threshold(S,j)+(4-sec)*(fk==='early'?1:fk==='last'?6:3.2);
    if(sc>th){pressed.push(j);ai.push({j,t:Math.round(((sec-1)+.25+R(S)*.65)*250)/1000,gold:S.T[j].golden&&sec===4&&sc>th+17&&p.tier>=4&&S.pool.length<S.poolN*.9});}
  }
  ai.forEach(a=>{a.t=clamp(a.t,.05,.98);});
  if(sp==='late') ai.forEach(a=>{a.t=.55+a.t*.4;});
  const cur={id,song:s.id,sp,ai,n:S.poolN-S.pool.length,left:S.pool.length};
  if(S.role==='voice'&&id===S.me){ front(S,{t:'vaud',cur}); return; }
  if(!human(S,0)||free(S,0)<=0){ K.resolveAud(S,cur,{}); return; }
  const rnd=S.skip&&S.skip.rnd;
  if(rnd||!S.fw.ids.includes(id)){ /* δεν παίζεται με το χέρι: ο βοηθός σου πατάει μόνο όταν περισσεύουν θέσεις */
    cur.auto=1; let on=false; const left=S.pool.length+1;
    if(rnd) on=chance(S,clamp(free(S,0)/left*1.7,.08,.95));
    else if(free(S,0)>Math.ceil(Math.max(0,audN(S)-(S.feat||0))*.5)) on=K.judgeScore(S,0,p,4,ai.map(x=>x.j),{n:0,l:rr(S,-8,8)})>K.threshold(S,0)+2;
    K.resolveAud(S,cur,on?{press:true,t:.35+R(S)*.5}:{}); return; }
  S.feat=(S.feat||0)+1;
  /* η κόντρα: κανείς δεν πατάει πριν ακουστεί κάτι, και μερικές φορές κάποιος κάνει μπλόφα */
  ai.forEach(a=>{a.t=Math.round((sp==='late'?a.t:.3+a.t*.66)*1000)/1000;});
  const idle=[1,2,3].filter(j=>free(S,j)>0&&!pressed.includes(j));
  if(idle.length&&chance(S,ai.length?.3:.65)) cur.bluff={j:pick(S,idle),t:Math.round((.35+R(S)*.5)*1000)/1000};
  cur.type='audition'; cur.segs=K.voiceSegs(S,p,s); ask(S,cur);
};
const audN=S=>S.cfg.auds||K.AUDS;
/* ποιες φωνές της εβδομάδας αξίζει να ακούσεις ο ίδιος: κυρίως οι πιο δυνατές, και μερικές παγίδες */
const pickFeat=function(S){
  const w=S.weeks[S.week], n=S.q.filter(t=>t.t==='aud').length+1, ids=S.pool.slice(0,n), k=audN(S)>=999?n:Math.max(0,Math.ceil((audN(S)-(S.feat||0))/(w.n-w.wi)));
  if(k>=n) return ids; const v=ids.map(id=>{const p=per(S,id);return [.6*K.quality(p)+.4*K.tasteOf(S,0,p)+rr(S,-5,5),id];}).sort((a,b)=>b[0]-a[0]).map(x=>x[1]);
  const top=v.splice(0,Math.ceil(k*.65)), rest=shuffle(S,v).slice(0,k-top.length), my=K.mysteries.map(m=>m.id);
  return top.concat(rest,ids.filter(i=>my.includes(i)&&!top.includes(i)&&!rest.includes(i)));
};
/* πόσο καλή ήταν τελικά η φωνή, σε σχέση με όλες: 2 διαμάντι, 1 δουλεύεται, 0 αδύναμη */
let cuts=null;
K.grade=function(p){ if(!cuts){const q=K.people.map(K.quality).sort((a,b)=>b-a);cuts=[q[Math.floor(q.length*.17)],q[Math.floor(q.length*.6)]];} const q=K.quality(p); return q>=cuts[0]?2:q>=cuts[1]?1:0; };
A.audition=function(S,c,a){ K.resolveAud(S,c,a); };
const blockAI=function(S,c,on,p){
  /* ένας κριτής μπλοκάρει τον πιο επικίνδυνο αντίπαλο, αν η φωνή το αξίζει */
  const bl={}; if(!S.on.block) return bl;
  for(const x of on){ if(human(S,x.j)||S.T[x.j].blocks<=0||on.length<2) continue;
    const w=K.quality(p)+K.tasteOf(S,x.j,p); if(w<142||!chance(S,.4)) continue;
    const c2=on.filter(y=>y.j!==x.j&&!bl[y.j]&&!(human(S,y.j)&&S.truce[S.T[x.j].judge])); if(!c2.length) continue;
    const v=c2.map(y=>[K.tasteOf(S,y.j,p)-rel(S,S.T[x.j].judge,S.T[y.j].judge)*.3+(y.t<.5?6:0),y.j]).sort((a,b)=>b[0]-a[0])[0][1];
    if(!Object.values(bl).includes(x.j)){ bl[v]=x.j; S.T[x.j].blocks--; }
  } return bl;
};
K.resolveAud=function(S,c,a){
  const id=c.id,p=per(S,id),P=S.P[id]; let on=c.ai.map(x=>({j:x.j,t:x.t,gold:x.gold}));
  if(a.press&&free(S,0)>0&&human(S,0)) on.push({j:0,t:a.t||.6,gold:a.gold&&S.T[0].golden});
  on.sort((x,y)=>x.t-y.t); const res={id,song:c.song,on:on.map(x=>x.j),blocked:{}}; P.aud=1;
  if(human(S,0)&&!c.auto)S.stats.heard=(S.stats.heard||0)+1;
  if(on.some(x=>x.j===0)&&human(S,0)&&!c.auto) S.stats.turns++;
  const g=on.find(x=>x.gold);
  if(g){ S.T[g.j].golden=false; P.golden=true; P.pop=clamp(P.pop+14,0,100); P.trust+=8; join(S,id,g.j); res.gold=g.j; res.to=g.j; return finishAud(S,c,res); }
  let bl=blockAI(S,c,on,p);
  if(a.block!==undefined&&a.block!==null&&S.T[0].blocks>0&&on.some(x=>x.j===a.block)&&on.some(x=>x.j===0)&&bl[a.block]===undefined){ bl[a.block]=0; S.T[0].blocks--; S.stats.blocks++; delete bl[0]; }
  for(const v in bl){ addRel(S,S.T[v].judge,S.T[bl[v]].judge,-18); if(+v===0&&human(S,0)) S.lastBlock={by:S.T[bl[v]].judge,w:S.week}; }
  res.blocked=bl; const can=on.filter(x=>bl[x.j]===undefined);
  if(!can.length){ drop(S,id,'blind'); P.st='out'; P.from=-1; res.to=-1; return finishAud(S,c,res); }
  if(can.length===1){ join(S,id,can[0].j); res.to=can[0].j; if(can[0].j===0)P.trust+=6; return finishAud(S,c,res); }
  if(can.some(x=>x.j===0)&&human(S,0)&&!c.auto){ ask(S,K.armPitch(S,Object.assign(K.mkPitch(S,id,can.map(x=>x.j)),{res,can,cur:c}),can)); return; }
  K.choose(S,c,res,can,c.auto?5:0);
};
const finishAud=K.finishAud=function(S,c,res){
  if(res.to===0&&S.lastFill&&S.lastFill.id===res.id)res.fills=S.lastFill.l;
  const id=res.id, p=per(S,id), P=S.P[id], fam=p.famous&&!P.rev;
  if(fam){P.rev=1;P.pop=clamp(P.pop+22,0,100);P.scr+=20;S.rating+=1.2;}
  if(human(S,0)&&res.to===0&&res.fills){ P.trust=clamp(P.trust+6*Math.min(1,res.fills.length),0,100); P.pop=clamp(P.pop+3*res.fills.length,0,100); }
  if(S.role==='judge'&&c.segs){ if(c.sp)res.sp=c.sp;
    const mine=res.on.includes(0), g=res.grade=K.grade(p); S.ear=S.ear||{n:0,ok:0};
    if(g!==1){S.ear.n++; if(mine===(g===2))S.ear.ok++;} res.ear=[S.ear.ok,S.ear.n];
    if(res.to!==0) (S.passed=S.passed||{})[id]={w:S.week,how:mine?'lost':'no'};
    front(S,Object.assign({t:'audRes'},res)); }
  else if(S.role==='judge'&&res.to===0) S.sum.push({t:F(S,'{^N} ήρθε στην ομάδα σου.',id),id});
  else if(S.role==='judge'&&res.to>0){ S.audC=S.audC||{}; S.audC[res.to]=(S.audC[res.to]||0)+1; }
  if(res.gold===0&&human(S,0)) album(S,'gold',F(S,'Το Χρυσό σου Κουμπί πήγε {S}.',id),[id]);
  if(S.onAud) S.onAud(res);
};
H.audRes=(S,t)=>ask(S,Object.assign({},t,{type:'audRes'}));
A.audRes=()=>{};
/* επιλογή της φωνής ανάμεσα στους κριτές που γύρισαν */
K.choiceRows=function(S,id,can,pers){
  const p=per(S,id), ord=can.slice().sort((a,b)=>a.t-b.t).map(x=>x.j); return can.map(x=>{const J=judge(S,x.j), g=Math.max(...p.genres.map((y,i)=>(J.taste.g[y]||.25)*(i?.8:1)));
    const r=[['Ταιριάζει το είδος',g*30],['Πόσο νωρίς γύρισε',(1-x.t)*6],['Σειρά: '+['γύρισε πρώτα','δεύτερη καρέκλα','τρίτη καρέκλα','τελευταία καρέκλα'][ord.indexOf(x.j)],[9,2,-2,-5][ord.indexOf(x.j)]],['Τι του είπε',human(S,x.j)?pers:3+R(S)*9],['Θέσεις και χώρος στην ομάδα',free(S,x.j)/S.rec.phases[0].end*6]];
    if(human(S,x.j)) r.push(['Τι λέει ο κόσμος για σένα',(S.fame-50)*.12]); if(S.P[id].back&&human(S,x.j)&&S.career&&S.career.seen[id]==='no') r.push(['Τον είχες απορρίψει παλιά',-8]);
    r.push(['Ένστικτο',rr(S,-4,4)]); return {j:x.j,r,v:r.reduce((a,b)=>a+b[1],0)};}).sort((a,b)=>b.v-a.v);
};
K.choose=function(S,c,res,can,pers,ready){
  const rows=ready||K.choiceRows(S,res.id,can,pers); const to=rows[0].j; join(S,res.id,to); res.to=to; res.rows=rows.map(r=>({j:r.j,v:Math.round(r.v),r:r.r.map(x=>[x[0],Math.round(x[1]*10)/10])}));
  if(to===0&&human(S,0)) S.P[res.id].trust=clamp(S.P[res.id].trust+4+pers*.4,0,100);
  finishAud(S,c,res);
};
K.mkPitch=function(S,id,js){
  const p=per(S,id), L=K.pitch; let good=K.wantLine[p.want];
  const left=k=>(S.used['p'+k]||[]).length<L[k].length, any=Object.keys(L).filter(k=>k!==good[0]&&!good[1].includes(k)), ok=any.filter(left); let bad=left(good[2])||ok.length<2?good[2]:pick(S,ok); const mids=(ok.length?ok:any).filter(k=>k!==bad&&k!==good[2]), mid=pick(S,mids.length?mids:any.filter(k=>k!==bad)); if(!left(good[0])){const g=good[1].find(left);if(g&&g!==mid&&g!==bad)good=[g,good[1],good[2]];}
  const o=shuffle(S,[[good[0],12],[mid,4],[bad,-7]]).map(([k,v])=>({k,v,t:fresh(S,'p'+k,L[k])}));
  return {type:'pitch',id,js,opts:o,mood:pick(S,['doubt','moved','laugh']),step:1};
};
A.pitch=function(S,p,a){
  /* a.v = πειθώ από το μικρό παιχνίδι (−7 έως 18), a.promise = υπόσχεση για τα live */
  if(a.promise) S.P[p.id].promise=1;
  if(p.then) return K.pitchThen[p.then](S,p,a);
  const v=clamp(a.v===undefined?4:a.v,-10,20); K.choose(S,p.cur,p.res,p.can,v,p.rows0?K.finalRows(p,v):null);
};
K.pitchThen={};
K.reject=S=>S.outs.filter(id=>S.P[id].out&&S.P[id].out.type==='blind').concat(S.late||[]).filter(id=>S.P[id].st!=='in'&&S.P[id].st!=='gone'&&S.P[id].st!=='duo');
H.blindEnd=function(S){
  if(S.pool.length){ S.late=(S.late||[]).concat(S.pool); S.pool.forEach(i=>S.P[i].st='late'); S.pool=[]; }
  const order=human(S,0)?[0].concat(shuffle(S,[1,2,3])):shuffle(S,[0,1,2,3]);
  for(const j of order){ const n=free(S,j); if(n<=0) continue;
    if(human(S,j)){ ask(S,{type:'fill',kind:'reserve',need:n,list:K.reject(S).slice(0,40)}); front(S,{t:'blindEnd'}); return; }
    K.reject(S).map(id=>[K.tasteOf(S,j,per(S,id))*.5+K.quality(per(S,id))*.5+(id===S.me?15:0),id]).sort((a,b)=>b[0]-a[0]).slice(0,n).forEach(([,id])=>join(S,id,j));
    if(S.role==='judge')S.sum.push({t:fmt('{^JN} συμπλήρωσε την ομάδα με '+n+(n>1?' φωνές':' φωνή')+' από την εφεδρεία.',{j:judge(S,j)})});
  }
  if(S.role==='judge'&&K.needs){ const N=K.needs(S), ok=N.filter(x=>x.ok), no=N.filter(x=>!x.ok).map(x=>x.t); S.bal=no.length?0:1;
    say(S,{title:no.length?'Η ομάδα σου έκλεισε':'Πλήρης ομάδα!',lines:[no.length?'Κάλυψες '+ok.length+' από τα '+N.length+' που έψαχνες. Σου έλειψε: '+no.join(', ')+'.':'Βρήκες όλα όσα έψαχνες. Έχεις μία ώρα πρόβας παραπάνω κάθε εβδομάδα, ως το τέλος της σεζόν.'],ids:S.T[0].m.slice(0,2)}); }
  if(S.role==='voice'){ const P=S.P[S.me]; if(P.t<0) K.voiceOut(S); else if(P.late0) say(S,{title:'Σε κάλεσαν πίσω',lines:[fmt('Χτύπησε το τηλέφωνο. {^JN} έχει μία θέση και τη θέλει για σένα.',{j:judge(S,P.t)})],judge:S.T[P.t].judge}); }
};
A.fill=function(S,p,a){
  let ids=(a.ids||[]).filter(x=>p.list.includes(x)).slice(0,p.need); for(const x of p.list){if(ids.length>=p.need)break;if(!ids.includes(x))ids.push(x);}
  ids.forEach(id=>{ join(S,id,0); S.P[id].trust=clamp(S.P[id].trust+(p.kind==='save'?6:2),0,100); });
  if(p.kind==='steal'){S.ph.team[0].st-=ids.length;S.stats.steals+=ids.length;} if(p.kind==='save')S.ph.team[0].sv-=ids.length;
};

/* ---------- battles και knockouts ---------- */
const singers=(S,j)=>S.T[j].m.filter(id=>!S.P[id].golden);
H.form=function(S){
  const ph=S.rec.phases[S.weeks[S.week].pi]; S.ph={type:ph.type,team:[],outs:[]};
  for(let j=0;j<4;j++){
    const m=singers(S,j), gold=S.T[j].m.length-m.length; let sv=ph.saves, st=ph.steals, w=ph.end-gold-sv-st;
    while(w<1&&(st>0||sv>0)){ if(sv>0)sv--; else st--; w++; }
    w=Math.max(m.length?1:0,Math.min(w,m.length)); S.ph.team.push({w,sv,st,end:ph.end,g:[],m:m.length});
  }
  const L=[]; for(let j=0;j<4;j++) L.push({t:'pair',j}); L.push({t:'sched'}); front(S,...L);
};
K.sizes=(m,w)=>K.spread(m,w);
K.chem=function(S,a,b){const p=per(S,a),q=per(S,b);let c=40+K.affinity(p,q.genres[0])*22+K.affinity(q,p.genres[0])*22;c-=Math.abs(p.st.power-q.st.power)*.25;c+=(p.timbre===q.timbre?-6:6);return Math.round(clamp(c,10,100));};
K.autoPairs=function(S,j){
  const t=S.ph.team[j]; let m=shuffle(S,singers(S,j)); const sz=K.sizes(m.length,t.w), g=[];
  /* κλασική τακτική: οι δυνατοί δεν μπαίνουν όλοι απέναντι σε δυνατούς */
  m.sort((a,b)=>K.quality(per(S,b))-K.quality(per(S,a))); for(let i=0;i<sz.length;i++) g.push([m[i]]); let rest=m.slice(sz.length); rest=shuffle(S,rest);
  sz.forEach((n,i)=>{ while(g[i].length<n){ rest.sort((a,b)=>K.chem(S,g[i][0],b)-K.chem(S,g[i][0],a)); g[i].push(rest.splice(chance(S,.6)?0:ri(S,rest.length),1)[0]); } });
  return g;
};
H.pair=function(S,t){ const T=S.ph.team[t.j]; if(!T.w)return; const m=singers(S,t.j); if(human(S,t.j)&&m.length>1) ask(S,{type:'pairs',ids:m,sizes:K.sizes(m.length,T.w),kind:S.ph.type}); else T.g=K.autoPairs(S,t.j).map(ids=>({ids})); };
A.pairs=function(S,p,a){
  let g=a.groups; const ok=g&&g.length===p.sizes.length&&[].concat(...g).length===p.ids.length&&new Set([].concat(...g)).size===p.ids.length&&g.every(x=>x.length>=1&&x.every(i=>p.ids.includes(i)));
  S.ph.team[0].g=(ok?g:K.autoPairs(S,0)).map(ids=>({ids}));
};
H.sched=function(S){ const W=S.weeks[S.week].n; S.ph.team.forEach(t=>{ const sp=K.spread(t.g.length,W); let k=0; sp.forEach((n,w)=>{for(let i=0;i<n;i++)t.g[k++].w=w;}); }); };
H.duels=function(S){
  const wi=S.weeks[S.week].wi, mine=[], oth=[]; S.ph.team.forEach((t,j)=>t.g.forEach((g,i)=>{ if(g.w===wi&&!g.done)(human(S,j)?mine:oth).push({t:'duel',j,i}); }));
  /* οι δικές σου μονομαχίες μπλέκονται με των άλλων */
  const o=shuffle(S,oth), out=[]; const step=mine.length?Math.ceil(o.length/mine.length):0; mine.forEach((m,i)=>{out.push(m,...o.splice(0,step));}); front(S,...out.concat(o));
};
H.duel=function(S,t){
  const g=S.ph.team[t.j].g[t.i], ids=g.ids; g.done=1; S.cur={j:t.j,i:t.i,ids,prep:{},songs:{},kind:S.ph.type,chem:50,used:[]}; ids.forEach(i=>S.cur.prep[i]=Object.assign({},Z));
  if(ids.length===1){ S.P[ids[0]].scr+=4; if(human(S,t.j)) say(S,{title:'Χωρίς αντίπαλο',lines:[F(S,'{^N} περνάει χωρίς μονομαχία, επειδή ο αριθμός ήταν μονός.',ids[0])],ids}); return; }
  if(S.role==='voice'&&ids.includes(S.me)){ front(S,{t:'vduel'}); return; }
  if(human(S,t.j)){
    if(S.cur.kind==='battle'){ front(S,{t:'dSong'},{t:'dLyrics'},{t:'dReh',n:1},{t:'dReh',n:2},{t:'dReh',n:3},{t:'dShow'}); }
    else front(S,...ids.map(id=>({t:'dSongK',id})),{t:'dHours'},{t:'dShow'});
  } else { K.duelAI(S); }
};
K.duelAI=function(S){
  const c=S.cur, two=c.kind==='battle';
  if(two){ const L=K.songPool(S,c.ids,{duet:1}); const x=L[ri(S,Math.min(6,L.length))].s; useSong(S,x.id); c.ids.forEach(i=>c.songs[i]=x.id); }
  else c.ids.forEach(i=>{const L=K.songPool(S,[i]);const x=L[ri(S,Math.min(6,L.length))].s;useSong(S,x.id);c.songs[i]=x.id;});
  const h=K.autoHours(S,c.j,c.ids,two?6:4,.65); c.ids.forEach(i=>{c.prep[i]=sumPrep(c.prep[i],K.prepOf(S,c.j,i,h[i],song(S,c.songs[i]),two?'duo':'solo'));});
  front(S,{t:'dShow'});
};
H.dSong=function(S){ const c=S.cur, L=K.songPool(S,c.ids,{duet:1}), a=c.ids[0], b=c.ids[1], out=[]; const add=(x)=>{if(x&&!out.includes(x.s.id))out.push(x.s.id);};
  add(L[0]); const d=(x,y,s)=>K.fitOf(per(S,x),s)-K.fitOf(per(S,y),s), lean=(x,y)=>L.slice(0,30).sort((m,n)=>d(x,y,n.s)-d(x,y,m.s))[0]; add(lean(a,b)); add(lean(b,a)); add(L.find(x=>x.s.diff>=4&&!out.includes(x.s.id))); for(let i=1;out.length<4&&i<L.length;i++)add(L[i]);
  ask(S,{type:'bsong',ids:c.ids,opts:out}); };
A.bsong=function(S,p,a){ const s=song(S,p.opts.includes(a.s)||(a.s&&K.songOk(S,song(S,a.s)||{id:0}))?a.s:p.opts[0]); useSong(S,s.id); const c=S.cur; c.ids.forEach(i=>c.songs[i]=s.id);
  /* όποιος νιώθει ότι το τραγούδι πάει στον άλλον το θυμάται */
  const f=c.ids.map(i=>K.fitOf(per(S,i),s)), mx=Math.max(...f); c.ids.forEach((i,k)=>{ if(mx-f[k]>.16){S.P[i].trust=clamp(S.P[i].trust-3,0,100);} }); };
H.dLyrics=function(S){ const c=S.cur, s=song(S,c.songs[c.ids[0]]); let k=K.lyrics.findIndex((x,i)=>x.g===s.genre&&!(S.used.ly||[]).includes(i)); S.used.ly=S.used.ly||[]; if(k<0){const f=K.lyrics.map((_,i)=>i).filter(i=>!S.used.ly.includes(i));k=f.length?pick(S,f):ri(S,K.lyrics.length);} S.used.ly.push(k);
  ask(S,{type:'lyrics',ids:c.ids.slice(0,2),k,song:s.id}); };
/* μοιρασιά: 0 = πρώτη φωνή, 1 = δεύτερη, 2 = μαζί */
K.lyricScore=function(S,ids,k,m){
  const L=K.lyrics[k].l, A0=per(S,ids[0]).st, B0=per(S,ids[1]).st, r=[]; let chem=0, cnt=[0,0];
  L.forEach(([,st],i)=>{ const v=m[i], x=v===0?A0[st]:v===1?B0[st]:(A0[st]+B0[st])/2+4, best=Math.max(A0[st],B0[st]); chem+=(x-best)>-6?6:-3; if(v!==1)cnt[0]++; if(v!==0)cnt[1]++; r.push((x-best)>-6); });
  const tog=m.filter(v=>v===2).length; if(tog===1)chem+=5; if(tog>2)chem-=6; const d=Math.abs(cnt[0]-cnt[1]); if(d>=2)chem-=8;
  return {chem,right:r,cnt,unfair:d>=2?(cnt[0]>cnt[1]?1:0):-1};
};
A.lyrics=function(S,p,a){ const r=K.lyricScore(S,p.ids,p.k,a.m||[0,1,2,0]); const c=S.cur; c.chem=clamp(c.chem+r.chem,0,100); if(r.unfair>=0){S.P[p.ids[r.unfair]].trust=clamp(S.P[p.ids[r.unfair]].trust-5,0,100);} r.right.forEach((ok,i)=>{const v=(a.m||[0,1,2,0])[i];p.ids.forEach((id,q)=>{if(v===2||v===q){c.prep[id].tech+=ok?1.2:-.6;}});}); };
H.dReh=function(S,t){ const c=S.cur, k=fresh(S,'reh',K.rehearse.map((_,i)=>i)); const [x,y]=shuffle(S,c.ids.slice(0,2)); ask(S,{type:'reh',n:t.n,k,a:x,b:y}); };
A.reh=function(S,p,a){ const e=K.rehearse[p.k], o=e.o[clamp(a.i===undefined?ri(S,e.o.length):a.i,0,e.o.length-1)]; K.applyFx(S,o.fx,{a:p.a,b:p.b,prep:S.cur}); const m=mentor(S,S.cur.j); S.cur.ids.forEach(i=>{S.cur.prep[i]=sumPrep(S.cur.prep[i],{tech:1.6,emo:1.2});}); };
H.dSongK=(S,t)=>ask(S,{type:'song',id:t.id,opts:K.songOptions(S,[t.id]),slot:'knock'});
const addSong=(S,X,id,k)=>{ const b=K.kindBonus(k); X.prep[id]=sumPrep(X.prep[id],b); (X.risk=X.risk||{})[id]=k==='bold'?1:0; K.src(X,id,k==='bold'?'Ρίσκαρες στο τραγούδι':k==='crowd'?'Τραγούδι που το ξέρουν όλοι':'Σίγουρο τραγούδι, λιγότερο άγχος',b); };
A.song=function(S,p,a){
  let o=p.opts.find(x=>x.s===a.s); if(!o&&a.s&&song(S,a.s)&&K.songOk(S,song(S,a.s)))o={s:a.s,k:'safe'}; o=o||p.opts[0]; useSong(S,o.s);
  if(p.slot==='knock'){ S.cur.songs[p.id]=o.s; addSong(S,S.cur,p.id,o.k); }
  else { S.lv.songs[p.id]=o.s; addSong(S,S.lv,p.id,o.k); }
};
H.dHours=function(S){ ask(S,{type:'hours',ids:S.cur.ids,total:Math.max(4,K.hoursFor(S,0)-3),slot:'knock'}); };
A.hours=function(S,p,a){
  const h=a.h||K.autoHours(S,0,p.ids,p.total,.55); const X=p.slot==='knock'?S.cur:S.lv;
  const HL={tech:'Δούλεψες την τεχνική',emo:'Δούλεψες το συναίσθημα',stg:'Δούλεψες τη σκηνή',nerv:'Δούλεψες το άγχος'};
  p.ids.forEach(id=>{ const j=S.role==='judge'?0:teamOf(S,id), sg=song(S,X.songs[id]), hh=h[id]||{}, Q=K.simOf(S,id), m0=K.prepOf(Q,j,id,{},sg,'solo'), f0=S.P[id].fix||0; if(mentor(S,j))K.src(X,id,'Βοήθεια από μέντορα',m0);
    for(const a in HL) if(hh[a]){const x=K.prepOf(Q,j,id,{[a]:hh[a]},sg,'solo');for(const k in x)x[k]-=m0[k];K.src(X,id,HL[a],x);}
    X.prep[id]=sumPrep(X.prep[id],K.prepOf(S,j,id,h[id],sg,'solo')); if(hh.weak)K.src(X,id,'Δούλεψες την αδυναμία',{fix:(S.P[id].fix||0)-f0}); if(a.ab&&a.ab[id]&&K.abReady(S.P[id]))S.P[id].ab=1; const n=h[id]?Object.values(h[id]).reduce((x,y)=>x+y,0):0; if(p.ids.length>1){S.P[id].trust=clamp(S.P[id].trust+(n===0?-6:n>=3?2:0),0,100);} });
};
H.dShow=function(S){
  const c=S.cur; c.pf={}; const cb=c.kind==='battle'?(c.chem-50)*.05:0;
  c.ids.forEach(id=>{ const s=song(S,c.songs[id]); const cx={prep:sumPrep(c.prep[id],{emo:cb,stg:cb}),risk:c.risk&&c.risk[id]}, pf=K.perf(S,id,s,cx); if(K.mine(S).includes(id))pf.parts=K.explain(S,id,s,cx,c,pf); pf.text=K.showLine(S,id,pf.total); c.pf[id]=pf; best(S,pf.total); });
  if(human(S,c.j)){ ask(S,{type:'duel',ids:c.ids,pf:c.pf,songs:c.songs,kind:c.kind,chem:c.chem}); return; }
  /* ο κριτής αποφασίζει με το αυτί και το γούστο του */
  const w=c.ids.map(id=>[c.pf[id].total+(K.tasteOf(S,c.j,per(S,id))-60)*.18+(S.P[id].trust-50)*.05+(S.P[id].pop-45)*.06+rr(S,-3,3),id]).sort((a,b)=>b[0]-a[0])[0][1];
  K.duelDone(S,w);
  if(S.role==='voice'&&c.ids.includes(S.me)) front(S,{t:'ask',p:{type:'show',title:c.kind==='battle'?'Battle':'Knockout',perfs:c.ids.map(id=>Object.assign({id,song:c.songs[id],team:c.j},c.pf[id]))}},{t:'msg',title:w===S.me?'Μένεις!':'Δεν ήταν η βραδιά σου',lines:[fmt(w===S.me?'{^JN} λέει το όνομά σου. Το ακούς σαν να το λένε πρώτη φορά.':'{^JN} κρατάει '+K.G.A(per(S,w).name,per(S,w).g)+'. Μένεις στη σκηνή για 20 δευτερόλεπτα.',{j:judge(S,c.j)})],judge:S.T[c.j].judge});
};
A.duel=function(S,p,a){ K.duelDone(S,p.ids.includes(a.win)?a.win:p.ids.slice().sort((x,y)=>S.cur.pf[y].total-S.cur.pf[x].total)[0]); };
K.duelDone=function(S,win){
  const c=S.cur; c.win=win; c.ids.forEach(id=>after(S,id,c.pf[id],song(S,c.songs[id])));
  S.P[win].trust=clamp(S.P[win].trust+5,0,100); const losers=c.ids.filter(i=>i!==win), top=Math.max(...c.ids.map(i=>c.pf[i].total));
  if(human(S,c.j)&&top-c.pf[win].total>=8){ S.fame=clamp(S.fame-2,0,100); S.sum.push({t:F(S,'Το κοινό ήθελε {A2}. Κράτησες {A}. Συζητιέται.',win,losers.slice().sort((x,y)=>c.pf[y].total-c.pf[x].total)[0]),id:win}); }
  if(!human(S,c.j)&&S.role==='judge') { c.logged=0; }
  front(S,...losers.map(id=>({t:'loser',id,j:c.j,duel:{ids:c.ids,win,pf:c.pf,songs:c.songs}})));
};
H.loser=function(S,t){
  const T=S.ph.team[t.j], left=T.g.reduce((a,g)=>a+(g.done?0:g.ids.length-1),0)+S.q.filter(x=>x.t==='loser').length;
  if(T.sv>0){
    if(human(S,t.j)){ ask(S,{type:'save',id:t.id,sv:T.sv,left,task:t}); return; }
    const v=t.duel.pf[t.id].total+K.quality(per(S,t.id))*.3; if(left<T.sv||v>rr(S,78,88)-(left<T.sv+2?8:0)){ T.sv--; S.P[t.id].trust+=4; S.sum.push({t:F(S,'{^N} έχασε, αλλά {JN} δεν {ton} άφησε να φύγει.',t.id,null,{j:judge(S,t.j)}),id:t.id}); if(S.role==='voice'&&t.id===S.me)say(S,{title:'Διάσωση!',lines:[fmt('{^JN} πάτησε για σένα: «Δεν τελειώνουμε έτσι.» Μένεις στην ομάδα.',{j:judge(S,t.j)})],judge:S.T[t.j].judge}); return; }
  }
  drop(S,t.id,S.ph.type); S.ph.outs.push(t.id); front(S,Object.assign({},t,{t:'stealQ'}));
};
A.save=function(S,p,a){ const T=S.ph.team[0]; if(a.save||p.left<T.sv){T.sv--;S.P[p.id].trust=clamp(S.P[p.id].trust+8,0,100);S.sum.push({t:F(S,'Κράτησες {A} με τη διάσωση.',p.id),id:p.id});return;} drop(S,p.id,S.ph.type); S.ph.outs.push(p.id); front(S,Object.assign({},p.task,{t:'stealQ'})); };
const wantsSteal=function(S,j,t){ const T=S.ph.team[j]; if(j===t.j||T.st<=0) return false; const p=per(S,t.id); const rest=S.ph.team.reduce((a,x)=>a+x.g.filter(g=>!g.done).length,0);
  const v=K.tasteOf(S,j,p)*.45+K.quality(p)*.35+t.duel.pf[t.id].total*.25; return v>rr(S,67,75)+(rest>12?4:rest<4?-6:0); };
H.stealQ=function(S,t){
  const T=S.ph.team, ai=[0,1,2,3].filter(j=>!human(S,j)&&wantsSteal(S,j,t));
  if(S.role==='judge'&&t.j!==0&&T[0].st>0&&!S.skipReel){ ask(S,{type:'steal',id:t.id,from:t.j,duel:t.duel,ai,left:T[0].st,rest:S.q.filter(x=>x.t==='duel').length}); return; }
  K.resolveSteal(S,t,ai);
};
A.steal=function(S,p,a){ if(a.skip)S.skipReel=true; const js=p.ai.slice(); if(a.steal)js.push(0); K.resolveSteal(S,{id:p.id,j:p.from,duel:p.duel},js,a.steal); };
K.resolveSteal=function(S,t,js,me){
  const p=per(S,t.id); if(!js.length){ if(S.role==='judge'&&t.j===0) S.sum.push({t:F(S,'{^N} έφυγε από την ομάδα σου. Κανείς δεν πάτησε.',t.id),id:t.id}); if(S.role==='voice'&&t.id===S.me)say(S,{title:'Κανείς δεν πάτησε',lines:['Τα 20 δευτερόλεπτα τελείωσαν. Στο τέλος της φάσης οι κριτές διαλέγουν όσους τους λείπουν. Περιμένεις στα παρασκήνια με το παλτό στα χέρια.'],ids:[S.me]}); return; }
  const rows=js.map(j=>({j,v:Math.max(...p.genres.map(g=>judge(S,j).taste.g[g]||.25))*30+rr(S,0,10)+(human(S,j)?(S.fame-50)*.1+4:0)})).sort((a,b)=>b.v-a.v), to=rows[0].j;
  S.ph.team[to].st--; join(S,t.id,to); S.ph.outs=S.ph.outs.filter(x=>x!==t.id); S.P[t.id].trust=52; addRel(S,S.T[t.j].judge,S.T[to].judge,-8);
  if(human(S,to))S.stats.steals++; if(human(S,t.j)&&S.role==='judge')S.stats.stolen++;
  if(S.role==='voice'){ if(t.id===S.me) say(S,{art:'steal',title:'Κλέψιμο!',lines:[fmt('{^JN} πάτησε στα τελευταία δευτερόλεπτα. Έχεις νέα ομάδα.',{j:judge(S,to)})],judge:S.T[to].judge}); return; }
  if(me||t.j===0||to===0) say(S,{art:'steal',title:to===0?'Κλέψιμο!':'Κλέψιμο από '+K.G.A(judge(S,to).n,judge(S,to).g),lines:[to===0?F(S,'{^N} έρχεται σε σένα.'+(js.length>1?' {^ton} ήθελαν κι άλλοι, και διάλεξε εσένα.':''),t.id):F(S,'{^N} πηγαίνει {JS}.'+(me?' {^ton} ήθελες κι εσύ, αλλά διάλεξε αλλού. Το κλέψιμό σου μένει.':''),t.id,null,{j:judge(S,to)})],ids:[t.id],judge:S.T[to].judge});
  else S.sum.push({t:F(S,'{^JN} έκλεψε {A} από {JA2}.'.replace('{JA2}',K.G.A(judge(S,t.j).n,judge(S,t.j).g)),t.id,null,{j:judge(S,to)}),id:t.id});
};
/* στο τέλος της φάσης όλες οι ομάδες φτάνουν ακριβώς στον στόχο */
H.duelEnd=function(S){
  const T=S.ph.team, order=[0,1,2,3];
  for(const j of order){ while(T[j].sv>0){ const own=S.ph.outs.filter(id=>S.P[id].from===j&&S.P[id].st==='out'); if(!own.length){T[j].sv--;T[j].st++;continue;}
    if(human(S,j)){ ask(S,{type:'fill',kind:'save',need:Math.min(T[j].sv,own.length),list:own}); front(S,{t:'duelEnd'}); return; } K.fillAI(S,j,own); T[j].sv--; } }
  const need=j=>T[j].st;
  for(const j of order.sort((a,b)=>need(b)-need(a)||a-b)){ while(T[j].st>0){ let c=S.ph.outs.filter(id=>S.P[id].from!==j&&S.P[id].st==='out'); if(!c.length)c=S.ph.outs.filter(id=>S.P[id].st==='out'); if(!c.length)c=S.outs.filter(id=>S.P[id].st==='out'); if(!c.length)c=(S.late||[]).filter(id=>S.P[id].st==='late'); if(!c.length){T[j].st=0;break;}
    if(human(S,j)){ ask(S,{type:'fill',kind:'steal',need:Math.min(T[j].st,c.length),list:c}); front(S,{t:'duelEnd'}); return; } const id=K.fillAI(S,j,c); T[j].st--; S.sum.push({t:F(S,'{^JN} χρησιμοποίησε το κλέψιμο στο τέλος της φάσης και πήρε {A}.',id,null,{j:judge(S,j)}),id}); } }
  for(let j=0;j<4;j++) while(S.T[j].m.length<T[j].end){ const c=S.outs.filter(id=>S.P[id].st==='out'); if(!c.length)break; if(human(S,j)){ask(S,{type:'fill',kind:'extra',need:T[j].end-S.T[j].m.length,list:c.slice(-20)});front(S,{t:'duelEnd'});return;} K.fillAI(S,j,c); }
  if(S.role==='voice'&&S.P[S.me].st==='out') K.voiceOut(S);
};
K.fillAI=function(S,j,c){ const id=c.map(id=>[K.tasteOf(S,j,per(S,id))*.4+K.quality(per(S,id))*.6+(id===S.me?4:0),id]).sort((a,b)=>b[0]-a[0])[0][1]; join(S,id,j); S.ph&&(S.ph.outs=S.ph.outs.filter(x=>x!==id)); return id; };
})();
