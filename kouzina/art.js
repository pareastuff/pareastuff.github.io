/* Πανικός στην Κουζίνα: σχέδια. Κάθε υλικό έχει δικό του σχήμα, όχι μόνο χρώμα. */
(function(R){
var K='#1d1033';
var P=function(d,f,w,x){return'<path d="'+d+'" fill="'+f+'" stroke="'+K+'" stroke-width="'+(w==null?3.5:w)+'" stroke-linejoin="round" stroke-linecap="round" '+(x||'')+'/>'};
var C=function(x,y,r,f,w){return'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+f+'"'+(w===0?'':' stroke="'+K+'" stroke-width="'+(w||3.5)+'"')+'/>'};
var L=function(d,c,w){return'<path d="'+d+'" fill="none" stroke="'+(c||K)+'" stroke-width="'+(w||3)+'" stroke-linecap="round" stroke-linejoin="round"/>'};
/* 64x64 */
var I={
tom:C(32,37,22,'#ee3a2c')+P('M32 22L22 14L30 16L32 7L36 16L45 13L36 22Z','#2f9e44',3)+L('M19 33Q21 26 27 25','#ff9d8c',4),
ang:'<g transform="rotate(-38 32 32)">'+P('M6 32Q6 21 18 21H46Q58 21 58 32Q58 43 46 43H18Q6 43 6 32Z','#3fa648')+L('M16 28H26M34 28H46M22 36H32M40 36H48','#a8e08a',3)+'</g>',
kre:P('M32 8Q34 18 46 24Q58 32 54 44Q50 57 32 57Q14 57 10 44Q6 32 18 24Q30 18 32 8Z','#b0518f')+L('M32 20Q22 34 28 52M32 20Q42 34 36 52','#f0b9dc',3)+L('M26 58L24 62M32 58V62M38 58L40 62',K,2.5),
fet:P('M6 40L38 16L58 30V46L26 56L6 50Z','#fffdf4')+L('M6 40L26 46L58 30M26 46V56',K,3)+C(18,49,2,'#d9d2bd',0)+C(40,46,2.5,'#d9d2bd',0)+C(34,28,2.5,'#d9d2bd',0),
pot:P('M10 36Q6 20 22 14Q38 6 50 16Q62 28 54 44Q46 58 28 54Q12 52 10 36Z','#d9a55b')+L('M22 26L25 29M40 22L43 24M30 42L34 43M46 38L47 41M20 40L22 41','#8a5a2a',3.5),
gia:P('M12 26H52L47 56H17Z','#fff')+P('M8 18H56V27H8Z','#5aa9e6')+P('M22 18Q24 6 32 11Q42 4 42 18Z','#fff')+L('M22 42Q32 48 42 42','#5aa9e6',4),
lem:P('M5 33Q12 29 16 22Q26 11 40 14Q52 18 54 29L60 33L54 37Q50 50 36 51Q20 52 14 42Q11 36 5 33Z','#ffd93b')+L('M22 26Q28 20 36 21','#fff6b8',4),
psa:P('M4 33Q18 12 40 24L58 13Q54 33 58 52L40 42Q18 54 4 33Z','#6fb1d8')+C(17,30,3.5,K,0)+L('M27 25Q32 33 27 42','#2b5f82',3.5)+L('M36 30L42 33L36 37','#2b5f82',3),
fas:'<g transform="rotate(-20 22 26)">'+P('M10 26Q10 14 22 16Q26 22 34 16Q42 20 36 30Q24 40 14 34Q10 32 10 26Z','#f6ead0')+'</g><g transform="rotate(25 42 40)">'+P('M28 40Q28 28 40 30Q44 36 52 30Q60 34 54 44Q42 54 32 48Q28 46 28 40Z','#f6ead0')+'</g><g transform="rotate(-8 18 48) translate(0 8) scale(.8)">'+P('M8 44Q8 34 18 36Q22 41 28 36Q36 40 30 48Q20 56 12 52Q8 50 8 44Z','#e8c98f')+'</g>',
mak:P('M20 8L25 30H39L44 8L38 10L34 6L30 10L26 6Z','#f7cf6b')+P('M25 34L16 57L24 54L29 59L35 54L41 59L48 56L39 34Z','#f7cf6b')+L('M30 12L31 28M36 11L35 28M29 38L26 52M35 38L38 52','#c98f2b',2.5)+P('M21 28H43V37H21Z','#d92b2b'),
kim:P('M8 46Q4 34 16 32Q14 20 28 22Q36 10 46 22Q58 24 54 36Q62 46 50 52H16Q10 52 8 46Z','#c9605a')+L('M18 40Q24 34 28 41Q34 46 38 38Q44 32 48 41M28 28Q34 32 40 28','#ffb3a3',3.5),
avg:P('M32 6Q50 14 51 37Q50 57 32 57Q14 57 13 37Q14 14 32 6Z','#fff3dd')+L('M22 30Q24 20 31 16','#fff',5),
riz:P('M18 18Q8 34 11 50Q14 58 32 58Q50 58 53 50Q56 34 46 18Z','#e9d3a6')+P('M16 18L20 6L28 12L32 5L37 12L45 6L48 18Z','#e9d3a6')+L('M15 18H49','#d92b2b',4)+'<g fill="#fff" stroke="'+K+'" stroke-width="2"><ellipse cx="26" cy="38" rx="3" ry="6" transform="rotate(20 26 38)"/><ellipse cx="38" cy="36" rx="3" ry="6" transform="rotate(-20 38 36)"/><ellipse cx="32" cy="48" rx="3" ry="6" transform="rotate(75 32 48)"/></g>',
mel:P('M44 15Q60 30 48 48Q36 62 18 54Q4 46 12 34Q18 26 27 24Q38 22 44 15Z','#5b2a86')+P('M36 20Q38 8 52 4L56 10Q50 12 52 24Q44 28 36 20Z','#2f9e44',3)+L('M18 42Q20 34 28 32','#b58ae0',4)};
var svg=function(h,v,c,l){return'<svg viewBox="'+(v||'0 0 64 64')+'"'+(c?' class="'+c+'"':'')+(l?' role="img" aria-label="'+l+'"':' aria-hidden="true"')+'>'+h+'</svg>'};
var at=function(x,y,s,h){return'<g transform="translate('+x+' '+y+') scale('+s+')">'+h+'</g>'};
/* κομμένο: το ίδιο υλικό σε φέτες που χωρίζουν */
var cut=function(h){return[0,1,2].map(function(i){return'<svg x="'+(i*24-3.500)+'" y="'+(i===1?5:-1)+'" width="21.330" height="64" viewBox="'+i*21.33+' 0 21.330 64">'+h+'</svg>'}).join('')};
var burnt=P('M12 44Q6 30 18 24Q20 12 34 18Q50 14 50 30Q60 40 48 50Q30 58 12 44Z','#2b2430')+L('M20 36L27 31L33 38L41 32','#ff7a1a',3)+L('M22 12Q18 7 22 3M34 10Q30 5 34 1M46 14Q42 9 46 5','#8b8494',3);
/* το σχήμα από κάτω δείχνει πού μαγειρεύτηκε: στρογγυλό τηγάνι, ταψί ή μπολ */
function item(t,s){if(s==='x')return burnt;var h=I[t],l=s.slice(-1);if(s.charAt(0)==='k')h=cut(h);
 if(l==='t')return P('M42 50L62 60',K,7)+'<ellipse cx="30" cy="42" rx="28" ry="17" fill="#4a4356" stroke="'+K+'" stroke-width="3.500"/><ellipse cx="30" cy="40" rx="22" ry="11" fill="#ffb23e"/>'+at(9,6,.66,h)+L('M8 14Q4 9 8 4M54 14Q50 9 54 4','#ff7a1a',3);
 if(l==='f')return P('M2 34H62L56 58H8Z','#c9632b')+P('M0 30H64V38H0Z','#e58a4a',3)+at(11,0,.66,h)+L('M8 16Q12 11 8 6M56 16Q60 11 56 6','#ff7a1a',3);
 if(l==='b')return at(11,-2,.66,h)+P('M4 32H60Q58 60 32 60Q6 60 4 32Z','#5aa9e6')+L('M14 42Q32 50 50 42','#fff',3.5)+L('M10 24Q6 18 10 12M54 24Q50 18 54 12','#8fc4ee',3);
 return h}
var it=function(t,s,c,l){return svg(item(t,s||''),'-2 -2 68 68',c||'',l)};
/* σταθμοί και εργαλεία */
var O={
k:P('M6 44L40 8Q56 14 54 30L30 50Z','#dfe8f1')+P('M6 44L18 54Q14 62 6 60Q0 54 6 44Z','#8a4a22')+L('M40 16Q48 20 48 28','#fff',4),
t:P('M44 36L62 44',K,9)+'<ellipse cx="28" cy="34" rx="25" ry="17" fill="#3a3152" stroke="'+K+'" stroke-width="3.500"/><ellipse cx="28" cy="31" rx="18" ry="10" fill="#ffb23e"/>'+C(22,31,3,'#fff3',0)+L('M16 10Q12 6 16 2M28 9Q24 5 28 1M40 10Q36 6 40 2','#ff7a1a',3),
f:P('M6 6H58V58H6Z','#c9d2dc')+P('M13 24H51V50H13Z','#3a2230')+P('M20 50Q18 38 26 34Q26 40 30 40Q28 32 34 28Q36 36 42 40Q46 46 42 50Z','#ff7a1a',2.5)+C(16,15,3.5,'#d92b2b',2.5)+C(28,15,3.5,'#fff',2.5)+L('M38 15H50',K,4),
b:P('M8 26H56V46Q56 58 44 58H20Q8 58 8 46Z','#d92b2b')+P('M4 20H60V28H4Z','#f0675a')+P('M2 32H8V40H2ZM56 32H62V40H56Z',K,2)+L('M22 14Q18 9 22 4M34 14Q30 9 34 4M46 14Q42 9 46 4','#9aa7b8',3)+L('M18 36V46','#fff',4),
s:P('M8 42Q10 16 32 16Q54 16 56 42Z','#f2b01e')+P('M3 42H61V52H3Z','#8a4a22')+C(32,12,5,'#f2b01e')+L('M18 34Q20 25 28 23','#fff6c8',4)};
var X={fire:P('M32 4Q50 22 50 38Q50 60 32 60Q14 60 14 40Q14 30 22 22Q22 30 27 32Q26 16 32 4Z','#ff7a1a')+'<path d="M32 28Q42 38 40 46Q38 54 32 54Q24 54 24 46Q24 40 29 36Z" fill="#ffd93b"/>',
bin:P('M14 20H50L46 58H18Z','#9aa7b8')+P('M8 12H56V21H8Z','#c9d2dc')+P('M24 12Q24 4 32 4Q40 4 40 12','none')+L('M25 28L26 50M32 28V50M39 28L38 50',K,3),
plate:'<ellipse cx="32" cy="36" rx="29" ry="18" fill="#fff" stroke="'+K+'" stroke-width="3.500"/><ellipse cx="32" cy="34" rx="18" ry="10" fill="none" stroke="#5aa9e6" stroke-width="3"/>',
hand:P('M14 34V18Q14 13 18 13Q22 13 22 18V10Q22 5 27 5Q31 5 31 10V8Q31 4 35 4Q40 4 40 9V14Q40 10 44 10Q49 10 49 16V38Q48 58 32 59Q22 59 16 48L7 36Q8 29 14 34Z','#eeb588')+L('M22 18V30M31 10V29M40 14V30','#c98a58',2.5),bell:O.s,knife:O.k,
fork:P('M18 4V20Q18 28 25 29V58Q32 63 38 58V29Q46 28 46 20V4H40V19H35V4H29V19H24V4Z','#dfe8f1'),bread:P('M6 38Q6 18 32 18Q58 18 58 38Q58 48 50 48H14Q6 48 6 38Z','#d9924a')+L('M20 24L25 34M32 22L37 32M44 25L48 34','#fff0d0',4),
heart:P('M32 57Q4 38 8 20Q14 6 26 12Q30 14 32 20Q34 14 38 12Q50 6 56 20Q60 38 32 57Z','#d92b2b'),smoke:C(22,40,14,'#c9d2dc')+C(42,42,13,'#c9d2dc')+C(32,26,16,'#e6ebf1'),hat:P('M16 36Q4 30 10 18Q18 10 24 16Q32 4 42 15Q56 10 56 24Q56 34 48 36V54H16Z','#fff')+L('M16 46H48',K,3),
star:P('M32 5L40 24L60 26L45 39L50 59L32 48L14 59L19 39L4 26L24 24Z','#ffd23c'),phone:P('M8 14Q14 4 22 10L28 22Q26 28 22 30Q28 42 36 44Q40 38 45 38L56 46Q60 54 50 58Q30 62 14 42Q2 26 8 14Z','#d92b2b'),valve:C(32,32,25,'#d92b2b')+C(32,32,15,'#fff')+P('M28 8H36V56H28Z','#d92b2b',2.5)+P('M8 28H56V36H8Z','#d92b2b',2.5)+C(32,32,7,'#dfe8f1'),
bolt:P('M36 3L10 36H28L24 61L54 24H35Z','#ffd23c'),bus:P('M4 14H56Q61 16 60 28V48H4Z','#ff7a1a')+P('M10 20H24V31H10ZM29 20H43V31H29ZM48 20H57V34H48Z','#bfe6ff',2.5)+C(17,49,7,'#3a3152')+C(46,49,7,'#3a3152'),oil:P('M26 4H38V14L46 26V56H18V26L26 14Z','#c9c23a')+P('M18 34H46V48H18Z','#fff',2.5),swap:P('M4 22L20 8V16H46V28H20V36Z','#ff7a1a')+P('M60 44L44 30V38H18V50H44V58Z','#1f7fd1'),clip:P('M12 10H52V60H12Z','#fff')+P('M22 5H42V16H22Z','#9aa7b8')+L('M20 27H44M20 37H44M20 47H34','#5aa9e6',4),pot:'<g>'+O.b+'</g>',
sofa:P('M10 34Q10 12 32 12Q54 12 54 34V48H10Z','#d92b2b')+P('M4 32H16V52H4ZM48 32H60V52H48Z','#f0675a'),lock:P('M18 30V20Q18 6 32 6Q46 6 46 20V30H38V21Q38 14 32 14Q26 14 26 21V30Z','#9aa7b8')+P('M10 28H54V58H10Z','#f2b01e')+C(32,42,5,K,0),raki:P('M26 4H38V18Q46 24 46 32V58H18V32Q18 24 26 18Z','#dff3ff')+P('M18 36H46V50H18Z','#fff',2.5)+L('M24 43H40','#1f7fd1',4),bouz:P('M30 34L52 4L58 9L38 40Z','#8a4a22')+C(24,44,16,'#d9924a')+C(24,44,6,K,0)};
var TRI={revma:'bolt',bus:'bus',gata:'cat',fotia:'fire',pethera:'pot',ladi:'oil',tilefono:'phone',ygeio:'clip',kapnos:'smoke',bouzouki:'bouz',vardia:'swap',vrysi:'valve'},UPI={fournos:'f',maxairi:'k',tigani:'t',koutala:'b',kleidaria:'lock',pagos:'plate',karekles:'sofa',gennitria:'bolt',pyrosvestiras:'fire',kerasma:'raki'};
/* ο Ζάρης με ό,τι φοράει. Ώσπου να φορτώσει, η παλιά γάτα */
var cat=function(c){if(R.KZAR)return R.KZAR.replace('<svg ','<svg data-z="1" ').replace('class="kat"','class="kat '+(c||'')+'"');return svg(KCAT,'-86 -180 196 184',c||'')};
var ic=function(k,c){return k==='cat'?cat(c):svg(X[k]||O[k]||'','-2 -2 68 68',c||'')};
/* πιάτα, 120x80 */
var pl='<ellipse cx="60" cy="52" rx="56" ry="25" fill="#fff" stroke="'+K+'" stroke-width="4"/><ellipse cx="60" cy="49" rx="41" ry="15" fill="#e9eef5"/>';
var F={
xor:at(20,14,.5,cut(I.tom))+at(54,12,.5,cut(I.ang))+at(38,6,.62,I.fet)+C(34,54,5,'#4a3b7a',3)+C(84,54,5,'#4a3b7a',3)+L('M48 20L58 16M62 22L70 18','#2f9e44',3),
pat:[[26,30,-20],[44,24,12],[60,30,-35],[36,40,30],[54,40,-8],[72,36,22]].map(function(a){return'<g transform="translate('+a[0]+' '+a[1]+') rotate('+a[2]+')">'+P('M0 0H26V9H0Z','#ffc83d',3)+'</g>'}).join('')+at(46,8,.44,I.fet),
psa:at(22,2,1.14,I.psa)+at(80,34,.4,I.lem),
fas:P('M14 34H106Q102 74 60 74Q18 74 14 34Z','#5aa9e6',4)+'<ellipse cx="60" cy="35" rx="46" ry="13" fill="#d9632b" stroke="'+K+'" stroke-width="3.500"/>'+at(30,14,.5,I.fas)+at(58,16,.46,I.fas),
tza:P('M24 32H96Q92 70 60 70Q28 70 24 32Z','#fff',4)+'<ellipse cx="60" cy="33" rx="36" ry="12" fill="#f3f7ea" stroke="'+K+'" stroke-width="3.500"/>'+L('M42 32Q50 26 58 33T76 32','#8fc77a',4)+C(62,28,4.5,'#4a3b7a',3),
sag:P('M100 48H118',K,9)+'<ellipse cx="58" cy="50" rx="46" ry="20" fill="#3a3152" stroke="'+K+'" stroke-width="4"/>'+P('M30 46L62 32L88 42L56 58Z','#ffb23e')+L('M42 46L62 38M52 51L74 42','#fff0b8',3)+at(74,20,.4,I.lem),
ome:P('M18 52Q16 24 60 24Q104 24 102 52Q60 66 18 52Z','#ffd257',4)+L('M34 40Q60 30 88 40','#ff9a2e',4)+at(46,34,.34,cut(I.tom))+L('M36 48L42 50M78 48L84 46','#2f9e44',3.5),
gem:at(14,8,.8,I.tom)+at(54,8,.8,I.tom)+[[34,22],[42,20],[74,22],[82,20],[38,26],[78,27]].map(function(a){return'<ellipse cx="'+a[0]+'" cy="'+a[1]+'" rx="5" ry="3" fill="#fff" stroke="'+K+'" stroke-width="2"/>'}).join(''),
mak:P('M18 52Q14 34 36 32Q50 18 66 28Q96 26 102 50Q80 68 18 52Z','#f7cf6b',4)+L('M26 48Q40 36 52 50Q66 60 78 46M44 36Q58 44 72 36','#c98f2b',3)+at(36,2,.72,I.kim),
kef:C(30,46,11,'#8a4a22')+C(48,36,11,'#8a4a22')+C(52,54,11,'#8a4a22')+[[68,34,-15],[72,46,14],[80,38,-40]].map(function(a){return'<g transform="translate('+a[0]+' '+a[1]+') rotate('+a[2]+')">'+P('M0 0H24V8H0Z','#ffc83d',3)+'</g>'}).join(''),
pap:P('M12 48Q18 28 46 34Q58 38 56 50Q36 64 12 48Z','#5b2a86',4)+P('M20 46Q26 36 46 40Q50 46 46 50Q32 56 20 46Z','#fff0c2',3)+P('M60 48Q68 28 94 34Q110 40 106 50Q84 64 60 48Z','#5b2a86',4)+P('M68 46Q76 36 94 40Q100 46 94 50Q80 56 68 46Z','#fff0c2',3)+C(34,46,3,'#c9605a',0)+C(84,46,3,'#c9605a',0),
mou:P('M26 60V24L58 14L96 22V58L62 68Z','#c9605a',4)+P('M26 24L58 14L96 22V32L62 42L26 34Z','#ffe08a',4)+L('M26 45L62 54L96 44','#5b2a86',7)+L('M26 34L62 42L96 32M62 42V68',K,3)};
var dish=function(d,c){return'<svg viewBox="0 0 120 80" class="'+(c||'')+'" aria-hidden="true">'+(/^(fas|sag)$/.test(d)?'':pl)+F[d]+'</svg>'};
/* πελάτες: το πρόσωπο αλλάζει όσο περιμένουν. m 0 χαρά ως 3 έκρηξη */
var SK=['#f3c29a','#d99a6c','#b8764a','#f7d3b2'],HR=['#3a2230','#8a4a22','#c9d2dc','#e0a13a','#1d1033'];
function face(i,m){var s=SK[i%4],h=HR[i%5],g=i%3,c=m>=3?'#f0603f':m>=2?'#f08a68':s;
 var hair=g===0?P('M10 30Q8 6 32 6Q56 6 54 30Q48 18 32 18Q16 18 10 30Z',h):g===1?P('M8 48Q2 6 32 5Q62 6 56 48Q52 30 46 20Q30 24 18 20Q12 30 8 48Z',h):P('M12 22Q14 10 20 14Q32 4 44 14Q50 10 52 22Q32 14 12 22Z',h);
 var br=m===0?'':L(m>=2?'M18 25L28 30M46 25L36 30':'M18 27H27M37 27H46',K,3.5),mo=[L('M22 43Q32 54 42 43',K,3.5),L('M24 46H40',K,3.5),L('M22 50Q32 40 42 50',K,3.5),P('M20 52Q22 40 32 40Q42 40 44 52Z','#5a1020',3)][m];
 return svg(C(32,34,24,c)+hair+C(23,35,3.2,K,0)+C(41,35,3.2,K,0)+br+mo+(g===2?L('M22 41Q32 36 42 41',h,5):'')+(m>=3?L('M8 8L2 2M56 8L62 2M32 2V-4','#d92b2b',4):''),'-3 -6 70 70')}
var EMB={cir:'<circle cx="12" cy="12" r="8"/>',tri:'<path d="M12 3L22 20H2Z"/>',squ:'<path d="M4 4H20V20H4Z"/>',sta:'<path d="M12 1L15 9H23L17 14L19 22L12 17L5 22L7 14L1 9H9Z"/>',dia:'<path d="M12 1L22 12L12 23L2 12Z"/>',hrt:'<path d="M12 21Q1 13 3 6Q7 1 12 7Q17 1 21 6Q23 13 12 21Z"/>'};
var emb=function(i,c){return'<svg viewBox="0 0 24 24" class="'+(c||'emb')+'" aria-hidden="true"><g fill="#fff" stroke="'+K+'" stroke-width="2" stroke-linejoin="round">'+EMB[KD.EM[i%6]]+'</g></svg>'};
/* σκηνικό ταβέρνας για τη μεγάλη οθόνη, 1280x720 */
var garl=function(x,c1,c2){var h=L('M'+x+' 84V108','#8a5a2a',6);for(var i=0;i<5;i++)h+=C(x-13,122+i*32,15,c1)+C(x+13,134+i*32,15,c2);return h};
var btl=function(x,y,s,c,t){return at(x,y,s,P('M-9 -92H9V-62Q24 -50 24 -34V0H-24V-34Q-24 -50 -9 -62Z',c,4)+P('M-11 -104H11V-90H-11Z','#d9924a',4)+P('M-24 -36H24V-10H-24Z','#fffaf0',3)+'<text x="0" y="-17" text-anchor="middle" font-family="system-ui,sans-serif" font-weight="900" font-size="14" fill="'+K+'">'+t+'</text>'+L('M-15 -44V-54','#ffffff99',4))};
var stack=function(x,y,n){var h='';for(var i=0;i<n;i++)h+=P('M'+(x-46)+' '+(y-i*10)+'H'+(x+46)+'L'+(x+36)+' '+(y+8-i*10)+'H'+(x-36)+'Z','#fff',3);return h};
var SCN='<svg viewBox="0 0 1280 720" aria-hidden="true">'+garl(1236,'#fff6e6','#f0e2c8')+garl(1184,'#b0518f','#c96aa6')
 +'<g transform="translate(1010 150)">'+P('M0 0H120V150H0Z','#8a4a22',6)+P('M12 12H108V138H12Z','#bfe6ff',4)+P('M12 100Q40 70 62 96Q86 66 108 92V138H12Z','#2f7fd1',3)+P('M40 86H80V104H40ZM52 70H70V86H52Z','#fff',3)+P('M52 70Q61 58 70 70Z','#1f7fd1',3)+'</g>'
 +'<g transform="translate(800 170)">'+[0,1,2].map(function(i){return L('M'+(i*62)+' -20V6',K,5)+P('M'+(i*62-5)+' 4H'+(i*62+5)+'V44H'+(i*62-5)+'Z','#8a4a22',3)+C(i*62,68,28-i*4,'#3a3152',5)+C(i*62,68,17-i*3,'#6a6186',0)}).join('')+L('M-34 -20H160','#8a5a2a',9)+'</g></svg>';
var CNT='<svg viewBox="0 0 1280 200" aria-hidden="true">'+btl(620,150,1,'#c9c23a','ΛΑΔΙ')+btl(676,154,.86,'#8fae3a','ΛΑΔΙ')+btl(726,150,.95,'#dff3ff','ΟΥΖΟ')+stack(850,146,7)+stack(960,146,4)+at(1040,52,1.6,O.b)+at(1164,72,1.25,'<g>'+I.kre+'</g>')+at(1112,104,.8,I.tom)+L('M640 184Q700 174 760 186','#c9c23a88',10)+'</svg>';
R.KA={SCN:SCN,CNT:CNT,K:K,svg:svg,it:it,ic:ic,dish:dish,face:face,cat:cat,emb:emb,TRI:TRI,UPI:UPI,I:I,item:item,star:function(on,c){return svg(P('M32 5L40 24L60 26L45 39L50 59L32 48L14 59L19 39L4 26L24 24Z',on?'#ffd23c':'#8d80a8'),'0 0 64 64',c||'')},
 thomas:function(c){return'<svg viewBox="-210 -625 545 640" class="tho '+(c||'')+'" aria-hidden="true">'+KTHO+'</svg>'}};
})(this);
