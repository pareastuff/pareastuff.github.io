/* Ο Γάμος: δεδομένα και κανόνες. Καμία οθόνη εδώ, μόνο η αλήθεια του παιχνιδιού.
   Ο αρχηγός τρέχει το tick και το act, όλοι οι άλλοι διαβάζουν το S. Σόι 0 = της νύφης, σόι 1 = του γαμπρού. */
(function(R){
var D={
 TEAM:['της Μαρίνας','του Στράτου'],
 G:{takis:['Θείος Τάκης','Ψυχή της παρέας. Μετά το τρίτο κρασί ζητάει μικρόφωνο.'],litsa:['Θεία Λίτσα','Βλέπει τα πάντα, θυμάται τα πάντα, συγχωρεί τίποτα.'],marios:['Ο Μάριος','Ο πρώην της νύφης. Κανείς δεν ξέρει ποιος τον κάλεσε.'],manousos:['Ο Μανούσος','Κατέβηκε από τα Σφακιά. Δεν χορεύει, αν δεν τον παρακαλέσουν.'],papas:['Παπα-Γιώργης','Ευλογεί, τρώει για τρεις και φεύγει τελευταίος.'],soula:['Η Σούλα','Δεν έχει λείψει από γάμο από το 1998. Ανεβαίνει σε τραπέζια.'],giagia:['Γιαγιά Ευτέρπη','Δεν ακούει τίποτα. Τα λέει όλα, και τα λέει δυνατά.'],brian:['Ο Μπράιαν','Ξάδερφος από τη Μελβούρνη. Τα δείχνει όλα ζωντανά στο ίντερνετ.']},
 /* μυστικά: [α, β, κακό 1 / καλό 0, τι ξέρεις, τι γίνεται αν κάτσουν μαζί] */
 M:[['litsa','manousos',1,'Δεν μιλιούνται από το 2009, για ένα χωράφι.','Το χωράφι του 2009 ξαναμπήκε στο τραπέζι. Μαζί με ένα πιάτο.'],
  ['takis','papas',1,'Ο Τάκης λέει τολμηρά ανέκδοτα όποτε βλέπει ράσο.','Ο παπάς άκουσε το ανέκδοτο με την καλόγρια. Ολόκληρο.'],
  ['marios','giagia',1,'Η γιαγιά τον ήθελε για γαμπρό και το λέει ακόμα.','«Εσένα έπρεπε να πάρει!» Το άκουσε μέχρι και η ορχήστρα.'],
  ['soula','litsa',1,'Η Σούλα φόρεσε άσπρο στον γάμο της Λίτσας.','Η Λίτσα θυμήθηκε το άσπρο φόρεμα του 1998.'],
  ['brian','manousos',1,'Ο Μανούσος δεν θέλει να τον βγάζουν φωτογραφία. Για λόγους του.','Το κινητό του Μπράιαν βρέθηκε μέσα στη φασολάδα.'],
  ['takis','marios',1,'Ο Μάριος χρωστάει λεφτά στον Τάκη από τάβλι.','Ο Τάκης ζήτησε τα λεφτά του. Από το μικρόφωνο.'],
  ['brian','litsa',1,'Η Λίτσα μίλησε άσχημα για το κέτσαπ του Μπράιαν.','Ο Μπράιαν έβαλε κέτσαπ στο κοκκινιστό. Η Λίτσα σηκώθηκε.'],
  ['papas','soula',1,'Η Σούλα του έριξε κατά λάθος σαμπάνια στο ράσο, δύο φορές.','Τρίτη φορά σαμπάνια στο ράσο. Δεν ήταν λάθος.'],
  ['soula','takis',0,'Μαζί άνοιξαν κάποτε μαγαζί. Έκλεισε, αλλά χορεύουν τέλεια.','Τάκης και Σούλα πάνω στο τραπέζι. Όλοι όρθιοι!'],
  ['giagia','brian',0,'Η γιαγιά νομίζει ότι είναι ηθοποιός και τον λατρεύει.','Η γιαγιά φιλάει τον «ηθοποιό». Το είδαν 4.000 άνθρωποι ζωντανά.'],
  ['manousos','papas',0,'Ήταν μαζί φαντάροι. Κλαίνε όποτε βρεθούν.','Δύο παλιοί φαντάροι αγκαλιάζονται και κλαίνε. Κλαίει και ο σερβιτόρος.'],
  ['litsa','giagia',0,'Κουτσομπολεύουν παρέα τριάντα χρόνια.','Λίτσα και γιαγιά σχολιάζουν τα πάντα. Το καλύτερο τραπέζι.'],
  ['marios','soula',0,'Η Σούλα ψάχνει παρέα και ο Μάριος παρηγοριά.','Ο πρώην έφυγε από τη μέση. Χορεύει με τη Σούλα.'],
  ['takis','giagia',0,'Ο Τάκης είναι ο αγαπημένος της. Του κρατάει φαΐ.','Η γιαγιά ταΐζει τον Τάκη στο στόμα. Συγκίνηση.']],
 /* ζαβολιές: [όνομα, κέφι, χάνουν οι άλλοι, τι έγινε, ποιος φαίνεται] */
 Z:{mic:['Μικρόφωνο στον θείο Τάκη',1,3,'έδωσε μικρόφωνο στον θείο Τάκη','takis'],dj:['Ο DJ τα γυρίζει ανάποδα',1,3,'έβαλε τον DJ να τα γυρίσει ανάποδα','brian'],foto:['Παιδικές φωτογραφίες στον τοίχο',1,3,'έβγαλε τις παιδικές φωτογραφίες','giagia'],flas:['Φλας στα μούτρα τους',0,2,'έβαλε τον φωτογράφο να τους τυφλώνει','brian'],pik:['«Πικρό!» χωρίς σταματημό',1,2,'άρχισε να φωνάζει «Πικρό!»','soula'],krasi:['Χυμένο κρασί παντού',0,2,'έχυσε κρασί παντού','marios']},
 /* ρόλοι: [όνομα, δύναμη, κουμπί, πότε: a όταν κατηγορείτε, d στον χορό ή στην κατηγορία, - μόνη της] */
 RO:{mana:['Η Μάνα','Κλαίει, και η ζαβολιά που σας έκαναν ακυρώνεται.','Κλαίω','a'],pateras:['Ο Πατέρας','Δίνει φακελάκι στην ορχήστρα: +3 καμάρι.','Δίνω φακελάκι','d'],adelfi:['Η Αδελφή','Ρωτάει, και μαθαίνει κάποιον που δεν έφταιγε.','Ρωτάω γύρω','a'],ksad:['Ο Ξάδερφος','Έχει μία ζαβολιά παραπάνω, δική του.','','-'],koum:['Ο Κουμπάρος','Κάνει πρόποση: +2 κέφι.','Κάνω πρόποση','d'],pappous:['Ο Παππούς','Αν κατηγορήσετε λάθος, δεν χάνετε τίποτα.','Εγώ φταίω','a']},
 RL:['mana','ksad','adelfi','pateras','koum','pappous'],
 /* οι σκηνές με τη σειρά: k κλειδί, n χώρος, t μπελάς, h τι κάνεις, lo όποιος τα χάνει, ok τι μετράμε, b ρυθμός μουσικής, sc κλίμακα, p κάθε πόσα ms μετράει κάτι */
 SC:[{k:'ek',n:'Η εκκλησία',t:'Χάθηκαν οι βέρες!',h:'Βρες τη βέρα και πάτα την, όσες φορές προλάβεις.',lo:'δεν βρίσκει',ok:'βέρες βρέθηκαν',b:76,sc:0,p:2300},
  {k:'ei',n:'Η είσοδος',t:'Άνοιξαν οι ουρανοί!',h:'Σύρε το δάχτυλο και κράτα την ομπρέλα πάνω από το ζευγάρι.',lo:'βρέχεται',ok:'έμειναν στεγνοί',b:100,sc:1,p:600},
  {k:'fa',n:'Το φαγητό',t:'Λείπουν μερίδες!',h:'Δώσε σε καθένα ό,τι ζητάει. Αν ξαναέρθει ο ίδιος, έφαγε ήδη!',lo:'μπερδεύτηκε',ok:'σωστά πιάτα',b:104,sc:0,p:2000},
  {k:'xo',n:'Ο χορός',t:'Ανοίγει η πίστα!',h:'Πάτα κάθε κουμπί τη στιγμή που η νότα φτάνει στη γραμμή.',lo:'χάνει βήματα',ok:'σωστά βήματα',b:112,sc:1,p:536},
  {k:'to',n:'Η τούρτα',t:'Γέρνει!',h:'Κράτα την όρθια: σύρε το δάχτυλο αντίθετα από εκεί που πέφτει.',lo:'του γέρνει',ok:'την κράτησαν όρθια',b:120,sc:2,p:600}],
 BOT:['Βαγγελίτσα','Σταύρος','Κική','Θανάσης','Ρούλα','Μπάμπης','Φρόσω','Λευτέρης']
};
var T={role:25000,seat:20000,seatB:2600,ent:7000,prk:50000,rdy:6500,sco:8000,acc:35000,rev:9000,int:9500,spw:75000,spr:6500,spv:30000,spx:8000,sel:45000,env:60000,tra:45000,trb:11000,enr:4300,enx:10000,awd:15000,box:7500},DAN=32000,HOLD=2200,FX=7000;
function rnd(n){return Math.floor(Math.random()*n)}
function shuf(a){a=a.slice();for(var i=a.length;i>1;){var j=rnd(i--),t=a[i];a[i]=a[j];a[j]=t}return a}
function lobby(){return{g:"gamos",ph:"lob",side:{},bots:1,len:5,cp:0,pl:0,cz:null,trt:0,q:{}}}
function team(S,t){var r=[];S.P.forEach(function(p,i){if(p.t===t)r.push(i)});return r}
function act_(S,i){var p=S.P[i];return p&&(p.bot||p.on)}
/* ποιος ανήκει πού, πριν αρχίσει: όσοι δεν διάλεξαν πάνε στο μικρότερο σόι */
function sides(S,L){var c=[0,0],o={};L.forEach(function(p){var s=S.side[p.u];if(s===0||s===1){o[p.u]=s;c[s]++}});L.forEach(function(p){if(o[p.u]===undefined){var s=c[0]<=c[1]?0:1;o[p.u]=s;c[s]++}});return o}
function start(L,S0,now){if(D.set)D.set(S0.cp|0,S0.cz,S0.pl|0);var sd=sides(S0,L.slice(0,12)),S={g:'gamos',ph:S0.sk?'role':'int',ii:0,sk:1,dl:now+(S0.sk?T.role:T.int),kf:6,sc:[10,10],P:[],q:{},rd:[],sg:0,mem:[],bots:S0.bots,len:S0.len,cp:S0.cp|0,pl:S0.pl|0,cz:S0.cz||null,trt:S0.trt?1:0,side:sd};
 L.slice(0,12).forEach(function(p){S.P.push({u:p.u,n:p.n,t:sd[p.u],on:1,bot:0,pw:0})});
 /* ποτέ παραπάνω από έξι σε ένα σόι */
 [0,1].forEach(function(t){while(team(S,t).length>6)S.P[team(S,t).pop()].t=1-t});
 var bn=shuf(D.BOT).filter(function(b){return!S.P.some(function(p){return p.n===b})});
 if(S0.bots)[0,1].forEach(function(t){while(team(S,t).length<2)S.P.push({u:'bot'+S.P.length,n:bn.pop(),t:t,on:1,bot:1,pw:0})});
 /* χωρίς βοηθούς, κανένα σόι άδειο */
 [0,1].forEach(function(t){if(!team(S,t).length){var o=team(S,1-t);S.P[o[o.length-1]].t=t}});
 [0,1].forEach(function(t){var r=D.RL.slice(0,Math.max(4,team(S,t).length)),f=shuf(r);team(S,t).forEach(function(i){S.P[i].r=f.pop()})});
 /* τέσσερα κακά και δύο καλά μυστικά. Κάθε σόι μαθαίνει δύο κακά και ένα καλό, άλλα από το απέναντι */
 var ix=D.M.map(function(x,i){return i}),bad=shuf(ix.filter(function(i){return D.M[i][2]})).slice(0,4),good=shuf(ix.filter(function(i){return!D.M[i][2]&&!bad.some(function(b){return D.M[b][0]+D.M[b][1]===D.M[i][0]+D.M[i][1]})})).slice(0,2);
 S.sec=[[bad[0],bad[1],good[0]],[bad[2],bad[3],good[1]]];S.go=shuf(Object.keys(D.G));S.tb=[['','',''],['','',''],['','','']];S.by={};S.tn=0;S.who=-1;S.t0t=rnd(2);
 /* προδότης: μόνο αν το θέλετε, από 6 ανθρώπους και πάνω, ένας σε κάθε σόι */var hu=[0,1].map(function(t){return team(S,t).filter(function(i){return!S.P[i].bot})});if(S0.trt&&hu[0].length+hu[1].length>=6&&hu[0].length>1&&hu[1].length>1)S.dbl=[hu[0][rnd(hu[0].length)],hu[1][rnd(hu[1].length)]];
 
 /* γρήγορος γάμος: τρεις σκηνές, πάντα με χορό και τούρτα */S.sq=S.len===3?[rnd(3),3,4]:[0,1,2,3,4];return S}
function sc(S){return D.SC[S.sq[S.sg]]}
/* ποιος βάζει τώρα: τα σόγια εναλλάξ, και μέσα στο σόι ένας ένας */
function seatTurn(S,now){var t=(S.t0t+S.tn)%2,L=team(S,t).filter(function(i){return act_(S,i)});if(!L.length)L=team(S,t);S.who=L[Math.floor(S.tn/2)%L.length];S.dl=now+(S.P[S.who].bot?T.seatB:T.seat)}
function free(S){var f=[];S.tb.forEach(function(t,a){t.forEach(function(x,b){if(!x)f.push([a,b])})});return f}
function seat(S,a,b,now){if(S.ph!=='seat'||!S.tb[a]||S.tb[a][b]!=='')return false;var g=S.go[S.tn];S.tb[a][b]=g;S.by[g]=(S.t0t+S.tn)%2;S.last=[a,b];S.tn++;
 if(S.tn>=S.go.length){events(S);S.ei=0;S.ph='ent';ent(S,now)}else seatTurn(S,now);return true}
/* τι έγινε στα τραπέζια: το κακό το πληρώνει και το καλό το παίρνει όποιο σόι έβαλε τον δεύτερο */
function events(S){S.ev=[];S.sec[0].concat(S.sec[1]).forEach(function(m){var x=D.M[m],ta=-1;S.tb.forEach(function(t,i){if(t.indexOf(x[0])>=0&&t.indexOf(x[1])>=0)ta=i});if(ta<0)return;var g=S.go.indexOf(x[0])>S.go.indexOf(x[1])?x[0]:x[1];S.ev.push({m:m,ta:ta,t:S.by[g],kn:S.sec[0].indexOf(m)>=0?0:1})});S.ev.sort(function(a,b){return D.M[a.m][2]-D.M[b.m][2]})}
function ent(S,now){if(S.ei<S.ev.length){var e=S.ev[S.ei],x=D.M[e.m];if(x[2]){S.sc[e.t]-=2;S.kf-=1;S.mem.push({k:'fight',m:e.m,t:e.t,kn:e.kn})}else{S.sc[e.t]+=3;S.kf=Math.min(10,S.kf+1);S.mem.push({k:'love',m:e.m,t:e.t})}S.dl=now+T.ent}else if(!S.ev.length&&S.ei===0){S.ei=1;S.dl=now+4500}else prk(S,now)}
function prk(S,now){S.ph='prk';S.pk=[[],[]];S.rd=[];S.dl=now+T.prk}
function deal(S){S.hz=[];[0,1].forEach(function(t){var z=Object.keys(D.Z),L;S.pk[t]=S.pk[t].filter(function(k,i,a){return D.Z[k]&&a.indexOf(k)===i}).slice(0,3);shuf(z).forEach(function(k){if(S.pk[t].length<3&&S.pk[t].indexOf(k)<0)S.pk[t].push(k)});
  L=shuf(team(S,t).filter(function(i){return act_(S,i)}));if(!L.length)L=team(S,t);S.pk[t].forEach(function(k,i){S.hz.push({k:k,p:L[i%L.length],u:0})});
  team(S,t).forEach(function(i){if(S.P[i].r==='ksad'){var l=z.filter(function(k){return S.pk[t].indexOf(k)<0});S.hz.push({k:l[rnd(l.length)],p:i,u:0,x:1})}})})}
function rdy(S,now){S.ph='rdy';S.seed=1+rnd(99999);S.st={};S.fx=[];S.vt={};S.out={};S.nul={};S.pp={};S.dl=now+T.rdy;S.t0=S.dl}
function dance(S,now){S.ph='dan';S.t0=S.dl;S.dl=S.t0+DAN;S.bt={};S.P.forEach(function(p,i){if(p.bot){S.bt[i]={h:mine(S,i).length&&Math.random()<.55?S.t0+8000+rnd(14000):0,s:.5+Math.random()*.38}}})}
function mine(S,i){return S.hz.filter(function(h){return h.p===i&&!h.u})}
/* κάθε σόι μπορεί να κάνει μία ζαβολιά σε κάθε τραγούδι */
function fire(S,i,now,k){if(S.ph!=='dan'||now<S.t0+3000||now>S.dl-5000)return false;var t=S.P[i].t;if(S.fx.some(function(f){return f.t===t}))return false;var h=mine(S,i).filter(function(h){return!k||h.k===k})[0];if(!h)return false;h.u=1;S.fx.push({k:h.k,t:t,p:i,at:now,to:now+FX});S.kf-=D.Z[h.k][1];S.sc[1-t]-=D.Z[h.k][2];return true}
/* οι νότες του χορού: [ώρα σε ms από την αρχή, κουμπί 0-2]. Ίδιες για όλους */
function notes(S,seed){var b=60000/D.SC[3].b,r=seed,o=[],nx=function(){r=(r*16807)%2147483647;return r/2147483647},t=b*4,l=-1,k=0;while(t<DAN-1800){var c;do c=Math.floor(nx()*3);while(c===l&&nx()<.65);o.push([Math.round(t),c]);l=c;k++;var q=nx();t+=q<.2?b/2:q<.9?b:b*2}return o}
function acc(S,i){var x=S.st[i];return x&&x[0]+x[1]>0?x[0]/(x[0]+x[1]):0}
function avg(S,t){var L=team(S,t).filter(function(i){return act_(S,i)});if(!L.length)return 0;return L.reduce(function(a,i){return a+acc(S,i)},0)/L.length}
function score(S,now){S.ph='sco';S.dl=now+T.sco;S.av=[avg(S,0),avg(S,1)];var g=S.av.map(function(a){return Math.round(a*5)}),w=Math.abs(S.av[0]-S.av[1])<.015?-1:S.av[0]>S.av[1]?0:1;if(w>=0)g[w]+=2;S.gn=g;S.sc[0]+=g[0];S.sc[1]+=g[1];S.win=w;var m=(S.av[0]+S.av[1])/2;S.kd=m>=.7?1:m<.35?-1:0;S.kf=Math.min(10,S.kf+S.kd);
 var b=-1;S.P.forEach(function(p,i){if(act_(S,i)){p.ta=(p.ta||0)+acc(S,i);p.tn=(p.tn||0)+1}if(b<0||acc(S,i)>acc(S,b))b=i});S.best=b}
function accuse(S,now){if(!S.fx.length)return after(S,now);S.ph='acc';S.dl=now+T.acc;S.bt={};S.P.forEach(function(p,i){if(p.bot)S.bt[i]={v:now+4000+rnd(9000)}})}
function victims(S){return S.fx.map(function(f){return 1-f.t})}
/* ποιον δείχνουν οι περισσότεροι. -1 = κανέναν */
function verdict(S,t){var c={},b=-1,n=0;team(S,t).forEach(function(i){var v=S.vt[i];if(v===undefined)return;c[v]=(c[v]||0)+(S.P[i].bot?.9:1);if(c[v]>n){n=c[v];b=v}});return b}
function voted(S){var hum=S.P.some(function(p,i){return!p.bot&&p.on&&victims(S).indexOf(p.t)>=0&&!S.nul[p.t]});return victims(S).every(function(t){return S.nul[t]||team(S,t).every(function(i){return!act_(S,i)||S.vt[i]!==undefined})})}
function reveal(S,now){S.ph='rev';S.dl=now+T.rev;S.rs=S.fx.map(function(f){var t=1-f.t,z=D.Z[f.k],v,k;if(S.nul[t]){S.sc[t]+=z[2];S.mem.push({k:'cry',z:f.k,p:f.p,c:S.nul[t]-1});return{z:f.k,p:f.p,t:t,r:'cry',c:S.nul[t]-1}}v=verdict(S,t);if(v===f.p){S.sc[t]+=z[2];S.sc[f.t]-=z[2]*2;k='hit'}else if(v>=0){S.P[v].fa=(S.P[v].fa||0)+1;k=S.pp[t]?'pap':'miss';if(k==='miss')S.sc[t]-=2}else k='none';S.mem.push({k:'zav',z:f.k,p:f.p,v:v,r:k});return{z:f.k,p:f.p,v:v,t:t,r:k}})}
function after(S,now){if(S.kf<=0)return fin(S,now);if(S.sq[S.sg]===2&&S.len!==3&&!S.sp)return spw(S,now);next(S,now)}
function next(S,now){if(S.sg>=S.sq.length-1)return bou(S,now);if(S.sq[S.sg+1]===4&&!S.sl){S.sl=1;S.ph='sel';S.rd=[];S.dl=now+T.sel;return}S.sg++;rdy(S,now)}
function hum(S){var r=[];S.P.forEach(function(p,i){if(!p.bot&&p.on)r.push(i)});return r}
/* ο λόγος: ο καθένας γράφει λέξεις χωρίς να ξέρει πού θα μπουν */
function spw(S,now){var h=hum(S),c=shuf(D.SP.map(function(x,i){return i})),L=[];(h.length<=4?h.concat(h):h).forEach(function(i){L.push({p:i,c:c.pop(),x:''})});while(L.length<3)L.push({p:-1,c:c[c.length-1],x:D.SP[c.pop()][2]});S.sp={L:shuf(L),i:0,v:{},w:-1};S.ph='spw';S.dl=now+T.spw}
function spEnd(S,now){var sp=S.sp,c={},b=-1,n=0;for(var k in sp.v){var l=sp.v[k];c[l]=(c[l]||0)+1;if(c[l]>n){n=c[l];b=l}}sp.w=b;sp.n=n;S.ph='spx';S.rd=[];S.dl=now+T.spx;if(b>=0){var q=sp.L[b];S.kf=Math.min(10,S.kf+1);if(q.p>=0){S.sc[S.P[q.p].t]+=4;S.P[q.p].pe=1}S.mem.push({k:'sp',c:q.c,x:q.x,p:q.p})}}
/* η ανθοδέσμη: μία ή δύο ψεύτικες κινήσεις και μετά η αληθινή */
function bou(S,now){var a=now+6000,f=[a+rnd(900)];if(Math.random()<.6)f.push(f[0]+1700+rnd(900));S.ph='bou';S.bo={f:f,at:f[f.length-1]+1700+rnd(1900),r:{},b:{}};S.P.forEach(function(p,i){if(p.bot)S.bo.b[i]=Math.random()<.15?-1:380+rnd(620)});S.dl=S.bo.at+4200}
function bouEnd(S,now){var b=-1,r=S.bo.r;for(var k in r)if(r[k]>=0&&(b<0||r[k]<r[b]))b=+k;S.bo.w=b;if(b>=0){S.sc[S.P[b].t]+=4;S.P[b].bq=1}S.ph='box';S.rd=[];S.dl=now+T.box}
/* φακελάκια */
function env(S,now){S.ph='env';S.en={};S.P.forEach(function(p,i){if(p.bot)S.en[i]=[D.EM[rnd(5)],D.WI[rnd(D.WI.length)]]});S.dl=now+T.env}
function enr(S,now){S.P.forEach(function(p,i){if(!S.en[i])S.en[i]=[p.on?20:0,D.WI[rnd(D.WI.length)]]});S.eo=shuf(Object.keys(S.en).map(Number)).sort(function(a,b){return S.en[a][0]-S.en[b][0]>100?1:0});S.ek=0;S.ph='enr';S.dl=now+T.enr}
function enx(S,now){var g=[0,1].map(function(t){var L=team(S,t);return L.reduce(function(a,i){return a+S.en[i][0]},0)/L.length}),w=Math.abs(g[0]-g[1])<1?-1:g[0]>g[1]?0:1,k=g.map(function(x){return Math.round((200-x)/50)});S.ex={g:g.map(Math.round),w:w,k:k};S.sc[0]+=k[0]+(w===0?5:0);S.sc[1]+=k[1]+(w===1?5:0);S.ph='enx';S.rd=[];S.dl=now+T.enx}
/* βραβεία: ένα στον καθένα, μέχρι έξι */
function awards(S){var P=S.P,L=[],got={},mx=function(f){var b=-1,v=0;P.forEach(function(p,i){var x=f(p,i);if(x>v){v=x;b=i}});return[b,v]},add=function(k,i,x){if(i<0||got[i])return;got[i]=1;L.push({k:k,p:i,x:x||''})},z={},c={},kr={};S.mem.forEach(function(m){if(m.k==='zav'){if(m.r==='hit')c[m.p]=1;else z[m.p]=(z[m.p]||0)+1}if(m.k==='cry')kr[m.c]=1});
 var av=function(p){return p.tn?p.ta/p.tn:0},r;
 add('diplos',mx(function(p){return p.db?1:0})[0]);add('pena',mx(function(p){return p.pe?1:0})[0]);add('ypoulo',mx(function(p,i){return c[i]?0:z[i]||0})[0]);r=mx(function(p){return p.fa>1?p.fa:0});add('athoo',r[0],r[1]);r=mx(av);add('psyxi',r[0],Math.round(r[1]*100)+'%');add('anthos',mx(function(p){return p.bq?1:0})[0]);
 if(S.en){r=mx(function(p,i){return got[i]?0:S.en[i][0]});if(r[1]>=100)add('arxon',r[0],r[1]+' €');r=mx(function(p,i){return got[i]?0:201-S.en[i][0]});if(r[1]>180)add('spagos',r[0],201-r[1]+' €')}
 add('dakry',mx(function(p,i){return kr[i]?1:0})[0]);add('piasto',mx(function(p,i){return c[i]?1:0})[0]);r=mx(function(p,i){return p.tn&&!got[i]?1.01-av(p):0});if(r[1]>.45)add('zali',r[0],Math.round((1.01-r[1])*100)+'%');
 /* πρώτα οι άνθρωποι, μετά οι εικονικοί */return L.sort(function(a,b){return P[a.p].bot-P[b.p].bot}).slice(0,6)}
/* ψηφοφορία για τον προδότη: το κάθε σόι δείχνει έναν δικό του */
function pre(S,now){if(!S.dbl||S.kf<=0)return fin(S,now);S.ph='tra';S.tv={};S.dl=now+T.tra}
function trb(S,now){S.tx=[0,1].map(function(t){var c={},b=-1,n=0,d=0;team(S,t).forEach(function(i){var v=S.tv[i];if(v===undefined)return;c[v]=(c[v]||0)+1;if(c[v]>n){n=c[v];b=v;d=0}else if(c[v]===n)d=1});if(d)b=-1;var hit=b===S.dbl[t];S.sc[hit?t:1-t]+=5;if(!hit)S.P[S.dbl[t]].db=1;return{v:b,hit:hit?1:0}});S.ph='trb';S.rd=[];S.dl=now+T.trb}
function fin(S,now){S.aw=awards(S);S.ph='awd';S.rd=[];S.dl=now+T.awd;S.w=S.kf<=0?-2:S.sc[0]===S.sc[1]?-1:S.sc[0]>S.sc[1]?0:1}
/* κινήσεις παικτών */
function act(S,u,a,now){if(S.pau)return false;var i=-1;if(S.P)S.P.forEach(function(p,k){if(p.u===u)i=k});
 if(a.k==='side'){if(S.ph!=='lob')return false;S.side[u]=a.v?1:0;return true}
 if(i<0)return false;var p=S.P[i],t=p.t;
 switch(a.k){
 case'rd':if(!/^(int|role|prk|ent|sco|rev|spx|sel|box|enx|awd|trb)$/.test(S.ph)||S.rd.indexOf(i)>=0)return false;if(S.ph==='prk'&&S.pk[t].length<3)return false;S.rd.push(i);return true;
 case'seat':return S.who===i&&seat(S,a.a|0,a.b|0,now);
 case'pk':if(S.ph!=='prk'||!D.Z[a.z])return false;var L=S.pk[t],j=L.indexOf(a.z);if(j>=0)L.splice(j,1);else{if(L.length>=3)return false;L.push(a.z)}S.rd=S.rd.filter(function(k){return S.P[k].t!==t});return true;
 case'st':if(S.ph!=='dan'&&S.ph!=='sco')return false;if(a.sg!==S.sg||S.ph!=='dan')return false;var mx=Math.ceil((now-S.t0)/200)+4,ok=Math.max(0,Math.min(mx,a.o|0)),ms=Math.max(0,Math.min(200,a.m|0));S.st[i]=[ok,ms,a.c|0,a.z?1:0,Math.max(-99,Math.min(99,a.w|0))];return true;
 case'fire':return fire(S,i,now,a.z);
 case'vote':if(S.ph!=='acc'||victims(S).indexOf(t)<0||S.nul[t])return false;var v=a.v|0;if(v>=0&&(!S.P[v]||S.P[v].t===t||(S.out[t]||[]).indexOf(v)>=0))return false;S.vt[i]=v<0?-1:v;return true;
 case'sp':if(S.ph!=='spw')return false;var q=S.sp.L.filter(function(l){return l.p===i&&!l.x})[0],x=String(a.x||'').replace(/\s+/g,' ').trim().slice(0,38);if(!q||!x)return false;q.x=x;return true;
 case'sv':if(S.ph!=='spv'||!S.sp.L[a.v]||S.sp.L[a.v].p===i)return false;S.sp.v[i]=a.v|0;return true;
 case'tr':if(S.ph!=='tra'||!S.P[a.v]||S.P[a.v].t!==t||a.v===i)return false;S.tv[i]=a.v|0;return true;
 case'sel':if(S.ph!=='sel'||!a.x)return false;p.f=a.x;return true;
 case'bo':if(S.ph!=='bou'||S.bo.r[i]!==undefined)return false;S.bo.r[i]=a.v>=0&&now>S.bo.at-400?Math.min(4000,a.v|0):-1;return true;
 case'en':if(S.ph!=='env'||D.EM.indexOf(a.v)<0)return false;S.en[i]=[a.v,String(a.x||'').replace(/\s+/g,' ').trim().slice(0,60)||D.WI[rnd(D.WI.length)]];return true;
 case'pw':return power(S,i)}
 return false}
function power(S,i){var p=S.P[i],t=p.t,w=D.RO[p.r][3];if(p.pw||w==='-')return false;if(w==='a'&&(S.ph!=='acc'||victims(S).indexOf(t)<0||S.nul[t]))return false;if(w==='d'&&!/^(dan|sco|acc)$/.test(S.ph))return false;
 if(p.r==='mana')S.nul[t]=i+1;else if(p.r==='pateras')S.sc[t]+=3;else if(p.r==='koum')S.kf=Math.min(10,S.kf+2);else if(p.r==='pappous')S.pp[t]=1;
 else if(p.r==='adelfi'){var f=S.fx.filter(function(f){return f.t!==t})[0],L=team(S,1-t).filter(function(k){return k!==f.p&&(S.out[t]||[]).indexOf(k)<0});if(team(S,1-t).length<2||!L.length)return false;var o=L[rnd(L.length)];S.out[t]=(S.out[t]||[]).concat(o);team(S,t).forEach(function(k){if(S.vt[k]===o)delete S.vt[k]})}
 p.pw=1;S.say={p:i,n:(S.say?S.say.n:0)+1};return true}
function allRd(S){var any=false,all=S.P.every(function(p,i){if(p.bot||!p.on)return true;any=true;return S.rd.indexOf(i)>=0});return any&&all}
/* το ρολόι: γυρίζει true αν άλλαξε κάτι */
function tick(S,now){if(S.ph==='lob'||S.ph==='end'||S.pau)return false;var ch=false;
 if(S.kf<=0&&/^(sco|rev|ent)$/.test(S.ph)&&now>=S.dl){fin(S,now);return true}
 if(/^(int|role|ent|sco|rev|spx|box|enx|awd|trb)$/.test(S.ph)&&allRd(S)){/* τα βραβεία μένουν λίγο, και αν πατήσουν όλοι βιαστικά */S.dl=Math.min(S.dl,S.ph==='awd'?Math.max(now,S.dl-T.awd+8000):now);if(S.ph==='awd'&&S.dl>now)S.rd=[]}
 if(S.ph==='prk'){S.P.forEach(function(p,i){if(!p.bot)return;/* οι βοηθοί διαλέγουν μόνο αν το σόι δεν έχει άνθρωπο */if(!team(S,p.t).some(function(k){return!S.P[k].bot&&S.P[k].on})&&S.pk[p.t].length<3){S.pk[p.t]=shuf(Object.keys(D.Z)).slice(0,3);ch=true}});if(allRd(S)&&[0,1].every(function(t){return S.pk[t].length===3}))S.dl=Math.min(S.dl,now)}
 var H=hum(S);if(H.length){if(S.ph==='spw'&&S.sp.L.every(function(l){return l.x||l.p<0||!S.P[l.p].on}))S.dl=Math.min(S.dl,now+600);if(S.ph==='spv'&&H.every(function(i){return S.sp.v[i]!==undefined}))S.dl=Math.min(S.dl,now+600);if(S.ph==='sel'&&H.every(function(i){return S.P[i].f||S.rd.indexOf(i)>=0}))S.dl=Math.min(S.dl,now+3500);if(S.ph==='tra'&&H.every(function(i){return S.tv[i]!==undefined}))S.dl=Math.min(S.dl,now+800);if(S.ph==='env'&&H.every(function(i){return S.en[i]}))S.dl=Math.min(S.dl,now+600)}
 if(S.ph==='bou'){S.P.forEach(function(p,i){var v=S.bo.b[i];if(p.bot&&v!==undefined&&S.bo.r[i]===undefined&&now>=(v<0?S.bo.f[0]+300:S.bo.at+v)){S.bo.r[i]=v;ch=true}});if(now>S.bo.at+1200&&S.P.every(function(p,i){return S.bo.r[i]!==undefined||!act_(S,i)}))S.dl=Math.min(S.dl,now)}
 if(S.ph==='seat'&&!act_(S,S.who)){S.dl=Math.min(S.dl,now)}
 if(S.ph==='dan')S.P.forEach(function(p,i){if(!p.bot)return;var b=S.bt[i],n=Math.max(0,Math.floor((now-S.t0-1500)/sc(S).p));if(!b||n<1)return;var x=S.st[i]||[0,0,0,0,0],d=n-x[0]-x[1];if(d>=(sc(S).p>1500?1:2)){var hold=b.h&&now>b.h-HOLD&&now<b.h+600,hit=S.fx.some(function(f){return f.t!==p.t&&now<f.to});for(var q=0;q<d;q++)if(!hold&&Math.random()<b.s-(hit?.35:0)){x[0]++;x[2]++}else{x[1]++;x[2]=0}x[3]=hold?1:0;x[4]=x[2]?rnd(50)-25:(rnd(2)?75:-75);S.st[i]=x;ch=true}if(b.h&&now>=b.h){b.h=0;ch=fire(S,i,now)||ch}});
 if(S.ph==='acc'){S.P.forEach(function(p,i){var b=S.bt[i];if(!b||!b.v||now<b.v||victims(S).indexOf(p.t)<0||S.nul[p.t])return;b.v=0;if(p.r==='mana'&&!p.pw&&Math.random()<.4){power(S,i);ch=true;return}var f=S.fx.filter(function(f){return f.t!==p.t})[0],o=S.out[p.t]||[],L=team(S,1-p.t).filter(function(k){return o.indexOf(k)<0});/* θυμούνται ποιος έχασε βήματα */S.vt[i]=Math.random()<.45?f.p:L[rnd(L.length)];ch=true});if(voted(S)&&S.dl>now+1500){S.dl=now+1500;ch=true}}
 if(now<S.dl)return ch;
 switch(S.ph){case'int':S.ii++;S.rd=[];if(S.ii>2){S.ph='role';S.dl=now+T.role}else S.dl=now+T.int;break;
 case'spw':S.sp.L.forEach(function(l){if(!l.x)l.x=D.SP[l.c][2]});S.ph='spr';S.dl=now+T.spr+1500;break;case'spr':S.sp.i++;if(S.sp.i>=S.sp.L.length){S.ph='spv';S.dl=now+T.spv}else S.dl=now+T.spr;break;case'spv':spEnd(S,now);break;case'spx':next(S,now);break;
 case'sel':next(S,now);break;case'bou':bouEnd(S,now);break;case'box':if(S.len===3)pre(S,now);else env(S,now);break;
 case'env':enr(S,now);break;case'enr':S.ek++;if(S.ek>=S.eo.length)enx(S,now);else S.dl=now+T.enr;break;case'enx':pre(S,now);break;case'tra':trb(S,now);break;case'trb':fin(S,now);break;case'awd':S.ph='end';S.dl=0;break;
 case'role':S.ph='seat';seatTurn(S,now);break;
 case'seat':var g=S.go[S.tn],t=(S.t0t+S.tn)%2,f=shuf(free(S));
  /* οι βοηθοί ξέρουν κι αυτοί τα μυστικά του σογιού τους */
  if(S.P[S.who].bot){var val=function(x){var s=Math.random();S.sec[t].forEach(function(m){var y=D.M[m],o=y[0]===g?y[1]:y[1]===g?y[0]:'';if(o&&S.tb[x[0]].indexOf(o)>=0)s+=y[2]?-3:3});return s};f.sort(function(a,b){return val(b)-val(a)})}seat(S,f[0][0],f[0][1],now);break;
 case'ent':S.ei++;S.rd=[];ent(S,now);break;case'prk':deal(S);rdy(S,now);break;case'rdy':dance(S,now);break;
 case'dan':if(now<S.dl+1200)return ch;score(S,now);S.rd=[];break;case'sco':S.rd=[];accuse(S,now);break;case'acc':S.rd=[];reveal(S,now);break;case'rev':after(S,now);break}
 return true}
function pause(S,w,now){if(S.pau||/^(lob|end)$/.test(S.ph))return false;S.pau={w:w,at:now};return true}
function resume(S,now){if(!S.pau)return false;var d=now-S.pau.at;if(S.ph==='dan'){/* ο χορός ξαναρχίζει από την αρχή, για να τον πιάσουν όλοι μαζί */S.fx.forEach(function(f){S.hz.forEach(function(h){if(h.p===f.p&&h.k===f.k)h.u=0});S.kf=Math.min(10,S.kf+D.Z[f.k][1]);S.sc[1-f.t]+=D.Z[f.k][2]});S.pau=0;rdy(S,now);return true}S.dl+=d;if(S.ph==='bou'){bou(S,now);S.pau=0;return true}if(S.t0)S.t0+=d;S.bt&&Object.keys(S.bt).forEach(function(k){if(S.bt[k].v)S.bt[k].v+=d});S.pau=0;return true}
R.GD=D;R.GE={lobby:lobby,start:start,act:act,tick:tick,team:team,sides:sides,notes:notes,sc:sc,acc:acc,avg:avg,victims:victims,mine:mine,pause:pause,resume:resume,verdict:verdict,DAN:DAN,HOLD:HOLD,FX:FX,T:T};
})(typeof window!=='undefined'?window:globalThis);
