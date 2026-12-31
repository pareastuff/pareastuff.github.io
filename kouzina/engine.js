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
var CH={};Object.keys(D.DISH).forEach(function(k){D.DISH[k].c.forEach(function(c){var p=c.split('.');for(var i=1;i<=p[1].length;i++)CH[p[0]+'.'+p[1].slice(0,i)]=1})});
var can=function(t,s,op){return s!=='x'&&!!CH[t+'.'+s+op]};
var act_=function(S){var a=[];S.P.forEach(function(p,i){if(p.on)a.push(i)});return a};
var cap=function(S){return S.up.indexOf('pagos')>=0?9:6};
var bench=function(S,p){return S.I.filter(function(x){return x[3]===p})};
var has=function(S,u){return S.up.indexOf(u)>=0};
var comps=function(o){return D.DISH[o.d].c.concat(o.x||[])};
var ev=function(S,k,a,b){S.en++;S.ev.push([S.en,k,a==null?0:a,b==null?0:b]);if(S.ev.length>6)S.ev.shift()};
var chaos=function(S,n){if(S.reh!==1)S.ch=Math.max(0,Math.min(CHAOS,Math.round((S.ch+n)*10)/10))};
var now=function(S,t){return S.ck.p!=null?S.ck.p:t-S.ck.t0};
var blank=function(){return{b:0,p:0,k:0,s:0,w:0,t:0,m:0}};
/* σειρά κλειδιών: πρώτα όσα αλλάζουν σπάνια, για να ταξιδεύουν λίγα δεδομένα */
function lobby(old){return{g:'kouzina',b:'nvy',t:'Πανικός στην Κουζίνα',ph:'lob',sid:0,n:0,P:[],menu:[],up:[],lv:old&&old.lv!=null?old.lv:1,nlv:0,reh:0,sos:0,mt:0,run:0,stars:[],goal:[],par:0,seenD:[],seenT:[],plan:[],B:null,opts:[],won:'',aw:null,pau:'',st:[],q:[],oq:old&&old.P?qmap(old):{},rd:[],vt:[],ck:{t0:0,p:0},until:0,mk:0,out:0,on_:0,last:'',nx:0,I:[],O:[],tr:null,ch:0,ok:0,lost:0,en:old?old.en||0:0,ev:[],sv:0}}
function qmap(S){var m={};for(var u in S.oq||{})m[u]=S.oq[u];S.P.forEach(function(p,i){m[p.u]=S.q[i]||0});return m}
function season(old,ppl){var S=lobby(old);S.sid=Math.floor(Math.random()*1e6);addP(S,ppl);prep(S);return S}
function addP(S,ppl){ppl.forEach(function(p){var i=-1;S.P.forEach(function(x,j){if(x.u===p.u)i=j});if(i>=0){S.P[i].on=1;S.P[i].n=p.n;return}if(S.P.length>=6)return;S.P.push({u:p.u,n:p.n,on:1,st:[],cr:[]});S.st.push(blank());S.q.push(S.oq[p.u]||0)})}
/* καινούρια βραδιά: μενού και μοίρασμα */
function prep(S){if(S.nlv){S.lv=S.nlv-1;S.nlv=0}var X=L_(S),n_=act_(S).length,N={k:Math.max(X.k[S.n],X.help&&n_>4?3:0),v:X.v[S.n]},best=null,all=Object.keys(D.DISH).filter(function(d){return D.DISH[d].v<=N.v});
 for(var i=0;i<300;i++){var m=shuf(all).slice(0,N.k),ops={},sc=0;m.forEach(function(d){if(S.seenD.indexOf(d)<0)sc+=3;sc+=D.DISH[d].v===N.v?1:0;D.DISH[d].c.forEach(function(c){c.split('.')[1].split('').forEach(function(o){ops[o]=1})})});var no=Object.keys(ops).length;var mn=X.help&&N.k<4?3:4;if(no<mn)sc-=(mn-no)*50;if(!best||sc>best.sc)best={sc:sc,m:m}}
 S.menu=best.m;best.m.forEach(function(d){if(S.seenD.indexOf(d)<0)S.seenD.push(d)});
 deal(S);clean(S)}
function clean(S){S.ph='ready';S.rd=S.P.map(function(){return 0});S.sos=0;S.mt=0;S.run=0;S.until=0;S.I=[];S.O=[];S.tr=null;S.ch=0;S.ok=0;S.lost=0;S.mk=0;S.out=0;S.on_=0;S.last='';S.ev=[];S.pau='';S.ck={t0:0,p:0};S.vt=[];S.won='';goals(S)}
function gap(S){var a=Math.max(2,Math.min(6,act_(S).length));return GAP[a]*1000*L_(S).gap*Math.pow(.95,S.n)}
function goals(S){var par=2+Math.floor((LEN-38000)/gap(S));S.par=par;var m=0;S.goal=L_(S).goal.map(function(x){return m=Math.max(m+1,Math.ceil(par*x))})}
function deal(S){var A=act_(S),n=A.length,sts=D.STN.slice(),ez=L_(S).help;if(n>=6)sts.push('k');var ing=[];S.menu.forEach(function(d){D.DISH[d].c.forEach(function(c){var t=c.split('.')[0];if(ing.indexOf(t)<0)ing.push(t)})});if(S.menu.indexOf('mak')<0&&ing.indexOf('kre')<0&&S.n>1)ing.push('kre');

 /* λίγα πιάτα: μοιράζουμε μόνο σταθμούς που χρειάζονται απόψε, και κανείς δεν μένει χωρίς δουλειά */
 if(ez){var us={s:1};S.menu.forEach(function(d){D.DISH[d].c.forEach(function(c){c.split('.')[1].split('').forEach(function(o){us[o]=1})})});sts=D.STN.filter(function(k){return us[k]});for(var y=0;sts.length<n;y++)sts.push(y%2||!us.k?'s':'k');for(var z=0,m0=ing.length;ing.length<n;z++)ing.push(ing[z%m0])}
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
function begin(S,t){S.ph='night';S.ck={t0:t+4500,p:null};S.nx=1200;S.sv=-4500;
 var k=S.reh===1?0:L_(S).tr[S.n],pool=Object.keys(D.TR).filter(function(x){return S.seenT.indexOf(x)<0&&!(x==='gata'&&has(S,'kleidaria'))&&!(x==='revma'&&has(S,'gennitria'))&&!(x==='ladi'&&act_(S).length<3)&&!(S.n===0&&['gata','bus','revma','fotia'].indexOf(x)<0)});
 pool=shuf(pool).slice(0,k);S.seenT=S.seenT.concat(pool);S.plan=pool.map(function(x,i){return[(k===1?80:55+i*62)*1000+Math.floor(Math.random()*12000),x]});ev(S,S.reh===1?'reh':'start')}
/* πρόβα ενός λεπτού πριν την πρεμιέρα: χωρίς χάος, χωρίς μπελάδες, δεν μετράει πουθενά */
function rehearse(S,t){if(S.ph!=='ready'||S.n||act_(S).length<2)return false;S.reh=1;begin(S,t);return true}
function rehEnd(S){if(S.reh!==1)return false;clean(S);S.reh=2;S.st=S.P.map(blank);ev(S,'reho');return true}
function level(S,v){if(!D.LV[v])return false;if(S.ph==='night'){S.nlv=v+1;return true}if(S.lv===v)return false;S.lv=v;S.nlv=0;if(S.ph==='ready')prep(S);return true}
function addO(S,g,d,more){var id=++S.on_,pat=((84-S.n*5)*L_(S).pat+(has(S,'karekles')?14:0)+(act_(S).length===2?8:0)+(more||0)+(S.reh===1?90:0))*1000;S.O.push({i:id,d:d,x:[],h:comps({d:d}).map(function(){return 0}),t0:g,end:g+pat});S.last=d;ev(S,'order',id);return id}
/* ---- ό,τι κάνει ένας παίκτης. Χωρίς τύχη εδώ μέσα: δίνει το ίδιο αποτέλεσμα σε όλα τα κινητά ---- */
function act(S,p,a,g){var P=S.P[p];if(!P)return false;
 if(a.k==='rd'){if(S.ph!=='ready')return false;S.rd[p]=a.v?1:0;return true}
 if(a.k==='vt'){if(S.ph!=='vote'||S.won||S.opts.indexOf(a.v)<0)return false;S.vt[p]=a.v;return true}
 if(S.ph!=='night'||S.pau||!P.on)return false;var T=S.tr;
 /* μία φορά τη βραδιά ο Μάστρο-Θωμάς γεμίζει μόνος του το πιο βιαστικό πιάτο */
 if(a.k==='mt'){if(S.mt||!L_(S).help||S.reh===1)return false;var u=S.O.filter(function(o){return o.h.indexOf(0)>=0}).sort(function(x,y){return x.end-y.end||x.i-y.i})[0];if(!u)return false;S.mt=1;u.h=u.h.map(function(x,j){if(x)return x;S.mk++;return 900000+u.i*10+j});if(u.end-g<20000)u.end=g+20000;ev(S,'mt',u.i,p);return true}
 if(a.k==='tm'){if(!T||T.i!==a.t||D.TR[T.k].m!=='mash'||T.k==='fotia'&&T.not.indexOf(p)>=0)return false;var n=Math.max(0,Math.min(12,a.n|0));T.c+=n;S.st[p].m+=n;return trCheck(S,g)}
 if(a.k==='th'){if(!T||T.i!==a.t||!T.h)return false;T.h[p]=a.v?1:0;return trCheck(S,g)}
 if(a.k==='to'){if(!T||T.i!==a.t)return false;if(T.who===p)trEnd(S,1,g);else if(D.TR[T.k].m==='each'){T.h[p]=1;return trCheck(S,g)}else return false;return true}
 if(a.k==='tk'){if(P.cr.indexOf(a.t)<0||bench(S,p).length>=cap(S))return false;S.I.push([p*100000+a.s,a.t,'',p,p]);S.mk++;return true}
 var ix=-1;S.I.forEach(function(x,j){if(x[0]===a.i)ix=j});
 if(a.k==='sv'){var o0=S.O.filter(function(o){return o.i===a.o})[0];if(!o0||P.st.indexOf('s')<0||o0.h.indexOf(0)>=0)return false;S.O.splice(S.O.indexOf(o0),1);S.out+=o0.h.length;S.ok++;S.st[p].s++;chaos(S,-L_(S).serve);S.run++;ev(S,'serve',o0.i,p);if(S.run%3===0){chaos(S,-15);ev(S,'run',S.run)}return true}
 if(ix<0)return false;var it=S.I[ix];if(it[3]!==p)return false;
 if(a.k==='ps'){var to=a.p,A=act_(S);if(to===p||!S.P[to]||!S.P[to].on)return false;if(T&&T.k==='ladi'&&A.length>2&&(it[0]*7+a.s*13)%5<3){var o=A.filter(function(x){return x!==p&&x!==to});to=o[(it[0]+a.s)%o.length]}if(bench(S,to).length>=cap(S))return false;it[3]=to;it[4]=p;S.I.splice(ix,1);S.I.push(it);S.st[p].p++;return true}
 if(a.k==='pr'){if(P.st.indexOf(a.o)<0||!can(it[1],it[2],a.o))return false;if(a.v){it[2]+=a.o;S.st[p].k++}else{it[2]='x';S.st[p].b++;S.run=0;chaos(S,L_(S).burnt);ev(S,'burnt',p)}return true}
 if(a.k==='bn'){S.I.splice(ix,1);S.out++;S.st[p].t++;return true}
 if(a.k==='pl'){if(P.st.indexOf('s')<0)return false;var O=S.O.filter(function(o){return o.i===a.o})[0];if(!O)return false;var C=comps(O),j=-1,w=it[1]+'.'+it[2];C.forEach(function(c,q){if(j<0&&c===w&&!O.h[q])j=q});if(j<0){O.end-=4000;S.st[p].w++;S.run=0;ev(S,'wrong',O.i,p);return true}O.h[j]=it[0];S.I.splice(ix,1);ev(S,'plate',O.i,p);return true}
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
 if(k==='pethera'){if(!S.O.length)addO(S,g,pick(S.menu));var O=S.O[S.O.length-1],have=comps(O),op=[];S.menu.forEach(function(d){D.DISH[d].c.forEach(function(c){if(have.indexOf(c)<0&&c.split('.')[1].length<2)op.push(c)})});if(op.length){O.x.push(op.indexOf('kre.k')>=0?'kre.k':pick(op));O.h.push(0);O.end+=12000;T.o=O.i}}
 if(k==='vardia'){var a=shuf(A),x=a[0],y=a[1];T.a=x;T.b=y;S.B.s.forEach(function(z){z[1]=z[1]===x?y:z[1]===y?x:z[1]});share(S)}}
function trCheck(S,g){var T=S.tr;if(!T)return false;var X=D.TR[T.k],A=act_(S);if(X.m==='mash'&&T.need&&T.c>=T.need)trEnd(S,1,g);else if(T.h&&A.every(function(i){return T.h[i]}))trEnd(S,1,g);return true}
function trEnd(S,ok,g){var T=S.tr;if(!T)return;S.tr=null;var A=act_(S);
 if(T.it){if(ok){if(!S.P[T.it[3]].on)T.it[3]=A[0];S.I.push(T.it)}else S.out++}
 if(T.k==='bouzouki'&&ok){S.O.forEach(function(o){o.end+=15000});chaos(S,-10)}
 if(T.k==='tilefono')chaos(S,ok?-5:10);if(T.k==='gata'&&!ok)chaos(S,5);if(T.k==='ygeio')chaos(S,ok?-12:12);if(T.k==='fotia'&&ok)chaos(S,-4);
 ev(S,ok?'trok':'trno',T.k)}
/* ---- το ρολόι, μόνο στον αρχηγό. t: πραγματική ώρα ---- */
function tick(S,t){var ch=false,A=act_(S);
 if(S.ph==='ready'&&A.length>1&&A.every(function(i){return S.rd[i]})){begin(S,t);return true}
 if(S.ph==='vote'){if(!S.won&&(A.every(function(i){return S.vt[i]})||S.until<t)){var c={};S.opts.forEach(function(o){c[o]=0});S.vt.forEach(function(v){if(v)c[v]++});var m=Math.max.apply(0,S.opts.map(function(o){return c[o]}));S.won=pick(S.opts.filter(function(o){return c[o]===m}));S.up.push(S.won);S.until=t+4200;return true}if(S.won&&S.until<t){S.n++;prep(S);return true}return false}
 if(S.ph==='night'&&S.pau==='out'&&t>=S.until){resume(S,t);return true}
 if(S.ph!=='night'||S.pau)return false;var g=now(S,t);
 /* στο 100 την πρώτη φορά: όλοι έξω για μια ανάσα, και πίσω με μισό χάος. Τη δεύτερη κλείνει */
 if(S.ch>=CHAOS){if(S.sos)return finish(S,1);S.sos=1;S.ch=50;S.O.forEach(function(o){o.end+=12000});ev(S,'out');pause(S,'out',t);S.until=t+6000;return true}
 if(g>=len(S))return S.reh===1?rehEnd(S):finish(S,0);
 S.O.slice().forEach(function(o){if(g>=o.end){S.O.splice(S.O.indexOf(o),1);S.out+=o.h.filter(Boolean).length;S.lost++;S.run=0;chaos(S,L_(S).lost*(has(S,'kerasma')?.65:1));ev(S,'lost',o.i);ch=true}});
 if(!S.O.length&&S.nx-g>2200&&g>6000)S.nx=g+2200;
 if(g>=S.nx&&g<len(S)-14000){if(S.O.length<(S.reh===1?2:9)&&S.O.length<MAXO[Math.max(2,Math.min(6,A.length))]){var open=S.O.map(function(o){return o.d}),L=S.menu.filter(function(d){return d!==S.last&&open.indexOf(d)<0});if(!L.length)L=S.menu.filter(function(d){return d!==S.last});addO(S,g,pick(L));S.nx=S.on_===1?g+(L_(S).help?gap(S)*.6:5000):g+gap(S)*(.88+Math.random()*.24)}else S.nx=g+2500;ch=true}
 if(S.tr){if(g>=S.tr.end){var ok=0,k=S.tr.k;if(D.TR[k].m==='see')ok=1;if(k==='ygeio')ok=!S.I.some(function(x){return x[2]==='x'})&&A.every(function(i){return bench(S,i).length<=4})?1:0;trEnd(S,ok,g);ch=true}else if(S.tr.k==='fotia'){var z=Math.floor((g-S.tr.t0)/2500);if(z>S.tr.o){S.tr.o=z;chaos(S,2.5);ch=true}}}
 else if(S.plan.length&&g>=S.plan[0][0]&&g<LEN-20000){
  /* πνίγονται ήδη: ο μπελάς περιμένει λίγο */if(L_(S).help&&(S.ch>=60||S.O.some(function(o){return o.end-g<14000}))){S.plan[0][0]=g+5000;return ch}
  trStart(S,S.plan.shift()[1],g);ch=true}
 return ch}
function finish(S,fall){var s=S.goal.filter(function(x){return S.ok>=x}).length;S.stars.push(s);S.ph='res';S.fall=fall;S.tr=null;S.O.forEach(function(o){S.out+=o.h.filter(Boolean).length});S.O=[];S.out+=S.I.length;S.I=[];ev(S,'end',s);return true}
/* ο αρχηγός πάει παρακάτω */
function next(S,t){if(S.ph==='res'){if(S.n>=D.NIGHTS.length-1){awards(S);S.ph='end';return true}S.opts=shuf(Object.keys(D.UP).filter(function(u){return!has(S,u)&&!(u==='kleidaria'&&S.seenT.indexOf('gata')>=0)&&!(u==='gennitria'&&S.seenT.indexOf('revma')>=0)&&!(u==='pyrosvestiras'&&S.seenT.indexOf('fotia')>=0)})).slice(0,3);S.vt=S.P.map(function(){return 0});S.won='';S.until=t+45000;S.ph='vote';return true}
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
var E={LEN:LEN,len:len,lv:L_,hint:hint,rehearse:rehearse,rehEnd:rehEnd,level:level,WIN:WIN,lobby:lobby,season:season,addP:addP,act:act,tick:tick,next:next,pause:pause,resume:resume,setOn:setOn,now:now,can:can,comps:comps,bench:bench,cap:cap,has:has,active:act_,audit:audit,clone:clone,total:total,trStart:trStart,gap:gap,ev:ev,goals:goals,deal:deal};
if(typeof module!=='undefined')module.exports=E;else R.KE=E;
})(this);
