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
/* υλικά για τα άλλα εστιατόρια: όσα έχει η Χρυσή Κουτάλα έρχονται από το ylika.js, τα υπόλοιπα εδώ */
if(R.KY)for(var ky in R.KY)I[ky]=R.KY[ky];
I.xoi=P('M8 34Q6 18 24 16Q44 10 54 22Q62 36 50 46Q34 58 18 50Q8 46 8 34Z','#e88a86')+P('M30 24Q42 20 47 28Q50 36 42 39Q32 42 28 34Q26 27 30 24Z','#fff0e6',2.5)+L('M15 30Q18 23 25 22','#ffc2bd',4)+L('M18 44Q28 51 40 47','#c9605a',3);
I.pit=C(32,32,25,'#f0c98a')+[[22,24,4],[38,21,3],[42,37,4.5],[26,42,3.5],[33,31,3]].map(function(a){return C(a[0],a[1],a[2],'#c98a45',0)}).join('')+L('M14 26Q18 15 28 12','#fff0d0',4);
I.sal=[[22,24],[42,26],[31,43]].map(function(a){return C(a[0],a[1],14,'#c8362f')+C(a[0]-4,a[1]-4,2.4,'#ffd0c4',0)+C(a[0]+5,a[1]-2,2,'#ffd0c4',0)+C(a[0]+1,a[1]+5,2.6,'#ffd0c4',0)}).join('');
I.gav=[0,1].map(function(i){return'<g transform="translate('+(i*4)+' '+(i*24-4)+') scale(.86)">'+P('M4 20Q20 6 40 17L56 8Q52 21 56 34L40 25Q20 35 4 20Z','#8fb6cf')+C(14,18,2.6,K,0)+L('M22 14Q34 12 42 20','#4a7fa3',3)+'</g>'}).join('');
I.tar=P('M6 28H58Q56 56 32 56Q8 56 6 28Z','#5aa9e6')+P('M6 29Q12 12 24 17Q32 6 42 16Q54 12 58 29Q32 38 6 29Z','#ffb3c0')+C(24,23,3,'#e8607a',0)+C(36,20,3,'#e8607a',0)+C(44,26,3,'#e8607a',0)+L('M14 40Q32 49 50 40','#fff',3);
I.alv=P('M16 20Q8 36 11 52Q14 59 32 59Q50 59 53 52Q56 36 48 20Z','#fffaf0')+P('M15 20L19 8H45L49 20Q32 26 15 20Z','#f2dfb8')+L('M32 32V50M32 36Q24 34 23 29M32 42Q24 40 22 35M32 36Q40 34 41 29M32 42Q40 40 42 35','#d9a52a',3);
I.gal=P('M18 24L25 12H42L49 24V58H18Z','#fff')+P('M25 4H42V12H25Z','#5aa9e6')+P('M18 34Q26 28 33 35T49 34V58H18Z','#bfe3ff',2.5)+L('M24 24V30','#d6e6f2',4);
I.mli=P('M14 20H50Q56 38 50 56Q32 62 14 56Q8 38 14 20Z','#ffb21f')+P('M12 10H52V21H12Z','#8a4a22')+P('M18 30H46V47H18Z','#fff6dd',2.5)+L('M25 39Q32 33 39 39','#d98a1a',4)+L('M15 27Q12 36 14 44','#ffe08a',4);
I.pap=L('M46 24L58 10',K,10)+L('M46 24L58 10','#fff3dc',5)+P('M6 42Q4 24 22 20Q42 12 52 26Q58 40 44 50Q24 60 6 42Z','#a84f1f')+L('M14 34Q20 26 30 26M24 48Q36 49 44 42','#d9824a',4)+L('M18 42Q26 46 34 44','#7a3312',3);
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
 /* οι καινούριοι σταθμοί αφήνουν κι αυτοί το σημάδι τους */
 if(l==='g')return at(3,-2,.9,h)+P('M4 50H60',K,0)+L('M6 52H58M12 58H52','#4a4356',5)+L('M18 14L26 42M31 10L39 40M44 12L49 34','#5a2c12aa',4);
 if(l==='w')return at(13,-4,.6,h)+P('M10 26L54 20L40 62H24Z','#fff')+P('M10 26L54 20L50 32L14 36Z','#dfe8f1',2.5)+L('M20 44L46 40M24 53L42 50','#1f7fd1',3.5);
 if(l==='z')return'<ellipse cx="32" cy="40" rx="31" ry="19" fill="#f3dcae" stroke="'+K+'" stroke-width="3.500"/><ellipse cx="32" cy="38" rx="23" ry="12" fill="#fff0cf"/>'+L('M12 18H52',K,11)+L('M12 18H52','#c98f4e',6);
 if(l==='m')return at(13,-5,.58,h)+P('M4 30H60Q58 61 32 61Q6 61 4 30Z','#dfe8f1')+'<ellipse cx="32" cy="31" rx="28" ry="8" fill="#fff8e8" stroke="'+K+'" stroke-width="3"/>'+L('M20 31Q26 25 33 30T46 31','#e0b86a',3.5);
 if(l==='d')return at(2,4,.92,h)+L('M8 12L14 8M26 5L31 10M46 6L51 11M56 24L61 20M5 34L10 38','#ff4f9a',4.5)+L('M17 14L21 18M38 4L40 9M55 36L60 34','#19b89b',4.5)+C(32,8,5,'#d92b2b',3);
 if(l==='o')return P('M50 40L64 32',K,7)+P('M0 32H56Q52 60 28 60Q4 60 0 32Z','#3a3152')+at(6,-3,.68,h)+L('M6 18Q2 12 7 7M50 18Q46 12 51 7','#ff7a1a',3);
 if(l==='a')return P('M3 36H61V54Q61 60 54 60H10Q3 60 3 54Z','#d9a55b')+L('M4 46H60','#8a5a2a',3)+at(11,-1,.66,h)+L('M8 22Q4 15 8 9M32 6Q28 0 32 -5M56 22Q52 15 56 9','#9fc4de',3.5);
 if(l==='q')return at(3,0,.9,h)+L('M10 10L54 50M4 24L40 58M26 4L60 36','#8a4a22aa',3.5)+L('M54 10L10 50M60 26L28 58M38 4L4 34','#8a4a22aa',3.5);
 return h}
var it=function(t,s,c,l){return svg(item(t,s||''),'-2 -2 68 68',c||'',l)};
/* σταθμοί και εργαλεία */
var O={
k:P('M6 44L40 8Q56 14 54 30L30 50Z','#dfe8f1')+P('M6 44L18 54Q14 62 6 60Q0 54 6 44Z','#8a4a22')+L('M40 16Q48 20 48 28','#fff',4),
t:P('M44 36L62 44',K,9)+'<ellipse cx="28" cy="34" rx="25" ry="17" fill="#3a3152" stroke="'+K+'" stroke-width="3.500"/><ellipse cx="28" cy="31" rx="18" ry="10" fill="#ffb23e"/>'+C(22,31,3,'#fff3',0)+L('M16 10Q12 6 16 2M28 9Q24 5 28 1M40 10Q36 6 40 2','#ff7a1a',3),
f:P('M6 6H58V58H6Z','#c9d2dc')+P('M13 24H51V50H13Z','#3a2230')+P('M20 50Q18 38 26 34Q26 40 30 40Q28 32 34 28Q36 36 42 40Q46 46 42 50Z','#ff7a1a',2.5)+C(16,15,3.5,'#d92b2b',2.5)+C(28,15,3.5,'#fff',2.5)+L('M38 15H50',K,4),
b:P('M8 26H56V46Q56 58 44 58H20Q8 58 8 46Z','#d92b2b')+P('M4 20H60V28H4Z','#f0675a')+P('M2 32H8V40H2ZM56 32H62V40H56Z',K,2)+L('M22 14Q18 9 22 4M34 14Q30 9 34 4M46 14Q42 9 46 4','#9aa7b8',3)+L('M18 36V46','#fff',4),
g:P('M4 26H60L54 44H10Z','#3a3152')+L('M14 44L8 60M50 44L56 60',K,5)+L('M8 26H56M16 20V32M26 20V32M36 20V32M46 20V32','#9aa7b8',4)+L('M18 14Q14 9 18 4M32 14Q28 9 32 4M46 14Q42 9 46 4','#ff7a1a',3.5),
w:P('M12 20L52 12L40 60H24Z','#fff')+P('M12 20L52 12L49 24L15 31Z','#f0c98a')+C(24,14,7,'#ee3a2c',3)+C(38,11,6,'#3fa648',3)+L('M22 42L44 38','#1f7fd1',4),
z:'<g transform="rotate(-28 32 32)">'+P('M-4 28H8V36H-4ZM56 28H68V36H56Z','#8a4a22')+P('M8 21H56V43H8Z','#c98f4e')+L('M15 28H46','#f0c78a',4)+'</g>',
m:P('M10 6H46Q56 6 56 16V24H10Z','#ff4f9a')+P('M28 24H38V34H28Z','#9aa7b8',3)+P('M8 36H58Q56 60 33 60Q10 60 8 36Z','#dfe8f1')+C(46,15,3.5,'#fff',2.5)+L('M33 30V46','#9aa7b8',4),
d:P('M32 60L18 34H46Z','#9fe0f5')+P('M14 34Q10 20 24 20Q24 8 34 8Q46 8 43 21Q56 22 50 34Z','#ffb3d6')+C(33,8,5,'#d92b2b',3)+L('M22 27H30M36 25L42 28','#fff',3.5),
o:P('M52 32L64 26',K,8)+P('M2 30H56Q52 56 29 56Q6 56 2 30Z','#3a3152')+P('M10 30Q14 18 22 24Q28 12 36 22Q46 18 48 30Z','#3fa648',3)+C(28,25,5,'#ff8a2a',2.5)+L('M12 12Q8 7 12 2M44 12Q40 7 44 2','#ff7a1a',3),
a:P('M6 20H58V38H6Z','#e6b66c')+P('M6 40H58V58H6Z','#d9a55b')+L('M8 29H56M8 49H56','#8a5a2a',3)+P('M10 20Q12 10 32 10Q52 10 54 20Z','#c98f4e')+L('M20 7Q16 3 20 -2M44 7Q40 3 44 -2','#9fc4de',3.5),
q:P('M6 26Q6 18 14 18H50Q58 18 58 26V54H6Z','#d92b2b')+P('M14 18V10Q14 4 22 4Q26 4 27 8V18ZM37 18V10Q37 4 45 4Q50 4 50 10V18Z','#e0a860')+C(46,42,5,'#fff',3)+L('M14 32H34','#ffb3a8',4),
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
X.coin=C(32,32,26,'#ffd23c')+C(32,32,18,'#ffe680',2.5)+L('M40 24Q30 19 26 28Q22 38 30 42Q36 44 40 40M21 30H34M21 36H33',K,4);
var TRI={revma:'bolt',bus:'bus',gata:'cat',fotia:'fire',pethera:'pot',ladi:'oil',tilefono:'phone',ygeio:'clip',kapnos:'smoke',bouzouki:'bouz',vardia:'swap',vrysi:'valve'},UPI={fournos:'f',maxairi:'k',tigani:'t',koutala:'b',kleidaria:'lock',pagos:'plate',karekles:'sofa',gennitria:'bolt',pyrosvestiras:'fire',kerasma:'raki',skara:'g',heria:'hand',diafimisi:'coin'};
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
if(R.KPIA)R.KPIA({F:F,I:I,P:P,C:C,L:L,at:at,cut:cut,K:K,item:item});
var noPl=/^(fas|sag|trm|mdx|sup|grs|ndl|ram|rza|try|pag|smo|pig|pik|mar|spe|lou|dum|Fpiz|Fsou|Fasi|Ftav|Ftha|Fzax|Fbru)$/;
var dish=function(d,c){return'<svg viewBox="0 0 120 80" class="'+(c||'')+'" aria-hidden="true">'+(noPl.test(d)?'':pl)+(F[d]||'')+'</svg>'};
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
/* σκηνικό για κάθε εστιατόριο: ταμπέλα, κρεμαστά, και ό,τι έχει ο πάγκος */
var sign=function(t,c){var w=Math.max(230,t.length*19+50),x=1132-w;return L('M'+(x+40)+' 84V132M'+(x+w-40)+' 84V132',K,5)+P('M'+x+' 132H'+(x+w)+'V204H'+x+'Z',c,6)+P('M'+(x+9)+' 141H'+(x+w-9)+'V195H'+(x+9)+'Z','none',3)+'<text x="'+(x+w/2)+'" y="180" text-anchor="middle" font-family="Zen,Georgia,serif" font-size="36" fill="#fff" stroke="#fff" stroke-width=".8">'+t+'</text>'};
var lant=function(x,y,c){return L('M'+x+' 84V'+y,K,4)+P('M'+(x-26)+' '+y+'Q'+(x-44)+' '+(y+34)+' '+(x-26)+' '+(y+68)+'H'+(x+26)+'Q'+(x+44)+' '+(y+34)+' '+(x+26)+' '+y+'Z',c,5)+L('M'+(x-12)+' '+(y+4)+'V'+(y+64)+'M'+(x+12)+' '+(y+4)+'V'+(y+64),'#0003',4)+P('M'+(x-18)+' '+(y-8)+'H'+(x+18)+'V'+(y+2)+'H'+(x-18)+'Z','#ffd23c',4)+L('M'+x+' '+(y+70)+'V'+(y+94),'#ffd23c',6)};
var net=function(){var h='';for(var i=0;i<7;i++)h+=L('M'+(820+i*34)+' 232Q'+(850+i*30)+' 290 '+(830+i*36)+' 350','#4a7fa3',3);for(var j=0;j<4;j++)h+=L('M816 '+(244+j*30)+'Q930 '+(274+j*30)+' 1050 '+(244+j*30),'#4a7fa3',3);return h};
var frm=function(x,y,d){return P('M'+x+' '+y+'H'+(x+150)+'V'+(y+112)+'H'+x+'Z','#8a4a22',6)+P('M'+(x+10)+' '+(y+10)+'H'+(x+140)+'V'+(y+102)+'H'+(x+10)+'Z','#fffaf0',3)+at(x+15,y+14,1,F[d]||'')};
var DEC={sou:['#1f7fd1',function(){return frm(850,236,'pig')+frm(1030,236,'kla')},[['O','g',620],['I','xoi',740],['I','pit',820],['I','kot',900],['I','tom',985],['I','kre',1060],['O','w',1140]]],
 piz:['#2f9e44',function(){return[0,1,2,3,4,5,6,7].map(function(i){return P('M'+(800+i*48)+' 84H'+(844+i*48)+'L'+(822+i*48)+' 124Z',['#2f9e44','#fff','#e8432f'][i%3],3.5)}).join('')+frm(850,236,'mar')+frm(1030,236,'laz')},[['O','z',620],['I','zym',720],['I','sal',800],['I','moz',885],['I','tom',965],['I','mak',1045],['O','f',1130]]],
 tha:['#1b4f9c',function(){return net()+at(868,262,1.1,I.oxt)+at(960,270,.9,I.gar)+frm(1066,236,'tsi')},[['O','b',620],['I','lem',735],['I','psa',815],['I','gar',900],['I','myd',985],['I','kal',1065],['O','g',1145]]],
 zax:['#ff4f9a',function(){return[0,1,2,3,4,5,6,7,8].map(function(i){return C(810+i*48,104+(i%2)*10,15,['#ffb3d6','#9fe0f5','#ffe680'][i%3],3.5)}).join('')+frm(850,236,'tou')+frm(1030,236,'lou')},[['O','m',620],['I','alv',730],['I','gal',810],['I','fra',890],['I','sok',975],['I','mli',1055],['O','d',1140]]],
 asi:['#b81f1f',function(){return lant(840,118,'#e8432f')+lant(930,104,'#ffb21f')+frm(1000,236,'ram')},[['O','o',620],['O','a',715],['I','nou',815],['I','kar',900],['I','gar',985],['I','riz',1065],['O','b',1145]]],
 bru:['#19b89b',function(){return frm(850,236,'pan')+frm(1030,236,'avt')+P('M800 236Q780 190 806 150Q830 190 812 236Z','#3fa648',4)+P('M784 236H832L826 284H790Z','#ff8a2a',4)},[['O','q',620],['I','pso',725],['I','avo',805],['I','avg',890],['I','ban',970],['I','bac',1055],['O','m',1140]]]};
var scn=function(r){var d=DEC[r];return d?'<svg viewBox="0 0 1280 720" aria-hidden="true">'+d[1]()+sign(KD.RS[r].t,d[0])+'</svg>':SCN};
var cnt=function(r){var d=DEC[r];return d?'<svg viewBox="0 0 1280 200" aria-hidden="true">'+d[2].map(function(a){return at(a[2],a[0]==='O'?52:74,a[0]==='O'?1.5:1.25,(a[0]==='O'?O:I)[a[1]])}).join('')+'</svg>':CNT};
R.KA={scn:scn,cnt:cnt,K:K,svg:svg,it:it,ic:ic,dish:dish,face:face,cat:cat,emb:emb,TRI:TRI,UPI:UPI,I:I,item:item,star:function(on,c){return svg(P('M32 5L40 24L60 26L45 39L50 59L32 48L14 59L19 39L4 26L24 24Z',on?'#ffd23c':'#8d80a8'),'0 0 64 64',c||'')},
 thomas:function(c){return'<svg viewBox="-210 -625 545 640" class="tho '+(c||'')+'" aria-hidden="true">'+KTHO+'</svg>'}};
})(this);
