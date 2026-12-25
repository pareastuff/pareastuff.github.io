/* ---------- ΣΤΙΛ ΑΝΑ ΚΑΛΛΙΤΕΧΝΗ (24/12). SG6[όνομα]=[ρούχο υπογραφή, της πάνε και, κατηγορίες όταν είναι αντίπαλος]. Ισχύει όταν S.nk ---------- */
const SG6=Object.fromEntries(`VERA KANE|hrom|pago komi|
LIVIA CORVO|pagi|kokk rodo|
SOLÈNE NOIR|rodo||
JOVANA KRIN|flog|kokk|
ZLATA VIR|robo|hrom|
ERISA DEA|amos|kros kyma|
RUBY SAINT|hrys|asim pagi|
Ελένη Φοντάνα|komi|zone kros|cat pop
Marina|bala|plek|par pop
Άννα Λίσσα|asim|hrys|tent tapl
Κατερίνα Λιάκου|kyma|plek kokk|tent pop
Δέσποινα Βανδώρου|kros|hrys asim|tent tapl
Ταμάρα|latex|robo hrom|pop cat
Klara|lila|pago|tapl
ADRIAN VALE|diaf|skon roba|
STELLAN FROST|pagm|leuk|
KAI MERCER|dikt|perl|
KACPER WOLF|kors|perl|
LUKA MAREN|frin|diaf|
MILAN ROTH|lour|form|
LEON ARIS|vinl|tira roba|
Σάκης Ρούπας|leuk|perl form|kos pop
Κωνσταντίνος Αργυρίου|lamp|leuk|kos
Toquero|pouf|vinl|urb y2k`.split('\n').map(l=>{const f=l.split('|');return[f[0],[f[1],f[2].split(' ').filter(Boolean),f[3].split(' ').filter(Boolean)]]}));
const sgi6=a=>{const s=S&&S.nk&&SG6[a.name],x=s&&W8['w8hm'+s[0]];return x&&x.g===g8(a)?x.id:null},als6=a=>S&&S.nk&&SG6[a.name]?SG6[a.name][1].map(k=>'w8hm'+k):[];
const ord6=(x,a)=>x.id===sgi6(a)?9:lk6(x,a)?-1:als6(a).includes(x.id)?2:x.hm?1:0;
/* κλειδωμένα «Σκηνικά»: ανοίγουν για τους ξεχωριστούς, και για όποιον έφερε δεκάδα στον τελικό */
const opn6=a=>!S||!S.nk||oS()||!!SG6[a.name]||his6(art(a.id)).some(z=>z[2]<=10&&!z[3]),lk6=(it,a=me())=>!!it.hm&&!opn6(a);
/* ρούχο υπογραφή στις πέντε προτάσεις, στη θέση «Η αγαπημένη της ομάδας» */
const sgf6=(L,a)=>{const id=sgi6(a);if(!id||L.includes(id))return L;const q=L.slice();q[4]=id;return q};
/* αντίπαλοι: κοντά στον χαρακτήρα τους και πιο απλά. «Σκηνικό» φορούν ως δύο σταρ */
const map6=(a,co)=>{const g=look(a,0).g,s=SG6[a.name],n=N6N[a.name];if(S.n6y&&S.n6y.y===S.year&&(S.n6y.sk||[]).includes(a.name)){const x=s&&W8['w8hm'+s[0]];if(x&&x.g===g)return x}const C=n?n.w6:s&&s[2].length?s[2]:a.k31?w31(a):({gown:['tapl'],cape:['tapl','kos'],armor:['cat','rok']}[co.v]||MV8[co.v]||MV8.suit).filter(c=>c!=='tol'),L0=pool8(g).filter(x=>C.includes(x.cat)&&!x.hm&&!x.sp),L=L0.filter(x=>n||s||x.c<15),Q=L.length?L:L0.length?L0:pool8(g).filter(x=>!x.hm&&!x.sp);return Q[E.hash(a.name+co.id+S.year)%Q.length]};
