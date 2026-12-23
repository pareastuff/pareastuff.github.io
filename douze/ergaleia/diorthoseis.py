"""Διορθώσεις στον κώδικα του παιχνιδιού. Μπαίνουν σε κάθε νέα έκδοση από το prosarmogi.py.
Αν μια νέα έκδοση έχει ήδη αλλάξει το σημείο, βγαίνει προειδοποίηση και θέλει έλεγχο με το χέρι."""
BACK="${hbackB()}"
L=[
# Διοργάνωση: όπου υπάρχει «Εμφάνισε άλλες» υπάρχει και επιστροφή στις προηγούμενες
("κουμπί πίσω","const hmoreOk=d=>","const hbackB=(t='Οι προηγούμενες',c='')=>(S.hs.off[S.hs.at]||0)>0?btn('hback',t,'',c):'';const hmoreOk=d=>"),
("κίνηση πίσω"," hmore(){const h=S.hs,"," hback(){const h=S.hs,d=h.at;h.off={...h.off,[d]:Math.max(0,(h.off[d]||0)-1)};h.s=null},\n hmore(){const h=S.hs,"),
("πόλεις","+(!h.off.city&&all.length>L.length?btn('hmore','Εμφάνισε άλλες','','wide'):'')","+(!h.off.city&&all.length>L.length?btn('hmore','Εμφάνισε άλλες','','wide'):'')+hbackB('Οι προηγούμενες πόλεις','wide')"),
("επιλογές και χορηγοί","<div class=\"row hrow\">${hmoreOk(d)&&","<div class=\"row hrow\">"+BACK+"${hmoreOk(d)&&"),
("παρουσιαστές","<div class=\"row hrow\">${btn('hmore','Εμφάνισε άλλους')}","<div class=\"row hrow\">${hbackB('Οι προηγούμενοι')}${btn('hmore','Εμφάνισε άλλους')}"),
# οι σελίδες δεν μπερδεύονται: μετά την τελευταία ξαναβγαίνει ακριβώς η πρώτη
("σελίδες","N<=n?0:(o*n)%N;","N<=n?0:(o%Math.ceil(N/n))*n;"),
]
def fix(js):
    for name,a,b in L:
        if js.count(a)==1:js=js.replace(a,b)
        else:print('ΠΡΟΣΟΧΗ, δεν μπήκε η διόρθωση:',name,js.count(a))
    return js
