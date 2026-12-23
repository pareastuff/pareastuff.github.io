/* Έκδοση 3: δισκογραφική, βραβεία, παρέα. Λογική, χωρίς οθόνη. */
(function(){
const K=globalThis.K,{clamp,R,ri,rr,pick,chance,shuffle,fmt}=K;
/* ---- σήματα σκηνοθεσίας: τι συμβαίνει, τρεις εντολές, ποια ταιριάζει ---- */
K.cues=[
['Η φωνή πέφτει σε ψίθυρο.',['Κάμερα: κοντινό στα μάτια','Φώτα: όλα αναμμένα','Μπάντα: δυναμώνει'],0],['Έρχεται το μεγάλο ρεφρέν.',['Κάμερα: μένει στα χέρια','Φώτα: ανοίγουν όλα','Μπάντα: σωπαίνει'],1],['Μια παύση που δεν ήταν στην πρόβα.',['Μπάντα: περιμένει','Φώτα: αλλάζουν χρώμα','Κάμερα: δείχνει τους κριτές'],0],['Δάκρυ στην πρώτη σειρά.',['Φώτα: στροβοσκόπιο','Κάμερα: το βρίσκει, για ένα δευτερόλεπτο','Μπάντα: τύμπανα'],1],
['Η ψηλή νότα αρχίζει.',['Κάμερα: πάει πίσω, να φανεί όλη η σκηνή','Φώτα: σβήνουν','Μπάντα: σόλο κιθάρα'],0],['Ο στίχος μιλάει για σκοτάδι.',['Φώτα: μένει ένας προβολέας','Κάμερα: πετάει πάνω από το κοινό','Μπάντα: παλαμάκια'],0],['Το κοινό αρχίζει να χτυπάει παλαμάκια.',['Μπάντα: τα ακολουθεί','Κάμερα: δείχνει το ρολόι','Φώτα: παγώνουν'],0],['Ξέφυγε ένας στίχος.',['Κάμερα: γκρο πλαν στο στόμα','Κάμερα: φεύγει στην μπάντα','Φώτα: κόκκινα'],1],
['Τελευταία νότα, σχεδόν τίποτα.',['Μπάντα: κλείνει δυνατά','Φώτα: σβήνουν αργά','Κάμερα: γυρίζει στον παρουσιαστή'],1],['Χορευτικό σημείο, οκτώ χτύποι.',['Κάμερα: ολόσωμο','Κάμερα: κοντινό στα μαλλιά','Φώτα: ένας προβολέας'],0],['Βλέμμα προς τους κριτές.',['Κάμερα: δείχνει ποιος δακρύζει','Μπάντα: αλλάζει τόνο','Φώτα: στο ταβάνι'],0],['Η γέφυρα, και όλα ησυχάζουν.',['Μπάντα: μόνο το πιάνο','Φώτα: στροβοσκόπιο','Κάμερα: τρέχει γύρω γύρω'],0],
['Το μικρόφωνο σφυρίζει.',['Μπάντα: το καλύπτει','Κάμερα: στον ηχολήπτη','Φώτα: τίποτα, να ακουστεί'],0],['Σπάει ένα τακούνι.',['Κάμερα: από τη μέση και πάνω','Κάμερα: στο πάτωμα','Μπάντα: σταματά'],0],['Όλο το κοινό τραγουδάει μαζί.',['Μπάντα: πέφτει, να ακουστεί ο κόσμος','Φώτα: μόνο στη σκηνή','Κάμερα: στα παρασκήνια'],0],['Εισαγωγή. Κανείς δεν τραγουδάει ακόμα.',['Φώτα: σιλουέτα από πίσω','Κάμερα: κοντινό στο πρόσωπο','Μπάντα: πιο γρήγορα'],0],
['Κλείνει τα μάτια στο κουπλέ.',['Κάμερα: πλησιάζει αργά','Κάμερα: αλλάζει κάθε δευτερόλεπτο','Φώτα: κομφετί'],0],['Το ρεφρέν γυρίζει δεύτερη φορά.',['Φώτα: ίδιο χρώμα, πιο ζεστό','Μπάντα: σταματά','Κάμερα: διαφημίσεις'],0],['Ανεβαίνει ένα σκαλί μπροστά.',['Φώτα: ακολουθούν το βήμα','Φώτα: μένουν πίσω','Κάμερα: στην οροφή'],0],['Αλλαγή τόνου προς τα πάνω.',['Μπάντα: μπαίνουν όλοι','Μπάντα: βγαίνουν όλοι','Κάμερα: στο ταμπλό με τα κουμπιά'],0]];
/* ---- δισκογραφική ---- */
K.LPLAN={song:{n:'Τραγούδι',c:1200,s:'Στούντιο και κυκλοφορία.'},gig:{n:'Συναυλίες',c:500,s:'Τρεις βραδιές σε σκηνές.'},train:{n:'Δουλειά στη φωνή',c:300,s:'Γίνεται καλύτερη φωνή.'},promo:{n:'Διαφήμιση',c:900,s:'Το όνομα παντού.'},rest:{n:'Ξεκούραση',c:0,s:'Ησυχία. Ανεβαίνει η διάθεση.'}};
K.labNew=(name,money,seed)=>({name,money,rs:seed|0,m:0,artists:[],log:[],hits:0,rep:20});
K.labOffer=function(L,pool){ const have=L.artists.map(a=>a.id||a.n); return shuffle(L,pool.filter(p=>!have.includes(p.id||p.n))).slice(0,5).map(p=>{const skill=clamp(Math.round(p.skill||48+K.h01((p.id||p.n)+'','ls')*42),30,96);return {id:p.id||null,n:p.n,g:p.g,look:p.look||K.lookOf({id:p.n,g:p.g,age:30,ov:{}}),genre:p.genre||'pop',pop:Math.round(p.pop||40),skill,ask:Math.round((400+skill*14+(p.pop||40)*16)/50)*50,mine:p.mine};}); };
K.labSign=function(L,o){ if(L.artists.length>=4||L.money<o.ask)return false; L.money-=o.ask; L.artists.push(Object.assign({mood:70,songs:0,left:12,best:99},o)); return true; };
/* ένας κύκλος δουλειάς: σχέδιο ανά καλλιτέχνη -> τι έγινε */
K.labMonth=function(L,plans){
  L.m++; const out=[]; let net=0;
  L.artists.slice().forEach((a,i)=>{ const k=plans[i]||'rest',P=K.LPLAN[k]; let inc=-P.c,t='';
    if(k==='song'){ const q=clamp(a.skill*.6+a.pop*.2+a.mood*.12+rr(L,-9,13),0,100),pos=Math.max(1,Math.round((84-q)*.6+rr(L,-3,6))); a.songs++; a.best=Math.min(a.best,pos); inc+=Math.round(q*q*.52); a.pop=clamp(a.pop+(q-55)*.28,0,100); a.mood-=9; t='«'+pick(L,K.titleA)+' '+pick(L,K.titleB)+'»: '+(pos<=10?'μπήκε στο '+pos+' του πίνακα.':'δεν μπήκε στη δεκάδα.'); if(pos===1){L.hits++;L.rep=clamp(L.rep+12,0,100);} else if(pos<=10)L.rep=clamp(L.rep+4,0,100); }
    if(k==='gig'){ const f=clamp(a.pop*.7+a.skill*.35+rr(L,-12,12),0,110); inc+=Math.round(f*21); a.mood-=12; a.pop=clamp(a.pop+3,0,100); t=f>75?'τρεις βραδιές, και στην τρίτη έφεραν καρέκλες από το σπίτι.':f>50?'καλός κόσμος, κακό πάρκινγκ.':'η μία βραδιά ήταν κυρίως συγγενείς.'; }
    if(k==='train'){ const v=Math.max(1,Math.round((100-a.skill)*.12)); a.skill=clamp(a.skill+v,0,98); a.mood-=2; t='η φωνή ανέβηκε κατά '+v+'.'; }
    if(k==='promo'){ const v=Math.round(rr(L,3,10)+L.rep*.05); a.pop=clamp(a.pop+v,0,100); a.mood-=4; t='αφίσες, συνεντεύξεις και ένα λεωφορείο με το πρόσωπο στραβά.'; }
    if(k==='rest'){ a.mood+=26; t=pick(L,['πήγε σε βουνό και έστειλε μία φωτογραφία με σύννεφο.','κοιμήθηκε. Επίσημα.','έγραψε μισό τραγούδι και το έσβησε με χαρά.']); }
    a.mood=clamp(a.mood,0,100); a.left--; net+=inc; out.push({n:a.n,g:a.g,look:a.look,k,t:K.G.N(a.n,a.g).replace(/^./,c=>c.toUpperCase())+': '+t,inc});
    if(a.mood<12||a.left<=0){ L.artists=L.artists.filter(x=>x!==a); out.push({n:a.n,g:a.g,look:a.look,bye:1,t:a.mood<12?K.fmt('{^N} έσκισε το συμβόλαιο. Ευγενικά, στα τέσσερα.',{a:{name:a.n,g:a.g}}):K.fmt('Το συμβόλαιο {G} τελείωσε. Χαιρετηθήκατε στην πόρτα.',{a:{name:a.n,g:a.g}}),inc:0}); }
  });
  const rent=250+L.artists.length*80; L.money+=net-rent; return {out,net:net-rent,rent};
};
/* ---- βραβεία ---- */
const RIV=['Λάουρα Σένα','Κάι','Οι Κάτω Δεξιά','Νάντια Βελούδη','Στέφανος Δίχτυ','Ρωξάνη Πυγολαμπίδα','Τρίο Ασφάλεια','Ιάσονας Κρύσταλλος','Αλέξα Βροντή'];
const cat=(S,n,mine,label,friends)=>{const L=shuffle(S,(friends||[]).map(f=>f.n).concat(RIV)).slice(0,3).map(x=>({n:x,v:rr(S,48,90)})); if(mine>0)L.push({n:label,v:mine+rr(S,-7,7),me:1}); L.sort((a,b)=>b.v-a.v); return {n,noms:shuffle(S,L.map(x=>({n:x.n,me:x.me}))),win:L[0].n,me:!!L[0].me,in:mine>0};};
K.yearEnd=function(C){ /* φωνή: η τελετή κάθε Δεκέμβριο */
  const y0=C.month-12, ss=C.songs.filter(s=>s.m>=y0), al=C.albums.filter(s=>s.m>=y0), sh=C.shows.filter(s=>s.m>=y0), b=(a,f)=>a.length?Math.max(...a.map(f)):0;
  const bs=ss.slice().sort((a,b)=>b.q-a.q)[0], ba=al.slice().sort((a,b)=>b.q-a.q)[0], r=[]; const f=C.friends;
  r.push(cat(C,'Τραγούδι της χρονιάς',bs?bs.q*.8+Math.max(0,20-bs.peak)*.9:0,bs?C.p.name+', «'+bs.t+'»':'',f)); r.push(cat(C,'Δίσκος της χρονιάς',ba?ba.q*.95+4:0,ba?C.p.name+', «'+ba.t+'»':'',f)); r.push(cat(C,'Συναυλία της χρονιάς',b(sh,s=>s.perf*.6+s.full*.3+({bar:0,stage:6,theatre:12,arena:16}[s.v])),C.p.name,f)); r.push(cat(C,'Καλλιτέχνης της χρονιάς',clamp(Math.log10(C.fans)*12+C.buzz*.22+r.filter(x=>x.me).length*7,0,99),C.p.name,f));
  if(C.lab)r.push(cat(C,'Δισκογραφική της χρονιάς',30+C.lab.rep*.6+C.lab.hits*5,C.lab.name));
  r.filter(x=>x.me).forEach(x=>{C.awards.push({n:x.n,y:Math.floor(C.month/12)});K.vcMile(C,'aw'+x.n+C.month,'Βραβείο: '+x.n+'.');C.fans+=Math.round(C.fans*.06);C.buzz=clamp(C.buzz+10,0,100);});
  return {y:Math.floor(C.month/12),cats:r,i:0};
};
K.judgeGala=function(car,rs){ /* κριτής: μετά από κάθε σεζόν */
  const S={rs:rs|0},h=car.history[car.history.length-1]||{avg:20,res:30},r=[];
  r.push(cat(S,'Κριτής της χρονιάς',clamp(car.fame*.5+h.res*.3+h.avg*.7,0,99),'Εσύ')); r.push(cat(S,'Ομάδα της σεζόν',clamp(h.res*.7+22,0,99),'Η ομάδα σου')); const st=(car.album||[]).filter(a=>a.s===h.s&&a.k==='star').length; r.push(cat(S,'Τηλεοπτική στιγμή',st?clamp(52+st*4,0,92):0,'Μια εμφάνιση της ομάδας σου')); if(car.label)r.push(cat(S,'Δισκογραφική της χρονιάς',30+car.label.rep*.6+car.label.hits*5,car.label.name));
  car.awards=(car.awards||[]); r.filter(x=>x.me).forEach(x=>{car.awards.push({n:x.n,y:h.s});car.fame=clamp(car.fame+3,0,100);car.album.push({k:'award',t:'Βραβείο: '+x.n+'.',s:h.s,w:0,y:'Μετά τη σεζόν '+h.s,look:[]});});
  return {y:h.s,cats:r,i:0};
};
/* ---- παρέα ---- */
K.friendTable=function(S){ const W={blind:'στις τυφλές',late:'στις τυφλές',battle:'στα battles',knock:'στα knockouts',playoffs:'στα playoffs',cross:'στα cross battles',live:'στα live',quit:'πριν της ώρας'};
  return S.cfg.friends.map(id=>{ const P=S.P[id],p=K.per(S,id); if(!P||!p)return null; const fin=S.finalRows&&S.finalRows.findIndex(r=>r.id===id),duo=P.st==='duo'; const rank=S.champ===id?0:fin>=0&&S.finalRows?fin:P.st==='late'?90:P.out?50-P.out.w:duo?20:60; const best=P.hist.length?P.hist.slice().sort((a,b)=>b.v-a.v)[0]:null;
    return {id,n:p.name,g:p.g,look:p.look,rank,t:S.champ===id?'Κέρδισε τη σεζόν':fin>=0&&S.finalRows?'Έφτασε στον τελικό, θέση '+(fin+1):duo?'Έγινε μισό ντουέτο':P.out?'Έφυγε '+(W[P.out.type]||''):'Δεν πρόλαβε να ανέβει',best:best?best.s:null,v:best?best.v:0}; }).filter(Boolean).sort((a,b)=>a.rank-b.rank); };
/* μια φωνή που γίνεται κριτής, με το δικό της γούστο */
K.judgeFrom=function(p,id){ const g={}; p.genres.forEach((x,i)=>{g[x]=i?.7:1;(K.NEAR[x]||[]).forEach(y=>{g[y]=Math.max(g[y]||0,.5);});}); const top=['tech','emo','uniq','power','stg','agil'].sort((a,b)=>p.st[b]-p.st[a]),s={}; s[top[0]]=1; s[top[1]]=.6; return {id,name:p.name,n:p.name.split(' ')[0],g:p.g,age:p.age,genre:K.GENRES[p.genres[0]],main:p.genres[0],seeks:K.STAT[top[0]]+' και '+K.STAT[top[1]],flaw:'θυμάται ακόμα πώς είναι να περιμένεις',flawKey:'rookie',taste:{g,s},look:p.look,lines:[p.quote,'Στεκόμουν ακριβώς εκεί. Το πάτωμα τρίζει λίγο αριστερά.','Δεν θα σου πω ότι είναι εύκολο. Θα σου πω πότε πονάει.','Εμένα με άλλαξε μια καρέκλα που γύρισε. Σήμερα γύρισε η δική μου.','Έχω κρατήσει τον αριθμό που φορούσα στην ακρόαση. Σου τον δίνω.','Άκουσα τον φόβο σου και τον αναγνώρισα. Κάναμε παρέα μια σεζόν.'],react:[],custom:1}; };
})();
