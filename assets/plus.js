/* Σειρά σου!: πρόοδος, «Συνέχισε», φίλτρα, βοηθός, πιόνι, τρόπαια, πρόκληση της μέρας, εποχές.
   Διαβάζει μόνο ό,τι έχουν σώσει τα παιχνίδια σε αυτή τη συσκευή και δεν γράφει ποτέ πάνω τους. */
const J=(k,d=null)=>{try{const v=JSON.parse(localStorage.getItem(k));return v==null?d:v}catch(e){return d}},JS=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
const safe=(f,d)=>{try{const v=f();return v==null?d:v}catch(e){return d}},H=t=>String(t).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt()+';');
let ALL=[];const byId=i=>ALL.find(g=>g.id===i),few=(n,a,b)=>n===1?'1 '+a:n+' '+b;
const opens=()=>J('seira-open',{});
/* ---------- τι κρατάει το κάθε παιχνίδι: s σύντομα, l πιο αναλυτικά, m αριθμός που ανεβαίνει όσο παίζεις ---------- */
const best=(L,k)=>L.filter(Boolean).sort((a,b)=>(b[k]||0)-(a[k]||0))[0];
const PRG={
 dragrace(){const M=J('drq2-meta'),G=J('drq2-save');if(!M||!(M.queens||[]).length)return;const S=G&&G.season,h=M.hof||[],w=h.filter(x=>x.place===1).length,T={allstars:'All Stars',qotw:'Queen of the World'};
  return{s:S?'Επεισόδιο '+S.ep:w?few(w,'κορώνα','κορώνες'):h.length?few(h.length,'σεζόν','σεζόν'):'Έτοιμη η queen',l:S?`${T[S.type]||'Season'} ${S.no}, επεισόδιο ${S.ep}`:w?`Έχεις ${few(w,'κορώνα','κορώνες')}`:'Η queen σου σε περιμένει',m:h.length*100+(S?S.ep:0)}},
 draglife(){const B=J('dragLife1');if(!B||!(B.lives||[]).length)return;const l=B.lives[B.cur]||B.lives[0];return{s:l.w?`Χρόνος ${l.y}, εβδ. ${l.w}`:'Μόλις ξεκίνησε',l:(l.dn?l.dn+', ':'')+(l.w?`χρόνος ${l.y}, εβδομάδα ${l.w}`:'μόλις ξεκινάει'),m:B.lives.reduce((a,x)=>a+x.y*30+x.w,0)}},
 topmodel(){const G=J('topmodel-save-v1');if(!G||!(G.models||[]).length)return;const c=G.cyc&&!G.cyc.done?G.cyc:null,n=G.models.reduce((a,m)=>a+(m.history||[]).length,0);return{s:c?'Εβδομάδα '+Math.max(1,c.week):n?few(n,'σεζόν','σεζόν'):'Έτοιμο το μοντέλο',l:c?`Cycle ${c.num}, εβδομάδα ${Math.max(1,c.week)}`:'Διάλεξε την επόμενη διοργάνωση',m:n*100+(c?c.week:0)}},
 masterchef(){const S=J('masterchef2-season'),h=J('masterchef-hall',[]);if(!S&&!h.length)return;const on=S&&S.sc!=='start'&&!['over','finres'].includes(S.sc);return{s:on?`Επεισόδιο ${S.ep} από ${S.NE}`:few(h.length||1,'σεζόν','σεζόν'),l:on?`Επεισόδιο ${S.ep} από ${S.NE}`:'Έτοιμη η επόμενη σεζόν',m:h.length*100+(on?S.ep:0)}},
 primetime(){const S=J('primetime.save');if(!S)return;return{s:'Σεζόν '+S.season,l:`${S.name}, σεζόν ${S.season}`+(S.week?`, εβδομάδα ${S.week}`:''),m:S.season*100+(S.week||0)}},
 ploio(){const W=J('to-teleftaio-ploio-10');if(!W)return;const n=Object.keys(W.done||{}).length;if(!n&&!W.G)return;return{s:n+' από 10 ιστορίες',l:W.G&&!W.G.end?`${n} από 10 ιστορίες, και μία στη μέση`:`Έλυσες ${n} από τις 10 ιστορίες`,m:n}},
 velonia(){const G=J('velonia-game4'),s=J('velonia-ss',{n:0});if(!G&&!s.n)return;const on=G&&!G.over;return{s:on?'Επεισόδιο '+G.ep:few(s.n||1,'σεζόν','σεζόν'),l:on?`Επεισόδιο ${G.ep}, μένετε ${G.alive.length}`:'Έτοιμη η επόμενη σεζόν',m:s.n*100+(on?G.ep:0)}},
 rififi(){const W=J('to-rififi-1');if(!W||!W.started)return;const e=!!W.end;return{s:e?'Βρήκες τέλος':`Δουλειά ${W.ch+1} από 10`,l:e?'Έφτασες σε τέλος. Υπάρχουν άλλα τρία.':`Δουλειά ${W.ch+1} από τις 10`,m:W.ch+(e?1:0)}},
 trapezi(){const L=[0,1,2,3].map(i=>J('protoTrapezi.slot'+i)).filter(s=>s&&s.season),s=best(L,'at');if(!s)return;return{s:s.over?'Έφτασες σε τέλος':'Σεζόν '+s.season,l:s.over?'Έφτασες σε τέλος':`Σεζόν ${s.season}, βδομάδα ${s.week}`,m:Math.max(...L.map(x=>x.season*10+x.week))}},
 soldout(){const X=J('soldout_save_v1');if(!X)return;const L=(X.slots||[]).filter(Boolean),s=(X.slots||[])[X.last]||L[0];if(!s)return;return{s:`Έτος ${s.year}, εβδ. ${s.week}`,l:`${s.company.n}, έτος ${s.year}, εβδομάδα ${s.week}`,m:L.reduce((a,x)=>a+(x.shows||0),0)}},
 koumpi(){const X=J('koumpi_save_v1'),L=X?(X.slots||[]).filter(Boolean):[];if(!L.length)return;const x=best(L,'when'),S=x.S,c=x.car||{},v=c.vc;return{s:S?`Σεζόν ${S.season}, εβδ. ${S.week+1}`:v?'Μετά το σόου':few(c.season||1,'σεζόν','σεζόν'),l:S?`${S.role==='voice'?'Στη σκηνή':'Στην καρέκλα'}, σεζόν ${S.season}, εβδομάδα ${S.week+1} από ${S.weeks.length}`:v?'Η καριέρα σου μετά το σόου':'Έτοιμη η επόμενη σεζόν',m:L.reduce((a,y)=>a+(y.S?y.S.season*100+y.S.week:((y.car||{}).season||1)*100+60+(((y.car||{}).vc||{}).month||0)),0)}},
 eisitirio(){const X=J('xoris-eisitirio'),g=X&&(X.slots||[])[X.cur];if(!g)return;const h=Object.values(g.heroes||{}),d=h.filter(x=>x.done).length,c=g.heroes[g.cur];if(!h.length)return;return{s:c&&!c.done?'Μέρα '+c.day:`${d} από 4 ταξίδια`,l:c&&!c.done?`Στον δρόμο, μέρα ${c.day}`:`Τελείωσες ${d} από τα 4 ταξίδια`,m:h.reduce((a,x)=>a+Math.max(0,(x.route||[]).indexOf(x.at)),0)}},
 rantevou(){const L=[0,1,2,3].map(i=>J('ep7:s'+i)).filter(s=>s&&s.made),s=best(L,'t');if(!s)return;return{s:s.end?'Βρήκες τέλος':s.wk?`Ραντεβού ${s.wk} από 7`:'Στην αρχή',l:s.end?'Έφτασες σε τέλος':s.wk?`Ραντεβού ${s.wk} από τα 7`:'Μόλις έφτιαξες το προφίλ σου',m:L.reduce((a,x)=>a+(x.wk||0),0)}}
};
const prog=id=>PRG[id]?safe(PRG[id],null):null,played=id=>!!(prog(id)||opens()[id]);
/* ---------- τρόπαια ---------- */
const hofP=()=>(J('drq2-meta',{}).hof||[]).map(h=>h.place),lives=()=>J('dragLife1',{lives:[]}).lives,sos=()=>(J('soldout_save_v1',{}).slots||[]).filter(Boolean),tps=()=>[0,1,2,3].map(i=>J('protoTrapezi.slot'+i)).filter(Boolean),eis=()=>(J('xoris-eisitirio',{}).slots||[]).filter(Boolean),kos=()=>(J('koumpi_save_v1',{}).slots||[]).filter(Boolean),plo=()=>Object.keys(J('to-teleftaio-ploio-10',{}).done||{}).length,rif=()=>J('to-rififi-1',{}),st=()=>J('seira-st',{rolls:0,days:0});
const TRO=[
 ['','zari','Τυχερός','Ρίξε το ζάρι 10 φορές',()=>st().rolls>=10],
 ['','exer','Εξερευνητής','Άνοιξε 8 διαφορετικά παιχνίδια',()=>Object.keys(opens()).length>=8],
 ['','prok','Επτά στις επτά','Κάνε 7 προκλήσεις της μέρας',()=>st().days>=7],
 ['giatinparea','par3','Η παρέα μαζεύτηκε','Άνοιξε 3 φορές το «Για την Παρέα»',()=>(opens().giatinparea||0)>=3],
 ['dragrace','dr4','Στον τελικό','Φτάσε στις τέσσερις πρώτες',()=>hofP().some(p=>p<=4)],
 ['dragrace','dr1','Πρώτη κορώνα','Κέρδισε μια σεζόν',()=>hofP().includes(1)],
 ['draglife','dl1','Ένας χρόνος drag','Φτάσε στον δεύτερο χρόνο',()=>lives().some(l=>l.y>=2)],
 ['draglife','dl2','Βασίλισσα της πόλης','Μάζεψε όνομα 340',()=>lives().some(l=>l.nm>=340)],
 ['topmodel','tm1','Πρώτη φωτογράφιση','Κάνε την πρώτη σου φωτογράφιση',()=>!!J('topmodel-save-v1',{ach:{}}).ach.first_shoot],
 ['topmodel','tm2','Στην κορυφή','Κέρδισε μια διοργάνωση',()=>!!J('topmodel-save-v1',{ach:{}}).ach.winner],
 ['masterchef','mc3','Στην τριάδα','Τερμάτισε στους τρεις πρώτους',()=>J('masterchef-hall',[]).some(p=>p>0&&p<=3)],
 ['masterchef','mc1','Πρώτος σεφ','Κέρδισε τη σεζόν',()=>J('masterchef-hall',[]).includes(1)],
 ['primetime','pt1','Στον αέρα','Τελείωσε την πρώτη σου σεζόν',()=>(J('primetime.save',{}).car||[]).length>0||J('primetime.records',[]).length>0],
 ['primetime','pt2','Πρώτο κανάλι','Βγες πρώτος στην τηλεθέαση',()=>J('primetime.records',[]).some(r=>r.r===1)],
 ['ploio','pl1','Πρώτη υπόθεση','Λύσε μία ιστορία',()=>plo()>=1],
 ['ploio','pl5','Φόβος του νησιού','Λύσε 5 ιστορίες',()=>plo()>=5],
 ['ploio','pl10','Το τελευταίο γράμμα','Λύσε και τις 10 ιστορίες',()=>plo()>=10],
 ['velonia','ve1','Πρώτη σεζόν','Τελείωσε μια σεζόν',()=>J('velonia-ss',{n:0}).n>=1],
 ['velonia','ve2','Χρυσή βελόνα','Κέρδισε τη σεζόν',()=>J('velonia-game4',{}).over==='win'],
 ['rififi','ri5','Στα μισά','Φτάσε στην 6η δουλειά',()=>rif().ch>=5||!!rif().end],
 ['rififi','ri10','Ποια έσωσες;','Φτάσε σε ένα τέλος',()=>!!rif().end],
 ['trapezi','tr2','Άντεξες','Φτάσε στη δεύτερη σεζόν',()=>tps().some(s=>s.season>=2)],
 ['trapezi','tr0','Δεν χρωστάς','Ξεπλήρωσε όλο το χρέος',()=>tps().some(s=>s.season&&s.debt<=0)],
 ['trapezi','tre','Πρώτο όνομα','Φτάσε σε ένα τέλος',()=>(J('protoTrapezi.meta',{}).won||[]).length>0],
 ['soldout','so1','Πρώτη βραδιά','Κάνε μία συναυλία',()=>sos().some(s=>s.shows>=1)],
 ['soldout','so2','Sold out','Γέμισε έναν χώρο ως την τελευταία θέση',()=>sos().some(s=>(s.history||[]).some(h=>h.cap&&h.sold>=h.cap))],
 ['koumpi','ko1','Ζωντανά','Φτάσε ως τα live',()=>kos().some(x=>x.S&&['live','final'].includes(((x.S.weeks||[])[x.S.week]||{}).type)||x.car&&((x.car.history||[]).length>0||x.car.vc&&x.car.vc.place<=8))],
 ['koumpi','ko2','Η φωνή της χρονιάς','Κέρδισε μια σεζόν',()=>kos().some(x=>x.car&&(x.car.wins>0||x.car.vc&&x.car.vc.win))],
 ['eisitirio','ei1','Γύρισες τον κόσμο','Τελείωσε ένα ταξίδι',()=>eis().some(g=>Object.keys((g.album||{}).ends||{}).length>0)],
 ['rantevou','ra1','Ένα τέλος','Φτάσε στο τέλος με κάποιον',()=>Object.keys(J('ep7:album',{})||{}).length>0]
];
/* ό,τι κέρδισες μένει, ακόμα κι αν ξεκινήσεις ένα παιχνίδι από την αρχή */
function troCheck(){const had=J('seira-tro',[]),now=TRO.filter(t=>had.includes(t[1])||safe(t[4],false)).map(t=>t[1]),fresh_=now.filter(k=>!had.includes(k));if(fresh_.length)JS('seira-tro',now);return{n:now,f:fresh_}}
const cup=on=>`<svg viewBox="0 0 80 84" aria-hidden="true"><g stroke="${INK}" stroke-width="4.5" stroke-linejoin="round"><path d="M20 14H7q0 24 18 27M60 14h13q0 24-18 27" fill="none" stroke-width="13"/><path d="M20 14H7q0 24 18 27M60 14h13q0 24-18 27" fill="none" stroke="${on?'#f5a800':'#cdbb95'}" stroke-width="5"/><path d="M16 6h48v24q0 24-24 26Q16 54 16 30Z" fill="${on?'#ffcd38':'#e2d3b0'}"/><path d="M34 55h12v11H34Z" fill="${on?'#f5a800':'#cdbb95'}"/><path d="M22 66h36v12H22Z" fill="${on?'#6b3fd6':'#a99b7f'}"/></g>${on?'<path d="M24 13v17q0 9 5 14" fill="none" stroke="#fff3bf" stroke-width="5" stroke-linecap="round"/>':''}</svg>`;
function shelf(){const T=troCheck().n,L=[...TRO].sort((a,b)=>T.includes(b[1])-T.includes(a[1]));open_('Τα τρόπαιά σου',`<p class="lead">${T.length?`Έχεις ${T.length} από τα ${TRO.length}.`:`Άδειο ακόμα. Σε περιμένουν ${TRO.length}.`}</p><div class="shf">${L.map(t=>{const on=T.includes(t[1]),g=byId(t[0]);return`<div class="tr${on?'':' off'}"><div class="cu">${cup(on)}<img src="${g?dir(g):''}icon-192.png?v=6" alt=""></div><b>${t[2]}</b><span>${t[3]}</span></div>`}).join('')}</div><p class="tip">Μετράνε όσα παίζεις από αυτή τη σελίδα, σε αυτή τη συσκευή.</p>`)}
/* ---------- πιόνι ---------- */
const S_=`stroke="#1d1033" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"`;
const HAT={
 none:['Χωρίς','',null],
 party:['Πάρτι',`<path d="M8 4L15-11L22 4Q15 7 8 4Z" fill="#ff4f6d" ${S_}/><path d="M10.500 -1q4.500 2 9 0" stroke="#fff" stroke-width="2.200" fill="none"/><circle cx="15" cy="-11" r="2.600" fill="#ffd257" ${S_}/>`,null],
 santa:['Άη Βασίλης',`<path d="M7 3Q9-11 19-10Q26-8 26 0L23 1Q22-3 19-3L23 3Z" fill="#e5283f" ${S_}/><rect x="4.500" y="1" width="21" height="5" rx="2.500" fill="#fff" ${S_}/><circle cx="25" cy="1.500" r="3" fill="#fff" ${S_}/>`,()=>season()==='xmas','Μόνο τα Χριστούγεννα'],
 cap:['Εξερευνητής',`<path d="M6 4Q6-7 15-7T24 4Z" fill="#2f9be8" ${S_}/><path d="M22 4h10q0-4-8-4" fill="#1d6fb8" ${S_}/>`,()=>Object.keys(opens()).length>=4,'Άνοιξε 4 παιχνίδια'],
 crown:['Κορώνα',`<path d="M6 4L4-8L10-3L15-11L20-3L26-8L24 4Z" fill="#ffcd38" ${S_}/><circle cx="15" cy="0" r="1.800" fill="#ff4f6d"/>`,()=>has('dr1')||has('dl2'),'Κέρδισε μια σεζόν στο Drag Race ή γίνε βασίλισσα της πόλης στο Drag Life'],
 chef:['Σεφ',`<path d="M8 4V-2Q2-3 4-8Q7-12 11-9Q15-14 19-9Q24-12 26-8Q28-3 22-2V4Z" fill="#fff" ${S_}/>`,()=>has('mc3'),'Μπες στην τριάδα στο MasterChef'],
 captain:['Καπετάνιος',`<path d="M5 0Q4-9 15-9T25 0Z" fill="#fff" ${S_}/><path d="M6-1h18v5H6Z" fill="#1c3f7a" ${S_}/><circle cx="15" cy="-5" r="1.800" fill="#ffcd38"/>`,()=>has('pl1'),'Λύσε μία ιστορία στο Τελευταίο Πλοίο'],
 bandit:['Μάσκα',`<path d="M5 8Q15 5 25 8Q26 14 20 14Q16 14 15 11Q14 14 10 14Q4 14 5 8Z" fill="#6b3fd6" ${S_}/><circle cx="10.500" cy="10.500" r="1.500" fill="#fff"/><circle cx="19.500" cy="10.500" r="1.500" fill="#fff"/>`,()=>has('ri5'),'Φτάσε στην 6η δουλειά στο Ριφιφί'],
 flower:['Γαρίφαλο',`<path d="M15 5V-1" ${S_}/><path d="M15-1q-8 1-7-5q-2-5 4-5q3-4 6 0q6 0 4 5q1 6-7 5Z" fill="#e5283f" ${S_}/><path d="M12-7q3 3 6 0" stroke="#1d1033" stroke-width="1.600" fill="none"/>`,()=>has('tr2'),'Φτάσε στη δεύτερη σεζόν στο Πρώτο Τραπέζι'],
 rock:['Ροκ σταρ',`<path d="M9.500 5l1.800 3.600 4 .5-2.900 2.700.8 3.900-3.700-1.900-3.500 1.900.7-3.900L3.800 9.100l3.900-.5ZM20.500 5l1.800 3.600 4 .5-2.900 2.700.8 3.900-3.700-1.900-3.500 1.900.7-3.900-2.900-2.700 3.900-.5Z" fill="#ffd23c" stroke="#1d1033" stroke-width="1.800" stroke-linejoin="round"/>`,()=>has('so1'),'Κάνε μία συναυλία στο Sold Out'],
 beret:['Σχεδιαστής',`<path d="M4 3Q0-6 13-8Q28-9 27-1Q25 4 15 4Z" fill="#12a06a" ${S_}/><path d="M14-8l1-4" ${S_}/>`,()=>has('ve1'),'Τελείωσε μια σεζόν στη Βελονιά'],
 wizard:['Μάγος',`<path d="M7 3Q12-6 13-13Q22-8 23 3Z" fill="#3b2ac0" ${S_}/><path d="M1 4Q15 9 29 4Q26 0 23 2Q15 5 7 2Q4 0 1 4Z" fill="#5b46e0" ${S_}/><path d="M16-5l1 2 2 .3-1.500 1.400.4 2-1.900-1-1.900 1 .4-2L13-2.700l2-.3Z" fill="#ffd23c"/>`,()=>st().days>=3,'Κάνε 3 προκλήσεις της μέρας']
};
const COL=[['#5b46e0','Μωβ'],['#ff4f6d','Κόκκινο'],['#1fa7e0','Γαλάζιο'],['#2eb872','Πράσινο'],['#ff9a2e','Πορτοκαλί'],['#ff7fc0','Ροζ'],['#ffcd38','Χρυσό',()=>troCheck().n.length>=8,'Μάζεψε 8 τρόπαια'],['rain','Ουράνιο τόξο',()=>st().days>=7,'Κάνε 7 προκλήσεις της μέρας']];
const has=k=>J('seira-tro',[]).includes(k),pw=()=>Object.assign({c:'#5b46e0',h:'none'},J('seira-pawn',{}));
const pawnSvg=(p=pw())=>{const c=p.c==='rain';return`<svg viewBox="-6 -16 42 63" aria-hidden="true">${c?'<defs><linearGradient id="rn" x1="0" y1="0" x2="0" y2="1"><stop offset=".1" stop-color="#ff4f6d"/><stop offset=".3" stop-color="#ff9a2e"/><stop offset=".5" stop-color="#ffd23c"/><stop offset=".7" stop-color="#2eb872"/><stop offset=".9" stop-color="#3f7ff0"/></linearGradient></defs>':''}<path d="M15 2a9 9 0 0 1 6 16c1 9 3 15 7 19v7H2v-7c4-4 6-10 7-19A9 9 0 0 1 15 2Z" fill="${c?'url(#rn)':p.c}" stroke="#1d1033" stroke-width="3.5" stroke-linejoin="round"/>${(HAT[p.h]||HAT.none)[1]}</svg>`};
function pawnBox(){troCheck();const p=pw(),ok=f=>!f||safe(f,false);
 open_('Το πιόνι σου',`<div class="pwb"><div class="pwv" id="pwv">${pawnSvg(p)}</div><h3>Χρώμα</h3><div class="pwc">${COL.map(([c,n,f],i)=>`<button data-c="${i}" class="${ok(f)?'':'lk'}" aria-pressed="${p.c===c}" aria-label="${n}" style="background:${c==='rain'?'linear-gradient(#ff4f6d,#ff9a2e,#ffd23c,#2eb872,#3f7ff0)':c}">${ok(f)?'':LOCK}</button>`).join('')}</div><h3>Στο κεφάλι</h3><div class="pwh">${Object.entries(HAT).map(([k,[n,,f]])=>`<button data-h="${k}" class="${ok(f)?'':'lk'}" aria-pressed="${p.h===k}">${pawnSvg({c:ok(f)?p.c:'#cdbb95',h:k})}${ok(f)?'':LOCK}<span>${n}</span></button>`).join('')}</div><p class="note" id="pwn" role="status">Τα κλειδωμένα ανοίγουν όσο παίζεις. Πάτα ένα για να δεις πώς.</p></div>`);
 const put_=()=>{JS('seira-pawn',p);$('pwv').innerHTML=pawnSvg(p);const w=$('pawn');if(w)w.innerHTML=pawnSvg(p);const m=$('pwm');if(m)m.innerHTML=pawnSvg(p);document.querySelectorAll('.pwc button').forEach((b,i)=>b.setAttribute('aria-pressed',COL[i][0]===p.c));document.querySelectorAll('.pwh button').forEach(b=>{b.setAttribute('aria-pressed',b.dataset.h===p.h);if(!b.classList.contains('lk'))b.firstElementChild.outerHTML=pawnSvg({c:p.c,h:b.dataset.h})})};
 document.querySelectorAll('.pwc button').forEach(b=>b.onclick=()=>{const c=COL[+b.dataset.c];if(!ok(c[2]))return void($('pwn').textContent=c[1]+': '+c[3]+'.');p.c=c[0];$('pwn').textContent=c[1]+'.';put_()});
 document.querySelectorAll('.pwh button').forEach(b=>b.onclick=()=>{const h=HAT[b.dataset.h];if(!ok(h[2]))return void($('pwn').textContent=h[0]+': '+h[3]+'.');p.h=b.dataset.h;$('pwn').textContent=h[0]+'.';put_()})}
const LOCK='<svg class="lock" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 11V8a5 5 0 0 1 10 0v3" fill="none" stroke="#1d1033" stroke-width="2.800"/><rect x="4" y="10.500" width="16" height="11" rx="3" fill="#1d1033"/></svg>';
/* ---------- η πρόκληση της μέρας ---------- */
const DAY=[['dragrace','Παίξε ένα επεισόδιο στο Drag Race'],['ploio','Λύσε μία ιστορία στο Τελευταίο Πλοίο'],['soldout','Κάνε μία συναυλία στο Sold Out'],['koumpi','Βγάλε μία εβδομάδα στο Κουμπί'],['velonia','Βγάλε ένα επεισόδιο στη Βελονιά'],['draglife','Ζήσε μία εβδομάδα στο Drag Life'],['rififi','Τελείωσε μία δουλειά στο Ριφιφί'],['masterchef','Βγάλε ένα επεισόδιο στο MasterChef'],['giatinparea','Μάζεψε την παρέα για έναν γύρο'],['trapezi','Βγάλε μία βδομάδα στο Πρώτο Τραπέζι'],['topmodel','Πέρασε μία εβδομάδα στο Top Model'],['primetime','Βγάλε μία εβδομάδα στο Prime Time'],['eisitirio','Φτάσε στην επόμενη πόλη στο Χωρίς Εισιτήριο'],['rantevou','Βγες ένα ραντεβού στα 7 Ραντεβού']];
const today=()=>{const d=new Date();return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate()},met=id=>id==='giatinparea'?(opens()[id]||0):(prog(id)||{m:0}).m||0;
function dayNow(){const t=today();let c=J('seira-day');if(!c||c.d!==t||!DAY[c.i]||!byId(DAY[c.i][0])){const n=Math.floor((Date.now()-new Date().getTimezoneOffset()*6e4)/864e5);let i=n*5%DAY.length;c={d:t,i,b:met(DAY[i][0]),ok:0,sw:0};JS('seira-day',c)}
 const m=met(DAY[c.i][0]);if(!c.ok){if(m<c.b){c.b=m;JS('seira-day',c)}else if(m>c.b){c.ok=1;JS('seira-day',c);const s=st();s.days++;JS('seira-st',s)}}return c}
function drawDay(){const c=dayNow(),[id,t]=DAY[c.i],g=byId(id),n=st().days;$('day').hidden=!g;if(!g)return;$('day').className='card'+(c.ok?' ok':'');
 $('day').innerHTML=`<img src="${dir(g)}icon-192.png?v=6" alt=""><div><small>Η πρόκληση της μέρας</small><b>${c.ok?'Τα κατάφερες!':t}</b><span>${c.ok?`Έχεις κάνει ${few(n,'πρόκληση','προκλήσεις')}. Αύριο έχει άλλη.`:n?`Ως τώρα: ${few(n,'πρόκληση','προκλήσεις')}`:'Κάθε μέρα και μία άλλη'}</span></div>${c.ok?`<i class="ck">✓</i>`:`<div class="ac"><a class="mini" href="${dir(g)}">Πάμε</a>${c.sw?'':'<button class="lnk" id="dsw">Άλλη</button>'}</div>`}`;
 const b=$('dsw');if(b)b.onclick=()=>{c.i=(c.i+1)%DAY.length;c.sw=1;c.b=met(DAY[c.i][0]);JS('seira-day',c);drawDay()}}
/* ---------- «Συνέχισε» ---------- */
const opened=id=>{const o=opens();o[id]=(o[id]||0)+1;JS('seira-open',o);JS('seira-last',{id,t:Date.now()})};
document.addEventListener('click',e=>{const a=e.target.closest('a[href]');if(!a||e.defaultPrevented)return;const g=ALL.find(g=>dir(g)===a.getAttribute('href'));if(g)opened(g.id)});
function drawCont(){const l=J('seira-last'),g=l&&byId(l.id),p=g&&prog(g.id);$('cont').hidden=!g;if(!g)return;$('cont').href=dir(g);$('cont').innerHTML=`<img src="${dir(g)}icon-192.png?v=6" alt=""><div><small>Συνέχισε</small><b>${g.name}</b><span>${p?H(p.l):'Το τελευταίο που άνοιξες'}</span></div><i class="arr" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M8 4l9 8-9 8Z" fill="#1d1033" stroke="#1d1033" stroke-width="3" stroke-linejoin="round"/></svg></i>`}
const sub=g=>{const p=prog(g.id);return p?`<small>${H(p.s)}</small>`:''};
/* ---------- φίλτρα ---------- */
const FLT=[['w','Πόσοι είστε',[['solo','Μόνος μου'],['team','Με παρέα']]],['t','Πόση ώρα έχεις',[['s','10 λεπτά'],['m','Μισή ώρα'],['l','Όλο το βράδυ']]],['m','Τι όρεξη έχεις',[['laugh','Γέλιο'],['think','Σκέψη'],['make','Να φτιάξω κάτι'],['drama','Δράμα'],['boss','Να διοικήσω']]],['n','Το έχεις παίξει;',[['new','Καινούριο για μένα'],['old','Το έχω ξεκινήσει']]]];
const F={w:'',t:'',m:'',n:''},fits=(g,f=F)=>{const q=g.q||{};return['w','t','m'].every(k=>!f[k]||(q[k]||[]).includes(f[k]))&&(!f.n||(f.n==='new')!==played(g.id))};
function useF(){const on=Object.values(F).some(Boolean);D.games=GM.filter(g=>fits(g));D.dev=DV.filter(g=>fits(g));at=-1;shut();$('play').hidden=true;draw();drawDev();const n=D.games.length+D.dev.length;$('say').textContent=on?(n===1?'Ένα σου ταιριάζει.':`Σου ταιριάζουν ${n}.`):'Ρίξε ζάρι ή διάλεξε παιχνίδι.';$('fb').innerHTML='Φίλτρα'+(on?` <i>${Object.values(F).filter(Boolean).length}</i>`:'');drawF()}
let GM=[],DV=[];
function drawF(){const on=Object.values(F).some(Boolean);$('flt').innerHTML=FLT.map(([k,t,L])=>`<p>${t}</p><div>${L.map(([v,n])=>{const a=F[k]===v,z=!a&&!ALL.some(g=>fits(g,{...F,[k]:v}));return`<button data-k="${k}" data-v="${v}" aria-pressed="${a}" ${z?'disabled':''}>${n}</button>`}).join('')}</div>`).join('')+(on?`<div class="fe"><button class="see" id="fs">${D.games.length+D.dev.length===1?'Δες το παιχνίδι':'Δες τα '+(D.games.length+D.dev.length)+' παιχνίδια'}</button><button class="lnk" id="fx">Βγάλε τα φίλτρα</button></div>`:'');
 $('flt').querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>{const k=b.dataset.k;F[k]=F[k]===b.dataset.v?'':b.dataset.v;useF();const q=$('flt').querySelector(`[data-k="${k}"][data-v="${b.dataset.v}"]`);if(q)q.focus({preventScroll:true})});if($('fs'))$('fs').onclick=()=>{$('fb').click();(D.games.length?$('board'):$('dev')).scrollIntoView({block:'start',behavior:still?'auto':'smooth'})};if($('fx'))$('fx').onclick=()=>{for(const k in F)F[k]='';useF()}}
/* ---------- βοηθός: «Δεν ξέρω τι να παίξω» ---------- */
const PQ=[['Ποιος Τα Ξέρει Όλα;',1,12,'know'],['Next Top Model της Παρέας',3,20,'show'],["Georgie's Drag Race",3,20,'show'],['The Floor',1,12,'know'],['Ο πιο αδύναμος κρίκος',4,12,'trick'],['Dealer',1,12,'trick'],['Game night',1,12,'laugh']];
const QZ=[
 {k:'w',q:'Ποιος θα παίξει;',o:[['solo','Μόνο εγώ'],['team','Είμαστε παρέα']]},
 {k:'pn',team:1,q:'Πόσοι είστε;',o:[['2','Δύο'],['3','Τρεις'],['6','Από τέσσερις και πάνω']]},
 {k:'pm',team:1,q:'Τι θέλετε απόψε;',o:[['know','Να δείξουμε ποιος ξέρει πιο πολλά'],['show','Να γίνουμε ρεζίλι με στιλ'],['trick','Να πούμε ψέματα και να ρισκάρουμε'],['laugh','Λίγο απ’ όλα, για γέλιο']]},
 {k:'t',solo:1,q:'Πόση ώρα έχεις;',o:[['s','Δέκα λεπτά, περιμένω τον καφέ'],['m','Μισή ώρα'],['l','Δεν πάω πουθενά απόψε']]},
 {k:'m',solo:1,q:'Πώς είσαι σήμερα;',o:[['laugh','Θέλω να γελάσω'],['think','Θέλω να δουλέψει το μυαλό μου'],['make','Θέλω να φτιάξω κάτι όμορφο'],['drama','Θέλω δράμα, αλλά όχι δικό μου']]},
 {k:'r',solo:1,q:'Για λίγο θα ήθελες να είσαι…',o:[['star','Σταρ, με όλα τα φώτα πάνω μου'],['boss','Αφεντικό'],['crime','Ντετέκτιβ ή κλέφτης'],['hands','Κάποιος που πιάνουν τα χέρια του'],['away','Κάπου μακριά, με άλλους ανθρώπους']]},
 {k:'n',solo:1,old:1,q:'Και κάτι τελευταίο:',o:[['new','Δώσε μου κάτι καινούριο'],['old','Καλύτερα κάτι που έχω ξεκινήσει'],['','Δεν με νοιάζει']]}
];
const WHY={t:{s:'παίζεται και σε δέκα λεπτά',m:'βγαίνει ωραία σε μισή ώρα',l:'σηκώνει ολόκληρο βράδυ'},m:{laugh:'έχει γέλιο',think:'θέλει μυαλό',make:'φτιάχνεις πράγματα με τα χέρια σου',drama:'έχει δράμα από την αρχή ως το τέλος'},r:{star:'γίνεσαι σταρ',boss:'κάνεις κουμάντο',crime:'έχει έγκλημα και μυστικά',hands:'μετράει πόσο πιάνουν τα χέρια σου',away:'σε πάει κάπου αλλού'}};
function quiz(a={},i=0){const L=QZ.filter(q=>(!q.team||a.w==='team')&&(!q.solo||a.w==='solo')&&(!q.old||ALL.some(g=>prog(g.id)))),q=L[i];if(!q)return found(a);const tot=a.w?L.length:5;
 open_('Δεν ξέρω τι να παίξω',`<div class="qz"><div class="dots" aria-label="Ερώτηση ${i+1} από ${tot}">${Array.from({length:tot},(_,k)=>`<i class="${k<=i?'on':''}"></i>`).join('')}</div><h3>${q.q}</h3>${q.o.map(([v,t])=>`<button class="op" data-v="${v}">${t}</button>`).join('')}${i?'<button class="lnk dk" id="qb">Πίσω</button>':''}</div>`,1);
 document.querySelectorAll('.qz .op').forEach(b=>b.onclick=()=>quiz({...a,[q.k]:b.dataset.v},i+1));if($('qb'))$('qb').onclick=()=>quiz(Object.fromEntries(Object.entries(a).filter(([k])=>k!==L[i-1].k)),i-1)}
function found(a){let g,why='',rest=[],inn='';
 if(a.w==='team'){g=byId('giatinparea');const n=+a.pn,ok=PQ.filter(p=>p[1]<=n),b=ok.filter(p=>p[3]===a.pm),p=(b.length?b:ok)[Math.floor(Math.random()*(b.length||ok.length))];inn=p[0];why=b.length?'Αυτό ακριβώς ζητήσατε, και παίζεται με όσους είστε.':'Με τόσους παίκτες, αυτό σας ταιριάζει πιο πολύ.';rest=[]}
 else{const sc=g=>{const q=g.q||{},h=k=>(q[k]||[]).indexOf(a[k]);let s=0;for(const[k,w]of[['t',2.5],['m',3],['r',4]]){const x=h(k);if(x>=0)s+=w-x*.4;else if(k==='t')s-=1.500}if(a.n)s+=(a.n==='old')===!!prog(g.id)?3:-3;return s+Math.random()*.6};
  const R=ALL.filter(g=>g.q&&g.q.w.includes('solo')&&g.id!=='giatinparea').map(g=>[g,sc(g)]).sort((x,y)=>y[1]-x[1]).map(x=>x[0]);g=R[0];rest=R.slice(1,3);const Y=['r','m','t'].filter(k=>((g.q||{})[k]||[]).includes(a[k])).map(k=>WHY[k][a[k]]).slice(0,2);why=Y.length?(Y.join(' και '))[0].toUpperCase()+Y.join(' και ').slice(1)+'.':'Είναι το πιο κοντινό σε αυτά που είπες.'}
 const p=prog(g.id);
 open_('Βρήκα τι θα παίξεις',`<div class="fd"><img src="${dir(g)}icon-512.png?v=6" alt=""><b>${g.name}</b>${inn?`<p class="inn">Μέσα διάλεξε: <strong>${inn}</strong></p>`:''}<p>${why}${p?` Είχες μείνει εδώ: ${H(p.l)}.`:''}</p><a class="go" href="${dir(g)}">Παίξε</a>${rest.length?`<p class="or">Αν δεν σου κάνει:</p><div class="alt">${rest.map(r=>`<a href="${dir(r)}"><img src="${dir(r)}icon-192.png?v=6" alt=""><span>${r.name}</span></a>`).join('')}</div>`:''}<button class="lnk dk" id="qa">Ρώτα με ξανά</button></div>`,1);$('qa').onclick=()=>quiz()}
/* ---------- «Στείλ’ το» ---------- */
async function send(g){const u=new URL(dir(g),location.href).href,t=`Παίξε «${g.name}»: ${g.desc.split(/(?<=[.!;])\s/)[0]}`;
 if(navigator.share){try{await navigator.share({title:g.name,text:t,url:u})}catch(e){if(e.name!=='AbortError')copy_(t+' '+u)}}else copy_(t+' '+u)}
async function copy_(x){try{await navigator.clipboard.writeText(x);flash('Αντιγράφηκε. Στείλ’ το όπου θέλεις.')}catch(e){prompt('Αντίγραψε το link:',x)}}
let ft;function flash(t){let b=$('fl_');if(!b){b=document.createElement('div');b.id='fl_';b.setAttribute('role','status')}($('dlg').open?$('dlg'):document.body).append(b);b.innerHTML=t;b.hidden=false;clearTimeout(ft);ft=setTimeout(()=>b.hidden=true,4200)}
const SEND='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 11L21 3l-6 18-4-7Z" fill="none" stroke="currentColor" stroke-width="2.600" stroke-linejoin="round"/><path d="M11 14l5-6" stroke="currentColor" stroke-width="2.600" stroke-linecap="round"/></svg>';
const goRow=g=>g.soon?'':`<div class="gor"><a class="go" href="${dir(g)}">Παίξε</a><button class="snd" data-g="${g.id}">${SEND}Στείλ’ το</button></div>`;
document.addEventListener('click',e=>{const b=e.target.closest('.snd');if(b){e.stopPropagation();send(byId(b.dataset.g))}});
/* ---------- εποχές: αλλάζουν ο δρόμος, η γιρλάντα και τα εικονίδια ---------- */
function season(d=new Date()){const q=new URLSearchParams(location.search).get('epoxi');if(['xmas','winter','spring','summer','autumn'].includes(q))return q;const m=d.getMonth()+1,n=d.getDate();return m===12||m===1&&n<=7?'xmas':m<=2?'winter':m<=5?'spring':m<=8?'summer':'autumn'}
const ROAD={xmas:'#e5283f',winter:'#7cc4ee',spring:'#7ccb5e',summer:'#22b8cf',autumn:'#e0752c'};
const GAR={xmas:['#1f7a4a',(x,y,i)=>`<g transform="translate(${x} ${y}) rotate(${[8,-6,4,-9][i%4]})"><rect x="-4" y="-1" width="8" height="7" rx="1.500" fill="${INK}"/><path d="M0 5C9 9 9 20 0 26C-9 20-9 9 0 5Z" fill="${['#ff4f6d','#ffcd38','#2f9be8','#2eb872'][i%4]}" stroke="${INK}" stroke-width="3"/><path d="M-3 12q0 5 2 7" stroke="#fff" stroke-width="2" fill="none" stroke-linecap="round"/></g>`],
 winter:['#8fb8d8',(x,y)=>`<g transform="translate(${x} ${y+12})" stroke="#4a9fd6" stroke-width="3.500" stroke-linecap="round"><path d="M0-11V11M-9.500-5.500L9.500 5.500M9.500-5.500L-9.500 5.500"/></g>`],
 spring:['#4f9a3e',(x,y,i)=>`<g transform="translate(${x} ${y+8})">${[0,72,144,216,288].map(a=>`<circle cx="0" cy="-7.500" r="5.500" transform="rotate(${a})" fill="${['#ff8fc8','#fff','#c9a4ff'][i%3]}" stroke="${INK}" stroke-width="2.500"/>`).join('')}<circle r="4.500" fill="#ffcd38" stroke="${INK}" stroke-width="2.500"/></g>`],
 summer:['#c98a3a',(x,y,i)=>`<path d="M${x-12} ${y}H${x+12}L${x} ${y+25}Z" fill="${['#ff4f6d','#ffcd38','#22b8cf','#ff9a2e'][i%4]}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>`],
 autumn:['#8a5a2a',(x,y,i)=>`<g transform="translate(${x} ${y+2}) rotate(${[18,-14,8,-22][i%4]})"><path d="M0 0C13 6 11 20 0 27C-11 20-13 6 0 0Z" fill="${['#e0752c','#c8402a','#e9ac2c'][i%3]}" stroke="${INK}" stroke-width="3"/><path d="M0 3V23" stroke="${INK}" stroke-width="2"/></g>`]};
function drawSeason(){const s=season(),W=$('board').clientWidth,n=Math.max(6,Math.round(W/62)),[c,f]=GAR[s],sw=W/n,P=[];let d=`M-6 4`;for(let i=0;i<n;i++){const x=i*sw;d+=`Q${x+sw/2} 26 ${x+sw} 4`;P.push([x+sw/2,14])}document.body.dataset.s=s;$('gar').innerHTML=`<svg width="${W}" height="48" aria-hidden="true"><path d="${d}" fill="none" stroke="${c}" stroke-width="4.500"/>${P.map(([x,y],i)=>f(x,y,i)).join('')}</svg>`;
 $('sky').innerHTML=s==='xmas'||s==='winter'?Array.from({length:PC()?26:12},(_,i)=>`<i style="left:${(i*37+11)%100}%;animation-duration:${11+i*7%9}s;animation-delay:-${i*13%19}s;width:${6+i%3*3}px;height:${6+i%3*3}px"></i>`).join(''):''}
/* ---------- όλα μαζί ---------- */
function plus(){ALL=[...D.games,...(D.dev||[])];GM=D.games;DV=D.dev||[];const T=troCheck();drawSeason();drawCont();drawDay();const T2=troCheck();T.f.push(...T2.f);$('tro').innerHTML=`${cup(1)}Τρόπαια <i class="q">${T2.n.length}/${TRO.length}</i>`;$('pwb').innerHTML=`<span id="pwm">${pawnSvg()}</span>Το πιόνι σου`;drawF();
 if(T.f.length){const t=TRO.find(x=>x[1]===T.f[0]);setTimeout(()=>flash(T.f.length===1?`Καινούριο τρόπαιο: <b>${t[2]}</b>`:`Έχεις ήδη ${T.f.length} τρόπαια από όσα έπαιξες`),600)}}
function again(){if(!D||busy)return;const n=J('seira-tro',[]).length;D.games=GM;D.dev=DV;plus();useF()}
addEventListener('pageshow',e=>{if(e.persisted)again()});
