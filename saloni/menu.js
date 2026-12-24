/* Μενού του σαλονιού, ίδιο με της κεντρικής: πλακάκια με εικονίδια. Τα κοινά (πιόνι, τρόπαια, νέα, γνώμη, ρυθμίσεις) ανοίγουν στην κεντρική με #m=… */
(function(){
var S=window.SALONI;if(!S||window.SALONI_DEMO)return;var $=function(i){return document.getElementById(i)},TV=S.TV,A=document.createElement('button');
var I=function(p){return'<svg viewBox="0 0 40 40" aria-hidden="true" fill="none" stroke="#1d1033" stroke-width="3.600" stroke-linejoin="round" stroke-linecap="round">'+p+'</svg>'};
var IC={game:I('<rect x="4" y="11" width="32" height="20" rx="9" fill="#fff"/><path d="M13 17v8M9 21h8"/><circle cx="26" cy="18.500" r="1.600" fill="#ff4f6d"/><circle cx="29.500" cy="23.500" r="1.600" fill="#2eb872"/>'),
 code:I('<rect x="3" y="10" width="34" height="20" rx="6" fill="#fff"/><path d="M10 20h.1M16.500 20h.1M23 20h.1" stroke-width="5"/><path d="M30 16v8" stroke="#ff4f9a"/>'),
 tv:I('<path d="M14 4l6 7 6-7"/><rect x="4" y="11" width="32" height="22" rx="5" fill="#ff4f9a"/><rect x="9" y="16" width="16" height="12" rx="2.500" fill="#fff" stroke-width="2.600"/><path d="M30.500 19h.1M30.500 25h.1"/>'),
 how:I('<path d="M20 9Q13 4 5 6V32Q13 30 20 35Q27 30 35 32V6Q27 4 20 9Z" fill="#fff"/><path d="M20 9V35"/><path d="M10 14h5M10 20h5M25 14h5M25 20h5" stroke-width="2.600"/>'),
 home:I('<path d="M5 19L20 6 35 19V35H5Z" fill="#fff"/><path d="M16 35V24h8V35" fill="#ff4f9a"/>'),
 pawn:'<svg viewBox="-6 -10 42 56" aria-hidden="true"><path d="M15 2a9 9 0 0 1 6 16c1 9 3 15 7 19v7H2v-7c4-4 6-10 7-19A9 9 0 0 1 15 2Z" fill="#5b46e0" stroke="#1d1033" stroke-width="3.600" stroke-linejoin="round"/></svg>',
 tro:I('<path d="M11 6h18v9q0 10-9 10T11 15ZM17 25h6v6h-6Z" fill="#ffcd38"/><path d="M11 10H5q0 9 7 10M29 10h6q0 9-7 10"/><path d="M12 31h16v4H12Z" fill="#6b3fd6"/>'),
 neo:I('<path d="M20 4l4.500 10 11 1-8.300 7.200 2.500 10.800L20 27.300 10.300 33l2.500-10.800L4.500 15l11-1Z" fill="#fff"/>'),
 send:I('<path d="M4 19L36 5 26 35 19 23Z" fill="#fff"/><path d="M19 23L36 5"/>'),
 say:I('<path d="M20 5C10 5 4 11 4 18c0 5 3 8 6 10l-1 8 8-5h3c10 0 16-6 16-13S30 5 20 5Z" fill="#fff"/><path d="M13 15h14M13 21h9" stroke-width="2.800"/>'),
 set:I('<path d="M6 11h28M6 20h28M6 29h28"/><circle cx="14" cy="11" r="4" fill="#ffcd38"/><circle cx="26" cy="20" r="4" fill="#ff4f6d"/><circle cx="12" cy="29" r="4" fill="#2eb872"/>')};
var go=function(u){return function(){location.href=u}},D=document.createElement('dialog');D.id='mn';D.setAttribute('aria-label','Μενού');document.body.appendChild(D);
D.addEventListener('click',function(e){if(e.target===D)D.close()});
function draw(t,h,back){D.innerHTML='<div class="mh">'+(back?'<button class="mb0" aria-label="Πίσω στο μενού"><svg viewBox="0 0 24 24"><path d="M15 4l-8 8 8 8" fill="none" stroke="currentColor" stroke-width="3.600" stroke-linecap="round" stroke-linejoin="round"/></svg></button>':'')+'<h2>'+t+'</h2><button class="mx">Κλείσιμο</button></div>'+h;D.querySelector('.mx').onclick=function(){D.close()};if(back)D.querySelector('.mb0').onclick=menu;if(!D.open)D.showModal();D.scrollTop=0}
/* όλα τα παιχνίδια με τα λογότυπά τους: πατάς και σηκώνεται ο χαρακτήρας */
function games(){var L=S.CH.map(function(c,i){return[c,i]}).filter(function(x){return x[0].on!==false});draw('Τα παιχνίδια','<div class="mgm">'+L.map(function(x){var c=x[0];return'<button data-i="'+x[1]+'"><img src="'+(c.g?'logo/'+c.g+'.svg':'../giatinparea/icon-512.png')+'" alt=""><span><b>'+c.game+'</b><small>'+c.who+' · '+c.pl+'</small></span></button>'}).join('')+'</div>',1);
 D.querySelectorAll('[data-i]').forEach(function(b){b.onclick=function(){D.close();S.pick(+b.dataset.i)}})}
function send(){var u='https://pareastuff.gr/saloni/',d={title:'Σαλόνι LIVE',text:'Παίζουμε παρέα; Ο καθένας από το κινητό του.',url:u};
 var end=function(t){draw('Στείλ’ το σε φίλο','<p class="mp">'+t+'</p><p class="ad">pareastuff.gr/saloni</p>',1)};
 if(navigator.share)navigator.share(d).catch(function(e){if(e&&e.name!=='AbortError')end('Δώσε του αυτή τη διεύθυνση:')});else if(navigator.clipboard)navigator.clipboard.writeText(u).then(function(){end('Αντιγράφηκε! Κάνε επικόλληση όπου θέλεις.')},function(){end('Δώσε του αυτή τη διεύθυνση:')});else end('Δώσε του αυτή τη διεύθυνση:')}
var press=function(id){return function(){D.close();$(id).click()}};
function menu(){var X=TV?[['Τα παιχνίδια',IC.game,'#ffd257',games],['Πώς παίζεται',IC.how,'#bfe8ff',press('how')],['Έξοδος στην αρχική',IC.home,'#ffc6d4',go('/')]]
 :[['Τα παιχνίδια',IC.game,'#ffd257',games],['Έχω κωδικό',IC.code,'#ffe9a8',press('join')],['Μεγάλη οθόνη',IC.tv,'#ffd3e8',press('big')],['Πώς παίζεται',IC.how,'#bfe8ff',press('how')],['Σειρά σου!',IC.home,'#d9f0a8',go('/')],['Τα Dailies','<img src="../dailies/icon-192.png" alt="">','#ffb3d1',go('/#m=dai')],['Το πιόνι σου',IC.pawn,'#ffd257',go('/#m=pawn')],['Τρόπαια',IC.tro,'#ffe9a8',go('/#m=tro')],['Τι νέο υπάρχει',IC.neo,'#ff9ed0',go('/#m=neo')],['Στείλ’ το σε φίλο',IC.send,'#c9f0c2',send],['Πες μου τη γνώμη σου',IC.say,'#ffd9a8',go('/#m=say')],['Ρυθμίσεις',IC.set,'#fdf0d2',go('/#m=set')]];
 draw('Μενού','<div class="mg">'+X.map(function(x,i){return'<button data-m="'+i+'" style="background:'+x[2]+'">'+x[1]+'<span>'+x[0]+'</span></button>'}).join('')+'</div>');D.querySelectorAll('[data-m]').forEach(function(b){b.onclick=X[+b.dataset.m][3]})}
A.type='button';A.id='mb';A.className='tb o';A.setAttribute('aria-label','Μενού');A.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 6h18M3 12h18M3 18h18" stroke="currentColor" stroke-width="3.400" stroke-linecap="round"/></svg>';A.onclick=menu;$('how').after(A);
})();
