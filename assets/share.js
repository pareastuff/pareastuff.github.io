/* «Στείλ’ το σε φίλο»: ένα κουμπί με data-shr σε οποιοδήποτε μενού ανοίγει το μοίρασμα του κινητού με τη διεύθυνση του παιχνιδιού.
   Όπου δεν υπάρχει μοίρασμα (υπολογιστής), αντιγράφει τη διεύθυνση. */
(function(){
if(window.SHR)return;
function data(){var p=location.pathname.replace(/index\.html$/,''),g=/[?&]g=(\w+)/.exec(location.search),m=function(k){var e=document.querySelector('meta[property="og:'+k+'"]');return e&&e.content},
 t=(m('title')||document.title).split(' | ')[0],x=m('description')||'';
 if(g&&/giatinparea/.test(p)){t=(window.SHOW&&SHOW.name)||document.title||t;x='Παίζουμε παρέα; Ο καθένας από το κινητό του.'}
 return{title:t,text:x?t+': '+x:t,url:'https://pareastuff.gr'+p+(g?'?g='+g[1]:'')}}
function say(t){var o=document.getElementById('shrT');if(o)o.remove();o=document.createElement('div');o.id='shrT';o.setAttribute('role','status');o.textContent=t;
 o.style.cssText='position:fixed;left:50%;transform:translateX(-50%);bottom:calc(84px + env(safe-area-inset-bottom,0px));z-index:2147483600;max-width:86vw;box-sizing:border-box;padding:12px 18px;border:3px solid #1d1033;border-radius:16px;background:#ffd257;color:#1d1033;font:700 16px/1.35 system-ui,sans-serif;text-align:center;word-break:break-word';
 (document.querySelector('dialog[open]')||document.body).appendChild(o);setTimeout(function(){o.remove()},4200)}
function copy(d){var no=function(){say('Δώσε του αυτή τη διεύθυνση: '+d.url.replace('https://',''))};try{navigator.clipboard.writeText(d.url).then(function(){say('Αντιγράφηκε η διεύθυνση. Κάνε επικόλληση όπου θέλεις.')},no)}catch(e){no()}}
window.SHR=function(){var d=data();if(navigator.share&&(!navigator.canShare||navigator.canShare(d)))navigator.share(d).catch(function(e){if(!e||e.name!=='AbortError')copy(d)});else copy(d);return 1};
/* πριν από τους ακροατές των παιχνιδιών: το κουμπί κάνει μόνο αυτό */
window.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('[data-shr]');if(!b)return;e.preventDefault();e.stopImmediatePropagation();SHR()},true);
})();
