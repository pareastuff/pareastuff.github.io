/* Το Σουξέ, δόση 25: η εβδομάδα σε μία λίστα, το «Κάν’ το εσύ», και τι μας χρωστάνε. Η μηχανή στο real.js και στο plan.js (do24). */
'use strict';
/* ---------- Κάν’ το εσύ ---------- */
/* ίδιος δρόμος με το πλάνο της ομάδας, με ένα πρόχειρο πλάνο μόνο για αυτή τη δουλειά */
const AK26={wr:['Τραγούδι','pr','Γράφουμε κάτι καινούριο'],rc:['Στούντιο','pr','Το ηχογραφούμε'],rl:['Κυκλοφορία','ca','Το βγάζουμε στον κόσμο'],vn:['Μαγαζί','li','Κλείνουμε σταθερή βραδιά'],rs:['Ξεκούραση','ca','Παίρνει μια ανάσα']},
LV26=[['Οικονομικά',.55],['Κανονικά',1],['Γερά',2]],
sw26=(id,l,f)=>{const m=S.M[id],o=m.pn,bd=pnU(id)*1.25*LV26[l][1];m.pn={t:S.t,e:S.t+52,sg:0,al:0,lv:0,go:'',bd,sp:0,sl:{},fr:2,tk:[]};try{const n=pnD(id).sg;m.pn.sg=n+1;return f(m.pn,n)}finally{m.pn=o}},
ak26=(id,k,sid,l,salt)=>sw26(id,l,(p,n)=>{if(sid)p.sl[n]=+sid;const z={id:'a'+(salt||0),k,i:n,t:S.t,r:S.t+5};try{return do24(id,z)}catch(x){return{w:'Αυτή τη στιγμή δεν γίνεται'}}}),
/* ποια δουλειά κρύβεται πίσω από το «επόμενο βήμα» */
kd26=a=>{const[x,y,z]=String(a||'').split('|');return x==='nr23'?['rl',y]:x==='go'&&y==='recs'?['rc',z]:x==='go'&&y==='mks'?['wr','']:x==='go'&&y==='vens'?['vn','']:x==='go'&&y==='care'?['rs','']:null},
by26=k=>{const w=sfP(AK26[k][1]),as=ASSI.find(a=>a.id===S.as);return w?w.n:as?as.n.split(' ')[0]:'Η ομάδα'},
ab26=(id,k,sid,t='Κάν’ το εσύ',c='e')=>b(t,`aa|${id}|${k}|${sid||''}`,c);
A.aa=(id,k,sid)=>{U.aa={id,k,s:sid||'',l:1,r:0};A.go('aa',id)};
/* τι περιμένουμε: [ετικέτα, τιμή], και το ρίσκο σε μία πρόταση */
const ex26=(o,x)=>{const m=S.M[o.id],a=AR[o.id],s=sgo(+(x.s||o.s)),L=[];let k='';
 if(o.k==='wr'){L.push(['Πότε',x.co?'Ντέμο σε δύο εβδομάδες':'Υπάρχει ήδη']);k='Ένα ντέμο μπορεί να μη σου αρέσει. Τότε απλώς δεν το ηχογραφείς.'}
 if(o.k==='rc'&&s){const e=est(ovr(s.q),s.id);L.push(['Πότε','Έτοιμο σε δύο εβδομάδες'],['Βαθμός ντέμο',`${e[0]} ως ${e[1]}`]);k=m.en<40?`Η ενέργεια είναι στο ${Math.round(m.en)}. Κουρασμένη φωνή, χαμηλότερος βαθμός.`:e[1]<60?'Το ντέμο δεν είναι δυνατό. Ένα καλό στούντιο το βοηθάει, δεν το σώζει.':'Κανονικό ρίσκο, το τραγούδι έχει καλή βάση.'}
 if(o.k==='rl'&&s){const e=exP(s,{wk:x.wk||5,pro:x.pro||0,clip:0});if(e){L.push(['Πού μπορεί να φτάσει',exT(e)]);const w=e.w.find(z=>!z[0])||e.w[0];k=w?w[1]+'.':'Δεν υπάρχει κάτι ανησυχητικό.'}}
 if(o.k==='vn'&&x.vb){const n=x.vb.d.length,f=x.vb.f*n;L.push(['Την εβδομάδα',eurS(f)],['Μένουν σε σένα',`${eurS(f*m.ct.live/100)} την εβδομάδα`],['Τι λέει το μαγαζί',vSay(x.vb.u)[0]]);k=m.en<50?`Η ενέργεια είναι στο ${Math.round(m.en)}. Με ${n>1?n+' βραδιές':'μία βραδιά'} θα πέσει κι άλλο.`:n>2?'Πολλές βραδιές. Θα χρειαστεί ξεκούραση σε λίγο.':'Μικρό ρίσκο, η κούραση είναι λίγη.'}
 if(o.k==='rs'){L.push(['Ενέργεια τώρα',Math.round(m.en)]);k='Κανένα ρίσκο. Τα live συνεχίζουν κανονικά.'}
 return[L,k]};
V.aa=id=>{const o=U.aa;if(!o||o.id!==id||!S.M[id])return none('Κάν’ το εσύ','Δεν υπάρχει κάτι να γίνει τώρα.');const K=AK26[o.k],x=ak26(id,o.k,o.s,o.l,o.r),a=AR[id],h=bar('Κάν’ το εσύ'),wt=x.w!=null?x.w:x.drop?x.drop:x.dn?'Έχει γίνει ήδη':'',s=sgo(+(x.s||o.s));
 const top=`<div class="hd26">${fc(id)}<span class="mn"><b>${s?`«${esx(s.t)}»`:K[0]}</b><small>${esx(a.n)}. ${K[2]}</small></span></div>`;
 if(wt)return h+`<div class="st" style="padding-top:14px">${top}<div class="c"><b>Όχι τώρα</b><p>${esx(wt)}.</p></div>${b('Εντάξει','back','o w')}</div>`;
 const[L,k]=ex26(o,x),free=!x.co;
 return h+`<div class="st" style="padding-top:14px">${top}${['wr','rc','rl'].includes(o.k)?seg(LV26.map((z,i)=>[i,z[0]]),o.l,'aal'):''}
 <div class="c ak26"><small>${esx(by26(o.k))} προτείνει</small><h2>${esx(x.tx)}</h2>${kv([['Κοστίζει',free?'Τίποτα':eur(x.co)],free?0:['Μένουν στο ταμείο',`<span class="${S.cash-x.co<wkCost()*8?'neg':''}">${eurS(S.cash-x.co)}</span>`],...L])}<p class="rk26"><b>Ρίσκο:</b> ${esx(k)}</p></div>
 ${x.no&&x.co>S.cash?`<p class="neg"><b>${esx(x.no)}.</b></p>`:x.no&&S.cash-x.co<wkCost()*6?'<p class="dn">Μετά από αυτό το ταμείο μένει χαμηλά.</p>':''}
 ${b('Ναι, προχώρα','aay','e w',x.co>S.cash?' disabled':'')}<div class="row">${b('Άλλη πρόταση','aar','o')}${b('Θα το κάνω εγώ','aam','o')}</div></div>`};V.aa.nav=1;
A.aal=l=>{U.aa.l=+l;draw(1)};A.aar=()=>{U.aa.r=(U.aa.r||0)+1;draw(1)};
A.aam=()=>{const o=U.aa;U.st.pop();const M={wr:()=>A.go('mks',o.id),rc:()=>A.go('recs',o.s),rl:()=>A.nr23(o.s),vn:()=>A.go('vens'),rs:()=>A.go('care',o.id)};draw();M[o.k]()};
A.aay=()=>{const o=U.aa,c0=S.cash;let t='';sw26(o.id,o.l,(p,n)=>{if(o.s)p.sl[n]=+o.s;const x=do24(o.id,{id:'a'+(o.r||0),k:o.k,i:n,t:S.t,r:S.t+5});if(!x.go||x.co>S.cash)return;x.go();t=x.tx});if(!t)return toast('Κάτι άλλαξε. Δες ξανά την πρόταση.');note(o.id,t);U.aa=null;U.st.pop();save();draw();toast('Έγινε. '+t+'.')};
/* ---------- η εβδομάδα σε μία λίστα ---------- */
/* κάθε γραμμή: [σημασία, πρόσωπο, τίτλος, εξήγηση, [κουμπί, ενέργεια], δουλειά για το «Κάν’ το εσύ», κλειδί για να φύγει] */
const wl26=()=>{const L=[],ad=(p,f,t,s,bt,k,x)=>L.push({p,f,t,s,bt,k,x}),hide=S.rmx||{},sn=new Set();
 for(const e of S.ev){const lt=e.dl<=S.t,kp=EV[e.k].keep;ad((lt?200:EV[e.k].big?150:125)-(kp?30:Math.min(20,(e.dl-S.t)*4)),fc(evF(e)),esx(evT(e)),kp?'Χωρίς βιασύνη':lt?'<span class="dn">Τελευταία εβδομάδα</span>':`${e.dl-S.t===1?'Μένει':'Μένουν'} ${wks(e.dl-S.t)}`,['Αποφάσισε','dcg|'+e.id])}
 for(const o of ofL23()){const lt=o.x<=S.t;ad(lt?190:105,fc(o.a),`${esx(o.n)}, ${eurS(o.f)}`,`${esx(AR[o.a].n)}, σε ${wks(o.t-S.t)}. ${lt?'<span class="dn">Χάνεται τώρα</span>':ofW23(o)[0]||'Πρόταση για live'}`,['Δέξου','gok|'+o.id],null,['Όχι','gno|'+o.id])}
 for(const{id,z}of pq24()){const x=do24(id,z);if(x.dn||x.w!=null||x.drop)continue;sn.add(id);ad(118,fc(id),esx(TK[z.k][0]),`${esx(AR[id].n)}. ${esx(x.tx||'')}${x.co?', '+eurS(x.co):''}`,['Δες το πλάνο','go|pln|'+id])}
 for(const id of mine()){if(S.ev.some(e=>e.a===id)&&S.ev.length>2)continue;const N=nx23(id,sg23(id)),k=kd26(N[3]);if(!N[2]||N[3]&&/^(dcg|at23)\|/.test(N[3])||/^Όλα πάνε|^Φτιάξτε πλάνο/.test(N[0])||sn.has(id))continue;const q={rs:112,rl:92,rc:82,wr:74,vn:62};ad(k?q[k[0]]:/συμβόλαιο/.test(N[0])?116:58,fc(id),k&&k[1]?N[0]:`${esx(AR[id].n)}`,k&&k[1]?`${esx(AR[id].n)}. ${N[1]}`:`${N[0]}. ${N[1]}`,[N[2],N[3]],k?[id,...k]:null)}
 for(const r of remind()){if(hide[rmK(r)]||/προτάσεις για live|πρόταση για live/.test(r[1]))continue;const id=String(r[3]);if(S.M[id]&&/^(art|con|care|newrel)$/.test(r[2])&&r[0]<9)continue;if(/ντέμο\. Δες/.test(r[1])&&mine().length)continue;ad(r[0]*13,`<span class="mk">${ic(/ταμείο|Φόρ|φόρο|άκρη/.test(r[1])?'co':r[2]==='tab'?'fan':'star')}</span>`,esx(r[1]),'',['Δες το',r[2]==='tab'?'tab|'+r[3]:r[2]==='newrel'?'nr|'+r[3]:'go|'+r[2]+'|'+r[3]],null,['Όχι τώρα','rmx|'+rmK(r)])}
 return L.sort((a,b)=>b.p-a.p)},
wr26=x=>`<div class="wr26"><div class="h">${x.f}<span class="mn"><b>${x.t}</b>${x.s?`<small>${x.s}</small>`:''}</span></div><div class="row">${x.k?ab26(...x.k)+b('Εγώ',x.bt[1],'o'):b(x.bt[0],x.bt[1],'e')+(x.x?b(x.x[0],esx(x.x[1]),'o'):'')}</div></div>`,
wk26=()=>{const L=wl26(),op=U.wk26,n=op?L.length:3,mr=L.length-3;return`<section class="c wk26"><div class="sp"><h2>Αυτή την εβδομάδα</h2>${L.length?`<span class="pl23 ok">${L.length}</span>`:''}</div>${L.length?L.slice(0,n).map(wr26).join(''):'<p>Δεν σε χρειάζεται κανείς. Πάτα «Επόμενη εβδομάδα».</p>'}${mr>0?`<button class="mo23" data-a="wkm" aria-expanded="${!!op}">${op?'Μόνο τα τρία πρώτα':mr===1?'Κι άλλο ένα, πιο μικρό':`Κι άλλα ${mr}, πιο μικρά`}</button>`:''}</section>`};
A.wkm=()=>{U.wk26=U.wk26?0:1;draw(1)};
{const f=V.of;V.of=()=>{const h=f(),i=h.indexOf('<main class="st">');if(i<0||!S||!mine().length)return h;const T=document.createElement('template');T.innerHTML=h.slice(i);const M=T.content.querySelector('main'),q=s=>[...M.children].filter(x=>x.matches(s)),A_=[],R_=[];
 /* όσα έγιναν γραμμές στη λίστα δεν γράφονται δεύτερη φορά */
 for(const x of q('.oc23'))if(!x.querySelector('[data-a^="ec23"]'))x.remove();
 for(const x of q('h2')){const t=x.textContent;if(/^Θέλουν απόφαση$|μην ξεχάσεις$/.test(t)){const n=x.nextElementSibling;if(n)n.remove();x.remove()}}
 const first=q('h2').find(x=>/^Διάλεξε τους/.test(x.textContent));if(first){A_.push(first);let n=first.nextElementSibling;while(n&&(n.tagName==='P'||n.matches('.st'))){A_.push(n);n=n.nextElementSibling}}
 const fs=q('.fs14'),hi=q('.hint'),kp=q('.kpi'),qk=q('.qk14'),up=q('h2').find(x=>x.textContent==='Ετοιμάζονται'),U_=up?[up,up.nextElementSibling]:[],K=new Set([...A_,...fs,...hi,...kp,...qk,...U_]);for(const x of M.children)if(!K.has(x))R_.push(x);
 const s=L=>L.map(x=>x.outerHTML).join('');
 return h.slice(0,i)+`<main class="st">${s(A_)}${s(fs)}${wk26()}${s(hi)}${s(kp)}${s(qk)}${s(U_)}${R_.length?`<details class="mo26"${U.of26||S.td>=0&&S.td<99?' open':''}><summary data-a="ofm">Όλο το γραφείο</summary><div class="st">${s(R_)}</div></details>`:''}</main>`};for(const k of['nav','ft'])if(f[k]!=null)V.of[k]=f[k]}
A.ofm=()=>{setTimeout(()=>{const d=$('.mo26');U.of26=d&&d.open?1:0},0)};
/* ---------- στη σελίδα του καλλιτέχνη και του τραγουδιού ---------- */
{const f=V.art;V.art=id=>{const h=f(id);if(!S.M[id])return h;return h.replace(/(<div class="nx23">[\s\S]*?)(<button data-a="([^"]*)">)([^<]*)(<\/button><\/div>)/,(m,a,bt,ac,t,z)=>{const k=kd26(ac);return k?`${a}<button data-a="aa|${id}|${k[0]}|${k[1]}">Κάν’ το εσύ</button><button class="g26" data-a="${ac}">${t}</button></div>`:m})};V.art.nav=f.nav;V.art.ft=f.ft}
{const f=V.song;V.song=id=>{const h=f(id),s=sgo(+id);if(!s||!['demo','ok'].includes(s.s))return h;const a=S.M[s.a]?s.a:S.M[s.fr]?s.fr:S.M[s.own]?s.own:0;if(!a)return h;const k=s.s==='ok'?'rl':'rc',i=h.indexOf('<div class="st"');if(i<0)return h;const j=h.indexOf('>',i)+1;return h.slice(0,j)+`<button class="r aa26" data-a="aa|${a}|${k}|${s.id}"><span class="mk">${ic('fan')}</span><span class="mn"><b>Κάν’ το εσύ</b><small>${k==='rl'?'Η ομάδα διαλέγει πότε βγαίνει, εξώφυλλο και προώθηση':`Η ομάδα διαλέγει στούντιο και παραγωγό για ${tN(AR[a])}`}</small></span>${ic('go')}</button>`+h.slice(j)};V.song.nav=f.nav;V.song.ft=f.ft}
/* ---------- τι μας χρωστάνε και ο φόρος ---------- */
const mn26=(a,z)=>du26(a,z),dc26=()=>{const t=du26(1);if(!rl26()||S.t26>=yr()&&!t&&!S.tax&&(S.d26??-99)>S.t-3)return'';const T=S.tax&&S.tax.p.some(p=>!p[2])?S.tax:null,e=te26();
 return`<h2>Τι έρχεται και τι χρωστάς</h2><div class="c"><h3>Σου χρωστάνε ${eur(Math.max(0,t))}</h3><small>Οι πλατφόρμες πληρώνουν μετά από δυόμισι μήνες, τα μαγαζιά μετά από δύο εβδομάδες. Τα ποσοστά των καλλιτεχνών έχουν ήδη αφαιρεθεί.</small>${kv([['Αυτόν τον μήνα',eurS(mn26(1,4))],['Τον επόμενο',eurS(mn26(5,8))],['Αργότερα',eurS(mn26(9,60))]])}${t>=500?b(U.cf==='fac'?`Σίγουρα; Παίρνεις ${eurS(t*.92)}`:'Πάρ’ τα τώρα, με 8% λιγότερα','fac','o w'):''}</div>
 <div class="c"><h3>Φόρος</h3>${T?`<p>Για το ${T.y}: ${eur(T.n)}, σε τρεις δόσεις.</p>${kv(T.p.map((p,i)=>[`${i+1}η δόση`,p[2]?'Πληρώθηκε':`${eurS(p[1])}, ${wkN(p[0])}`]))}`:''}${yr()<=(S.t26??0)?'<p>Φέτος δεν μετράει. Αρχίζει με τη νέα χρονιά.</p>':e?`<p>Αν η χρονιά έκλεινε σήμερα, θα πλήρωνες περίπου <b>${eurS(e)}</b>. Βγαίνει 22% από το κέρδος, και πληρώνεται την επόμενη χρονιά.</p>`:`<p>Ως τώρα δεν βγαίνει φόρος για φέτος.${S.txl?` Από παλιές ζημιές αφαιρούνται ${eurS(S.txl)}.`:''}</p>`}</div>`};
A.fac=()=>{if(U.cf!=='fac'){U.cf='fac';return draw(1)}U.cf=0;const v=fac26();save();draw(1);toast(v?`Μπήκαν ${eurS(v)}.`:'Δεν υπάρχει κάτι να εισπράξεις.')};
{const f=V.mon;V.mon=()=>{const h=f(),i=h.indexOf('<h2>Ποιος φέρνει κέρδος'),x=dc26();return i<0||!x?h:h.slice(0,i)+x+h.slice(i)};V.mon.nav=f.nav;V.mon.ft=f.ft}
/* κάτω από το αποτέλεσμα της εβδομάδας: τι χρωστάνε */
function kpi(){const t=du26(1),h=kpi_();return t>300?h.replace(/(<b class="big[^"]*">[^<]*<\/b><span>)([^<]*)(<\/span>)/,(m,a,x,c)=>a+`Σου χρωστάνε ${eurS(t)}`+c):h}
HX.aa=['Κάν’ το εσύ','Το γραφείο',['Η ομάδα διαλέγει όλα τα μικρά: δημιουργό, στούντιο, εξώφυλλο, μαγαζί. Εσύ βλέπεις πόσο κοστίζει, τι περιμένουν και τι ρισκάρεις.','Όσο καλύτεροι οι άνθρωποί σου, τόσο καλύτερες οι προτάσεις.','Αν δεν σου αρέσει, ζήτα άλλη πρόταση ή κάν’ το μόνος σου.']];HXS.aa='aa';
HP.of='Εδώ είναι τα τρία πράγματα που αξίζουν την προσοχή σου. Με το «Κάν’ το εσύ» τα αναλαμβάνει η ομάδα. Μετά πάτα «Επόμενη εβδομάδα».';
/* τελευταίο αρχείο του παιχνιδιού: το πρώτο σχέδιο */
draw();
