/* Υπολογιστής: η βροχή της αρχικής πέφτει πάνω στο τζάμι της ζωγραφιάς, που εδώ πιάνει τη μισή οθόνη */
(function(){
var R=document.documentElement,A=document.getElementById('app');
function fit(){if(!R.classList.contains('pcp'))return;var W=A.clientWidth/2,H=A.clientHeight,k=Math.max(W/390,H/620),ox=(W-390*k)/2,oy=H-620*k,l=Math.max(0,ox+33*k),t=Math.max(0,oy+170*k);
 [['--rx',l],['--ry',t],['--rw',Math.min(W,ox+357*k)-l],['--rh',Math.max(0,oy+367*k-t)]].forEach(function(v){A.style.setProperty(v[0],v[1]+'px')})}
addEventListener('resize',fit);fit();
})();
