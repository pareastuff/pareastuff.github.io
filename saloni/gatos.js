/* Ο Ζάρης στο Σαλόνι: πηγαινοέρχεται μπροστά από τον καναπέ με ό,τι φοράει, κάθεται, και αν τον πατήσεις κάτι λέει. */
(()=>{
const rm=document.getElementById('rm'),cr=document.getElementById('cr'),stage=document.getElementById('stage'),dim=document.getElementById('dim');if(!rm||!window.CAT_WALK)return;
const calm=()=>document.body.classList.contains('calm'),R=(a,b)=>a+Math.random()*(b-a),big=()=>!!document.querySelector('.bigs');
const e=document.createElement('div');e.id='zar';e.innerHTML='<b hidden></b><i></i>';rm.insertBefore(e,dim);const say=e.querySelector('b'),fig=e.querySelector('i');
const SAY=['Εγώ εδώ μένω. Εσείς είστε οι καλεσμένοι.','Ποιος κάθεται στη θέση μου;','Νιάου. Δηλαδή: ποιο παίζουμε;','Μην κοιτάς εμένα, διάλεξε χαρακτήρα.','Το χαλί είναι δικό μου. Το σαλόνι το μοιραζόμαστε.','Όποιος χάσει, βάζει κροκέτες.','Έχω στοιχηματίσει ήδη. Δεν λέω σε ποιον.','Αν ρωτήσουν, δεν έριξα εγώ το βάζο.'];
let x=390,y=764,dir=1,t=0,bt=0,bag=[],lk='';
const up=()=>+dim.style.opacity>.12;
/* η ντουλάπα μπορεί να άλλαξε, άρα διαβάζει κάθε φορά τι φοράει */
const draw=w=>{const k=w+localStorage.getItem('seira-pawn');if(k!==lk){lk=k;fig.innerHTML=MY(w)}e.className=w?'w':'s';fig.style.transform=`scaleX(${dir})`};
const put=(X,Y,s)=>{e.style.transitionDuration=s+'s';e.style.transform=`translate3d(${X}px,${Y}px,0) scale(${1.32+(Y-752)/260})`};
const here=()=>{const m=/matrix.*\((.+)\)/.exec(getComputedStyle(e).transform);if(m){const v=m[1].split(',').map(Number);x=v.length>6?v[12]:v[4];y=v.length>6?v[13]:v[5]}};
function sit(ms){clearTimeout(t);draw(0);if(!calm())t=setTimeout(walk,ms)}
function walk(){clearTimeout(t);if(calm())return sit(0);const a=big()?-60:40,b=big()?840:740;let X;do X=R(a,b);while(Math.abs(X-x)<220);const Y=R(752,784),s=Math.hypot(X-x,Y-y)/135;dir=X>x?1:-1;draw(1);put(X,Y,s);t=setTimeout(()=>{x=X;y=Y;Math.random()<.3?walk():sit(R(2200,5200))},s*1000)}
function talk(){here();put(x,y,0);sit(3600);if(!bag.length)bag=SAY.map((_,i)=>i).sort(()=>Math.random()-.5);say.textContent=SAY[bag.pop()];say.hidden=false;const w=stage.clientWidth/(stage.clientHeight/800),L=(big()?.35:.5)*w-390,l=Math.max(-L+275,Math.min(w-L-275,x));say.style.marginLeft=(l-x)/1.38+'px';clearTimeout(bt);bt=setTimeout(()=>say.hidden=true,3400)}
/* το σύρσιμο είναι από πάνω, άρα το πάτημα το πιάνουμε εδώ πριν σηκωθεί κάποιος */
cr.addEventListener('click',ev=>{if(up())return;const r=fig.getBoundingClientRect(),p=8;if(ev.clientX<r.left-p||ev.clientX>r.right+p||ev.clientY<r.top-p||ev.clientY>r.bottom+p)return;ev.stopImmediatePropagation();ev.preventDefault();talk()},true);
new MutationObserver(()=>{if(up()&&!say.hidden)say.hidden=true}).observe(dim,{attributes:true,attributeFilter:['style']});
document.addEventListener('visibilitychange',()=>{if(document.hidden){clearTimeout(t)}else{here();put(x,y,0);sit(1200)}});
put(x,y,0);sit(1600);
})();
