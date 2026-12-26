/* Πλατίνα, δόση 11: το σόου. Ένα στήσιμο σκηνής για κάθε καλλιτέχνη, που το παίρνουν οι τουρ, οι μεγάλες βραδιές και τα φεστιβάλ.
   S.sho[καλλιτέχνης] = {id σκηνικό, sh σχήμα, pal χρώματα, fl πάτωμα, li φώτα, ef [εφέ], cr κοινό, dn χορευτές, mo μεγάλη στιγμή, set {θέση:τραγούδι}, n βραδιές που παίχτηκε, t πότε στήθηκε}.
   Όποιος δεν στήσει σόου δεν χάνει τίποτα. Η εικόνα είναι στο ui13.js, η τρισδιάστατη μηχανή στο arena.js. */
'use strict';
/* κωδικός|όνομα|τι είναι|πόντοι|ομάδα|είδη|σχήμα που του πάει|πάτωμα που του πάει. Βγαίνουν από το From Demo to Douze */
const shTb=(s,g)=>Object.fromEntries(s.split('\n').map(l=>{const f=l.split('|');return[f[0],{id:f[0],t:f[1],p:f[2],c:+f[3],...(g?{gr:f[4],g:f[5].split(' '),sh:f[6],fl:f[7]}:{})}]})),
SHI=shTb(`loom|Αργαλειός|Φωτεινές κορδέλες LED που υφαίνουν τοπικά μοτίβα γύρω από τον καλλιτέχνη.|2|zes|ethno folk ballad|end|wood
forest|Δάσος από φως|Κάθετες στήλες LED που γίνονται δέντρα, βροχή ή πόλη.|2|fys|alternative electronic|end|water
wood|Ζεστό ξύλο|Επένδυση με όψη ξύλου και φως ανάμεσα στις σανίδες.|2|zes|folk chanson jazz|end|wood
amphi|Αμφιθέατρο|Ημικύκλιο με φωτιζόμενες βαθμίδες και οθόνη πίσω.|2|kti|ballad classical|end|marble
plaza|Πλατεία της πόλης|Προσόψεις κτιρίων σε οθόνες και το κοινό ολόγυρα.|2|kti|laikopop latin pop|fan|mosaic
curtain|Ψηφιακή αυλαία|Κινούμενες οθόνες που ανοίγουν σαν αυλαία πριν από κάθε χώρα.|4|oth|chanson ballad|end|glass
eye|Το μάτι|Τεράστια κυκλική οθόνη στο κέντρο, που κοιτάζει το κοινό.|5|oth|electronic pop|circ|hex
wave|Κύμα|Καμπύλη οθόνη που συνεχίζει στο δάπεδο χωρίς ένωση.|4|oth|pop dance|run|glass
port|Λιμάνι|Δάπεδο LED που μοιάζει με νερό και φώτα σαν φάροι.|2|kti|ballad entechno|end|water
cross|Σταυροδρόμι|Δύο διάδρομοι μέσα στο κοινό που συναντιούνται στο κέντρο.|2|sxi|dance pop|cross|grid
halo|Αρένα 360|Κεντρική σκηνή, οθόνες ψηλά και κοινό ολόγυρα.|5|fos|dance rock|ring|rings
tunnel|Μακριά πασαρέλα|Κύρια σκηνή με διάδρομο ως το κέντρο της αρένας.|1|fos|pop rnb|long|grid
sky|Κινούμενος ουρανός|Φώτα και οθόνες που ανεβοκατεβαίνουν από την οροφή.|6|oth|electronic trap|end|sky
crystal|Κρύσταλλο|Διάφανες οθόνες σε γωνίες, σαν πρίσμα που σπάει το φως.|3|oth|electronic alternative|dia|ice
musicbox|Μουσικό κουτί|Περιστρεφόμενο δάπεδο μέσα σε φωτεινό πλαίσιο.|4|zes|chanson pop|end|keys
studio|Στούντιο τηλεόρασης|Καθαρές γραμμές και φωτεινά τόξα παλιών δεκαετιών.|2|zes|pop dance|end|glass
city|Νυχτερινή πόλη|Επίπεδα σαν ταράτσες, με νέον και οθόνες στο βάθος.|3|oth|rap trap dance|zig|disco
canvas|Λευκός καμβάς|Λευκή σκηνή που αλλάζει εντελώς με προβολές. Χωρίς LED.|1|oth|alternative chanson|end|wood
light|Μόνο φως|Σχεδόν άδεια σκηνή και εκατοντάδες κινητά φώτα. Χωρίς LED.|0|fos|ballad rnb|end|glass
bridge|Γέφυρα|Υπερυψωμένος διάδρομος που ενώνει δύο σκηνές.|6|kti|pop rock|two|metal
mount|Βουνό|Φωτιζόμενα επίπεδα που χτίζουν κορυφή στο κέντρο.|4|fys|metal classical|end|ice
sun|Ηλιοβασίλεμα|Μεγάλος φωτεινός δίσκος και ζεστά χρώματα.|2|fos|latin ballad|end|rays
factory|Εργοστάσιο ήχου|Μεταλλικές κατασκευές, ορατά φώτα και οθόνες στο βάθος.|3|kti|rock metal electronic|end|metal
close|Κοντά στο κοινό|Μικρότερη σκηνή, κοινό στις τρεις πλευρές, οθόνη στο βάθος.|0|zes|ballad folk|mid|wood
ship|Καράβι|Καμπύλες κατασκευές σαν σκαρί πλοίου και μόνο κινητά φώτα. Χωρίς LED.|1|zes|ballad folk entechno|arrow|wood
stars|Αστερισμός|Εκατοντάδες φωτεινά σημεία κρεμασμένα πάνω από τη σκηνή. Χωρίς LED.|2|fos|alternative jazz|end|sky
arches|Φωτεινά τόξα|Διαδοχικά τόξα που αλλάζουν χρώμα και βάθος. Χωρίς LED.|1|sxi|pop dance|end|rings
cloth|Ύφασμα και άνεμος|Μεγάλα υφάσματα που κινούνται και δέχονται προβολές. Χωρίς LED.|0|zes|ballad classical|end|sand
rift|Ρωγμή|Σκηνή χωρισμένη στα δύο, που ενώνεται στο τελευταίο τραγούδι.|4|sxi|rock alternative|y|lava
garden|Κήπος στη στέγη|Επίπεδα με όψη πρασίνου και πόλη στο βάθος.|2|fys|folk pop rnb|end|grass
holo|Σκηνή που αλλάζει σχήμα|Τμήματα που ανεβαίνουν και γυρίζουν. Κάθε χώρα βρίσκει άλλη σκηνή.|6|fos|electronic dance|end|grid
cubes|Εικόνες στον αέρα|Προβολές χωρίς οθόνη, πάνω από μια σχεδόν άδεια σκηνή. Χωρίς LED.|3|oth|alternative ballad|end|check
fan|Βεντάλια|Φωτεινές λεπίδες που ανοίγουν πίσω από τον καλλιτέχνη.|2|sxi|latin pop|rays|rays
spiral|Σπείρα|Διπλή σπείρα από φως, σαν γαλαξίας.|3|fos|electronic alternative|ring|sky
ribbon|Κορδέλα|Μία οθόνη που στρίβει σαν κορδέλα σε όλο το πλάτος.|4|oth|pop rnb|s|glass
hive|Κυψέλη|Εξάγωνα που ανάβουν ένα ένα.|2|oth|dance electronic|hex|hex
equal|Ισοσταθμιστής|Στήλες που ανεβαίνουν με τον ήχο.|2|oth|dance rap|end|disco
wings|Φτερά|Δύο φτερά από φως, ανοιχτά πίσω από τον καλλιτέχνη.|3|sxi|ballad pop|star|glass
columns|Κιονοστοιχία|Κολόνες και αέτωμα, με φως ανάμεσα.|4|kti|classical ethno ballad|end|marble
fall|Καταρράκτης|Εκατοντάδες φωτεινές γραμμές που πέφτουν.|2|fys|ballad alternative|end|water
moon|Φεγγάρι|Τεράστιο φεγγάρι που αλλάζει φως σε κάθε τραγούδι.|2|fos|ballad entechno jazz|circ|water
chand|Πολυέλαιος|Χιλιάδες λυχνίες σε πέντε δαχτυλίδια, κρεμασμένες πάνω από τη σκηνή.|4|fos|ballad chanson classical|circ|glass
kinetic|Σφαίρες που χορεύουν|Εκατοντάδες μπάλες φωτός ανεβοκατεβαίνουν με τη μουσική.|4|fos|electronic pop dance|end|mirror
louver|Περσίδες|Ψηλές οθόνες που γυρίζουν γύρω από τον εαυτό τους.|3|oth|pop rnb electronic|hex|glass
portal|Πύλη|Φωτεινά πλαίσια το ένα μέσα στο άλλο, ως το βάθος.|2|sxi|dance electronic pop|run|grid
shard|Θραύσματα|Σπασμένες οθόνες που μένουν στον αέρα.|4|sxi|rock metal alternative|end|lava
dome|Θόλος|Μισή σφαίρα από τρίγωνα, σαν αστεροσκοπείο.|3|sxi|alternative electronic folk|fan|hex
steps|Μεγάλη σκάλα|Έντεκα σκαλιά από φως, για εισόδους που μένουν.|2|kti|pop dance chanson|tee|check
oval|Ιπτάμενα δαχτυλίδια|Τρία τεράστια οβάλ που γέρνουν πάνω από τον καλλιτέχνη.|5|sxi|pop electronic rnb|circ|rings
tower|Πύργοι φωτός|Οκτώ πύργοι σαν παλιά συναυλία, γεμάτοι προβολείς.|1|fos|rock metal dance|two|metal
lantern|Χάρτινα φανάρια|Ογδόντα φανάρια κρέμονται σε διαφορετικό ύψος.|1|fos|folk ballad ethno|isle|water
origami|Οριγκάμι|Ένας τοίχος διπλωμένος σαν χαρτί, που πιάνει το φως.|2|sxi|pop alternative rap|dia|mirror
mirrorw|Τοίχος από καθρέφτες|Κινούμενα κάτοπτρα που σπάνε την εικόνα.|2|oth|dance latin pop|end|disco
spine|Ραχοκοκαλιά|Τόξα σαν σκελετός φάλαινας, και ο καλλιτέχνης μέσα.|3|fys|alternative metal ballad|end|sand
tree|Φωτεινό δέντρο|Κορμός, ρίζες και εκατοντάδες φώτα για φύλλα.|2|fys|folk ethno ballad|ring|grass
sails|Πανιά|Πέντε ιστία με προβολές, σαν πλοίο έτοιμο να φύγει.|1|zes|ethno entechno folk|end|wood
pixel|Ανάγλυφα πίξελ|Τριακόσια κουτιά που μπαίνουν και βγαίνουν.|3|oth|rap trap electronic|zig|led
gyro|Γυροσκόπιο|Μεταλλικά δαχτυλίδια γυρίζουν γύρω από μια σφαίρα φωτός.|5|sxi|electronic metal rock|hex|metal
web|Ιστός από φως|Συρματόσχοινα και κόμβοι που ανάβουν από το κέντρο.|2|fos|alternative trap electronic|end|sky
vault|Καμάρες|Δύο όροφοι από πέτρινα τόξα, με εικόνα πίσω από το καθένα.|4|kti|classical ballad laikopop|fan|mosaic
aurora|Βόρειο σέλας|Κουρτίνες φωτός που κυματίζουν πάνω από βουνά.|2|fys|ballad jazz alternative|s|ice`,1),
SHL=shTb(`end|Στην άκρη|Η κλασική. Όλα μπροστά στο κοινό.|0
fan|Βεντάλια|Το μπροστινό μέρος ανοίγει σε ημικύκλιο.|0
hex|Εξάγωνο|Γωνίες που δίνουν δυνατά πλάνα.|0
star|Αστέρι|Πέντε μύτες προς το κοινό.|1
run|Διάδρομος|Ο καλλιτέχνης φτάνει ως τη μέση.|2
tee|Σχήμα Τ|Διάδρομος και δεύτερη σκηνή στην άκρη.|2
circ|Διάδρομος με κύκλο|Στην άκρη, μια στρογγυλή μικρή σκηνή.|2
dia|Διαμάντι|Ο διάδρομος τελειώνει σε ρόμβο.|2
arrow|Βέλος|Μύτη που δείχνει στο κοινό.|2
cross|Σταυρός|Δύο διάδρομοι που συναντιούνται.|2
y|Σχήμα Υ|Ο διάδρομος ανοίγει στα δύο.|2
two|Δύο διάδρομοι|Ένας σε κάθε πλευρά, κοινό ανάμεσα.|2
u|Πέταλο|Κοινό μέσα στη σκηνή, περικυκλωμένο.|3
ring|Δαχτυλίδι|Κυκλικός διάδρομος γύρω από τον κόσμο.|3
zig|Ζιγκ ζαγκ|Διάδρομος με στροφές.|2
s|Καμπύλη|Διάδρομος σαν ποτάμι.|2
rays|Ακτίνες|Πέντε μικροί διάδρομοι ανοιχτοί σαν ήλιος.|2
isle|Νησί|Ξεχωριστή μικρή σκηνή στο βάθος, μέσα στον κόσμο.|2
long|Σε όλο το μήκος|Πασαρέλα που κόβει την αρένα στη μέση.|3
mid|Μέσα στην αρένα|Κοινό και στα πλάγια. Χωράνε πιο πολλοί.|3
c1|Στρογγυλή στη μέση|Κύκλος στο κέντρο, με δύο σκαλοπάτια. Κοινό παντού γύρω.|4
c2|Τετράγωνη στη μέση|Σαν ρινγκ. Τέσσερις πλευρές, τέσσερις φάτσες.|4
c3|Σταυρός στη μέση|Από το κέντρο φεύγουν τέσσερις διάδρομοι μέσα στο κοινό.|4
c4|Δαχτυλίδι στη μέση|Μικρός κύκλος, κοινό γύρω του, και πιο έξω ένας κυκλικός διάδρομος.|4`),
SHF=shTb(`glass|Μαύρο γυαλί, καθαρό μαύρο|Όλη η σκηνή φαίνεται δεύτερη φορά, ανάποδα.|1
led|Πάτωμα LED, στα χρώματα της σκηνής|Τα σχέδια από το σκηνικό συνεχίζουν κάτω από τα πόδια.|0
water|Νερό, ήρεμο, με κύκλους|Ένα εκατοστό νερό. Κάθε βήμα κάνει κύκλους.|2
mirror|Καθρέφτης, σε πλάκες|Καθαρή αντανάκλαση, σε μεγάλα κομμάτια.|1
wood|Ξύλο, ζεστές σανίδες|Σανίδες που ακούγονται όταν χορεύεις.|1
marble|Πέτρα, λευκό μάρμαρο|Λευκές πλάκες με χρυσές φλέβες.|2
hex|Πάτωμα LED, εξάγωνα|Ανάβουν εκεί που πατά ο καλλιτέχνης.|1
lava|Πάτωμα LED, ρωγμές φωτιάς|Εικόνα από μαύρη πέτρα που ανοίγει.|1
ice|Πάτωμα LED, πάγος|Εικόνα από πάγο, με ρωγμές που λάμπουν.|1
disco|Πάτωμα LED, πίστα ντίσκο|Τετράγωνα που ανάβουν στον ρυθμό.|1
rings|Πάτωμα LED, κύκλοι|Ανοίγουν από το κέντρο ως την άκρη.|1
grid|Πάτωμα LED, φωτεινό πλέγμα|Λεπτές γραμμές, σαν χάρτης.|1
keys|Πάτωμα LED, πλήκτρα πιάνου|Κάθε βήμα και μια νότα.|1
sky|Πάτωμα LED, έναστρος ουρανός|Σαν να στέκεται πάνω από τον γαλαξία.|1
rays|Πάτωμα LED, ακτίνες|Όλες οι γραμμές οδηγούν στον καλλιτέχνη.|1
check|Μαύρο γυαλί, σκακιέρα|Γυαλιστερό μαύρο και άσπρο.|1
metal|Μέταλλο, ατσάλι|Βιομηχανικές πλάκες με βίδες και φως στους αρμούς.|1
grass|Φυσικό, λιβάδι|Ψηλό χορτάρι και αγριολούλουδα.|1
sand|Φυσικό, άμμος|Κύματα από άμμο, και ίχνη που μένουν.|1
mosaic|Πέτρα, μωσαϊκό|Χιλιάδες ψηφίδες, βαλμένες στο χέρι.|1
glassl|Μαύρο γυαλί, με φως στους αρμούς|Μαύρες πλάκες, και γραμμές από φως ανάμεσα.|1
mirrorg|Καθρέφτης, χρυσός|Ζεστή αντανάκλαση, σαν λιωμένο χρυσάφι.|2
waterl|Νερό, με φώτα στον πάτο|Το νερό ανάβει από κάτω, στα χρώματα της σκηνής.|2
woodd|Ξύλο, σκούρο|Σχεδόν μαύρο, γυαλισμένο. Σαν παλιό θέατρο.|1
woodh|Ξύλο, ψαροκόκαλο|Παρκέ από αίθουσα χορού.|1
marbleb|Πέτρα, μαύρο μάρμαρο|Μαύρες πλάκες με φλέβες στο χρώμα της σκηνής.|2
metalc|Μέταλλο, χαλκός|Ζεστές πλάκες που σκουραίνουν στις άκρες.|1`),
SHG=shTb(`def|Όπως το σκηνικό|Τα φώτα που έχει σχεδιάσει η ομάδα.|0
laser|Λέιζερ|Λεπτές ακτίνες που φτάνουν ως την απέναντι κερκίδα.|2
strobe|Στροβοσκόπια|Τοίχος από λευκές λάμψεις πίσω από τον καλλιτέχνη.|1
warm|Ζεστό θεατρικό|Κεχριμπάρι και απαλές σκιές.|1
candle|Κεριά|Εκατοντάδες μικρές φλόγες, όλα τα άλλα χαμηλά.|1
spot|Ένας προβολέας|Σκοτάδι, και ένα φως μόνο στον καλλιτέχνη.|0
cross|Σταυρωτές δέσμες|Προβολείς που κόβουν όλη την αρένα.|1
moon|Φεγγαρόφωτο|Κρύο φως από ψηλά, σαν νύχτα έξω.|1
disco|Ντισκομπάλα|Χιλιάδες κουκκίδες φωτός πάνω στον κόσμο.|1`),
SHE=shTb(`smoke|Χαμηλός καπνός|Απλώνεται στο πάτωμα της σκηνής.|1
fire|Φωτιές|Φλόγες στην άκρη της σκηνής.|2
spark|Χρυσά σιντριβάνια|Σπίθες που ανεβαίνουν στο ρεφρέν.|1
conf|Κομφετί|Πέφτει πάνω σε όλους.|1
snow|Χιόνι|Αργές νιφάδες σε όλη την αρένα.|1
rain|Βροχή|Αληθινό νερό πίσω από τον καλλιτέχνη.|3
bub|Σαπουνόφουσκες|Ανεβαίνουν από το μπροστινό μέρος.|1
orb|Φωτεινές σφαίρες|Αιωρούνται πάνω από τον κόσμο.|2`),
SHC=shTb(`def|Όπως έρθουν|Χέρια ψηλά και λίγα κινητά.|0
flags|Σημαίες παντού|Από κάθε πόλη που ήρθε κόσμος.|1
wrist|Βραχιόλια με φως|Όλη η αρένα στα χρώματα της σκηνής.|2
phones|Θάλασσα από κινητά|Κάθε θεατής κι ένα λευκό φως.|0
cards|Χορογραφία με κάρτες|Οι κερκίδες σχηματίζουν σχέδιο.|1
seated|Καθιστοί|Ήσυχο κοινό, σαν σε θέατρο.|0`),
SHK={"fos": "Φως", "oth": "Μεγάλες οθόνες", "sxi": "Σχήματα", "fys": "Φύση", "kti": "Κτίρια και πόλη", "zes": "Ζεστά και θεατρικά"},SHP={"the": ["Θερμά", "race fire peach cherry earth coral volcano mango rose copper wine desert candy tropic"], "psy": ["Ψυχρά", "sea ice sky north lagoon royal polar aqua cobalt jade night forest"], "neo": ["Νέον", "disco night lime neon ultra bubble aqua cobalt tropic"], "pas": ["Παστέλ", "peach candy rose ice bubble meadow sky"], "sko": ["Σκούρα", "gold ink steel mono wine polar copper plum night jade"], "fys": ["Της φύσης", "forest sea earth lagoon meadow olive desert north jade"]};

/* η μεγάλη στιγμή: πόντοι, πόσο ταιριάζει σε ήσυχο, σε χορό, σε σκληρό ήχο, και τι αλλάζει στην εικόνα */
const SHM=Object.fromEntries(`voice|Όλα σβηστά, μόνο η φωνή|Ένα φως και καμία μουσική για μισό λεπτό.|0|6|1|2|li:spot,ef:,view:act
acou|Δύο κιθάρες και τίποτα άλλο|Κάθονται όλοι στην άκρη της σκηνής.|0|5|1|3|li:warm,ef:,view:act
choir|Το κοινό τραγουδάει μόνο του|Χαμηλώνει το μικρόφωνο και περιμένει.|0|4|3|3|cr:phones,view:back
mid|Στη μέση του κόσμου|Περνάει ανάμεσά τους και βγαίνει σε μια μικρή σκηνή.|1|3|3|2|sh:isle,view:seat
guest|Καλεσμένος έκπληξη|Κανείς δεν το ξέρει ως την ώρα που ανοίγει η πόρτα.|2|3|4|4|ef:smoke,view:act
dance|Τρία λεπτά χορός|Σταματάει το τραγούδι και μένει το μπαλέτο.|1|-3|6|0|li:strobe,view:cam
fire|Τείχος από φωτιά|Ανάβει στο τελευταίο ρεφρέν.|2|-4|4|6|ef:fire,view:cam
conf|Έκρηξη κομφετί|Όλη η αίθουσα στα χρώματα της σκηνής.|1|-1|5|-2|ef:conf,view:cam
fly|Πετάει πάνω από το κοινό|Συρματόσχοινα, και κομμένη ανάσα.|3|1|6|3|ef:orb,view:seat
rain|Τραγουδάει μέσα στη βροχή|Αληθινό νερό, για ένα μόνο τραγούδι.|3|6|3|4|ef:rain,li:moon,view:act
lights|Χίλια κινητά αναμμένα|Σβήνουν όλα και φωτίζει ο κόσμος.|0|5|2|0|cr:phones,li:candle,view:back
band|Σόλο η μπάντα|Ο καλλιτέχνης κάνει ένα βήμα πίσω.|0|2|0|5|li:cross,view:cam`.split('\n').map(l=>{const f=l.split('|');return[f[0],{id:f[0],t:f[1],p:f[2],c:+f[3],w:[+f[4],+f[5],+f[6]],x:Object.fromEntries(f[7].split(',').map(z=>z.split(':')))}]})),
SLT=[['op','Άνοιγμα','Κάτι που το ξέρουν και τους σηκώνει'],['a','Πρώτο μέρος','Χώρος για τα πιο καινούρια'],['q','Η ήσυχη στιγμή','Ένα αργό τραγούδι, για να ανασάνουν'],['b','Δεύτερο μέρος','Ο ρυθμός ξαναπιάνει'],['f','Φινάλε','Το μεγαλύτερο σουξέ'],['e','Μετά το χειροκρότημα','Ένα ακόμα, και φώτα']],
SH_Q=new Set('ballad entechno folk rebetiko chanson classical jazz soul nisiotiko'.split(' ')),SH_H=new Set('rock metal trap rap alternative indie'.split(' ')),
/* 0 ήσυχο, 1 χορός, 2 σκληρό */
shFm=a=>{const g=AR[a].g[0];return SH_Q.has(g)?0:SH_H.has(g)?2:1},
SHW={li:{def:[1,1,1],laser:[-6,5,4],strobe:[-7,3,5],warm:[5,0,-1],candle:[5,-3,-1],spot:[5,-2,2],cross:[0,4,5],moon:[4,0,1],disco:[-2,5,-5]},ef:{smoke:[2,1,3],fire:[-5,3,5],spark:[-1,4,1],conf:[-3,3,-3],snow:[3,0,-1],rain:[3,2,3],bub:[-2,2,-6],orb:[3,2,0]},cr:{def:[0,0,2],flags:[0,1,0],wrist:[1,4,2],phones:[4,2,1],cards:[0,2,0],seated:[3,-6,-8]}},
SHTH=[4,9,16,99];
/* πόντοι και ποια παραγωγή χρειάζεται */
const shPt=o=>SHI[o.id].c+SHL[o.sh].c+SHF[o.fl].c+SHG[o.li].c+o.ef.reduce((s,e)=>s+SHE[e].c,0)+SHC[o.cr].c+Math.ceil(o.dn/2)+(SHM[o.mo]?SHM[o.mo].c:0),shNd=o=>SHTH.findIndex(t=>shPt(o)<=t),
shOn=a=>typeof U!=='undefined'&&U.shr&&(S.rz||[]).find(r=>r.id===U.shr&&r.a===a&&!r.x)||null,shOf=a=>{const r=shOn(a);return r?r.sh||null:(S.sho||{})[a]||null},shSl=s=>SH_Q.has(s.g)||s.th==='heart'&&/^(pop|rnb|laiko|laikopop|rock|indie|alternative)$/.test(s.g),shHt=s=>(s.tG||0)+(s.tW||0),shSg=a=>S.my.filter(s=>s.s==='out'&&(s.a===a||s.ft===a)).sort((x,y)=>shHt(y)-shHt(x));
/* η σειρά των τραγουδιών, από 0 ως 14 */
function shSet(a,o){const L=shSg(a),R_=new Map(L.map((s,i)=>[s.id,i])),T=[];let v=0,n=0;const has=L.some(shSl);for(const[k]of SLT){const s=L.find(x=>x.id===(o.set||{})[k]);if(!s)continue;n++;const r=R_.get(s.id),sl=shSl(s);
  if(k==='op'){v+=sl?-1:2;if(r<Math.max(2,L.length/2))v+=1;if(sl)T.push('Ανοίγει αργά')}else if(k==='q'){if(sl){v+=3;T.push('Σωστή ανάσα στη μέση')}else if(has)v-=1}else if(k==='f'){v+=r===0?4:r<3?2:0;T.push(r===0?'Κλείνει με το μεγαλύτερο σουξέ':r<3?'Δυνατό φινάλε':'Το φινάλε δεν είναι το σουξέ που περιμένουν')}else if(k==='e')v+=r<4?2:1;else v+=1}
 if(n>=5)v+=1;return[cl(v,0,14),T,n]}
/* πόσο καλό είναι το σόου. k: είδος χώρου, pr: παραγωγή. Επιστρέφει βαθμό και λόγια */
function shQ(a,o,k,pr){const A=AR[a],f=shFm(a),I=SHI[o.id],G=[],B=[];let q=43;const m0=I.g.includes(A.g[0]),m1=A.g.some(g=>I.g.includes(g)),fm=g=>SH_Q.has(g)?0:SH_H.has(g)?2:1,m2=I.g.some(g=>fm(g)===f);q+=m0?10:m1?7:m2?3:-5;if(m0||m1)G.push(`Το σκηνικό ταιριάζει με ${GEN[A.g.find(g=>I.g.includes(g))]}`);else if(!m2)B.push('Το σκηνικό είναι μακριά από τη μουσική '+tuP(A));
 const l=SHW.li[o.li][f];q+=l;if(l>3)G.push(`${SHG[o.li].t}: το σωστό φως`);if(l<-3)B.push(`${SHG[o.li].t}: δεν πάει σε αυτά τα τραγούδια`);
 for(const e of o.ef){const x=SHW.ef[e][f];q+=x;if(x<-3)B.push(`${SHE[e].t}: παράταιρο εδώ`)}if(o.ef.length>2){q-=5;B.push('Πολλά εφέ μαζί, κουράζουν')}const c=SHW.cr[o.cr][f];q+=c;if(c<-4)B.push('Καθιστό κοινό σε μουσική που θέλει χορό');
 const L=SHL[o.sh],ctr=o.sh[0]==='c'&&o.sh.length===2,big=!k||['aren','stad','gym','port'].includes(k);if(ctr){q+=big?4:-4;if(!big)B.push('Σκηνή στη μέση χωράει μόνο σε μεγάλους χώρους')}else if(L.c>=2){q+=big?3:k==='room'||k==='club'?-3:1;if(big)G.push(`Ο διάδρομος ${PL(A)?'τους':FEM(A)?'την':'τον'} φέρνει κοντά στον κόσμο`)}
 q+=f===1?Math.min(5,o.dn):f===0?-o.dn*1.2:-o.dn*.3;if(f===0&&o.dn>3)B.push('Πολλοί χορευτές για τόσο ήσυχα τραγούδια');const M=SHM[o.mo];if(M){q+=M.w[f];if(M.w[f]>4)G.push(`«${M.t}»: αυτό θα συζητάνε`);if(M.w[f]<-2)B.push(`«${M.t}»: δεν δένει με τη μουσική`)}
 const e=S.er.filter(x=>x.a===a).pop(),p=PALS.find(x=>x.id===o.pal)||PALS[0];if(e&&Math.min(clD(p.a,e.c[0]),clD(p.b,e.c[0]),clD(p.c,e.c[1]))<.1){q+=4;G.push('Δένει με τα χρώματα της era')}
 const[v,T,n]=shSet(a,o);q+=v;if(v>9)G.push('Η σειρά των τραγουδιών είναι σχεδόν τέλεια');else if(n&&T.length)(T[T.length-1].includes('δεν')?B:G).push(T[T.length-1]);
 const old=Math.max(0,(o.n||0)-24);if(old){q-=Math.min(13,old*.35);B.push('Το ίδιο σόου το έχουν δει πολλοί. Θέλει αλλαγή')}
 if(pr!=null){const d=shNd(o)-pr;if(d>0){q-=d*9;B.unshift(`Με «${PRD[pr][0]}» παραγωγή κόβονται πράγματα`)}}return[Math.round(cl(q,10,99)),G,B]}
const shWd=q=>q>84?'Θα το λένε για χρόνια':q>74?'Δυνατό σόου':q>62?'Στέκεται καλά':q>50?'Θέλει δουλειά':'Δεν δένει',
/* πόσο ανεβάζει ή κατεβάζει τη βραδιά */
shB=(a,k,pr)=>{const o=shOf(a);return o?(shQ(a,o,k,pr)[0]-55)*.22:0},shUs=(a,n=1)=>{const o=shOf(a);if(o)o.n=(o.n||0)+n},
shHl={room:'studio',club:'factory',thea:'theatre',fact:'factory',open:'theatre',cast:'theatre',port:'arena',gym:'gym',aren:'arena',stad:'arena'},
/* τρεις προτάσεις της ομάδας: μαζεμένη, κανονική, μεγάλη */
shPr=(a,z,s=0)=>{const f=shFm(a),A=AR[a],r=k=>hsh(a+'sh'+z+k+s+(S.t>>3)),P=Object.values(SHI).filter(i=>i.g.some(g=>A.g.includes(g))),Q=P.length>5?P:Object.values(SHI).filter(i=>i.g.some(g=>(SH_Q.has(g)?0:SH_H.has(g)?2:1)===f)),C=Q.filter(i=>z===0?i.c<2:z===1?i.c>0&&i.c<4:i.c>2),I=(C.length?C:Q)[r('i')%(C.length||Q.length)],
 best=(W,mx)=>Object.keys(W).filter(k=>W[k][f]>2&&mx(k)),pk=(L,k)=>L.length?L[r(k)%L.length]:null,li=pk(best(SHW.li,k=>SHG[k].c<=z),'l')||'def',ef=z?[pk(best(SHW.ef,k=>SHE[k].c<=z+1),'e')].filter(Boolean):[],e=S.er.filter(x=>x.a===a).pop(),pal=e?[...PALS].sort((x,y)=>Math.min(clD(x.a,e.c[0]),clD(x.b,e.c[0]))-Math.min(clD(y.a,e.c[0]),clD(y.b,e.c[0])))[r('p')%3].id:PALS[r('p')%PALS.length].id,
 mo=pk(Object.values(SHM).filter(m=>m.w[f]>3&&m.c<=z+1).map(m=>m.id),'m')||'voice',sh=z===2?(f===0?I.sh:pk(['run','tee','circ','dia','cross'],'s')):z===1&&SHL[I.sh].c>2?'fan':z?I.sh:'end';return{id:I.id,sh,pal,fl:z||SHF[I.fl].c<1?I.fl:'led',li,ef,cr:z>1&&f===1?'wrist':f===0?'phones':'def',dn:f===1?z*2+1:0,mo}},
/* η ομάδα βάζει τη σειρά */
shAut=a=>{const L=shSg(a),s={},us=new Set(),tk=(k,f)=>{const x=L.find(z=>!us.has(z.id)&&f(z))||L.find(z=>!us.has(z.id));if(x){s[k]=x.id;us.add(x.id)}};tk('f',()=>1);tk('op',z=>!shSl(z));tk('q',shSl);tk('e',()=>1);tk('b',z=>!shSl(z));tk('a',()=>1);return s},
shNew=(a,x)=>{const r=shOn(a);if(r)return r.sh={set:r.sh&&Object.keys(r.sh.set||{}).length?r.sh.set:shAut(a),...x,n:0,t:S.t};S.sho=S.sho||{};const o=S.sho[a];S.sho[a]={set:o&&Object.keys(o.set||{}).length?o.set:shAut(a),...x,n:0,t:S.t};return S.sho[a]};
function shoIni(){if(!S.sho)S.sho={};for(const k in S.sho){const o=S.sho[k];if(!AR[k]||!o||!SHI[o.id]||!SHL[o.sh])delete S.sho[k];else{o.ef=o.ef||[];if(!SHF[o.fl])o.fl='led';if(!SHG[o.li])o.li='def';if(!SHC[o.cr])o.cr='def'}}}
/* η βραδιά στο μπουζουξίδικο: r.pg = {or ορχήστρα, bl μπαλέτο, en είσοδος, fi φινάλε} */
const PGR={or:['Η ορχήστρα',[['Μικρή','Μπουζούκι, πλήκτρα, ντραμς.',0,0],['Κανονική','Δύο μπουζούκια και έγχορδα.',.05,2],['Μεγάλη','Δεκατέσσερις μουσικοί πάνω στην πίστα.',.12,4]]],bl:['Το μπαλέτο',[['Χωρίς','Μόνο η φωνή.',0,0],['Τέσσερις','Σε τρία τραγούδια.',.04,1.5],['Δώδεκα','Με αλλαγές ρούχων.',.1,3]]],en:['Η είσοδος',[['Από το πλάι','Όπως πάντα.',0,0],['Μέσα από τα τραπέζια','Σηκώνονται όλοι.',0,1.5],['Κατεβαίνει από ψηλά','Σε ένα φεγγάρι με λαμπάκια.',.06,2.5]]],fi:['Το κλείσιμο',[['Τα παλιά όλα μαζί','Ένα ποτ πουρί που ξέρουν όλοι.',0,1],['Ζεϊμπέκικο στο κέντρο','Σβήνουν όλα και μένει ένας κύκλος φως.',0,2],['Βροχή από γαρίφαλα','Μαζεύουν λουλούδια ως το πρωί.',.05,2.5]]]},
pgQ=r=>{const p=r.pg;if(!p||VEN[r.v].k!=='ken')return[0,0];let c=0,q=0;for(const k in PGR){const x=PGR[k][1][p[k]||0];c+=x[2];q+=x[3]}if(p.bl===2&&p.or===0)q-=2;const g=AR[r.a].g[0];if(p.fi===1&&/laiko|rebetiko|entechno/.test(g))q+=1.5;if(p.bl===2&&/entechno|rebetiko/.test(g))q-=3;return[q*(r.p===0?1:r.p===1?.7:.4),c*(r.p===0?1:r.p===1?.6:.3)]};
