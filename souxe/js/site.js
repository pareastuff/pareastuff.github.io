/* Το κομμάτι που δένει το παιχνίδι με το pareastuff.gr. Το βάζει το perasma.py, δεν είναι μέρος του παιχνιδιού. */
(()=>{
const ab='<p class="abt">Παίρνεις στα χέρια σου μια μικρή δισκογραφική και τη φτάνεις ως την κορυφή. Υπογράφεις καλλιτέχνες, παραγγέλνεις τραγούδια, κλείνεις στούντιο, διαλέγεις εξώφυλλα και βιντεοκλίπ. Κάθε εβδομάδα βλέπεις streams, charts και το ταμείο σου. Στήνεις τουρ και βραδιές στα μπουζούκια, κυνηγάς βραβεία και στέλνεις τραγούδι στη Eurovision. Οι αντίπαλοι θέλουν τους σταρ σου και οι σταρ σου θέλουν περισσότερα. Ο χρόνος προχωράει μόνο όταν το πεις εσύ.</p>',
all='<a class="allg" href="../" aria-label="Άλλα παιχνίδια: Σειρά σου!" title="Άλλα παιχνίδια"><img src="all-games.png" alt=""></a>';
const m0=V.menu;V.menu=()=>m0().replace(/<p>Στήσε τη δική σου δισκογραφική εταιρεία\.[^<]*<\/p>/,ab).replace('<div class="menu m9">','<div class="menu m9">'+all);if(m0.ft)V.menu.ft=m0.ft;
const s0=V.set;V.set=()=>s0().replace('<h2>Εταιρείες</h2>','<h2>Το παιχνίδι</h2><button class="b o w" data-shr>Στείλ’ το σε φίλο</button><a class="b o w sxall" href="../">Όλα τα παιχνίδια</a><h2>Εταιρείες</h2>');if(s0.ft)V.set.ft=s0.ft;
const st=document.createElement('style');st.textContent='.menu .allg{position:absolute;left:14px;top:calc(14px + env(safe-area-inset-top));z-index:3;width:50px;height:50px;border:3px solid #1d1033;border-radius:15px;overflow:hidden;box-shadow:0 4px 0 #1d1033}.menu .allg img{width:100%;height:100%;display:block}a.sxall{display:flex;align-items:center;justify-content:center;text-decoration:none;box-sizing:border-box}';document.head.append(st);
if(!S)draw();
})();
