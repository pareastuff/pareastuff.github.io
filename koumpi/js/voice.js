/* Ο ρόλος της φωνής: η σεζόν από την άλλη πλευρά, και η καριέρα μετά το σόου. Λογική, χωρίς οθόνη. */
(function(){
const K=globalThis.K,{clamp,R,ri,rr,pick,chance,shuffle,fresh,fmt,H,A,front,ask,say,per,judge,song,sumPrep,join,album,cap}=K;
/* ---------- ποιος είσαι: πέντε ερωτήσεις για το παρελθόν ---------- */
K.PAST=[
{q:'Πού τραγούδησες πρώτη φορά και σταμάτησαν να μιλάνε οι άλλοι;',o:[
 {t:'Σε ένα τραπέζι, ανάμεσα στο κυρίως και στο γλυκό',g:['lai','nis'],st:{emo:8,warm:6},tm:'w'},{t:'Σε σχολική γιορτή, με λάθος κοστούμι',g:['mus','pop'],st:{stg:10,power:3},tm:'c'},{t:'Σε υπόγειο με έναν ενισχυτή που έκανε ό,τι ήθελε',g:['rock','soul'],st:{power:9,uniq:5},tm:'r'},{t:'Στο κινητό μου, και το άκουσαν κατά λάθος',g:['trap','ele'],st:{uniq:9,agil:5},tm:'a'},{t:'Σε χορωδία, όταν κόπηκαν όλοι οι άλλοι',g:['lyr','ent'],st:{tech:9,hi:6},tm:'l'}]},
{q:'Ποιος σου είπε ότι δεν γίνεται;',o:[
 {t:'Ένας δάσκαλος, με πολύ ωραία γράμματα',want:'craft',st:{tech:6}},{t:'Οι δικοί μου, από αγάπη',want:'family',st:{emo:6}},{t:'Κανείς. Αυτό με ανησυχεί',want:'fame',st:{stg:6}},{t:'Εγώ, κάθε πρωί',want:'truth',st:{emo:4,uniq:4}},{t:'Μια προηγούμενη εκπομπή, σε ζωντανή μετάδοση',want:'chance',st:{power:3,nerv:-6}}]},
{q:'Τι κάνεις λίγο πριν βγεις στη σκηνή;',o:[
 {t:'Μετράω τις εξόδους κινδύνου',weak:'ner',st:{tech:4}},{t:'Κοιτάω αν έχει κάμερα',weak:'cam',st:{stg:6}},{t:'Ξαναλέω τον στίχο, που τον ξέρω ήδη',weak:'mem',st:{emo:5}},{t:'Χοροπηδάω και μένω χωρίς ανάσα',weak:'bre',st:{agil:6}},{t:'Στέκομαι σαν ντουλάπα',weak:'stiff',st:{power:5}}]},
{q:'Τι λένε για τη φωνή σου όσοι σε αγαπάνε;',o:[
 {t:'Ότι σπάει στο σωστό σημείο',tm:'b',st:{emo:7}},{t:'Ότι ακούγεται ως απέναντι',tm:'m',st:{power:8}},{t:'Ότι είναι σαν ζεστό νερό',tm:'s',st:{warm:8}},{t:'Ότι κατεβαίνει στο υπόγειο και ανάβει φως',tm:'d',st:{lo:10}},{t:'Ότι δεν μοιάζει με κανενός',tm:'e',st:{uniq:8}}]},
{q:'Και τι δεν έχεις πει ακόμα σε κανέναν;',o:[
 {t:'Ότι έχω ένα τετράδιο με δικά μου τραγούδια',sec:'έχει ένα τετράδιο με δικά του τραγούδια',st:{uniq:4,emo:3}},{t:'Ότι παράτησα τη δουλειά μου για αυτό',sec:'παράτησε τη δουλειά για αυτό',st:{nerv:6,emo:5}},{t:'Ότι έκανα αίτηση για κάποιον άλλον και με πήραν εμένα',sec:'είχε κάνει αίτηση για κάποιον άλλον',st:{stg:5}},{t:'Ότι κάποιος στην πρώτη σειρά δεν ξέρει γιατί τον κάλεσα',sec:'κάλεσε κάποιον στην πρώτη σειρά χωρίς να του πει γιατί',st:{emo:7,nerv:4}}]}];
K.voiceFrom=function(base,ans){
  const p=Object.assign({custom:1,always:1,tier:3,timbre:'w',genres:['pop'],weak:'ner',want:'truth',quote:'Θα τα πω τραγουδώντας.',why:'Ήρθε να ακουστεί.',secret:'δεν το έχει πει ακόμη'},base);
  const add={}; ans.forEach((a,i)=>{const o=K.PAST[i].o[a]; if(o.g)p.genres=o.g.slice(); if(o.tm)p.timbre=o.tm; if(o.want)p.want=o.want; if(o.weak)p.weak=o.weak; if(o.sec)p.secret=o.sec; for(const k in o.st)add[k]=(add[k]||0)+o.st[k];});
  p.st=K.mkStats(p.id,3,p.timbre,p.weak); for(const k in add)p.st[k]=clamp(p.st[k]+add[k],20,95); return p;
};
/* ---------- η ακρόασή σου ---------- */
K.VPARTS=[
[{t:'Μπαίνεις ψιθυριστά',k:'warm',g:'Έσκυψαν όλοι μπροστά για να σε ακούσουν.',b:'Ο ψίθυρος χάθηκε κάτω από το πιάνο.'},{t:'Μπαίνεις με όλη τη φωνή',k:'power',g:'Η πρώτη λέξη έφτασε στον τοίχο και γύρισε.',b:'Βγήκε πιο δυνατά απ’ όσο ήθελες. Λίγο στραβά κιόλας.'},{t:'Αφήνεις ένα μέτρο σιωπή',k:'uniq',g:'Η σιωπή έκανε πιο πολλή δουλειά από τη νότα.',b:'Κάποιος στο κοινό νόμισε ότι ξέχασες τα λόγια.'}],
[{t:'Λες τον στίχο σαν να τον λες σε κάποιον',k:'emo',g:'Τον είπες. Κάποιος στην πίσω σειρά απάντησε με ένα «αχ».',b:'Σκέφτηκες το πρόσωπο και έχασες τη λέξη.'},{t:'Πειράζεις τη μελωδία',k:'agil',g:'Η μελωδία γύρισε από άλλο δρόμο και βγήκε πιο όμορφη.',b:'Βρέθηκες σε γειτονική νότα. Ευγενική, αλλά λάθος.'},{t:'Μένεις πιστά στο τραγούδι',k:'tech',g:'Κάθε νότα στη θέση της. Ο μαέστρος έγνεψε.',b:'Σωστό και λίγο αόρατο.'}],
[{t:'Κάνεις ένα βήμα προς τις καρέκλες',k:'stg',g:'Τραγουδάς σε τέσσερις πλάτες σαν να είναι πρόσωπα.',b:'Μπλέχτηκε το καλώδιο. Το έκανες χορογραφία.'},{t:'Κλείνεις τα μάτια',k:'emo',g:'Για δέκα δευτερόλεπτα δεν ήσουν σε εκπομπή.',b:'Άνοιξες τα μάτια και είχες γυρίσει προς την κουρτίνα.'},{t:'Κατεβαίνεις μια οκτάβα',k:'lo',g:'Κατέβηκες και η αίθουσα κατέβηκε μαζί σου.',b:'Εκεί κάτω είχε λιγότερο αέρα απ’ όσο θυμόσουν.'}],
[{t:'Πας για την ψηλή νότα',k:'hi',g:'Την έπιασες, και την κράτησες, και σε κράτησε.',b:'Την άγγιξες. Εκείνη έκανε πως δεν σε γνωρίζει.'},{t:'Τελειώνεις σχεδόν χωρίς φωνή',k:'emo',g:'Το τέλος ακούστηκε περισσότερο από το ρεφρέν.',b:'Κόπηκε ένα δευτερόλεπτο πριν το θέλεις.'},{t:'Τα δίνεις όλα στο τελευταίο ρεφρέν',k:'power',g:'Οι προβολείς έμοιαζαν να σε ακολουθούν αυτοί.',b:'Τα έδωσες όλα και έμεινε ένα «ουφ» στο μικρόφωνο.'}]];
H.vaud=function(S,t){ S.va={id:S.me,ai:t.cur.ai,turned:[],mod:0,part:0,lk:[0,1,2,3].map(()=>({n:0,l:rr(S,-6,6)}))}; ask(S,{type:'vsong',opts:K.songOptions(S,[S.me])}); };
A.vsong=function(S,p,a){ const o=p.opts.find(x=>x.s===a.s)||p.opts[0], s=song(S,o.s); K.useSong(S,s.id); S.va.song=s.id; S.va.mod=(K.fitOf(per(S,S.me),s)-.7)*26; front(S,{t:'vpart'}); };
H.vpart=function(S){ const v=S.va; if(v.part===3) front(S,{t:'askNote',slot:'aud'}); ask(S,{type:'vpart',part:v.part,song:v.song,turned:v.turned.slice(),last:v.last}); };
A.vpart=function(S,p,a){
  const v=S.va,q=per(S,S.me),c=K.VPARTS[v.part][clamp(a.i|0,0,2)],x=q.st[c.k],ok=R(S)*100<clamp(x+14-(S.P[S.me].dn||0)*.2-(q.st.nerv-45)*.15,18,94); v.mod+=ok?5.5:-3.5; v.last={t:ok?c.g:c.b,ok,k:c.k};
  v.part++; if(v.part<4){K.vJudges(S);front(S,{t:'vpart'});}
};
K.vJudges=function(S,fin){
  const v=S.va,q=per(S,S.me); for(const j of shuffle(S,[0,1,2,3])){ if(v.turned.some(x=>x.j===j)||K.free(S,j)<=0)continue; const sc=K.judgeScore(S,j,q,fin?4:v.part,v.turned.map(x=>x.j),v.lk[j])+v.mod; if(sc>K.threshold(S,j)+(4-(fin?4:v.part))*4-2){v.turned.push({j,t:fin?.95:v.part/4-.1});} }
};
H.vaudEnd=function(S){
  const v=S.va; K.vJudges(S,true); const on=v.turned; if(!on.length){ K.drop(S,S.me,'blind'); S.P[S.me].from=-1; S.P[S.me].late0=1; ask(S,{type:'msg',title:'Καμία καρέκλα',lines:[v.last.t,'Οι τέσσερις πλάτες γύρισαν μαζί, για να σε δουν. «Μη φύγεις μακριά», λέει κάποιος. «Κρατάμε εφεδρεία.»'],ids:[S.me]}); return; }
  ask(S,{type:'vchoose',on:on.map(x=>x.j),last:v.last});
};
A.vchoose=function(S,p,a){ const j=p.on.includes(a.j)?a.j:p.on[0]; join(S,S.me,j); S.P[S.me].trust=clamp(52+(K.tasteOf(S,j,per(S,S.me))-60)*.5,35,75); album(S,'gold',fmt('Γύρισαν '+p.on.length+' και διάλεξες {JA}.',{j:judge(S,j)}),[S.me]); };
/* ---------- η νότα ---------- */
H.askNote=(S,t)=>ask(S,{type:'note',slot:t.slot,song:t.slot==='aud'?S.va.song:t.slot==='duel'?S.cur.songs[S.me]:S.lv.songs[S.me]});
A.note=function(S,p,a){ const q=clamp(a.q===undefined?.5:a.q,0,1), v=(q-.45)*16; S.noteN=(S.noteN||0)+1; if(p.slot==='aud'){S.va.mod+=(q-.4)*16;front(S,{t:'vaudEnd'});return;} const X=p.slot==='duel'?S.cur:S.lv; X.prep[S.me]=sumPrep(X.prep[S.me],{tech:v,stg:v*.5}); };
/* ---------- μονομαχία ---------- */
H.vduel=function(S){ const c=S.cur, me=S.me, others=c.ids.filter(i=>i!==me);
  if(c.kind==='battle'){ const L=K.songPool(S,c.ids,{duet:1}),x=L[ri(S,Math.min(6,L.length))].s; K.useSong(S,x.id); c.ids.forEach(i=>c.songs[i]=x.id); const h=K.autoHours(S,c.j,c.ids,6,.6); c.ids.forEach(i=>{c.prep[i]=sumPrep(c.prep[i],K.prepOf(S,c.j,i,h[i],x,'duo'));});
    front(S,{t:'msg',title:'Battle',lines:[fmt('{^JN} σε βάζει απέναντι '+others.map(i=>K.G.S(per(S,i).name,per(S,i).g)).join(' και ')+'. Τραγούδι: «'+x.title+'».',{j:judge(S,c.j)})],ids:c.ids},{t:'askVreh',n:1},{t:'askVreh',n:2},{t:'askNote',slot:'duel'},{t:'dShow'}); return; }
  others.forEach(i=>{const L=K.songPool(S,[i]),x=L[ri(S,Math.min(6,L.length))].s;K.useSong(S,x.id);c.songs[i]=x.id;const h=K.autoHours(S,c.j,[i],2,.6);c.prep[i]=sumPrep(c.prep[i],K.prepOf(S,c.j,i,h[i],x,'solo'));});
  front(S,{t:'msg',title:'Knockout',lines:['Απέναντι σε '+others.map(i=>K.G.A(per(S,i).name,per(S,i).g).replace(/^/,'')).join(' και ')+'. Τραγουδάει ο καθένας το δικό του.'],ids:c.ids},{t:'dSongK',id:me},{t:'vHoursK'},{t:'askNote',slot:'duel'},{t:'dShow'});
};
H.vHoursK=S=>ask(S,{type:'hours',ids:[S.me],total:3,slot:'knock'});
H.askVreh=function(S,t){ const k=fresh(S,'vreh',K.vreh.map((_,i)=>i)); ask(S,{type:'vreh',n:t.n,k,a:S.me,b:S.cur.ids.find(i=>i!==S.me)}); };
A.vreh=function(S,p,a){ const e=K.vreh[p.k]; K.applyFx(S,e.o[clamp(a.i|0,0,e.o.length-1)].fx,{a:p.a,b:p.b,prep:S.cur}); };
/* ---------- γεγονότα από την πλευρά σου ---------- */
H.vevent=function(S,t){
  const me=S.me,P=S.P[me]; if(P.t<0||P.st!=='in')return; const w=S.weeks[S.week].type,ph={blind:'b',battle:'d',knock:'d',cross:'d',playoffs:'p',live:'l',final:'f'}[w]; if(w==='blind'&&!P.aud&&P.t<0)return;
  const due=S.fu.findIndex(f=>f.w<=S.week&&(!f.b||S.T[P.t].m.includes(f.b))); if(due>=0){const f=S.fu.splice(due,1)[0];ask(S,{type:'event',e:f.id,a:me,b:f.b,j:S.T[P.t].judge});return;}
  const mates=S.T[P.t].m.filter(i=>i!==me&&!per(S,i).duo), ok=K.vevents.filter(e=>e.slot!=='f'&&!S.evUsed[e.id]&&(e.slot==='any'||e.slot===t.slot||t.slot==='any')&&(e.ph==='*'||e.ph.includes(ph))&&(!e.cast.includes('2')||mates.length)); if(!ok.length||!chance(S,.85))return;
  const e=pick(S,ok); S.evUsed[e.id]=1; ask(S,{type:'event',e:e.id,a:me,b:e.cast.includes('2')?pick(S,mates):null,j:S.T[P.t].judge});
};
/* ---------- τέλος ---------- */
K.voiceOut=function(S){ if(S.vout)return; S.vout={w:S.week,type:S.weeks[S.week].type,left:K.alive(S).length+1}; S.fast=false; front(S,{t:'vOut'}); };
H.vOut=S=>ask(S,{type:'vOut',ph:S.vout.type,left:S.vout.left});
A.vOut=S=>{S.fast=true;};
K.voiceEnd=function(S){
  const q=per(S,S.me),P=S.P[S.me],win=S.champ===S.me, place=win?1:S.finalRows&&S.finalRows.some(r=>r.id===S.me)?S.finalRows.findIndex(r=>r.id===S.me)+1:S.vout?S.vout.left:12;
  S.fast=false; const old=S.career&&S.career.vc; const st=Object.assign({},q.st); st.tech=clamp(st.tech+Math.min(14,(P.dt||0)*.6),20,95); st.emo=clamp(st.emo+Math.min(14,(P.de||0)*.6),20,95); st.stg=clamp(st.stg+Math.min(14,(P.ds||0)*.7),20,95); st.nerv=clamp(st.nerv-8,10,95);
  const p=Object.assign({},q,{st:Object.fromEntries(Object.entries(st).map(([k,v])=>[k,Math.round(v)]))});
  const vc=K.vcNew(p,{place,pop:P.pop,win,friends:Object.keys(S.P).filter(i=>i!==S.me&&S.P[i].hist.length&&!per(S,i).duo).sort((a,b)=>S.P[b].pop-S.P[a].pop).slice(0,14).map(i=>({n:per(S,i).name,g:per(S,i).g,pop:Math.round(S.P[i].pop),win:i===S.champ,genre:per(S,i).genres[0]})),seed:S.rs^977,judge:P.from>=0?judge(S,P.from).id:P.t>=0?judge(S,P.t).id:null});
  const car={role:'voice',season:S.season,vc,album:((S.career&&S.career.album)||[]).concat(S.album).slice(-120),champs:[{id:S.champ,n:per(S,S.champ).name,s:S.season,mine:win,look:per(S,S.champ).look}],seen:{},history:[]};
  ask(S,{type:'vEnd',win,place,champ:S.champ,pop:Math.round(P.pop),fans:vc.fans,hist:P.hist,car});
};
A.vEnd=function(S,p){ S.done=true; S.endCar=p.car; };
const oldAuto=K.auto;
K.autoVoice=function(S,p){ switch(p.type){ case 'vsong': return {s:p.opts[ri(S,3)].s}; case 'vpart': return {i:ri(S,3)}; case 'note': return {q:R(S)}; case 'vchoose': return {j:pick(S,p.on)}; case 'vreh': return {i:ri(S,K.vreh[p.k].o.length)}; default: return {}; } };

/* ================= ΚΑΡΙΕΡΑ ΜΕΤΑ ΤΟ ΣΟΟΥ ================= */
K.vcNew=function(p,o){
  const f=Math.round((o.win?9000:Math.max(600,6500-o.place*330))*(.6+o.pop/120)/50)*50;
  return {p,fans:f,buzz:clamp(Math.round((o.win?75:60-o.place)+o.pop*.2),12,95),energy:80,money:o.win?6000:1500,month:0,left:2,rs:o.seed|0,songs:[],albums:[],shows:[],tours:0,friends:o.friends||[],judge:o.judge,win:!!o.win,place:o.place,used:{},evUsed:{},log:[],mile:{},fee:1,news:[],chart:null,awards:[],label:null};
};
const MON=['Ιανουάριος','Φεβρουάριος','Μάρτιος','Απρίλιος','Μάιος','Ιούνιος','Ιούλιος','Αύγουστος','Σεπτέμβριος','Οκτώβριος','Νοέμβριος','Δεκέμβριος'];
K.monthName=C=>MON[C.month%12]+', χρονιά '+(Math.floor(C.month/12)+1);
const grow=(C,n)=>{if(n>0)n=n*.8/(1+Math.pow(C.fans/26000,1.15)); /* όσο μεγαλώνεις, τόσο πιο δύσκολα βρίσκεις κάποιον που δεν σε ξέρει */ C.fans=Math.max(100,Math.round(C.fans+n));}, bz=(C,n)=>{C.buzz=clamp(Math.round(C.buzz+n),0,100);}, en=(C,n)=>{C.energy=clamp(Math.round(C.energy+n),0,100);}, mo=(C,n)=>{C.money=Math.round(C.money+n);};
K.VENUES=[{k:'bar',n:'Μπαράκι με πάγκο',cap:80,cost:150,fee:8,need:0},{k:'stage',n:'Μουσική σκηνή',cap:350,cost:1100,fee:9,need:1500},{k:'theatre',n:'Ανοιχτό θέατρο',cap:1800,cost:9500,fee:14,need:12000},{k:'arena',n:'Στάδιο μπάσκετ',cap:9000,cost:48000,fee:14,need:70000}];
K.PROD=[{k:'home',n:'Σπίτι, με παλτά στους τοίχους',c:0,q:-4},{k:'studio',n:'Κανονικό στούντιο',c:900,q:4},{k:'big',n:'Μεγάλος παραγωγός',c:4500,q:10}];
/* πόσο καλό βγήκε ένα τραγούδι: τεχνική, συναίσθημα, χαρακτήρας, παραγωγή, η νότα και λίγη τύχη */
K.songQ=function(C,o){ const s=C.p.st,g=C.p.genres.includes(o.genre)?6:0; const r=[['Φωνή',(s.tech*.3+s.emo*.32+s.uniq*.2)*.92],['Είδος που σου πάει',g],['Παραγωγή',K.PROD.find(x=>x.k===o.prod).q+(C.label?3:0)],['Η νότα στο στούντιο',(o.note-.45)*16],['Κούραση',C.energy<30?-6:0],['Τύχη',rr(C,-5,5)]]; return {q:clamp(Math.round(r.reduce((a,b)=>a+b[1],0)+8),5,99),r:r.map(x=>[x[0],Math.round(x[1])])}; };
K.vcAct=function(C,a){
  const out={lines:[],chips:[]}, f0=C.fans,b0=C.buzz,e0=C.energy,m0=C.money, L=t=>out.lines.push(t); C.left--;
  if(a.t==='single'){ mo(C,-K.PROD.find(x=>x.k===a.prod).c); en(C,-18); const q=K.songQ(C,a); C.songs.push({t:a.title,genre:a.genre,q:q.q,m:C.month,score:q.q*.62+C.buzz*.25+Math.log10(C.fans)*4.4+rr(C,-3,3),peak:99,wk:0}); out.q=q; bz(C,8+(q.q-55)*.4); grow(C,C.fans*(q.q-40)/220+q.q*6); L('Το «'+a.title+'» κυκλοφόρησε. '+(q.q>=80?'Τρεις σταθμοί το έβαλαν πριν προλάβεις να τους το στείλεις.':q.q>=65?'Το σιγοτραγουδάει ήδη ο ταμίας στο σούπερ μάρκετ.':q.q>=50?'Οι δικοί σου το λατρεύουν. Οι υπόλοιποι το σκέφτονται.':'Ακούστηκε κυρίως στο δικό σου κινητό.')); if(C.songs.length===1)mile(C,'first','Το πρώτο μου τραγούδι: «'+a.title+'».'); }
  if(a.t==='club'){ const pay=Math.round((350+C.fans*.05+C.buzz*8)/10)*10; mo(C,pay); en(C,-26); grow(C,120+C.buzz*4); bz(C,2); C.wear=(C.wear||0)+1; L(pick(C,['Οκτώ βράδια σε μαγαζί. Κάποιος ζήτησε τρεις φορές το ίδιο τραγούδι και το πλήρωσε με γαρίφαλα.','Ο ιδιοκτήτης είπε «χαμηλά». Μετά βγήκε από την κουζίνα και είπε «ψηλά».','Σε ένα τραπέζι χώρισαν, σε άλλο τα ξαναβρήκαν. Εσύ έκανες και για τους δύο μουσική.','Τραγούδησες ως τις τέσσερις. Στις πέντε σε κέρασαν σούπα.'])+' Πληρώθηκες '+pay+' ευρώ.'); }
  if(a.t==='gig'){ const v=K.VENUES.find(x=>x.k===a.v), hits=C.songs.filter(s=>s.peak<=10).length, want=C.fans*(.012+C.buzz/4200+hits*.004)*rr(C,.85,1.15), sold=Math.min(v.cap,Math.round(want)), full=sold/v.cap; const inc=sold*v.fee-v.cost; mo(C,inc); en(C,-24); const perf=clamp(C.p.st.stg*.4+C.p.st.emo*.3+C.p.st.tech*.3+(a.note-.45)*18-(C.energy<25?8:0),5,99); grow(C,sold*(perf-35)/55); bz(C,full>.9?12:full>.5?5:-6); C.shows.push({v:v.k,m:C.month,sold,full:Math.round(full*100),perf:Math.round(perf)}); L(v.n+': '+sold+' εισιτήρια, '+Math.round(full*100)+'% γεμάτο. '+(full>.95?'Έμεινε κόσμος απ’ έξω και τραγουδούσε κι εκείνος.':full>.6?'Από τη σκηνή έμοιαζε γεμάτο. Σχεδόν ήταν.':'Στην πέμπτη σειρά καθόταν ένας κύριος. Στην έκτη, η σκιά του.')+' '+(perf>=78?'Και εσύ δεν ήθελες να κατέβεις.':perf>=60?'Καλή βραδιά, με μία μεγάλη στιγμή.':'Σου έφυγε το δεύτερο μισό.')); if(full>.95&&v.k!=='bar')mile(C,'full_'+v.k,'Γέμισε: '+v.n+'.'); }
  if(a.t==='album'){ const S3=a.songs.map(i=>C.songs[i]); mo(C,-3500); en(C,-34); const q=Math.round(clamp(S3.reduce((x,s)=>x+s.q,0)/S3.length+(new Set(S3.map(s=>s.genre)).size===1?4:0)+rr(C,-4,6),5,99)); const sales=Math.round(C.fans*(q/160)*(1+C.buzz/150)); C.albums.push({t:a.title,q,m:C.month,sales}); mo(C,sales*.9); grow(C,C.fans*.12+sales*.2); bz(C,14); S3.forEach(s=>s.on=C.albums.length-1); L('Ο δίσκος «'+a.title+'» πούλησε '+sales.toLocaleString('el-GR')+' αντίτυπα τον πρώτο μήνα. '+(q>=78?'Μια κριτική έγραψε μόνο: «Επιτέλους».':q>=60?'Οι κριτικές διαφωνούν μεταξύ τους. Καλό σημάδι.':'Μια κριτική επαίνεσε το εξώφυλλο. Πολύ.')); mile(C,'album'+C.albums.length,'Δίσκος: «'+a.title+'».'); }
  if(a.t==='tour'){ let inc=0,g=0; a.stops.forEach(k=>{const z=K.CITIES.find(x=>x.k===k);const s=Math.min(z.cap,Math.round(C.fans*z.f*(.5+C.buzz/110)*rr(C,.8,1.2)));inc+=s*8-z.cost;g+=s*.55;L(z.n+': '+s+' άνθρωποι. '+(s>=z.cap?'Πρόσθεσαν καρέκλες από το δημαρχείο.':s>z.cap*.5?z.g:z.b));}); mo(C,inc); en(C,-22-a.stops.length*9); grow(C,g); bz(C,9); C.tours++; mile(C,'tour1','Η πρώτη μου περιοδεία: '+a.stops.length+' πόλεις.'); }
  if(a.t==='lesson'){ mo(C,-300); en(C,-8); const k=a.k,v=Math.max(1,Math.round((100-C.p.st[k])*.09)); C.p.st[k]=clamp(C.p.st[k]+v,0,97); L('Ένας μήνας με δάσκαλο που δεν χαμογελάει. '+cap(K.STAT[k])+' καλύτερα.'); out.chips.push({t:cap(K.STAT[k]),n:'+'+v,v:1}); }
  if(a.t==='rest'){ en(C,46); bz(C,-5); C.wear=0; L(pick(C,['Κοιμήθηκες. Πολύ. Ένα πρωί ξύπνησες με μελωδία στο κεφάλι.','Πήγες σε νησί χωρίς σήμα. Σε αναγνώρισε μόνο μια κατσίκα.','Τρεις εβδομάδες δεν τραγούδησες ούτε στο μπάνιο.'])); }
  if(a.t==='tv'){ en(C,-12); const g=R(C)*100<C.p.st.stg+12; bz(C,g?13:4); grow(C,g?400+C.fans*.03:100); L(g?pick(C,['Στο πρωινό σε έβαλαν να τραγουδήσεις μαγειρεύοντας. Κάηκε το φαγητό, σώθηκε το ρεφρέν.','Ο παρουσιαστής σε ρώτησε για το σόου. Εσύ του τραγούδησες την απάντηση.']):'Μίλησες δώδεκα λεπτά. Κράτησαν τα οκτώ δευτερόλεπτα που ήπιες νερό.'); }
  if((C.wear||0)>=3){ C.p.st.tech=clamp(C.p.st.tech-2,20,97); C.wear=1; L('Ο λαιμός σου διαμαρτύρεται. Τα πολλά βράδια σε μαγαζιά κόστισαν λίγη τεχνική.'); }
  const d=(t,x,u)=>{if(x)out.chips.push({t,n:(x>0?'+':'−')+Math.abs(x).toLocaleString('el-GR')+(u||''),v:x});}; d('Οπαδοί',C.fans-f0);d('Συζήτηση',C.buzz-b0);d('Ενέργεια',C.energy-e0);d('Χρήματα',C.money-m0,' €');
  [[5000,'Πέντε χιλιάδες άνθρωποι ξέρουν το όνομά μου.'],[25000,'Είκοσι πέντε χιλιάδες οπαδοί.'],[100000,'Εκατό χιλιάδες οπαδοί. Εκατό!']].forEach(([n,t])=>{if(C.fans>=n)mile(C,'f'+n,t);});
  return out;
};
const mile=(C,k,t)=>{ if(C.mile[k])return; C.mile[k]=C.month+1; C.news.push(t); C.albumQ=(C.albumQ||[]).concat({k:'mile',t,y:K.monthName(C),s:1,w:0,look:[{n:C.p.name,look:C.p.look}]}); };
K.vcMile=mile;
K.CITIES=[{k:'ioa',n:'Ιωάννινα',cap:600,cost:900,f:.03,g:'Μετά σε πήγαν στη λίμνη, νύχτα.',b:'Οι λίγοι ήταν δυνατοί.'},{k:'pat',n:'Πάτρα',cap:900,cost:1200,f:.04,g:'Ήξεραν τα λόγια καλύτερα από σένα.',b:'Έπαιζε μεγάλος αγώνας. Κέρδισε ο αγώνας.'},{k:'thes',n:'Θεσσαλονίκη',cap:1600,cost:2400,f:.055,g:'Το κοινό δεν σε άφηνε. Ούτε το τρένο.',b:'Φάγατε πολύ καλά, πάντως.'},{k:'her',n:'Ηράκλειο',cap:1000,cost:1900,f:.04,g:'Σε σήκωσαν στα χέρια. Σε κατέβασαν το πρωί.',b:'Φύσαγε τόσο, που η αφίσα έφυγε για τη Θήρα.'},{k:'vol',n:'Βόλος',cap:700,cost:1000,f:.032,g:'Κάθε χειροκρότημα και ένα πιάτο.',b:'Έβρεξε μόνο πάνω από τη σκηνή.'},{k:'kav',n:'Καβάλα',cap:650,cost:1100,f:.03,g:'Τραγουδούσαν και από τα μπαλκόνια.',b:'Άνοιξες για μια χορωδία ΚΑΠΗ. Ήταν εξαιρετική.'},{k:'nic',n:'Λευκωσία',cap:1200,cost:2600,f:.042,g:'Στο τέλος δεν ήξερες ποιος χειροκροτούσε ποιον.',b:'Η βαλίτσα με τα κοστούμια πήγε αλλού.'},{k:'mun',n:'Μόναχο',cap:1100,cost:3400,f:.03,g:'Μια γιαγιά έκλαψε σε δύο γλώσσες.',b:'Ήταν ήσυχοι. Μετά έμαθες ότι αυτό είναι ενθουσιασμός.'}];
/* πίνακας επιτυχιών: τα δικά σου μαζί με παλιούς συμπαίκτες */
K.vcChart=function(C){
  C.songs.forEach(s=>{const age=C.month-s.m;s.now=s.score-age*5.5+C.buzz*.06;});
  C.riv=(C.riv||[]).filter(r=>C.month-r.m<4); while(C.riv.length<16){const f=C.friends.length&&chance(C,.45)?pick(C,C.friends):{n:pick(C,['Λάουρα Σένα','Κάι','Οι Κάτω Δεξιά','Νάντια Βελούδη','Στέφανος Δίχτυ','Ορχήστρα Πεζοδρομίου','Ρωξάνη Πυγολαμπίδα','Τρίο Ασφάλεια','Μπέτυ Στατική','Ιάσονας Κρύσταλλος'])};C.riv.push({n:f.n,t:pick(C,K.titleA)+' '+pick(C,K.titleB),v:rr(C,52,116),m:C.month});}
  C.riv.forEach(r=>{r.now=r.v-(C.month-r.m)*7;});
  const all=C.songs.filter(s=>s.now>30).map(s=>({t:s.t,n:C.p.name,v:s.now,me:s})).concat(C.riv.map(r=>({t:r.t,n:r.n,v:r.now}))).sort((a,b)=>b.v-a.v);
  all.forEach((x,i)=>{if(x.me){x.me.wk++;if(i+1<x.me.peak)x.me.peak=i+1;x.me.pos=i+1;}}); C.chart=all.slice(0,10).map((x,i)=>({i:i+1,t:x.t,n:x.n,me:!!x.me})); const top=all[0]; if(top&&top.me)mile(C,'no1','Νούμερο ένα: «'+top.t+'».'); const b=all.findIndex(x=>x.me); if(b>=0&&b<10){grow(C,(11-b)*90);} return C.chart;
};
K.vcMonth=function(C){ C.month++; C.left=2; bz(C,-6); en(C,12); const bills=Math.round((420+C.albums.length*60+C.fans*.025)/10)*10; mo(C,-bills); let l='Έφυγαν '+bills+' ευρώ σε ενοίκιο, ρεύμα και χορδές.'; const roy=Math.round(C.songs.reduce((a,s)=>a+Math.max(0,(s.now||0)-35)*3.2,0)); if(roy){mo(C,roy);l+=' Μπήκαν '+roy+' ευρώ από ραδιόφωνα.';} if(C.money<0){en(C,-10);l+=' Χρωστάς. Αυτό φαίνεται και στον ύπνο σου.';} K.vcChart(C); return l; };
K.vcEvent=function(C){ const ok=K.life.filter(e=>!C.evUsed[e.id]&&(!e.c||e.c(C))); if(!ok.length||!chance(C,.7))return null; const e=pick(C,ok); C.evUsed[e.id]=1; const f=C.friends.length?pick(C,C.friends):{n:'Βάσω',g:'f'}; return {id:e.id,f}; };
K.lifeFx=function(C,str){ const out=[]; (str||'').split(/\s+/).filter(Boolean).forEach(t=>{const m=t.match(/^([a-z]+)([+-]\d+)$/),v=+m[2],n={fans:'Οπαδοί',buzz:'Συζήτηση',en:'Ενέργεια',mo:'Χρήματα',tech:'Τεχνική',emo:'Συναίσθημα',stg:'Σκηνή',uniq:'Χαρακτήρας'}[m[1]]; if(m[1]==='fans')grow(C,v*Math.max(1,C.fans/8000));else if(m[1]==='buzz')bz(C,v);else if(m[1]==='en')en(C,v);else if(m[1]==='mo')mo(C,v);else C.p.st[m[1]]=clamp(C.p.st[m[1]]+v,20,97); out.push({t:n,n:(v>0?'+':'−')+Math.abs(v)+(m[1]==='mo'?' €':''),v});}); return out; };
})();
