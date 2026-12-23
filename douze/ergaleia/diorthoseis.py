"""Διορθώσεις στον κώδικα του παιχνιδιού. Μπαίνουν σε κάθε νέα έκδοση από το prosarmogi.py.
Αν μια νέα έκδοση έχει ήδη αλλάξει το σημείο, βγαίνει προειδοποίηση και θέλει έλεγχο με το χέρι."""
BACK="${hbackB()}"
L=[
# Διοργάνωση: όπου υπάρχει «Εμφάνισε άλλες» υπάρχει και επιστροφή στις προηγούμενες
("κουμπί πίσω","const hmoreOk=d=>","const hbackB=(t='Οι προηγούμενες',c='')=>(S.hs.off[S.hs.at]||0)>0?btn('hback',t,'',c):'';const hmoreOk=d=>"),
("κίνηση πίσω"," hmore(){const h=S.hs,"," hback(){const h=S.hs,d=h.at;h.off={...h.off,[d]:Math.max(0,(h.off[d]||0)-1)};if(d!=='tik')h.s=null},\n hmore(){const h=S.hs,"),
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
("εισιτήρια, μένουν όταν πας στις άλλες","(h.off[k]||0)+1};h.s=null}","(h.off[k]||0)+1};if(d!=='tik')h.s=null}"),
("εισιτήρια, προτίμηση συνεργάτη","d!=='reh'&&s===pickPref(d))","d!=='reh'&&(d==='tik'?s.split('+').includes(pickPref(d)):s===pickPref(d)))"),
]
def fix(js):
    for name,a,b in L:
        if js.count(a)==1:js=js.replace(a,b)
        else:print('ΠΡΟΣΟΧΗ, δεν μπήκε η διόρθωση:',name,js.count(a))
    return js
