/* PC: finds the picture of each screen, so pc.css can put it on the left */
(function(){
var A=document.getElementById('app'),V='.pic,.tvw,.tvs,.ons,.led,.duo';
function mark(){A.querySelectorAll('.scr').forEach(function(s){
 var k=[].slice.call(s.children,0,3),e;
 if(s.classList.contains('fit')){e=[].find.call(s.children,function(x){return x.matches('.stage.grow,.duo.grow')});if(e&&!e.classList.contains('pcs'))e.classList.add('pcs');return}
 e=k.find(function(x){return x.matches(V)||(!x.className&&x.children.length<3&&x.querySelector(':scope>'+V.split(',').join(',:scope>')))});
 if(e&&!s.querySelector('.pcv')&&s.children.length>1)e.classList.add('pcv')})}
new MutationObserver(mark).observe(A,{childList:true,subtree:true});mark();
})();
