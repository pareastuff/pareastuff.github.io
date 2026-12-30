/* Μαγειρική με νόημα: γεύση κάθε υλικού, τι δένει με τι, τρόποι */
/* αλμυρό, ξινό, γλυκό, λιπαρό, τραγανό, φρέσκο */
const FLV={};`fil 000100 sol 000200 tun 000100 psr 100200 gar 101000 kal 100000 xta 100000 myd 200000 xte 001100 ast 001100 stk 000200 pai 000300 kot 000100 xoi 200300 luk 200200 kim 100200 avg 000200 fet 310200 gra 200200 mot 100200 krm 010300 ntm 021001 agg 000012 kar 001010 pat 000010 mel 000100 kol 000001 pip 001011 mnt 100000 kre 011010 sko 100000 spa 000001 lah 000021 asp 000011 agk 010001 ptz 002000 mpr 000011 klb 002010 avk 000201 osp 000100 fak 000000 ark 001001 eli 210100 tro 100100 rap 010021 lem 030001 lai 030001 por 021001 syk 002000 ker 022000 fra 012001 mou 022000 mil 012011 sta 012001 rod 022010 ban 003000 krp 002002 ksi 000130 fis 100130 sok 002200 mpi 002120 pag 003200 mel2 003000 zac 003000 kaf 010000 kan 001000 ryz 000000 mak 000000 hyl 000000 pso 100020 fyl 000130 zym 000010 aly 000000 tra 010010 sou 000120 ani 000002 bas 000002 dnd 000001 daf 000001 ant 000001 mpk 000010 bah 000000 fyk 200001 hry 000000 alt 300000 lad 000200 kra 021000 xid 030000 gal 001100 ouz 001001 soy 300000 vou 000300 mou2 120000`.split(' ').forEach((x,i,a)=>{if(i%2===0)FLV[x]=[...a[i+1]].map(Number)});
const FDIM=['Αλμυρό','Ξινό','Γλυκό','Λιπαρό','Τραγανό','Φρέσκο'],FMISS=['αλμυρό','ξινό','γλυκό','λιπαρό','τραγανό','φρέσκο'],
/* ζευγάρια που δένουν και ζευγάρια που μαλώνουν */
PAIR=new Map();{const ad=(t,v)=>t.trim().split('\n').forEach(r=>{const [a,b]=r.split(':');b.trim().split(' ').forEach(x=>PAIR.set([a.trim(),x].sort().join('+'),v))});
ad(`fil:lem lai ani kra eli ntm vou pat asp spa kre alt lad kol avk
sol:lem ani krm avk agg mou2 ptz soy asp mel2 rap sou lai
tun:soy sou avk lai agg eli lem osp fyk mpk
psr:lem ntm sko pso dnd kre xid lad
gar:ntm fet sko ouz lem lai mpk avk mak ryz krp bas vou klb
kal:lem krm sko ntm mpk ryz dnd fak
xta:xid dnd pat osp lad lem kra fak daf
myd:kra sko lem ntm bas ryz fet mpk
xte:vou kar lem mpr xoi ark klb
ast:vou lem mak asp por klb
stk:mnt vou dnd pat kra kre tro mou2 sko gra bah
pai:dnd lem pat krm sko kan mou2 bas syk rod
kot:lem mou2 mel2 mnt dnd krm pat sko por kre klb bah tra
xoi:mil mou2 lah mel2 kre osp avg por syk ban
luk:pip mou2 lah osp por kre pso ntm
kim:ntm kan bas krm mel pat kre kra bah kol
avg:ntm xoi gra asp tro vou fet mnt spa pat pso
fet:ntm mel2 krp agg eli spa syk kol sou mel dnd ptz fyl ksi mpk
gra:syk mil mel2 ksi sta mak mnt pso pat avg
mot:ntm bas lad xoi pso syk
krm:mel2 sko agg ptz ani ksi fra ker bas mou mpk sok mil kaf ban rod
ntm:bas lad sko kre eli dnd mak ryz pso mel mpk alt
agg:ani xid bas alt krm rap
kar:por kan vou ksi mel2 bah kre
pat:dnd vou alt sko krm tro lem mpk
mel:sko sou mel2 bas ntm fet rod
kol:bas ani fet avg lem
pip:fet sko xid lad ryz kre
mnt:vou sko dnd kra tro krm mak ryz bas
kre:vou kra mel2 xid
sko:lad bas lem vou
spa:lem ryz fyl sko fet osp kre ani
lah:xid mil kar lem ptz
asp:lem vou gra avg
agk:lem ani lad pat ark
ptz:ksi por xid krm sko mil
mpr:sko lem gra mpk vou ksi
klb:vou lai mpk alt fet
avk:lai lem alt mpk ntm bas por
osp:kre lem lad sou ntm kar xid bah
fak:xid daf kar kre por
ark:bas vou ani xoi
eli:por lad dnd pso lem
tro:vou gra mak ryz
lem:mel2 fyl bas vou zac mou ani sko
lai:mel2 bas avk ban mpk
por:sok kan ksi zac ani eli
syk:mel2 ksi xoi kra vou
ker:sok krm kan ksi fis
fra:sok krm bas xid mpi zac
mou:sok krm lem mpi zac fis
mil:kan mel2 ksi vou mpi zac
sta:ksi gra mpi
rod:krm fis ksi bas mel spa
ban:sok ksi mel2 mpi pag kaf
krp:bas alt lai fet
ksi:mel2 kan sok fyl kaf zac
fis:fyl mel2 sok krm rod ker
sok:kaf alt kan mpi krm pag mpk vou por lad kra
mpi:krm kaf vou mel2
pag:lad alt mpi mel2 kaf ksi sok
kaf:kan krm gal zac
mak:gra bas sko lad vou mnt ntm
hyl:gra ntm vou kot
ryz:ani lem vou kan gal spa mnt
pso:lad ntm vou mel2 sko gra
fyl:mel2 vou krm kan
tra:fet ntm vou mpk krm
fyk:sou soy ryz lem fil`,1);
ad(`sok:sko kre fil psr eli xid gar kal myd fet lah mou2 kim spa agg avg
pag:sko kre fil psr gar kim luk mou2 xid lah osp mel myd
fil:sok gra kan mpi mel2 kaf pag
sol:gra sok kan pag kaf
gar:sok gra kaf kan pag
kal:gra sok krp pag ban
myd:gra sok ban mpi
stk:fyk ban mpi krp gal
krm:xid soy ouz fyk
gal:lem lai xid ouz kra soy
mpi:sko kre fet soy fyk mou2
kaf:sko fil kre ntm
kan:mou2 soy fyk eli
ker:sko fil soy kre
fra:sko kre soy fil
zac:sko soy eli psr fet
ant:soy mou2
mel2:soy eli myd
ouz:sok kaf stk
ban:sko eli kre ntm
mpk:gal`,-1)}
const pairV=(a,b)=>a===b?0:PAIR.get([a,b].sort().join('+'))||0,PAIRN=[...PAIR.values()].filter(x=>x>0).length,
INM={};`lad:Λάδι:λάδι|vou:Βούτυρο:βούτυρο|lem:Λεμόνι:λεμόνι|alt:Αλάτι:αλάτι|bas:Βασιλικός:βασιλικό|mpk:Μπούκοβο:μπούκοβο|mel2:Μέλι:μέλι|kan:Κανέλα:κανέλα|ani:Άνηθος:άνηθο|dnd:Θυμάρι:θυμάρι|sko:Σκόρδο:σκόρδο|kre:Κρεμμύδι:κρεμμύδι|ntm:Ντομάτα:ντομάτα|fet:Φέτα:φέτα|gra:Γραβιέρα:γραβιέρα|krm:Γιαούρτι:γιαούρτι|ksi:Καρύδια:καρύδια|fis:Φιστίκι:φιστίκι|sou:Σουσάμι:σουσάμι|eli:Ελιές:ελιές|por:Πορτοκάλι:πορτοκάλι|lai:Λάιμ:λάιμ|rod:Ρόδι:ρόδι|mil:Μήλο:μήλο|syk:Σύκα:σύκα|mou:Μούρα:μούρα|fra:Φράουλες:φράουλες|ker:Κεράσια:κεράσια|sok:Σοκολάτα:σοκολάτα|mpi:Μπισκότο:μπισκότο|kaf:Καφές:καφέ|xid:Ξίδι:ξίδι|kra:Κρασί:κρασί|soy:Σόγια:σόγια|ouz:Ούζο:ούζο|mou2:Μουστάρδα:μουστάρδα|avk:Αβοκάντο:αβοκάντο|agg:Αγγούρι:αγγούρι|rap:Ραπανάκι:ραπανάκι|mnt:Μανιτάρια:μανιτάρια|spa:Σπανάκι:σπανάκι|xoi:Απάκι:απάκι|avg:Αβγό:αβγό|ptz:Παντζάρι:παντζάρι|kar:Καρότο:καρότο|asp:Σπαράγγια:σπαράγγια|pip:Πιπεριά:πιπεριά|bah:Μπαχάρια:μπαχάρια|gal:Γάλα:γάλα|zac:Ζάχαρη:ζάχαρη|fyl:Φύλλο:φύλλο|ant:Άνθη:άνθη|ban:Μπανάνα:μπανάνα|pso:Ψωμί:ψωμί|pag:Παγωτό:παγωτό|fil:Ψάρι:ψάρι|sol:Σολομός:σολομό|tun:Τόνος:τόνο|psr:Σαρδέλα:σαρδέλα|gar:Γαρίδες:γαρίδες|kal:Καλαμάρι:καλαμάρι|xta:Χταπόδι:χταπόδι|myd:Μύδια:μύδια|xte:Χτένια:χτένια|ast:Αστακός:αστακό|stk:Μοσχάρι:μοσχάρι|pai:Αρνί:αρνί|kot:Κοτόπουλο:κοτόπουλο|luk:Λουκάνικο:λουκάνικο|kim:Κιμάς:κιμά|mot:Μοτσαρέλα:μοτσαρέλα|pat:Πατάτα:πατάτα|mel:Μελιτζάνα:μελιτζάνα|kol:Κολοκύθι:κολοκύθι|lah:Λάχανο:λάχανο|agk:Αγκινάρα:αγκινάρα|mpr:Μπρόκολο:μπρόκολο|klb:Καλαμπόκι:καλαμπόκι|osp:Ρεβίθια:ρεβίθια|fak:Φακές:φακές|ark:Αρακάς:αρακά|tro:Τρούφα:τρούφα|sta:Σταφύλι:σταφύλι|krp:Καρπούζι:καρπούζι|ryz:Ρύζι:ρύζι|mak:Ζυμαρικά:ζυμαρικά|hyl:Χυλοπίτες:χυλοπίτες|zym:Ζυμάρι:ζυμάρι|aly:Αλεύρι:αλεύρι|tra:Τραχανάς:τραχανά|daf:Δάφνη:δάφνη|fyk:Φύκια:φύκια|hry:Φύλλο χρυσού:χρυσό`.split('|').forEach(x=>{const [k,a,b]=x.split(':');INM[k]=[a,b]});
/* τρόποι: g σχάρα, p τηγάνι, o φούρνος, b κατσαρόλα, r ωμό/κρύο. ύφος, μίνι, λέξη */
const TECH={g:['Σχάρα','Καπνός, γραμμές, δυνατή φωτιά','smoky','p','στη σχάρα'],p:['Τηγάνι','Κρούστα έξω, ζουμί μέσα','classic','t','στο τηγάνι'],o:['Φούρνος','Σιγά και από παντού','hearty','z','στον φούρνο'],b:['Κατσαρόλα','Χαμηλή φωτιά, ζουμί, υπομονή','hearty','s','στην κατσαρόλα'],r:['Ωμό ή κρύο','Κόψιμο, λεμόνι, καμία φωτιά','fresh','c','χωρίς φωτιά']},
TOK={g:'Η σχάρα έδωσε αυτό που δεν δίνει κανένα μπαχάρι.',p:'Η κρούστα από το τηγάνι κράτησε όλο το ζουμί μέσα.',o:'Ο φούρνος το έψησε ίσα από παντού.',b:'Σιγόβρασε, και οι γεύσεις πρόλαβαν να γνωριστούν.',r:'Δεν το πείραξες. Και είχες δίκιο.'},
TNO={g:'Αυτό δεν ήταν για τη σχάρα.',p:'Στο τηγάνι αυτό έχασε το σχήμα του.',o:'Ο φούρνος το στέγνωσε. Δεν το ήθελε.',b:'Το έβρασες. Γιατί το έβρασες;',r:'Αυτό δεν τρώγεται ωμό.'},
TBAD=(d,t)=>{const s=d.c[4]||'',L=(d.c[6]||'').split('|')[1]||'';if(d.tq===t)return 0;if(t==='r')return /(^|,)(kot|xoi|kim|luk|pat|ryz|mak|hyl|osp|fak|zym|aly|tra|avg|pai)(,|$)/.test(L)&&!/^(ic|gl|sl)$/.test(s);if(s==='ic'||s==='gl')return 1;if(s==='so')return t==='g'||t==='p';if(s==='pa')return t==='g'||t==='p';if(/^(pi|ta|ca)$/.test(s))return t!=='o';if(s==='sl')return t==='b';if(s==='sk')return t==='b';return 0};
