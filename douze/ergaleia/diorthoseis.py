"""Διορθώσεις στον κώδικα του παιχνιδιού. Μπαίνουν σε κάθε νέα έκδοση από το prosarmogi.py.
Αν μια νέα έκδοση έχει ήδη αλλάξει το σημείο, βγαίνει προειδοποίηση και θέλει έλεγχο με το χέρι."""
BACK="${hbackB()}"
L=[
# Διοργάνωση: όπου υπάρχει «Εμφάνισε άλλες» υπάρχει και επιστροφή στις προηγούμενες
("κουμπί πίσω","const hmoreOk=d=>","const hbackB=(t='Οι προηγούμενες',c='')=>(S.hs.off[S.hs.at]||0)>0?btn('hback',t,'',c):'';const hmoreOk=d=>"),
("κίνηση πίσω"," hmore(){const h=S.hs,"," hback(){const h=S.hs,d=h.at;h.off={...h.off,[d]:Math.max(0,(h.off[d]||0)-1)};if(!['tik','stage','grm'].includes(d))h.s=null},\n hmore(){const h=S.hs,"),
("πόλεις","+(!h.off.city&&all.length>L.length?btn('hmore','Εμφάνισε άλλες','','wide'):'')","+(!h.off.city&&all.length>L.length?btn('hmore','Εμφάνισε άλλες','','wide'):'')+hbackB('Οι προηγούμενες πόλεις','wide')"),
("επιλογές και χορηγοί","<div class=\"row hrow\">${hmoreOk(d)&&","<div class=\"row hrow\">"+BACK+"${hmoreOk(d)&&"),
("παρουσιαστές","<div class=\"row hrow\">${btn('hmore','Εμφάνισε άλλους')}","<div class=\"row hrow\">${hbackB('Οι προηγούμενοι')}${btn('hmore','Εμφάνισε άλλους')}"),
# οι σελίδες δεν μπερδεύονται: μετά την τελευταία ξαναβγαίνει ακριβώς η πρώτη
("σελίδες","N<=n?0:(o*n)%N;","N<=n?0:(o%Math.ceil(N/n))*n;"),
# Εισιτήρια: ως δύο επιλογές μαζί, με το πολύ μία πολιτική τιμών. Σώζονται σαν "tk0+tk4"
("εισιτήρια, υπότιτλος","t:'Εισιτήρια',P:'TIK'","t:'Εισιτήρια',s:'Μπορείς να διαλέξεις ως δύο. Πολιτική τιμών μόνο μία.',P:'TIK'"),
("εισιτήρια, συνδυασμός","const poolItem=id=>{","""const TKP=['tk0','tk1','tk2','tk3'],tikJ=id=>{const[a,b]=id.split('+').map(poolItem),fx={};for(const o of[a,b])for(const k in o.fx)fx[k]=(fx[k]||0)+o.fx[k]*.8;return{...a,id,t:a.t+' και '+b.t.charAt(0).toLowerCase()+b.t.slice(1),p:a.p+' '+b.p,c:Math.round((a.c+b.c)*100)/100,fx,r:Math.max(a.r,b.r),tg:(a.tg||'')+(b.tg||''),x:String(a.x*b.x/.9)}},tikT=(cur,v)=>{let L=cur?cur.split('+'):[];if(L.includes(v))return L.length>1?L.filter(x=>x!==v).join('+'):cur;if(TKP.includes(v))L=L.filter(x=>!TKP.includes(x));L=[...L.slice(0,1),v];return L.sort().join('+')};
const poolItem=id=>{if(typeof id==='string'&&/^tk\\d\\+/.test(id))return tikJ(id);"""),
("εισιτήρια, ρίσκο άδειων θέσεων","['tk2'].includes(HD('tik'))","(HD('tik')||'').includes('tk2')"),
("εισιτήρια, περσινές επιλογές",".flatMap(h=>h.ids||[])",".flatMap(h=>(h.ids||[]).flatMap(x=>/^tk/.test(x)?x.split('+'):[x]))"),
("εισιτήρια, σημάδι","on=(h.s||HDcur(d))===o.id,","on=d==='tik'?String(h.s||HDcur(d)||'').split('+').includes(o.id):(h.s||HDcur(d))===o.id,"),
("εισιτήρια, πάτημα"," hsel(v){const h=S.hs;h.s=v;"," hsel(v){const h=S.hs;h.s=h.at==='tik'?tikT(h.s||HDcur('tik'),v):v;"),
("εισιτήρια, τι διάλεξες","+hcowNote(d)+`<div class=\"opts hop\"","+hcowNote(d)+(d==='tik'&&s?`<p class=\"note\">Διάλεξες: <strong>${poolItem(s).t}</strong>.${s.includes('+')?'':' Χωράει και δεύτερη.'}</p>`:'')+`<div class=\"opts hop\""),
("εισιτήρια, κουμπί","cta(btn('hok','Κλείσ’ το','','go',s?'':'disabled'))},\n pres()","cta(btn('hok',d==='tik'&&s&&s.includes('+')?'Κλείσε και τις δύο':'Κλείσ’ το','','go',s?'':'disabled'))},\n pres()"),
("εισιτήρια, μένουν όταν πας στις άλλες","(h.off[k]||0)+1};h.s=null}","(h.off[k]||0)+1};if(!['tik','stage','grm'].includes(d))h.s=null}"),
("εισιτήρια, προτίμηση συνεργάτη","d!=='reh'&&s===pickPref(d))","d!=='reh'&&(d==='tik'?s.split('+').includes(pickPref(d)):s===pickPref(d)))"),
# Τρισδιάστατη σκηνή, έξι προτάσεις, προεπιλογή του ειδικού (24/12). Ο υπόλοιπος κώδικας στο skini3d.js
("έξι ανά σελίδα","const HN=d=>d==='osize'?3:5;","const HN=d=>d==='osize'?3:6;"),
("σκηνή, χωρίς τις παλιές θέσεις του green room","function hpool(d){const D=DEC[d];let L=HOST[D.P].slice();","function hpool(d){const D=DEC[d];let L=HOST[D.P].filter(o=>d!=='grm'||!o.old);"),
("σκηνή, θέσεις στα εισιτήρια","(HD('grm')?+poolItem(HD('grm')).x:1)","sK3()"),
("σκηνή, έξοδα","if(h.bal)add(h.bal>0?'Ενισχύσεις':'Περικοπές',h.bal);return L}","sgOut(add);if(h.bal)add(h.bal>0?'Ενισχύσεις':'Περικοπές',h.bal);return L}"),
("σκηνή, βαθμοί","if(h.co)a.h+=.2;if(won('scent'))","sgAx(ad);if(h.co)a.h+=.2;if(won('scent'))"),
("πόσες σελίδες",":hpool(d).length;return n>HN(d)};",":hpool(d).length;return n>HN(d)&&(!paid3(d)||(S.hs.off[d]||0)<pN3(d)-1)};"),
("χρέωση νέων προτάσεων"," hmore(){const h=S.hs,d=h.at,k=d;"," hmore(){const h=S.hs,d=h.at,k=d;if(DEC[d]&&paid3(d)){const c=new3(d),s=sg3();if(c){s.pay=Math.round((s.pay+c)*10)/10;s.n[d]=(h.off[d]||0)+1}}"),
("κουμπί νέων προτάσεων","?btn('hmore','Εμφάνισε άλλες'):''}${btn('hdel','Ανάθεση')}","?btn('hmore',paid3(d)?ml3(d):'Εμφάνισε άλλες','','',paid3(d)&&new3(d)>hFree(d)?'disabled':''):''}${btn('hdel','Ανάθεση')}"),
("προεπιλογή του ειδικού","pf=pickPref(d),h=S.hs,s=h.s||HDcur(d);","pf=pickPref(d),h=S.hs,s=h.s||HDcur(d)||(h.s=pf);"),
("λόγια για τις έξι","${L.length===6?'Αυτές","${d==='vis'||d==='dir'?'Αυτές"),
("έξι με λόγια","['','μία','δύο','τρεις','τέσσερις','πέντε'][L.length]","['','μία','δύο','τρεις','τέσσερις','πέντε','έξι'][L.length]"),
("ο βοηθός μιλά μόνο αν διαφωνεί","'hs'+d);return{only:1,","'hs'+d);if(pkL.slice(0,2).some(x=>x[0].id===pickPref(d)))return null;return{only:1,"),
("λόγια διαφωνίας","${h.two?'Προτείνω ένα από αυτά τα δύο':OPP[S.step]","${S.step==='hs'?(h.two?'Διαφωνώ, θα έβαζα ένα από αυτά':'Διαφωνώ, εγώ θα έβαζα'):h.two?'Προτείνω ένα από αυτά τα δύο':OPP[S.step]"),
("εθνικός τελικός, η σκηνή κάθε εταιρείας","<div class=\"live\">${stageSvg(A5,{bg:o.c.look[0],p:o.c.look[1],s:o.c.look[2],n:0,co:pz('costume','velvet')},{top:140,h:295})}<p class=\"tagk\">${o.c.n}</p></div>","<div class=\"live\">${cv3({...nf3(o.c.id),view:'cam'},780,590,'s3a s3nf')}<p class=\"tagk\">${o.c.n}</p></div><p class=\"fine\">Σχήμα: ${Arena.LAY[nf3(o.c.id).layout].n.toLowerCase()}</p>"),
("διοργάνωση, η αρένα σου","+(h.city?hnote():'')+","+hostC3()+(h.city?hnote():'')+"),
# Διοργάνωση, δεύτερο μέρος (24/12): ο υπόλοιπος κώδικας στα eikones.js και organosi.js
("μόνο διοργανωτής, ροή","const go=(s,o={})=>{stopT();SND.stop();","const go=(s,o={})=>{stopT();SND.stop();if(solo3()){const q=solG(s,o);if(q===1)return;if(q){s=q[0];o=q[1]}}"),
("μόνο διοργανωτής, οθόνη","hopen(g,s,o);return}}S.step=s;","hopen(g,s,o);return}}if(solo3())s=solS(s);S.step=s;"),
("μόνο διοργανωτής, χωρίς φάσεις όσο δουλεύει η αποστολή","function hgate(s){if(!isHost())return 0;","function hgate(s){if(!isHost()||S.hs.auto)return 0;"),
("μόνο διοργανωτής, η αποστολή σταματά στην εβδομάδα","||s==='morning'||s==='brief')break;","||s==='morning'||s==='brief'||s==='week'&&S.hs&&S.hs.auto)break;"),
("μόνο διοργανωτής, ο πρόεδρος κρίνει τη διοργάνωση","S.boss=cl(Math.round(S.boss+d));","S.boss=cl(Math.round(S.boss+(solo3()?0:d)));"),
("μόνο διοργανωτής, χωρίς αναβολή φάσης","can=HDEF[w]&&!(h.def||{})[w];","can=HDEF[w]&&!(h.def||{})[w]&&!solo3();"),
("μόνο διοργανωτής, κουμπί φάσης","w===4?'Στις πρόβες':w===6?","solo3()?(w===4?'Στην εβδομάδα':w===6?'Στο control room':w===5?'Στο control room':w===1?'Στο φθινόπωρο':w===2?'Στον χειμώνα':'Στην άνοιξη'):w===4?'Στις πρόβες':w===6?"),
("μόνο διοργανωτής, λόγια προέδρου","και παράλληλα θα στείλεις και τη δική μας συμμετοχή.","και θα πεις εσύ ποιος αναλαμβάνει τη δική μας συμμετοχή."),
("control room, χωρίς κάτω μενού","['show','vote','win','glory','env'].includes(s)","['show','vote','win','glory','env','ctl'].includes(s)"),
("νέα βήματα, έγιναν;","function hdone(x){const h=S.hs,sn=h.sn||{};","function hdone(x){const h=S.hs,sn=h.sn||{};if(X3[x])return X3[x].done(h);"),
("νέα βήματα, τι αποφάσισα","const hval=d=>{const h=S.hs;","const hval=d=>{const h=S.hs;if(X3[d])return X3[d].val();"),
("νέα βήματα, ανάθεση","function hdeleg(d){const h=S.hs;","function hdeleg(d){const h=S.hs;if(X3[d]){X3[d].del();return 0}"),
("νέα βήματα, ποια αλλάζουν","!['city','deal','ord','reh'].includes(d)","!['city','deal','ord','reh','dg','innr','tour','vir','leg'].includes(d)"),
("κληρονομιά, μετά τον απολογισμό","hsn(v);if(v==='res'){hend();return}hstep()","hsn(v);hstep()"),
("κληρονομιά, η πόλη θυμάται","return L.length?cl((L[L.length-1].g-7.5)*.5,-1.5,1.5):0}","return L.length?cl((L[L.length-1].g-7.5)*.5+(L[L.length-1].lg?.4:0),-1.5,1.5):0}"),
("καινοτομίες, έξοδα","sgOut(add);if(h.bal)add(","sgOut(add);inOut(add);if(h.bal)add("),
("εικόνες σε όλες τις επιλογές","const hprev=(d,o)=>d==='stage'?","const hprev=(d,o)=>!['stage','vid','grm','lkb','lkr'].includes(d)?hpic3(d,o):d==='stage'?"),
("μουσείο, αφίσα και κληρονομιά","το ντοκιμαντέρ</summary>","η αφίσα και το ντοκιμαντέρ</summary>${poMus(x)}"),
("κομφετί στα χρώματα της χρονιάς","['#ffb14d','#ff5a2c','#fff','#d4213a'][i%4]","['var(--h4,#ffb14d)','var(--h5,#ff5a2c)','#fff','var(--h6,#d4213a)'][i%4]"),
("το μήνυμα για το Suno, όχι όταν την επιλογή την έκανε άλλος","S.pick&&S.pick!==pk)suTell()","S.pick&&S.pick!==pk&&!solo3())suTell()"),
("καρτ ποστάλ, νέο σχέδιο","pcSvg=(id,c,cls='smi gri')=>`<svg class","pcSvg=(id,c,cls='smi gri')=>pk3(id,c,cls)||`<svg class"),
("πίνακας, στα χρώματα της σκηνής","b:p.lkb?+p.lkb.slice(2):r[1]}","b:p.lkb?+p.lkb.slice(2):bd3()}"),
("πίνακας, μόνο ο συνδυασμός που διάλεξες","function hpool(d){const D=DEC[d];let L=HOST[D.P].filter(o=>d!=='grm'||!o.old);","function hpool(d){const D=DEC[d];let L=HOST[D.P].filter(o=>(d!=='grm'||!o.old)&&(!o.pal||o.pal===sg3().pal));"),
("πίνακας, πρώτη επιλογή","return d==='grm'?grPool(S2):hwPool(d,S2)}","return d==='grm'?grPool(S2):d==='lkb'?[...S2.filter(o=>o.pal),...S2.filter(o=>!o.pal)]:hwPool(d,S2)}"),
("πίνακας, προεπιλογή","const pickPref=d=>{const L=hopts(d);","const pickPref=d=>{const L=hopts(d);if(d==='lkb')return'bd'+bd3();"),
("γρήγορη χρονιά, νέα βήματα","||q('[data-a=hbal]');if(!b)break;","||q('[data-a=hbal]')||['dg3','inok','inre','infx','tr3','vr3','lg3','hok'].map(k=>q('[data-a='+k+']')).find(Boolean);if(!b)break;"),
("η γνώμη του βοηθού κλείνει με πάτημα οπουδήποτε πάνω της",'aria-label="Κλείσε τη γνώμη">✕</button>','aria-label="Κλείσε τη γνώμη"></button>'),
("εθνικός τελικός, πόσες αιτήσεις έρχονται","S.songs=makeSongs(nfFormat().n*2-(trend()<0?Math.round(nfFormat().n*.2):0),'nf')","S.songs=makeSongs(nfCome(),'nf')"),
("εθνικός τελικός, από 1,5 έως 3 φορές τις θέσεις",'function makeSongs(n,salt){',"/* πόσες αιτήσεις έρχονται στον εθνικό τελικό: από 1,5 έως 3 φορές τις θέσεις, άλλες κάθε χρονιά, λίγο πάνω ή κάτω ανάλογα με τις δύο τελευταίες χρονιές */\nconst nfCome=()=>{const n=nfFormat().n,k=1.5+RND('nfcome',n).next()*1.5+trend()*.3;return Math.max(Math.ceil(n*1.5),Math.min(n*3,Math.round(n*k)))};\nfunction makeSongs(n,salt){"),
]
def fix(js):
    for name,a,b in L:
        if js.count(a)==1:js=js.replace(a,b)
        else:print('ΠΡΟΣΟΧΗ, δεν μπήκε η διόρθωση:',name,js.count(a))
    return js
