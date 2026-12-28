/* Πλατίνα, δόση 9: η νύχτα. Σεζόν, θέσεις, σχήματα, παζάρια.
   Χειμώνας: πρώτη εβδομάδα Οκτωβρίου ως τη Μεγάλη Εβδομάδα. Καλοκαίρι: μετά το Πάσχα ως τέλος Αυγούστου. Τα μπαρ δεν κλείνουν ποτέ.
   S.np[μαγαζί]={k:σεζόν,L:[{a,p,d}],nk:επόμενη,N:[...]} είναι οι ξένοι. Οι δικοί μου μένουν στο S.rz: {a,v,p,n,d,f,y,k,t0,t1}. S.ny[μαγαζί+καλλιτέχνης]=πόσες σεζόν.
   Κέντρο: μία θέση p για κάθε όνομα (0 ως 4), όλες τις βραδιές. Live club: ως δύο ονόματα την ίδια μέρα. Μπαρ: ένα όνομα κάθε μέρα. d: μέρες, 0 Δευτέρα ως 6 Κυριακή. */
'use strict';
const VKN={bar:'Μπαρ',live:'Live club',ken:'Μπουζούκια'},vKn=v=>v.art?'Μικρή σκηνή':VKN[v.k],VPS=['Πρώτο όνομα','Δεύτερο όνομα','Τρίτο όνομα','Τέταρτο όνομα','Νέο πρόσωπο'],VPL=['Πρώτο όνομα','Ανοίγει τη βραδιά'],VPM=[1.12,.86,.55,.44,.36],VPF=[0,8,20,27,33],
vPS=(v,p)=>v.k==='ken'?VPS[p]:v.art?'Όλη η βραδιά':v.k==='live'?VPL[p]||VPL[1]:'Δική του βραδιά',
WDS=['Δε','Τρ','Τε','Πέ','Πα','Σά','Κυ'],WDN=['Δευτέρα','Τρίτη','Τετάρτη','Πέμπτη','Παρασκευή','Σάββατο','Κυριακή'],WDW=[-14,-10,-6,0,7,10,1],
vDays=v=>v.k==='bar'?[0,1,2,3,4,5,6]:v.nn>3?[3,4,5,6]:v.nn>2?[4,5,6]:[4,5],VSE={y:'Κάθε μέρα, όλο τον χρόνο',w:'Οκτώβριο ως Πάσχα',s:'Μετά το Πάσχα ως Αύγουστο',b:'Χειμώνα και καλοκαίρι'},
dNm=d=>d.length>6?'κάθε μέρα':d.length>2&&d.every((x,i)=>!i||x===d[i-1]+1)?WDN[d[0]]+' ως '+WDN[d[d.length-1]]:d.map(x=>d.length>2?WDS[x]:WDN[x]).join(d.length>2?', ':' και '),
/* Πάσχα: τη Μεγάλη Εβδομάδα τα κέντρα κλείνουν */
east=y=>{const a=y%4,b=y%7,c=y%19,d=(19*c+15)%30,e=(2*a+4*b-d+34)%7,f=d+e+114;return Date.UTC(y,Math.floor(f/31)-1,f%31+1+13)},holy=t=>{const w=dt(t).getTime(),E=east(yr(t))-6*864e5;return Math.abs(w-E)<3*864e5},
/* ποια σεζόν είναι: w2027, s2028, b αλλαγή, h Μεγάλη Εβδομάδα */
sRaw=t=>{const m=mo(t),y=yr(t);if(m>8)return'w'+y;if(m===8)return'b'+y;if(holy(t))return'h'+y;return dt(t).getTime()<east(y)-6*864e5?'w'+(y-1):'s'+y},
vKy=(v,t=S.t)=>{const k=sRaw(t),y=+k.slice(1);if(v.k==='bar')return k[0]==='b'?'s'+y:k[0]==='h'?'w'+(y-1):k;return(k[0]==='w'||k[0]==='s')&&(v.se==='b'||k[0]===v.se)?k:''},
VRG={},vRg=(v,k)=>{const q=(v.k==='bar'?'y':'')+k;if(VRG[q])return VRG[q];const y=+k.slice(1),z=v.k==='bar'?v:{k:'ken',se:'b'};let t=Math.round((Date.UTC(y,k[0]==='w'?10:6,10)-D0)/6048e5),a=t,b=t;while(vKy(z,a-1)===k)a--;while(vKy(z,b+1)===k)b++;return VRG[q]=[a,b]},
vOpn=(v,t=S.t)=>!!vKy(v,t),VNX={},
/* η επόμενη σεζόν του μαγαζιού και αν έχουν ανοίξει τα παζάρια */
vNk=v=>{const q=S.t+(v.k==='bar'?'y':v.se);if(VNX[q])return VNX[q];const c=vKy(v);let t=S.t+1;while(!vKy(v,t)||vKy(v,t)===c)t++;return VNX[q]=vKy(v,t)},
vWin=v=>{if(v.off)return false;const k=vNk(v);return S.t>=vRg(v,k)[0]-(k[0]==='w'?5:8)},vNxt=v=>vOpn(v)?0:vRg(v,vNk(v))[0]-S.t,
vCurK=v=>vKy(v)||vNk(v),seaT=k=>k[0]==='w'?`Χειμώνας ${k.slice(1)}-${String(+k.slice(1)+1).slice(2)}`:`Καλοκαίρι ${k.slice(1)}`,vEnd=(v,k)=>vRg(v,k||vCurK(v))[1],
/* ---------- ποιοι παίζουν ---------- */
rzA=a=>(S.rz||[]).filter(r=>r.a===a&&!r.x&&r.t1>=S.t),
rzV=(v,k)=>{const[a,b]=vRg(v,k||vCurK(v));return(S.rz||[]).filter(r=>r.v===v.id&&!r.x&&r.t1>=S.t&&r.t0<=b&&r.t1>=a)},
/* το σχήμα: ξένοι και δικοί μου μαζί, με σειρά */
vPr=(v,k)=>{k=k||vCurK(v);const P=S.np&&S.np[v.id],L=P?(P.k===k?P.L:P.nk===k?P.N:[]):[];return[...L.filter(e=>AR[e.a]&&!S.M[e.a]),...rzV(v,k).map(r=>({a:r.a,p:r.p,d:r.d,r}))].sort((x,y)=>x.p-y.p||(x.d[0]??0)-(y.d[0]??0))},
/* θέσεις που μένουν. Κέντρο: αριθμοί θέσεων. Άλλα: μέρες */
vFr=(v,k)=>{if(v.off)return[];const L=vPr(v,k);if(v.k==='ken'){const u=new Set(L.map(e=>e.p));return[...Array(v.sl).keys()].filter(p=>!u.has(p))}return vDays(v).filter(d=>L.filter(e=>e.d.includes(d)).length<v.sl)},
/* στο live club: αν υπάρχει πρώτο όνομα εκείνη τη μέρα, ο άλλος ανοίγει */
vPd=(v,d,k)=>v.k!=='live'?0:d.some(x=>vPr(v,k).some(e=>e.d.includes(x)&&!e.p))?1:0,
vLu=(v,k)=>[...new Set(vPr(v,k).map(e=>e.a))],vFulT=(v,k)=>{const n=vFr(v,k).length,T=v.k==='ken'?v.sl:v.nn,w=v.k==='ken';return n?w?n===T?'Όλες οι θέσεις ελεύθερες':`${n} ${n===1?'θέση ελεύθερη':'θέσεις ελεύθερες'}`:v.k==='bar'?`${n} ${n===1?'μέρα ελεύθερη':'μέρες ελεύθερες'}`:`${n} ${n===1?'βραδιά με θέση':'βραδιές με θέση'}`:'Γεμάτο πρόγραμμα'},
vBusy=()=>Object.values(S.np||{}).flatMap(P=>[...P.L,...P.N||[]].map(e=>e.a)),
/* πόσο δένει ένα σχήμα */
vChm=(v,L)=>{if(L.length<2)return[52,'Μόνο ένα όνομα','Όλο το βάρος πέφτει πάνω του.'];const f=L.map(i=>S.A[i].fg),A=L.map(i=>AR[i]);let s=50;for(let i=0;i<A.length;i++)for(let j=i+1;j<A.length;j++)s+=(A[i].g.some(g=>A[j].g.includes(g))?6:v.mix?3:-7)/Math.max(1,(A.length-1)*.7);const two=Math.abs(f[0]-f[1])<11&&f[1]>v.f-10,mix=A[0].k!==A[1].k,nw=f.length>2&&f[f.length-1]<f[0]-20;if(two)s+=9;if(mix)s+=5;if(nw)s+=5;if(f[0]<v.f-8)s-=9;s=cl(s,10,95);return[s,s>68?'Δένει πολύ':s>56?'Καλός συνδυασμός':s>44?'Μέτριος συνδυασμός':'Δεν δένει',two?'Δύο μεγάλα ονόματα στην ίδια πίστα.':nw?'Μεγάλο όνομα και φρέσκα πρόσωπα.':s<45?'Άλλο κοινό ο καθένας.':'Ο κόσμος βλέπει ένα πρόγραμμα, όχι πολλά.']},
/* ---------- η πρόταση: o={p,d,n,f,y ποσοστό,k σεζόν} ---------- */
/* ένα μαγαζί δεν δίνει πάνω από όσα βγάζει η βραδιά */
vMx=(v,p)=>v.cap*({bar:32,live:24,ken:21}[v.k])*(v.k==='live'?[1,.5][p?1:0]:[1,.75,.45,.32,.25][p]),vLow=(v,a,p,f)=>!v.art&&f<(v.k==='bar'?gigP(a)*.28:vCmp(gigP(a))*(p?.3:.45)),
/* ταβάνι για μία βραδιά, όπως κι αν βγει το ποσό. Οι παλιές συμφωνίες (χωρίς r.z) τελειώνουν με τα παλιά λεφτά */
VTOP={bar:1e9,live:12000,ken:20000},vTop=(v,a,p,d)=>v.k==='bar'?1e9:Math.min(VTOP[v.k],rn2(vFe(v,a,p,d)*1.25)),
/* αμοιβές στα κέντρα: από την παλιά αξία της βραδιάς στη σημερινή, [αξία, αμοιβή] */
VCM=[[100,100],[500,450],[1000,850],[2300,1650],[4600,3000],[10000,5900],[22000,10000],[48000,16000],[90000,19500]],
vCmp=x=>{x=cl(x,100,90000);let i=1;while(x>VCM[i][0])i++;const[a,b]=VCM[i-1],[c,d]=VCM[i];return b*(d/b)**(Math.log(x/a)/Math.log(c/a))},
/* τι δίνει κάθε μαγαζί ανάλογα με το όνομα: [φήμη, στο πιο μικρό, στο πιο μεγάλο]. Στα κέντρα μετράει η θέση, με κατώτατο για τους νέους */
VFT={bar:[[10,250,320],[20,400,500],[40,1000,1500],[60,1000,2500],[76,1500,2500],[84,2000,3000],[92,3000,4000],[98,4000,5000]],live:[[10,430,580],[20,660,900],[40,1550,2150],[60,3200,4800],[80,5400,8300],[95,7700,11000]],art:[[10,400,430],[20,620,650],[40,1300,1400],[60,2600,2700],[80,4200,4400],[95,5500,5800]]},VFC={bar:[70,180],live:[450,1500],art:[300,500]},
vTb=(v,fg)=>{const k=v.art&&v.cap<=500?'art':v.k,T=VFT[k],z=cl((v.cap-VFC[k][0])/(VFC[k][1]-VFC[k][0]),0,1),y=r=>r[1]+(r[2]-r[1])*z;let i=1;while(i<T.length-1&&fg>T[i][0])i++;const u=cl((fg-T[i-1][0])/(T[i][0]-T[i-1][0]),0,1);return y(T[i-1])*(y(T[i])/y(T[i-1]))**u},
vFl=(v,p)=>(290+v.cap*.1)*[1.6,1.45,1.3,1.15,1][p],
/* πόσο καλός είναι στη σκηνή, γύρω στο 1 */
vQl=a=>cl(gigP(a)/(250*10**(S.A[a].fg/44)),.88,1.18),
vFe=(v,a,p,d)=>{const w=v.k==='ken'||!d||!d.length?1:1+d.reduce((s,x)=>s+WDW[x],0)/d.length*.011;return rn2(Math.min(VTOP[v.k],(v.k==='ken'?Math.max(vFl(v,p),vCmp(Math.min(vMx(v,0),gigP(a)*VPM[0]*v.pay))*VPM[p]/VPM[0]):vTb(v,S.A[a].fg)*vQl(a)*(v.k==='live'&&p?.5:1)*w)*(1+Math.min(.24,(sNy(v,a))*.06))*ecF()))},
/* πόσο ταιριάζει ο ήχος του με το μαγαζί. Στα mix: κάθε σεζόν έχει δικό της χρώμα */
vMix=(v,k)=>v.mix?['mix','laikopop','pop'][hsh(v.id+(k||vCurK(v))+'mx')%3]:'',VTH={laikopop:['laikopop','laiko'],pop:['pop','dance']},
vPf=(v,a,k)=>{const g=AR[a].g;if(v.no.includes(g[0]))return-3;if(v.mix){const t=vMix(v,k);return t==='mix'?g.some(x=>v.g.includes(x))?2:-1:g.some(x=>VTH[t].includes(x))?2:g.some(x=>v.g.includes(x))?0:-2}return g[0]===v.g[0]?2:g.includes(v.g[0])?1:g.some(x=>v.g.includes(x))?0:-2},
vPfT=n=>n>1?'Είναι ακριβώς ο ήχος του μαγαζιού.':n>0?'Ταιριάζει με το μαγαζί.':n===0?'Στέκεται, αλλά δεν είναι το κυρίως είδος τους.':n>-3?'Παίζει άλλα πράγματα από το μαγαζί.':'Αυτό το είδος εδώ δεν το σηκώνουν.',
/* δύο μεγάλα ονόματα στις δύο πρώτες θέσεις θέλουν συμφωνία μεταξύ τους (duo.js) */
PB=78,vTwo=(v,k,a,p)=>v.k==='ken'&&p<2&&S.A[a].fg>=PB?(vPr(v,k).find(e=>e.p===1-p&&e.a!==a&&S.A[e.a].fg>=PB)||0):0,
/* πρώτα ονόματα: όσοι ξεκίνησαν με φήμη 70 και πάνω δεν παίζουν ποτέ δεύτεροι ή τρίτοι για τα πρώτα πέντε χρόνια. Μετά, όσοι έχουν ακόμα 72. Εξαίρεση μόνο τα ζευγάρια που τα συμφώνησαν (duo.js) */
vHd=a=>!!AR[a]&&!!S.A[a]&&(S.A[a].fg>=72||S.t<260&&(AR[a].fg||0)>=70&&S.A[a].fg>=60),
vDu2=(v,k,a)=>(S.du||[]).some(d=>!d.x&&d.v===v.id&&d.k===k&&(d.a===a||d.b===a)),
/* παίζει αλλού τις ίδιες μέρες; */
vClh=(a,v,k,d)=>{const[t0,t1]=vRg(v,k);return rzA(a).find(r=>r.t0<=t1&&r.t1>=Math.max(S.t,t0)&&!(r.v===v.id&&r.k===k&&0)&&(r.d||[]).some(x=>d.includes(x)))},
sNy=(v,a)=>(S.ny||{})[v.id+'_'+a]||0,
/* μαγαζιά με πόρτα: μόνο από μια φήμη και πάνω */
vMn=v=>v.m80?80:0,vIn=(v,a)=>Math.round(S.A[a].fg)>=vMn(v),
vWt=(v,a,p,o)=>{if(!vIn(v,a))return 0;const A=AR[a],d=S.A[a],f=[-30,-14,-6,4,7,11][vPf(v,a,o.k)+3]+(v.art?(A.st.sy>69?6:A.st.sy<50?-12:0):0),fee=o.f/Math.max(1,vFe(v,a,p,o.d)),L=vPr(v,o.k),F=v.k==='live'?[0,16][p?1:0]:VPF[p],up=p===0&&v.k==='ken'&&L.length?Math.max(...L.map(e=>S.A[e.a].fg)):0,dn=p>0&&v.k==='ken'?Math.max(0,...L.filter(e=>e.p<p).map(()=>0)):0,D=o.d&&o.d.length&&v.k!=='ken'?o.d.reduce((s,x)=>s+WDW[x],0)/o.d.length*.55:0,ch=v.k==='ken'&&L.length?(vChm(v,[...L.filter(e=>e.p<p).map(e=>e.a),a,...L.filter(e=>e.p>p).map(e=>e.a)])[0]-52)*.16:0;
 return 54+Math.min(24,(Math.max(d.fg,d.fw*.8)-(v.f-F))*2.1)+f+sq('li')*.13+S.rep*.06-(fee-1)*(o.y?52:70)+(o.y?4:0)-(v.k!=='ken'?Math.max(0,o.n-1)*(v.k==='bar'?3.5:2.5)+Math.max(0,D):0)+(S.M[a].hp-20)*.12-(up>d.fg+4?22:0)-dn+ch+Math.min(12,sNy(v,a)*4)+cl(ryV('v',v.id)*6,-12,9)+(o.pk||0)},
vSay=u=>u<34?['Δεν γίνεται',0]:u<47?['Δύσκολο',1]:u<56?['Στο όριο',2]:u<70?['Μάλλον ναι',3]:['Σε θέλουν',4],tNc=a=>a.n;
function vBook(v,a,p,n,f,o={}){f=Math.min(f,VTOP[v.k]);const k=o.k||vCurK(v),[t0,t1]=vRg(v,k),d=o.d||vPick(v,n,k),r={id:S.tn++,a,v:v.id,p,n:d.length,d,f,y:o.y?1:0,k,t0:Math.max(S.t+1,t0),t1,oc:0,h:[],sa:60,ev:0,z:1};S.rz.push(r);if(!o.q)addN('m',`${tNc(AR[a])} στο ${v.n}, ${vPS(v,p).toLowerCase()}`,a);if(p===0&&v.k==='ken'&&S.A[a].fg>50)addN('g',`${v.n}: πρώτο όνομα ${oi(AR[a])} ${AR[a].n}`,a);note(a,`${v.n}, ${seaT(k).toLowerCase()}`);return r}
/* οι καλύτερες ελεύθερες μέρες */
function vPick(v,n,k){if(v.k==='ken')return vDays(v).slice(v.nn>3&&n<4?1:0).slice(0,Math.max(1,n));const F=vFr(v,k).sort((x,y)=>WDW[y]-WDW[x]);return F.slice(0,Math.max(1,n)).sort((x,y)=>x-y)}
const vAdd=r=>{const v=VEN[r.v],L=v.k==='ken'?vDays(v):vFr(v,r.k),x=L.filter(d=>!r.d.includes(d)).sort((a,b)=>WDW[b]-WDW[a])[0];if(x==null)return 0;r.d=[...r.d,x].sort((a,b)=>a-b);r.n=r.d.length;return 1},vCut=r=>{const x=[...r.d].sort((a,b)=>WDW[a]-WDW[b])[0];r.d=r.d.filter(d=>d!==x);r.n=r.d.length};
/* ---------- οι ξένοι γεμίζουν τις θέσεις ---------- */
let NPO=null,NPT=-1;const vPool=()=>{if(NPT===S.t+S.rs&&NPO)return NPO;NPT=S.t+S.rs;return NPO=ALL.filter(a=>a.p==='g'&&!S.M[a.id]&&!S.A[a.id].rt&&S.A[a.id].l!==-1)};
function vFind(v,F,L,us,k,p){const n=v.f-F,t=vMix(v,k),W=t==='laikopop'||t==='pop'?VTH[t]:t?(p%2?['pop','dance','trap','rnb']:['laikopop','laiko']):v.g,hb=v.k==='ken'&&L.some(e=>e.p<2&&S.A[e.a].fg>=PB),G=vPool().filter(a=>!L.some(e=>e.a===a.id)&&a.g.some(g=>W.includes(g))&&!v.no.includes(a.g[0])&&vIn(v,a.id)&&!(v.art&&a.st.sy<58)&&!(hb&&S.A[a.id].fg>=PB)&&!(p>0&&v.k!=='bar'&&vHd(a.id))),Q=G.filter(a=>!us.has(a.id)&&S.A[a.id].fg>n-8&&S.A[a.id].fg<n+12);return Q.length?R.p(Q):G.filter(a=>v.k==='bar'||!us.has(a.id)).sort((x,y)=>Math.abs(S.A[x.id].fg-n)-Math.abs(S.A[y.id].fg-n))[R.i(0,3)]}
/* c: πόση πιθανότητα έχει κάθε άδεια θέση να πιαστεί */
function vFill(v,L,k,c,us){if(v.off)return;const my=rzV(v,k),ks=k===S.np[v.id].k;if(v.k==='ken'){for(let p=0;p<v.sl;p++){if(L.some(e=>e.p===p)||my.some(r=>r.p===p))continue;if(!R.c(c*[1.25,.95,1,.8,.62][p]))continue;const a=vFind(v,VPF[p],[...L,...my.map(r=>({a:r.a,p:r.p}))],us,k,p);if(!a)continue;L.push({a:a.id,p,d:vDays(v)});us.add(a.id)}
 L.sort((x,y)=>x.p-y.p);const N=L.filter(e=>1),F=N.map(e=>e.a).sort((x,y)=>S.A[y].fg-S.A[x].fg);if(!ks&&!my.length)N.forEach((e,i)=>e.a=F[i])}
 else for(const d of R.sh([...vDays(v)])){const q=L.filter(e=>e.d.includes(d)).length+my.filter(r=>r.d.includes(d)).length;if(q>=v.sl)continue;const w=v.k==='bar'?c*(WDW[d]>0?.75:.4):c*(q?.38:1.1);if(!R.c(w))continue;const p=q&&v.k==='live'?1:0,o=L.find(e=>e.p===p&&e.d.length<(v.k==='bar'?1:2)&&!e.d.includes(d));if(o&&R.c(.5)){o.d=[...o.d,d].sort((x,y)=>x-y);continue}const a=vFind(v,p?16:0,L,us,k,p);if(a){L.push({a:a.id,p,d:[d]});us.add(a.id)}}}
const vUse=kk=>{const u=new Set();for(const P of Object.values(S.np))for(const e of[...(P.k&&P.k[0]===kk?P.L:[]),...(P.nk&&P.nk[0]===kk?P.N:[])])u.add(e.a);for(const r of S.rz)if(!r.x)u.add(r.a);return u};
function vIni(v){const k=vCurK(v),P=S.np[v.id]={k,L:[],nk:'',N:[]};if(vOpn(v)||v.k==='bar')vFill(v,P.L,k,.86,vUse(k[0]));else P.k=''}
function nightIni(){if(!S.np){S.np={};S.ny={};delete S.vl}
 for(const r of S.rz)if(!r.d){const v=VEN[r.v];r.k=vCurK(v);r.old=1;r.d=vDays(v).sort((x,y)=>WDW[y]-WDW[x]).slice(0,Math.min(r.n,v.nn)).sort((x,y)=>x-y);if(v.k!=='ken')r.p=0}
 if(S.vv!==2){S.vv=2;S.np={};S.vno={};S.vck={}}
 /* ως τη δόση 22 ο Σεπτέμβριος περνούσε για σεζόν (κλειδί b2028) στα μαγαζιά που δουλεύουν όλο τον χρόνο. Ό,τι κλείστηκε εκεί πάει στον χειμώνα που αρχίζει */
 if(S.vsb!==1){S.vsb=1;for(const v of VEN){const P=S.np[v.id];if(!P||v.k==='bar')continue;if((P.k||'')[0]==='b'){P.k=vKy(v);P.nk='';P.N=[];if(!P.k)P.L=[]}if((P.nk||'')[0]==='b'){P.nk='';P.N=[]}}for(const r of S.rz)if((r.k||'')[0]==='b'&&!r.x&&r.t1>=S.t){r.k='w'+r.k.slice(1);const[t0,t1]=vRg(VEN[r.v],r.k);r.t0=Math.max(S.t+1,t0);r.t1=t1}for(const e of S.ev)if(e.q&&String(e.q)[0]==='b'&&e.k==='renv')e.q='w'+String(e.q).slice(1)}
 if(S.stop&&S.stop.live==null)S.stop.live=1;if(S.stop&&S.stop.end==null)S.stop.end=1;if(S.stop&&S.stop.pl==null)S.stop.pl=1;
 for(const v of VEN)if(!S.np[v.id])vIni(v);
 /* δόση 24: λιγότερα live club, πόρτα στο SKIN. Οι δικές μου συμφωνίες δεν πειράζονται */
 if(S.vq!==1){S.vq=1;for(const v of VEN){const P=S.np[v.id];if(v.off){P.L=[];P.N=[];P.nk=''}else if(vMn(v)){P.L=P.L.filter(e=>vIn(v,e.a));P.N=(P.N||[]).filter(e=>vIn(v,e.a))}}}
 if(S.vhd!==1){S.vhd=1;for(const v of VEN){if(v.k==='bar')continue;const P=S.np[v.id];for(const[K,k]of[['L',P.k],['N',P.nk]]){if(!k||!P[K])continue;const B=P[K].filter(e=>e.p>0&&!S.M[e.a]&&vHd(e.a)&&!vDu2(v,k,e.a)).sort((x,y)=>S.A[y.a].fg-S.A[x.a].fg);if(!B.length)continue;P[K]=P[K].filter(e=>!B.includes(e));
   if(v.k==='ken'&&!P[K].some(e=>!e.p)&&!rzV(v,k).some(r=>!r.p))P[K].push({...B[0],p:0});vFill(v,P[K],k,.8,vUse(k[0]))}}}}
/* όσοι είχαν κλείσει στο SKIN και στο Παρασκήνιο πριν μεγαλώσουν, τελειώνουν στην παλιά αίθουσα */
const VOL={SKIN:[350,34],Παρασκήνιο:[500,36]},vOld=v=>VOL[v.n]?{...v,cap:VOL[v.n][0],f:VOL[v.n][1]}:v;
function resWk(){nightIni();const dead=e=>!AR[e.a]||S.A[e.a].rt||S.A[e.a].l===-1;
 for(const v of VEN){const P=S.np[v.id],c=vKy(v);P.L=P.L.filter(e=>!dead(e));P.N=(P.N||[]).filter(e=>!dead(e));
  /* ένα όνομα που υπέγραψε μαζί σου συνεχίζει εκεί που παίζει ήδη */
  for(const K of['L','N'])for(const e of P[K].filter(e=>S.M[e.a])){P[K]=P[K].filter(x=>x!==e);const k=K==='L'?P.k:P.nk;if(k&&vRg(v,k)[1]>S.t&&(K==='N'||c)){vBook(v,e.a,e.p,e.d.length,vFe(v,e.a,e.p,e.d),{k,d:e.d,q:1});line(e.a,`Συνεχίζει στο ${v.n}, το είχε ήδη κλείσει`,'ok','ven',v.id)}}
  if(c&&P.k!==c){const o=P.L;P.L=P.nk===c?P.N:[];if(!P.L.length&&P.nk!==c)P.L=o.filter(()=>R.c(.4));P.k=c;P.nk='';P.N=[];vFill(v,P.L,c,.72,vUse(c[0]))}
  const nk=vNk(v);if(vWin(v)&&nk!==P.nk){P.nk=nk;P.N=[];const sm=nk[0]===(P.k||' ')[0]||v.se!=='b'&&v.k!=='bar',W=VEN.find(z=>z.si===v.n),B=W&&nk[0]==='s'?S.np[W.id].L:sm?P.L:[],us=vUse(nk[0]),my=rzV(v,nk);
   for(const e of B)if(!(e.p&&v.k!=='bar'&&vHd(e.a))&&R.c(e.p?.25:W?.7:.45)&&(W||!us.has(e.a))&&!my.some(r=>v.k==='ken'?r.p===e.p:r.d.some(d=>e.d.includes(d)))&&e.p<v.sl)P.N.push({a:e.a,p:e.p,d:v.k==='ken'?vDays(v):e.d})}
  if(P.nk){const L=vRg(v,P.nk)[0]-S.t;vFill(v,P.N,P.nk,L>3?.13:.24,vUse(P.nk[0]))}
  if(c){if(v.k!=='bar'&&P.L.length>1&&R.c(.006)){const e=R.p(P.L);P.L=P.L.filter(x=>x!==e);addN('g',`${v.n}: ${oi(AR[e.a])} ${AR[e.a].n} ${vb(AR[e.a],'έφυγε','έφυγαν')} από το πρόγραμμα`,e.a);P.fr=S.t}
   if(R.c(.12)&&S.t-(P.fr||-99)>3&&vRg(v,c)[1]-S.t>6)vFill(v,P.L,c,.18,vUse(c[0]))}}
 for(const r of S.rz){if(r.x||S.t<r.t0)continue;const v=r.z?VEN[r.v]:vOld(VEN[r.v]),m=S.M[r.a];if(!m){r.x=1;continue}if(S.t>r.t1){r.x=1;vDone(v,r);continue}if(holy(S.t)&&v.k!=='bar'){line(r.a,`${v.n}: κλειστά για τη Μεγάλη Εβδομάδα`,'ok');continue}
  if(!r.d.length)r.d=vPick(v,1,r.k);
  if(crOff(r.a)){r.sa=cl(r.sa-(r.p?1.5:3));line(r.a,`${v.n}: βγήκε αντικαταστάτης, ήταν σε άδεια`,'ok','ven',v.id);continue}
  const cl0=Math.max(0,m.nt+r.n-5),n=Math.max(0,r.n-cl0),L=v.k==='ken'?vLu(v):[...new Set([...(r.p?vPr(v).filter(e=>!e.p&&e.d.some(d=>r.d.includes(d))).map(e=>e.a):[]),r.a,...vPr(v).filter(e=>e.p&&e.d.some(d=>r.d.includes(d))).map(e=>e.a)])],f=L.map(i=>S.A[i].fg),big=Math.max(...f),pull=v.k==='ken'?big*.62+(f.length>1?[...f].sort((a,b)=>b-a)[1]:big*.62)*.26+Math.min(5,f.length)*.024*v.f:f[0]*.86+(f[1]?f[1]*.16:f[0]*.12),
   chm=v.k==='ken'?vChm(v,L)[0]-52:0,dw=v.k==='ken'?0:r.d.reduce((s,x)=>s+WDW[x],0)/r.d.length,gf=v.k==='ken'?vPf(v,r.a,r.k)*[1,.7,.4,.3,.2][r.p]:vPf(v,r.a,r.k),sw=vSh(v,r),du=duB(v,r),oc=cl(58+ecO()+bnO(r.a,v.k==='ken'?'k':v.k==='bar'?'b':'v')+gf*2.6+sw[0]+du[0]+(pull-v.f+(v.k==='bar'?6:v.k==='live'?3:6))*1.5+chm*.22+dw+(m.hp-25)*.16+([4,2,0,-3,0,3,6,6,-2,0,3,9][mo()])+R.g(0,5),12,v.art&&!r.sh?64:100);r.oc=Math.round(oc);r.h.push(r.oc);if(r.h.length>40)r.h.shift();if(!n){r.sa-=5;line(r.a,`${v.n}: καμία βραδιά αυτή την εβδομάδα, έτρεχε η τουρ`,'down');continue}
  const pg=pgQ(r),bw=v.k==='ken'?'k':v.k==='bar'?'b':'v',q=shwQ(r.a,{q:4+pg[0]+sw[1]+bnQ(r.a,bw)}),at=v.cap*oc/100*n,fee=rn2(Math.min(r.z?VTOP[v.k]*n:1e9,r.f*n*(r.y?.35+1.15*Math.max(0,(oc-40)/50):1))),fl=v.k==='ken'?rn2(at*.8*[.55,.35,.14,.09,.06][r.p]*(q/65)):v.art?rn2(Math.min(r.z?Math.max(0,VTOP.live*n-fee):1e9,at*4.5*(q/65))):0,all=rn2((fee+fl)*(1-pg[1])),me=all*m.ct.live/100;pay('gig',me,r.a);bnC(r.a,n,bw);m.wal+=all-me;m.wk+=all-me;m.nt+=n;m.gn=(m.gn||0)+n;m.en=cl(m.en-KOP*((v.k==='ken'?.8+.5*n:.4+.55*n)));r.tt=(r.tt||0)+all;r.fl=(r.fl||0)+fl;r.me=(r.me||0)+me;r.nn=(r.nn||0)+n;const pf=v.k==='live'?[1,.6][r.p]:[1,.8,.55,.48,.42][r.p];m.core=cl(m.core+(q-52)*.012*n*pf);m.bz+=Math.log10(1+at)*.22;S.A[r.a].fg=cl(S.A[r.a].fg+Math.max(0,(q-48)*.0011*Math.log10(1+at)*(r.p?pf:1)*room(AR[r.a],S.A[r.a].fg)));merS(r.a,at*.25,q);if(sw[2])vArt(v,r,q);r.sa=cl(r.sa+(oc-62)*.12);
  const w=S.t-r.t0;if(r.h.length===1)line(r.a,`Πρεμιέρα στο ${v.n}: γεμάτο ${r.oc}%, ${eurS(all)}`,oc>75?'win':'ok','ven',v.id);else if(w%4===0)line(r.a,`${v.n}: ${n} ${n===1?'βραδιά':'βραδιές'}, γεμάτο ${r.oc}%${fl>400?`, ${v.art?'εισιτήρια':'λουλούδια'} ${eurS(fl)}`:''}`,oc>85?'up':oc<45?'down':'ok','ven',v.id);
  if(w>4&&r.sa<34&&r.ev<2&&!S.ev.some(e=>e.x===r.id)){r.ev++;push('cut',{a:r.a,x:r.id})}else if(w>5&&r.sa>82&&!r.up){r.up=1;push('ext',{a:r.a,x:r.id})}else if(!r.du&&v.k==='ken'&&w>1&&w<9&&!r.bl&&r.p<2&&L.length>1&&R.c(.12)){const o=L.find(i=>i!==r.a&&!S.M[i]);if(o&&Math.abs(S.A[o].fg-S.A[r.a].fg)<12){r.bl=1;push('bill',{a:r.a,x:r.id,y:o})}}}
 S.rz=S.rz.filter(r=>!r.x||S.t-r.t1<60);
 /* όποιος πήγε καλά ανανεώνει πρώτος. Τα μεγάλα ζευγάρια είναι για μία φορά */
 for(const v of VEN){const P=S.np[v.id];if(!P.nk)continue;for(const r of S.rz)if(r.v===v.id&&!r.rn&&!r.du&&S.M[r.a]&&S.M[r.a].en>30&&r.sa>58&&r.h.length>5&&S.t-r.t1<40&&(r.t1>=S.t||r.x&&S.t-r.t1<30)&&(v.k==='bar'||v.se!=='b'||(r.k||'')[0]===P.nk[0]||r.sa>76)&&vIn(v,r.a)&&!rzV(v,P.nk).some(x=>x.a===r.a)&&!S.ev.some(e=>e.k==='renv'&&e.a===r.a)&&!vClh(r.a,v,P.nk,r.d)){r.rn=1;const p=v.k==='ken'?(vFr(v,P.nk).includes(r.p)?r.p:vFr(v,P.nk).find(q=>q>=r.p)??vFr(v,P.nk)[0]):vPd(v,r.d,P.nk);if(p!=null&&!vTwo(v,P.nk,r.a,p)&&(v.k==='ken'||r.d.some(d=>vFr(v,P.nk).includes(d))))push('renv',{a:r.a,x:r.id,y:v.id,z:p,q:P.nk,n:rn2(Math.min(Math.max(r.f*1.04,vFe(v,r.a,p,r.d)*(.95+r.sa/800)),vFe(v,r.a,p,r.d)*1.25,VTOP[v.k]))})}}
 /* τα μαγαζιά τηλεφωνούν μόνα τους */
 if(R.c(.1+sq('li')*.0012))for(const id of R.sh(mine()).filter(i=>S.M[i].en>42)){const C=[];const kf=R.c(.55)?1:0;for(const v of R.sh([...VEN]).sort((x,y)=>kf*((y.k==='ken')-(x.k==='ken')))){if(vPf(v,id)<0)continue;const k=S.np[v.id].nk||(vOpn(v)&&vEnd(v)-S.t>7?vKy(v):'');if(!k||rzV(v,k).some(r=>r.a===id))continue;for(const x of v.k==='ken'?vFr(v,k):[...vFr(v,k)].sort((a,b)=>WDW[b]-WDW[a]).slice(0,1)){const p=v.k==='ken'?x:vPd(v,[x],k),d=v.k==='ken'?vDays(v):[x];if(!vTwo(v,k,id,p)&&!vClh(id,v,k,d)&&!vLow(v,id,p,vFe(v,id,p,d))&&(!p||S.A[id].fg<v.f-VPF[p]+24)&&vWt(v,id,p,{n:1,d,k,f:vFe(v,id,p,d)})>58){C.push([v,p,k,d]);break}}if(C.length)break}
  const c=C[0];if(c&&rzA(id).filter(r=>r.t1>=vRg(c[0],c[2])[0]).reduce((s,r)=>s+r.n,0)+c[3].length<5&&!S.ev.some(e=>e.k==='seat'&&e.a===id)){push('seat',{a:id,v:0,y:c[0].id,z:c[1],n:c[3].length,d:c[3],q:c[2],x:rn2(vFe(c[0],id,c[1],c[3])*(.88+R.n()*.2))});break}}}
/* τέλος σεζόν: μετράει για το «όνομα του μαγαζιού» */
function vDone(v,r){if(r.h.length>5){const k=v.id+'_'+r.a;S.ny[k]=(S.ny[k]||0)+1;if(S.ny[k]===3&&v.k!=='bar'){addN('m',`${tNc(AR[r.a])}: τρεις σεζόν στο ${v.n}. Έγινε το όνομα του μαγαζιού`,r.a);S.rep=cl(S.rep+1.5)}}line(r.a,`Τελείωσε η σεζόν στο ${v.n}. Πήρες ${eurS(r.me||0)}`,'ok','ven',v.id)}

/* ---------- δικό σου σόου μέσα στο μαγαζί: τα μικρά με σκηνή (art), και τα πέντε μεγάλα όταν το πρώτο όνομα είναι δικό σου. Κρατιέται στο r.sh ---------- */
const vOwn=(v,r)=>!!(v.art||v.big&&r.p===0),
vSh=(v,r)=>{if(!vOwn(v,r))return[0,0,0];if(!r.sh)return v.art?[-7,-4,1]:[0,0,0];r.sh.n=(r.sh.n||0)+r.n;const q=shQ(r.a,r.sh)[0];return[(q-58)*(v.art?.42:.24),(q-58)*.2,v.art?1:0]},
AKR=[['Έφυγα χωρίς φωνή και χωρίς να ξέρω τι είδα. Θα ξαναπάω.','Το πιο τολμηρό πράγμα που παίζεται αυτή τη στιγμή στην πόλη.','Για μία ώρα ξέχασα ότι υπάρχει έξω.'],['Έχει στιγμές που κόβουν την ανάσα και άλλες που απλώς περνάνε.','Μισό σόου, μισή υπόσχεση. Αξίζει το εισιτήριο.'],['Πολλά φώτα, λίγη ιδέα.','Περίμενα κάτι περίεργο και είδα κάτι βιαστικό.']],
vArt=(v,r,q)=>{const m=S.M[r.a];m.hp=cl(m.hp+(q-52)*.03);m.core=cl(m.core+Math.max(0,q-50)*.012);if(r.h.length!==3&&r.h.length!==14)return;const z=q>70?0:q>54?1:2,t=R.p(AKR[z]);S.rep=cl(S.rep+[1.2,.3,-.4][z]);line(r.a,`Κριτική για το ${v.n}: «${t}»`,z<1?'up':z<2?'ok':'down','ven',v.id);S.fd.unshift({t:S.t,u:v.nop?'den_eixa_kinito':'vradines_exodoi',x:v.nop?`Στο ${v.n} μου έκλεισαν την κάμερα. Δεν μπορώ να σας δείξω τίποτα. ${z<2?'Πηγαίνετε.':'Μάλλον καλύτερα.'}`:`${v.n}: ${t}`,a:r.a,l:Math.round(10**(2.6+S.A[r.a].fg/50))})};
