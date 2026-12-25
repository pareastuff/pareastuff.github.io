/* ---------- ΕΤΑΙΡΕΙΕΣ ΠΑΡΑΓΩΓΗΣ ΤΟΥ ΕΘΝΙΚΟΥ (25/12). 20 εταιρείες, 6 ως 8 προτάσεις τον χρόνο. Κάθε χρόνο άλλη σκηνή, χρώματα, σχήμα και πλάνο.
   Το κείμενο βγαίνει από την ίδια ιδέα σκηνής που φαίνεται (HOST.STAGE). S.nf.p8 = υπέγραψε με τους νέους κανόνες, S.nf.av8 = άλλος χώρος,
   S.nf.ex8 = το έξτρα, S.pm8[εταιρεία] = {y,ok,n,st,X} τι έγινε την τελευταία φορά. Χωρίς p8 ισχύει ό,τι ίσχυε (εθνικός που ήταν ήδη στη μέση) ---------- */
MARKET.PRO.push(...[
['tri','Τρίτο Κουδούνι',150,[36,42,52,38],10,[0,1],'Θεατρικοί σκηνογράφοι που ανακάλυψαν την τηλεόραση. Φθηνοί και πολύ προσεκτικοί.','24 άτομα, 5 κάμερες','Μονόπρακτα σε ζωντανή μετάδοση'],
['fot','Φωτεινό Δωμάτιο',170,[44,58,36,42],18,[0,1,2],'Τέσσερις νέοι σχεδιαστές φωτισμού. Λίγα υλικά, πολλές ιδέες.','19 άτομα, 5 κάμερες, 140 φωτιστικά','Εγκαταστάσεις σε μουσεία'],
['bzz','Buzzbox',210,[52,54,44,58],20,[0,2,3],'Έρχονται από τα social. Σκέφτονται πρώτα το κινητό και μετά την τηλεόραση.','36 άτομα, 8 κάμερες, 6 κινητά στον αέρα','Ζωντανές εκπομπές με νεανικό κοινό'],
['arx','Αρχέτυπο',240,[60,56,60,54],14,[1,2,3],'Πέτρα, ξύλο, νερό και φωτιά. Δουλεύουν με ντόπια συνεργεία.','44 άτομα, 7 κάμερες','Φεστιβάλ σε ανοιχτά θέατρα'],
['nav','Halyard Works',260,[64,60,50,60],17,[2,3],'Πρώην ναυπηγοί. Στήνουν σκηνές εκεί που δεν έστησε κανείς.','48 άτομα, 8 κάμερες, δύο γερανοί','Συναυλίες σε λιμάνια'],
['ser','Sereno Films',270,[58,66,56,74],9,[0,1,2],'Κινηματογραφιστές. Κάθε συμμετοχή γυρίζεται σαν σκηνή ταινίας.','40 άτομα, 9 κάμερες κινηματογράφου','Δύο συναυλίες που παίχτηκαν στο σινεμά'],
['kyk','Κύκλος 360',290,[66,62,60,64],13,[2,3],'Ειδικοί στις σκηνές με κοινό ολόγυρα. Δεν έχουν πίσω μέρος.','50 άτομα, 10 κάμερες','Θέατρο στο κέντρο της πλατείας'],
['lum','Lumen and Sons',380,[76,88,68,76],7,[1,2,3],'Τρεις γενιές φωτιστές. Λένε ότι το φως δεν φαίνεται, φαίνεται ό,τι αγγίζει.','66 άτομα, 11 κάμερες, 420 φωτιστικά','Χειμερινές γιορτές σε έξι χώρες'],
['hal','Halcyon Live',470,[86,84,82,86],8,[3,4],'Στήνουν βραβεία και μεγάλες συναυλίες. Έρχονται όπου υπάρχει κοινό.','88 άτομα, 14 κάμερες','Μουσικά βραβεία, τέσσερις χρονιές'],
['sol','Solaris Worldwide',620,[96,95,88,93],6,[3,4],'Οι πιο ακριβοί της αγοράς. Δέχονται δύο δουλειές τον χρόνο.','210 άτομα, 24 κάμερες, 1.100 φωτιστικά','Τελετές που είδε όλος ο κόσμος']].map(([id,n,c,q,rk,v,p,team,past])=>({id,n,c,q,rk,v,p,team,past,look:['dark','none','petals'],ideas:[],v2:['']})));
Object.assign(PCOL,{tri:['#e9b48a','#33190f'],fot:['#ffe27a','#302808'],bzz:['#6df0c2','#0d2f27'],arx:['#e8a06a','#33200f'],nav:['#8ecbe8','#0f2836'],ser:['#d8c3a5','#2b2218'],kyk:['#b6a4ff','#1f1840'],lum:['#fff0a8','#2e290e'],hal:['#8fb4ff','#12224a'],sol:['#ffc24d','#3a2606']});
/* στιλ: ποιες ιδέες σκηνής ταιριάζουν σε κάθε εταιρεία */
const SG8={L:'1 18 26 31 34 35 38 41 43 57 59 48 25',W:'0 2 49 53 54 24 27 29 23',T:'5 14 27 37 40 46 58 3 17',C:'4 16 15 32 48 55 22 50',N:'7 8 20 21 39 45 53 59 38 8',D:'6 7 13 33 42 44 55 12 31 1',B:'12 47 56 46 36 28 19 40 48 52 51'},
 ST8={kal:'WT',pro:'CW',vel:'TW',neo:'LC',akr:'DC',pan:'WCB',aur:'NL',ekr:'BN',opt:'DL',meg:'BTD',tri:'TW',fot:'LT',bzz:'CD',arx:'NW',nav:'CNW',ser:'TN',kyk:'BL',lum:'LN',hal:'BD',sol:'BDL'},
 RQ8={ekr:20,opt:30,hal:45,meg:50,sol:75},
 LY8={studio:['end','hex','fan','tee','star'],theatre:['end','hex','fan','circ','s'],factory:['fan','zig','ring','tee','arrow','dia'],gym:['run','zig','circ','ring','s','star','u','cross'],arena:['run','two','circ','ring','dia','isle','rays','y','cross']},
 MT8={studio:8,theatre:12,factory:16,gym:20,arena:28};
const OP8=['Όλοι οι υποψήφιοι σε ένα πλάνο χωρίς διακοπή','Μία φωνή στο σκοτάδι, και μετά όλα τα φώτα μαζί','Παρέλαση με τις παλιές συμμετοχές της χώρας','Η κάμερα έρχεται από τον δρόμο ως το μικρόφωνο','Χορός σαράντα ατόμων πάνω στα φετινά ρεφρέν','Το κοινό τραγουδά πρώτο, η σκηνή απαντά','Αντίστροφη μέτρηση με εικόνες από τις πρόβες','Τύμπανα από όλη τη χώρα, ζωντανά','Οι παρουσιαστές κατεβαίνουν από την οροφή','Ένα παιδί ανάβει το πρώτο φως','Όλα τα ρεφρέν σε δύο λεπτά','Ζωντανή σύνδεση με τα σπίτια των υποψηφίων','Ένα πιάνο μόνο του, και κάθε νότα ανάβει ένα κομμάτι της σκηνής','Οι χορευτές μπαίνουν μέσα από το κοινό'],
 KR8=['Κάρτες στο χωριό ή στη γειτονιά του καθενός','Κάρτες σε ένα πλάνο, χωρίς μοντάζ','Κάρτες στο στούντιο ηχογράφησης','Κάρτες με τους γονείς στην κουζίνα','Κάρτες στη θάλασσα, την ώρα που ξημερώνει','Κάρτες σαν αφίσες που ζωντανεύουν','Κάρτες σε άδεια θέατρα','Κάρτες με μία ερώτηση και μία απάντηση','Κάρτες πάνω σε τρένο που διασχίζει τη χώρα','Κάρτες με φωτογραφίες από τα παιδικά χρόνια','Κάρτες σε μέρη που δεν ξέρει κανείς','Κάρτες με τον καθένα να μαγειρεύει για τον επόμενο'],
 AP8=['Ένας προβολέας ψάχνει τον νικητή μέσα στο green room','Ο πίνακας χτίζεται στο πάτωμα της σκηνής','Κάθε βαθμός ανάβει ένα φως πάνω από το κοινό','Φάκελοι, αληθινοί, με βουλοκέρι','Οι βαθμοί έρχονται από τις πόλεις, μία μία','Όλοι μαζί στη σκηνή ως το τελευταίο όνομα','Οι θέσεις φαίνονται σαν σκαλοπάτια','Η σκηνή χωρίζεται στα δύο για τους δύο πρώτους','Μία σιωπή δέκα δευτερολέπτων πριν από το όνομα','Το όνομα γράφεται με φως στην οροφή','Το κοινό ανάβει τα κινητά για κάθε πρόκριση','Μία καμπάνα για κάθε δωδεκάρι'],
 VO8={kal:'Τίποτα περιττό. Να ακούγεται το τραγούδι.',pro:'Αν κάτι στραβώσει, θα μοιάζει επίτηδες.',vel:'Κάθε τραγούδι είναι μία πράξη.',neo:'Πρώτα ο χώρος, μετά το φως.',akr:'Όλα είναι ήδη στο χαρτί, με δευτερόλεπτα.',pan:'Να φύγει ο κόσμος με πονεμένα πόδια.',aur:'Λίγα πράγματα, πολύ μεγάλα.',ekr:'Να το νιώσουν και στην τελευταία σειρά.',opt:'Κάθε συμμετοχή θα έχει άλλο κόσμο.',meg:'Σαν να είναι ήδη Μάιος.',tri:'Χτυπάμε τρεις φορές και ανοίγουμε.',fot:'Δώστε μας μία πρίζα και σκοτάδι.',bzz:'Το πρώτο πλάνο να γίνει φωτογραφία προφίλ.',arx:'Υλικά που μυρίζουν.',nav:'Αν χωράει καράβι, χωράει και σκηνή.',ser:'Θα το δείτε και του χρόνου και θα στέκει.',kyk:'Κανείς δεν κάθεται πίσω.',lum:'Το φως θα λέει ποιος κερδίζει.',hal:'Έχουμε κάνει και πιο δύσκολα.',sol:'Εσείς πείτε το όνομα της χώρας. Τα άλλα τα αναλαμβάνουμε.'};
/* άλλοι χώροι, στο ίδιο μέγεθος: κατηγορία|όνομα|θέσεις|ατμόσφαιρα|τιμή επί|ανοιχτός|θάλασσα|εικόνα|κείμενο */
const AV8=Object.fromEntries(`s1|studio|Παλιός κινηματογράφος της γειτονιάς|340|66|1.05|0|0|city:lamps glasses|Κόκκινες θέσεις, μικρό φουαγιέ και μια οθόνη που γίνεται αυλαία.
s2|studio|Αίθουσα παλιάς βιβλιοθήκης|260|70|1.1|0|0|hall:museum table|Ράφια ως το ταβάνι. Όλοι ψιθυρίζουν, ώσπου να αρχίσει η μουσική.
s3|studio|Ταράτσα στο κέντρο|280|72|.95|1|0|night:lamps glasses|Η πόλη πίσω από τη σκηνή, αναμμένη.
t1|theatre|Ανοιχτό θέατρο στον λόφο|1500|80|1|1|0|night:castle|Πέτρινες κερκίδες και ουρανός για οροφή.
t2|theatre|Αυλή μουσείου|1000|76|1.05|1|0|city:stairs museum|Αγάλματα στα πλάγια. Δεν χειροκροτούν, αλλά φαίνονται ωραία.
t3|theatre|Παλιός κινηματογράφος με εξώστη|1100|72|.9|0|0|hall:opera|Χρυσές λεπτομέρειες και εξώστης γεμάτος κόσμο.
f1|factory|Ναυπηγείο|3000|86|1.1|1|1|sea:bridge ship|Η σκηνή στήνεται ανάμεσα σε δύο μισοτελειωμένα πλοία. Οι γερανοί κρατούν τα φώτα.
f2|factory|Ανοιχτό θέατρο σε παλιό λατομείο|2700|88|1.05|1|0|night:castle|Βράχος τριάντα μέτρων πίσω από τη σκηνή, φωτισμένος ολόκληρος.
f3|factory|Κλειστός σταθμός τρένων|2300|84|1|0|0|city:train clock|Το κοινό μπαίνει από τις αποβάθρες. Το green room είναι μέσα σε βαγόνι.
f4|factory|Αποθήκη στο λιμάνι|2600|80|.95|0|1|sea:container ship|Κοντέινερ γύρω γύρω και πόρτες που ανοίγουν στη θάλασσα.
f5|factory|Αμαξοστάσιο του τραμ|2200|79|.9|0|0|hall:train glasses|Δύο παλιά τραμ μένουν μέσα και γίνονται μπαρ.
g1|gym|Υπόστεγο αεροδρομίου|6200|88|1.05|0|0|city:plane stadium|Ένα παλιό αεροπλάνο στην άκρη και χώρος για όποια σκηνή θέλεις.
g2|gym|Προβλήτα του λιμανιού|5600|92|1.15|1|1|sea:ship tent|Σκηνή πάνω στο νερό, με ένα πλοίο δεμένο δίπλα για τις αποστολές.
g3|gym|Εκθεσιακό κέντρο|6500|78|.9|0|0|city:tent flags|Δύο περίπτερα ενώνονται. Άνετο, κεντρικό, όλα σε ένα επίπεδο.
g4|gym|Κεντρική πλατεία|5200|94|1.1|1|0|park:stadium flags|Κλείνουν οι δρόμοι και η πόλη γίνεται πλατό.
g5|gym|Παλιό ποδηλατοδρόμιο|5800|85|1|0|0|night:stadium ball|Ξύλινη πίστα γύρω από τη σκηνή. Το κοινό κάθεται στη στροφή.
a1|arena|Ανοιχτό στάδιο|15000|104|1.1|1|0|park:stadium flags|Κόσμος και στον αγωνιστικό χώρο, κάτω από τον ουρανό.
a2|arena|Διάδρομος παλιού αεροδρομίου|14500|102|1.05|1|0|city:plane stadium|Δύο χιλιόμετρα άσφαλτος. Η σκηνή φαίνεται από το αεροπλάνο.
a3|arena|Πλωτή σκηνή στο λιμάνι|12500|108|1.2|1|1|sea:ship tent|Η σκηνή στο νερό, ο κόσμος στην προκυμαία, τα πλοία σφυρίζουν στους βαθμούς.
a4|arena|Τεράστια τέντα στο πάρκο|12000|98|.95|0|0|park:tent trees|Στήνεται σε έξι εβδομάδες και φεύγει χωρίς ίχνος.
nw|gym|Η νέα αρένα της πόλης|6800|94|1.05|0|0|night:stadium flags|Ανοίγει τις πόρτες της με εμάς. Μυρίζει ακόμα μπογιά.
nx|arena|Η νέα μεγάλη αρένα|15500|108|1.05|0|0|night:stadium flags|Δεν έχει παίξει κανείς εκεί. Τα πρώτα φώτα θα ανάψουν για τον δικό μας τελικό.
nv|factory|Η νέα αίθουσα στο παλιό εργοστάσιο|2900|88|1.05|0|0|night:factory light|Ανακαινισμένο από την αρχή. Κράτησαν μόνο την καμινάδα.`.split('\n').map(l=>{const f=l.split('|');return[f[0],{id:f[0],k:f[1],n:f[2],cap:+f[3],at:+f[4],m:+f[5],out:+f[6],sea:+f[7],im:f[8],p:f[9]}]})),
 LL8='ad am at az ch cz hu li lu md mk rs sk sm va by kz xk'.split(' ');
/* νέα τεχνολογία: όνομα|τι κάνει|βαθμοί σκηνή,φώτα,ήχος,σκηνοθεσία|τηλεθέαση|ρίσκο */
const TE8=`Διάφανες οθόνες|Ο καλλιτέχνης στέκεται ανάμεσα στις εικόνες, όχι μπροστά τους.|9,3,0,4|2|2
Κάμερα σε συρματόσχοινο|Διασχίζει όλο τον χώρο σε τρία δευτερόλεπτα.|0,0,0,12|2|2
Ήχος γύρω από το κοινό|Κάθε φωνή ακούγεται από άλλο σημείο. Στο σπίτι το πιάνουν με ακουστικά.|0,0,14,0|1|1
Ρομποτικά φώτα|Εκατό κεφαλές που ακολουθούν τον καλλιτέχνη μόνες τους.|2,14,0,2|1|3
Πάτωμα που αντιδρά|Ανάβει εκεί που πατάει ο καθένας.|11,5,0,2|2|2
Βραχιόλια στο κοινό|Όλη η αίθουσα γίνεται οθόνη.|4,9,0,2|3|1
Γραφικά μέσα στο πλάνο|Στην τηλεόραση η σκηνή μεγαλώνει, χωρίς να χτιστεί τίποτα.|6,2,0,9|3|4
Σκηνή που αλλάζει σε είκοσι δευτερόλεπτα|Κανένα κενό ανάμεσα στα τραγούδια.|8,0,0,6|1|3`.split('\n').map((l,i)=>{const f=l.split('|');return{i,n:f[0],p:f[1],q:f[2].split(',').map(Number),r:+f[3],rk:+f[4]}});
const st8=i=>HOST.STAGE.find(x=>x.id==='st'+i),pool8c=id=>[...new Set(ST8[id].split('').flatMap(k=>SG8[k].split(' ').map(Number)))].filter(st8);
/* ποια σκηνή και ποια χρώματα έχει κάθε εταιρεία κάθε χρόνο. Τα υπολογίζει από το 2027 ως φέτος, για να μην ξαναβγαίνει τίποτα μέσα σε 5 χρόνια */
const yr8=()=>once('yr8',()=>{const H={},P={};let out={};for(let y=2027;y<=Math.max(2027,S.year);y++){const u=new Set(),up=new Set(),r=E.makeRng(E.hash(S.seed+'|et8|'+S.c+y));out={};for(const c of r.shuffle(PROS)){const h=H[c.id]=H[c.id]||[],q=P[c.id]=P[c.id]||[],L=pool8c(c.id),F=L.filter(i=>!h.slice(-6).includes(i)&&!u.has(i)),i=r.pick(F.length?F:L.filter(i=>!h.slice(-6).includes(i)).concat(F.length?[]:L.slice(0,1))),K=PALS.filter(p=>!q.slice(-5).includes(p.id)&&!up.has(p.id)),p=r.pick(K.length?K:PALS).id;h.push(i);q.push(p);u.add(i);up.add(p);out[c.id]={i,p}}}return out});
const mem8p=id=>(S.pm8||{})[id]||null,rep8=()=>kRep(),avq8=c=>c.q[0]*.3+c.q[1]*.25+c.q[2]*.2+c.q[3]*.25,new8=id=>S.nf&&(!S.nf.pro||S.nf.p8);
/* συνέχεια της περσινής σκηνής, μόνο αν πήγε καλά */
const seq8=id=>{const m=mem8p(id);return!!(m&&m.y===S.year-1&&m.ok&&m.st!=null&&RND('seq8',id).chance(.5))};
const look8p=id=>{const Y=yr8()[id],s=seq8(id),i=s?mem8p(id).st:Y.i,V=altv8(id),k=V?V.k:S.nf.ven||'studio',L=LY8[k]||LY8.studio,x=st8(i);return{i,s,x,pal:Y.p,key:bk3('st'+i),lay:L[(E.hash('ly8'+id+S.year+S.seed+k)+(V&&new31(id)?1:0))%L.length],k,V}};
/* όχι όλοι κάθε χρόνο: φήμη, παλιά συνεργασία, χώρος, χρήματα */
const pr8L=()=>once('pr8'+S.nf.ven,()=>{const r=RND('pr8'),rep=rep8(),vi=VENS.findIndex(v=>v.id===S.nf.ven),n=r.int(6,8),k=cityK(),mx=nfCap(),fx=nfVen(VENS.find(v=>v.id===S.nf.ven)||VENS[0])+(S.nf.ct?nfFormat().n*2:0),mn=S.nf.ct?Math.round(8*nx('h')*k):10,
  ok=PROS.filter(c=>{const m=mem8p(c.id);if(m&&!m.ok&&S.year-m.y<=2&&r.chance(.7))return 0;return rep>=(RQ8[c.id]||0)||m&&m.ok}),cost=c=>Math.round((fx+Math.round(c.c*.86*.8*nx('p')/5)*5)*k)+mn,
  w=c=>{const d=Math.min(...c.v.map(x=>Math.abs(x-vi))),m=mem8p(c.id);return(d===0?4:d===1?1.6:.4)*(m&&m.ok&&m.y===S.year-1?9:1)*(cost(c)<=mx?1.6:.5)*(RQ8[c.id]?1.5:1)},out=[],C=ok.filter(c=>cost(c)<=mx*.97);
  /* τρεις τουλάχιστον που φτάνουν τα χρήματα */
  while(out.length<3&&C.some(c=>!out.includes(c)))out.push(r.weighted(C.filter(c=>!out.includes(c)),w));
  while(out.length<n&&ok.some(c=>!out.includes(c)))out.push(r.weighted(ok.filter(c=>!out.includes(c)),w));
  if(out.length<3)for(const c of PROS.slice().sort((a,b)=>a.c-b.c))if(out.length<3&&!out.includes(c))out.push(c);
  return out.map(c=>c.id)});
/* έξτρα: οι καλές το έχουν συχνά, οι μεσαίες πού και πού */
const ex8L=()=>once('ex8'+S.nf.ven,()=>{const r=RND('ex8'),L=pr8L(),o={},used=new Set();for(const id of L){const c=PROS.find(p=>p.id===id),q=avq8(c);if(!r.chance(q>=78?.85:q>=62?.45:.12))continue;const K=r.weighted(['host','guest','tech','tech','aren','money'].filter(k=>!(used.has(k)&&k!=='tech')),k=>k==='host'?1.5:k==='aren'?(S.nf.ven==='studio'||S.nf.ven==='theatre'?0:1.1):1);
   if(K==='tech'){const F=TE8.filter(t=>!used.has('t'+t.i)),t=r.pick(F);used.add('t'+t.i);o[id]={k:'tech',i:t.i}}
   else if(K==='host'){const on=new Set(nh7L()),H=NF.H.filter(h=>h.fame>=(q>=78?82:70)&&h.fame<=(q>=78?100:88));const h=r.weighted(H,h=>on.has(h.id)?1:2.2);o[id]={k:'host',id:h.id}}
   else if(K==='guest'){const G=N60.filter(a=>a.n6===2&&a.c6!==S.c&&a.name!==ADR);if(!G.length)continue;o[id]={k:'guest',id:'gn'+r.pick(G).name}}
   else if(K==='aren')o[id]={k:'aren',id:S.nf.ven==='arena'?'nx':S.nf.ven==='gym'?'nw':'nv'};
   else o[id]={k:'money',c:Math.round(c.c*.12/5)*5,n:r.pick(['ένα διεθνές κανάλι που αγοράζει τη μετάδοση','μια εταιρεία κινητής που πληρώνει για τα φώτα','μια πλατφόρμα που θέλει τα παρασκήνια','έναν χορηγό που βάζει τις οθόνες'])};
   if(K!=='tech')used.add(K)}return o}),
 ex8=id=>S.nf.pro===id&&S.nf.p8?S.nf.ex8||null:ex8L()[id]||null;
/* άλλος χώρος: κάθε χρόνο ένας ή δύο το τολμούν, στο ίδιο μέγεθος με αυτό που ζήτησες */
const av8L=()=>once('av8'+S.nf.ven,()=>{const r=RND('av8'),X=ex8L(),L=pr8L().filter(id=>!X[id]||X[id].k!=='aren'),o={},sea=!LL8.includes(S.c),P=r.shuffle(Object.values(AV8).filter(a=>a.k===S.nf.ven&&a.id[0]!=='n'&&(sea||!a.sea))),n=Math.min(P.length,r.chance(.55)?2:r.chance(.7)?1:3),W=id=>({nav:6,arx:5,neo:3.5,pan:3,pro:2.5,fot:2,kyk:1.6,ekr:1.6}[id]||1);const T=[];while(T.length<n&&L.some(x=>!T.includes(x)))T.push(r.weighted(L.filter(x=>!T.includes(x)),W));T.forEach((id,i)=>o[id]=P[i].id);for(const id in X)if(X[id].k==='aren')o[id]=X[id].id;return o}),
 altv8=id=>{const a=S.nf&&(S.nf.pro===id&&S.nf.p8?S.nf.av8:!S.nf.pro&&S.nf.ven&&(S.nf.vp8||{})[id]?av8L()[id]:null);return a?AV8[a]||null:null},
 vn8=(v,a)=>a&&v?{...v,n:a.n,cap:a.cap,at:a.at,c:Math.round(v.c*a.m/5)*5,p:a.p,a8:a.id,out:a.out}:v;
/* η προσφορά με τους νέους κανόνες */
{const o0=offer;offer=function(id){if(!new8(id))return o0(id);const o=o0(id),c=o.c,r=RND('of8',id),A=altv8(id),X=ex8(id),m=mem8p(id),L=look8p(id),fit=A?0:o.fit,add=A&&o.fit?(o.fit===1?9:18):0,T=X&&X.k==='tech'?TE8[X.i]:null,st=o.st.map((v,i)=>Math.round(cl(v+add+(A&&new31(id)?vm8(id,A)[i]:0)+(T?T.q[i]:0)+(m&&m.ok&&m.y===S.year-1?2:0),10,99))),q=st[0]*.3+st[1]*.25+st[2]*.2+st[3]*.25;
  const old=m&&m.ok&&S.year-m.y<=2,dc=old?(m.n>1?.86:.92):1,pr=Math.max(40,Math.round((o.price*dc-(X&&X.k==='money'?X.c:0))/5)*5),k=n=>E.hash('pl8'+n+id+S.year+S.seed);
  const rk=Math.max(2,o.rk-(A&&o.fit>1?10:0)+(A&&A.out&&!new31(id)?5:0)+(A&&!A.out&&A.id[0]!=='n'?2:0)+(T?T.rk:0)-(old?2:0));
  const cap=t=>t.replace(' Χωρίς LED.','').replace(/κάθε χώρα/g,'κάθε συμμετοχή').replace('Κάθε χώρα','Κάθε συμμετοχή').replace('της αρένας','της αίθουσας');
  return{...o,st,q,fit,rk,price:pr,old,seq:L.s,A,X,T8:[OP8[k('o')%OP8.length],`${L.x.t}, ${MT8[L.k]} μέτρα`,KR8[k('k')%KR8.length],AP8[k('a')%AP8.length]],ti:L.x.t,idea:`${L.s?'Συνέχεια της περσινής σκηνής, με νέα χρώματα. ':''}${cap(L.x.p)} «${VO8[id]}»`}}}
{const n0=nf3;nf3=(id=S.nf.pro)=>{if(!new8(id)||!S.nf.ven)return n0(id);const L=look8p(id);return{idea:L.key,pal:L.pal,layout:L.lay,floor:FL3[L.key]||'led',hall:L.V&&L.V.out?'gym':L.k}}}
/* χρώματα της κάρτας από την παλέτα της πρότασης */
const pcl8=id=>{const p=P3(nf3(id).pal);return`--fill:${p.c};--card:${p.k};--go:${p.c}`};
const sh8=k=>{const n=Arena.LAY[k].n;return/^Σχήμα/.test(n)?n:'Σχήμα: '+n.toLowerCase()};
/* το έξτρα με λόγια */
const xt8=X=>{if(!X)return'';if(X.k==='tech'){const t=TE8[X.i];return['Νέα τεχνολογία',`${t.n}. ${t.p} Τηλεθέαση +${t.r}.`]}if(X.k==='host'){const h=host(X.id);return['Φέρνουν παρουσιαστή',`${h.name}, ${h.role.charAt(0).toLowerCase()+h.role.slice(1)}. Έρχεται μαζί τους, χωρίς άλλη αμοιβή.`]}if(X.k==='guest'){const g=gu7(X.id);return g?['Φέρνουν guest star',`${g.n}, από ${acc(g.ar.c6)}. Τραγουδά στον τελικό, πληρωμένο από αυτούς.`]:''}if(X.k==='aren')return['Νέα αρένα','Έχουν κλείσει πρώτοι έναν χώρο που δεν έχει ανοίξει ακόμα.'];return['Φέρνουν χρήματα',`Έχουν μαζί τους ${X.n}. Η προσφορά είναι ${eur(X.c)} πιο χαμηλή.`]},
 xr8=()=>{const X=S.nf.p8&&S.nf.ex8;return X&&X.k==='tech'?TE8[X.i].r:0},
 hf8=h=>!!(S.nf&&S.nf.p8&&S.nf.ex8&&S.nf.ex8.k==='host'&&S.nf.ex8.id===h.id),
 gf8=g=>g&&S.nf&&S.nf.p8&&S.nf.ex8&&S.nf.ex8.k==='guest'&&S.nf.ex8.id===g.id?{...g,c:0}:g;
const me8=id=>{const m=mem8p(id);if(!m)return'';const d=S.year-m.y,w=d===1?'Πέρσι':`Το ${m.y}`;return m.ok?`${w} δουλέψατε μαζί και πήγε καλά.${d<=2?' Κάνουν καλύτερη τιμή.':''}`:`${w} δουλέψατε μαζί και δεν πήγε καλά. Ζητούν δεύτερη ευκαιρία.`};
A.prod=v=>{const N=S.nf;if(!N.pro){const a=(N.vp8||{})[v]?av8L()[v]||null:null,x=ex8L()[v]||null;N.av8=a;N.ex8=x;N.p8=1;N.nv8=1;N.tt8=a&&AV8[a].out&&(N.tn8||{})[v]?1:0}N.pro=v;nfSp0();N.h=N.ex8&&N.ex8.k==='host'?[N.ex8.id]:[];if(N.ex8&&N.ex8.k==='guest')N.guest=N.ex8.id;memo.clear();go('nfhost')};
const un8=()=>{const N=S.nf;if(!N)return;if(N.p8&&N.ex8&&N.ex8.k==='guest'&&N.guest===N.ex8.id)N.guest=null;N.av8=N.ex8=N.p8=null;N.nv8=N.tt8=0;N.wr8=N.wd8=[];memo.clear()};
{const b0=A.nfb;A.nfb=v=>{if(v!=='nfhost'&&v!=='nfopn'&&v!=='nfgst')un8();return b0(v)};const s0=A.subs;A.subs=()=>{un8();return s0()}}
V.nfprod=()=>{const N=S.nf;if(N.pro){N.pro=null;un8()}const v=ven(N.ven),mx=nfCap(),k=cityK(),F=['Ναι','Μέτρια','Όχι'],L=pr8L().map(offer).map(o=>{const w=vn8(v,o.A),fx=nfVen(w)+(o.A&&o.A.out&&tn31(o.c.id)?tnC8(o.A):0)+(N.ct?nfFormat().n*2:0);return{...o,w,tot:Math.max(200,Math.round((fx+o.price)*k))}}).map(o=>({...o,ok:o.tot+(N.ct?Math.round(8*nx('h')*k):10)*(o.X&&o.X.k==='host'?0:1)<=mx})).sort((a,b)=>pso==='q'?b.q-a.q:pso==='rk'?a.rk-b.rk:pso==='fit'?a.fit-b.fit||b.q-a.q:a.price-b.price),nx8=PROS.filter(c=>(RQ8[c.id]||0)>rep8()).length;
 return`<h1>${{6:'Έξι',7:'Επτά',8:'Οκτώ'}[L.length]||L.length} προτάσεις</h1><p class="lead">Ζήτησες: ${v.n.toLowerCase()}, ${v.cap.toLocaleString('de-DE')} θέσεις${cityOut()?', '+cityN().n:''}, ${nfNights()===1?'μία βραδιά':nfNights()+' βραδιές'}. Ταμείο ως ${eur(mx)}, και χρειάζεσαι κάτι για παρουσιαστή.</p>${nx8?`<p class="note">${nx8===1?'Μία μεγάλη εταιρεία δεν ήρθε':nx8+' μεγάλες εταιρείες δεν ήρθαν'} ακόμα. ${nx8===1?'Περιμένει':'Περιμένουν'} να μεγαλώσει ο εθνικός.</p>`:''}`+carW('prod',L.map(o=>{const T=o.T8,X=xt8(o.X),m=me8(o.c.id);return`<article class="card idea prc" style="${pcl8(o.c.id)}"><div class="live">${cv3({...nf3(o.c.id),view:'cam'},780,590,'s3a s3nf')}<p class="tagk">${o.c.n}</p></div><h2>${o.ti}</h2><p class="fine">${sh8(nf3(o.c.id).layout)}. Χρώματα: ${P3(nf3(o.c.id).pal).n.toLowerCase()}.</p><p>${o.idea}</p>${vbox31(o)}${X&&X[0]!=='Νέα αρένα'?`<p class="ex8"><strong>${X[0]}:</strong> ${X[1]}</p>`:''}${m?`<p class="fine">${m}</p>`:''}<dl class="rep q4 q22">${['Σκηνή','Φώτα','Ήχος','Σκηνοθεσία'].map((n,i)=>`<div><dt>${n}${o.A?dl31(o.st[i]-of31(o.c.id,0,0).st[i]):''}</dt><dd>${bar(o.st[i])}</dd></div>`).join('')}<div class="w31"><dt>Εντύπωση στην τηλεόραση${o.A?dl31(o.w.at-v.at):''}</dt><dd>${bar(Math.min(100,Math.round(o.w.at*.9)))}</dd></div></dl><p>${o.A?'Τον χώρο τον ξέρουν και τον έχουν μετρήσει.':o.fit===0?'Έχουν δουλέψει σε τέτοιο χώρο.':o.fit===1?'Σε τέτοιο χώρο θα τα καταφέρουν.':'Ο χώρος δεν ταιριάζει στον εξοπλισμό τους.'} Ρίσκο: ${o.rk}%.</p>${nfPkL(o.c.id)}<div class="num two2 sm2"><div><strong>${eur(o.price)}</strong>Προσφορά</div><div><strong>${eur(o.tot)}</strong>Συνολικά</div></div><details><summary>Το πλάνο της βραδιάς</summary><p>${o.c.p}</p><dl class="pcs pl">${[['Άνοιγμα',T[0]],['Σκηνή',T[1]],['Κάρτες',T[2]],['Αποτελέσματα',T[3]],['Ομάδα',o.c.team],['Έχουν κάνει',o.c.past]].map(([a,b])=>`<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl></details>${btn('prod',o.ok?'Υπόγραψε':'Δεν φτάνει το ταμείο',o.c.id,'go',o.ok?'':'disabled')}</article>`}),'Οι προτάσεις')+
 card(`<h2>Σύγκριση</h2><table class="cmpr">${cmpHead('pso',pso,[['','Εταιρεία'],['price','Σύνολο',1],['q','Ποιότ.',1],['rk','Ρίσκο',1],['fit','Χώρος',1]])}<tbody>${L.map((o,i)=>`<tr data-i="${i}" class="${o.ok?'':'no'}"><td><button class="lnk" data-a="islide" data-v="${i}" style="color:${PCOL[o.c.id][0]}">${o.c.n}</button></td><td class="n">${eur(o.tot).replace('.000','K')}</td><td class="n"><strong>${Math.round(o.q)}</strong></td><td class="n">${o.rk}%</td><td class="n">${o.A?'Άλλος':F[Math.min(2,o.fit)]}</td></tr>`).join('')}</tbody></table><small>Πάτα εταιρεία για να τη δεις, ή στήλη για να ταξινομήσεις. Το σύνολο έχει μέσα χώρο και συμμετοχές.</small>`,'flat')+btn('nfb','Άλλος χώρος','nfven','wide')};
/* στο τέλος κρατάμε πώς πήγε η συνεργασία */
{const e0=A.nfend;A.nfend=()=>{const N=S.nf,p=N.p8?look8p(N.pro).i:null;const r=e0(),o=N.out;if(o&&N.pro){const m=mem8p(N.pro),ok=!o.flop&&o.X>=55;S.pm8={...(S.pm8||{}),[N.pro]:{y:S.year,ok:ok?1:0,n:m&&m.ok&&ok&&S.year-m.y<=2?m.n+1:1,st:p,X:o.X}};S.nf.er8=ok}return r}}
{const m0=V.nfmoney;V.nfmoney=()=>{const h=m0(),N=S.nf;if(!N.p8||!N.pro)return h;const o=offer(N.pro),x=card(`<h2>${o.c.n}</h2><p>${N.er8?'Η συνεργασία πήγε καλά. Του χρόνου μπορεί να φέρουν καλύτερη τιμή ή τη συνέχεια της σκηνής.':'Δεν πήγε όπως το υποσχέθηκαν. Μπορεί να μην ξανάρθουν για λίγο καιρό.'}</p>`),i=h.lastIndexOf('<div class="cta">');return i<0?h+x:h.slice(0,i)+x+h.slice(i)}}
