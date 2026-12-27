/* Υπολογιστής με ποντίκι και πληκτρολόγιο: βάζει html.pcp και πλήκτρα στο παιχνίδι. Κινητά και tablet δεν αλλάζουν.
   <script src="/assets/pcplay.js" data-opts="επιλογές 1-9" data-main="κουμπιά για Enter" data-close="κουμπιά για Esc" data-pop="παράθυρα" data-focus="κουμπιά που κρατιούνται πατημένα" data-prev data-next></script>
   Προσοχή: κάθε data-main γράφεται με σειρά προτίμησης, από το πιο σημαντικό. */
(function(){
var MQ=matchMedia('(hover:hover) and (pointer:fine) and (min-width:1000px) and (min-height:520px)'),R=document.documentElement,D=document.currentScript.dataset;
var on=0;function mode(){on=MQ.matches;R.classList.toggle('pcp',on);later()}
function vis(e){if(e.disabled||e.closest('[inert],[aria-hidden=true]'))return 0;var r=e.getBoundingClientRect(),s=getComputedStyle(e);return r.width>3&&r.height>3&&s.visibility!=='hidden'&&s.pointerEvents!=='none'}
/* είναι από πάνω; ό,τι σκεπάζεται από παράθυρο δεν μετράει */
function top(e){var r=e.getBoundingClientRect(),x=r.x+r.width/2,y=r.y+r.height/2;if(x<0||y<0||x>=innerWidth||y>=innerHeight)return 1;var t=document.elementFromPoint(x,y);return !t||e.contains(t)||t.contains(e)}
function scope(){var d=[].filter.call(document.querySelectorAll('dialog[open]'+(D.pop?','+D.pop:'')),vis);return d[d.length-1]||document}
function all(q,sc){return q?[].filter.call(sc.querySelectorAll(q),function(e){return vis(e)&&top(e)}):[]}
function first(q,sc){var l=(q||'').split('|');for(var i=0;i<l.length;i++){var a=l[i]&&all(l[i],sc);if(a&&a.length)return a[0]}}
var T;function later(){clearTimeout(T);T=setTimeout(marks,120)}
function marks(){var L=on?all(D.opts,scope()).slice(0,9):[];document.querySelectorAll('[data-pk]').forEach(function(e){if(L.indexOf(e)<0)e.removeAttribute('data-pk')});if(L.length>1||(L.length&&!first(D.main,scope())))L.forEach(function(e,i){if(getComputedStyle(e).position==='static')e.style.position='relative';if(e.getAttribute('data-pk')!=i+1)e.setAttribute('data-pk',i+1)})}
new MutationObserver(function(m){if(on&&m.some(function(x){return x.attributeName!=='data-pk'}))later()}).observe(R,{childList:true,subtree:true,attributes:true,attributeFilter:['class','open','disabled','hidden']});
addEventListener('keydown',function(e){
 if(!on||e.defaultPrevented||e.ctrlKey||e.metaKey||e.altKey||e.repeat)return;
 var a=document.activeElement;if(a&&/^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName)&&!/^(button|checkbox|radio|range)$/.test(a.type))return;
 var sc=scope(),t,k=e.key;
 if(/^[1-9]$/.test(k)){marks();t=document.querySelector('[data-pk="'+k+'"]')}
 else if(k==='Enter'||k===' '){var f=first(D.focus,sc);if(f&&f!==a){f.focus();f.dispatchEvent(new KeyboardEvent('keydown',{key:k}));e.preventDefault();return}
  if(a&&a!==document.body&&/^(BUTTON|A|SUMMARY|INPUT)$/.test(a.tagName)&&vis(a))return;t=first(D.main,sc)}
 else if(k==='Escape'){if(sc.open)return;t=first(D.close,sc)}
 else if(k==='ArrowLeft')t=first(D.prev,sc);
 else if(k==='ArrowRight')t=first(D.next,sc);
 if(t){e.preventDefault();t.click()}
});
var st=document.createElement('style');st.textContent='html.pcp [data-pk]::after{content:attr(data-pk);position:absolute;right:var(--pkr,8px);top:var(--pkt,8px);left:auto;bottom:auto;width:20px;height:20px;margin:0;border:0;border-radius:6px;background:var(--pkb,rgba(0,0,0,.45));color:var(--pkc,#fff);font:700 13px/20px system-ui,sans-serif;text-align:center;letter-spacing:0;opacity:.85;pointer-events:none;transform:none;animation:none;box-shadow:none;z-index:2}html.pcp button:not(:disabled){cursor:pointer}:where(html.pcp) :where(button:not(:disabled):hover){filter:brightness(1.08)}';
document.head.appendChild(st);
MQ.addEventListener('change',mode);mode();document.addEventListener('DOMContentLoaded',later);addEventListener('resize',later);
})();
