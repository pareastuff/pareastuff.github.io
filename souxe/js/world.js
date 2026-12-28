/* Το Σουξέ, δόση 24: ο κόσμος. Επτά διεθνείς εταιρείες για τους ξένους (S.A[..].l = κωδικός από WLD_), συμβόλαια που λήγουν και αλλάζουν, και charts για ΗΠΑ, Βρετανία, Ευρώπη και άλμπουμ του κόσμου (S.ch.us, gb, eu, wa).
   Δεν είναι στο RIVALS: δεν εξαγοράζονται και δεν μετράνε στην ελληνική αγορά. Φορτώνει πριν από τα ui, οι οθόνες είναι στο ui25.js. */
'use strict';
const WLD_=`wun|Universe Group|pop,rap,trap,country,afrobeats|90|#1c2f6b|Γκλόρια Στέρλινγκ|f|57|Λος Άντζελες|Ξεκίνησε στην ταχυδρομική αίθουσα. Τώρα έχει τον τελευταίο λόγο σε τέσσερις ηπείρους.|US CA NG GH KE|sat|1|#ffd34d
wso|Sonya Global|pop,rnb,soul,ballad,classical,jazz|87|#a3123a|Χάρολντ Κιμ|m|61|Νέα Υόρκη|Ακούει δίσκους με κλειστά μάτια και υπογράφει με ανοιχτά.|US GB IT DE|sun|2|#ffe3a8
wwa|Warning International|rock,metal,alternative,pop,punk|84|#22252e|Βίβιαν Κρος|f|49|Λονδίνο|Παλιά μάνατζερ περιοδειών. Δεν τη φοβίζει τίποτα που έχει ενισχυτή.|GB US AU SE|blt|7|#ff5a36
wfu|Fuego Records|latin,reggaeton,trap|83|#e0481f|Ραμόν Ντελγάδο|m|46|Μαϊάμι|Κλείνει συμφωνίες χορεύοντας και δεν χάνει ούτε βήμα ούτε ευρώ.|PR CO MX DO AR BR CL CU VE PA PE UY BO CR ES JM|fir|1|#ffe07a
wse|Seoul Machine|kpop,dance,hyperpop|85|#5b2fbf|Χαν Τζι-γου|f|42|Σεούλ|Σχεδιάζει καριέρες δέκα χρόνια μπροστά, μαζί με τα διαλείμματα.|KR JP|rob|4|#7df9ff
wno|Nord Beat|dance,electronic,house,techno,synthpop|80|#0f7f8a|Άστριντ Λίντκβιστ|f|44|Στοκχόλμη|Έχει γράψει τα μισά ρεφρέν που τραγουδάς, και δεν το λέει ποτέ.|SE NO DK FI NL BE DE FR PL UA EE LV LT IS|wav|5|#d9f2f7
wbe|Beggars & Sons|indie,alternative,folk,jazz,ethno,chanson,soul|72|#3f6b3a|Νάιτζελ Άσμπι|m|66|Λονδίνο|Τρίτη γενιά ανεξάρτητων. Αφήνει τους καλλιτέχνες ήσυχους και εκείνοι μένουν.|GB IE FR IS US PT ML BJ ZA|bir|3|#f4e3c8`.split('\n').map(l=>{const f=l.split('|');return{id:f[0],n:f[1],g:f[2].split(','),pw:+f[3],c:f[4],d:f[5],dg:f[6],age:+f[7],ci:f[8],ch:f[9],co:f[10].split(' '),lg:{g:f[11],f:+f[12],b:f[4],a:f[13]},hi:'',ag:40,wl:1}}),
WLI={};
WLD_.forEach((r,i)=>{LBL[r.id]=r;WLI[r.id]=r;LLG[r.id]=r.lg;PFX['v_'+r.id]='a/W'+i});
/* ποια εταιρεία ταιριάζει: είδος, χώρα, μέγεθος */
const wPk=(a,no,fix)=>{const w=r=>(r.g[0]===a.g[0]?7:r.g.includes(a.g[0])?5:r.g.includes(a.g[1])?1.2:.03)*(r.co.includes(a.c)?2:1)*(S.A[a.id].fw>70?r.pw/70:1)*(r.id===no?0:1);if(!fix)return R.w(WLD_,w).id;const t=WLD_.reduce((s,r)=>s+w(r),0);let x=(hsh(a.id+'wl')%997)/997*t;for(const r of WLD_)if((x-=w(r))<=0)return r.id;return WLD_[0].id},
wFor=a=>!homA(a)&&a.p!=='g'&&a.p!=='n',wIn=l=>!!WLI[l];
function wldIni(){if(S.wut!==1){S.wut=1;for(const k in S.ut)if(S.t-S.ut[k]>75)delete S.ut[k]}for(const r of WLD_)if(!S.vs[r.id])S.vs[r.id]={r:0,m:[]};for(const k of['us','gb','eu','wa'])if(!S.ch[k])S.ch[k]=[];
 for(const a of ALL){const d=S.A[a.id];if(!d||d.rt||S.M[a.id]||!wFor(a)||d.l===-1)continue;if(d.l==='x'||d.l===0&&!d.wf){d.l=wPk(a,'',1);d.e=S.t+8+hsh(a.id+'we')%200}}}
function wldWk(){let nw=0;const say=(a,t)=>{if(nw<2){nw++;addN('w',t,a.id)}};
 for(const a of ALL){const d=S.A[a.id];if(d.l===-1||d.rt||S.M[a.id]||!wFor(a))continue;
  if(d.l==='x'){d.l=wPk(a);d.e=S.t+R.i(90,200);continue}
  if(!d.l){if(R.c(d.fw>50?.14:.06)){d.l=wPk(a);d.wf=0;d.e=S.t+R.i(90,200);if(d.fw>55)say(a,`${WLI[d.l].n}: νέο συμβόλαιο με ${tN(a)}`)}continue}
  if(S.t<d.e)continue;const o=d.l;
  if(wIn(o)&&R.c(.7)){d.e=S.t+R.i(90,210);if(d.fw>86&&R.c(.5))say(a,`${Oi(a)} ${a.n} ${vb(a,'ανανέωσε','ανανέωσαν')} με ${WLI[o].n}`)}
  else if(R.c(.16)){d.l=0;d.wf=1;if(d.fw>60)say(a,`${Oi(a)} ${a.n} ${vb(a,'έμεινε','έμειναν')} χωρίς εταιρεία`)}
  else{const n=wPk(a);d.l=n;d.e=S.t+R.i(90,210);if(n!==o&&d.fw>66&&LBL[o])say(a,`${Oi(a)} ${a.n} από ${LBL[o].n} σε ${WLI[d.l].n}`)}}
 /* μια διεθνής ζητάει δικό σου με μεγάλο όνομα έξω */
 if(S.t>(S.wpo||0))for(const id of R.sh(mine())){const d=S.A[id],m=S.M[id];if(d.fw<58||m.ct.e-S.t<20||S.ev.some(e=>e.k==='poach'&&e.a===id)||!R.c(.02+(d.fw-58)*.0012))continue;S.wpo=S.t+40;push('poach',{a:id,v:wPk(AR[id]),x:rn2(ask(id).adv*(1.5+R.n()))});break}}
/* ---------- charts του κόσμου ---------- */
const WEU=new Set('GR CY AL AT AZ AM BE BG HR DK EE FI FR GE DE IT LV LT LU MT MD ME MK NO PL PT RO SM RS SE CH UA TR ES NL IS BA XK SI IL'.split(' ')),WLT=new Set('PR CO MX DO AR BR CL CU VE PA PE UY BO CR'.split(' ')),
WRG={us:['ΗΠΑ',.16],gb:['Βρετανία',.045],eu:['Ευρώπη',.2]},
wAf=(k,c,g)=>k==='us'?(c==='US'?1.9:c==='CA'?1.4:c==='GB'||c==='IE'||c==='AU'||c==='PR'?1:c==='KR'||WLT.has(c)?.75:.4)*(g==='country'?2.8:g==='rap'||g==='trap'?1.35:g==='house'||g==='electronic'||g==='dance'?.7:1)
 :k==='gb'?(c==='GB'?2.7:c==='IE'?2.1:c==='US'||c==='CA'||c==='AU'?1:c==='KR'||WLT.has(c)?.45:.6)*(g==='country'||g==='reggaeton'?.5:g==='house'||g==='dance'||g==='indie'||g==='rock'?1.4:1)
 :(WEU.has(c)?1.9:c==='GB'||c==='IE'?1.15:c==='US'||c==='CA'?.85:.75)*(g==='country'?.25:/dance|house|electronic|techno|synthpop/.test(g)?1.45:g==='latin'||g==='reggaeton'?1.15:1),
wJt=(k,i)=>.6+(hsh(i+k+'j')%100)/110;
function wldCh(t){const old=k=>{const O={};(S.ch[k]||[]).forEach((r,i)=>O[r[0]]=[i+1,r]);return O},put=(k,L,n)=>{const O=old(k),nx=L.sort((a,b)=>b[1]-a[1]).slice(0,n).map(([i,v],j)=>{const o=O[i];return[i,Math.round(v),o?o[0]:0,o?Math.min(o[1][3],j+1):j+1,o?o[1][4]+1:1]});S.ch[k]=nx;return nx},B=[];
 for(const x of S.X){const w=strW(x,t);if(w>1.5e5)B.push(['x'+x[0],w,AR[x[1]].c,x[3]])}for(const m of S.my)if(m.s==='out'&&m.W>4e4&&AR[m.a])B.push(['m'+m.id,m.W,AR[m.a].c,m.g]);
 for(const k in WRG){const had=S.ch[k]&&S.ch[k].length,o=old(k),L=put(k,B.map(b=>[b[0],b[1]*WRG[k][1]*wAf(k,b[2],b[3])*wJt(k,b[0])]),40);if(had&&t>=0)L.forEach((r,i)=>{if(o[r[0]])return;if(r[0][0]==='m'){const s=sgo(+r[0].slice(1));if(!s)return;s.rg=s.rg||{};if(!s.rg[k]){s.rg[k]=i+1;line(s.a,`«${s.t}» μπήκε στο Top 40: ${WRG[k][0]}, στο ${i+1}`,'win','song',s.id)}}else{const x=S.X.find(z=>'x'+z[0]===r[0]);if(x&&r[4]===1&&homA(AR[x[1]])&&i<30)addN('w',`Ελληνική παρουσία στο Top 40, ${WRG[k][0]}: «${x[2]}», ${AR[x[1]].n}`,x[1])}});
  L.forEach((r,i)=>{if(r[0][0]==='m'){const s=sgo(+r[0].slice(1));if(s){s.rg=s.rg||{};s.rg[k]=Math.min(s.rg[k]||99,i+1)}}})}
 const A=S.XA.map(x=>{const d=S.A[x[1]];return['y'+x[0],pkW(x[4],d.fw)*1.5*Math.exp(x[6])*Math.exp(-(t-x[5])/14)*(1+.6*Math.exp(-(t-x[5])))]});for(const r of S.rl)if(r.s==='out'&&r.k!=='single'){const v=r.ids.reduce((s,i)=>s+((sgo(i)||{}).W||0),0);if(v>1e5)A.push(['r'+r.id,v])}put('wa',A,30)}
{const f=charts;charts=function(t){f(t);wldCh(t)}}
{const f=soulIni;soulIni=function(){f();wldIni()}}
{const f=soulWk;soulWk=function(){f();wldWk()}}
