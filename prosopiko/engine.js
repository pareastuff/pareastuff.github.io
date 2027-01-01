/* Ζητείται Προσωπικό: οι κανόνες μιας βραδιάς. Χωρίς οθόνη, για να δοκιμάζονται και μόνοι τους.
   Κάθε παραγγελία είναι ένα πιάτο που περνάει από σταθμούς με τη σειρά, και μετά περιμένει στο πάσο να το στείλει ο σεφ. */
(function(R){
/* s: από ποια πόστα περνάει και ποια υλικά δουλεύονται στο καθένα, με τη σειρά */
var DISH={xor:{n:'Χωριάτικη',s:[['k',['tom','ang','kre','fet']]],p:10},
mou:{n:'Μουσακάς',s:[['t',['mel','kim']],['f',[]]],p:15},
psa:{n:'Ψάρι με πατάτες',s:[['t',['psa','pot']],['k',['lem']]],p:15},
gem:{n:'Γεμιστά',s:[['k',['tom','kre','riz']],['f',[]]],p:15}};
var ST={k:{n:'Κόψιμο',ic:'k'},t:{n:'Τηγάνι',ic:'t'},f:{n:'Φούρνος',ic:'f'}};
/* f: πόσο αργά δουλεύει, err: πόσο συχνά το χαλάει, sh/br: τι του κάνουν η φωνή και ο καλός λόγος */
var WHO={tasia:{n:'Κυρία Τασία',s:'Τασία',w:35,f:1.5,err:0,sh:26,br:12,big:1},lakis:{n:'Λάκης',s:'Λάκης',w:0,f:.95,err:.36,sh:15,br:18,learn:.03}};
/* δευτερόλεπτα για κάθε υλικό, όταν δουλεύει ο υπάλληλος */
var WORK={k:1.9,t:3.5},OV=[8,13,17],LEN=150,LAST=22,MAXO=4,COST=3,CASH=60,GOAL=70,DEBT=3000;
var ev=function(S,k,a,b){S.ev.push({k:k,a:a,b:b})};
function create(who,post,rnd){var w=WHO[who];return{t:0,who:who,post:post,tab:post==='k'?'t':'k',emp:{on:1,mood:70,err:w.err,busy:0,need:0,it:0,boost:0,done:0,bad:0,cd:0},O:[],I:[],ov:[0,0],id:0,nx:1,last:'',money:0,cost:0,rev:[],ok:0,lost:0,back:0,sent:0,cat:0,catAt:62+rnd()*16,ev:[],over:0,rnd:rnd}}
var step=function(x){return(DISH[x.d].s[x.i]||'p')[0]},ings=function(x){return(DISH[x.d].s[x.i]||[0,[]])[1]},find=function(S,id){return S.I.filter(function(x){return x.id===id})[0]};
/* ό,τι περιμένει σε έναν σταθμό. st: 0 περιμένει, 1 το δουλεύει ο υπάλληλος, 2 είναι στον φούρνο */
var queue=function(S,k){return S.I.filter(function(x){return step(x)===k&&x.st===0}).sort(function(a,b){return a.id-b.id})};
var pass=function(S){return S.I.filter(function(x){return step(x)==='p'})};
function order(S){var L=Object.keys(DISH).filter(function(d){return d!==S.last});var d=['xor','mou','psa','gem'][S.id]||L[Math.floor(S.rnd()*L.length)];S.last=d;var id=++S.id,m=(S.id<5?72:58)+(d==='mou'||d==='gem'?10:0);S.O.push({id:id,d:d,pat:m,max:m,g:Math.floor(S.rnd()*6)});S.I.push({id:id,d:d,i:0,j:0,st:0,bad:'',seen:0,by:''});S.cost+=COST;ev(S,'order',id)}
function done(S,x,ok,by,why){x.j=0;if(ok){x.i++;x.st=0;x.by=by;if(by!=='me')x.tch=1;if(step(x)==='p')ev(S,'ready',x.id);return}
 /* το λάθος του σεφ φαίνεται αμέσως και το πιάτο ξαναρχίζει. Του υπαλλήλου φτάνει κρυφά ως το πάσο */
 if(by==='me'){again(S,x);ev(S,'burnt',x.id)}else{x.bad=x.bad||why;x.i++;x.st=0;x.by=by;x.tch=1;S.emp.bad++;if(step(x)==='p')ev(S,'ready',x.id)}}
function again(S,x){x.i=0;x.j=0;x.st=0;x.bad='';x.seen=0;x.tch=0;S.cost+=COST}
/* ο σεφ τελείωσε ένα υλικό. Αν το έκαψε, ξανακάνει μόνο αυτό */
function mine(S,id,ok){var x=find(S,id);if(!x||x.st!==0||step(x)==='p'||step(x)==='f')return false;if(!ok){S.cost+=1;ev(S,'burnt',id);return true}x.j++;if(x.j>=ings(x).length)done(S,x,1,'me');return true}
function ovenIn(S,id,by){var x=find(S,id),j=S.ov[0]?S.ov[1]?-1:1:0;if(!x||x.st!==0||step(x)!=='f'||j<0)return false;x.st=2;x.t=0;x.ob=by||'me';S.ov[j]=id;return true}
function ovenOut(S,id){var x=find(S,id);if(!x||x.st!==2||x.t<OV[0])return false;S.ov[S.ov.indexOf(id)]=0;var ok=x.t<=OV[1];done(S,x,ok,'me');return ok?'ok':'burnt'}
function drop(S,id){S.I=S.I.filter(function(x){return x.id!==id});S.O=S.O.filter(function(o){return o.id!==id});var j=S.ov.indexOf(id);if(j>=0)S.ov[j]=0;if(S.emp.it===id)S.emp.it=0;if(S.cat&&S.cat.id===id)S.cat=0}
function send(S,id){var x=find(S,id),o=S.O.filter(function(o){return o.id===id})[0];if(!x||!o||step(x)!=='p')return false;var fr=o.pat/o.max,r={id:id,d:x.d,g:o.g,bad:x.bad,pay:0,s:1};S.sent++;
 if(x.bad)S.back++;else{var big=S.emp.on&&WHO[S.who].big&&x.tch;r.pay=DISH[x.d].p+Math.round(4*fr)+(big?1:0);if(big){S.cost+=1}r.s=fr>.45?5:fr>.18?4:3;S.money+=r.pay;S.ok++}
 S.rev.push(r.s);drop(S,id);ev(S,'sent',r);return r}
/* η δοκιμή κοστίζει λίγη υπομονή του πελάτη */
function taste(S,id){var x=find(S,id),o=S.O.filter(function(o){return o.id===id})[0];if(!x||step(x)!=='p')return false;x.seen=1;o.pat-=3;return x.bad||'ok'}
function redo(S,id){var x=find(S,id);if(!x||step(x)!=='p')return false;again(S,x);return true}
function shout(S){var e=S.emp,w=WHO[S.who];if(!e.on||e.cd>0)return false;e.cd=7;e.boost=11;mood(S,-w.sh);return true}
function bravo(S){var e=S.emp,w=WHO[S.who];if(!e.on||e.cd>0)return false;e.cd=7;if(w.learn)e.err=Math.max(.06,e.err-w.learn);mood(S,w.br);return true}
function mood(S,n){var e=S.emp;e.mood=Math.max(0,Math.min(100,e.mood+n));if(!e.mood&&e.on){e.on=0;var x=find(S,e.it);if(x)x.st=0;e.it=0;ev(S,'quit')}}
function shoo(S){if(!S.cat)return false;S.cat.n--;if(S.cat.n<=0){S.cat=0;ev(S,'catoff')}return true}
function crew(S,dt){var e=S.emp,w=WHO[S.who],k=S.post;if(!e.on)return;e.cd=Math.max(0,e.cd-dt);e.boost=Math.max(0,e.boost-dt);var err=e.err+(w.err&&e.mood<35?.15:0)+(w.err&&e.boost>0?.1:0);
 if(k==='f'){/* στον φούρνο: βάζει και βγάζει, ο Λάκης καμιά φορά ξεχνιέται */
  if(e.need>0){e.need-=dt*(e.boost>0?1.8:1);return}var q=queue(S,'f')[0];if(q&&ovenIn(S,q.id,S.who)){q.plan=S.rnd()<err?1:0;e.need=1.2*w.f;return}
  S.ov.forEach(function(id){var x=id&&find(S,id);if(x&&x.t>=(x.plan?OV[1]+.5:OV[0]+1)){S.ov[S.ov.indexOf(id)]=0;e.done++;if(!x.plan&&w.learn)e.err=Math.max(.06,e.err-.02);done(S,x,!x.plan,S.who,'burnt')}});return}
 if(!e.it){var n=queue(S,k).filter(function(x){return x.id!==S.hold})[0];if(!n)return;n.st=1;e.it=n.id;e.busy=0;e.need=WORK[k]*(ings(n).length-n.j)*w.f*(.9+S.rnd()*.2)}
 e.busy+=dt*(e.boost>0?1.8:1);if(e.busy>=e.need){var x=find(S,e.it);e.it=0;if(!x)return;var bad=S.rnd()<err;e.done++;if(!bad&&w.learn)e.err=Math.max(.06,e.err-.02);done(S,x,!bad,S.who,k==='t'?'burnt':'messy')}}
/* S.hold: αυτό που έχει στα χέρια του ο σεφ, για να μην το πάρει ο υπάλληλος */
function tick(S,dt){if(S.over)return;S.t+=dt;if(S.t>=S.nx&&S.t<LEN-LAST){if(S.O.length<MAXO)order(S);S.nx=S.t+(S.id<3?11:Math.max(6.5,11-S.t/32))*(.88+S.rnd()*.24)}
 crew(S,dt);S.ov.forEach(function(id){var x=id&&find(S,id);if(!x)return;x.t+=dt;if(x.t>=OV[2]){S.ov[S.ov.indexOf(id)]=0;again(S,x);ev(S,'burnt',id)}});
 if(!S.cat&&S.catAt&&S.t>S.catAt){var p=pass(S);if(p.length){S.cat={id:p[0].id,n:6,t:6};S.catAt=0;ev(S,'cat',p[0].id)}}
 if(S.cat){S.cat.t-=dt;if(S.cat.t<=0){var c=find(S,S.cat.id);S.cat=0;if(c)again(S,c);ev(S,'catwin')}}
 S.O.slice().forEach(function(o){o.pat-=dt;if(o.pat<=0){S.lost++;S.rev.push(1);drop(S,o.id);ev(S,'lost',o)}});
 if(!S.O.length&&S.t>6&&S.t<LEN-LAST&&S.nx-S.t>2)S.nx=S.t+2;
 if(S.t>=LEN-LAST&&!S.O.length||S.t>=LEN+30){S.over=1;ev(S,'over')}}
function result(S){var w=WHO[S.who].w*(S.emp.on?1:.5),net=S.money-S.cost-Math.round(w),s=S.rev.length?S.rev.reduce(function(a,b){return a+b},0)/S.rev.length:1;return{money:S.money,cost:S.cost,wage:Math.round(w),net:net,stars:Math.round(s*10)/10,goal:net>=GOAL,debt:DEBT-Math.max(0,net)}}
/* πού χρειάζεται ο σεφ τώρα */
function hint(S){if(S.ov.some(function(id){var x=id&&find(S,id);return x&&x.t>=OV[0]&&!(S.post==='f'&&S.emp.on)}))return'f';if(pass(S).length)return'p';var b='',m=1e9;['k','t','f'].forEach(function(k){if(k===S.post&&S.emp.on)return;if(k==='f'&&S.ov[0]&&S.ov[1])return;var q=queue(S,k)[0];if(q&&q.id<m){m=q.id;b=k}});return b}
var X={DISH:DISH,ST:ST,WHO:WHO,OV:OV,LEN:LEN,LAST:LAST,CASH:CASH,GOAL:GOAL,DEBT:DEBT,create:create,tick:tick,step:step,ings:ings,find:find,queue:queue,pass:pass,mine:mine,ovenIn:ovenIn,ovenOut:ovenOut,send:send,taste:taste,redo:redo,shout:shout,bravo:bravo,shoo:shoo,result:result,hint:hint};
if(typeof module!=='undefined')module.exports=X;else R.ZE=X})(this);
