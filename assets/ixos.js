/* Ήχος των παιχνιδιών δίπλα στη μουσική του κινητού.
   Το iPhone έχει δύο τρόπους και δεν αφήνει να ισχύουν μαζί:
   'ambient': παίζει μαζί με Spotify, Suno κτλ., αλλά στο αθόρυβο δεν ακούγεται. ΑΥΤΟ ισχύει πάντα από μόνο του: κανένα παιχνίδι δεν σταματάει τη μουσική του άλλου.
   'playback': ακούγεται και στο αθόρυβο, αλλά σταματάει ό,τι άλλο παίζει. Μόνο αν το ανοίξει ο ίδιος («Ήχοι και στο αθόρυβο», κλειδί seira-loud) ή όσο παίζει ολόκληρο τραγούδι που ζήτησε (ask). */
(function(){
if(window.IXOS)return;
/* 26/12: όποιος είχε μείνει με ανοιχτό το «Ήχοι και στο αθόρυβο» γυρίζει μία φορά στο κλειστό, για να μη σταματάει η μουσική του */
try{if(!localStorage.getItem('seira-loud2')){localStorage.removeItem('seira-loud');localStorage.setItem('seira-loud2','1')}}catch(e){}
var N=navigator,L=[],el=null,mic=null,ios=/iP(hone|ad|od)/.test(N.userAgent)||N.platform==='MacIntel'&&N.maxTouchPoints>1;
function loud(v){try{if(v===undefined)return localStorage.getItem('seira-loud')==='1';localStorage.setItem('seira-loud',v?'1':'0')}catch(e){}mode();return!!v}
/* ask(): ένα παιχνίδι μπορεί να πει 'ambient' όσο παίζει τραγούδι από την εφαρμογή του Spotify, ή 'playback' όσο παίζει δικό του τραγούδι */
function want(){if(mic&&mic.getAudioTracks().some(function(t){return t.readyState==='live'}))return'play-and-record';var a=null;try{a=X.ask&&X.ask()}catch(e){}return a||(loud()?'playback':'ambient')}
function mode(){try{if(N.audioSession){var t=want();if(N.audioSession.type!==t)N.audioSession.type=t;return}}catch(e){}if(ios)quiet()}
/* παλιότερα iPhone, χωρίς audioSession: ένας σιωπηλός ήχος κάνει το ίδιο, μόνο όσο υπάρχει ήχος στη σελίδα */
function quiet(){try{if(want()!=='playback'||!L.length){if(el)el.pause();return}
 if(!el){var n=800,b=new Uint8Array(44+n),w=function(i,s){for(var k=0;k<s.length;k++)b[i+k]=s.charCodeAt(k)},u=function(i,v,l){for(var k=0;k<l;k++)b[i+k]=v>>(8*k)&255};w(0,'RIFF');u(4,36+n,4);w(8,'WAVEfmt ');u(16,16,4);u(20,1,2);u(22,1,2);u(24,8000,4);u(28,8000,4);u(32,1,2);u(34,8,2);w(36,'data');u(40,n,4);b.fill(128,44);el=new Audio(URL.createObjectURL(new Blob([b],{type:'audio/wav'})));el.loop=true}
 if(el.paused)el.play().catch(function(){})}catch(e){}}
var X=window.IXOS={loud:loud,mode:mode,ask:null};
/* κρατάμε τι ήχο άνοιξε η σελίδα, για να σωπαίνει όταν φεύγεις από αυτήν ή κλειδώνεις το κινητό */
['AudioContext','webkitAudioContext'].forEach(function(k){var A=window[k];if(!A||A.ix)return;var B=function(o){mode();var c=o===undefined?new A():new A(o);L.push(c);return c};B.prototype=A.prototype;B.ix=1;try{window[k]=B}catch(e){}});
try{var md=N.mediaDevices,g=md&&md.getUserMedia&&md.getUserMedia.bind(md);if(g)md.getUserMedia=function(c){if(!(c&&c.audio))return g(c);try{if(N.audioSession)N.audioSession.type='play-and-record'}catch(e){}return g(c).then(function(s){mic=s;return s},function(e){mode();throw e})}}catch(e){}
function wake(){mode();L.forEach(function(c){if(c.ixS||c.state==='interrupted'){c.ixS=0;try{c.resume().catch(function(){})}catch(e){}}})}
['pointerdown','touchend','keydown'].forEach(function(e){document.addEventListener(e,wake,{capture:true,passive:true})});
document.addEventListener('visibilitychange',function(){if(document.hidden){if(el)el.pause();L.forEach(function(c){if(c.state==='running'){c.ixS=1;try{c.suspend().catch(function(){})}catch(e){}}})}else wake()});
mode();
})();
