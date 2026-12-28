/* Πλατίνα, δόση 2: πόλεις, μαγαζιά, χορηγοί, ρούχα. Μία γραμμή το καθένα. Νέα μπαίνουν στο τέλος κάθε λίστας. */
'use strict';
/* χώρα|πόλη|μήκος|πλάτος|κόσμος (χιλιάδες)|ομογένεια (χιλιάδες)|s θάλασσα k κάστρο|τι αγαπάει */
const CITL=`gr|Αθήνα|23.73|37.98|3600|0|s|laikopop trap laiko
gr|Θεσσαλονίκη|22.94|40.64|1050|0|sk|laiko rock rap
gr|Πάτρα|21.73|38.25|215|0|sk|pop rock dance
gr|Ηράκλειο|25.13|35.34|215|0|sk|folk entechno trap
gr|Λάρισα|22.42|39.64|170|0||laiko rap laikopop
gr|Βόλος|22.94|39.36|145|0|s|pop entechno rap
gr|Ιωάννινα|20.85|39.66|113|0|k|folk rock metal
gr|Χανιά|24.02|35.51|110|0|sk|folk entechno pop
gr|Ρόδος|28.22|36.44|115|0|sk|nisiotiko dance pop
gr|Κέρκυρα|19.92|39.62|100|0|sk|ballad classical pop
gr|Χαλκίδα|23.60|38.46|100|0|s|laiko pop laikopop
gr|Αγρίνιο|21.41|38.62|95|0||laiko laikopop folk
gr|Κατερίνη|22.50|40.27|85|0||laiko laikopop rap
gr|Τρίκαλα|21.77|39.56|80|0|k|laiko rebetiko folk
gr|Σέρρες|23.55|41.09|75|0||laiko pop laikopop
gr|Λαμία|22.43|38.90|75|0|k|laiko folk rap
gr|Καλαμάτα|22.11|37.04|72|0|sk|pop dance laikopop
gr|Αλεξανδρούπολη|25.87|40.85|72|0|s|laikopop dance rap
gr|Κοζάνη|21.79|40.30|70|0||rock laiko folk
gr|Καβάλα|24.41|40.94|70|0|sk|pop entechno rock
gr|Κομοτηνή|25.41|41.12|67|0||laikopop dance trap
gr|Ξάνθη|24.88|41.13|65|0||alternative rock rap
gr|Μυτιλήνη|26.56|39.11|60|0|sk|nisiotiko entechno rebetiko
gr|Δράμα|24.15|41.15|58|0||laiko pop ballad
gr|Κόρινθος|22.93|37.94|58|0|s|laikopop laiko dance
gr|Καρδίτσα|21.92|39.36|55|0||laiko folk rap
gr|Ρέθυμνο|24.47|35.37|55|0|sk|folk entechno indie
gr|Τρίπολη|22.37|37.51|47|0||laiko pop rock
gr|Καστοριά|21.27|40.52|35|0||rock laiko pop
gr|Σύρος|24.94|37.44|22|0|s|rebetiko nisiotiko jazz
CY|Λευκωσία|33.38|35.17|330|300|k|laikopop entechno pop
CY|Λεμεσός|33.04|34.68|240|220|sk|laikopop dance trap
GB|Λονδίνο|-0.12|51.51|9500|90||rnb indie electronic
GB|Μάντσεστερ|-2.24|53.48|2800|8||rock indie electronic
GB|Μπέρμιγχαμ|-1.90|52.48|2600|9||metal rnb rap
GB|Εδιμβούργο|-3.19|55.95|540|4|k|folk indie rock
IE|Δουβλίνο|-6.26|53.35|1400|3||rock folk indie
DE|Βερολίνο|13.40|52.52|3700|14||techno electronic hyperpop
DE|Μόναχο|11.58|48.14|1600|28||laiko pop rock
DE|Στουτγάρδη|9.18|48.78|1700|38||laiko laikopop rap
DE|Φρανκφούρτη|8.68|50.11|2400|20||laikopop rap electronic
DE|Ντίσελντορφ|6.78|51.23|1500|22||laikopop laiko pop
DE|Κολονία|6.96|50.94|1900|11||pop electronic rap
DE|Αμβούργο|9.99|53.55|1900|8|s|rock electronic indie
DE|Νυρεμβέργη|11.08|49.45|750|12|k|metal laiko rock
FR|Παρίσι|2.35|48.86|11000|15||chanson rap electronic
FR|Λυών|4.84|45.76|1700|2||rap electronic chanson
FR|Μασσαλία|5.37|43.30|1600|3|s|rap trap latin
BE|Βρυξέλλες|4.35|50.85|2100|18||electronic pop laikopop
BE|Αμβέρσα|4.40|51.22|1000|3||techno electronic dance
NL|Άμστερνταμ|4.90|52.37|2400|7||dance techno house
NL|Ρότερνταμ|4.48|51.92|1000|4|s|techno rap house
CH|Ζυρίχη|8.54|47.37|1400|6||pop electronic jazz
CH|Γενεύη|6.14|46.20|600|4||jazz chanson classical
AT|Βιέννη|16.37|48.21|2000|8||classical pop electronic
IT|Μιλάνο|9.19|45.46|4300|4||pop rap dance
IT|Ρώμη|12.50|41.90|4300|4||pop trap ballad
IT|Μπολόνια|11.34|44.49|1000|3||indie jazz rock
IT|Νάπολη|14.27|40.85|3000|1|s|trap folk pop
ES|Μαδρίτη|-3.70|40.42|6700|2||latin reggaeton pop
ES|Βαρκελώνη|2.17|41.39|5500|3|s|reggaeton electronic latin
PT|Λισαβόνα|-9.14|38.72|2900|1|sk|folk pop latin
SE|Στοκχόλμη|18.07|59.33|2400|9|s|pop synthpop dance
SE|Γκέτεμποργκ|11.97|57.71|1000|3|s|metal pop indie
DK|Κοπεγχάγη|12.57|55.68|1400|3|s|pop electronic soul
NO|Όσλο|10.75|59.91|1000|3|sk|metal electronic pop
FI|Ελσίνκι|24.94|60.17|1300|1|s|metal rock pop
PL|Βαρσοβία|21.01|52.23|3100|3||rap pop electronic
PL|Κρακοβία|19.94|50.06|800|1|k|jazz rock indie
CZ|Πράγα|14.44|50.08|1400|2|k|rock electronic metal
HU|Βουδαπέστη|19.04|47.50|1800|3|k|electronic folk rock
RO|Βουκουρέστι|26.10|44.43|1800|7||laikopop balkan dance
BG|Σόφια|23.32|42.70|1300|5||laikopop balkan rap
RS|Βελιγράδι|20.46|44.82|1400|5|k|balkan laikopop trap
MK|Σκόπια|21.43|42.00|550|1|k|balkan laikopop pop
AL|Τίρανα|19.82|41.33|800|9||rap laikopop pop
TR|Κωνσταντινούπολη|28.98|41.01|15000|3|s|rebetiko balkan pop
US|Νέα Υόρκη|-74.00|40.71|19000|160||rap rnb laiko
US|Σικάγο|-87.63|41.88|9400|90||house rap laiko
US|Βοστώνη|-71.06|42.36|4900|55||indie laiko rock
US|Λος Άντζελες|-118.24|34.05|12800|30||rap pop latin
US|Μαϊάμι|-80.19|25.76|6100|12|s|latin reggaeton dance
US|Λας Βέγκας|-115.14|36.17|2300|3||pop dance disco
CA|Τορόντο|-79.38|43.65|6200|90||rnb laiko pop
CA|Μόντρεαλ|-73.57|45.50|4300|60||laiko indie chanson
AU|Μελβούρνη|144.96|-37.81|5000|170||laiko laikopop indie
AU|Σίδνεϊ|151.21|-33.87|5300|85|s|laikopop laiko dance
AU|Αδελαΐδα|138.60|-34.93|1400|30||laiko folk rock
ZA|Γιοχάνεσμπουργκ|28.05|-26.20|6000|20||afrobeats house laiko
AE|Ντουμπάι|55.27|25.20|3500|8|s|dance laikopop pop
EG|Αλεξάνδρεια|29.92|31.20|5500|4|s|ethno laiko pop
MX|Πόλη του Μεξικού|-99.13|19.43|22000|1||latin reggaeton rock
BR|Σάο Πάολο|-46.63|-23.55|22000|15||latin pop metal
AR|Μπουένος Άιρες|-58.38|-34.60|15000|15||rock latin reggaeton
JP|Τόκιο|139.69|35.69|37000|1||kpop synthpop rock
KR|Σεούλ|126.98|37.57|25000|1||kpop dance hyperpop
IN|Μουμπάι|72.88|19.08|21000|1||ethno pop dance
HR|Ζάγκρεμπ|15.98|45.81|800|1||pop rock balkan
SI|Λιουμπλιάνα|14.51|46.05|300|1|k|indie rock folk
BA|Σαράγεβο|18.41|43.86|420|1|k|balkan folk rock`;
/* όνομα|είδος|πόλη|θέσεις|σεζόν (y όλο τον χρόνο, l Σεπτέμβριο ως Μάιο, w Οκτώβριο ως Απρίλιο, s Ιούνιο ως Σεπτέμβριο)|φήμη για πρώτο όνομα|πόσο πληρώνει|είδη|κείμενο */
const VENL=`Ισόγειο|bar|Αθήνα|90|y|14|.8|indie alternative pop entechno|Μπαίνεις από την πολυκατοικία και κατεβαίνεις δύο σκαλιά.|1|7||laikopop laiko trap|Τριαντάρηδες που ξέρουν το τραγούδι πριν γίνει επιτυχία
Στοά 9|bar|Αθήνα|140|y|20|.9|rebetiko entechno folk jazz|Στο βάθος μιας στοάς. Όποιος το βρει, ξαναπάει.|1|7||trap techno hyperpop|Παρέες που παραγγέλνουν μεζέ και σιωπούν στο ταξίμι
Basement|bar|Αθήνα|180|y|18|.85|trap rap hyperpop rnb|Χαμηλό ταβάνι, δυνατά μπάσα.|1|7||laiko entechno ballad|Εικοσάρηδες με τα κινητά ψηλά
Λαδάς|bar|Θεσσαλονίκη|120|y|16|.85|rebetiko laiko entechno|Τσίπουρο, δύο όργανα και καμία βιασύνη.|1|7||trap techno pop|Όλες οι ηλικίες, όλοι τραγουδάνε
Ακάλυπτος|bar|Αθήνα|110|y|14|.85|entechno ballad folk indie|Τραπέζια στην πίσω αυλή, και οι γείτονες ακούν από τα μπαλκόνια.|1|7||trap laikopop dance|Κόσμος που ακούει τους στίχους
Σταθμός 8|live|Αθήνα|900|b|42|1.1|alternative indie rock metal electronic|Παλιό αμαξοστάσιο με σωστό ήχο.|2|4||laiko laikopop|Φανατικοί που έρχονται για το συγκρότημα, όχι για το ποτό
Αποθήκη 12|live|Θεσσαλονίκη|1100|b|40|1.05|rock rap alternative entechno|Εδώ δοκιμάζονται όσοι θέλουν να πάνε παραπάνω.|2|4||laikopop dance|Φοιτητές και παλιοί ροκάδες δίπλα δίπλα
Backroom|live|Αθήνα|700|w|36|1|rap rnb trap hyperpop|Ουρά στο πεζοδρόμιο από τις έντεκα.|2|4||laiko entechno rebetiko|Νέοι που ξέρουν κάθε ρίμα|off
Φουαγιέ|live|Αθήνα|1300|w|50|1.2|entechno ballad ethno pop|Τραπεζάκια, ησυχία και μεγάλες φωνές.|2|4||trap techno hyperpop|Ζευγάρια και παρέες που θέλουν να ακούσουν
Τελωνείο|live|Βόλος|450|b|28|.85|pop rock rap entechno|Η πόλη ολόκληρη χωράει σε ένα βράδυ.|2|4||techno|Όλη η πόλη, κάθε ηλικία
Ταράτσα|live|Ηράκλειο|600|b|32|.95|folk entechno nisiotiko laikopop|Τελειώνει όταν φύγει ο τελευταίος.|2|4||hyperpop techno|Ντόπιοι που χορεύουν ως το πρωί
Βεντέτα|ken|Αθήνα|1800|w|66|1.35|laikopop laiko pop|Εκατό τραπέζια στη σειρά και λουλούδια ως τα γόνατα.|5|3|Αλμύρα|rock metal techno jazz|Παρέες γενεθλίων και πρώτα τραπέζια κλεισμένα από τον Οκτώβρη
Palais|ken|Αθήνα|2000|w|70|1.45|pop dance laikopop rnb|Σόου με χορευτές, φώτα και αλλαγές ρούχων.|5|4|Costa|rebetiko metal folk|Νέος κόσμος που θέλει θέαμα|mix
Σεργιάνι|ken|Αθήνα|1200|w|56|1.15|laiko rebetiko|Βαρύ λαϊκό, χωρίς πολλά φώτα.|4|3||pop dance trap techno|Άνθρωποι που ήρθαν για το ζεϊμπέκικό τους
Caprice|ken|Αθήνα|1500|w|58|1.2|pop laikopop dance trap|Εδώ γίνονται ονόματα τα νέα πρόσωπα.|5|3||rebetiko metal folk|Εικοσάρηδες στην πρώτη τους έξοδο
Ρεβάνς|ken|Θεσσαλονίκη|1700|w|58|1.2|laiko laikopop|Η πόλη που ξενυχτάει, σε μία αίθουσα.|5|3|Λίβας|techno trap rock|Τραπέζια από όλη τη Μακεδονία
Αρχοντικό|ken|Πάτρα|800|b|42|.9|laikopop laiko pop|Γεμίζει κάθε Παρασκευή από όλη την Αχαΐα.|3|2||techno metal|Φοιτητές και οικογένειες μαζί
Αλμύρα|ken|Αθήνα|2200|s|68|1.4|laikopop pop dance laiko|Πίστα δίπλα στο κύμα. Ανοίγει μετά το Πάσχα.|5|4||rebetiko metal jazz|Όλη η παραλιακή, με λευκά πουκάμισα
Λίβας|ken|Θεσσαλονίκη|1600|s|56|1.15|laikopop laiko dance|Καλοκαίρι, άμμος και ζεϊμπέκικο.|4|3||metal jazz|Παρέες που γυρίζουν από τη Χαλκιδική
Το Περβάζι|bar|Αθήνα|70|y|12|.75|ballad pop indie entechno|Τριάντα καρέκλες και ένα πορτατίφ για προβολέας.|1|7||trap techno laiko|Λίγοι, αλλά δεν μιλάει κανείς
Μεζονέτα|bar|Αθήνα|130|y|17|.85|pop dance synthpop rnb|Κοκτέιλ κάτω, πιάνο πάνω, κόσμος που τραγουδάει μαζί.|1|7||rebetiko metal folk|Παρέες που βγάζουν φωτογραφίες
After|bar|Αθήνα|160|y|19|.85|house techno electronic hyperpop|Ένα δωμάτιο, δύο ηχεία και καμία καρέκλα.|1|7||laiko rebetiko entechno|Όσοι δεν θέλουν να πάνε σπίτι
Velour|bar|Αθήνα|100|y|16|.9|jazz soul rnb ballad|Εδώ ακούν, δεν μιλάνε.|1|7||trap laikopop techno|Κόσμος με καλό ρούχο και ακριβό ποτό
Καΐκι|bar|Πειραιάς|150|y|19|.9|nisiotiko laiko rebetiko folk|Μεζέδες, βιολί χωρίς μικρόφωνο και θέα στα καράβια.|1|7||trap techno hyperpop|Νησιώτες της Αθήνας
Πατάρι|bar|Θεσσαλονίκη|90|y|14|.8|alternative indie jazz entechno|Ανεβαίνεις δύο ορόφους και αξίζει.|1|7||laikopop laiko trap|Μουσικοί που ακούν άλλους μουσικούς
Στενό|bar|Θεσσαλονίκη|170|y|22|.95|laiko laikopop rebetiko|Παρέες που ήρθαν για ένα και φεύγουν στις πέντε.|1|7||techno hyperpop metal|Όλοι όρθιοι από τις δύο και μετά
Side B|bar|Αθήνα|120|y|15|.8|rock alternative indie metal|Τούβλο, βινύλια και μια κιθάρα στη γωνία.|1|7||laikopop laiko dance|Ροκάδες που δεν έφυγαν ποτέ από τη γειτονιά
Κάτω Σπίτι|bar|Αθήνα|140|y|18|.9|laiko laikopop ballad|Σαν γιορτή σε σαλόνι, με μπουζούκι.|1|7||techno metal hyperpop|Παρέες που θέλουν μπουζούκια χωρίς το τραπέζι
Κουκουβάγια|bar|Ιωάννινα|110|y|13|.75|folk rock alternative rap|Το στέκι των φοιτητών, δίπλα στο κάστρο.|1|7||techno|Φοιτητές και δάσκαλοι παραδοσιακής μουσικής
Arcade|live|Αθήνα|800|b|38|1|synthpop pop electronic indie|Νέον, καθρέφτες και συνθεσάιζερ.|2|4||laiko rebetiko metal|Κόσμος που ντύνεται για να έρθει|off
Concrete|live|Αθήνα|1500|w|52|1.2|trap rap hyperpop rnb|Μπαίνεις με μπουφάν, βγαίνεις χωρίς.|2|3||laiko entechno ballad|Οι πιο νέοι και οι πιο φασαριόζοι
Voltage|live|Αθήνα|600|b|32|.95|electronic techno house synthpop|Μέχρι το πρωί, χωρίς παράθυρα.|2|4||laiko laikopop rebetiko|Χορεύουν, δεν τραγουδάνε
Mono|live|Αθήνα|500|w|34|1.05|jazz soul rnb ballad|Στρογγυλά τραπέζια και πιάνο με ουρά.|2|4||trap laikopop techno|Ακροατές με γνώμη
Ντοκ|live|Πειραιάς|1000|b|42|1.05|rock rap metal entechno|Κοντέινερ, αλάτι και δυνατές κιθάρες.|2|3||laikopop dance|Μαύρα μπλουζάκια και βραχνές φωνές|off
Καπνεργάτης|live|Θεσσαλονίκη|950|w|39|1.05|entechno ballad ethno folk|Μυρίζει ακόμα καπνό, σαράντα χρόνια μετά.|2|4||trap techno hyperpop|Κόσμος που έρχεται με τους γονείς του|off
Pier|live|Θεσσαλονίκη|1200|b|46|1.1|pop dance laikopop trap|Τζαμαρία πάνω από το νερό.|2|3||metal rebetiko|Η παραλία ολόκληρη
Playback|live|Αθήνα|900|w|40|1.05|pop dance synthpop laikopop|Όλα τα λόγια περνάνε στην οθόνη. Κανείς δεν τα χρειάζεται.|2|3||metal rebetiko|Φαν ποπ με αφίσες στα χέρια
Ωδείο|live|Θεσσαλονίκη|450|w|27|.9|jazz soul classical ballad|Ήταν ωδείο. Έμειναν τα πιάνα και η ησυχία.|2|3||trap laikopop techno|Μικρό κοινό που δεν χάνει βραδιά|off
Low End|live|Θεσσαλονίκη|600|w|30|.95|rap trap rnb electronic|Τα ηχεία πιάνουν όλο τον έναν τοίχο.|2|3||laiko entechno rebetiko|Παρέες από κάθε γειτονιά της πόλης|off
Λεωφόρος|ken|Αθήνα|1500|w|64|1.3|laiko laikopop|Τρεις γενιές έχουν σταθεί σε αυτή την πίστα.|5|4|Μαΐστρος|pop dance trap techno|Πιστοί πελάτες με δικό τους τραπέζι
Rouge|ken|Αθήνα|1300|w|58|1.2|laikopop trap pop dance|Μπουζούκι και μπάσο στην ίδια πίστα.|5|4||rebetiko folk metal|Νέος κόσμος με σαμπάνιες|mix
Φιρμάνι|ken|Αθήνα|900|w|50|1.05|rebetiko laiko ballad|Δύο ονόματα, σωστή ορχήστρα, κανένα περιττό φως.|3|3||pop trap dance techno|Μερακλήδες κάθε ηλικίας
Numero Uno|ken|Αθήνα|1000|w|52|1.1|laikopop pop laiko|Μικρό για κέντρο, γεμάτο κάθε βράδυ.|4|3||metal techno jazz|Παρέες που αποφάσισαν τελευταία στιγμή
Πλώρη|ken|Πειραιάς|1100|w|53|1.1|laiko nisiotiko laikopop|Η παρέα έρχεται από το λιμάνι και ξέρει όλα τα λόγια.|4|3||trap techno hyperpop|Ναυτικοί, νησιώτες, οικογένειες
Boulevard|ken|Θεσσαλονίκη|2000|w|64|1.3|laikopop laiko pop dance|Κατεβαίνουν ως και από τη Σόφια.|5|3||rebetiko metal jazz|Ό,τι καλύτερο ντύνεται στην πόλη|mix
Σαλονικιός|ken|Θεσσαλονίκη|1300|b|52|1.1|balkan laiko laikopop folk|Κλαρίνο, μπουζούκι και χάλκινα στο ίδιο πρόγραμμα.|4|3||techno trap|Γλέντι από την πρώτη ώρα
Κάμπος|ken|Λάρισα|900|b|44|.95|laiko folk laikopop|Όλος ο κάμπος, κάθε Σάββατο.|3|2||techno trap hyperpop|Ολόκληρα χωριά με λεωφορείο
Costa|ken|Αθήνα|1500|s|62|1.25|pop dance laikopop|Πισίνα, άσπρα τραπέζια και χορός ως το πρωί.|5|4||rebetiko metal folk|Μαυρισμένοι, με γυαλιά ηλίου τη νύχτα
Μαΐστρος|ken|Αθήνα|1700|s|62|1.25|laiko laikopop|Χαλίκι, λευκές καρέκλες και πίστα ως το πρωί.|5|4||trap techno dance|Οι ίδιοι με τον χειμώνα, χωρίς γραβάτα
Χρυσαφί|ken|Θεσσαλονίκη|1000|b|48|1.05|laiko rebetiko|Χαμηλό φως και μεγάλα τραγούδια.|4|3||pop dance trap techno|Κόσμος που ζητάει παραγγελιά
Δίφωνο|ken|Αθήνα|1000|w|54|1.1|ballad laiko entechno pop|Δύο φωνές, ένα πιάνο, και μετά η ορχήστρα.|4|3||trap techno dance|Ζευγάρια, και όσοι μόλις χώρισαν
Μηχανουργείο|live|Αθήνα|1100|b|42|1.05|rock metal alternative|Σίδερο, γράσο και ενισχυτές.|2|4||laikopop laiko dance|Δερμάτινα και μακριά μαλλιά|off
Ημιώροφος|bar|Θεσσαλονίκη|110|y|14|.85|entechno folk ballad|Μισή σκάλα πάνω από τον δρόμο, δέκα τραπέζια.|1|7||trap techno laikopop|Φοιτητές φιλολογίας και οι καθηγητές τους
Nightcap|bar|Θεσσαλονίκη|130|y|17|.85|pop rnb synthpop dance|Το τελευταίο ποτό, που δεν είναι ποτέ το τελευταίο.|1|7||rebetiko metal|Παρέες πριν και μετά το κλαμπ
Βαγόνι|live|Αθήνα|700|w|35|1|entechno rebetiko folk ballad|Στενόμακρο, με ξύλινα καθίσματα από τρένο.|2|4||trap techno hyperpop|Κόσμος που ξέρει και τη δεύτερη φωνή|off
Imperial|ken|Αθήνα|3500|w|82|1.8|laikopop pop laiko dance|Το πιο μεγάλο όνομα της νύχτας. Εδώ όλοι θέλουν να γραφτούν πρώτοι.|5|4|Riviera|metal jazz folk|Όποιος θέλει να πει ότι ήταν εκεί|mix big
Κολοσσός|ken|Αθήνα|3200|w|80|1.75|laiko laikopop|Λαϊκό σε μέγεθος σταδίου.|5|4||trap techno rock|Τραπέζια από όλη την Ελλάδα|big
Monarch|ken|Αθήνα|3000|w|79|1.7|pop laikopop dance trap|Σκηνή που ανεβοκατεβαίνει και μπαλέτο σαράντα ατόμων.|5|4||rebetiko metal folk|Κόσμος που ήρθε για το θέαμα|mix big
Riviera|ken|Αθήνα|3500|s|81|1.8|laikopop pop dance laiko|Η θάλασσα πίσω από την πίστα, και σκάφη που σταματούν να ακούσουν.|5|4||metal jazz rebetiko|Όλο το καλοκαίρι της πόλης|mix big
Μητρόπολη|ken|Θεσσαλονίκη|2800|w|74|1.6|laiko laikopop pop|Η πίστα που κατεβάζει τα μεγάλα ονόματα στη Θεσσαλονίκη.|5|3||techno metal jazz|Από την Καβάλα ως την Κοζάνη|big
SKIN|live|Αθήνα|1500|b|80|1|hyperpop pop electronic techno|Στην πόρτα σου κολλάνε αυτοκόλλητο στην κάμερα. Ό,τι γίνει μέσα, μένει μέσα.|1|2||laiko laikopop rebetiko|Κόσμος που ήρθε να δει κάτι που δεν έχει ξαναδεί|art nop m80
Παρασκήνιο|live|Αθήνα|1000|w|45|1|chanson ballad entechno alternative pop|Βελούδο, σκάλες και φώτα από κάτω. Κάθε βραδιά έχει ιστορία.|1|2||trap techno|Θεατρόφιλοι που μένουν και για ποτό|art
Θερμοκήπιο|live|Αθήνα|400|b|32|1|electronic alternative synthpop indie|Γυαλί, φυτά και προβολές ως το ταβάνι.|1|2||laiko laikopop|Εικαστικοί, αρχιτέκτονες και οι φίλοι τους|art
Πλυντήριο|live|Θεσσαλονίκη|400|b|32|1|pop dance disco hyperpop|Πλυντήρια στον τοίχο, drag στη σκηνή και γκλίτερ παντού.|1|2||rebetiko metal|Η πιο ελεύθερη πίστα της πόλης|art
Red Room|live|Θεσσαλονίκη|300|b|28|1|alternative rock metal electronic|Όλα κόκκινα, κι ένα μικρόφωνο που σφυρίζει επίτηδες.|1|2||laikopop laiko pop|Λίγοι, σκοτεινοί και πιστοί|art`;
/* κωδικός|όνομα|τι πουλάει|μέγεθος|χρώμα|σήμα|σχέδιο 64x64|είδη που του ταιριάζουν */
const SPOL=`pagoto|Gelatria Venna|παγωτά|120|#e8336d|#ffe1ec|M20 26a12 12 0 0 1 24 0q0 5-4 5H24q-4 0-4-5z;M24 35h16l-8 21z|pop laikopop nisiotiko latin
stroma|Somnea|είδη ύπνου|70|#27306b|#b9c4ff|M40 12a21 21 0 1 0 12 32A18 18 0 0 1 40 12z;M44 18h10l-9 10h10|ballad entechno chanson
giaourti|Fennlake|γαλακτοκομικά|90|#0a7fc2|#ffffff|M12 38q10-14 20 0t20 0v6q-10 14-20 0t-20 0z;M32 12q8 10 0 16q-8-6 0-16z|pop folk ballad
asfal|Orvika Insurance|ασφάλειες|160|#0b3d5c|#5fd0c5|M32 8l20 8v14c0 13-8 21-20 26C20 51 12 43 12 30V16z;M22 31l8 8 14-15|laiko entechno ballad
kin|Norvia Telecom|τηλεπικοινωνίες|110|#6a1fd0|#ffd23d|M10 46h8V34h-8zM22 46h8V26h-8zM34 46h8V18h-8z;M46 46h8V10h-8z|trap pop rap dance hyperpop
kafes|Brenta|καφές|50|#3b1f14|#e7b577|M32 9c17 9 17 37 0 46C15 46 15 18 32 9z;M34 11c-9 14 8 24-3 42|entechno alternative indie rock jazz
ferry|Meridis Lines|ακτοπλοΐα|80|#0b4f8a|#ffffff|M10 36h44l-8 12H18z;M20 32L32 12v20zM36 32V18l10 14z|nisiotiko pop laikopop folk
elia|Oliveda|ελαιόλαδο|140|#5a6b1f|#e9e2b0|M32 14c12 0 16 12 16 20s-7 18-16 18-16-10-16-18 4-20 16-20z;M32 14Q34 4 48 7Q44 16 32 14z|folk nisiotiko entechno rebetiko
mall|Galeria Nord|εμπορικά κέντρα|60|#111111|#e0c08a|M10 52V20l22-10 22 10v32H42V28L32 23l-10 5v24z;M28 34h8v18h-8z|pop laikopop dance rnb
lak|Stylane|προϊόντα μαλλιών|40|#c21f6e|#ffd7ea|M18 54C10 30 22 10 46 10C34 18 30 34 38 54z;M42 54c-6-16-3-28 8-34c2 12 0 24-2 34z|pop laikopop rnb
trap|Halden Bank|τραπεζικός όμιλος|200|#0e3b2e|#d9b45b|M32 8l24 14H8zM8 50h48v6H8z;M14 26h6v20h-6zM29 26h6v20h-6zM44 26h6v20h-6z|laiko laikopop entechno classical
aero|Corvane Airlines|αερομεταφορές|150|#e2472f|#ffffff|M6 38L58 12 42 52 32 40z;M32 40L58 12 26 36z|pop dance latin house
nero|Astelle|φυσικό μεταλλικό νερό|60|#0a9bd6|#ffffff|M32 6c12 17 17 23 17 32a17 17 0 0 1-34 0c0-9 5-15 17-32z;M23 38a9 9 0 0 0 9 9|pop jazz entechno ballad
auto|Veltrix Motors|αυτοκίνητα|180|#15171c|#e33b2e|M8 18h13l11 24 11-24h13L38 52H26z;M27 18h10l-5 10z|laikopop laiko rap trap
soko|Solenne|σοκολάτα|100|#5a2616|#f3c98b|M12 12h18v18H12zM34 34h18v18H34z;M34 12h18v18H34zM12 34h18v18H12z|ballad pop latin
odon|Dentiva|στοματική υγιεινή|70|#12b5b0|#ffffff|M18 12c6-3 9 2 14 2s8-5 14-2c9 5 5 18 2 26-2 6-3 16-7 16-5 0-4-14-9-14s-4 14-9 14c-4 0-5-10-7-16-3-8-7-21 2-26z;M42 18q5 3 3 10|pop laikopop
paga|Casa Lindholm|έπιπλα|50|#b98a4a|#2a1c10|M14 12h6v24h24V24h6v28h-6v-9H20v9h-6z;M20 24h24v6H20z|indie alternative pop
piz|Fornetto|εστίαση|80|#d43a1f|#ffd98a|M32 54L10 16q22-10 44 0z;M24 24a4 4 0 1 0 .1 0zM39 26a4 4 0 1 0 .1 0zM32 37a3.500 3.500 0 1 0 .1 0z|pop rap rock laiko
gym|Pulsefit|γυμναστήρια|50|#0d0d12|#c8ff3d|M6 36h10l6-20 10 34 8-24 4 10h14v-6H48l-9-18-7 22L23 8l-10 22H6z;|dance electronic trap house
ergo|Tormak|εργαλεία|70|#f2a900|#17131f|M14 10h28v12H34v32H22V22h-8z;M46 10h6v12h-6z|rock metal laiko
kall|Lumera|καλλυντικά|130|#1a1016|#e9a7b8|M32 8l7 17 17 7-17 7-7 17-7-17-17-7 17-7z;M32 24l3 5 5 3-5 3-3 5-3-5-5-3 5-3z|pop laikopop rnb
zym|Granova|ζυμαρικά|90|#d9a21b|#8a1f1f|M32 10v44M20 16q0 16 12 18M44 16q0 16-12 18M14 28q4 14 18 16M50 28q-4 14-18 16;|laiko folk pop
par|CityPark|στάθμευση|40|#1558d6|#ffffff|M18 10h18a14 14 0 0 1 0 28H28v16H18z;M28 19v10h8a5 5 0 0 0 0-10z|laikopop rock rap
dia|Fibrant|δίκτυα και internet|150|#ff5a1f|#ffffff|M8 40C18 12 46 12 56 40;M18 44c6-15 22-15 28 0M27 48a5 5 0 1 0 10 0 5 5 0 1 0-10 0|trap electronic hyperpop rap techno
psig|Nordkel|οικιακές συσκευές|110|#1f2b38|#8fd3ff|M16 8h32v48H16z;M20 12h24v14H20zM24 32v12|laikopop pop laiko
gata|Felicia|τροφές κατοικιδίων|60|#ff8a3d|#3a1a5a|M12 12l12 8h16l12-8v24a20 18 0 0 1-40 0z;M25 32a3 3 0 1 0 .1 0zM39 32a3 3 0 1 0 .1 0zM29 41h6l-3 4z|indie pop synthpop
papo|Marchetti Calzature|υποδήματα|80|#7a1f2c|#f0d2a8|M8 20h16q4 14 26 16c7 1 8 8 6 12H8z;M8 52h48v4H8z|rnb laikopop latin rap
fos|Kaldera Energy|ενέργεια|170|#ffcf1f|#17131f|M38 4L12 36h16l-6 24 30-34H34z;|rock electronic techno metal
bis|Hearthwell|μπισκότα|70|#a8652a|#ffe9c9|M32 9l6 5 8-1 2 8 7 4-3 7 3 7-7 4-2 8-8-1-6 5-6-5-8 1-2-8-7-4 3-7-3-7 7-4 2-8 8 1z;M26 27a3 3 0 1 0 .1 0zM39 29a3 3 0 1 0 .1 0zM31 40a3 3 0 1 0 .1 0z|ballad pop folk
tax|Tavelo|ταξίδια|100|#0f8f7f|#ffe27a|M32 8a24 24 0 1 0 .1 0z;M44 20l-7 17-17 7 7-17z|latin dance nisiotiko ethno
omp|Rainford|αξεσουάρ|40|#2a2f8f|#ffb3c7|M8 34a24 22 0 0 1 48 0q-6-6-12 0-6-6-12 0-6-6-12 0-6-6-12 0z;M32 34v16a6 6 0 0 1-12 0|indie synthpop alternative
mpy|Zestra|αναψυκτικά|190|#00a651|#f9ff5a|M18 14h28l-5 42H23z;M22 30q10-8 20 0l-2 20H25z|trap rap dance pop reggaeton
kly|Aerion|κλιματισμός|120|#e9f6ff|#0a7fc2|M32 6v52M10 19l44 26M10 45l44-26;|laikopop laiko dance
rol|Chronelle|ρολόγια|140|#101820|#d9b45b|M32 8a24 24 0 1 0 .1 0z;M32 18v15l10 6M32 10v4M32 50v4M10 32h4M50 32h4|laikopop rnb rap jazz
vaf|Coloria|βαφές μαλλιών|60|#7a3cf0|#ffd23d|M12 44C10 20 26 8 34 8s22 10 20 36c-8-12-12-10-12 4s-8 12-8 0-12-14-22-4z;M46 14a6 6 0 1 0 .1 0z|hyperpop pop synthpop
pai|Playden|παιχνίδια|90|#ff3f6c|#ffe27a|M10 34h20v20H10zM34 34h20v20H34z;M22 10h20v20H22z|hyperpop pop
sup|Primora|σούπερ μάρκετ|170|#d61f26|#ffffff|M8 12h9l6 26h24l7-18H22;M24 46a5 5 0 1 0 .1 0zM43 46a5 5 0 1 0 .1 0z|laiko laikopop pop
ele|Ondaro|ηλεκτρονικά|180|#0a1a3a|#35e0ff|M8 12h48v32H8z;M28 20l12 8-12 8zM22 48h20v4H22z|electronic hyperpop trap synthpop
far|Medicor|φαρμακεία|80|#0d9b5c|#ffffff|M24 8h16v16h16v16H40v16H24V40H8V24h16z;|ballad entechno pop
kar|Paylane|πληρωμές|190|#3b1fd0|#7dffcf|M8 14h48v36H8z;M8 22h48v8H8zM14 38h14v5H14z|trap rap pop dance`;
/* κωδικός|φύλο|όνομα|σχεδιαστής|κατηγορία|αξία|χρώμα|δεύτερο χρώμα. Εικόνα img/w: αριστερά το ρούχο, δεξιά η μάσκα του δέρματος */
const WARL=`morf0|f|Μαύρη τουαλέτα με κρύσταλλα|Atelier Morvane|tent|21|#15111c|#e8ecff
morf1|f|Τουαλέτα από λευκό τούλι|Atelier Morvane|tent|23|#f6f1ff|#cfc2f0
morf2|f|Κόκκινη μεγάλη ουρά|Atelier Morvane|tent|23|#c1122f|#7a0a1c
morf3|f|Φόρεμα από χρυσά φτερά|Atelier Morvane|tent|25|#d9a441|#fff0c2
morf4|f|Μεταξωτή τουαλέτα με γυμνή πλάτη|Atelier Morvane|tapl|17|#1f3f6e|#0f2342
morf5|f|Ίσια γραμμή σε ιβουάρ|Atelier Morvane|tapl|22|#f3e9d6|#c9b899
morf6|f|Σμαραγδί βελούδο|Atelier Morvane|tapl|19|#0d5a45|#07382b
morf7|f|Γυμνή τουαλέτα με κέντημα στο δέρμα|Atelier Morvane|tent|23|#e7bf9f|#fff4dc
morf8|f|Σμόκιν φόρεμα|Atelier Morvane|kos|17|#17131f|#ffffff
morf9|f|Κάπα που σέρνεται|Atelier Morvane|tol|25|#0f0c18|#b3122a
morf10|f|Αστέρια πάνω σε νύχτα|Atelier Morvane|tent|23|#15204f|#ffe9a8
morf11|f|Μίνι με κρυστάλλινα κρόσσια|Atelier Morvane|pop|19|#dfe4f5|#ffffff
morm0|m|Βελούδινο σμόκιν|Atelier Morvane|tapl|18|#5a1030|#17131f
morm1|m|Λευκό σμόκιν|Atelier Morvane|tapl|19|#f4efe4|#17131f
morm2|m|Σακάκι με κρύσταλλα|Atelier Morvane|tent|25|#1a1626|#17131f
morm3|m|Μακριά κάπα πάνω από κοστούμι|Atelier Morvane|tol|24|#17131f|#6a0f22
morm4|m|Κεντημένο σακάκι όπερας|Atelier Morvane|tent|22|#1d2a5a|#d9b45b
morm5|m|Διάφανο πουκάμισο με φιόγκο|Atelier Morvane|tol|21|#17131f|#2a2438
morm6|m|Κοστούμι από χρυσό ύφασμα|Atelier Morvane|tent|24|#c79a3a|#8f6a1e
morm7|m|Μαύρο παλτό ως το πάτωμα|Atelier Morvane|kos|20|#14111b|#2a2636
nocf0|f|Μαύρο catsuit με ανοίγματα|Noctea|cat|17|#121018|#3a3450
nocf1|f|Catsuit από ασημί μέταλλο|Noctea|cat|25|#c5cbd8|#8790a6
nocf2|f|Κόκκινο βινύλ|Noctea|cat|21|#d3122c|#ff6a7c
nocf3|f|Catsuit με φλόγες|Noctea|cat|23|#1a1016|#ff6a1a
nocf4|f|Διάφανο με κρύσταλλα|Noctea|cat|19|#2a2230|#f4f7ff
nocf5|f|Κορμάκι με καπαρντίνα|Noctea|cat|21|#7a4a2a|#d9a56a
nocf6|f|Τιρκουάζ δεύτερο δέρμα|Noctea|cat|17|#10b5b8|#0a6a78
nocf7|f|Catsuit με αλυσίδες|Noctea|cat|22|#17131f|#ffd23d
nocf8|f|Μίνι από καθρέφτες|Noctea|ret|22|#dfe6f2|#9fb0cc
nocf9|f|Ροζ κορσές με φούστα κρόσσια|Noctea|pop|18|#ff3f8f|#ffd0e4
nocf10|f|Χρυσό catsuit σταρ|Noctea|cat|22|#e0a92e|#fff0b8
nocf11|f|Τουαλέτα που γίνεται catsuit|Noctea|tent|22|#8a1fb0|#4a0f6a
nocm0|m|Εφαρμοστή μαύρη φόρμα|Noctea|cat|22|#14121c|#3a3450
nocm1|m|Φόρμα με διχτυωτά πλάγια|Noctea|cat|17|#17131f|#c1122f
nocm2|m|Ασημί φόρμα χορού|Noctea|cat|23|#bfc7d6|#7c869c
nocm3|m|Δερμάτινο γιλέκο και παντελόνι|Noctea|rok|21|#1a1418|#1a1418
nocm4|m|Μπλούζα από παγιέτα|Noctea|pop|18|#1f6bff|#17131f
nocm5|m|Κόκκινη φόρμα αγώνων|Noctea|pop|19|#d3122c|#ffffff
nocm6|m|Διχτυωτή μπλούζα, δερμάτινο παντελόνι|Noctea|cat|22|#17131f|#1d181f
nocm7|m|Λευκή φόρμα με φως|Noctea|cat|20|#f2f3fa|#6ad7ff
verf0|f|Σατέν φόρεμα σαμπανί|Casa Verdini|tapl|13|#e3cba6|#b89a6c
verf1|f|Μπορντό σατέν με σκίσιμο|Casa Verdini|tapl|14|#6d1026|#400816
verf2|f|Λευκό κοστούμι χωρίς πουκάμισο|Casa Verdini|kos|15|#f5f1e8|#f5f1e8
verf3|f|Ροζ σταυρωτό κοστούμι|Casa Verdini|ret|16|#f08bb0|#f08bb0
verf4|f|Μαύρη τουαλέτα με βαθύ άνοιγμα|Casa Verdini|tapl|17|#14111a|#2c2636
verf5|f|Μπλε σατέν με φιόγκο|Casa Verdini|tent|14|#1f4fa8|#12306c
verf6|f|Κοστούμι σε καραμελί|Casa Verdini|kos|13|#b9834a|#b9834a
verf7|f|Ασημί μεταξωτό|Casa Verdini|tapl|14|#c3c8d4|#8a92a5
verf8|f|Πουκαμίσα από μετάξι|Casa Verdini|kath|15|#2f6b55|#1c4538
verf9|f|Κόκκινο φόρεμα με μανίκια|Casa Verdini|tapl|16|#c4162f|#7d0c1e
verf10|f|Χρυσό φόρεμα με ουρά|Casa Verdini|tent|17|#cfa040|#8c6a22
verf11|f|Σμόκιν με μακριά φούστα|Casa Verdini|kos|17|#17131f|#17131f
verm0|m|Σκούρο μπλε κοστούμι|Casa Verdini|kos|12|#1c2748|#1c2748
verm1|m|Κλασικό σμόκιν|Casa Verdini|tapl|17|#15121c|#15121c
verm2|m|Σταυρωτό σε κρεμ|Casa Verdini|ret|14|#efe2c6|#e8d9bd
verm3|m|Πράσινο βελούδινο σακάκι|Casa Verdini|tapl|13|#14523f|#17131f
verm4|m|Μεταξωτό πουκάμισο ανοιχτό|Casa Verdini|kath|14|#1f3f7a|#17131f
verm5|m|Κόκκινο κοστούμι|Casa Verdini|kos|13|#b3122a|#b3122a
verm6|m|Γκρι καρό τριών κομματιών|Casa Verdini|kos|16|#6d7280|#6d7280
verm7|m|Μαύρο κοστούμι με σατέν φάσα|Casa Verdini|tapl|18|#17131f|#17131f
holf0|f|Δερμάτινο μπουφάν με τούλι|Hollis & Wren|rok|15|#17131a|#e8e2ee
holf1|f|Κορσές και δερμάτινο παντελόνι|Hollis & Wren|rok|16|#8a1022|#17131a
holf2|f|Καρό μίνι με καρφιά|Hollis & Wren|rok|13|#1a1418|#a3162a
holf3|f|Μαύρη τουαλέτα με καρφιά|Hollis & Wren|tent|16|#15111a|#d5d9e4
holf4|f|Μακρύ δερμάτινο παλτό|Hollis & Wren|rok|20|#1c161d|#17131a
holf5|f|Σκισμένο διχτυωτό|Hollis & Wren|rok|12|#17131a|#3a2f3a
holf6|f|Ανδρόγυνο κοστούμι με αλυσίδες|Hollis & Wren|kos|15|#22202c|#22202c
holf7|f|Μπορντό βινύλ φόρεμα|Hollis & Wren|ret|16|#5c0f22|#96304a
holf8|f|Λευκό φόρεμα με δερμάτινες ζώνες|Hollis & Wren|tol|17|#f2efe9|#17131a
holf9|f|Σακάκι στρατιωτικό|Hollis & Wren|rok|12|#1f2a4a|#17131a
holf10|f|Τουαλέτα από μαύρα φτερά|Hollis & Wren|tent|17|#17131f|#3a3450
holf11|f|Τζιν, μπότες, πουκάμισο|Hollis & Wren|kath|17|#efe9df|#3f5f92
holm0|m|Δερμάτινο με λευκή μπλούζα|Hollis & Wren|rok|16|#1a1519|#20222c
holm1|m|Σακάκι με καρφιά|Hollis & Wren|rok|15|#19141a|#19141a
holm2|m|Στρατιωτικό με κορδόνια|Hollis & Wren|rok|14|#7a1022|#17131a
holm3|m|Σκισμένο αμάνικο|Hollis & Wren|rok|13|#2a2730|#1d2233
holm4|m|Καρό σακάκι punk|Hollis & Wren|rok|12|#9c1a2c|#17131a
holm5|m|Μακρύ παλτό στη βροχή|Hollis & Wren|kos|17|#2b2f38|#17131a
holm6|m|Γιλέκο χωρίς πουκάμισο|Hollis & Wren|rok|16|#17131a|#17131a
holm7|m|Δερμάτινο που ανάβει|Hollis & Wren|rok|18|#14111a|#17131a
razf0|f|Λευκό λινό με κέντημα|Λυδία Ραζή|par|9|#fbf6ea|#1d4f9c
razf1|f|Πτυχωτός χιτώνας|Λυδία Ραζή|par|10|#f7f2e6|#d9b45b
razf2|f|Μπλε του Αιγαίου|Λυδία Ραζή|tapl|11|#1c5fb0|#0f3a72
razf3|f|Φόρεμα με υφαντή ζώνη|Λυδία Ραζή|par|8|#efe4cc|#a3262a
razf4|f|Κόκκινη φούστα χορού|Λυδία Ραζή|par|9|#fffaf0|#a3162a
razf5|f|Μαύρο με χρυσά φλουριά|Λυδία Ραζή|par|10|#17131a|#d9b45b
razf6|f|Λινό σύνολο στην άμμο|Λυδία Ραζή|kath|11|#efe0c2|#d9bf92
razf7|f|Φόρεμα δίχτυ ψαρά|Λυδία Ραζή|tol|11|#c9b48c|#5a7a8c
razf8|f|Ελιά και λευκό|Λυδία Ραζή|kath|9|#6b7a3a|#f4efe0
razf9|f|Κέντημα που φέγγει|Λυδία Ραζή|par|13|#1a2350|#ffd98a
razf10|f|Πορτοκαλί δειλινό|Λυδία Ραζή|tapl|10|#ff8a3d|#c2255c
razf11|f|Γαλάζιο βολάν|Λυδία Ραζή|kath|9|#8ec5ea|#ffffff
razm0|m|Λινό πουκάμισο, φαρδύ παντελόνι|Λυδία Ραζή|kath|10|#f6efdf|#cdb48a
razm1|m|Κεντημένο γιλέκο|Λυδία Ραζή|par|9|#22305c|#17131a
razm2|m|Λευκό με μπλε κέντημα|Λυδία Ραζή|par|8|#fbf6ea|#1d4f9c
razm3|m|Μαύρη φορεσιά με ζωνάρι|Λυδία Ραζή|par|11|#17131a|#17131a
razm4|m|Φουστανέλα σήμερα|Λυδία Ραζή|par|10|#7a1022|#fbf8f0
razm5|m|Κοστούμι από λινό|Λυδία Ραζή|kos|9|#e9dcc0|#e9dcc0
razm6|m|Ναυτική μπλούζα|Λυδία Ραζή|kath|8|#f7f3ea|#22355c
razm7|m|Μανδύας πάνω από λινό|Λυδία Ραζή|tol|14|#f1e7d0|#2f5f9a
kesf0|f|Μαύρο οβερσάιζ κοστούμι|Kessler|urb|9|#17161c|#17161c
kesf1|f|Φόρεμα από νεοπρέν|Kessler|urb|10|#1c1b22|#4a4858
kesf2|f|Παντελόνι cargo και κορσές|Kessler|urb|11|#23222a|#3a3a34
kesf3|f|Γκρι φούτερ ως το γόνατο|Kessler|urb|8|#9a9ca6|#55575f
kesf4|f|Λιτό μαύρο catsuit|Kessler|cat|9|#141319|#2b2a33
kesf5|f|Ασημί μπουφάν|Kessler|urb|10|#c4c9d4|#17161c
kesf6|f|Λευκό σε γεωμετρία|Kessler|tol|14|#f1f1f4|#17161c
kesf7|f|Τουαλέτα από μαύρο ζέρσεϊ|Kessler|tapl|8|#15141b|#2b2a33
kesf8|f|Αντανακλαστικό παλτό|Kessler|urb|12|#9aa3b5|#17161c
kesf9|f|Μίνι με λουριά|Kessler|urb|10|#1b1a21|#e2122f
kesf10|f|Φόρμα εργασίας|Kessler|urb|10|#5f6a55|#2b2d28
kesf11|f|Νέον γραμμές|Kessler|urb|12|#17161c|#c8ff3d
kesm0|m|Οβερσάιζ μαύρο κοστούμι|Kessler|urb|10|#17161c|#17161c
kesm1|m|Ζιβάγκο και παντελόνι|Kessler|kath|9|#2a2833|#4b4a57
kesm2|m|Cargo και τεχνικό μπουφάν|Kessler|urb|8|#34362f|#23241f
kesm3|m|Λευκό φούτερ, μαύρο παντελόνι|Kessler|urb|11|#eeeef2|#17161c
kesm4|m|Φόρμα μηχανικού|Kessler|urb|10|#2d3b4a|#17202a
kesm5|m|Αντανακλαστικό μπουφάν|Kessler|urb|12|#a9b1c2|#17161c
kesm6|m|Μακριά μπλούζα σε στρώσεις|Kessler|urb|8|#26252d|#17161c
kesm7|m|Μανδύας με κουκούλα|Kessler|tol|14|#15141b|#3b3a46
vesf0|f|Κεντητή τουαλέτα|Vesna Dol|par|10|#17131a|#c8322f
vesf1|f|Φόρεμα με κόκκινα κρόσσια|Vesna Dol|par|9|#fbf3e2|#c8322f
vesf2|f|Βελούδο με χρυσή κλωστή|Vesna Dol|tent|10|#4a0f28|#e0b04a
vesf3|f|Λευκό φόρεμα του γάμου|Vesna Dol|par|11|#fffaf0|#d9b45b
vesf4|f|Υφαντή φούστα και πουκάμισο|Vesna Dol|par|10|#fff8ea|#a3262a
vesf5|f|Μαύρη τουαλέτα με τριαντάφυλλα|Vesna Dol|tent|11|#15111a|#d6294a
vesf6|f|Κεντητό γιλέκο, μακριά φούστα|Vesna Dol|par|8|#1f3a5c|#1b1a24
vesf7|f|Απλή τουαλέτα σε βυσσινί|Vesna Dol|tapl|11|#7a1638|#4a0c20
vesf8|f|Κάπα με υφαντά σχέδια|Vesna Dol|tol|13|#8a1f22|#e0b04a
vesf9|f|Λουλουδάτο ως τον αστράγαλο|Vesna Dol|kath|9|#f3e3c8|#c8463f
vesf10|f|Σκούρο πράσινο με ζώνη|Vesna Dol|tapl|11|#17503f|#d9b45b
vesf11|f|Στρώσεις που φεύγουν|Vesna Dol|par|11|#a3262a|#fbf3e2
vesm0|m|Κεντητό πουκάμισο|Vesna Dol|par|9|#fffaf0|#b3262a
vesm1|m|Βελούδινο γιλέκο με χρυσό|Vesna Dol|par|10|#3a0f22|#17131a
vesm2|m|Μακρύ υφαντό παλτό|Vesna Dol|par|11|#6a2a22|#17131a
vesm3|m|Μαύρο κοστούμι με κέντημα|Vesna Dol|kos|8|#17131a|#17131a
vesm4|m|Λευκό πουκάμισο, κόκκινο ζωνάρι|Vesna Dol|par|9|#fffaf0|#1b1a24
vesm5|m|Βραδινό σακάκι με μετάξι|Vesna Dol|tapl|10|#1f3a5c|#17131a
vesm6|m|Κοντό κεντητό σακάκι|Vesna Dol|par|11|#a3262a|#17131a
vesm7|m|Κάπα βοσκού|Vesna Dol|tol|11|#efe6d2|#3a2a22
pixf0|f|Χαμηλόμεσο τζιν και τοπ πεταλούδα|Pixi Nova|y2k|6|#ff7ac0|#6f9ad0
pixf1|f|Βελουτέ φόρμα ροζ|Pixi Nova|y2k|7|#f77fb8|#f77fb8
pixf2|f|Μίνι φούστα και μπότες|Pixi Nova|y2k|8|#b69bff|#ff5fa8
pixf3|f|Μεταλλικό λιλά|Pixi Nova|y2k|5|#b9a2ff|#7f5cf0
pixf4|f|Τοπ με γκλίτερ και cargo|Pixi Nova|y2k|6|#5ad1ff|#8a8f7a
pixf5|f|Φόρεμα τσιχλόφουσκα|Pixi Nova|ret|7|#ff5fb0|#ffc4e2
pixf6|f|Ποπ παγιέτα ουράνιο τόξο|Pixi Nova|pop|8|#ff4f9a|#ffd23d
pixf7|f|Στολή ποπ γκρουπ|Pixi Nova|pop|5|#1f6bff|#ffffff
pixf8|f|Κίτρινο βινύλ|Pixi Nova|y2k|6|#ffd21f|#ff9a1f
pixf9|f|Ντένιμ από πάνω ως κάτω|Pixi Nova|y2k|7|#5f86bd|#5f86bd
pixf10|f|Ροζ τουαλέτα από τούλι|Pixi Nova|tent|12|#ff9ecb|#ff5fa8
pixf11|f|Καρδιές που ανάβουν|Pixi Nova|pop|9|#ff2f6e|#ffd0e0
pixm0|m|Μπαγκί τζιν και στενή μπλούζα|Pixi Nova|y2k|7|#ffffff|#5f86bd
pixm1|m|Βελουτέ φόρμα μπλε|Pixi Nova|y2k|6|#3f6fd8|#3f6fd8
pixm2|m|Παγιέτα και λευκό παντελόνι|Pixi Nova|pop|5|#ff4f9a|#f6f4fb
pixm3|m|Στολή boy band|Pixi Nova|pop|8|#ffffff|#ffffff
pixm4|m|Μπουφάν γηπέδου|Pixi Nova|y2k|7|#d6294a|#3f5f92
pixm5|m|Διάφανο με γκλίτερ|Pixi Nova|pop|6|#b69bff|#17131f
pixm6|m|Πορτοκαλί σύνολο|Pixi Nova|ret|5|#ff7a2f|#ff7a2f
pixm7|m|Μπουφάν με φωτάκια|Pixi Nova|pop|11|#5a35d6|#17131f
blof0|f|Φούτερ με σορτσάκι|Block 17|urb|8|#2a2a33|#1d1d26
blof1|f|Μπλούζα ποδοσφαίρου και φούστα|Block 17|urb|5|#d6294a|#17161c
blof2|f|Φόρμα με ρίγες|Block 17|urb|6|#0f6e4f|#0f6e4f
blof3|f|Cargo και κοντό τοπ|Block 17|urb|7|#17161c|#7a7550
blof4|f|Οβερσάιζ τζιν μπουφάν|Block 17|kath|8|#6f97cf|#17161c
blof5|f|Κόκκινη φόρμα σατέν|Block 17|ret|5|#c1122f|#c1122f
blof6|f|Μίνι τζιν και μπότες|Block 17|y2k|6|#fff7ef|#6f93c8
blof7|f|Μπουφάν πουπουλένιο|Block 17|urb|7|#ffb01f|#17161c
blof8|f|Μπλούζα ως το γόνατο|Block 17|urb|8|#17161c|#ff4f9a
blof9|f|Λευκό σύνολο από κάτω ως πάνω|Block 17|urb|5|#f5f5f7|#f5f5f7
blof10|f|Καμουφλάζ σε ροζ|Block 17|urb|5|#17161c|#e87aa8
blof11|f|Γκράφιτι που φωσφορίζει|Block 17|urb|11|#17161c|#17161c
blom0|m|Φούτερ και cargo|Block 17|urb|5|#2c2c35|#6a6848
blom1|m|Μπλούζα ποδοσφαίρου|Block 17|urb|8|#1f6bff|#17161c
blom2|m|Φόρμα με ρίγες|Block 17|urb|7|#17161c|#17161c
blom3|m|Λευκή μπλούζα, φαρδύ τζιν|Block 17|kath|6|#ffffff|#6d92c8
blom4|m|Μπουφάν πουπουλένιο|Block 17|urb|5|#c1122f|#17161c
blom5|m|Βερμούδα και πουκάμισο|Block 17|kath|8|#ffd98a|#e9e2d0
blom6|m|Σατέν μπουφάν με κέντημα|Block 17|urb|7|#1c1a2a|#17161c
blom7|m|Γκράφιτι που φωσφορίζει|Block 17|urb|9|#17161c|#17161c
norf0|f|Τζιν και λευκή μπλούζα|Nord Daily|kath|5|#ffffff|#5c7fb5
norf1|f|Μαύρο απλό φόρεμα|Nord Daily|tapl|2|#17161c|#35333f
norf2|f|Πουλόβερ και παντελόνι|Nord Daily|kath|3|#d8c3a0|#4a4138
norf3|f|Λευκό πουκάμισο|Nord Daily|kath|4|#ffffff|#23222a
norf4|f|Απλή τουαλέτα σε γκρι|Nord Daily|tapl|5|#9aa0ab|#6b717c
norf5|f|Βαμβακερό φόρεμα|Nord Daily|kath|2|#e7b8a2|#b97f68
norf6|f|Φόρμα ολόσωμη τζιν|Nord Daily|kath|3|#5f83b8|#3a567f
norf7|f|Πλεκτό φόρεμα|Nord Daily|kath|4|#7a6a5a|#4d4238
norf8|f|Σακάκι και τζιν|Nord Daily|kos|5|#3d4252|#5c7fb5
norf9|f|Μαύρο ζιβάγκο|Nord Daily|kath|2|#1b1a20|#1b1a20
norf10|f|Κίτρινο αδιάβροχο|Nord Daily|kath|2|#ffc72e|#2b3a55
norf11|f|Φόρεμα 70s|Nord Daily|ret|5|#e0762f|#f6d9a0
norm0|m|Τζιν και λευκή μπλούζα|Nord Daily|kath|2|#ffffff|#4a6a94
norm1|m|Μαύρο ζιβάγκο|Nord Daily|kath|5|#1b1a20|#5a5866
norm2|m|Πουκάμισο με σηκωμένα μανίκια|Nord Daily|kath|4|#cfdcee|#2b3245
norm3|m|Πλεκτό πουλόβερ|Nord Daily|kath|3|#c98a4a|#3a2f2a
norm4|m|Απλό μαύρο κοστούμι|Nord Daily|kos|2|#1b1a20|#1b1a20
norm5|m|Κοστούμι 70s με καμπάνα|Nord Daily|ret|5|#8a4a22|#8a4a22
norm6|m|Πουκάμισο ντίσκο|Nord Daily|ret|4|#e0a22f|#f4f0e6
norm7|m|Καμπαρντίνα|Nord Daily|kath|3|#c9ae82|#2b2a30
hmlila|f|Λιλά δαντέλα με αέρινα μανίκια|Atelier Morvane|ski|20|#cdb8e8|#ffffff
hmflog|f|Φλόγες και κοντό δερμάτινο|Noctea|ski|19|#24145c|#ff6a1a
hmbala|f|Λευκό τοπ, φούστα μπαλόνι|Pixi Nova|ski|7|#b79be0|#ffffff
hmkokk|f|Κόκκινο δέρμα με ψηλές μπότες|Hollis & Wren|ski|15|#e01b2c|#7a0a16
hmkros|f|Χρυσά κρόσσια|Noctea|ski|19|#e0a63c|#fff0c2
hmlatex|f|Ροζ λάτεξ|Kessler|ski|11|#ff2a95|#ffb0d8
hmrobo|f|Ρομπότ με γαλάζιο φως|Kessler|ski|13|#2456c8|#e2253a
hmkaou|f|Ροζ κορσές, καουμπόικες μπότες|Pixi Nova|ski|8|#ee8fc0|#5a1038
hmrodo|f|Μαύρη τουαλέτα με κόκκινα τριαντάφυλλα|Atelier Morvane|ski|22|#17111f|#d3203a
hmpago|f|Κορσές από πάγο|Atelier Morvane|ski|21|#c4dcf6|#1f3f8f
hmpagi|f|Κόκκινη παγιέτα, μακριά γάντια|Casa Verdini|ski|15|#c8142c|#17121c
hmamos|f|Ροζ χρυσό με μακριά κρόσσια|Λυδία Ραζή|ski|11|#d9a184|#fff0e0
hmhrys|f|Χρυσός κορσές με κορδόνια|Casa Verdini|ski|16|#e0ae3a|#fff6d0
hmhrom|f|Πανοπλία από χρώμιο|Noctea|ski|21|#aeb6cf|#6a5cc8
hmzone|f|Κόκκινο βινύλ με λουριά|Hollis & Wren|ski|16|#e2141f|#7a0a16
hmplek|f|Πλεκτό τοπ, μπουφάν και σατέν φούστα|Block 17|ski|8|#2fc46c|#7a2f6a
hmkomi|f|Κομήτες πάνω στο δέρμα|Noctea|ski|19|#c3c9da|#ffffff
hmasim|f|Ασημένια τουαλέτα με κρόσσια|Atelier Morvane|ski|22|#cdd3e4|#ffffff
hmkyma|f|Πορτοκαλί τουαλέτα με κύματα|Casa Verdini|ski|15|#ff8f4a|#ffd9a8
hmvelo|f|Μαύρο βελούδο με σκίσιμο ως τον γοφό|Atelier Morvane|ski|21|#1a1620|#e0b04a
hmdant|f|Διάφανη δαντέλα πάνω από κορμάκι|Atelier Morvane|ski|22|#17131f|#17131f
hmalys|f|Αλυσίδες πάνω από μαύρο κορμάκι|Noctea|ski|17|#17141c|#dfe4f0
hmygro|f|Υγρό ασήμι|Kessler|ski|18|#b9c0d6|#ffffff
hmsmok|f|Σμόκιν στο γυμνό δέρμα, ζαρτιέρες|Casa Verdini|ski|19|#17131f|#e2c275
hmfter|f|Κόκκινος κορσές με φτερά|Λυδία Ραζή|ski|20|#d3182f|#ffd9a8
hmdixt|f|Χρυσό δίχτυ με κοχύλια|Λυδία Ραζή|ski|16|#dba83e|#fff3e2
hmleop|f|Λεοπάρ φόρμα με ανοίγματα|Noctea|ski|13|#dca055|#e8c25a
hmnyxt|f|Σατέν νυχτικό με δαντέλα και ρόμπα|Casa Verdini|ski|14|#ecd3b4|#d9788f
hmbord|f|Μπορντό κορσές με κορδέλες και ουρά|Atelier Morvane|ski|22|#7d1230|#ffd6de
hmkrik|f|Τοπ από κρίκους και χαμηλή φούστα|Hollis & Wren|ski|14|#cfd5e6|#17131f
hmfouk|f|Φούξια σατέν χιαστί|Casa Verdini|ski|12|#f0218a|#ffd0e6
hmfidi|f|Πράσινη τουαλέτα με χρυσό φίδι|Atelier Morvane|ski|23|#0f8a5a|#e8c25a
hmlour|m|Δερμάτινα λουριά στο στήθος|Hollis & Wren|ski|12|#1a161d|#1a161d
hmdiaf|m|Διάφανο μαύρο πουκάμισο με κρύσταλλα|Atelier Morvane|ski|15|#17141f|#17131a
hmskon|m|Χρυσή σκόνη και κάπα|Λυδία Ραζή|ski|19|#dba53e|#17131a
hmroba|m|Κόκκινη σατέν ρόμπα|Casa Verdini|ski|14|#c4122c|#17131a
hmperl|m|Λευκό κοντό σακάκι με πέρλες|Kessler|ski|15|#f7f4ef|#f7f4ef
hmform|m|Μαύρη φόρμα με γκλίτερ, ανοιχτή ως τη μέση|Noctea|ski|17|#1c1828|#1c1828
hmtira|m|Κόκκινο βινύλ παντελόνι με τιράντες|Hollis & Wren|ski|11|#e0182c|#e0182c
hmpagm|m|Παγωμένο ασημί κοστούμι|Kessler|ski|18|#c3d3e4|#c3d3e4
hmdikt|m|Λευκό δίχτυ και φαρδύ παντελόνι|Kessler|ski|12|#f7f4ef|#f1ece2
hmkors|m|Κορσές πάνω από κοστούμι, με ουρά|Atelier Morvane|ski|21|#1c1924|#7d1230
hmfrin|m|Δερμάτινο με κρόσσια|Hollis & Wren|ski|15|#7a4526|#2a1c16
hmvinl|m|Κόκκινο βινύλ σακάκι|Hollis & Wren|ski|14|#d3182f|#17131a
hmleuk|m|Λευκό κοστούμι χωρίς πουκάμισο|Kessler|ski|17|#f7f4ef|#f7f4ef
hmlamp|m|Μαύρο σακάκι που λάμπει|Noctea|ski|16|#17141f|#17131a
hmpouf|m|Τεράστιο χρωμέ μπουφάν|Hollis & Wren|ski|16|#cdd3e4|#17131f`;
/* κάθε καλλιτέχνης: φύλο και δέρμα κάθε μέλους. Εικόνα img/h: αριστερά ό,τι είναι πίσω από το σώμα, δεξιά το πρόσωπο */
const HEDL='g0:fe8b48b g1:fe8b48b g2:fe0a478 g3:fe0a478 g4:ff3c9a5 g5:ff3c9a5 g6:fe0a478 g7:fe8b48b g8:ff3c9a5 g9:ff3c9a5 g10:ff3c9a5 g11:fe0a478 g12:fe0a478 g13:fe0a478 g14:fb97a4c g15:fb97a4c g16:fe0a478 g17:ff3c9a5 g18:fe8b48b g19:fb97a4c g20:fe8b48b g21:ff3c9a5 g22:fe0a478 g23:fe8b48b g24:fe8b48b g25:fb97a4c g26:me8b48b g27:me0a478 g28:mf3c9a5 g29:me8b48b g30:me8b48b g31:me8b48b g32:me0a478 g33:mb97a4c g34:mf3c9a5 g35:me8b48b g36:mf3c9a5 g37:me8b48b g38:mb97a4c g39:me0a478 g40:me8b48b g41:me0a478 g42:me0a478 g43:me8b48b g44:mb97a4c g45:mb97a4c g46:fe0a478/me0a478 g47:ff3c9a5/me8b48b g48:ff3c9a5/ff3c9a5 g49:fe0a478/mf3c9a5 g50:f8a5633/me8b48b g51:fe0a478/m8a5633 g52:fe0a478/m8a5633 g53:fe8b48b/fe0a478/ff3c9a5 g54:fe8b48b/mf3c9a5/fe0a478 g55:fb97a4c/me8b48b/ff3c9a5 g56:fe8b48b/me8b48b/fe8b48b g57:ff3c9a5/me0a478/fe0a478 g58:ff3c9a5/me8b48b/fe0a478 g59:ff3c9a5/me8b48b/fe8b48b g60:fe8b48b/me0a478/ff3c9a5 g61:mf3c9a5 g62:fe0a478 g63:ff3c9a5 g64:me0a478 g65:ff3c9a5 g66:fb97a4c g67:me8b48b g68:fe8b48b g69:fe8b48b g70:me0a478 g71:fe0a478/mf3c9a5 g72:me8b48b g73:mf3c9a5 g74:mcf9562 g75:fe8b48b g76:fe8b48b/me0a478/fe0a478 g77:me0a478 g78:fe8b48b g79:me8b48b g80:fe8b48b g81:me8b48b g82:me8b48b g83:fe0a478 g84:fe8b48b g85:ff3c9a5 g86:fe0a478/mf3c9a5/fe0a478 g87:fe0a478/me0a478/ff3c9a5 g88:f8a5633/me0a478/ff3c9a5 g89:mf3c9a5 g90:ff3c9a5 g91:fe0a478 g92:fe0a478/me0a478 g93:fe0a478/me8b48b g94:fe8b48b/me0a478/fe8b48b g95:fe8b48b g96:fe0a478 g97:fe0a478 g98:mf3c9a5 g99:me0a478 g100:fe8b48b g101:ff3c9a5/me0a478/fe8b48b g102:fe0a478/me0a478/f8a5633 g103:ff3c9a5/me8b48b/fe0a478 g104:fe8b48b g105:ff3c9a5 g106:ff3c9a5 g107:mb97a4c g108:ff3c9a5 g109:fe8b48b g110:fe8b48b g111:ff3c9a5/me0a478/fe8b48b g112:ff3c9a5 g113:me8b48b g114:me8b48b g115:me0a478 g116:me8b48b g117:me0a478 g118:ff3c9a5 g119:fe8b48b/me0a478/fe0a478 g120:me0a478 g121:me0a478 g122:me8b48b g123:ff3c9a5 g124:fe0a478/me8b48b/fb97a4c g125:mf2d2b4 g126:fdda97c g127:fd49a6a g128:fe6b98f g129:fd49a6a g130:fe6b98f g131:fdda97c g132:me6b98f g133:fdda97c g134:mdda97c g135:fd49a6a g136:me6b98f g137:me6b98f/mdda97c/mf2d2b4 g138:meec7a2/me6b98f/mdda97c g139:fe6b98f g140:fe6b98f g141:fe6b98f g142:fd49a6a g143:fdda97c/ff2d2b4 g144:mf2d2b4 g145:mf2d2b4 g146:md49a6a g147:mf2d2b4 g148:md49a6a g149:mdda97c g150:md49a6a g151:mf2d2b4 g152:md49a6a g153:meec7a2 g154:md49a6a g155:feec7a2 g156:meec7a2 g157:mdda97c g158:mf2d2b4 g159:mf2d2b4 g160:meec7a2 g161:me6b98f g162:me6b98f g163:me6b98f g164:fe6b98f g165:feec7a2 g166:fd49a6a g167:ff2d2b4 g168:ff2d2b4 g169:feec7a2 g170:md49a6a g171:fdda97c g172:md49a6a/meec7a2/me6b98f g173:mdda97c/mf2d2b4/md49a6a g174:fe6b98f/mdda97c g175:fdda97c/mf2d2b4/fd49a6a g176:mdda97c g177:me6b98f g178:ff2d2b4 g179:mdda97c g180:feec7a2 g181:fa8693e g182:fe6b98f g183:ff2d2b4 g184:fdda97c g185:meec7a2 g186:me6b98f g187:fe6b98f g188:me6b98f s0:fdda072 s1:fe2ac80 s2:fe0ab80 s3:mcf9058 s4:ff7f2ee s5:feec09a s6:mf4d8c4 s7:fe4b48c s8:fb87c50 s9:m74432a s10:ff0c6a0 s11:ff2cdae s12:f6e3f27 s13:md39c6e s14:ff3cba8 s15:mdba272 s16:fdda67c s17:ff8dcc6 s18:mf0ccb0 s19:ff9e2d0 s20:mf5d2b4 s21:mefc9a8 s22:ffbe0d0 s23:ff0cdb0 s24:m6a3d26 s25:mdba57a s26:meec3a0 s27:fefc6a2 s28:md29a6c s29:fe2b088 s30:fedbd94 s31:mdba67a s32:ff8dac2 s33:ff7ddca s34:mf0caaa s35:mf6d2b6 s36:meec09a s37:fe8b892 s38:fecc09a s39:mc98e60 s40:ff0caa8 s41:mf4d3b9 s42:ff8dcc4 s43:mf3d0b2 s44:ff0ccae s45:mdca578 s46:fdba478 s47:ff2c8a4 s48:me4b086 s49:meebf98 s50:fe8b88e s51:me6b890 s52:ff8dcc6 s53:ff3cfb0 s54:mf9e2d2 s55:ff4d2b8 s56:ff6d3b6 s57:mf5d5ba s58:f7a472b s59:mf4cfb0 n0:fe8b48b n1:fe0a478 n2:fe0a478 n3:fe8b48b n4:fb97a4c n5:fe0a478 n6:fe8b48b n7:ff3c9a5 n8:ff3c9a5 n9:fe0a478 n10:fb97a4c n11:fe8b48b n12:fe0a478 n13:ff3c9a5 n14:fe8b48b n15:fe0a478 n16:me0a478 n17:me0a478 n18:me8b48b n19:me8b48b n20:mf3c9a5 n21:me8b48b n22:me0a478 n23:me0a478 n24:mf3c9a5 n25:me8b48b n26:me8b48b n27:me0a478 n28:me0a478 n29:mf3c9a5 n30:mf3c9a5 n31:me8b48b n32:m8a5633 n33:fe0a478/me0a478 n34:fe8b48b/me0a478/fb97a4c n35:fe8b48b/me8b48b/fe0a478 n36:ff3c9a5/mf3c9a5/fe0a478 n37:fe8b48b/mf3c9a5/fe8b48b n38:fe0a478 n39:ff3c9a5 n40:fe0a478/me8b48b n41:fe8b48b n42:ff3c9a5/mf3c9a5/fe8b48b n43:me0a478 n44:me8b48b n45:fe8b48b/me0a478 n46:me8b48b n47:me0a478 n48:fe8b48b n49:mf3c9a5 n50:ff3c9a5 n51:fe8b48b n52:fe0a478/mf3c9a5/fe0a478 n53:fe0a478 n54:fe0a478/me0a478/ff3c9a5 n55:me8b48b n56:mf3c9a5 n57:fe8b48b/me0a478 n58:fe8b48b n59:me0a478 n60:fb97a4c n61:ff3c9a5 n62:me8b48b n63:fe0a478/mf3c9a5 n64:fe8b48b n65:fe0a478 n66:mb97a4c n67:fb97a4c n68:fe8b48b n69:ff3c9a5 n70:mf3c9a5 n71:ff3c9a5 n72:fe0a478/mf3c9a5/ff3c9a5 n73:ff3c9a5 n74:me0a478 n75:mf3c9a5 n76:ff3c9a5 n77:ff3c9a5 n78:fb97a4c n79:fe8b48b/me0a478 n80:mb97a4c n81:fe0a478/me0a478 n82:me8b48b n83:me0a478 n84:fb97a4c/me8b48b/fe8b48b n85:ff3c9a5/me8b48b n86:me8b48b n87:me0a478 n88:ff3c9a5 n89:mf3c9a5 n90:fe8b48b n91:me0a478 n92:fe8b48b n93:fe0a478 n94:fe8b48b n95:me8b48b n96:ff3c9a5 n97:fb97a4c n98:fe0a478 n99:fe8b48b n100:me0a478 n101:fe0a478 n102:mf3c9a5 n103:fe0a478 n104:mf3c9a5 n105:fe0a478 n106:fe8b48b/me8b48b/ff3c9a5 n107:fe8b48b w0:mf3c9a5 w1:ff3c9a5 w2:fe0a478 w3:m8a5633 w4:me8b48b w5:me8b48b w6:m8a5633 w7:ff3c9a5 w8:mf3c9a5 w9:fb97a4c w10:mb97a4c w11:f8a5633 w12:me0a478 w13:me8b48b w14:f8a5633/me0a478/f8a5633 w15:fe8b48b w16:mb97a4c w17:me0a478 w18:mf3c9a5 w19:fb97a4c w20:fe8b48b w21:fe8b48b w22:mf3c9a5 w23:fe0a478 w24:fe8b48b w25:mb97a4c w26:mf3c9a5 w27:me0a478 w28:me8b48b w29:f8a5633 w30:fe0a478 w31:ff3c9a5/mf3c9a5/fe8b48b w32:mb97a4c w33:fe8b48b w34:mb97a4c w35:fe0a478 w36:ff3c9a5 w37:fe8b48b w38:mb97a4c w39:mf3c9a5 w40:ff3c9a5 w41:fe8b48b/mb97a4c/fe0a478 w42:me8b48b w43:me8b48b w44:fe0a478 w45:ff3c9a5 w46:ff3c9a5/me8b48b/f8a5633 w47:fe0a478 w48:fb97a4c w49:m8a5633 w50:ff3c9a5 w51:mf3c9a5 w52:m8a5633 w53:m8a5633 w54:mb97a4c w55:ff3c9a5 w56:fb97a4c w57:me0a478 w58:ff3c9a5 w59:me0a478 w60:mb97a4c w61:fe8b48b w62:fe0a478 w63:fe0a478 w64:me8b48b w65:fe0a478 w66:fe0a478 w67:fe8b48b w68:me8b48b w69:me0a478 w70:ff3c9a5 w71:ff3c9a5 w72:me8b48b w73:me8b48b w74:fe0a478 w75:fb97a4c w76:me0a478 w77:mb97a4c w78:me0a478 w79:f8a5633 w80:mf3c9a5 w81:ff3c9a5 w82:fe8b48b/mb97a4c/f8a5633 w83:mf3c9a5 w84:f8a5633/me8b48b/ff3c9a5 w85:fe8b48b w86:me8b48b w87:fe0a478 w88:fe8b48b w89:m8a5633 w90:fb97a4c w91:fe0a478 w92:fe8b48b w93:mf3c9a5 w94:mb97a4c w95:me8b48b w96:fe0a478 w97:m8a5633 w98:fe0a478 w99:me0a478 w100:me0a478 w101:fe8b48b w102:mf3c9a5 w103:me0a478 w104:fe8b48b w105:me8b48b w106:m8a5633 w107:me8b48b w108:fe8b48b w109:fb97a4c/me0a478/ff3c9a5 w110:me0a478 w111:ff3c9a5 w112:mf3c9a5 w113:fe0a478 w114:mf3c9a5 w115:f8a5633/me8b48b/fe8b48b w116:fb97a4c w117:me0a478 w118:fb97a4c w119:mb97a4c w120:fe0a478 w121:mb97a4c w122:me8b48b w123:f8a5633 w124:m8a5633 w125:fe0a478/mf3c9a5/ff3c9a5 w126:mf3c9a5 w127:ff3c9a5 w128:mb97a4c w129:me8b48b w130:fe0a478 w131:fb97a4c g189:meec7a2 g190:meec7a2 g191:meec7a2 g192:ff2d2b4 g193:meec7a2 g194:mf2d2b4 g195:mf2d2b4 g196:meec7a2 g197:mf2d2b4 g198:me6b98f g199:me6b98f g200:fe6b98f g201:ff2d2b4 g202:fe6b98f g203:ff2d2b4 g204:mf2d2b4 g205:mdda97c g206:meec7a2 g207:me6b98f g208:fdda97c g209:feec7a2 g210:mdda97c g211:meec7a2 g212:meec7a2 g213:mdda97c g214:me6b98f g215:feec7a2 g216:ff2d2b4 g217:feec7a2 g218:ff2d2b4 g219:mf2d2b4 g220:meec7a2 g221:mdda97c g222:meec7a2 g223:meec7a2 g224:meec7a2 g225:feec7a2 g226:ff2d2b4 g227:ff2d2b4 g228:me6b98f g229:mdda97c g230:meec7a2 g231:feec7a2 g232:meec7a2 g233:me6b98f g234:mf2d2b4 g235:me6b98f g236:meec7a2 g237:meec7a2 g238:fdda97c g239:fe6b98f g240:mf2d2b4 g241:fe6b98f g242:mf2d2b4 g243:fe6b98f g244:me6b98f g245:mdda97c g246:mf2d2b4 g247:mf2d2b4 g248:mf2d2b4 g249:fe6b98f g250:mdda97c g251:ff2d2b4 g252:mf2d2b4 g253:ff2d2b4 g254:mf2d2b4 g255:feec7a2 g256:mdda97c g257:mdda97c g258:mdda97c g259:meec7a2 g260:meec7a2 g261:mf2d2b4 g262:mdda97c g263:mdda97c g264:fdda97c g265:fdda97c g266:ff2d2b4 g267:ff2d2b4 g268:fe6b98f g269:ff2d2b4 g270:fdda97c g271:meec7a2 g272:mf2d2b4 g273:me6b98f g274:feec7a2 g275:fe6b98f g276:ff2d2b4 g277:ff2d2b4 g278:me6b98f g279:feec7a2 g280:mdda97c g281:fdda97c g282:me6b98f g283:feec7a2 g284:meec7a2 g285:fe6b98f g286:ff2d2b4 g287:ff2d2b4 g288:fe6b98f g289:mf2d2b4 g290:mf2d2b4 g291:mdda97c/mf2d2b4/me6b98f g292:mdda97c/me6b98f/mf2d2b4 g293:mf2d2b4/mf2d2b4/meec7a2 g294:mdda97c g295:fdda97c g296:mdda97c g297:fe6b98f g298:mf2d2b4 g299:mf2d2b4/me6b98f/mdda97c g300:mf2d2b4/mdda97c/mdda97c g301:meec7a2/meec7a2/me6b98f g302:me6b98f/mf2d2b4/mf2d2b4 g303:mdda97c/meec7a2/mf2d2b4 g304:me6b98f/me6b98f/mf2d2b4 g305:meec7a2/me6b98f/mdda97c g306:mdda97c/fdda97c/mf2d2b4 g307:me6b98f/meec7a2/mdda97c g308:me6b98f/meec7a2/me6b98f g309:meec7a2/mf2d2b4/mf2d2b4 g310:me6b98f/mdda97c/mdda97c g311:mf2d2b4/meec7a2/mf2d2b4 g312:mf2d2b4/me6b98f/mdda97c g313:meec7a2/feec7a2/mdda97c g314:mdda97c/me6b98f/me6b98f g315:mf2d2b4/mf2d2b4/me6b98f g316:mdda97c/mf2d2b4 g317:mf2d2b4/mdda97c/me6b98f g318:mdda97c/mdda97c/mdda97c g319:meec7a2/meec7a2/me6b98f g320:meec7a2/feec7a2/mf2d2b4 g321:mf2d2b4/fe6b98f/meec7a2 g322:me6b98f g323:mdda97c g324:mdda97c g325:me6b98f g326:meec7a2 g327:meec7a2 g328:mf2d2b4 g329:mf2d2b4 g330:mdda97c g331:me6b98f g332:me6b98f g333:meec7a2 g334:me6b98f/mdda97c/mdda97c g335:fdda97c g336:me6b98f g337:mdda97c g338:fe6b98f g339:feec7a2 g340:mdda97c/mf2d2b4/mf2d2b4 g341:me6b98f g342:ff2d2b4 g343:mf2d2b4 g344:feec7a2 g345:meec7a2 g346:mdda97c g347:fe6b98f g348:mf2d2b4/fe6b98f/mf2d2b4 g349:mdda97c/mdda97c/mdda97c g350:me6b98f/meec7a2/mdda97c g351:meec7a2 g352:feec7a2 g353:meec7a2 g354:fe6b98f g355:mdda97c g356:me6b98f g357:mf2d2b4/me6b98f g358:feec7a2 g359:mdda97c g360:meec7a2 g361:meec7a2 g362:feec7a2 g363:meec7a2 g364:feec7a2 g365:fe6b98f g366:ff2d2b4 g367:me6b98f g368:meec7a2 g369:feec7a2 g370:mdda97c g371:me6b98f g372:fe6b98f g373:meec7a2/fdda97c/mdda97c g374:mdda97c/me6b98f/mf2d2b4 g375:mf2d2b4/fdda97c g376:fdda97c g377:mf2d2b4/meec7a2/mf2d2b4 g378:mf2d2b4/mf2d2b4/meec7a2 g379:fdda97c g380:fdda97c g381:me6b98f g382:me6b98f g383:fe6b98f g384:fdda97c g385:mf2d2b4 g386:meec7a2/meec7a2/meec7a2 g387:mdda97c/me6b98f/meec7a2 g388:meec7a2/me6b98f u0:f8a5a3a u1:me6b98f u2:ff2d2b4 u3:m8a5a3a u4:fc98f63 u5:me6b98f u6:feec7a2 u7:m8a5a3a u8:fc98f63 u9:mf2d2b4 u10:fdda97c u11:me6b98f u12:fdda97c u13:me6b98f u14:ff2d2b4 u15:me6b98f u16:fe6b98f u17:me6b98f u18:fdda97c u19:me6b98f u20:ff2d2b4 u21:me6b98f u22:ff2d2b4 u23:mf2d2b4 u24:feec7a2 u25:meec7a2 u26:feec7a2 u27:mc98f63 u28:ff2d2b4 u29:meec7a2 u30:ff2d2b4 u31:me6b98f u32:fc98f63 u33:me6b98f u34:fc98f63 u35:mc98f63 u36:feec7a2 u37:meec7a2 u38:fdda97c u39:m8a5a3a u40:f8a5a3a u41:me6b98f u42:f8a5a3a u43:m8a5a3a u44:ff2d2b4 u45:mdda97c u46:feec7a2 u47:me6b98f u48:ff2d2b4 u49:mf2d2b4 u50:ff2d2b4 u51:me6b98f u52:fc98f63 u53:mf2d2b4 u54:feec7a2 u55:me6b98f u56:ff2d2b4 u57:mf2d2b4 u58:ff2d2b4 u59:mdda97c u60:feec7a2 u61:me6b98f u62:fdda97c u63:mf2d2b4 u64:fe6b98f u65:me6b98f u66:fe6b98f u67:mc98f63 u68:f8a5a3a u69:meec7a2 u70:ff2d2b4 u71:mc98f63 u72:f8a5a3a u73:me6b98f u74:fc98f63 u75:mc98f63 u76:fc98f63 u77:meec7a2 u78:feec7a2 u79:mf2d2b4 u80:fdda97c u81:meec7a2 u82:f8a5a3a u83:m8a5a3a u84:fc98f63 u85:mf2d2b4 u86:ff2d2b4 u87:mdda97c u88:f8a5a3a u89:me6b98f u90:ff2d2b4 u91:mc98f63 u92:fc98f63 u93:me6b98f u94:ff2d2b4 u95:meec7a2 u96:fe6b98f u97:me6b98f u98:fdda97c u99:meec7a2 u100:fdda97c u101:mf2d2b4 u102:fe6b98f u103:me6b98f u104:fdda97c u105:me6b98f u106:ff2d2b4 u107:mf2d2b4 u108:ff2d2b4 u109:m8a5a3a u110:fe6b98f u111:meec7a2 u112:feec7a2 u113:meec7a2 u114:fe6b98f u115:me6b98f u116:feec7a2 u117:m8a5a3a u118:feec7a2 u119:mc98f63 u120:fe6b98f u121:m8a5a3a u122:ff2d2b4 u123:mf2d2b4 u124:f8a5a3a u125:m8a5a3a u126:fc98f63 u127:meec7a2 u128:fe6b98f u129:mf2d2b4 u130:f8a5a3a u131:m8a5a3a u132:fc98f63 u133:mc98f63 u134:fe6b98f u135:meec7a2 u136:ff2d2b4 u137:m8a5a3a u138:f8a5a3a u139:mf2d2b4 u140:fe6b98f u141:mf2d2b4 u142:feec7a2 u143:me6b98f u144:ff2d2b4 u145:me6b98f u146:fc98f63 u147:meec7a2 u148:feec7a2 u149:me6b98f u150:f8a5a3a u151:mf2d2b4 u152:ff2d2b4 u153:meec7a2 u154:feec7a2 u155:me6b98f u156:f8a5a3a u157:mc98f63 u158:fdda97c u159:me6b98f l0:feec7a2 l1:me6b98f l2:ff2d2b4 l3:me6b98f l4:fdda97c l5:meec7a2 l6:ff2d2b4 l7:me6b98f p0:fa8704a p1:mf0cdac p2:mdda97c p3:feec7a2 p4:ff0cdac/ff2d2b4/fe0b088 p5:feec7a2 p6:me0b088 p7:fdda97c p8:meec7a2/ff0cdac/fe0b088 p9:ma8704a p10:m8a5a3a p11:ff6dcc6 p12:meec7a2/meec7a2 p13:meec7a2 p14:ff2d2b4 p15:ff0cdac p16:mb9805a p17:meec7a2/md49a6a/ff0cdac p18:ff6dcc6 p19:mb9805a p20:feec7a2 p21:ff0cdac p22:ff6dcc6 p23:fe0b088 p24:m74492f p25:fa8704a p26:mb9805a p27:ff0cdac p28:mf0cdac p29:mb9805a p30:mf0cdac p31:mf0cdac/mf2d2b4/mf0cdac p32:feec7a2 p33:ff2d2b4 p34:fdda97c p35:mf2d2b4/mf0cdac/md49a6a p36:mf0cdac p37:meec7a2/mf2d2b4/mf2d2b4 p38:mf0cdac/md49a6a/meec7a2 p39:meec7a2/meec7a2/mf2d2b4 p40:feec7a2 p41:ff2d2b4 p42:fd49a6a p43:fa8704a p44:feec7a2 p45:meec7a2 p46:mf0cdac p47:mdda97c p48:meec7a2/meec7a2/mf2d2b4 p49:feec7a2 p50:m8a5a3a p51:mf6dcc6 p52:m74492f p53:fa8704a p54:fa8704a p55:fb9805a p56:fd49a6a p57:meec7a2/mf0cdac/mb9805a p58:mf2d2b4/mf2d2b4/mb9805a p59:meec7a2/ma8704a/mf2d2b4 p60:meec7a2/meec7a2/meec7a2 p61:fb9805a p62:fdda97c p63:f74492f p64:ff6dcc6 p65:f74492f p66:ff0cdac p67:ff0cdac p68:ff2d2b4 p69:feec7a2 p70:ff6dcc6 p71:feec7a2 p72:fdda97c p73:fd49a6a p74:feec7a2 p75:fe0b088 p76:fe0b088 p77:fdda97c p78:ff2d2b4 p79:mf2d2b4 p80:ma8704a p81:m74492f p82:ma8704a p83:m8a5a3a p84:m8a5a3a p85:m8a5a3a p86:mf2d2b4 p87:m8a5a3a p88:meec7a2 p89:mf0cdac p90:mf0cdac p91:mf0cdac p92:meec7a2 p93:ma8704a p94:m74492f p95:mf2d2b4 p96:mf2d2b4/mf2d2b4/mf2d2b4 p97:mf2d2b4/mf0cdac/mf0cdac p98:mf2d2b4/mf2d2b4/meec7a2 p99:meec7a2/meec7a2/meec7a2 p100:mf0cdac/mf0cdac/meec7a2 p101:meec7a2/mdda97c/md49a6a p102:m8a5a3a/me0b088/ma8704a p103:mf0cdac/mf0cdac/mf0cdac p104:ff6dcc6/meec7a2/mf2d2b4 p105:mf0cdac/mf2d2b4/mf2d2b4 p106:meec7a2/meec7a2 p107:meec7a2/mf0cdac p108:fe0b088 p109:feec7a2 p110:ff2d2b4 p111:ff2d2b4 p112:ff6dcc6 p113:ff0cdac p114:ff2d2b4 p115:ff6dcc6 p116:feec7a2 p117:fa8704a p118:ff0cdac p119:mf0cdac p120:mf2d2b4 p121:m74492f p122:meec7a2 p123:m8a5a3a p124:m74492f p125:meec7a2/mf2d2b4/mf0cdac p126:mf2d2b4/ma8704a/mf0cdac p127:mf0cdac/mf0cdac/meec7a2 p128:ff0cdac/ff2d2b4/feec7a2 p129:mf2d2b4/mf2d2b4 p130:mf0cdac p131:feec7a2 p132:feec7a2 p133:ff2d2b4 p134:fb9805a p135:ff6dcc6/ff2d2b4/mf0cdac p136:ff6dcc6 p137:fb9805a p138:ff6dcc6 p139:mf2d2b4 p140:meec7a2 p141:mf2d2b4 p142:mf0cdac p143:mf0cdac p144:mf2d2b4 p145:m74492f p146:mdda97c p147:mdda97c p148:mf2d2b4/mf0cdac/meec7a2 p149:mf2d2b4/mf0cdac/meec7a2 p150:mf2d2b4/mf0cdac p151:meec7a2/mf2d2b4/mf2d2b4 p152:meec7a2/mf0cdac/mf2d2b4 p153:mf0cdac/mdda97c/m74492f p154:mf2d2b4/mf2d2b4/mf0cdac p155:fa8704a p156:fb9805a p157:ff0cdac p158:fa8704a p159:ff0cdac p160:me0b088 p161:mf2d2b4 p162:mf0cdac p163:mf2d2b4/mf0cdac/meec7a2 p164:mf0cdac/mf2d2b4/mf2d2b4 p165:meec7a2/meec7a2 p166:mf2d2b4 p167:feec7a2 p168:mf2d2b4 p169:ff6dcc6 p170:mf2d2b4 p171:ff0cdac p172:mf0cdac p173:ff2d2b4 p174:fe0b088 p175:ff0cdac p176:meec7a2 p177:feec7a2 p178:meec7a2/meec7a2/mf0cdac p179:ff0cdac p180:mf6dcc6 p181:meec7a2 p182:meec7a2 p183:meec7a2/md49a6a/mf0cdac p184:meec7a2 p185:mf0cdac p186:meec7a2 p187:ff2d2b4 p188:mf0cdac p189:meec7a2 p190:mf0cdac p191:fdda97c p192:meec7a2 p193:fdda97c p194:feec7a2 p195:fe0b088 p196:ff0cdac p197:mf2d2b4/meec7a2 p198:feec7a2 p199:mf2d2b4 p200:f8a5a3a p201:mf0cdac/mf2d2b4/mf2d2b4 p202:mf0cdac p203:meec7a2 p204:mf2d2b4 p205:ff2d2b4 p206:mdda97c p207:mf2d2b4/mf0cdac/meec7a2 p208:fe0b088 p209:ff6dcc6 p210:meec7a2 p211:ff2d2b4 p212:mf2d2b4 p213:ff0cdac p214:meec7a2 p215:ff2d2b4/meec7a2 p216:mf2d2b4 p217:mf0cdac/mf2d2b4/mf0cdac p218:ff2d2b4 p219:fd49a6a p220:ff6dcc6 p221:ff2d2b4 p222:ff2d2b4 p223:f74492f p224:mf2d2b4/mf2d2b4 p225:feec7a2 p226:meec7a2 p227:ff2d2b4 p228:me0b088 p229:ff2d2b4 p230:m74492f p231:ma8704a p232:mf2d2b4/mf2d2b4/meec7a2 p233:mf2d2b4/meec7a2 p234:mf0cdac/mf2d2b4/meec7a2 p235:ff2d2b4 p236:feec7a2 p237:mf2d2b4 p238:ff6dcc6/mf2d2b4/meec7a2 p239:mf2d2b4 p240:mf2d2b4/meec7a2/mf2d2b4 p241:feec7a2 p242:mf0cdac p243:meec7a2/me0b088 p244:ff0cdac p245:mf0cdac/meec7a2/meec7a2 p246:mdda97c p247:ff0cdac p248:mf0cdac p249:ff0cdac p250:meec7a2 p251:meec7a2 p252:meec7a2 p253:mf0cdac p254:meec7a2 p255:ff6dcc6/mf0cdac/meec7a2 p256:mf0cdac p257:feec7a2 p258:ff6dcc6 p259:mf2d2b4/mf2d2b4/meec7a2 p260:mf2d2b4/meec7a2/meec7a2 p261:mf0cdac p262:mf0cdac p263:mf0cdac/mf0cdac/md49a6a p264:feec7a2 p265:ff2d2b4 p266:ff2d2b4/mf0cdac/mf2d2b4 p267:ff6dcc6/mf2d2b4/mf0cdac p268:meec7a2/mf2d2b4/meec7a2 p269:mf2d2b4/meec7a2/meec7a2 p270:feec7a2 p271:feec7a2 p272:mf0cdac p273:meec7a2 p274:meec7a2/meec7a2/mf2d2b4 p275:mf2d2b4 p276:ff2d2b4 p277:ff2d2b4 p278:mf2d2b4 p279:mf0cdac p280:ff0cdac p281:ff0cdac p282:ff2d2b4 p283:meec7a2/mf0cdac/meec7a2 p284:fe0b088 p285:mdda97c p286:ff0cdac p287:mf0cdac p288:mf2d2b4/meec7a2/mf0cdac p289:ff6dcc6 p290:fe0b088 p291:md49a6a p292:md49a6a p293:mb9805a p294:mf2d2b4 p295:mdda97c p296:fe0b088 p297:me0b088 p298:meec7a2 p299:mf0cdac p300:ff0cdac p301:me0b088 p302:fdda97c p303:meec7a2 p304:ff2d2b4 p305:ff2d2b4 p306:mf0cdac p307:ff2d2b4 p308:feec7a2 p309:md49a6a/mdda97c/me0b088 p310:md49a6a/mdda97c/me0b088 p311:mf0cdac p312:me0b088 p313:ff2d2b4 p314:fdda97c p315:mf2d2b4 p316:ff6dcc6/ff6dcc6/ff6dcc6 p317:mf6dcc6/mf6dcc6/mf6dcc6 p318:mf6dcc6/mf6dcc6/mf6dcc6 p319:ff6dcc6/ff6dcc6/ff6dcc6 p320:ff6dcc6 p321:mf6dcc6 p322:ff6dcc6 p323:mf6dcc6 p324:ff6dcc6/ff6dcc6/ff6dcc6 p325:ff6dcc6 p326:mf6dcc6/mf6dcc6 p327:ff6dcc6/ff6dcc6/ff6dcc6 p328:mf6dcc6/mf6dcc6/mf6dcc6 p329:mf6dcc6 p330:fe0b088 p331:m74492f p332:fa8704a p333:f74492f p334:f74492f p335:ff0cdac p336:m74492f p337:ff2d2b4 p338:meec7a2 p339:f8a5a3a p340:mf2d2b4 p341:fe0b088 p342:meec7a2 p343:f74492f p344:mb9805a p345:fa8704a p346:mf0cdac p347:ff0cdac p348:m74492f p349:ff0cdac p350:m8a5a3a p351:meec7a2 p352:mf0cdac p353:ff6dcc6 p354:meec7a2 p355:fb9805a p356:meec7a2 p357:meec7a2/meec7a2/ma8704a p358:ff0cdac/meec7a2 p359:ff0cdac p360:mf2d2b4 p361:f74492f p362:m74492f p363:ff6dcc6 p364:mf2d2b4 p365:fdda97c p366:m74492f p367:feec7a2 p368:mf0cdac p369:feec7a2 p370:mb9805a p371:ff6dcc6 p372:m8a5a3a p373:fa8704a p374:mf2d2b4 p375:fd49a6a p376:mf0cdac p377:fa8704a p378:mf2d2b4 p379:ff6dcc6 p380:mf2d2b4/mf0cdac/mb9805a p381:meec7a2 p382:ff6dcc6 p383:ff6dcc6 p384:meec7a2 p385:feec7a2 p386:meec7a2 p387:f74492f p388:mf0cdac p389:feec7a2 p390:feec7a2 p391:meec7a2 p392:fb9805a p393:mf2d2b4 p394:ff6dcc6 p395:mf2d2b4 p396:ff0cdac p397:f8a5a3a p398:ma8704a p399:meec7a2 p400:feec7a2 p401:fdda97c p402:mf0cdac p403:feec7a2 p404:md49a6a p405:feec7a2 p406:fd49a6a p407:mf0cdac p408:fdda97c p409:meec7a2 p410:feec7a2 p411:mdda97c p412:ff2d2b4 p413:ff2d2b4 p414:mdda97c p415:ff0cdac p416:mf0cdac p417:ff2d2b4 p418:me0b088 p419:mf2d2b4/mf2d2b4/ff2d2b4 p420:mf2d2b4 p421:fd49a6a p422:mf2d2b4 p423:feec7a2 p424:ma8704a p425:ff6dcc6 p426:md49a6a p427:ff6dcc6 p428:mf0cdac p429:feec7a2 p430:mf2d2b4 p431:ff0cdac p432:m8a5a3a p433:ff0cdac p434:mf6dcc6 p435:fa8704a p436:ff2d2b4 p437:me0b088 p438:ff6dcc6 p439:meec7a2 p440:ff0cdac p441:mf0cdac/mf2d2b4/feec7a2 p442:mf2d2b4 p443:ff6dcc6 p444:meec7a2 p445:ff0cdac p446:ff0cdac p447:meec7a2 p448:fb9805a p449:mf0cdac p450:feec7a2 p451:mf0cdac p452:ff2d2b4 p453:mf0cdac p454:feec7a2 p455:mf2d2b4 p456:ff6dcc6 p457:md49a6a p458:ff6dcc6 p459:meec7a2 p460:ff2d2b4 p461:me0b088 p462:ff0cdac p463:me0b088 p464:mdda97c p465:ff2d2b4 p466:mdda97c p467:ff2d2b4 p468:fb9805a p469:ma8704a p470:fdda97c p471:meec7a2 p472:fa8704a p473:ma8704a p474:fd49a6a p475:m8a5a3a p476:fe0b088 p477:me0b088/md49a6a/mdda97c p478:ff2d2b4 p479:mb9805a p480:fb9805a p481:m74492f p482:fa8704a p483:ff6dcc6 p484:mf6dcc6 p485:ff6dcc6/ff6dcc6/ff6dcc6 p486:mf6dcc6 p487:ff6dcc6 p488:mf6dcc6 p489:ff6dcc6/ff6dcc6 p490:ff6dcc6 p491:mf6dcc6 p492:ff6dcc6 p493:mf6dcc6 p494:f74492f p495:m74492f p496:f8a5a3a p497:m8a5a3a p498:f8a5a3a p499:ff0cdac/mf0cdac p500:m74492f p501:mb97a4c p502:m74492f p503:m74492f p504:m74492f p505:m8a5a3a p506:m74492f p507:m74492f p508:m8a5a3a p509:m74492f p510:m8a5a3a p511:m8a5a3a p512:f8a5a3a p513:f8a5a3a p514:fb97a4c p515:fb97a4c p516:f8a5a3a p517:f74492f p518:m8a5a3a p519:m8a5a3a p520:m74492f p521:m8a5a3a p522:m8a5a3a p523:mb97a4c p524:mb97a4c p525:mb97a4c p526:ma8704a p527:mb97a4c p528:mf6dcc6 p529:mf2d2b4 p530:m74492f p531:m74492f p532:m74492f p533:f74492f p534:fb9805a p535:fb97a4c p536:f74492f p537:fb97a4c p538:f8a5a3a p539:fa8704a p540:f74492f p541:fb9805a p542:fb97a4c p543:fb97a4c p544:mb97a4c p545:m8a5a3a p546:fe0a478/me0a478/fe0a478 p547:m8a5a3a p548:f74492f p549:fa8704a p550:me0a478 p551:mf2d2b4 p552:mf2d2b4 p553:ff6dcc6 p554:ff2d2b4 p555:ff2d2b4 p556:ff0cdac p557:mf2d2b4/ff2d2b4/mf2d2b4 p558:mf2d2b4/mf2d2b4/mf2d2b4 p559:mf2d2b4/mf2d2b4/mf2d2b4 p560:mf2d2b4/mf2d2b4/mf2d2b4 p561:mf2d2b4/mf2d2b4/mf2d2b4 p562:mf2d2b4/mf2d2b4/mf2d2b4 p563:mf2d2b4/ff2d2b4/mf2d2b4 p564:mf2d2b4/mf2d2b4/mf2d2b4 p565:mf2d2b4/mf2d2b4/mf2d2b4 p566:mf0cdac/me8b48b/meec7a2 p567:mf2d2b4/mf2d2b4/mf2d2b4 p568:mf0cdac/mf0cdac/me8b48b p569:mf6dcc6/ff2d2b4/mf6dcc6 p570:mf2d2b4/mf2d2b4/mf6dcc6 p571:mf2d2b4/mf6dcc6/mf2d2b4 p572:mf2d2b4/mf6dcc6/mf2d2b4 p573:mf2d2b4/mf2d2b4/mf6dcc6 p574:mf6dcc6/mf2d2b4/mf6dcc6 p575:mf2d2b4/mf2d2b4/mf2d2b4 p576:mf2d2b4/mf6dcc6/mf2d2b4 p577:mf2d2b4/mf2d2b4/mf2d2b4 p578:ff6dcc6/mf2d2b4/ff2d2b4 p579:mf6dcc6/mf2d2b4/mf2d2b4 p580:mf2d2b4 p581:mf2d2b4/ff2d2b4/mf2d2b4 p582:mf2d2b4/mf2d2b4/mf2d2b4 p583:mf2d2b4/ff2d2b4/mf2d2b4 p584:ff2d2b4 p585:ff2d2b4/ff6dcc6/ff6dcc6 p586:ff6dcc6 p587:mf3c9a5 p588:mf6dcc6 p589:mf2d2b4 p590:mf2d2b4 p591:mf2d2b4 p592:ff2d2b4 p593:mf6dcc6 p594:ff2d2b4 p595:ff2d2b4 p596:ff2d2b4 p597:fb97a4c p598:ff2d2b4 p599:ff2d2b4 p600:ff6dcc6 p601:mf2d2b4 p602:ff6dcc6 p603:mf2d2b4 p604:m8a5a3a p605:mf2d2b4 p606:ff6dcc6 p607:mf2d2b4 p608:mf2d2b4 p609:ff6dcc6 p610:ff6dcc6 p611:m74492f p612:f8a5a3a p613:mf2d2b4 p614:mf2d2b4 p615:me8b48b p616:ma8704a/ma8704a/ma8704a p617:mf2d2b4 p618:fb9805a p619:m8a5a3a p620:f74492f p621:mf6dcc6/ff6dcc6/mf2d2b4 p622:mf2d2b4/mf2d2b4/mf2d2b4 p623:mf6dcc6/mf2d2b4/mf2d2b4 p624:mf2d2b4 p625:mf2d2b4 p626:mdda97c/me0b088/mdda97c p627:mf2d2b4 p628:mb9805a p629:ff0cdac p630:ff2d2b4/mf6dcc6/ff6dcc6 p631:ff6dcc6 p632:ff2d2b4 p633:m8a5a3a p634:mf6dcc6 p635:ff6dcc6 p636:ff6dcc6 p637:ff6dcc6 p638:ff2d2b4 p639:mf2d2b4/mf6dcc6/mf2d2b4 p640:mf6dcc6/mf2d2b4/mf6dcc6 p641:ff2d2b4 p642:mb97a4c p643:mf2d2b4 p644:mf2d2b4 p645:m74492f p646:ff2d2b4 p647:mf6dcc6 p648:ff6dcc6/mf2d2b4 p649:me0a478 p650:mf2d2b4/mf2d2b4/mf2d2b4 p651:ff2d2b4 p652:mf2d2b4 p653:fa8704a p654:fa8704a p655:ff6dcc6 p656:mf2d2b4/mf2d2b4/mf2d2b4 p657:mf2d2b4/ff2d2b4/mf2d2b4 p658:mf2d2b4/mf2d2b4/mf2d2b4 p659:mf2d2b4/mf2d2b4/mf2d2b4 p660:mf2d2b4/mf2d2b4 p661:mf2d2b4/mf2d2b4/mf2d2b4 p662:mf2d2b4 p663:mf2d2b4 p664:ff2d2b4 p665:mf2d2b4 p666:mf2d2b4/mf2d2b4/mf2d2b4 p667:mf2d2b4/mf2d2b4/mf2d2b4 p668:ff2d2b4/ff6dcc6/ff6dcc6 p669:ff6dcc6/ff2d2b4/ff2d2b4 p670:fe0a478/fe0a478/fe0a478 p671:mb97a4c p672:m74492f p673:m8a5a3a p674:f74492f p675:mb97a4c p676:mf6dcc6 p677:me0a478 p678:mf2d2b4 p679:mf2d2b4/mf2d2b4/mf2d2b4 p680:mf2d2b4/mf2d2b4 p681:me0a478/me0a478/mdda97c p682:ff2d2b4/mf2d2b4/ff6dcc6 p683:mf2d2b4/ff6dcc6/mf2d2b4 p684:fb9805a p685:mf6dcc6 p686:mf2d2b4/mf2d2b4/mf2d2b4 p687:mf2d2b4/mf2d2b4/mf2d2b4 p688:mf2d2b4/mf2d2b4/mf2d2b4 p689:mf2d2b4/mf2d2b4/mf2d2b4 p690:mf2d2b4/mf2d2b4/mf2d2b4 p691:mf6dcc6/mf2d2b4/mf6dcc6 p692:ff2d2b4/mf2d2b4/ff6dcc6 p693:ff2d2b4/ff2d2b4/ff6dcc6 p694:mf6dcc6/mf2d2b4/mf6dcc6 p695:mf2d2b4/mf2d2b4/mf6dcc6 p696:mf2d2b4/mf2d2b4/mf6dcc6 p697:mf6dcc6 p698:mb97a4c p699:mb9805a p700:mf2d2b4 p701:ff2d2b4 p702:ff6dcc6 p703:mf6dcc6/ff2d2b4/mf2d2b4 p704:mb9805a/ma8704a/mb97a4c p705:mf2d2b4 p706:mf2d2b4/mf2d2b4/mf2d2b4 p707:ff2d2b4 p708:ff6dcc6 p709:mf6dcc6 p710:mf2d2b4/mf2d2b4/mf2d2b4 p711:mf2d2b4/mf6dcc6/mf2d2b4 p712:ff6dcc6 p713:mf2d2b4 p714:mf2d2b4 p715:mf2d2b4/ff2d2b4/mf2d2b4 p716:mf2d2b4/mf2d2b4/mf2d2b4 p717:mf2d2b4/mf2d2b4/mf2d2b4 p718:mf2d2b4/mf6dcc6/mf6dcc6 p719:mf3c9a5 p720:me8b48b p721:mf3c9a5 p722:mf3c9a5 p723:mf3c9a5 p724:mf3c9a5 p725:me0a478 p726:ff3c9a5 p727:ff3c9a5 p728:meec7a2 p729:mf0cdac p730:meec7a2 p731:mf0cdac p732:mf0cdac p733:ff3c9a5 p734:mf3c9a5 p735:mf0cdac p736:mf3c9a5 p737:mf0cdac p738:ff3c9a5 p739:me8b48b/me8b48b/me8b48b p740:mf0cdac/mf0cdac/meec7a2 p741:mf0cdac p742:fe8b48b/mf0cdac/ff0cdac p743:fe8b48b p744:fe8b48b p745:m74492f p746:m74492f p747:mf3c9a5 p748:me0a478/me0a478 p749:ma8704a p750:mf2d2b4 p751:mf2d2b4 p752:mf6dcc6 p753:me8b48b p754:ff6dcc6 p755:ff6dcc6 p756:mf2d2b4 p757:mf2d2b4/mf2d2b4 p758:mf2d2b4 p759:mdda97c p760:mf2d2b4 p761:mf2d2b4 p762:feec7a2 p763:ff2d2b4 p764:fe8b48b p765:mf2d2b4 p766:mf0cdac p767:f74492f p768:ff2d2b4 p769:mf2d2b4 p770:mf2d2b4/mf2d2b4 p771:mf6dcc6 p772:fe0a478 p773:fe0a478 p774:m74492f p775:mf2d2b4 p776:ff6dcc6 p777:mf2d2b4 p778:mf2d2b4 p779:ma8704a/mb9805a/mb97a4c p780:mf6dcc6 p781:mf2d2b4 p782:mf2d2b4 p783:ff2d2b4 p784:ff6dcc6 p785:mf2d2b4 p786:mf2d2b4 p787:mf2d2b4/mf2d2b4/mf2d2b4 p788:mf2d2b4/mf2d2b4/mf2d2b4 p789:mf2d2b4 p790:mf2d2b4/mf2d2b4/mf2d2b4 p791:ff6dcc6 p792:mf6dcc6 p793:fe8b48b p794:me8b48b p795:meec7a2 p796:me8b48b p797:me8b48b p798:fe8b48b p799:meec7a2 p800:ff0cdac/meec7a2 p801:meec7a2/ff3c9a5/meec7a2 p802:meec7a2/mf0cdac/meec7a2 p803:feec7a2 p804:fdda97c p805:mf0cdac/ff0cdac p806:fe8b48b p807:ff0cdac p808:mf0cdac p809:me8b48b p810:meec7a2 p811:mf2d2b4/ff2d2b4/mf6dcc6 p812:ff2d2b4/mf2d2b4/ff2d2b4 p813:mf2d2b4/mf2d2b4/mf2d2b4 p814:mf6dcc6/mf2d2b4/mf6dcc6 p815:mf2d2b4/mf2d2b4/mf6dcc6 p816:mf2d2b4/mf2d2b4/mf6dcc6 p817:ff2d2b4/ff6dcc6 p818:mf2d2b4 p819:mf2d2b4 p820:mf2d2b4 p821:mf6dcc6 p822:mf6dcc6 p823:ff2d2b4 p824:mf2d2b4 p825:mf2d2b4 p826:me0b088 p827:mf2d2b4 p828:ff6dcc6 p829:ff2d2b4 p830:ff2d2b4/mf6dcc6/ff2d2b4 p831:mf6dcc6 p832:mf2d2b4 p833:ff6dcc6 p834:feec7a2/mf3c9a5/ff3c9a5 p835:mb9805a/fb97a4c p836:feec7a2/mf0cdac/feec7a2 p837:m74492f p838:ff2d2b4 p839:ff6dcc6 p840:mf2d2b4 p841:mf3c9a5/meec7a2 p842:mf6dcc6 p843:mf2d2b4/mf2d2b4/mf2d2b4 p844:mf6dcc6 p845:ff2d2b4 p846:mf2d2b4/mf2d2b4 p847:mf2d2b4/mf2d2b4/mf2d2b4 p848:mf2d2b4/mf6dcc6 p849:ff2d2b4 p850:ff6dcc6 p851:mf2d2b4/mf2d2b4 p852:mf6dcc6 p853:mf2d2b4/mf2d2b4 p854:mf2d2b4/mf2d2b4/mf2d2b4 p855:ff2d2b4 p856:mf2d2b4 p857:ff6dcc6 p858:mf2d2b4 p859:ff6dcc6 p860:ff6dcc6/mf6dcc6/ff2d2b4 p861:mf6dcc6 p862:mf2d2b4/mf6dcc6/mf2d2b4 p863:mf2d2b4/mf2d2b4/mf2d2b4 p864:mf2d2b4/mf2d2b4/mf2d2b4 p865:mf2d2b4/mf2d2b4/mf2d2b4 p866:meec7a2 p867:feec7a2 p868:feec7a2 p869:mf0cdac p870:meec7a2 p871:ff3c9a5 p872:me8b48b/mf3c9a5/mf3c9a5 p873:mf0cdac/mf0cdac/meec7a2 p874:ff0cdac p875:fe8b48b p876:feec7a2 p877:feec7a2 p878:mf0cdac/meec7a2/mf0cdac p879:feec7a2 p880:ff3c9a5 p881:mf6dcc6 p882:ff2d2b4/mf2d2b4/ff2d2b4 p883:fa8704a p884:mf0cdac p885:meec7a2 p886:ff2d2b4 p887:mf2d2b4/mf2d2b4/mf6dcc6 p888:me0a478 p889:mf0cdac p890:meec7a2 p891:meec7a2 p892:mf0cdac/meec7a2 p893:ff3c9a5 p894:ff2d2b4 p895:feec7a2 p896:fe8b48b p897:ff2d2b4 p898:ff0cdac p899:mdda97c/mdda97c/me0b088 p900:meec7a2/meec7a2 p901:meec7a2 p902:feec7a2 p903:meec7a2/meec7a2/meec7a2 p904:mf0cdac p905:ff0cdac p906:mf0cdac p907:mf0cdac/ff0cdac p908:ff3c9a5 p909:feec7a2 p910:mf0cdac p911:meec7a2 p912:mf2d2b4/mf2d2b4/mf2d2b4 p913:ff6dcc6 p914:mf2d2b4 p915:mf2d2b4 p916:mf2d2b4 p917:feec7a2 p918:ff6dcc6/mf2d2b4/ff6dcc6 p919:mf2d2b4/mf6dcc6/mf6dcc6 p920:ff6dcc6 p921:mf2d2b4 p922:mf2d2b4 p923:ff6dcc6 p924:me0a478 p925:feec7a2 p926:mf2d2b4 p927:ff3c9a5 p928:fe8b48b p929:mf2d2b4/ff6dcc6/mf2d2b4 p930:mf6dcc6 p931:mf2d2b4/mf6dcc6/mf2d2b4 p932:ff6dcc6/mf2d2b4/ff2d2b4 p933:mf2d2b4 p934:ff6dcc6 p935:ff3c9a5 p936:ff2d2b4 p937:mf0cdac/meec7a2 p938:meec7a2 p939:meec7a2 p940:mf2d2b4/mf2d2b4/mf2d2b4 p941:ff6dcc6 p942:mf2d2b4/mf2d2b4/mf2d2b4 p943:f74492f p944:ff0cdac p945:ff3c9a5 p946:feec7a2 p947:mf0cdac/fe8b48b/meec7a2 p948:feec7a2 p949:ff0cdac p950:meec7a2/meec7a2/mf0cdac p951:ff0cdac p952:mf0cdac p953:me8b48b/mf0cdac/mf0cdac p954:mf2d2b4/mf2d2b4/mf2d2b4 p955:mf6dcc6/mf6dcc6/mf2d2b4 p956:ma8704a p957:me0b088 p958:me0a478 p959:meec7a2 p960:fdda97c p961:me0a478 p962:md49a6a/mdda97c p963:meec7a2 p964:mf0cdac p965:mf0cdac p966:me0a478 p967:me0b088 p968:md49a6a p969:mdda97c p970:mdda97c/mdda97c/me0b088 p971:me0b088 p972:meec7a2/me8b48b/meec7a2 p973:meec7a2 p974:me0a478/me0b088/mdda97c p975:mb9805a p976:mdda97c p977:mb9805a p978:fe8b48b p979:ff0cdac p980:feec7a2 p981:mf0cdac p982:mdda97c p983:meec7a2 p984:mdda97c p985:fa8704a p986:meec7a2 p987:mb97a4c p988:feec7a2 p989:mdda97c/md49a6a/me0b088 p990:mf0cdac p991:mf0cdac p992:mb97a4c/mb97a4c/ma8704a p993:mb9805a/ma8704a p994:meec7a2 p995:md49a6a p996:meec7a2 p997:meec7a2 p998:me0a478 p999:mb97a4c p1000:fe0a478 p1001:feec7a2/feec7a2/feec7a2 p1002:feec7a2/ff0cdac/ff0cdac p1003:ff0cdac/feec7a2/feec7a2 p1004:meec7a2/meec7a2/mf0cdac p1005:meec7a2/mf0cdac/meec7a2 p1006:feec7a2 p1007:mf0cdac p1008:mf0cdac p1009:meec7a2/mf0cdac/mf0cdac p1010:ff0cdac/feec7a2/ff0cdac p1011:mf0cdac/mf0cdac/meec7a2 p1012:feec7a2/feec7a2/feec7a2 p1013:ff0cdac/feec7a2/ff0cdac p1014:ff2d2b4/f74492f/fe0a478 p1015:meec7a2 p1016:meec7a2/meec7a2/mf0cdac p1017:feec7a2 p1018:meec7a2 p1019:mf0cdac/meec7a2/meec7a2 p1020:meec7a2/meec7a2/meec7a2 p1021:meec7a2/meec7a2/mf0cdac p1022:mf0cdac/mf0cdac p1023:feec7a2/ff0cdac/ff0cdac p1024:feec7a2 p1025:ff0cdac/ff0cdac/feec7a2 p1026:meec7a2/meec7a2/meec7a2 p1027:meec7a2 p1028:meec7a2/mf0cdac/mf0cdac p1029:ff0cdac p1030:ff0cdac p1031:f74492f p1032:m74492f p1033:m8a5a3a p1034:m8a5a3a p1035:m74492f p1036:f74492f p1037:m8a5a3a p1038:f74492f p1039:m8a5a3a p1040:m74492f p1041:mf6dcc6/ff2d2b4 p1042:f74492f p1043:ma8704a p1044:f74492f p1045:m74492f p1046:mf3c9a5 p1047:mf2d2b4 p1048:ff6dcc6 p1049:mf2d2b4 p1050:mf6dcc6 p1051:mf6dcc6/ff2d2b4/mf2d2b4 p1052:mf2d2b4/mf2d2b4/mf6dcc6 p1053:ff2d2b4 p1054:mf6dcc6/mf2d2b4/mf2d2b4 p1055:ff6dcc6 p1056:mf2d2b4/mf2d2b4/mf2d2b4 p1057:mb97a4c';
