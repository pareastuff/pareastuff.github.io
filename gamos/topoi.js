/* Ο Γάμος: μέρη (κτήμα, νησί, χωριό) και δικά σας ζευγάρια. Φορτώνει μετά το logia.js και ορίζει το τελικό GD.set(ζευγάρι, δικοί σας, μέρος). */
(function(){
var D=GD,Z=D.ZE,base=D.set;
/* κ: τι πέφτει στην είσοδο. rain βροχή, wind αέρας, rice ρύζι */
D.PL=[{n:'Κτήμα δίπλα στη θάλασσα',IM:{},k:'rain',th:'art/bg.webp'},
{n:'Νησί με μποφόρ',IM:{bg:'bg_n',bg_ei:'bgei_n'},k:'wind',th:'art/bg_n.webp',
 ei:{t:'Σηκώθηκε μελτέμι!',d:'Οκτώ μποφόρ. Το καράβι με τους μισούς καλεσμένους γύρισε πίσω.',h:'Σύρε το δάχτυλο και κράτα την ομπρέλα πάνω από το ζευγάρι, πριν την πάρει ο αέρας.',lo:'τα πήρε ο αέρας',ok:'έμειναν χτενισμένοι'},
 rx:[['takis','Το μικρόφωνο βουίζει. Αέρας είναι, δεν είμαι εγώ.'],['litsa','Έφυγε το καπέλο μου. Το είδαν στην απέναντι παραλία.'],['manousos','Αυτό το λέτε αέρα; Εμείς έτσι απλώνουμε ρούχα.'],['giagia','Πότε έχει καράβι; Ρωτάω για μια φίλη μου. Εμένα.'],['brian','Πλήρωσα δώδεκα ευρώ για ένα νερό. Το κρατάω για σουβενίρ.'],['soula','Ανέβηκα στον μύλο για φωτογραφία. Γύρισε. Κι εγώ μαζί.'],['papas','Το χταπόδι είναι νηστίσιμο. Βάλτε μου τρία.']]},
{n:'Χωριό με 800 καλεσμένους',IM:{bg:'bg_x',bg_ei:'bgei_x'},k:'rice',th:'art/bg_x.webp',
 ei:{t:'Πετάνε ρύζι με φτυάρι!',d:'Ήρθε όλο το χωριό, και το διπλανό. Κάποιοι έφεραν σακί.',h:'Σύρε το δάχτυλο και κράτα την ομπρέλα πάνω από το ζευγάρι, να μη γεμίσει ρύζι.',lo:'γέμισε ρύζι',ok:'έμειναν χωρίς ρύζι'},
 rx:[['takis','Τους ξέρω όλους εδώ! Εσάς ποιοι είστε;'],['litsa','Οκτακόσιοι καλεσμένοι και κανείς δεν μου είπε τι ωραία που είμαι.'],['manousos','Τελείωσαν τα τραπέζια. Έβαλαν κόσμο στο τρακτέρ.'],['giagia','Αυτός εκεί είναι ξάδερφός σου. Κι αυτός. Κι αυτός. Και ο γάιδαρος.'],['brian','Με ρώτησαν τίνος είμαι. Δεν ήξερα τι να πω.'],['soula','Κόλλησα με το ηχείο του πανηγυριού. Καλύτερη σχέση δεν είχα.'],['papas','Τρεις γάμοι σήμερα. Σε αυτόν έχει το καλύτερο αρνί.']]}];
/* πρόσωπα για δικά σας ζευγάρια: g γυναίκα 1, άντρας 0 */
D.FA={bride:1,groom:0,danai:1,ifig:1,aris:0,orest:0};
/* κλίση ονόματος: ονομαστική, γενική, αιτιατική */
D.decl=function(n,f){n=String(n||'').trim().replace(/\s+/g,' ').slice(0,14);if(n.length>2&&n===n.toUpperCase())n=n[0]+n.slice(1).toLowerCase();n=n?n[0].toUpperCase()+n.slice(1):f?'Νύφη':'Γαμπρός';n=n.replace(/σ$/,'ς');var g=n,a=n;
 if(f){if(/[αηωάήώ]$|ού$|ου$/.test(n))g=n+'ς'}else if(/ος$/.test(n)){g=n.slice(0,-2)+'ου';a=n.slice(0,-1)}else if(/ός$/.test(n)){g=n.slice(0,-2)+'ού';a=n.slice(0,-1)}else if(/[αηεάήέύ]ς$|ους$/.test(n))g=a=n.slice(0,-1);return{n:n,g:g,a:a}};
var R=function(o,L){var s=JSON.stringify(o);L.forEach(function(x){s=s.split(x[0]).join(x[1].replace(/["\\]/g,''))});return JSON.parse(s)},B={};[0,1,2].forEach(function(i){B[i]=Z[i]});
var last='';
D.set=function(c,cz,pl){c=c|0;pl=D.PL[pl]?pl|0:0;var ok=c===3&&cz&&cz.a&&cz.b,key=c+'/'+pl+(ok?JSON.stringify(cz):'');if(key===last)return;last=key;if(c===3&&!ok)c=0;var z,A_=null;
 if(ok){var fa=D.FA[cz.a.f]!==undefined?cz.a.f:'bride',fb=D.FA[cz.b.f]!==undefined?cz.b.f:'groom',ga=D.FA[fa],gb=D.FA[fb],k=ga&&gb?1:!ga&&!gb?2:0,a=D.decl(cz.a.n,ga),b=D.decl(cz.b.n,gb);
  z=k===1?R(B[1],[['της Δανάης','της '+a.g],['της Ιφιγένειας','της '+b.g]]):k===2?R(B[2],[['ο Άρης','ο '+a.n],['Ο Άρης','Ο '+a.n],['του Άρη','του '+a.g],['ον Άρη','ον '+a.a],['Ο Ορέστης','Ο '+b.n]]):R(B[0],[]);
  z.n=a.n+' και '+b.n;z.T=[(ga?'της ':'του ')+a.g,(gb?'της ':'του ')+b.g];z.IM.bride=fa;z.IM.groom=fb;if(!k){/* ο πρώην ταιριάζει σε όποιον κι αν παντρεύεται */z.IM.marios=undefined}delete z.IM.marios_;z.IM.t3='t3_b';A_=[fb,fa];c=k}
 else z=JSON.parse(JSON.stringify(B[c]));
 var P=D.PL[pl];z.IM=Object.assign({},z.IM,P.IM);z.rx=z.rx.concat(P.rx||[]);Z[c]=z;D.cp=-1;base(c);Z[c]=B[c];D.NM=z.n;D.TOP=A_;D.PLN=P.n;D.PK=P.k;
 if(P.ei){var s=D.SC[1];for(var q in P.ei)s[q]=P.ei[q]}
 if(typeof document!=='undefined'){var e=document.documentElement.style,u=function(k){return'url('+new URL('art/'+D.im(k)+'.webp',document.baseURI).href+')'};e.setProperty('--bg',u('bg'));e.setProperty('--bgei',u('bg_ei'))}};
/* η κορυφή της τούρτας: έτοιμη, ή με τα πρόσωπα που διαλέξατε */
D.t3=function(){return'<img src="art/'+D.im('t3')+'.webp" alt="" draggable="false">'+(D.TOP?'<img class="fg1" src="art/'+D.TOP[0]+'_n.webp" alt=""><img class="fg2" src="art/'+D.TOP[1]+'_n.webp" alt="">':'')};
D.AW.diplos=['Διπλός πράκτορας','δούλευε για τους απέναντι και δεν το κατάλαβε κανείς'];
D.set(0);
})();
