/* Πλατίνα, δόση 9: βιντεοκλίπ και ραδιόφωνο, η μηχανή.
   S.cv παραγωγές σε εξέλιξη: {id,s,a,d,i,l,x,z,c,t0,t1,dq}. Έτοιμο κλιπ στο τραγούδι: s.vc={d,i,l,x,z,c,q,k,t}. t=0 ως να βγει το τραγούδι.
   s.v1 προβολές εβδομάδας, s.vw σύνολο, s.rp παιξίματα εβδομάδας, s.rT σύνολο, s.rk καλύτερη θέση. S.ch.r ραδιόφωνο, S.ch.v Viewbox: [κλειδί, τιμή, πριν, καλύτερη, εβδομάδες]. */
'use strict';
const VST={cin:'Ταινία',perf:'Χορός',doc:'Αληθινή ζωή',sur:'Όνειρο',retro:'Ρετρό',glam:'Λάμψη',night:'Νύχτα',nat:'Φύση',hum:'Χιούμορ',exp:'Πείραμα'},
/* σκηνοθέτες: όνομα|φύλο|ηλικία|πρόσωπο|ικανότητα|αμοιβή|ύφος|είδη|πότε δέχεται (φήμη)|καλό|παραξενιά|κωδικός παραξενιάς */
VDR=`Ορέστης Καλλιγάς|m|44|u155|89|22000|cin night|laiko laikopop ballad entechno pop|50|Κάνει κάθε κλιπ μικρή ταινία.|Ξεπερνάει σχεδόν πάντα το μπάτζετ.|over
Δάφνη Μελισσηνού|f|36|u144|84|14000|sur exp|alternative pop synthpop indie rnb|38|Σκέφτεται εικόνες που δεν έχεις ξαναδεί.|Αλλάζει ιδέα την τελευταία στιγμή.|wild
Τζέι Ραφαηλίδης|m|29|u153|74|7000|night doc|trap rap hyperpop rnb|18|Ξέρει κάθε δρόμο της Αθήνας.|Φέρνει δέκα φίλους σε κάθε γύρισμα.|over
Ίνα Βαρδάκη|f|41|u152|87|18000|glam perf|pop dance latin laikopop disco|46|Κανείς δεν φωτίζει καλύτερα ένα πρόσωπο.|Δουλεύει μόνο με δικό της συνεργείο.|crew
Μάνος Κουρής|m|52|u139|70|5000|retro doc|rebetiko laiko folk nisiotiko entechno|0|Φιλμ, ποτέ ψηφιακό.|Αργεί στο μοντάζ.|slow
Στέφανος Ζήσης|m|33|u143|66|3200|hum doc|pop rap novelty indie laikopop|0|Σε κάνει να γελάς χωρίς να το καταλάβεις.|Δεν παίρνει τίποτα στα σοβαρά.|wild
Κορίνα Αλεξίου|f|27|u148|60|1800|doc nat|indie ballad alternative entechno folk|0|Μία κάμερα, φυσικό φως, καμία πόζα.|Χάνεται στις μεγάλες παραγωγές.|small
Βίκτωρ Λαμπρινός|m|48|u147|92|30000|cin glam|pop ballad laikopop classical soul|62|Τα κλιπ του παίζονται σε φεστιβάλ.|Δύσκολος με τους καλλιτέχνες.|hard
Πέρσα Νικολαΐδου|f|31|u154|78|9000|exp sur|hyperpop electronic techno house trap synthpop|22|Ζει πέντε χρόνια μπροστά.|Χωρίζει το κοινό στα δύο.|wild
Κλειώ Ρούσσου|f|38|u156|81|12000|perf night|dance rnb latin afrobeats soul pop reggaeton|32|Ήταν χορεύτρια και το βλέπεις.|Θέλει πολλές πρόβες.|tire
Άγης Θωμόπουλος|m|39|u157|76|8500|nat cin|nisiotiko ethno folk balkan pop rock|18|Βρίσκει τοποθεσίες που δεν έχει κανείς.|Περιμένει όσο χρειαστεί το σωστό φως.|slow
Ρωξάνη Μπέη|f|45|u142|83|13000|retro glam|disco jazz soul pop laikopop chanson|38|Μια δεκαετία σε κάθε πλάνο.|Διαλέγει εκείνη τα ρούχα.|hard
Χάρης Δημάκης|m|24|u123|57|1200|hum exp|rap trap novelty hyperpop pop|0|Γυρίζει με κινητό και το βλέπουν όλοι.|Παραδίδει την τελευταία νύχτα.|small
Μαριλία Φωκά|f|30|u158|72|6500|night retro|rock metal alternative indie|10|Καπνός, ιδρώτας και σωστό μοντάζ.|Γυρίζει μόνο μετά τα μεσάνυχτα.|tire
Nils Aaberg|m|43|u149|95|70000|cin exp perf|pop dance electronic rnb rap synthpop|80|Έχει γυρίσει τους μεγαλύτερους του κόσμου.|Δουλεύει μόνο με τεράστια συνεργεία.|big`.split('\n').map((l,i)=>{const f=l.split('|');return{id:i,n:f[0],g:f[1],age:+f[2],im:f[3],q:+f[4],f:+f[5],st:f[6].split(' '),ge:f[7].split(' '),mn:+f[8],up:f[9],dn:f[10],k:f[11]}}),
/* πού: όνομα, επιπλέον κόστος, πολλαπλασιαστής συνεργείου */
VPL9={st:['Στούντιο',1500,1,'Όλα υπό έλεγχο'],ci:['Αθήνα',900,1,'Δρόμοι, ταράτσες, λεωφορεία'],is:['Νησί',5000,1.18,'Θάλασσα και πέτρα'],mo:['Βουνό και χωριό',3500,1.12,'Ομίχλη, δάσος, σιωπή'],pi:['Μπουζούκια',4000,1.05,'Πίστα, τραπέζια, λουλούδια'],ab:['Εξωτερικό',16000,1.45,'Άλλη πόλη, άλλο φως']},
VXT={da:['Χορευτές',6000,'perf glam'],ac:['Γνωστός ηθοποιός',12000,'cin'],cl:['Ρούχα από σχεδιαστή',5000,'glam retro exp'],ca:['Αυτοκίνητα',3500,'night glam hum'],dr:['Πλάνα με drone',1800,'nat cin'],fx:['Ψηφιακά εφέ',9000,'sur exp'],ex:['Πλήθος κομπάρσων',4500,'cin perf doc'],an:['Ζώα στο πλατό',2200,'hum nat sur']},
VSZ=[['Με κινητό',900,1,'Εσείς, ένα τηλέφωνο και καλή ιδέα'],['Απλή',4500,1,'Μικρό συνεργείο, μία μέρα'],['Κανονική',17000,2,'Κανονικό πλατό, δύο μέρες'],['Μεγάλη',55000,3,'Σκηνικά, γερανοί, τρεις μέρες'],['Διεθνής',190000,4,'Ό,τι θα είχε ένα παγκόσμιο όνομα']],
/* ιδέες: τίτλος|περιγραφή|ύφος|θέματα|φόντο|στήσιμο|μπροστά|πού */
VID=`Η τελευταία ταράτσα|Τραγουδάει μόνο του ένα πρόσωπο, ενώ η πόλη ανάβει ένα ένα τα παράθυρα.|cin|heart city hope|roof|r||ci
Χορός στο πλυντήριο|Στις τρεις το πρωί, ανάμεσα σε μηχανές που γυρίζουν.|perf|fun party body|laun|3|bub|ci st
Δίπλα δίπλα|Ο ίδιος άνθρωπος πρωταγωνιστεί και στις δύο πλευρές ενός καβγά.|cin|heart love|bed|2||st
Κάτω από το νερό|Όλα κινούνται αργά και κανείς δεν παίρνει ανάσα.|sur|dark sea heart|water|u|bub|st is
Το πανηγύρι που δεν τελείωσε|Τραπέζια, φωτάκια και ένα χωριό που χορεύει ως το πρωί.|doc|roots party fun|fest|l|gar|mo is
Χίλια κινητά|Όλο το κλιπ φαίνεται μέσα από οθόνες άλλων.|exp|fame fun|white|c|pho|st ci
Ο οδηγός|Μια νύχτα πίσω από το τιμόνι, με έναν επιβάτη που δεν μιλάει.|night|heart city dark|car|c|car|ci
Λευκό δωμάτιο|Τίποτα άλλο. Ένα πρόσωπο και το τραγούδι.|doc|love heart hope|white|b||st
Η πίστα είναι άδεια|Καρέκλες ανάποδα, ένα φως, και κάποιος που τραγουδάει για κανέναν.|cin|heart fame dark|pista|c|flo|pi
Τρένο χωρίς στάση|Κάθε βαγόνι είναι και μια άλλη χρονιά.|retro|hope heart city|train|r||ci ab
Βασίλισσα του σούπερ μάρκετ|Στέμμα, καρότσι και διάδρομος με κονσέρβες.|hum|power fun fame|mark|c|crn|ci st
Στο δάσος με καθρέφτες|Κάθε καθρέφτης δείχνει κάποιον άλλο.|sur|dark myth heart|wood|3|mir|mo
Μια κόκκινη κορδέλα|Ενώνει δύο ανθρώπους σε όλη την πόλη.|cin|love city hope|street|2|rib|ci
Γάμος χωρίς γαμπρό|Όλοι έχουν έρθει. Λείπει μόνο ένας.|hum|heart power fun|wed|c|flo|mo is
Μέσα στην τηλεόραση|Αλλάζει κανάλι και βρίσκεται σε άλλη εκπομπή.|retro|fame fun power|tv|c|tv|st
Χορογραφία στο μετρό|Σαράντα άνθρωποι σε μια αποβάθρα, ένα βήμα.|perf|power city party|metro|3||ci
Το καράβι φεύγει|Αποχαιρετισμός στο λιμάνι, από πρωί ως βράδυ.|doc|heart sea roots|port|l|gul|ci is
Σκόνη και άλογο|Ένας καβαλάρης, ένα χωριό, καμία εξήγηση.|cin|power myth dark|dese|r|sun|ab mo
Πάρτι στην κουζίνα|Στην κουζίνα γίνονται πάντα τα καλύτερα πάρτι.|doc|party fun love|kit|3|cnf|st ci
Η έκθεση|Ο ίδιος άνθρωπος είναι κάθε πίνακας στο μουσείο.|sur|fame love body|muse|c|frm|st ab
Βροχή μέσα στο σπίτι|Βρέχει μόνο στο σαλόνι του.|sur|heart dark|bed|c|rai|st
Πρώτη μέρα σχολείου|Οι μεγάλοι κάθονται στα θρανία.|hum|fun hope power|scho|c||st ci
Νέον και βρεγμένος δρόμος|Μία λήψη, ένας δρόμος, όλα αντανακλούν.|night|city body dark|neon|r|rai|ci ab
Φωτιά στην παραλία|Μια παρέα, μια κιθάρα και η τελευταία μέρα του Αυγούστου.|nat|summer love hope|beac|l|spk|is
Η αίθουσα χορού|Μόνο σώμα, ιδρώτας και ένας τοίχος με καθρέφτη.|perf|body power love|danc|3||st
Στο διάστημα|Στολή, πλανήτης και απόλυτη ησυχία.|exp|hope dark fame|spac|u|sta|st
Μια μέρα πίσω|Όλο το κλιπ παίζει ανάποδα.|exp|heart hope|street|l|rev|ci
Το γκαράζ|Τέσσερις φίλοι, ενισχυτές και γείτονες που χτυπούν την πόρτα.|night|power party city|gara|3|smo|ci st
Παράσταση για έναν|Άδειο θέατρο, ένας θεατής στη δέκατη σειρά.|cin|love heart fame|thea|c||st ab
Η πισίνα τον Ιανουάριο|Μαγιό, γούνα και φύλλα στο νερό.|glam|fame body power|pool|r|lea|st ab
Χιόνι στο νησί|Κάτι που δεν γίνεται ποτέ, και όμως.|sur|hope myth sea|isla|c|sno|is
Άδεια πόλη|Δεκαπενταύγουστος στην Αθήνα, ούτε ένα αμάξι.|doc|city summer heart|street|c|sun|ci
Οι γιαγιάδες χορεύουν|Εκείνες κλέβουν την παράσταση, και το ξέρουν.|hum|roots fun party|vill|3||mo is
Χίλια λουλούδια|Βρέχει λουλούδια σε αργή κίνηση.|glam|love body fame|pink|b|flo|st pi
Το κυνήγι|Κάποιος τρέχει. Δεν μαθαίνουμε ποτέ γιατί.|cin|dark power city|wood|r|rai|mo ci
Βαλκανικός γάμος|Χάλκινα, άλογα και μια νύφη με αθλητικά.|perf|party roots fun|fest|3|cnf|mo ab
Στην κορυφή|Πάνω από τα σύννεφα, με ένα παλτό.|nat|power hope myth|moun|c|sno|mo ab
Μηχανή του χρόνου|Κάθε κουπλέ και άλλη δεκαετία.|retro|fun fame love|disco|3|dis|st
Το ρομπότ που ερωτεύτηκε|Μια ιστορία σε τρία λεπτά, με καλό τέλος.|exp|love hope fun|labo|2||st
Ανάποδος κόσμος|Περπατάει στο ταβάνι και κανείς δεν το προσέχει.|sur|power fun dark|bed|u||st
Ένα τραπέζι για δέκα|Οικογένεια, φαγητό και πράγματα που δεν λέγονται.|doc|roots heart love|kit|c|tab|st mo
Τα φώτα της Εθνικής|Από την Αθήνα ως το χάραμα.|night|city heart hope|car|r|lig|ci
Η βασίλισσα του πάγου|Παγωμένο παλάτι, ζεστό τραγούδι.|glam|power myth dark|ice|c|sno|st ab
Ποδόσφαιρο στην αλάνα|Όλη η γειτονιά, ένα τέρμα από πέτρες.|doc|fun city roots|alan|l||ci
Μια λήψη|Τρία λεπτά χωρίς ούτε ένα κόψιμο.|cin|city power love|club|c|smo|ci st
Λούνα παρκ κλειστό|Όλα τα φώτα ανάβουν μόνο για έναν.|sur|love hope party|luna|r|lig|ci ab
Στούντιο από χαρτί|Όλο το σκηνικό είναι κομμένο με ψαλίδι.|exp|fun love hope|pape|c|cut|st
Μυστικό δείπνο|Μάσκες, κεριά και κάποιος που ψεύδεται.|glam|dark fame myth|pala|c|tab|st ab
Το φορτηγό με τη σκηνή|Παίζουν πάνω σε ένα φορτηγό που δεν σταματάει.|doc|party power city|road|3|dus|ci mo
Αρχαίο θέατρο, σήμερα|Μάρμαρο, αθλητικά και πανσέληνος.|cin|myth power roots|ruin|c|mno|ci is
Τηλεφωνικός θάλαμος|Καλεί έναν αριθμό που δεν υπάρχει πια.|retro|heart city dark|street|l|boo|ci ab
Χορός κάτω από τη γέφυρα|Σκιές τεράστιες στο τσιμέντο.|night|body power party|brid|s||ci
Το καλοκαίρι σε φιλμ|Οικογενειακές κασέτες που δεν γύρισε κανείς.|retro|summer love roots|beac|3|flm|is
Κήπος στη μέση της ασφάλτου|Εκεί που περπατάει φυτρώνουν δέντρα.|nat|hope love city|gard|c|lea|ci mo
Δίδυμα|Δύο ίδιοι άνθρωποι, μόνο ο ένας λέει αλήθεια.|exp|dark fame love|red|2||st
Ο άνθρωπος με το μπαλόνι|Διασχίζει όλη την πόλη και δεν το αφήνει.|hum|hope love city|roof|l|bal|ci
Χορεύοντας με τη θάλασσα|Ξυπόλυτα βήματα και κύματα στον ρυθμό.|perf|sea summer body|beac|c|wat|is
Κασέτα|Το τραγούδι παίζει μέσα σε ένα παλιό ραδιοκασετόφωνο.|retro|love summer city|tape|c||st
Σκακιέρα|Άνθρωποι πιόνια, και μια κίνηση που τα αλλάζει όλα.|sur|power dark love|ches|3||st ab
Φάρος|Ένα φως, μια νύχτα, μια απάντηση που αργεί.|nat|sea hope heart|lite|l|wav|is`.split('\n').map((l,i)=>{const f=l.split('|');return{id:i,t:f[0],p:f[1],s:f[2],th:f[3].split(' '),b:f[4],l:f[5],o:f[6],w:f[7].split(' ')}}),
vSng=s=>[s.th,s.th2].filter(Boolean),
/* πόσο ταιριάζει μια ιδέα */
vFit=(s,i,d)=>{const I=VID[i],D=VDR[d];return(vSng(s).filter(t=>I.th.includes(t)).length*13)+(D.st.includes(I.s)?14:0)+(D.ge.includes(s.g)?4:0)},
vUsd=(i,a)=>S.my.some(z=>z.vc&&z.vc.i===i&&z.a===a)?30:S.my.some(z=>z.vc&&z.vc.i===i)||(S.cv||[]).some(c=>c.i===i)?14:0,
vIds=(s,d,o=0)=>{const L=VID.map(x=>[x.id,vFit(s,x.id,d)+hsh(s.id+'v'+x.id+'_'+d)%13-(vUsd(x.id,s.a))]).sort((a,b)=>b[1]-a[1]).map(x=>x[0]);const n=(o*3)%30;return L.slice(n,n+3)},
vCan=(d,a)=>{const x=S.A[a],D=VDR[d];return Math.max(x.fg,x.fw*1.1,S.rep*.7)>=D.mn},
clCo=o=>{const D=VDR[o.d],Z=VSZ[o.z],P=VPL9[o.l],f=1-sq('im')*.0016,b=Z[1]*P[2]+P[1]*[.25,.6,1,1.6,3][o.z]+o.x.reduce((s,k)=>s+VXT[k][1]*[.35,.6,1,1.7,3][o.z],0);return rn2(b*f)+rn2(D.f*(D.k==='crew'?1.15:1)*[.5,.8,1,1.35,2][o.z])},
/* χορηγός μέσα στο κλιπ: πληρώνει ένα μέρος, φαίνεται λίγο */
clSp=(s,o)=>S.A[s.a].fg<40?0:rn2(Math.min(clCo(o)*.35,500*10**(S.A[s.a].fg/36))),clNt=(s,o)=>clCo(o)-(o.sp?clSp(s,o):0),
clWk=o=>VSZ[o.z][2]+(VDR[o.d].k==='slow'?1:0),
/* τι θα βγει, χωρίς την τύχη */
clQ=(s,o)=>{const D=VDR[o.d],I=VID[o.i],a=AR[s.a],m=vSng(s).filter(t=>I.th.includes(t)).length;let q=D.q*.42+[7,14,21,27,32][o.z]+m*3+(D.st.includes(I.s)?4:-4)+(D.ge.includes(s.g)?2:-2)+(I.w.includes(o.l)?3:-6)-(o.sp?2:0)+(a.st.ch-55)*.09+(a.st.pr-55)*.05+sq('im')*.035;let u=0;for(const k of o.x)u+=VXT[k][2].split(' ').includes(I.s)?3:u>3?-1:.8;q+=Math.min(5,u);if(D.k==='small')q+=o.z>2?-9:o.z<2?6:0;if(D.k==='big')q+=o.z>2?2:-12;return cl(q,15,98)},
clK=(q,c)=>cl(.18+(q-28)/70*1.35,.12,1.5)*cl(.42+.24*Math.log10(Math.max(1,c/700)),.4,1.25)*1.12,
clS=s=>s.vc?s.vc.k:CLIP[s.cl||0][2],clAge=s=>s.vc?S.t-(s.vc.t||S.t):S.t-s.t0,cvO=i=>(S.cv||[]).find(c=>c.s===+i),clOkS=s=>s.a&&S.M[s.a]&&['ok','set','out'].includes(s.s)&&!s.vc&&!cvO(s.id),
CLM=['Χωρίς κλιπ','Κινούμενο εξώφυλλο','Απλό κλιπ','Κανονικό κλιπ','Μεγάλη παραγωγή'];
function clGo(s,o){const c=clCo(o),n=clNt(s,o);if(S.cash<n)return 0;if(n<c)pay('spo',c-n,s.a);pay('clip',-c,s.a);const w=clWk(o);S.cv.push({id:S.tn++,s:s.id,a:s.a,d:o.d,i:o.i,l:o.l,x:[...o.x],z:o.z,c,sp:o.sp?1:0,t0:S.t,t1:S.t+w,dq:0});if(S.M[s.a])S.M[s.a].en=cl(S.M[s.a].en-KOP*(3+o.z*1.5+(VDR[o.d].k==='tire'?5:0)));note(s.a,`Γύρισμα για το «${s.t}» με ${VDR[o.d].n}`);return c}
/* αυτόματη επιλογή με ένα ποσό */
function clAuto(s,m){let B=null;for(const D of VDR)if(vCan(D.id,s.a))for(let z=0;z<5;z++)for(const i of vIds(s,D.id)){const l=VID[i].w[0],X=Object.keys(VXT).filter(k=>VXT[k][2].split(' ').includes(VID[i].s));for(let n=0;n<=Math.min(2,X.length);n++){const o={d:D.id,z,i,l,x:X.slice(0,n)},c=clCo(o);if(c>m)continue;const q=clQ(s,o),v=clK(q,c)+q*.004+(hsh(s.id+'d'+D.id)%10)*.012;if(!B||v>B[0])B=[v,o]}}return B&&B[1]}
function clEnd(c){const s=sgo(c.s);if(!s){return}const D=VDR[c.d],q=Math.round(cl(clQ(s,c)+c.dq+R.g(0,D.k==='wild'?7:3.5),15,99));s.vc={d:c.d,i:c.i,l:c.l,x:c.x,z:c.z,c:c.c,q,k:Math.round(clK(q,c.c)*100)/100,t:s.s==='out'?S.t:0};if(s.s==='out')clOut(s);else line(s.a,`Το κλιπ για το «${s.t}» είναι έτοιμο, βαθμός ${q}. Βγαίνει μαζί με το τραγούδι`,q>76?'up':'ok','song',s.id)}
function clOut(s){const v=s.vc,m=S.M[s.a];v.t=S.t;line(s.a,`Βγήκε το κλιπ για το «${s.t}», βαθμός ${v.q}`,v.q>80?'win':v.q<48?'down':'up','song',s.id);if(m){m.hp=cl(m.hp+Math.max(0,(v.q-50)*.16));if(v.q>84)rel(s.a,3)}if(v.q>78&&!s.vi&&R.c((v.q-74)/95)){s.vi=[S.t,1.5+R.n()*1.3];line(s.a,`Μια σκηνή από το κλιπ «${VID[v.i].t}» παίζει παντού`,'win','song',s.id)}{const d=S.A[s.a];d.fg=cl(d.fg+cl((v.q-55)*.025,0,1.1)*room(AR[s.a],d.fg))}if(v.z===4&&v.q>74){const d=S.A[s.a];d.fw=cl(d.fw+(v.q-70)*.06)}if(v.q>86)addN('g',`${VDR[v.d].n}: το νέο κλιπ ${tou(AR[s.a])} ${gen(AR[s.a])} κάνει θόρυβο`,s.a)}
function clipIni(){if(!S.cv)S.cv=[];if(!S.ch.r)S.ch.r=[];if(!S.ch.v)S.ch.v=[];for(const r of S.rl)if(r.s==='draft'&&r.clip>1)r.clip=1}
function clipWk(){clipIni();for(const c of S.cv)if(!c.ev&&c.t1>S.t&&c.z>0&&S.M[c.a]&&R.c(VDR[c.d].k==='over'?.38:.2)){c.ev=1;push('clpb',{a:c.a,x:c.id,y:(VDR[c.d].k==='over'?['bud','bud','rai','act']:['rai','act','bud','ins']).filter(k=>k!=='rai'||c.l!=='st'&&c.l!=='pi').filter(k=>k!=='act'||c.x.includes('ac'))[R.i(0,1)]||'ins'})}
 for(const c of S.cv.filter(c=>S.t>=c.t1))clEnd(c);S.cv=S.cv.filter(c=>S.t<c.t1&&sgo(c.s));radWk()}
EV.clpb={r:'im',w:1,ok:0,t:e=>{const c=S.cv.find(x=>x.id===e.x);return c?`Στο γύρισμα για το «${sgo(c.s).t}»`:'Το γύρισμα τελείωσε'},p:e=>{const c=S.cv.find(x=>x.id===e.x);if(!c)return'Δεν χρειάζεται πια απόφαση.';const D=VDR[c.d];return{bud:`${D.g==='f'?'Η':'Ο'} ${D.n} θέλει άλλα ${eur(rn2(c.c*.22))}. «Χωρίς αυτά, η μεγάλη σκηνή δεν βγαίνει.»`,rai:'Έπιασε βροχή και το συνεργείο περιμένει.',act:`Ο ηθοποιός δεν θα έρθει. ${D.g==='f'?'Η':'Ο'} ${D.n} περιμένει απάντηση.`,ins:`${D.g==='f'?'Η':'Ο'} ${D.n} βρήκε κάτι καλύτερο στο πλατό και θέλει να αλλάξει το τέλος.`}[e.y]},o:e=>{const c=S.cv.find(x=>x.id===e.x);if(!c)return[['Εντάξει','',()=>say('')]];const n=rn2(c.c*.22);return{bud:[[`Δώσε τα, ${eur(n)}`,'Η σκηνή γίνεται όπως πρέπει',()=>{pay('clip',-n,c.a);c.c+=n;c.dq+=6;return say('Η μεγάλη σκηνή γυρίστηκε.')}],['Βγάλ’ το με όσα έχεις','Θα κοπεί κάτι',()=>{c.dq-=3;return say('Βρήκαν άλλη λύση.')}]],rai:[['Γυρίστε μέσα στη βροχή','Ή θα βγει υπέροχο ή χάλια',()=>{c.dq+=R.c(.5)?8:-7;return say('Μούσκεμα όλοι, αλλά γυρίστηκε.')}],[`Περιμένετε, ${eur(rn2(c.c*.12))}`,'Μία εβδομάδα πίσω',()=>{const x=rn2(c.c*.12);pay('clip',-x,c.a);c.c+=x;c.t1++;return say('Το γύρισμα πάει μία εβδομάδα πίσω.')}]],act:[['Παίζει ένας φίλος','Χωρίς κόστος',()=>{c.x=c.x.filter(k=>k!=='ac');c.dq+=R.g(-1,3);return say('Ο φίλος τα πήγε καλύτερα απ’ όσο περίμεναν.')}],[`Βρες άλλον, ${eur(rn2(c.c*.15))}`,'',()=>{const x=rn2(c.c*.15);pay('clip',-x,c.a);c.c+=x;c.dq+=3;return say('Βρέθηκε άλλος ηθοποιός.')}]],ins:[['Εμπιστεύσου τη νέα ιδέα','Μπορεί να πάει πολύ καλά',()=>{c.dq+=R.g(2,6);return say('Άλλαξαν το τέλος.')}],['Μείνετε στο σχέδιο','Σίγουρα πράγματα',()=>{c.dq+=1;return say('Γυρίστηκε όπως ήταν.')}]]}[e.y]},b:1,d:1};
{const d=EV.clpb;delete d.ok;for(const k of['t','p','o']){const f=d[k];d[k]=e=>{try{return f(e)}catch(x){return k==='o'?[['Εντάξει','',()=>say('')]]:'Το γύρισμα τελείωσε'}}}}
Object.assign(LN,{clip:LN.clip||'Βιντεοκλίπ'});
/* ---------- ραδιόφωνο ---------- σταθμοί: όνομα|συχνότητα|πόλη|είδη|βάρος|χρώμα */
const RST=`Φάρος|93,4|Αθήνα|pop dance latin synthpop disco reggaeton|1.35|#f0a202
Πίστα FM|102,1|Αθήνα|laiko laikopop nisiotiko balkan|1.35|#d8315b
Αστικό|90,4|Αθήνα|pop laikopop ballad soul rnb|1.1|#3f6fd8
Γραμμόφωνο|88,6|Αθήνα|entechno rebetiko folk ballad jazz classical chanson ethno|.8|#7a5230
Block|96,2|Αθήνα|rap trap rnb hyperpop afrobeats reggaeton|.9|#5a3d9a
Βαλβίδα|105,9|Αθήνα|rock metal alternative indie country|.7|#3a3a3f
Νέον|107,3|Αθήνα|electronic house techno dance synthpop hyperpop kpop|.65|#1f7a8c
Βοριάς|94,7|Θεσσαλονίκη|laiko laikopop pop rock entechno rap|.85|#17694a`.split('\n').map((l,i)=>{const f=l.split('|');return{id:i,n:f[0],q:f[1],c:f[2],g:f[3].split(' '),w:+f[4],cl:f[5]}}),
radG=g=>RST.reduce((s,x)=>s+(x.g.includes(g)?x.w:x.w*.06),0)/3.1,
/* παιξίματα ανά σταθμό */
radB=s=>{const L=RST.map(x=>[x,x.w*(x.g.includes(s.g)?1:s.rg&&x.g.includes(s.rg)?.7:.06)*(.7+(hsh(s.id+'r'+x.id)%60)/100)]),z=L.reduce((a,b)=>a+b[1],0);return L.map(([x,v])=>[x,Math.round((s.rp||0)*v/z)]).filter(x=>x[1]>0).sort((a,b)=>b[1]-a[1])};
function radWk(){const old=k=>{const O={};(S.ch[k]||[]).forEach((r,i)=>O[r[0]]=[i+1,r]);return O},put=(L,k)=>{const O=old(k);L.sort((a,b)=>b[1]-a[1]);S.ch[k]=L.slice(0,40).map(([i,v],n)=>{const o=O[i];return[i,Math.round(v),o?o[0]:0,o?Math.min(o[1][3],n+1):n+1,o?o[1][4]+1:1]})},Q=[],W=[],Or=old('r');
 S.ch.g.forEach((r,i)=>{if(r[0][0]==='m')return;const x=xT(r[0]);if(!x.a)return;const h=(hsh(r[0]+'ra')%100)/100,t=1650*Math.exp(-i/30)*Math.min(1.25,radG(x.g))*(.5+h*.75)*Math.min(1,.3+r[4]*.14),p=Or[r[0]];Q.push([r[0],p?p[1][1]*.5+t*.5:t]);if(h<.8)W.push([r[0],r[1]*(.45+((hsh(r[0]+'vi')%100)/100)*1.15)*(r[4]<4?1.5:1)])});
 for(const s of S.my){if(s.s!=='out'){continue}s.rp=Math.round(2500*((s.ra||0)/100)**1.15*Math.min(1.25,s.rg?Math.max(radG(s.g),(radG(s.g)+radG(s.rg))*.62):radG(s.g)));if(s.sg&&s.rp>2){s.rT=(s.rT||0)+s.rp;Q.push(['m'+s.id,s.rp])}if((s.vc||s.cl>1)&&s.v1>500)W.push(['m'+s.id,s.v1])}
 put(Q,'r');put(W,'v');S.ch.r.forEach((r,i)=>{if(r[0][0]==='m'){const s=sgo(+r[0].slice(1));if(!s)return;const p=s.rk;s.rk=Math.min(s.rk||99,i+1);if(i<10&&(!p||p>10))line(s.a,`«${s.t}» μπήκε στο ραδιοφωνικό top 10`,'up','song',s.id);if(!i&&p!==1)line(s.a,`«${s.t}»: το πιο παιγμένο τραγούδι στα ραδιόφωνα`,'win','song',s.id)}});
 S.ch.v.forEach((r,i)=>{if(r[0][0]==='m'){const s=sgo(+r[0].slice(1));if(!s)return;const p=s.vk;s.vk=Math.min(s.vk||99,i+1);if(!i&&p!==1)line(s.a,`Το κλιπ για το «${s.t}» είναι νούμερο 1 στο Viewbox`,'win','song',s.id)}})}
const chP9=(k,s)=>{const i=S.ch[k].findIndex(r=>r[0]==='m'+s.id);return i<0?0:i+1};
