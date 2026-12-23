/* Κανόνες σεζόν: φάσεις, νούμερα ανά φάση, έλεγχος συνταγής. Καθαρή λογική, χωρίς οθόνη. */
(function(){
const K = globalThis.K = globalThis.K || {};

K.CHAIRS = 4;
/* εβδομάδες ανά φάση, για κάθε διάρκεια (live = βραδιές live + τελικός) */
K.WEEKS = {
  6:{blind:2,battle:1,knock:1,playoffs:0,live:2},
  9:{blind:3,battle:1,knock:2,playoffs:1,live:2},
  12:{blind:4,battle:2,knock:2,playoffs:1,live:3},
  16:{blind:5,battle:3,knock:3,playoffs:1,live:4},
  20:{blind:6,battle:4,knock:4,playoffs:2,live:4}
};
K.PHASE = {
  blind:{n:'Τυφλές ακροάσεις',s:'Ακούς πριν δεις. Ένας γυρίζει και τον παίρνει. Πολλοί, και διαλέγει η φωνή.'},
  battle:{n:'Battles',s:'Δύο δικοί σου, ένα τραγούδι. Κρατάς έναν.'},
  knock:{n:'Knockouts',s:'Δικό του τραγούδι ο καθένας. Αποφασίζεις εσύ.'},
  playoffs:{n:'Playoffs',s:'Τραγουδούν όλοι. Σώζει το κοινό, και μετά σώζεις κι εσύ έναν.'},
  cross:{n:'Cross battles',s:'Στέλνεις δικό σου παίκτη απέναντι σε άλλη ομάδα. Αποφασίζει το κοινό.'},
  live:{n:'Live',s:'Φεύγουν όσοι έχουν λιγότερες ψήφους, από όποια ομάδα κι αν είναι.'},
  final:{n:'Τελικός',s:'Σόλο, ντουέτο με τον κριτή, δικό τους τραγούδι. Ένας νικητής.'}
};
K.PRESETS = {
  classic:{n:'Κλασική',s:'Ακροάσεις, battles, knockouts, playoffs, live, τελικός.',mid:['battle','knock','playoffs'],weeks:12,size:12,saves:1,steals:1,finalists:4},
  greek:{n:'Ελληνική σειρά',s:'Ακροάσεις, knockouts, battles, cross battles, ημιτελικός, τελικός.',mid:['knock','battle','cross'],weeks:12,size:12,saves:1,steals:1,finalists:4},
  quick:{n:'Γρήγορη',s:'6 εβδομάδες, 4 φωνές ανά ομάδα, χωρίς playoffs.',mid:['battle','knock'],weeks:6,size:4,saves:0,steals:1,finalists:4},
  custom:{n:'Δική μου',s:'Διαλέγεις φάσεις, σειρά και νούμερα.',mid:null,weeks:12,size:12,saves:1,steals:1,finalists:4}
};
K.TWISTS = [
  {k:'golden',n:'Χρυσό Κουμπί',when:'Ακροάσεις',s:'Μία φορά ανά κριτή. Η φωνή πάει κατευθείαν στα live και κρατάει θέση της ομάδας.'},
  {k:'block',n:'Μπλόκο',when:'Ακροάσεις',s:'Κόβεις έναν κριτή από μια φωνή. Το μαθαίνει όταν πάει να μιλήσει.'},
  {k:'mystery',n:'Μυστική φωνή',when:'Ακροάσεις',s:'Γνωστό όνομα της δισκογραφίας έρχεται με ψεύτικο όνομα.'},
  {k:'steal',n:'Κλέψιμο',when:'Battles, knockouts',s:'Παίρνεις ό,τι άφησε άλλος.'},
  {k:'duo',n:'Ντουέτο έκπληξη',when:'Μετά τις ακροάσεις',s:'Δύο σόλο φωνές ενώνονται ως ένας διαγωνιζόμενος, αν δεχτούν.'},
  {k:'judgeDuet',n:'Ντουέτο με τον κριτή',when:'Live',s:'Ανεβαίνεις κι εσύ. Η δική σου εμφάνιση μετράει στην ψήφο.'},
  {k:'double',n:'Διπλή αποχώρηση',when:'Live',s:'Φεύγει ένας παραπάνω από όσους είπε ο παρουσιαστής.'},
  {k:'nobody',n:'Κανείς δεν φεύγει',when:'Live',s:'Οι ψήφοι προστίθενται στην επόμενη εβδομάδα.'},
  {k:'acoustic',n:'Ακουστική βραδιά',when:'Live',s:'Μία φωνή, ένα όργανο. Το σκηνικό δεν βοηθάει.'},
  {k:'public',n:'Το κοινό διαλέγει',when:'Live',s:'Το κοινό ψηφίζει τι θα τραγουδήσει ο καθένας.'},
  {k:'second',n:'Δεύτερη ευκαιρία',when:'Πριν τα live',s:'Ένας που έφυγε γυρίζει, με άλλη ομάδα αν θέλει.'},
  {k:'guest',n:'Καλεσμένος μέντορας',when:'Οποτεδήποτε',s:'Διάσημος για μία εβδομάδα. Βοηθάει όλους, εκτός από έναν.'},
  {k:'immune',n:'Ασυλία',when:'Live',s:'Ο καλύτερος της βραδιάς σώζεται την επόμενη.'},
  {k:'quit',n:'Αποχώρηση παίκτη',when:'Οποτεδήποτε',s:'Κάποιος φεύγει μόνος του. Μπαίνει αντικαταστάτης από όσους αποκλείστηκαν.'}
];
K.twist = k => K.TWISTS.find(t=>t.k===k);

K.defaultCfg = function(preset){
  const p = K.PRESETS[preset||'classic'];
  const tw = {}; K.TWISTS.forEach(t=>tw[t.k]='no'); tw.block='yes'; tw.steal='yes';
  return {preset:preset||'classic',weeks:p.weeks,size:p.size,mid:(p.mid||['battle','knock','playoffs']).slice(),
    blocks:1,steals:p.steals,saves:p.saves,liveMode:'vary',liveNights:null,liveElims:null,finalists:p.finalists,
    decider:'public',judgeShare:50,judgeMode:'same',mentorMode:'same',playerSwap:false,twistMode:'pick',twists:tw,
    theme:'random',difficulty:'normal',drama:'normal',mini:{button:true,pitch:true,lyrics:true},
    me:'faidra',judges:['tzimis','alkmini','max'],mentor:'pnoi',people:[],banSongs:[],banGenres:[],presenter:null};
};

function spread(total,n){const a=[];let left=total;for(let i=0;i<n;i++){const v=Math.ceil(left/(n-i));a.push(v);left-=v;}return a;}
K.spread = spread;

/* Φτιάχνει τη συνταγή. Επιστρέφει {ok, errors, notes, phases, elims, totalWeeks}. */
K.buildRecipe = function(cfg){
  const W=K.WEEKS[cfg.weeks]||K.WEEKS[12], errors=[], notes=[], phases=[];
  const tw=cfg.twists||{}, stealOn=tw.steal!=='no', steals=stealOn?cfg.steals:0;
  const mids=(cfg.preset==='custom'?cfg.mid:K.PRESETS[cfg.preset].mid)||[];
  let n=cfg.size, first=true, extra=0;
  phases.push({type:'blind',weeks:W.blind,start:0,end:n});
  if(!mids.includes('battle')) extra+=W.battle;
  if(!mids.includes('knock')) extra+=W.knock;
  if(!mids.includes('playoffs')&&!mids.includes('cross')) extra+=W.playoffs;
  let poUsed=false;
  mids.forEach(t=>{
    if(t==='playoffs'||t==='cross'){
      let w=W.playoffs; if(poUsed){w=Math.max(1,w);extra-=w;} 
      if(w===0){notes.push('Με '+cfg.weeks+' εβδομάδες δεν χωράνε '+K.PHASE[t].n+'.');return;}
      if(n<=2){notes.push('Με τόσο μικρές ομάδες τα '+K.PHASE[t].n+' μένουν έξω.');if(!poUsed)extra+=w;return;}
      poUsed=true;
      let end=Math.min(4,Math.ceil(n*.6)); if(end>=n) end=n-1;
      phases.push({type:t,weeks:w,start:n,end,saves:0,steals:0}); n=end;
    } else {
      const sv=first?cfg.saves:0; first=false;
      const win=Math.floor(n/2), end=win+sv+steals;
      if(win<1){errors.push('Στα '+K.PHASE[t].n+' οι ομάδες έχουν μόνο έναν παίκτη και δεν γίνεται ζευγάρι.');return;}
      if(end>=n){errors.push('Στα '+K.PHASE[t].n+' μπαίνουν '+n+' ανά ομάδα και μένουν πάλι '+Math.min(end,n)+': '+win+' νικητές'+(sv?', '+sv+(sv>1?' διασώσεις':' διάσωση'):'')+(steals?', '+steals+(steals>1?' κλεψίματα':' κλέψιμο'):'')+'. Δεν φεύγει κανείς.');}
      phases.push({type:t,weeks:t==='battle'?W.battle:W.knock,start:n,end:Math.min(end,n),saves:sv,steals}); n=Math.min(end,n);
    }
  });
  if(n<2&&(tw.golden==='yes'||tw.golden==='rand'||cfg.twistMode==='rand')) errors.push('Με Χρυσό Κουμπί κάθε ομάδα πρέπει να φτάνει στα live με τουλάχιστον 2.');
  /* οι εβδομάδες από φάσεις που λείπουν μοιράζονται στις υπόλοιπες */
  const sinks=phases.filter(p=>p.type!=='playoffs');
  for(let i=0;extra>0;i++,extra--) sinks[i%sinks.length].weeks++;
  while(extra<0&&phases[0].weeks>1){phases[0].weeks--;extra++;}
  const T=n*K.CHAIRS, F=cfg.finalists, nights=cfg.liveNights||W.live-1, out=T-F;
  let elims=[];
  if(out<nights) errors.push('Στα live φτάνουν '+T+' και ο τελικός θέλει '+F+'. Για '+nights+(nights>1?' βραδιές':' βραδιά')+' πρέπει να φεύγουν τουλάχιστον '+nights+'.');
  else if(cfg.liveMode==='vary') elims=spread(out,nights);
  else if(cfg.liveMode==='own'){
    elims=(cfg.liveElims||[]).slice(0,nights); while(elims.length<nights) elims.push(1);
    const sum=elims.reduce((a,b)=>a+b,0);
    if(sum!==out) errors.push('Στα live πρέπει να φύγουν συνολικά '+out+' και εσύ έχεις βάλει '+sum+'.');
  } else {
    const x=+cfg.liveMode; elims=Array(nights).fill(x);
    if(x*nights!==out) errors.push('Αν φεύγ'+(x>1?'ουν '+x:'ει 1')+' κάθε βραδιά, σε '+nights+(nights>1?' βραδιές':' βραδιά')+' φεύγουν '+x*nights+', αλλά χρειάζεται να φύγουν '+out+'.');
  }
  if(elims[0]>10) notes.push('Σε μία βραδιά live φεύγουν '+elims[0]+'. Βαριά βραδιά, αλλά γίνεται.');
  phases.push({type:'live',weeks:nights,start:n,total:T,elims});
  phases.push({type:'final',weeks:1,total:F});
  const totalWeeks=phases.reduce((a,p)=>a+p.weeks,0);
  if(totalWeeks!==cfg.weeks) notes.push('Με αυτές τις επιλογές η σεζόν βγαίνει '+totalWeeks+' εβδομάδες.');
  return {ok:!errors.length,errors,notes,phases,elims,totalWeeks,T,F,steals};
};

/* Αν δεν κλείνει, βρίσκει την πιο κοντινή συνταγή που κλείνει. */
K.suggest = function(cfg){
  let best=null;
  const drop=()=>{if(cfg.preset!=='custom'||cfg.mid.length<2)return null;const c=Object.assign({},cfg,{mid:cfg.mid.slice(0,-1)}),out=K.PHASE[cfg.mid[cfg.mid.length-1]].n;const g=K.buildRecipe(c).ok?{cfg:c,text:''}:K.suggest(c);return g&&{cfg:g.cfg,text:'χωρίς '+out+(g.text?', '+g.text:'')};};
  const W=K.WEEKS[cfg.weeks], baseN=cfg.liveNights||W.live-1;
  const sizes=[4,8,12,16,24];
  for(const size of sizes) for(let sv=0;sv<=2;sv++) for(let st=0;st<=3;st++) for(let f=3;f<=6;f++) for(let nn=1;nn<=14;nn++) for(const lm of [cfg.liveMode,'vary']){
    const cost=(size!==cfg.size?8+Math.abs(sizes.indexOf(size)-sizes.indexOf(cfg.size))*3:0)+Math.abs(sv-cfg.saves)*2+Math.abs(st-cfg.steals)*2.2+Math.abs(f-cfg.finalists)*1.5+Math.abs(nn-baseN)*1.1+(lm!==cfg.liveMode?3:0);
    if(best&&cost>=best.cost) continue;
    const c=Object.assign({},cfg,{size,saves:sv,steals:st,finalists:f,liveNights:nn===W.live-1?null:nn,liveMode:lm});
    if(lm==='own'){const r0=K.buildRecipe(Object.assign({},c,{liveMode:'vary'}));c.liveElims=r0.elims.slice();}
    if(K.buildRecipe(c).ok) best={cost,cfg:c};
  }
  if(!best) return drop();
  const c=best.cfg, ch=[];
  if(c.size!==cfg.size) ch.push(c.size+' φωνές ανά ομάδα');
  if(c.saves!==cfg.saves) ch.push(c.saves===1?'1 διάσωση':c.saves+' διασώσεις');
  if(c.steals!==cfg.steals) ch.push(c.steals===1?'1 κλέψιμο':c.steals+' κλεψίματα');
  if(c.finalists!==cfg.finalists) ch.push(c.finalists+' στον τελικό');
  if((c.liveNights||W.live-1)!==baseN) ch.push((c.liveNights||W.live-1)===1?'1 βραδιά live':(c.liveNights||W.live-1)+' βραδιές live');
  if(c.liveMode!==cfg.liveMode) ch.push('αποχωρήσεις που αλλάζουν');
  else if(c.liveMode==='own') ch.push('αποχωρήσεις '+c.liveElims.join(', '));
  return {cfg:c,text:ch.join(', ')};
};

/* Μπορεί αυτή η ανατροπή να χωρέσει στη συνταγή; Επιστρέφει κείμενο αν όχι. */
K.twistProblem = function(rec,k){
  const live=rec.phases.find(p=>p.type==='live'), L=live.weeks;
  if((k==='nobody'||k==='immune')&&L<2) return 'Θέλει τουλάχιστον 2 βραδιές live.';
  if(k==='double'){ if(L<2) return 'Θέλει τουλάχιστον 2 βραδιές live.'; if(live.total-rec.F<L+1) return 'Φεύγουν ήδη πολύ λίγοι στα live.'; }
  if(k==='steal'&&!rec.phases.some(p=>p.type==='battle'||p.type==='knock')) return 'Δεν υπάρχουν battles ή knockouts.';
  if(k==='golden'&&rec.phases.some(p=>p.type!=='final'&&p.type!=='live'&&p.end<2)) return 'Οι ομάδες μικραίνουν πολύ.';
  return null;
};
K.poolNeed = size => Math.max(size*4+8,Math.round(size*4*1.2));
})();
