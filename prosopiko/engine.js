/* Ζητείται Προσωπικό: οι κανόνες μιας βραδιάς. Χωρίς οθόνη, για να δοκιμάζονται και μόνοι τους.
   Κάθε παραγγελία είναι ένα πιάτο που περνάει από πόστα με τη σειρά, και μετά περιμένει στα έτοιμα να το στείλει ο σεφ. */
(function(R){
/* s: από ποια πόστα περνάει και ποια υλικά δουλεύονται στο καθένα, με τη σειρά. from: από ποια βραδιά μπαίνει στο μενού */
var DISH={xor:{n:'Χωριάτικη',s:[['k',['tom','ang','kre','fet']]],p:10},
mou:{n:'Μουσακάς',s:[['t',['mel','kim']],['f',[]]],p:15},
psa:{n:'Ψάρι με πατάτες',s:[['t',['psa','pot']],['k',['lem']]],p:15},
gem:{n:'Γεμιστά',s:[['k',['tom','kre','riz']],['f',[]]],p:15},
sag:{n:'Σαγανάκι',s:[['t',['fet']],['k',['lem']]],p:11,from:1},
kot:{n:'Κοτόπουλο με πατάτες',s:[['k',['pot','lem']],['t',['kot']],['f',[]]],p:22,from:2}};
var ST={k:{n:'Κόψιμο'},t:{n:'Τηγάνι'},f:{n:'Φούρνος'}};
/* w: μεροκάματο, f: πόσο αργά δουλεύει, err: πόσο συχνά το χαλάει, sh/br: τι του κάνουν η φωνή και ο καλός λόγος */
var WHO={tasia:{w:35,f:1.5,err:0,sh:26,br:12,big:1},lakis:{w:0,f:.95,err:.36,sh:15,br:18,learn:.03},
 /* ο Τζόνι εξαφανίζεται για διάλειμμα. Του Ζαν-Μισέλ τα πιάτα πληρώνονται μισή φορά παραπάνω, αλλά κλαίει */
 tzoni:{w:45,f:.6,err:.16,sh:10,br:10,brk:1},zan:{w:65,f:1.15,err:.04,sh:34,br:22,chic:1,cry:1}};
/* gap: κάθε πόσα δευτερόλεπτα έρχεται παραγγελία στην αρχή και στο τέλος */
var NIGHT=[{len:150,gap:[11,6.5],max:4,goal:70,cat:1},{len:150,gap:[7.8,4.6],max:4,goal:110,cat:1,quar:1},{len:165,gap:[6,3.7],max:5,goal:170,cat:1,quar:1,vip:1}];
/* δευτερόλεπτα για κάθε υλικό, όταν δουλεύει ο υπάλληλος */
var WORK={k:1.9,t:3.5},OV=[8,13,17],LAST=22,COST=3,DEBT=3000;
var ev=function(S,k,a,b){S.ev.push({k:k,a:a,b:b})};
/* crew: [{k, post, mood, err}] */
function create(n,crew,rnd){var N=NIGHT[n],posts=crew.map(function(c){return c.post});
 return{n:n,N:N,t:0,tab:['t','k','f'].filter(function(k){return posts.indexOf(k)<0})[0]||'k',
 crew:crew.map(function(c){var w=WHO[c.k];return{k:c.k,post:c.post,on:1,mood:c.mood==null?70:c.mood,err:c.err==null?w.err:c.err,it:0,busy:0,need:0,boost:0,cd:0,done:0,bad:0,off:0,brk:w.brk?[32+rnd()*20,88+rnd()*25]:[],cry:0}}),
 O:[],I:[],ov:[0,0],id:0,nx:1,last:'',money:0,cost:0,rev:[],ok:0,lost:0,back:0,cat:0,catAt:N.cat?58+rnd()*16:0,quar:0,quarAt:N.quar?82+rnd()*16:0,vipAt:N.vip?100:0,vip:0,ev:[],over:0,rnd:rnd}}
var step=function(x){return(DISH[x.d].s[x.i]||'p')[0]},ings=function(x){return(DISH[x.d].s[x.i]||[0,[]])[1]},find=function(S,id){return S.I.filter(function(x){return x.id===id})[0]},ord=function(S,id){return S.O.filter(function(o){return o.id===id})[0]};
var emp=function(S,k){return S.crew.filter(function(e){return e.k===k})[0]};
/* δουλεύει κάποιος τώρα σε αυτό το πόστο; */
var staffed=function(S,k){return S.crew.some(function(e){return e.post===k&&e.on&&!e.off&&!e.cry})};
/* st: 0 περιμένει, 1 το δουλεύει ο υπάλληλος, 2 είναι στον φούρνο */
var queue=function(S,k){return S.I.filter(function(x){return step(x)===k&&x.st===0}).sort(function(a,b){return a.id-b.id})};
var pass=function(S){return S.I.filter(function(x){return step(x)==='p'})};
function order(S){var L=Object.keys(DISH).filter(function(d){return d!==S.last&&(DISH[d].from||0)<=S.n}),first=[['xor','mou','psa','gem'],['gem','sag'],['psa','kot']][S.n];
 var d=first[S.id]||L[Math.floor(S.rnd()*L.length)],v=0;if(S.vipAt&&S.t>S.vipAt){S.vipAt=0;v=1;d='kot'}S.last=d;
 var id=++S.id,m=(S.id<5?72:58)+DISH[d].s.length*5-5+(DISH[d].s.some(function(s){return s[0]==='f'})?6:0)+(v?16:0);S.O.push({id:id,d:d,pat:m,max:m,vip:v});S.I.push({id:id,d:d,i:0,j:0,st:0,bad:'',seen:0,tch:[]});S.cost+=COST;ev(S,v?'vip':'order',id)}
function fin(S,x,e,why){/* το λάθος του υπαλλήλου φτάνει κρυφά ως τα έτοιμα */x.j=0;x.i++;x.st=0;if(e&&x.tch.indexOf(e.k)<0)x.tch.push(e.k);if(why){x.bad=x.bad||why;e.bad++;x.who=e.k}if(step(x)==='p')ev(S,'ready',x.id,e&&e.k)}
function again(S,x){x.i=0;x.j=0;x.st=0;x.bad='';x.seen=0;x.tch=[];S.cost+=COST}
/* ο σεφ τελείωσε ένα υλικό. Αν το έκαψε, ξανακάνει μόνο αυτό */
function mine(S,id,ok){var x=find(S,id);if(!x||x.st!==0||step(x)==='p'||step(x)==='f')return false;if(!ok){S.cost+=1;ev(S,'burnt',id);return true}x.j++;if(x.j>=ings(x).length)fin(S,x);return true}
function ovenIn(S,id){var x=find(S,id),j=S.ov.indexOf(0);if(!x||x.st!==0||step(x)!=='f'||j<0)return false;x.st=2;x.t=0;x.plan=0;S.ov[j]=id;return true}
function ovenOut(S,id){var x=find(S,id);if(!x||x.st!==2||x.t<OV[0])return false;S.ov[S.ov.indexOf(id)]=0;if(x.t<=OV[1]){fin(S,x);return'ok'}again(S,x);ev(S,'burnt',id);return'burnt'}
function drop(S,id){S.I=S.I.filter(function(x){return x.id!==id});S.O=S.O.filter(function(o){return o.id!==id});var j=S.ov.indexOf(id);if(j>=0)S.ov[j]=0;S.crew.forEach(function(e){if(e.it===id)e.it=0});if(S.cat&&S.cat.id===id)S.cat=0}
/* ο Ζαν-Μισέλ παίρνει κατάκαρδα ό,τι πάει στραβά */
function hurt(S,n){S.crew.forEach(function(e){if(WHO[e.k].cry)mood(S,e,-n)})}
function send(S,id){var x=find(S,id),o=ord(S,id);if(!x||!o||step(x)!=='p')return false;var fr=o.pat/o.max,r={id:id,d:x.d,vip:o.vip,bad:x.bad,who:x.who,pay:0,s:1},T=x.tch;
 if(x.bad){S.back++;hurt(S,24)}else{var big=T.indexOf('tasia')>=0;r.chic=T.indexOf('zan')>=0;r.pay=Math.round(DISH[x.d].p*(r.chic?1.5:1))+Math.round(4*fr)+(big?1:0)+(o.vip?20:0);if(big)S.cost+=1;r.s=fr>.45?5:fr>.18?4:3;S.money+=r.pay;S.ok++}
 /* ο κριτικός μετράει για τρεις */
 for(var i=0;i<(o.vip?3:1);i++)S.rev.push(r.s);if(o.vip)S.vip=x.bad?-1:1;drop(S,id);ev(S,'sent',r);return r}
/* η δοκιμή κοστίζει λίγη υπομονή του πελάτη */
function taste(S,id){var x=find(S,id);if(!x||step(x)!=='p')return false;x.seen=1;ord(S,id).pat-=3;return x.bad||'ok'}
function redo(S,id){var x=find(S,id);if(!x||step(x)!=='p')return false;if(S.cat&&S.cat.id===id)S.cat=0;again(S,x);return true}
function shout(S,k){var e=emp(S,k);if(!e||!e.on||e.cd>0)return false;e.cd=7;/* η φωνή φέρνει πίσω όποιον βγήκε διάλειμμα */if(e.off){e.off=0;ev(S,'back',k)}e.boost=11;mood(S,e,-WHO[k].sh);return true}
function bravo(S,k){var e=emp(S,k),w=WHO[k];if(!e||!e.on||e.off||e.cd>0&&!e.cry)return false;e.cd=7;if(w.learn)e.err=Math.max(.06,e.err-w.learn);e.cry=0;mood(S,e,w.br);return true}
function free(S,e){var x=find(S,e.it);if(x&&x.st===1)x.st=0;e.it=0}
function mood(S,e,n){if(!e.on)return;e.mood=Math.max(0,Math.min(100,e.mood+n));if(!e.mood){e.on=0;e.cry=0;free(S,e);ev(S,'quit',e.k)}else if(n<0&&WHO[e.k].cry&&e.mood<36&&!e.cry){e.cry=9;free(S,e);ev(S,'cry',e.k)}}
function shoo(S){if(!S.cat)return false;S.cat.n--;if(S.cat.n<=0){S.cat=0;ev(S,'catoff')}return true}
/* καβγάς: σταματάνε και οι δύο μέχρι να πάρεις θέση. i: 0 ή 1 */
function side(S,i){var q=S.quar;if(!q)return false;S.quar=0;mood(S,emp(S,q.p[i]),12);mood(S,emp(S,q.p[1-i]),-16);ev(S,'sided',q.p[i],q.p[1-i]);return true}
function work(S,e,dt){var w=WHO[e.k],k=e.post;if(!e.on)return;e.cd=Math.max(0,e.cd-dt);e.boost=Math.max(0,e.boost-dt);
 if(e.cry){e.cry=Math.max(0,e.cry-dt);if(!e.cry)mood(S,e,14);return}
 if(e.off){e.off=Math.max(0,e.off-dt);if(!e.off)ev(S,'back',e.k);return}
 if(S.quar&&S.quar.p.indexOf(e.k)>=0)return;
 if(e.brk.length&&S.t>e.brk[0]&&!e.it&&S.t<S.N.len-LAST){e.brk.shift();e.off=13;ev(S,'brk',e.k);return}
 /* μαζί με την Τασία, ο Λάκης μαθαίνει διπλά */
 var teach=w.learn?(emp(S,'tasia')&&emp(S,'tasia').on?.04:.02):0,err=e.err+(w.err>.1&&e.mood<35?.15:0)+(w.err>.1&&e.boost>0?.1:0),sp=e.boost>0?1.8:1,good=function(){e.done++;if(teach)e.err=Math.max(.06,e.err-teach)};
 if(k==='f'){if(e.need>0){e.need-=dt*sp;return}var q=queue(S,'f')[0];if(q&&ovenIn(S,q.id)){q.plan=S.rnd()<err?1:0;e.need=1.2*w.f;return}
  S.ov.forEach(function(id){var x=id&&find(S,id);if(x&&x.t>=(x.plan?OV[1]+.5:OV[0]+1)){S.ov[S.ov.indexOf(id)]=0;if(!x.plan)good();fin(S,x,e,x.plan?'burnt':'')}});return}
 if(!e.it){var n=queue(S,k).filter(function(x){return x.id!==S.hold})[0];if(!n)return;n.st=1;e.it=n.id;e.busy=0;e.need=WORK[k]*(ings(n).length-n.j)*w.f*(.9+S.rnd()*.2)}
 e.busy+=dt*sp;if(e.busy>=e.need){var x=find(S,e.it);e.it=0;if(!x)return;var bad=S.rnd()<err;if(!bad)good();fin(S,x,e,bad?(k==='t'?'burnt':'messy'):'')}}
/* S.hold: αυτό που έχει στα χέρια του ο σεφ, για να μην το πάρει άλλος */
function tick(S,dt){if(S.over)return;var N=S.N,end=N.len-LAST;S.t+=dt;if(S.t>=S.nx&&S.t<end){if(S.O.length<N.max)order(S);S.nx=S.t+(N.gap[0]+(N.gap[1]-N.gap[0])*Math.min(1,S.t/end*1.1))*(S.n===0&&S.id<3?1.1:1)*(.88+S.rnd()*.24)}
 S.crew.forEach(function(e){work(S,e,dt)});S.ov.forEach(function(id){var x=id&&find(S,id);if(!x)return;x.t+=dt;if(x.t>=OV[2]){S.ov[S.ov.indexOf(id)]=0;again(S,x);ev(S,'burnt',id)}});
 if(!S.cat&&S.catAt&&S.t>S.catAt){var p=pass(S);if(p.length){S.cat={id:p[0].id,n:6,t:6};S.catAt=0;ev(S,'cat',p[0].id)}}
 if(S.cat){S.cat.t-=dt;if(S.cat.t<=0){var c=find(S,S.cat.id);S.cat=0;if(c&&step(c)==='p')again(S,c);ev(S,'catwin')}}
 if(S.quarAt&&S.t>S.quarAt&&!S.cat){var A=S.crew.filter(function(e){return e.on&&!e.off&&!e.cry});if(A.length>1){S.quarAt=0;if(A.length>2)A.splice(Math.floor(S.rnd()*3),1);S.quar={p:[A[0].k,A[1].k]};ev(S,'quar')}}
 S.O.slice().forEach(function(o){o.pat-=dt;if(o.pat<=0){S.lost++;for(var i=0;i<(o.vip?3:1);i++)S.rev.push(1);if(o.vip)S.vip=-1;drop(S,o.id);ev(S,'lost',o);hurt(S,16)}});
 if(!S.O.length&&S.t>6&&S.t<end&&S.nx-S.t>2)S.nx=S.t+2;
 if(S.t>=end&&!S.O.length||S.t>=N.len+30){S.over=1;S.quar=0;ev(S,'over')}}
function result(S){var w=0;S.crew.forEach(function(e){w+=Math.round(WHO[e.k].w*(e.on?1:.5))});var net=S.money-S.cost-w,s=S.rev.length?S.rev.reduce(function(a,b){return a+b},0)/S.rev.length:1;return{money:S.money,cost:S.cost,wage:w,net:net,stars:Math.round(s*10)/10,goal:net>=S.N.goal}}
/* πού χρειάζεται ο σεφ τώρα */
function hint(S){if(S.ov.some(function(id){var x=id&&find(S,id);return x&&x.t>=OV[0]&&!staffed(S,'f')}))return'f';if(pass(S).length)return'p';var b='',m=1e9;['k','t','f'].forEach(function(k){if(k==='f'&&S.ov[0]&&S.ov[1])return;var Q=queue(S,k);/* όπου υπάρχει υπάλληλος, μόνο αν έχουν μαζευτεί πολλά */if(staffed(S,k)&&(k==='f'||Q.length<2))return;var q=Q[0];if(q&&q.id<m){m=q.id;b=k}});return b}
var X={DISH:DISH,ST:ST,WHO:WHO,NIGHT:NIGHT,OV:OV,LAST:LAST,DEBT:DEBT,create:create,tick:tick,step:step,ings:ings,find:find,emp:emp,staffed:staffed,queue:queue,pass:pass,mine:mine,ovenIn:ovenIn,ovenOut:ovenOut,send:send,taste:taste,redo:redo,shout:shout,bravo:bravo,shoo:shoo,side:side,result:result,hint:hint};
if(typeof module!=='undefined')module.exports=X;else R.ZE=X})(this);
