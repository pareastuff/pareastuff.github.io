/* Ήχοι για παιχνίδια που δεν είχαν: Sold Out, 7 Ραντεβού, Χωρίς Εισιτήριο.
   Δεν αγγίζει το παιχνίδι. Κοιτάει τι εμφανίστηκε στην οθόνη και παίζει τον ήχο που ταιριάζει από το ihoi.js.
   NEW: [τι εμφανίστηκε, ήχος ή συνάρτηση(στοιχείο) που δίνει ήχο]. Μετράει η πρώτη γραμμή που ταιριάζει, ένας ήχος κάθε φορά.
   TAP: [τι πατήθηκε, ήχος]. SET: πού μπαίνει ο διακόπτης «Ήχοι» στις ρυθμίσεις. */
(function(){
var g=(location.pathname.match(/^\/(soldout|rantevou|eisitirio|masterchef|dragrace\/zoi|dragrace|douze|koumpi|rififi|ploio|blackout|souxe|topmodel|trapezi|dailies)\//)||[])[1];if(!g||!window.IHOI)return;
/* Τα παιχνίδια που έχουν ήδη δικούς τους ήχους παίρνουν μόνο ό,τι λείπει: αν το παιχνίδι έπαιξε κάτι δικό του την ίδια στιγμή, εδώ σωπαίνουμε.
   Και ακούν τον δικό τους διακόπτη: OFF[παιχνίδι] = ο παίκτης έκλεισε τον ήχο. */
var js=function(k){try{return JSON.parse(localStorage.getItem(k))||{}}catch(e){return{}}},gl=function(x){try{return new Function('return '+x)()}catch(e){}};
var OFF={masterchef:function(){return js('masterchef-set').snd===0},dragrace:function(){return gl('M.set.sound')===false},koumpi:function(){return gl('K.U.db.opts.snd')===false},topmodel:function(){return gl('G&&G.settings.sound')===false},rififi:function(){var b=js('to-rififi-1');return'snd'in b&&!b.snd},ploio:function(){var b=js('to-teleftaio-ploio-10');return'snd'in b&&!b.snd},blackout:function(){return/"snd":(0|false)/.test(Object.keys(localStorage).filter(function(k){return/blackout|mplak/i.test(k)}).map(function(k){return localStorage.getItem(k)}).join())},douze:function(){return!!js('dodeka-v1').mute},dailies:function(){return!!document.querySelector('[aria-label^="Άνοιξε τον ήχο"]')}};
var OWN=!/^(soldout|rantevou|eisitirio)$/.test(g),own=0;
if(OWN)[window.OscillatorNode,window.AudioBufferSourceNode].forEach(function(K){if(!K)return;var P=K===window.AudioBufferSourceNode?K.prototype:K.prototype,s=P.start;if(!s)return;P.start=function(){if(!IHOI.b&&!(this.buffer&&this.buffer.length<3))own=Date.now();return s.apply(this,arguments)}});
var off=0;try{off=localStorage.getItem('ihoi-off')==='1'||IHOI.hush()}catch(e){}
var lt='',ld='',tx=function(e){return e.textContent||''};
/* θετικά και αρνητικά σήματα μαζί: ό,τι είναι πιο πολύ */
var pm=function(e,neg,all,good,bad){var a=e.querySelectorAll(all).length,n=e.querySelectorAll(neg).length;return !a?'':n*2>a?bad:n*2===a?'pass':good};
var G={
soldout:{TAP:[['[data-a=nsig][data-v=lights]','reveal'],['[data-a=nsig]','amp'],['[data-a=nstart]','crowd'],['[data-a=nstop]','tape'],['[data-a=launch]','horn'],['[data-a=offer]','ring'],['[data-a=placego],[data-a=tdrive]','car'],['[data-a=endq],[data-a=endw]','page'],['[data-a=vbuy],[data-a=stksell]','cash'],['[data-a=orderm],[data-a=mord],[data-a=perm]','coin'],['[data-a=album]','mic'],['[data-a=crewyes]','okb'],['[data-a=smv]','page'],['[data-a=nav],[data-a=go]','pass']],
 NEW:[['.net',function(e){return e.classList.contains('neg')?'lose':/Sold out:/.test(tx(e.parentNode))?'grand':'cash'}],['h1',function(e){return/έσβησαν/.test(tx(e))?'dim':/Τέλος σεζόν/.test(tx(e))?'grand':''}],['.box',function(e){var h=tx(e.querySelector('h2')||e);if(/^Κλείσατε/.test(h))return'bank';if(/^Sold out/.test(h))return'grand';if(/πρώτη σου συναυλία|Καλή χρονιά/.test(h))return'win';if(e.querySelector('.tim'))return'doom';if(e.querySelector('.tag'))return pm(e,'.tag.r','.tag','ok','bad');return'pop'}],['.toast',function(e){return/Δεν |Λείπει|Τουλάχιστον|Έως|Κάτι στράβωσε/.test(tx(e))?'no':'msg'}],['.danger','buzz']],
 CLS:[['#nflash',function(e){return/Ακριβώς πάνω/.test(tx(e))?'yay':/(^| )g( |$)/.test(e.className)?'claps':/(^| )r( |$)/.test(e.className)?'aww':''}]],TXT:[['#nname','amp']],
 SET:['[data-a=slotsm]','btn lt']},
rantevou:{TAP:[['[data-like]','like'],['[data-o]','send'],['.pads button','step'],['.bt','heart'],['[data-m]','whoosh'],['[data-hg],#gd,#gx','ding'],['[data-a=del]','snip'],['[data-t]','pass']],
 NEW:[['.pop',function(e){var t=tx(e);return/Ταιριάξατε!/.test(t)?'match':/Λάθος άνθρωπος/.test(t)?'boom':'pop'}],['.toast','msg'],['.sy',function(e){var t=tx(e);return/Κόκκινη γραμμή|Επέμεινες στο ψέμα/.test(t)?'boom':/Κλείσατε ραντεβού/.test(t)?'match':/Με ψέμα|ψέμα, και γράφτηκε/.test(t)?'stab':/Χημεία \+|Εμπιστοσύνη \+/.test(t)?'ok':/[−-]\d/.test(t)?'no':''}],['.m.h','msg'],['.dl',function(e){var p=tx(e.parentNode);if(/Κόκκινη γραμμή/.test(p))return'boom';var q=e.querySelector('h3');if(/→/.test(tx(e)))return e.querySelector('.n')?'aww':'yay';return pm(e,'.n','span','ok','no')}],['#mg h3',function(e){return/Το έχεις/.test(tx(e))?'okb':''}],['h1,h2,h3',function(e){return/Η τελική επιλογή/.test(tx(e))?'heart':/Είναι μικρή η πόλη|Το δείπνο των επτά/.test(tx(e))?'stab':/^Περιμένεις/.test(tx(e))?'heart':/^Όχι από ε/.test(tx(e))?'dim':/^(Διπλό ναι|Αργά και τρυφερά|Φίλοι για πάντα|Εσύ, και μια χαρά|Το 8ο ραντεβού)/.test(tx(e))?'grand':''}]],
 CLS:[['.pads button',function(e){return e.classList.contains('lt')?'ding':''}]],
 SET:['#s1','opt']},
eisitirio:{TAP:[['.nav [data-t]','page'],['[data-shr]','pop']],
 NEW:[['.trv',function(e){var t=tx(e.parentNode);return/τρένο|τραμ/.test(t)?'train':/πλοίο|ιστιο|φέρι|καΐκι/.test(t)?'ship':/αεροπλάνο|πτήσ/.test(t)?'plane':/ποδήλατο|πόδια/.test(t)?'ding':/οτοστόπ|λεωφορείο/.test(t)?'horn2':'car'}],['.phn','msg'],['.chips',function(e){var h=tx(e.parentNode.querySelector('h3')||e);if(/Το ρίσκο βγήκε/.test(h))return'bad';if(/^Έφτασε/.test(h))return'open';if(/Τέλεια/.test(h))return'yay';if(/Δεν πειράζει/.test(h))return'aww';return pm(e,'.dn','span','ok','no')}],['.back .stp','stamp'],['#tip .in1','msg'],['h2,h3',function(e){return/^Τέλος/.test(tx(e))?'win':''}]],
 TXT:[['#tr h3',function(e){return/Το ρίσκο/.test(tx(e))?'bad':'open'}]],
 MG:1,SET:['#sv','opt']}}[g]||{TAP:[],SET:['#den-yparxei',''],
 NEW:[['h1,h2,h3',function(e){var t=tx(e);return t.length>70?'':/(^|[\s«!])(Κέρδισ|Νίκ(η|ησ)|Νικητ|Νικήτρια|Πρωταθλ|Συγχαρητήρια|Τα κατάφερ|Πρώτη θέση|Στέφ|Μπράβο|Στέμμα)/.test(t)?'grand':/(^|[\s«])(Έχασ|Αποχώρ|Αποχωρ|αποχωρ|Χρεοκοπ|Απέτυχ|Χάθηκε|Σε έπιασαν)/.test(t)?'dim':''}],['dialog,[role=dialog],.modal,.sheet',function(e){var t=tx(e).slice(0,30);if(t===ld)return'';ld=t;return'pop'}],['.toast,[role=status]',function(e){var t=tx(e).trim();if(!t||t===lt)return'';lt=t;return'msg'}]]};
var at=0,q='';function p(k,v,w){if(off||!k||OFF[g]&&OFF[g]())return;if(OWN){var n=Date.now();setTimeout(function(){if(own<n-(w||0))IHOI.play(k,v)},w?120:35)}else IHOI.play(k,v)}
/* ένας ήχος κάθε φορά: ό,τι έρθει μέσα στα ίδια 40ms παίζει μόνο το πρώτο */
function ev(k){if(!k||q)return;var n=Date.now();if(n-at<140)return;q=k;setTimeout(function(){p(q,.85,400);q='';at=Date.now()},25)}
var val=function(x,e){return typeof x==='function'?x(e):x};
document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('button,[role=button],a');if(!b||b.disabled||b.id==='ihS')return;var T=G.TAP;for(var i=0;i<T.length;i++)if(b.matches(T[i][0]))return p(T[i][1],.8);p('tap')},true);
var ok=0,no=0;
function dots(){if(!G.MG)return;var a=document.querySelectorAll('p.sm svg circle[fill="#0b6b78"]').length,b=document.querySelectorAll('p.sm svg circle[fill="#c93320"]').length;if(a>ok)ev('ok');else if(b>no)ev('no');ok=a;no=b}
function sets(){var a=document.querySelector(G.SET[0]);if(!a||document.getElementById('ihS'))return;var b=document.createElement('button');b.id='ihS';b.type='button';b.className=G.SET[1];var w=function(){b.textContent='Ήχοι: '+(off?'κλειστοί':'ανοιχτοί')};w();b.onclick=function(x){x.stopPropagation();off=!off;try{localStorage.setItem('ihoi-off',off?'1':'0');localStorage.setItem('ihoi-on',off?'0':'1')}catch(e){}w();p('up')};a.parentNode.insertBefore(b,a)}
var first=1;
function see(L){var i,j,k,n,e;
 for(i=0;i<L.length;i++){var m=L[i];
  if(m.type==='attributes'){for(j=0;G.CLS&&j<G.CLS.length;j++)if(m.target.matches&&m.target.matches(G.CLS[j][0]))ev(val(G.CLS[j][1],m.target));continue}
  for(j=0;G.TXT&&j<G.TXT.length;j++){e=m.target.nodeType===1&&(m.target.matches(G.TXT[j][0])?m.target:0);if(e)ev(val(G.TXT[j][1],e))}
  for(k=0;k<m.addedNodes.length;k++){n=m.addedNodes[k];if(n.nodeType!==1||!n.isConnected)continue;for(j=0;j<G.NEW.length;j++){e=n.matches(G.NEW[j][0])?n:n.querySelector(G.NEW[j][0]);if(e){var z=val(G.NEW[j][1],e);if(z){ev(z);break}}}}}
 dots();sets()}
function go(){new MutationObserver(function(L){try{if(first){first=0;sets();return}see(L)}catch(e){}}).observe(document.body,{subtree:true,childList:true,attributes:true,attributeFilter:['class']})}
if(document.body)go();else document.addEventListener('DOMContentLoaded',go);
})();
