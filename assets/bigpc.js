/* Μεγάλη οθόνη υπολογιστή: όλο το παιχνίδι μεγαλώνει ανάλογα με το παράθυρο, σαν το ζουμ του browser.
   Κινητά, tablet και μικρά laptop μένουν όπως είναι. */
(function(){
var MQ=matchMedia('(hover:hover) and (pointer:fine)'),R=document.documentElement;if(!('zoom' in R.style))return;
var z=1,seen=[],RX=/(-?\d*\.?\d+)([dsl]?v(?:h|w|min|max))\b/g;
function calc(){return MQ.matches?Math.max(1,Math.min(1.7,innerWidth/1340,innerHeight/740)):1}
/* τα vh και vw μετράνε πάντα το παράθυρο: διαιρούνται με τη μεγέθυνση */
function rules(L){for(var i=0;i<L.length;i++){var r=L[i],s=r.style;if(s&&s.cssText&&/\dv[hwm]|\d[dsl]v[hw]/.test(s.cssText))seen.push([s,s.cssText]);if(r.cssRules)rules(r.cssRules)}}
var done=[];function scan(){var k=seen.length;[].forEach.call(document.styleSheets,function(s){if(done.indexOf(s)>=0)return;try{rules(s.cssRules);done.push(s)}catch(e){}});for(;k<seen.length;k++)one(seen[k])}
function one(a){a[0].cssText=z===1?a[1]:a[1].replace(RX,function(m,n,u){return(n/z).toFixed(3)+u})}
function set(){var n=+calc().toFixed(3);if(n<1.06)n=1;if(n===z)return;z=n;R.style.zoom=z===1?'':z;seen.forEach(one);window.BIGZ=z}
window.BIGZ=1;set();scan();
new MutationObserver(function(m){if(m.some(function(x){return[].some.call(x.addedNodes,function(e){return/^(STYLE|LINK)$/.test(e.tagName)})}))scan()}).observe(R,{childList:true,subtree:true});
document.addEventListener('DOMContentLoaded',scan);addEventListener('load',scan,true);addEventListener('resize',set);
})();
