/* Πλατίνα, δόση 6, το μικρό κομμάτι που είναι πάντα φορτωμένο: ημερολόγιο, υπενθυμίσεις και οι χρονιές που δεν ασχολήθηκες.
   Η υπόλοιπη Eurovision (eu-data.js, eu.js, eu-ui.js) φορτώνει μόνο όταν ανοίγει το κυκλάκι στο Γραφείο, ή όταν έχεις ήδη χρονιά σε εξέλιξη.
   S.eu = {tv φήμη με την τηλεόραση, bd μπάτζετ της, h ιστορικό, e η χρονιά που τρέχει ή null, host χρονιά που διοργανώνουμε} */
'use strict';
const euT=(y,m,w)=>{let t=Math.max(0,Math.floor((Date.UTC(y,m,1)-D0)/6048e5)-1);while(yr(t)<y||yr(t)===y&&(mo(t)<m||mo(t)===m&&wom(t)<w))t++;return t},
/* open ως sub υποβολές, sel ανακοίνωση των δέκα, nf ο ελληνικός τελικός, deal ως πότε κλείνει η συμφωνία, lock ως πότε αλλάζει η σκηνή, reh πρόβες στην πόλη, go η εβδομάδα του διαγωνισμού */
euCal=y=>({open:euT(y-1,9,1),sub:euT(y-1,10,4),sel:euT(y-1,11,2),nf:euT(y,1,3),deal:euT(y,2,1),lock:euT(y,3,3),reh:euT(y,4,1),go:euT(y,4,2)}),
euY=()=>mo()>=9?yr()+1:yr(),euReady=()=>typeof euWk==='function'&&(typeof document==='undefined'||typeof EUMT!=='undefined'),
euBase=()=>rn2(15e4*(.72+S.eu.tv/170));
let euL=null;const euLoad=()=>euReady()?Promise.resolve():euL||(euL=['eu-data','eu-art','eu','eu-x','eu-ui','eu-ui2','eu-y','eu-ui3','eu-mt'].reduce((p,f)=>p.then(()=>new Promise((ok,no)=>{const s=document.createElement('script');s.src=`js/${f}.js`;s.onload=ok;s.onerror=()=>no(new Error(f));document.body.append(s)})),Promise.resolve()).catch(e=>{euL=null;throw e}));
function euIni(){if(!S.eu)S.eu={tv:50,h:[],e:null,host:0};if(S.eu.e&&!euReady()&&typeof document!=='undefined')euLoad().catch(()=>{})}
/* χρονιά χωρίς εμάς: μόνο δύο νέα, χωρίς να φορτώσει τίποτα */
function euSil(){const y=yr(),h=S.eu.h.find(x=>x.y===y);if(!h&&mo()===1&&wom()===3){const P=ALL.filter(a=>a.p==='g'&&!S.M[a.id]&&S.A[a.id].l&&S.A[a.id].l!==-1&&!S.A[a.id].rt&&S.A[a.id].fg>30&&S.A[a.id].fg<84&&a.k.length===1);if(!P.length)return;const a=R.w(P,a=>a.st.vo+a.st.pr*.6-60),t=mkT(a.g[0],R.c(.6));S.eu.h.unshift({y,a:a.id,n:a.n,t,l:S.A[a.id].l,q:Math.round(cl(R.g(62,8),35,92))});S.A[a.id].fg=cl(S.A[a.id].fg+2);addN('g',`Sing for Greece: κέρδισε ${oi(a)} ${a.n} με το «${t}»`,a.id)}
 if(h&&h.pl==null&&mo()===4&&wom()===2){h.pl=Math.round(cl(R.g(17-(h.q-62)*.5,7),1,34));h.sf=h.pl>26?1:0;if(h.sf)h.pl=0;const a=AR[h.a];if(a&&S.A[a.id]&&!h.sf)S.A[a.id].fw=cl(S.A[a.id].fw+cl(16-h.pl*.7,1,16));if(h.pl===1)S.eu.host=y+1;addN('w',h.sf?`Eurovision: η Ελλάδα έμεινε στον ημιτελικό με το «${h.t}»`:`Eurovision: η Ελλάδα στην ${h.pl}η θέση με το «${h.t}»`,a?a.id:0)}
 if(S.eu.h.length>40)S.eu.h.length=40}
function euWeek(){euIni();if(S.eu.e){if(euReady())euWk()}else euSil();const c=euCal(euY());if(S.t===c.open&&mine().length)line(0,`Άνοιξε το Sing for Greece ${euY()}. Υποβολές ως ${wkN(c.sub)}`,'ok','euro','')}
/* τι θέλει προσοχή: [κείμενο] ή κενό */
function euDot(){if(!S.eu)return'';const c=euCal(euY()),e=S.eu.e;if(!e)return S.t>=c.open&&S.t<=c.sub&&mine().length?`Sing for Greece: υποβολές ως ${wkN(c.sub)}.`:'';return euReady()&&e.y===euY()?euTodo():''}
Object.assign(LN,{eus:'Eurovision, έξοδα',eui:'Eurovision, έσοδα'});Object.assign(WY,{eu:'Eurovision'});
