/* Το Σουξέ, δόση 24: διεθνείς εταιρείες και charts του κόσμου στην οθόνη. Η μηχανή είναι στο world.js. */
'use strict';
const wNm=(id,s)=>{const l=S.A[id]&&S.A[id].l;return wIn(l)?`<button class="r" data-a="go|wl|${l}">${lgV(rvL(l),44)}<span class="mn"><b>${WLI[l].n}</b><small>${s||WLI[l].ci}</small></span>${ic('go')}</button>`:''};
V.wl=id=>{const r=WLI[id],v=S.vs[id]||{r:0,m:[]};if(!r)return none('Η εταιρεία','Δεν υπάρχει πια.');const L=ALL.filter(a=>S.A[a.id].l===id&&!S.A[a.id].rt).sort((a,b)=>S.A[b.id].fw-S.A[a.id].fw),n=U.wln||12,sn=[...L].filter(a=>S.A[a.id].fw>45&&S.A[a.id].e-S.t<16).sort((a,b)=>S.A[a.id].e-S.A[b.id].e).slice(0,5),h=(S.ch.w||[]).map((x,i)=>[i+1,xT(x[0])]).filter(x=>x[1].a&&S.A[x[1].a].l===id).slice(0,3);U.era=[r.c,mixc(r.c,'#ffffff',.3)];
 const row=(a,t)=>`<button class="r" data-a="go|art|${a.id}">${fc(a.id)}<span class="mn"><b>${esx(a.n)}</b><small>${t||gl(a)}</small></span><span class="n">${Math.round(S.A[a.id].fw)}<small>κόσμος</small></span></button>`;
 return`<div class="hero" style="height:240px"><button class="bk" data-a="back" aria-label="Πίσω">${ic('back')}</button><svg class="bgx" viewBox="0 0 390 240" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><circle cx="290" cy="130" r="116" fill="${mixc(r.c,'#ffffff',.3)}"/></svg><img src="${pImg('v_'+id)}" alt="" style="width:236px;right:-12px"><div class="hn"><h1 class="lg">${r.d}</h1><p>${r.n}</p></div></div><div class="st"><p>${r.ch}</p>${kv([['Έδρα',r.ci],['Είδη',r.g.filter(g=>GEN[g]).map(g=>GEN[g]).join(', ')],['Καλλιτέχνες',L.length],['Δύναμη',r.pw],v.m.length?['Σχέση',rlT(v.r)]:0])}
 ${h.length?`<h2>Στο παγκόσμιο chart</h2><div class="st g8" style="padding:0">${h.map(([p,x])=>`<button class="r" data-a="go|art|${x.a}">${fc(x.a)}<span class="mn"><b>${esx(x.t)}</b><small>${esx(x.n)}</small></span><span class="n">${p}</span></button>`).join('')}</div>`:''}
 ${sn.length?`<h2>Λήγουν σύντομα</h2><small>Όποιος μείνει ελεύθερος δεν θέλει αποδέσμευση.</small><div class="st g8" style="padding:0">${sn.map(a=>row(a,S.A[a.id].e>S.t?`σε ${wks(S.A[a.id].e-S.t)}`:'αυτή την εβδομάδα')).join('')}</div>`:''}
 <h2>Οι καλλιτέχνες της</h2><div class="st g8" style="padding:0">${L.slice(0,n).map(a=>row(a)).join('')}</div>${L.length>n?b(`Κι άλλοι, μένουν ${L.length-n}`,'wln','o w'):''}</div>`};
A.wln=()=>{U.wln=(U.wln||12)+24;draw(1)};
/* οι εταιρείες: ελληνικές και διεθνείς */
{const f=V.rvs;V.rvs=()=>{const w=U.rvw==='w',s=`<div class="st" style="padding:10px 20px 0">${seg([['','Ελληνικές'],['w','Διεθνείς']],w?'w':'','rvw')}</div>`;if(!w)return f().replace('<div class="st"',m=>s+m);
  const T={};for(const a of ALL){const d=S.A[a.id];if(wIn(d.l)&&!d.rt){const t=T[d.l]=T[d.l]||{n:0,b:null};t.n++;if(!t.b||d.fw>S.A[t.b].fw)t.b=a.id}}
  return bar('Οι εταιρείες')+s+`<div class="st" style="padding-top:12px">${WLD_.map(r=>{const t=T[r.id]||{n:0};return`<button class="r" data-a="go|wl|${r.id}">${lgV(rvL(r.id),52)}<span class="mn"><b>${r.n}</b><small>${r.ci}. ${r.g.slice(0,2).map(g=>GEN[g]).join(', ')}</small>${t.b?`<small>Πρώτο όνομα: ${esx(AR[t.b].n)}</small>`:''}</span><span class="n">${t.n}<small>καλλιτέχνες</small></span></button>`}).join('')}</div>`};for(const k of['nav','ft'])if(f[k]!=null)V.rvs[k]=f[k]}
A.rvw=k=>{U.rvw=k||'';draw(1)};
/* η εταιρεία στη σελίδα ενός ξένου */
{const f=V.art;V.art=id=>{const h=f(id),d=S.A[id];if(S.M[id]||!d||!wIn(d.l))return h;const i=h.indexOf('<div class="c"><h3>Τι ξέρει');return i<0?h:h.slice(0,i)+wNm(id,d.e>S.t?`Συμβόλαιο ως ${MON[mo(d.e)].slice(0,3)}. ${yr(d.e)}`:'Το συμβόλαιο λήγει τώρα')+h.slice(i)};V.art.nav=f.nav;V.art.ft=f.ft}
/* charts */
{const CW={us:1,gb:1,eu:1,wa:1},IN_=k=>k==='w'||CW[k],f=V.ct;
V.ct=()=>{const k=U.ck||'g',i=IN_(k),top=seg([['g','Ελλάδα'],['w','Διεθνή']],i?'w':'g','cks')+chs(i?[['w','Κόσμος'],['us','ΗΠΑ'],['gb','Βρετανία'],['eu','Ευρώπη'],['wa','Άλμπουμ']]:[['g','Singles'],['a','Άλμπουμ'],['r','Ραδιόφωνο'],['v','Κλιπ'],['o','Ondio']],k,'cks','wr');
 let h;if(CW[k]){const w=S.ch.w,L=S.ch[k]||[];S.ch.w=L;U.ck='w';try{h=f()}finally{S.ch.w=w;U.ck=k}h=h.replace('<h1>Τα singles της εβδομάδας</h1>',`<h1>${k==='wa'?'Τα άλμπουμ στον κόσμο':`Top 40: ${WRG[k][0]}`}</h1>`);if(!L.length)h=h.replace(/(<\/div>)(?=[^<]*$)/,'$1<div class="st"><p>Το πρώτο chart βγαίνει την επόμενη εβδομάδα.</p></div>')}else{h=f();if(k==='w')h=h.replace('<h1>Τα singles της εβδομάδας</h1>','<h1>Τα singles στον κόσμο</h1>')}
 h=h.replace(/<div class="ch wr">.*?<\/div>/s,m=>top);
 if(i){const L=k==='w'?S.ch.w:S.ch[k]||[],G=L.map((r,j)=>[j+1,xT(r[0])]).filter(x=>x[1].a&&homA(AR[x[1].a])).slice(0,4);h=h.replace(/(<div class="ch wr">.*?<\/div>)/s,m=>m+(G.length?`<div class="hint"><p><b>Από Ελλάδα και Κύπρο:</b> ${G.map(([p,x])=>`${esx(x.n)}${x.me?', δικό σου':''} στο ${p}`).join(', ')}.</p></div>`:'<small>Κανείς από Ελλάδα και Κύπρο αυτή την εβδομάδα.</small>'))}
 return h};V.ct.nav=f.nav;V.ct.ft=f.ft}
/* στη σελίδα του τραγουδιού: πού έφτασε έξω */
{const f=V.song;if(f){V.song=id=>{const h=f(id),s=sgo(+id);if(!s||!s.rg)return h;const L=Object.keys(WRG).filter(k=>s.rg[k]).map(k=>[WRG[k][0],'Νο '+s.rg[k]]);return L.length?h.replace(/<\/div>\s*$/,`<h2>Έξω από την Ελλάδα</h2>${kv(L)}</div>`):h};V.song.nav=f.nav;V.song.ft=f.ft}}
HX.wl=['Οι διεθνείς εταιρείες','Οι εταιρείες',['Επτά εταιρείες έχουν τους ξένους καλλιτέχνες. Τα συμβόλαια λήγουν, ανανεώνονται ή αλλάζουν χέρια, και το διαβάζεις στα νέα.','Αν θες κάποιον πριν λήξει, πληρώνεις αποδέσμευση. Οι πολύ μεγάλοι μιλάνε με εταιρείες που έχουν φήμη 70 και πάνω.','Όταν ένας δικός σου γίνει γνωστός έξω, μπορεί να σου τον ζητήσουν.']];HXS.wl='wl';
HX.ct[2]=['Στην Ελλάδα βλέπεις singles, άλμπουμ, ραδιόφωνο και κλιπ. Στα διεθνή, ολόκληρο τον κόσμο, τις ΗΠΑ, τη Βρετανία, την Ευρώπη και τα άλμπουμ.','Η θέση βγαίνει μόνο από τα streams. Κάθε χώρα ακούει περισσότερο τους δικούς της.','Το βελάκι δείχνει πόσες θέσεις ανέβηκε ή έπεσε. Τα δικά σου τραγούδια έχουν λευκό φόντο.'];
/* τελευταίο αρχείο του παιχνιδιού: το πρώτο σχέδιο */
draw();
