/* Πανικός στην Κουζίνα: οι κανόνες. Τρέχουν στο κινητό του αρχηγού· τα άλλα κινητά τους τρέχουν μόνο για να δείξουν αμέσως ό,τι πάτησες.
   Κάθε υλικό έχει έναν αριθμό και βρίσκεται σε ένα μόνο σημείο: σε πάγκο (S.I), σε πιάτο (order.h) ή στη γάτα (S.tr.it). */
(function(R){
var D=typeof module!=='undefined'?require('./data.js'):R.KD;
var LEN=180000,CHAOS=100;
/* κάθε πόσα δευτερόλεπτα έρχεται παραγγελία και πόσες χωράνε, ανά αριθμό παικτών */
var GAP={2:25,3:20,4:16.5,5:14,6:12.5},MAXO={2:3,3:4,4:4,5:5,6:5};
var L_=function(S){return D.LV[S.lv==null?1:S.lv]},len=function(S){return S.reh===1?60000:LEN};
var clone=function(o){return JSON.parse(JSON.stringify(o))};
var shuf=function(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t}return a};
var pick=function(a){return a[Math.floor(Math.random()*a.length)]};
var CH={};Object.keys(D.DISH).forEach(function(k){(D.DISH[k].f||D.DISH[k].c).forEach(function(c){var p=c.split('.');for(var i=1;i<=p[1].length;i++)CH[p[0]+'.'+p[1].slice(0,i)]=1})});
var can=function(t,s,op){return s!=='x'&&!!CH[t+'.'+s+op]};
var act_=function(S){var a=[];S.P.forEach(function(p,i){if(p.on)a.push(i)});return a};
var cap=function(S){return S.up.indexOf('pagos')>=0?9:6};
var bench=function(S,p){return S.I.filter(function(x){return x[3]===p})};
var has=function(S,u){return S.up.indexOf(u)>=0};
var comps=function(o){return(o.cs||D.DISH[o.d].c).concat(o.x||[])};
var R_=function(S){return D.RS[S.rs]||D.RS.tav},opsOf=function(d){var m={};D.DISH[d].c.forEach(function(c){c.split('.')[1].split('').forEach(function(o){m[o]=1})});return Object.keys(m)};
/* τιμή: ό,τι θέλει πιο πολλή δουλειά, κοστίζει πιο πολύ */
var price=function(o){return 4+2*comps(o).reduce(function(a,c){return a+1+c.split('.')[1].length},0)};
var ev=function(S,k,a,b){S.en++;S.ev.push([S.en,k,a==null?0:a,b==null?0:b]);if(S.ev.length>6)S.ev.shift()};
var chaos=function(S,n){if(S.reh!==1)S.ch=Math.max(0,Math.min(CHAOS,Math.round((S.ch+n)*10)/10))};
var now=function(S,t){return S.ck.p!=null?S.ck.p:t-S.ck.t0};
var blank=function(){return{b:0,p:0,k:0,s:0,w:0,t:0,m:0}};
/* σειρά κλειδιών: πρώτα όσα αλλάζουν σπάνια, για να ταξιδεύουν λίγα δεδομένα */
function lobby(old){return{g:'kouzina',b:'nvy',t:'Πανικός στην Κουζίνα',ph:'lob',sid:0,n:0,P:[],menu:[],up:[],lv:old&&old.lv!=null?old.lv:1,nlv:0,reh:0,sos:0,mt:0,run:0,rs:old&&old.rs||'tav',book:[],eu:0,ne:0,te:0,fin:0,mo:0,cl:0,stars:[],goal:[],par:0,seenD:[],seenT:[],plan:[],B:null,opts:[],won:'',aw:null,pau:'',st:[],q:[],oq:old&&old.P?qmap(old):{},rd:[],vt:[],ck:{t0:0,p:0},until:0,mk:0,out:0,on_:0,last:'',nx:0,I:[],O:[],tr:null,ch:0,ok:0,lost:0,en:old?old.en||0:0,ev:[],sv:0}}
function qmap(S){var m={};for(var u in S.oq||{})m[u]=S.oq[u];S.P.forEach(function(p,i){m[p.u]=S.q[i]||0});return m}
function season(old,ppl){var S=lobby(old);S.sid=Math.floor(Math.random()*1e6);addP(S,ppl);S.seenD=old&&old.seenD?old.seenD.slice():[];book(S);prep(S);return S}
function addP(S,ppl){ppl.forEach(function(p){var i=-1;S.P.forEach(function(x,j){if(x.u===p.u)i=j});if(i>=0){S.P[i].on=1;S.P[i].n=p.n;return}if(S.P.length>=6)return;S.P.push({u:p.u,n:p.n,on:1,st:[],cr:[]});S.st.push(blank());S.q.push(S.oq[p.u]||0)})}
/* οι συνταγές όλης της σεζόν, με τη σειρά που θα μπουν: από εύκολες σε δύσκολες, πρώτα όσες δεν έχετε παίξει.
   Σταθμοί: έως δύο παραπάνω από τα άτομα (μαζί με το στήσιμο) */
function book(S){var n=act_(S).length,R=R_(S),X=L_(S),mx=n+1,all=R.d.slice(),best=null,ok={};
 var ops={};all.forEach(function(d){opsOf(d).forEach(function(o){ops[o]=(ops[o]||0)+1})});var O=Object.keys(ops);
 if(O.length>mx){/* λίγοι παίκτες: μένει έξω ο σταθμός που χαλάει τις λιγότερες συνταγές */
  var out=O.map(function(o){return[o,all.filter(function(d){return opsOf(d).indexOf(o)>=0}).length+Math.random()]}).sort(function(a,b){return a[1]-b[1]}).slice(0,O.length-mx).map(function(x){return x[0]});all=all.filter(function(d){return!opsOf(d).some(function(o){return out.indexOf(o)>=0})})}
 var k0=Math.max(X.k[0],2),want=Math.min(n,3);
 for(var i=0;i<80;i++){var m=all.map(function(d){return[d,D.DISH[d].v*10+(S.seenD.indexOf(d)>=0?6:0)+Math.random()*7]}).sort(function(a,b){return a[1]-b[1]}).map(function(x){return x[0]}),u={};m.slice(0,k0).forEach(function(d){opsOf(d).forEach(function(o){u[o]=1})});var sc=-Math.abs(Object.keys(u).length-want)*8+Math.random();m.slice(0,k0).forEach(function(d){sc-=S.seenD.indexOf(d)>=0?2:0});if(!best||sc>best.sc)best={sc:sc,m:m}}
 S.book=best.m}
/* το φινάλε: όσα κομμάτια αντέχουν τα χέρια, μόνο από σταθμούς που έχετε */
function finC(S){var st={};(S.B?S.B.s:[]).forEach(function(x){st[x[0]]=1});var L=D.DISH[R_(S).f].f.filter(function(c){return c.split('.')[1].split('').every(function(o){return st[o]})}),n=Math.max(3,Math.min(8,act_(S).length+(S.lv||0)));while(L.length&&L.length<n)L=L.concat(L);return L.slice(0,n)}
/* καινούρια βραδιά: μενού και μοίρασμα */
function prep(S){if(S.nlv){S.lv=S.nlv-1;S.nlv=0}var X=L_(S),n_=act_(S).length,k=Math.max(X.k[S.n],X.help&&n_>4?3:0);if(!S.book.length)book(S);
 /* οι παλιές συνταγές μένουν, και κάθε βραδιά μπαίνει η επόμενη */
 S.mo=S.n?S.menu.length:0;S.menu=S.book.slice(0,k);S.menu.forEach(function(d){if(S.seenD.indexOf(d)<0)S.seenD.push(d)});S.ne=0;S.fin=0;
 deal(S);clean(S)}
function clean(S){S.ph='ready';S.rd=S.P.map(function(){return 0});S.sos=0;S.mt=0;S.run=0;S.until=0;S.I=[];S.O=[];S.tr=null;S.ch=0;S.ok=0;S.lost=0;S.mk=0;S.out=0;S.on_=0;S.last='';S.ev=[];S.pau='';S.ck={t0:0,p:0};S.vt=[];S.won='';goals(S)}
function gap(S){var a=Math.max(2,Math.min(6,act_(S).length));return GAP[a]*1000*L_(S).gap*Math.pow(.95,S.n)}
function goals(S){var par=2+Math.floor((LEN-38000)/gap(S));S.par=par;var m=0;S.goal=L_(S).goal.map(function(x){return m=Math.max(m+1,Math.ceil(par*x))})}
function deal(S){var A=act_(S),n=A.length,us={s:S.menu.length},ing=[],add=function(c){var p=c.split('.');if(ing.indexOf(p[0])<0)ing.push(p[0]);p[1].split('').forEach(function(o){us[o]=(us[o]||0)+1})};
 S.menu.forEach(function(d){D.DISH[d].c.forEach(add)});
 /* πέμπτη βραδιά: και ό,τι θέλει το φινάλε, από σταθμούς που ήδη υπάρχουν ή χωράνε */
 if(S.n===4){D.DISH[R_(S).f].f.forEach(function(c){var q=c.split('.')[1].split('');if(q.every(function(o){return us[o]})||Object.keys(us).length<n+2&&Object.keys(us).concat(q.filter(function(o){return!us[o]})).length<=n+2)add(c)})}
 var sts=D.STN.filter(function(k){return us[k]}),hv=sts.slice().sort(function(a,b){return us[b]-us[a]});
 /* περισσότεροι παίκτες από σταθμούς: οι πιο φορτωμένοι μπαίνουν δύο φορές, και κανείς δεν μένει χωρίς δουλειά */
 for(var y=0;sts.length<n;y++)sts.push(hv[y%hv.length]);for(var z=0,m0=ing.length;ing.length<n;z++)ing.push(ing[z%m0]);var ez=1;
var first={};S.menu.forEach(function(d){D.DISH[d].c.forEach(function(c){var p=c.split('.');(first[p[0]]=first[p[0]]||[]).push(p[1][0]||'s')})});var prev=S.B,best=null;
 for(var i=0;i<500;i++){var a=shuf(A),s=shuf(sts),load={},hs={},sc=0;A.forEach(function(p){load[p]=0;hs[p]=[]});
  var bs=s.map(function(k,j){var p=a[j%n];if(hs[p].indexOf(k)>=0)sc+=60;hs[p].push(k);load[p]+=2;if(prev&&prev.s.some(function(x){return x[0]===k&&x[1]===p}))sc+=6;return[k,p]});
  var bc=shuf(ing).map(function(t){var L=shuf(A).sort(function(x,y){var f=function(p){return load[p]+(first[t]||[]).filter(function(o){return hs[p].indexOf(o)>=0}).length*1.6};return f(x)-f(y)}),p=L[0];load[p]+=1;sc+=(first[t]||[]).filter(function(o){return hs[p].indexOf(o)>=0}).length*2;if(prev&&prev.c.some(function(x){return x[0]===t&&x[1]===p}))sc+=1;return[t,p]});
  var v=A.map(function(p){return load[p]});sc+=(Math.max.apply(0,v)-Math.min.apply(0,v))*3;if(A.some(function(p){return!bc.some(function(c){return c[1]===p})}))sc+=20;if(ez&&A.some(function(p){return!hs[p].length}))sc+=40;if(bc.some(function(x,j){return bc.some(function(y,q){return q<j&&x[0]===y[0]&&x[1]===y[1]})}))sc+=30;if(!best||sc<best.sc)best={sc:sc,s:bs,c:bc}}
 S.B={s:best.s,c:best.c};share(S)}
/* όποιος λείπει, οι σταθμοί και τα υλικά του πάνε στους άλλους. Μόλις γυρίσει, τα ξαναπαίρνει */
function share(S){if(!S.B)return;var A=act_(S);S.P.forEach(function(p){p.st=[];p.cr=[]});if(!A.length)return;var on=function(i){return S.P[i]&&S.P[i].on};
 [['s','st'],['c','cr']].forEach(function(z){S.B[z[0]].forEach(function(x){if(on(x[1])&&S.P[x[1]][z[1]].indexOf(x[0])<0)S.P[x[1]][z[1]].push(x[0])});S.B[z[0]].forEach(function(x){if(on(x[1]))return;var L=A.filter(function(i){return S.P[i][z[1]].indexOf(x[0])<0}).sort(function(a,b){return S.P[a][z[1]].length-S.P[b][z[1]].length});if(L.length)S.P[L[0]][z[1]].push(x[0])})})}
function setOn(S,i,on,g){var p=S.P[i];if(!p||!!p.on===!!on)return false;p.on=on?1:0;share(S);var A=act_(S);
 if(!on&&A.length){bench(S,i).forEach(function(x){var L=A.slice().sort(function(a,b){return bench(S,a).length-bench(S,b).length});x[4]=i;x[3]=L[0]});if(S.tr){if(S.tr.who===i)S.tr.who=A[0];if(S.tr.h)S.tr.h[i]=0}}
 if(S.ph==='night'){ev(S,on?'back':'gone',i);if(S.tr)trCheck(S,g)}if(S.ph==='ready')goals(S);return true}
var stn=function(S,k){return S.B&&S.B.s.some(function(x){return x[0]===k})};
function begin(S,t){S.ph='night';S.ck={t0:t+4500,p:null};S.nx=1200;S.sv=-4500;
 var k=S.reh===1||S.duo?0:L_(S).tr[S.n],pool=Object.keys(D.TR).filter(function(x){return S.seenT.indexOf(x)<0&&!(x==='gata'&&has(S,'kleidaria'))&&!(x==='revma'&&has(S,'gennitria'))&&!(x==='ladi'&&act_(S).length<3)&&!(x==='fotia'&&!stn(S,'t'))&&!(x==='vrysi'&&!stn(S,'b'))&&!(S.n===0&&['gata','bus','revma','fotia'].indexOf(x)<0)});
 pool=shuf(pool).slice(0,k);S.seenT=S.seenT.concat(pool);S.plan=pool.map(function(x,i){return[(k===1?80:55+i*62)*1000+Math.floor(Math.random()*12000),x]});ev(S,S.reh===1?'reh':'start')}
/* πρόβα ενός λεπτού πριν την πρεμιέρα: χωρίς χάος, χωρίς μπελάδες, δεν μετράει πουθενά */
function rehearse(S,t){if(S.ph!=='ready'||S.n||act_(S).length<2)return false;S.reh=1;begin(S,t);return true}
function rehEnd(S){if(S.reh!==1)return false;clean(S);S.reh=2;S.st=S.P.map(blank);ev(S,'reho');return true}
function level(S,v){if(!D.LV[v])return false;if(S.ph==='night'){S.nlv=v+1;return true}if(S.lv===v)return false;S.lv=v;S.nlv=0;if(S.ph==='ready')prep(S);return true}
function resto(S,r){if(!D.RS[r]||S.rs===r||!/^(lob|end)$/.test(S.ph))return false;S.rs=r;return true}
/* ποιος κάθισε: από τη δεύτερη βραδιά ένας στους τρεις έχει χαρακτήρα. Ένας κριτικός τη φορά */
function guest(S){if(S.n<1||S.reh===1||Math.random()>.36)return'';var r=Math.random(),k=S.rs==='bru'&&r<.5?'xen':r<.42?'via':r<.72?'gia':'kri';return k==='kri'&&S.O.some(function(o){return o.k==='kri'})?'gia':k}
function addO(S,g,d,more){var id=++S.on_,gk=more?'':guest(S),pat=((84-S.n*5)*L_(S).pat*(gk?D.CU[gk].p:1)+10+(has(S,'karekles')?14:0)+(act_(S).length===2?8:0)+(more||0)+(S.reh===1?90:0))*1000;S.O.push({i:id,d:d,x:[],h:comps({d:d}).map(function(){return 0}),t0:g,end:g+pat,k:gk});S.last=d;ev(S,'order',id);return id}
/* ---- ό,τι κάνει ένας παίκτης. Χωρίς τύχη εδώ μέσα: δίνει το ίδιο αποτέλεσμα σε όλα τα κινητά ---- */
function act(S,p,a,g){var P=S.P[p];if(!P)return false;
 if(a.k==='rd'){if(S.ph!=='ready')return false;S.rd[p]=a.v?1:0;return true}
 if(a.k==='vt'){if(S.ph!=='vote'||S.opts.indexOf(a.v)<0||D.UP[a.v].p>S.eu)return false;S.vt[p]=S.vt[p]===a.v?0:a.v;return true}
 if(S.ph!=='night'||S.pau||!P.on)return false;var T=S.tr;
 /* μία φορά τη βραδιά ο Μάστρο-Θωμάς γεμίζει μόνος του το πιο βιαστικό πιάτο */
 if(a.k==='mt'){if(S.mt||!L_(S).help||S.reh===1)return false;var u=S.O.filter(function(o){return o.h.indexOf(0)>=0}).sort(function(x,y){return x.end-y.end||x.i-y.i})[0];if(!u)return false;S.mt=1;u.h=u.h.map(function(x,j){if(x)return x;S.mk++;return 900000+u.i*10+j});if(u.end-g<20000)u.end=g+20000;ev(S,'mt',u.i,p);return true}
 if(a.k==='tm'){if(!T||T.i!==a.t||D.TR[T.k].m!=='mash'||T.k==='fotia'&&T.not.indexOf(p)>=0)return false;var n=Math.max(0,Math.min(12,a.n|0));T.c+=n;S.st[p].m+=n;return trCheck(S,g)}
 if(a.k==='th'){if(!T||T.i!==a.t||!T.h)return false;T.h[p]=a.v?1:0;return trCheck(S,g)}
 if(a.k==='to'){if(!T||T.i!==a.t)return false;if(T.who===p)trEnd(S,1,g);else if(D.TR[T.k].m==='each'){T.h[p]=1;return trCheck(S,g)}else return false;return true}
 if(a.k==='tk'){if(P.cr.indexOf(a.t)<0||bench(S,p).length>=cap(S))return false;S.I.push([p*100000+a.s,a.t,'',p,p]);S.mk++;return true}
 var ix=-1;S.I.forEach(function(x,j){if(x[0]===a.i)ix=j});
 if(a.k==='sv'){var o0=S.O.filter(function(o){return o.i===a.o})[0];if(!o0||P.st.indexOf('s')<0||o0.h.indexOf(0)>=0)return false;S.O.splice(S.O.indexOf(o0),1);S.out+=o0.h.length;S.ok++;var pr=price(o0),fr=Math.max(0,Math.min(1,(o0.end-g)/(o0.end-o0.t0))),e=Math.round(pr*(o0.k?D.CU[o0.k].e:1)+pr*.5*fr+(has(S,'diafimisi')?4:0));if(o0.big){e=100+20*o0.h.length;S.ok+=2;S.fin=2;ev(S,'finok',o0.i)}S.eu+=e;S.ne+=e;S.te+=e;if(o0.k==='kri')chaos(S,-10);S.st[p].s++;chaos(S,-L_(S).serve);S.run++;ev(S,'serve',o0.i,e);if(S.run%3===0){chaos(S,-15);ev(S,'run',S.run);/* δύο κουζίνες: το σερί στέλνει μπελά στους απέναντι */if(S.duo)S.snd=(S.snd||0)+1}return true}
 if(ix<0)return false;var it=S.I[ix];if(it[3]!==p)return false;
 if(a.k==='ps'){var to=a.p,A=act_(S);if(to===p||!S.P[to]||!S.P[to].on)return false;if(T&&T.k==='ladi'&&A.length>2&&(it[0]*7+a.s*13)%5<3){var o=A.filter(function(x){return x!==p&&x!==to});to=o[(it[0]+a.s)%o.length]}if(bench(S,to).length>=cap(S))return false;it[3]=to;it[4]=p;S.I.splice(ix,1);S.I.push(it);S.st[p].p++;return true}
 if(a.k==='pr'){if(P.st.indexOf(a.o)<0||!can(it[1],it[2],a.o))return false;if(a.v){it[2]+=a.o;S.st[p].k++}else{it[2]='x';S.st[p].b++;S.run=0;chaos(S,L_(S).burnt);ev(S,'burnt',p)}return true}
 if(a.k==='bn'){S.I.splice(ix,1);S.out++;S.st[p].t++;return true}
 if(a.k==='pl'){if(P.st.indexOf('s')<0)return false;var O=S.O.filter(function(o){return o.i===a.o})[0];if(!O)return false;var C=comps(O),j=-1,w=it[1]+'.'+it[2];C.forEach(function(c,q){if(j<0&&c===w&&!O.h[q])j=q});if(j<0){S.st[p].w++;S.run=0;/* ο κριτικός δεν συγχωρεί */if(O.k==='kri'){S.O.splice(S.O.indexOf(O),1);S.out+=O.h.filter(Boolean).length;S.lost++;chaos(S,L_(S).lost);ev(S,'krino',O.i,p);return true}if(!O.big)O.end-=4000;ev(S,'wrong',O.i,p);return true}O.h[j]=it[0];S.I.splice(ix,1);ev(S,'plate',O.i,p);return true}
 return false}
/* ---- μπελάδες ---- */
function trStart(S,k,g){var A=act_(S),X=D.TR[k],T={i:S.en+1,k:k,t0:g,end:g+X.sec*1000,c:0,need:0,h:null,who:-1,not:[],it:null,o:0,a:-1,b:-1};S.tr=T;ev(S,'tr',k);
 if(X.m==='mash')T.need=X.per*A.length;
 if(X.m==='hold'||X.m==='each')T.h=S.P.map(function(){return 0});
 if(k==='fotia'){T.not=A.filter(function(i){return S.P[i].st.indexOf('t')>=0});if(T.not.length>=A.length)T.not=[];T.need=Math.round(X.per*(A.length-T.not.length)*1.3*(has(S,'pyrosvestiras')?.5:1))}
 if(k==='tilefono')T.who=pick(A);
 if(k==='vrysi'){var L=A.filter(function(i){return S.P[i].st.indexOf('b')<0});T.who=pick(L.length?L:A)}
 if(k==='gata'){var f=S.I.filter(function(x){return x[1]==='psa'}),q=f.length?f:S.I;if(q.length){var it=pick(q);S.I.splice(S.I.indexOf(it),1);T.it=it}}
 if(k==='bus'){var d=S.menu.slice().sort(function(a,b){return D.DISH[a].v-D.DISH[b].v})[0];for(var i=0;i<(A.length<4?2:3);i++)addO(S,g+i*400,d,26)}
 if(k==='pethera'){if(!S.O.some(function(o){return!o.big}))addO(S,g,pick(S.menu));var O=S.O.filter(function(o){return!o.big}).pop(),have=comps(O),op=[];S.menu.forEach(function(d){D.DISH[d].c.forEach(function(c){if(have.indexOf(c)<0&&c.split('.')[1].length<2)op.push(c)})});if(op.length){O.x.push(pick(op));O.h.push(0);O.end+=12000;T.o=O.i}}
 if(k==='vardia'){var a=shuf(A),x=a[0],y=a[1];T.a=x;T.b=y;S.B.s.forEach(function(z){z[1]=z[1]===x?y:z[1]===y?x:z[1]});share(S)}}
function trCheck(S,g){var T=S.tr;if(!T)return false;var X=D.TR[T.k],A=act_(S);if(X.m==='mash'&&T.need&&T.c>=T.need)trEnd(S,1,g);else if(T.h&&A.every(function(i){return T.h[i]}))trEnd(S,1,g);return true}
function trEnd(S,ok,g){var T=S.tr;if(!T)return;S.tr=null;var A=act_(S);
 if(T.it){if(ok){if(!S.P[T.it[3]].on)T.it[3]=A[0];S.I.push(T.it)}else S.out++}
 if(T.k==='bouzouki'&&ok){S.O.forEach(function(o){o.end+=15000});chaos(S,-10)}
 if(T.k==='tilefono')chaos(S,ok?-5:10);if(T.k==='gata'&&!ok)chaos(S,5);if(T.k==='ygeio')chaos(S,ok?-12:12);if(T.k==='fotia'&&ok)chaos(S,-4);
 ev(S,ok?'trok':'trno',T.k)}
/* ---- το ρολόι, μόνο στον αρχηγό. t: πραγματική ώρα ---- */
function tick(S,t){var ch=false,A=act_(S);
 if(S.ph==='ready'&&!S.duo&&A.length>1&&A.every(function(i){return S.rd[i]})){begin(S,t);return true}
 /* μαγαζί: ό,τι θέλουν οι περισσότεροι, αγοράζεται αμέσως από το κοινό ταμείο */
 if(S.ph==='vote'){var did=false;S.opts.slice().forEach(function(o){var c=A.filter(function(i){return S.vt[i]===o}).length;if(c>A.length/2&&D.UP[o].p<=S.eu){S.eu-=D.UP[o].p;S.up.push(o);S.opts.splice(S.opts.indexOf(o),1);S.vt=S.vt.map(function(v){return v===o||v&&D.UP[v].p>S.eu?0:v});ev(S,'buy',o);did=true}});if(S.until<t||did&&!S.opts.some(function(o){return D.UP[o].p<=S.eu})&&!S.cl){if(S.until<t){S.cl=0;S.n++;prep(S);return true}S.cl=1;S.until=t+3500}return did}
 if(S.ph==='night'&&S.pau==='out'&&t>=S.until){resume(S,t);return true}
 if(S.ph!=='night'||S.pau)return false;var g=now(S,t);
 /* στο 100 την πρώτη φορά: όλοι έξω για μια ανάσα, και πίσω με μισό χάος. Τη δεύτερη κλείνει */
 if(S.ch>=CHAOS){if(S.sos)return finish(S,1);S.sos=1;S.ch=50;S.O.forEach(function(o){o.end+=12000});ev(S,'out');pause(S,'out',t);S.until=t+6000;return true}
 if(g>=len(S))return S.reh===1?rehEnd(S):finish(S,0);
 /* φινάλε: τα τελευταία 92″ της πέμπτης βραδιάς, ένα πιάτο για όλους. Αν βγει, κλείνει η βραδιά με χειροκρότημα */
 if(S.n===4&&!S.fin&&S.reh!==1&&g>=LEN-92000){var cs=finC(S);if(cs.length){S.fin=1;S.plan=[];S.nx=1e9;/* όποιος δεν έχει πάρει ακόμα τίποτα κάνει χώρο, χωρίς παράπονο */S.O=S.O.filter(function(o){return o.h.some(Boolean)});S.O.push({i:++S.on_,d:R_(S).f,cs:cs,x:[],h:cs.map(function(){return 0}),t0:g,end:LEN+5000,k:'',big:1});ev(S,'fin');ch=true}else S.fin=3}
 if(S.fin===2&&!S.O.length)return finish(S,0);
 /* ο ξενυχτισμένος αλλάζει γνώμη, αν δεν έχετε στήσει ακόμα τίποτα */
 S.O.forEach(function(o){if(o.k==='xen'&&!o.ch&&g>=o.t0+16000){o.ch=1;var L=S.menu.filter(function(d){return d!==o.d});if(L.length&&!o.h.some(Boolean)){o.d=pick(L);o.x=[];o.h=comps(o).map(function(){return 0});ev(S,'chg',o.i);ch=true}}});
 S.O.slice().forEach(function(o){if(g>=o.end){S.O.splice(S.O.indexOf(o),1);S.out+=o.h.filter(Boolean).length;S.lost++;S.run=0;chaos(S,L_(S).lost*(has(S,'kerasma')?.65:1));ev(S,'lost',o.i);ch=true}});
 if(!S.O.length&&S.nx-g>2200&&g>6000)S.nx=g+2200;
 if(g>=S.nx&&g<len(S)-14000){if(S.O.length<(S.reh===1?2:9)&&S.O.length<MAXO[Math.max(2,Math.min(6,A.length))]){var open=S.O.map(function(o){return o.d}),L=S.menu.filter(function(d){return d!==S.last&&open.indexOf(d)<0});if(!L.length)L=S.menu.filter(function(d){return d!==S.last});addO(S,g,pick(L));S.nx=S.on_===1?g+(L_(S).help?gap(S)*.6:5000):g+gap(S)*(.88+Math.random()*.24)}else S.nx=g+2500;ch=true}
 if(S.tr){if(g>=S.tr.end){var ok=0,k=S.tr.k;if(D.TR[k].m==='see')ok=1;if(k==='ygeio')ok=!S.I.some(function(x){return x[2]==='x'})&&A.every(function(i){return bench(S,i).length<=4})?1:0;trEnd(S,ok,g);ch=true}else if(S.tr.k==='fotia'){var z=Math.floor((g-S.tr.t0)/2500);if(z>S.tr.o){S.tr.o=z;chaos(S,2.5);ch=true}}}
 else if(S.plan.length&&g>=S.plan[0][0]&&g<LEN-20000){
  /* πνίγονται ήδη: ο μπελάς περιμένει λίγο */if(L_(S).help&&(S.ch>=60||S.O.some(function(o){return o.end-g<14000}))){S.plan[0][0]=g+5000;return ch}
  trStart(S,S.plan.shift()[1],g);ch=true}
 return ch}
function finish(S,fall){var s=S.goal.filter(function(x){return S.ok>=x}).length;S.stars.push(s);S.ph='res';S.fall=fall;S.tr=null;S.O.forEach(function(o){S.out+=o.h.filter(Boolean).length});S.O=[];S.out+=S.I.length;S.I=[];ev(S,'end',s);return true}
/* ---- δύο κουζίνες, η μία απέναντι στην άλλη: ίδιο μενού, τρεις βραδιές, κερδίζει όποια πάρει δύο. K: οι δύο κουζίνες, η καθεμία κανονική κουζίνα ---- */
var NM2=['Κόκκινη κουζίνα','Μπλε κουζίνα'],NT2=3;
function duo(old,ppl){var X={g:'kouzina',b:'nvy',t:'Πανικός στην Κουζίνα',duo:1,ph:'ready',n:0,rs:old.rs||'tav',lv:old.lv==null?1:old.lv,wins:[0,0],dr:null,en:0,K:[]},L=shuf(ppl),T=[[],[]];L.forEach(function(p,i){T[i%2].push(p)});
 T.forEach(function(t,i){var K=lobby({rs:X.rs,lv:X.lv,seenD:old.seenD||[],en:0,up:[]});K.sid=Math.floor(Math.random()*1e6);K.duo=1;K.dk=i;K.snd=0;K.oq=old.P&&old.P.length?qmap(old):{};K.seenD=(old.seenD||[]).slice();addP(K,t);X.K.push(K)});
 var s=X.K[1];book(s);X.K[0].book=s.book.slice();X.K.forEach(prep);X.seenD=s.seenD;return X}
/* μπελάς για τους απέναντι, από όσους στέκουν στη δική τους κουζίνα */
function foe(K){var n=act_(K).length;return shuf(Object.keys(D.TR).filter(function(x){return x!=='bouzouki'&&x!=='bus'&&!(x==='ladi'&&n<3)&&!(x==='fotia'&&!stn(K,'t'))&&!(x==='vrysi'&&!stn(K,'b'))&&!(x==='gata'&&!K.I.length)&&K.lt!==x}))[0]}
function duoTick(X,t){var ch=false,A=X.K;
 if(X.ph==='ready'){if(A.every(function(K){var a=act_(K);return a.length&&a.every(function(i){return K.rd[i]})})){A.forEach(function(K){begin(K,t)});X.ph='night';return true}return false}
 if(X.ph!=='night')return false;
 A.forEach(function(K,i){ch=tick(K,t)||ch;var O=A[1-i];if(K.snd&&O.ph==='night'&&!O.pau&&!O.tr){var g=now(O,t);if(g>6000&&g<LEN-12000){var x=foe(O);if(x){K.snd--;O.lt=x;trStart(O,x,g);ev(K,'sent',x);ch=true}}else K.snd=0}});
 if(A.every(function(K){return K.ph==='res'})){var a=A[0],b=A[1],w=a.ok!==b.ok?(a.ok>b.ok?0:1):a.ne!==b.ne?(a.ne>b.ne?0:1):-1;if(w>=0)X.wins[w]++;var last=X.n>=NT2-1||X.wins[0]>1||X.wins[1]>1;X.dr={w:w,wins:X.wins.slice(),ok:[a.ok,b.ok],eu:[a.ne,b.ne],last:last};A.forEach(function(K){K.dr=X.dr});X.ph='res';ch=true}
 return ch}
function duoNext(X,t){var A=X.K;if(X.ph==='ready'){A.forEach(function(K){begin(K,t)});X.ph='night';return true}
 if(X.ph!=='res')return false;if(X.dr.last){var W=X.wins;X.win=W[0]===W[1]?(A[0].te===A[1].te?-1:A[0].te>A[1].te?0:1):W[0]>W[1]?0:1;A.forEach(function(K){awards(K);K.ph='end';K.win=X.win});X.ph='end';return true}
 X.n++;X.dr=null;A.forEach(function(K){K.n=X.n;K.dr=null;K.snd=0;prep(K)});X.ph='ready';return true}
/* ο αρχηγός πάει παρακάτω */
function next(S,t){if(S.ph==='res'){if(S.n>=D.NIGHTS.length-1){awards(S);S.ph='end';return true}S.opts=shuf(Object.keys(D.UP).filter(function(u){var o=D.UP[u].o;return!has(S,u)&&!(o&&!o.split('').some(function(k){return R_(S).d.some(function(d){return opsOf(d).indexOf(k)>=0})}))&&!(u==='kleidaria'&&S.seenT.indexOf('gata')>=0)&&!(u==='gennitria'&&S.seenT.indexOf('revma')>=0)&&!(u==='pyrosvestiras'&&S.seenT.indexOf('fotia')>=0)})).slice(0,4).sort(function(a,b){return D.UP[a].p-D.UP[b].p});S.vt=S.P.map(function(){return 0});S.cl=0;S.until=t+60000;S.ph='vote';return true}
 if(S.ph==='ready'&&act_(S).length>1){begin(S,t);return true}if(S.ph==='vote'){S.until=0;return true}return false}
var total=function(S){return S.stars.reduce(function(a,b){return a+b},0)},WIN=7;
function awards(S){var L=S.P.map(function(p,i){return i}),got={},max=function(k){return Math.max.apply(0,S.st.map(function(x){return x[k]}))};
 D.AW.map(function(a,j){return[a,j]}).forEach(function(z){var a=z[0],m=max(a.s);if(!m)return;var w=L.filter(function(i){return!got[i]&&S.st[i][a.s]===m});if(w.length)got[w[0]]=['a',z[1],m]});
 var q=shuf(D.AW2.map(function(x,i){return i}));L.forEach(function(i){if(!got[i])got[i]=['b',q.shift(),0]});S.aw=L.map(function(i){return got[i]})}
function pause(S,why,t){if(S.ck.p==null&&S.ph==='night')S.ck.p=now(S,t);S.pau=why}
function resume(S,t){if(S.ph==='night'&&S.ck.p!=null){S.ck={t0:t-S.ck.p,p:null}}S.pau=''}
/* «τι κάνω τώρα;»: το πιο βιαστικό που μπορεί να κάνει ο παίκτης p. it/cr: τι πιάνει, to: πού πάει (p παίκτης, s σταθμός, o τραπέζι, v κουδούνι)
   skip: όσα δουλεύει ήδη. late: μόνο για παραγγελίες που έχουν φάει τη μισή τους υπομονή */
function hint(S,p,skip,g,late){var P=S.P[p],free=S.I.slice(),r=null,A=act_(S);if(!P||S.ph!=='night')return null;
 var who=function(k){if(P.st.indexOf(k)>=0)return p;var L=A.filter(function(i){return S.P[i].st.indexOf(k)>=0&&bench(S,i).length<cap(S)});L.sort(function(a,b){return bench(S,a).length-bench(S,b).length});return L.length?L[0]:-1};
 S.O.slice().sort(function(a,b){return a.end-b.end}).some(function(o){var C=comps(o),lt=late&&(o.end-g)>(o.end-o.t0)*.5;
  if(o.h.indexOf(0)<0){if(P.st.indexOf('s')>=0&&!lt){r={to:'v'+o.i};return true}return false}
  return C.some(function(c,j){if(o.h[j])return false;var q=c.split('.'),b=-1;free.forEach(function(x,z){if(x[1]===q[0]&&x[2]!=='x'&&q[1].indexOf(x[2])===0&&(b<0||x[2].length>free[b][2].length))b=z});
   if(b<0){if(!lt&&P.cr.indexOf(q[0])>=0&&bench(S,p).length<cap(S)){var w=q[1]?who(q[1][0]):who('s');r={cr:q[0],to:w<0?'':w!==p?'p'+w:q[1]?'s'+q[1][0]:'o'+o.i};return true}return false}
   var x=free.splice(b,1)[0];if(lt||x[3]!==p||skip&&skip(x[0]))return false;var nx=q[1][x[2].length],k=who(nx||'s');if(k<0)return false;r={it:x[0],to:k!==p?'p'+k:nx?'s'+nx:'o'+o.i};return true})});
 if(!r&&!late){var bad=bench(S,p).filter(function(x){return x[2]==='x'})[0];if(bad)r={it:bad[0],to:'b'}}return r}
/* κάθε υλικό που φτιάχτηκε είναι κάπου, ακριβώς μία φορά */
function audit(S){var ids={},n=0,dup=false;var add=function(i){if(ids[i])dup=true;ids[i]=1;n++};S.I.forEach(function(x){add(x[0])});S.O.forEach(function(o){o.h.forEach(function(i){if(i)add(i)})});if(S.tr&&S.tr.it)add(S.tr.it[0]);return!dup&&n+S.out===S.mk}
var E={duo:duo,duoTick:duoTick,duoNext:duoNext,NM2:NM2,LEN:LEN,len:len,lv:L_,hint:hint,rehearse:rehearse,rehEnd:rehEnd,resto:resto,book:book,price:price,opsOf:opsOf,R:R_,level:level,WIN:WIN,lobby:lobby,season:season,addP:addP,act:act,tick:tick,next:next,pause:pause,resume:resume,setOn:setOn,now:now,can:can,comps:comps,bench:bench,cap:cap,has:has,active:act_,audit:audit,clone:clone,total:total,trStart:trStart,gap:gap,ev:ev,goals:goals,deal:deal};
if(typeof module!=='undefined')module.exports=E;else R.KE=E;
})(this);
