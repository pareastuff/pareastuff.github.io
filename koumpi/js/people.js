/* Από γραμμένες γραμμές σε πρόσωπα με αριθμούς. Οι αριθμοί δεν κοιτούν ποτέ ηλικία, φύλο ή εμφάνιση. */
(function(){
const K = globalThis.K = globalThis.K || {};
const clamp=K.clamp, h=K.h01;
K.GENRES={pop:'Ποπ',bal:'Μπαλάντα',rock:'Ροκ',lai:'Λαϊκό',ent:'Έντεχνο',hip:'Hip hop',trap:'Trap',ele:'Ηλεκτρονικά',soul:'Σόουλ και φανκ',jazz:'Τζαζ',par:'Παραδοσιακό',nis:'Νησιώτικο',mus:'Μιούζικαλ',lyr:'Λυρικό',duo:'Ντουέτα'};
K.NEAR={pop:['ele','bal','soul','nis'],bal:['pop','ent','mus','soul','duo','lai'],rock:['soul','ent','ele'],lai:['nis','par','bal','ent'],ent:['bal','par','jazz','lai'],hip:['trap','soul','ele'],trap:['hip','ele','pop'],ele:['pop','trap','rock'],soul:['jazz','pop','rock','bal'],jazz:['soul','ent','mus'],par:['nis','lai','ent','lyr'],nis:['par','lai','pop'],mus:['bal','lyr','pop','jazz','duo'],lyr:['mus','par','bal'],duo:['bal','pop','mus']};
K.TIMBRE={r:'βραχνή',c:'καθαρή',w:'ζεστή',m:'μεταλλική',a:'αέρινη',d:'σκοτεινή',s:'γλυκιά',l:'λυρική',b:'σπασμένη',e:'γήινη'};
K.STAT={tech:'τεχνική',emo:'συναίσθημα',stg:'σκηνή',nerv:'νεύρα',power:'δύναμη',agil:'ευελιξία',warm:'ζεστασιά',uniq:'χαρακτήρας',lo:'χαμηλές νότες',hi:'ψηλές νότες'};
/* αδυναμία: ποιο νούμερο χαμηλώνει και τι παθαίνει στη σκηνή */
K.WEAK={
 hi:{n:'παγώνει στα ψηλά',st:'hi',hit:'tech'},
 lo:{n:'χάνεται στις χαμηλές',st:'lo',hit:'tech'},
 mem:{n:'ξεχνάει στίχους',st:'tech',hit:'tech'},
 ner:{n:'τρέμει πριν βγει',st:'nerv',hit:'nerv'},
 cam:{n:'τραγουδάει για τις κάμερες',st:'emo',hit:'emo'},
 loud:{n:'δεν ξέρει να χαμηλώσει',st:'agil',hit:'emo'},
 rhy:{n:'χάνει τον ρυθμό',st:'agil',hit:'tech'},
 stiff:{n:'δεν κουνιέται στη σκηνή',st:'stg',hit:'stg'},
 bre:{n:'κόβεται η ανάσα',st:'power',hit:'tech'},
 late:{n:'βαριέται τις πρόβες',st:'tech',hit:'tech'},
 cold:{n:'δεν δείχνει τι νιώθει',st:'emo',hit:'emo'},
 copy:{n:'μιμείται άλλους',st:'uniq',hit:'emo'}
};
K.WANT={truth:'να πει την αλήθεια',fame:'να γίνει διάσημ[ος|η|ο]',family:'να ακούσουν οι δικοί {tou}',craft:'να μάθει σωστά',free:'να κάνει τα δικά {tou}',chance:'μια δεύτερη ευκαιρία',team:'να ανήκει κάπου',story:'να πει μια ιστορία'};
const TIER=[4,3,4,3,5,2,3,4,3,4,2,3,4,3,5,3,4,3,2,4], BASE={5:77,4:71,3:66,2:61};
K.makeLook=(id,g,age,ov)=>K.lookOf({id,g,age,ov});
K.mkStats=function(id,tier,timbre,weak){
  const b=BASE[tier], v=(k,sp)=>Math.round(clamp(b+(h(id,k)*2-1)*(sp||11),20,96));
  const s={tech:v('tech'),emo:v('emo'),stg:v('stg',14),power:v('pow',16),agil:v('agi',15),warm:v('war',17),uniq:v('uni',16),lo:v('lo',20),hi:v('hi',20),nerv:Math.round(28+h(id,'ner')*44),amb:Math.round(30+h(id,'amb')*60)};
  const tb={r:['uniq',8,'agil',-4],c:['tech',4,'uniq',-4],w:['warm',12,'power',-2],m:['power',8,'warm',-8],a:['uniq',5,'power',-10],d:['lo',14,'hi',-8],s:['warm',8,'uniq',-3],l:['hi',14,'agil',-3],b:['emo',5,'tech',-5],e:['power',5,'stg',-2]}[timbre]||[];
  for(let i=0;i<tb.length;i+=2) s[tb[i]]=clamp(s[tb[i]]+tb[i+1],15,97);
  const w=K.WEAK[weak]; if(w){ if(w.st==='nerv') s.nerv=Math.min(92,s.nerv+26); else s[w.st]=Math.max(18,s[w.st]-16); }
  return s;
};
/* γραμμή: όνομα|φύλο|ηλικία|δουλειά|χροιά|είδη|αδυναμία|θέλει|ατάκα|γιατί ήρθε|δεν λέει|εμφάνιση */
K.parsePeople=function(txt,startId){
  const arr=K.lines(txt).map((l,i)=>{
    const f=l.split('|'); let ov={}; if(f[11]) f[11].split(',').forEach(x=>{const [a,b]=x.split('=');ov[a]=/^\d+$/.test(b)?+b:b;});
    return {id:'c'+(startId+i),name:f[0],g:f[1],age:+f[2],job:f[3],timbre:f[4],genres:f[5].split(','),weak:f[6],want:f[7],quote:f[8],why:f[9],secret:f[10],lookOv:ov};
  });
  for(const g of ['m','f','n']) arr.filter(p=>p.g===g).sort((a,b)=>a.age-b.age||(a.id<b.id?-1:1)).forEach((p,i)=>{p.tier=g==='n'?TIER[i%20]:TIER[(i*7+3)%20];});
  arr.forEach(p=>{p.st=K.mkStats(p.id,p.tier,p.timbre,p.weak);p.look=K.makeLook(p.id,p.g,p.age,p.lookOv);});
  /* ίδια κατανομή ικανότητας σε κάθε φύλο: ό,τι κι αν βγάλει η τύχη, οι καμπύλες ταιριάζουν */
  const q=p=>p.st.tech*.34+p.st.emo*.3+p.st.uniq*.14+p.st.stg*.1+p.st.power*.12, all=arr.map(q).sort((a,b)=>a-b);
  for(const g of ['m','f','n']){ const L=arr.filter(p=>p.g===g).sort((a,b)=>q(a)-q(b)); L.forEach((p,i)=>{const x=L.length<20?(L.length>1?i/(L.length-1):.5)*(all.length*.995):(i+.5)/L.length*all.length-.5,lo=Math.max(0,Math.floor(x)),hi=Math.min(all.length-1,lo+1),d=all[lo]+(all[hi]-all[lo])*clamp(x-lo,0,1)-q(p);['tech','emo','uniq','stg','power'].forEach(k=>{p.st[k]=Math.round(clamp(p.st[k]+d,15,97));});}); }
  return arr;
};
K.finishCustom=function(p){ if(!p.st)p.st=K.mkStats(p.id,p.tier||4,p.timbre,p.weak); if(!p.look)p.look=K.makeLook(p.id,p.g,p.age); return p; };
/* τραγούδια: τίτλος|έκταση l m h|δυσκολία|ένταση|διάθεση|θέλει|πόσο γνωστό */
K.parseSongs=function(genre,txt,list){
  K.lines(txt).forEach(l=>{const f=l.split('|');list.push({id:'s'+(list.length+1),title:f[0],genre,range:f[1],diff:+f[2],energy:+f[3],mood:f[4],needs:f[5].split(','),fam:+f[6],duet:genre==='duo'?1:0,peak:Math.floor(h(f[0],'pk')*3)+1});});
};
K.affinity=function(p,genre){ if(p.genres[0]===genre)return 1; if(p.genres.includes(genre))return .86; if(genre==='duo')return .72; if((K.NEAR[genre]||[]).includes(p.genres[0]))return .62; if(p.genres.some(x=>(K.NEAR[genre]||[]).includes(x)))return .52; return .32; };
K.SECT=['κουπλέ','ρεφρέν','γέφυρα','κορύφωση'];
})();
