/* Drag Life · οι 8 πόλεις. Τα κείμενα γράφονται μία φορά για την Αθήνα.
   Η loc() αλλάζει ονόματα, μαγαζιά, περιοχές και νόμισμα για την πόλη όπου ζεις.
   Σειρά στις λίστες: ίδια με τα CK_ (άνθρωποι της πόλης), OK_ (οι δικοί σου από την αρχή), PK_ (μέρη). */
const CK_=['Μαντάμ Ζιζέλ','Ζιζέλ','Μάνα Καρμέν','Καρμέν','Ρουμπίνη Παλάς','Ρουμπίνη(?:ς)?','Πάνο(?:ς|υ)?','Σούλα(?:ς)?','Ρένα(?:ς)?','Stefanos K\\.','Stefanos','Μπάμπη(?:ς)?','Λάκη(?:ς)?','Τάσο(?:ς|υ)?','Λάζαρο(?:ς|υ)?','Βλάχο(?:ς|υ)?','Ρόζα Πετραλιά','Μελίνα'];
const OK_=['Λόλα Κρίση','Λόλα(?:ς)?','Βερόνικα Βραδιά','Βερόνικα(?:ς)?','Νταίζη Ντιντί','Νταίζη(?:ς)?','Orion Μπλακ','Orion'];
/* ~ μπροστά: το ελληνικό είναι θηλυκό, το νέο γίνεται ουδέτερο, άρα αλλάζει και το άρθρο */
const PK_=['Υπ[όο]γε[ίι]ο(?:υ)?(?! στην)','Mantam','Orfeas','Megaro','~Πούδρα','Θέατρο Αυλαία','~Αυλαία','Άλσος Κυψέλης','Άλσος','Το Τόπι','Τόπι','Lace & Order','Lace &amp; Order','Στούντιο Φλας','Aegis Bank','Aegis','Ο Τυλιχτός','Τυλιχτό(?:ς)?','Ταβέρνα Ο Βλάσης','Ξενοδοχείο Κέκροψ','~Κυψέλη(?:ς)?','Γκάζι','Κολωνάκι','~Πλάκα(?:ς)?','Κουκάκι','Σύνταγμα','~Ομόνοια(?:ς)?','~Πατησίων','~Αχαρνών','~Ακρόπολη(?:ς)?','Λυκαβηττό','~Πάρνηθα(?:ς)?','~Βάρκιζα(?:ς)?','~Θεσσαλονίκη(?:ς)?','~Πάτρα(?:ς)?','~Λαμία(?:ς)?','Καλάβρυτα','~Σύρο','~Μαλακάσα','σουβλάκι','μπουγάτσες','εύζωνοι','Haus of Zizel','Haus of Palace'];
/* k: [χώρα, πόλη ονομαστική, γενική, άρθρο, νόμισμα, πολλαπλασιαστής, σημαία, περιγραφή] */
const CY={
 gr:{l:['Ελλάδα','Αθήνα','Αθήνας','η','€',1],s:'Μπαλκόνια, νεοκλασικά και η Λόλα στο ισόγειο',bq:'Κλήση στους δικούς σου'},
 us:{l:['ΗΠΑ','Νέα Υόρκη','Νέας Υόρκης','η','$',1],s:'Σκάλες κινδύνου, κίτρινα ταξί, όλα ανοιχτά στις τέσσερις',
  c:'Madame Giselle|Giselle|Mother Carmen|Carmen|Ruby Palace|Ruby|Sal|Darlene|Rhonda|Stephan K.|Stephan|Manny|Vinny|Mr. Costa|Lazarus|Goldberg|Rosa Pizzazz|Melanie',
  o:'Dolly Crisis|Dolly|Veronica Knight|Veronica|Daisy Dee|Daisy|Onyx Black|Onyx',
  p:'The Cellar|Glitterbox|Marquee|Grand Palace|Powder Room|Broadhurst Stage|Broadhurst Stage|Bushwick Park|πάρκο|Fabric Row|Fabric Row|Lace & Order|Lace &amp; Order|Flash Studio|Liberty Bank|Liberty|Ο Pizza Joey|Pizza Joey|Diner Betty’s|Hotel Lexington|Bushwick|Hell’s Kitchen|SoHo|Brooklyn Heights|Harlem|Times Square|Union Square|Broadway|Bowery|Empire State|High Line|Catskills|Coney Island|Boston|Philly|New Jersey|Hamptons|Fire Island|Woodstock|pizza slice|cannoli|μπάτσοι του πάρκου|Haus of Giselle|Haus of Ruby'},
 uk:{l:['Βρετανία','Λονδίνο','Λονδίνου','το','£',1],s:'Τούβλο, βροχή και το πιο κοφτερό χιούμορ',
  c:'Dame Gisela|Gisela|Mother Cordelia|Cordelia|Ruby Palace|Ruby|Terry|Sharon|Maureen|Stefan K.|Stefan|Nigel|Barry|Mr. Pemberton|Alfie|Whitmore|Rosie Riot|Imogen',
  o:'Dottie Drama|Dottie|Verity Vane|Verity|Daisy Doolittle|Daisy|Raven Black|Raven',
  p:'The Vault|Sequin|Alhambra|The Regent|Powder & Port|Curtain Theatre|Curtain Theatre|Dalston Gardens|πάρκο|The Haberdashery|Haberdashery|Lace & Order|Lace &amp; Order|Flash Studio|Crown Bank|Crown|Ο Chip King|Chip King|Pub The Red Lion|The Albion Hotel|Dalston|Soho|Mayfair|Notting Hill|Camden|Trafalgar Square|Piccadilly|Oxford Street|Brick Lane|Big Ben|Primrose Hill|Lake District|Brighton|Manchester|Blackpool|Milton Keynes|Cotswolds|Isle of Wight|Glastonbury|fish and chips|scones|φρουροί με τα γούνινα καπέλα|Haus of Gisela|Haus of Ruby'},
 ca:{l:['Καναδάς','Τορόντο','Τορόντο','το','C$',1],s:'Γυάλινοι πύργοι, σφένδαμοι, ευγένεια με δόντια',
  c:'Madame Giselle|Giselle|Mama Colette|Colette|Ruby Maple|Ruby|Doug|Shauna|Renée|Étienne K.|Étienne|Gordie|Wayne|Mr. Singh|Lazare|MacLeod|Rosa Rush|Mélanie',
  o:'Molly Crisis|Molly|Vivienne Frost|Vivienne|Daisy Dew|Daisy|Orca Black|Orca',
  p:'The Boiler Room|Loonie Bin|Northern Lights|The Dominion|Powder Snow|Aurora Theatre|Aurora Theatre|Riverdale Park|πάρκο|Bolt & Thread|Bolt & Thread|Lace & Order|Lace &amp; Order|Flash Studio|Maple Bank|Maple|Ο Poutine Pete|Poutine Pete|Chez Mabel|Hotel Queen West|Kensington|Church Street|Yorkville|Cabbagetown|Leslieville|Dundas Square|Union Station|Yonge Street|Spadina|CN Tower|Casa Loma|Algonquin Park|Sugar Beach|Montréal|Ottawa|Hamilton|Banff|Prince Edward Island|Muskoka|πουτίν|butter tarts|έφιπποι αστυνομικοί|Haus of Giselle|Haus of Maple'},
 es:{l:['Ισπανία','Μαδρίτη','Μαδρίτης','η','€',1],s:'Βραδινό στις έντεκα, show στις τρεις, βεντάλιες παντού',
  c:'Doña Gisela|Gisela|Madre Carmen|Carmen|Rubí Palacios|Rubí|Paco|Conchi|Renata|Esteban K.|Esteban|Manolo|Lucho|Don Tomás|Lázaro|Villaverde|Rosa Pasión|Melisa',
  o:'Lolita Crisis|Lolita|Verónica Noche|Verónica|Dalia Dulce|Dalia|Onix Negro|Onix',
  p:'El Sótano|Purpurina|Alcázar|Gran Teatro|Polvos|Teatro Telón|Teatro Telón|Parque del Barrio|πάρκο|La Tela|Tela|Peluca & Orden|Peluca &amp; Orden|Estudio Flash|Banco del Sol|Sol|Ο Bocata Rey|Bocata Rey|Casa Paquita|Hotel Cibeles|Lavapiés|Chueca|Salamanca|La Latina|Malasaña|Puerta del Sol|Atocha|Gran Vía|Embajadores|Palacio Real|Templo de Debod|Sierra Nevada|Benidorm|Barcelona|Valencia|Albacete|Pirineos|Ibiza|Benicàssim|μποκαδίγιο|τσούρος|ταυρομάχοι εκτός υπηρεσίας|Haus of Gisela|Haus of Palacios'},
 de:{l:['Γερμανία','Βερολίνο','Βερολίνου','το','€',1],s:'Techno, γκράφιτι και κανείς δεν κοιμάται Κυριακή',
  c:'Frau Gisela|Gisela|Mutter Karla|Karla|Rubina Palast|Rubina|Jürgen|Uschi|Renate|Stefan K.|Stefan|Klaus|Detlef|Herr Krause|Lothar|Weber|Rosa Radau|Meike',
  o:'Lotte Krise|Lotte|Veronika Nacht|Veronika|Didi Disko|Didi|Orkus Schwarz|Orkus',
  p:'Der Keller|Glitzer|Metropol|Friedrichspalast Zwei|Puderdose|Theater Vorhang|Theater Vorhang|Kiezpark|πάρκο|Stoffladen|Stoffladen|Perücke & Ordnung|Perücke &amp; Ordnung|Studio Blitz|Spree Bank|Spree|Ο Döner Dieter|Döner Dieter|Kneipe Zum Bären|Hotel Adlon Nebenan|Neukölln|Kreuzberg|Charlottenburg|Prenzlauer Berg|Schöneberg|Alexanderplatz|Kottbusser Tor|Karl-Marx-Allee|Warschauer Straße|Brandenburger Tor|Teufelsberg|Schwarzwald|Wannsee|Hamburg|Köln|Bielefeld|Alpen|Rügen|Fusion Festival|currywurst|pretzel|ελεγκτές του U-Bahn|Haus of Gisela|Haus of Palast'},
 it:{l:['Ιταλία','Μιλάνο','Μιλάνου','το','€',1],s:'Μόδα στο πρωινό, εσπρέσο στο διάλειμμα, δράμα πάντα',
  c:'Madama Gisella|Gisella|Mamma Carmen|Carmen|Rubina Palazzo|Rubina|Gino|Assunta|Renata|Stefano K.|Stefano|Beppe|Luca|Signor Tino|Lazzaro|Bianchi|Rosa Passione|Melania',
  o:'Lella Crisi|Lella|Veronica Sera|Veronica|Dafne Dolce|Dafne|Orione Nero|Orione',
  p:'La Cantina|Brillantina|Orfeo|La Scaletta|Cipria|Teatro Sipario|Teatro Sipario|Parco Navigli|πάρκο|Il Rotolo|Rotolo|Parrucca & Ordine|Parrucca &amp; Ordine|Studio Flash|Banca Lombarda|Lombarda|Ο Panzerotto Pippo|Panzerotto Pippo|Trattoria da Nonna Pina|Hotel Galleria|Navigli|Porta Venezia|Montenapoleone|Brera|Isola|Piazza Duomo|Stazione Centrale|Corso Buenos Aires|Via Padova|Duomo|Parco Sempione|Dolomiti|Rimini|Roma|Bologna|Rovigo|Cortina|Capri|Sanremo|panzerotto|cannoli|καραμπινιέροι με στολή παρέλασης|Haus of Gisella|Haus of Palazzo'},
 th:{l:['Ταϊλάνδη','Μπανγκόκ','Μπανγκόκ','η','฿',35],s:'Χρυσοί ναοί, νέον, τουκ τουκ και φαγητό στις πέντε το πρωί',
  c:'Madame Gigi|Gigi|Mae Kamon|Kamon|Ruby Paradise|Ruby|Somchai|Suda|Rin|Sakda K.|Sakda|Boon|Lek|Khun Tan|Lert|Wattana|Rosa Rambutan|Malee',
  o:'Lalita Crisis|Lalita|Vanida Night|Vanida|Dao Dee|Dao|Onyx Rahu|Onyx',
  p:'Neon Basement|Orchid|Siam Star|Golden Lotus|Powder Lotus|Curtain Theatre|Curtain Theatre|Lumphini Garden|πάρκο|Silk House|Silk House|Lace & Orchid|Lace &amp; Orchid|Flash Studio|Lotus Bank|Lotus|Ο Pad Thai Pop|Pad Thai Pop|Auntie Noi’s Kitchen|Hotel Riverside|Ari|Silom|Thonglor|Old Town|Ekkamai|Siam Square|Khao San|Sukhumvit|Yaowarat|Wat Arun|Golden Mount|Khao Yai|Pattaya|Chiang Mai|Phuket|Hua Hin|Chiang Rai|Koh Samui|Koh Phangan|pad thai|mango sticky rice|φύλακες του ναού|Haus of Gigi|Haus of Paradise'}};
const CKEYS=Object.keys(CY),cy=()=>CY[(L&&L.c)||'gr'];
/* επιγραφές στον χάρτη και οικογένεια κτιρίων */
const SGN={us:'DARLENE|RHONDA|FABRIC|LACE|FLASH|No 13|CARMEN|LIBERTY|STEPHAN|GOLDBERG|ARCADE|POWDER|GLITTER|CELLAR|PIZZA|MARQUEE|PALACE|STAGE',uk:'SHARON|MAUREEN|THREAD|LACE|FLASH|SIZE 12|CORDELIA|CROWN|STEFAN|WHITMORE|ARCADE|POWDER|SEQUIN|VAULT|CHIPS|ALHAMBRA|REGENT|CURTAIN',ca:'SHAUNA|RENÉE|BOLT|LACE|FLASH|SIZE 12|COLETTE|MAPLE|ÉTIENNE|MACLEOD|ARCADE|SNOW|LOONIE|BOILER|POUTINE|LIGHTS|DOMINION|AURORA',es:'CONCHI|RENATA|LA TELA|PELUCA|FLASH|No 46|CARMEN|SOL|ESTEBAN|VERDE|GALERÍA|POLVOS|PURPURINA|SÓTANO|BOCATA|ALCÁZAR|TEATRO|TELÓN',de:'USCHI|RENATE|STOFF|PERÜCKE|BLITZ|Nr 46|KARLA|SPREE|STEFAN|WEBER|PASSAGE|PUDER|GLITZER|KELLER|DÖNER|METROPOL|PALAST|VORHANG',it:'ASSUNTA|RENATA|ROTOLO|PARRUCCA|FLASH|No 46|CARMEN|LOMBARDA|STEFANO|BIANCHI|GALLERIA|CIPRIA|BRILLA|CANTINA|PIPPO|ORFEO|SCALETTA|SIPARIO',th:'SUDA|RIN|SILK|ORCHID|FLASH|No 46|KAMON|LOTUS|SAKDA|WATTANA|MARKET|POWDER|ORCHID|NEON|PAD THAI|SIAM|LOTUS|CURTAIN'};
const SG0=['SOULA','ΡΕΝΑ','ΤΟ ΤΟΠΙ','LACE','ΦΛΑΣ','Νο 46','ΚΑΡΜΕΝ','AEGIS','STEFANOS','ΒΛΑΧΟΣ','ΣΤΟΑ','ΠΟΥΔΡΑ','MANTAM','ΥΠΟΓΕΙΟ','ΤΥΛΙΧΤΟΣ','ORFEAS','MEGARO','THEATRO'];
/* μετατροπή κειμένου */
const LOCC={};let locKey='';let locR=null,locM=null;
const ART={'στην':'στο','στη':'στο','την':'το','τη':'το','της':'του','η':'το','Η':'Το','Στην':'Στο','Στη':'Στο','Την':'Το','Τη':'Το','Της':'Του'};
const locMake=(c,o)=>{const k=c+o;if(LOCC[k])return LOCC[k];const T=[],add=(keys,vals)=>keys.forEach((s,i)=>T.push([s.replace(/^~/,''),vals[i],s[0]==='~']));
 if(c!=='gr'){add(CK_,CY[c].c.split('|'));add(PK_,CY[c].p.split('|'))}if(o!=='gr')add(OK_,CY[o].o.split('|'));
 if(!T.length&&c==='gr')return LOCC[k]={r:null};
 const B='(^|[^Α-ΩΆ-Ώα-ωά-ώA-Za-z])',E='(?![Α-ΩΆ-Ώα-ωά-ώA-Za-z])';let src;try{T.sort((x,y)=>y[0].length-x[0].length);src=T.map(t=>'('+t[0]+')').join('|')}catch(e){}
 return LOCC[k]={r:new RegExp(B+'(?:(στην|στη|την|τη|της|η|Η|Στην|Στη|Την|Τη|Της) )?(?:'+src+')'+E,'g'),T,l:CY[c].l,c}};
const loc=h=>{if(typeof h!=='string'||!L)return h;const M=locMake(L.c||'gr',L.org||'gr');if(!M.r)return h;
 h=h.replace(M.r,function(m,p,a){for(let i=0;i<M.T.length;i++)if(arguments[i+3]!==undefined){const t=M.T[i],n=t[1];return p+(a?(t[2]?ART[a]||a:a)+' ':'')+n}return m});
 if(M.c!=='gr'){const[,n,g,ar,cur,mul]=M.l,f=ar==='η';h=h.replace(/(^|[^Α-ΩΆ-Ώα-ωά-ώ])(?:(στην|την|της|η|Η|Στην|Την) )?Αθήνα(ς)?(?![α-ωά-ώ])/g,(m,p,a,s)=>{const w=s?g:n;if(!a)return p+w;if(f){const soft=!/^[αάεέηήιίοόυύωώκπτξψΑΆΕΈΗΉΙΊΟΌΥΎΩΏΚΠΤΞΨ]/.test(w)&&!/^Μπ/.test(w);return p+({'στην':soft?'στη':'στην','την':soft?'τη':'την','Στην':soft?'Στη':'Στην','Την':soft?'Τη':'Την'}[a]||a)+' '+w}return p+ART[a]+' '+w});
  if(cur!=='€')h=h.replace(/([+\-−]?)(\d[\d.]*)€/g,(m,s,v)=>s+(cur==='฿'?(parseInt(v.replace(/\./g,''))*mul).toLocaleString('el-GR')+'฿':cur+v))}
 return h};
/* όνομα που δεν πρέπει να μεταφραστεί */
const nl_=t=>t.replace(/Αθήνα/g,'Αθή\u200Bνα').replace(/Λόλα/g,'Λό\u200Bλα');
/* ποια πόλη: αλλάζει queens και χάρτη */
const setCity=()=>{const c=(L&&L.c)||'gr';if(SIS.c!==c){SIS.length=0;SISC[c].forEach(s=>SIS.push(s));SIS.c=c}CITY.set(c)};
const mv8=l=>{if(!l.c)l.c='gr';if(!l.org)l.org=l.c};

if(typeof window!=='undefined')window.L4=()=>L&&L.c;
