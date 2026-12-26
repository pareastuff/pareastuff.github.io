/* Ό,τι είναι κοινό με τα άλλα παιχνίδια της σελίδας: αρχική, μενού σε κάθε οθόνη, ρυθμίσεις, καθαρισμός δεδομένων */
(function(){
const K=globalThis.K,{U,esc,on,btn,draw,dlg,icon:ic,closeDlg}=K;let front=1;
const B3='<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><path d="M3 6h18M3 12h18M3 18h18" stroke="currentColor" stroke-width="3" stroke-linecap="round"/></svg>';
const bar=()=>`<a class="allg" href="../" aria-label="Άλλα παιχνίδια: Η Γειτονιά"><img src="all-games.png" alt=""></a><button class="gear" aria-label="Ρυθμίσεις" ${on(()=>K.optsDlg())}>${B3}</button>`;
const logo='<h1 class="logoi"><img src="title.png" alt="Το Κουμπί" width="640" height="275"></h1>';
const noSave=()=>K.memOnly?'<p class="hot">Αυτός ο browser δεν κρατάει αποθηκεύσεις. Πριν κλείσεις, πάρε αντίγραφο από τις «Θέσεις».</p>':'';
U.home=function(){
  U.S=null;const L=U.db.slots.map((s,i)=>[s,i]).filter(x=>x[0]).sort((a,b)=>b[0].when-a[0].when),last=L[0],go=()=>{front=0;U.home();};
  draw(`<div class="home ${front?'fr':''}">${bar()}<div class="cvw">${K.coverSvg()}</div><div class="stk">${logo}${front?`<p class="intr">Κάθεσαι στην καρέκλα του κριτή, με γυρισμένη πλάτη. Ακούς μια φωνή και πρέπει να αποφασίσεις πριν δεις ποιος τραγουδάει. Αν σε πείσει, πατάς το κουμπί. Οι άλλοι κριτές θέλουν τις ίδιες φωνές, οπότε μην αργείς. Μετά φτιάχνεις την ομάδα σου, διαλέγεις τραγούδια, κάνεις πρόβες και παλεύεις κάθε εβδομάδα ως τον μεγάλο τελικό. Αν προτιμάς το μικρόφωνο, παίζεις από την άλλη πλευρά και γίνεσαι εσύ η φωνή που περιμένει να γυρίσουν.</p>${btn('Πάμε!',go,'p w')}${btn('Ρυθμίσεις',()=>K.optsDlg(),'g w')}${noSave()}`
  :`${last?btn('Συνέχεια: '+esc(last[0].label||''),()=>U.load(last[1]),'p w'):''}${btn('Νέα καριέρα',()=>K.newGame(),last?'w':'p w')}<div class="duo">${btn(ic('disc')+' Θέσεις',K.slotsDlg,'')}${btn(ic('album')+' Άλμπουμ',()=>K.albumScreen(false),'')}</div>${btn(ic('plus')+' Δικά μου',()=>K.libScreen(),'w')}${noSave()}`}</div></div>`);
};
/* κουμπί μενού σε κάθε οθόνη, πάνω δεξιά */
const leave=()=>{if(U.S)U.save();closeDlg();front=0;U.home();},games=()=>{if(U.S)U.save();location.replace('../');};
const menu=()=>dlg(`<h3>Μενού</h3><p class="dim sm mt">Το παιχνίδι σώζεται μόνο του. Θα συνεχίσεις από εδώ.</p><div class="stk mt">${btn('Συνέχισε',closeDlg,'p w')}${btn('Αρχική οθόνη',leave,'w')}${btn('Στείλ’ το σε φίλο',()=>SHR(),'w')}${btn('Όλα τα παιχνίδια',games,'w')}${btn('Ρυθμίσεις',()=>K.optsDlg(),'w')}</div>`);
K.site=()=>{const t=document.querySelector('#app .top');if(document.querySelector('#app .home'))return;const h=`<button class="ib mnb" aria-label="Μενού" ${on(menu)}>${B3}</button>`;
  if(!t){const e=document.createElement('div');e.className='top only';e.innerHTML='<span></span>'+h;document.getElementById('app').prepend(e);}else{const r=t.querySelector('.row.nw:last-child');if(r)r.insertAdjacentHTML('beforeend',h);else t.insertAdjacentHTML('beforeend',h);}};
/* ρυθμίσεις: τα κοινά κουμπιά στο τέλος */
const od=K.optsDlg;K.optsDlg=function(){od();const d=document.querySelector('.dlg>div');d.insertAdjacentHTML('beforeend',`<div class="stk mt2">${btn('Στείλ’ το σε φίλο',()=>SHR(),'w')}${btn('Όλα τα παιχνίδια',games,'w')}${btn('Καθαρισμός δεδομένων',wipeQ,'g w')}${btn('Κλείσιμο',closeDlg,'p w')}</div>`);};
const wipeQ=()=>dlg(`<h3>Να ξεκινήσεις από την αρχή;</h3><p class="mt">Θα σβηστούν και οι τρεις θέσεις, το άλμπουμ και όσα πρόσωπα και τραγούδια έφτιαξες. Δεν γυρνάνε πίσω.</p><div class="stk mt">${btn('Σβήσ’ τα όλα',()=>{try{['koumpi_save_v1','koumpi_save_v1_xalasmeno'].forEach(k=>localStorage.removeItem(k));}catch(e){}location.reload();},'k w')}${btn('Άσ’ το',closeDlg,'w')}</div>`);
const md=K.menuDlg;K.menuDlg=()=>{md();const b=document.querySelector('.dlg .stk');b.insertAdjacentHTML('beforeend',btn('Όλα τα παιχνίδια',games,'g w'));};
})();
