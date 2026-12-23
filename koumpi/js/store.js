/* Αποθήκευση: ένα κλειδί, τρεις θέσεις, μετατροπή από παλιότερες εκδόσεις. */
(function(){
const K=globalThis.K,KEY='koumpi_save_v1';
K.DBV=3;
K.freshDb=()=>({v:K.DBV,slots:[null,null,null],cur:0,opts:{pace:'normal',snd:true,vs:.8,vm:.6,mix:false,auds:12,calm:false,learned:{},tips:{},noTips:false,seenMini:{}},lib:{people:{},judges:{},mentors:{},presenters:{},songs:[],recipes:{}},n:0});
/* κάθε βήμα ανεβάζει μία έκδοση. Τα παλιά δεδομένα δεν πετιούνται ποτέ. */
K.migrate=function(d){
  if(!d||typeof d!=='object'||!Array.isArray(d.slots))return null;
  const f=K.freshDb();
  if((d.v||1)<2){d.lib=d.lib||{};d.lib.mentors=d.lib.mentors||{};d.v=2;}
  if(d.v<3){d.slots.forEach(s=>{if(s&&s.S){s.S.role=s.S.role||'judge';s.S.M=s.S.M||{};s.S.v=3;}if(s&&s.car)s.car.role=s.car.role||'judge';});d.v=3;}
  d.opts=Object.assign(f.opts,d.opts); /* οι δύο οδηγίες άλλαξαν: δείξε τις ξανά μία φορά */ if(!d.opts.r5){delete d.opts.learned.button;delete d.opts.learned.pitch;d.opts.r5=1;}d.lib=Object.assign(f.lib,d.lib);while(d.slots.length<3)d.slots.push(null);return d;
};
K.memOnly=false;
K.loadDb=function(){try{const t=localStorage.getItem(KEY);if(t){const d=K.migrate(JSON.parse(t));if(d)return d;localStorage.setItem(KEY+'_xalasmeno',t);}}catch(e){K.memOnly=true;}return K.freshDb();};
K.saveDb=function(d){try{localStorage.setItem(KEY,JSON.stringify(d));K.memOnly=false;return true;}catch(e){K.memOnly=true;return false;}};
})();
