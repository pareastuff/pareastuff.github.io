/* Ζωγραφισμένα πρόσωπα: κάθε ένα βγαίνει από λίγα νούμερα και μοιάζει πάντα με τον εαυτό του. */
(function(){
const K=globalThis.K;
K.hf=s=>K.hash(s)/4294967296;
const SK=['#F3D3B8','#E3B491','#CC9268','#A86D46','#7D4C30','#56341F'];
const HC=['#17110F','#2B1B17','#3A2418','#5A3A1E','#8A5A2B','#C98B3B','#E4C06A','#B3261E','#A84A2A'];
const FUN=['#3FA7A0','#FF4FA3','#7B5CFF','#2BB673'];
const TOP=['#39406B','#B98A3A','#8C2F4B','#2F7672','#A5603A','#1C2033','#3A5A96','#574772','#3B6349','#8E93A6','#6F2530','#E4E3E0'];
const BG=['#6E5560','#6B6047','#4C5470','#3F6164','#74584A','#5C5273','#4D6350','#5B5F6B'];
K.HAIR={f:['long','bob','bun','pony','curl','big','short','braids','wave','afro','pixie','scarf'],m:['short','quiff','curl','buzz','bald','slick','side','afro','long','cap','reced','bun'],n:['bob','quiff','buzz','curl','pixie','side','wave','braids']};
K.HAIRN={long:'Μακριά',bob:'Καρέ',bun:'Κότσος',pony:'Αλογοουρά',curl:'Σγουρά',big:'Φουντωτά',short:'Κοντά',braids:'Πλεξούδες',wave:'Κυματιστά',afro:'Άφρο',pixie:'Πολύ κοντά',scarf:'Μαντίλι',quiff:'Τσουλούφι',buzz:'Μηχανή',bald:'Χωρίς',slick:'Χτενισμένα πίσω',side:'Χωρίστρα',cap:'Καπέλο',reced:'Λίγα μπροστά'};
K.SKINS=SK;K.HAIRC=HC.concat(FUN,['#B9B5BF','#EDEBF0']);K.TOPS=TOP;
K.lookOf=function(p){
  const h=k=>K.hf(p.id+k),pick=(a,k)=>a[Math.floor(h(k)*a.length)],L={},old=p.age>=58,g=p.g;
  L.skin=[0,0,1,1,1,2,2,3,4,5][Math.floor(h('sk')*10)];
  let hs=K.HAIR[g].filter(x=>!(x==='scarf'&&h('sc')>.35)&&!(x==='reced'&&p.age<38)&&!(x==='bald'&&p.age<30)&&!(['braids','pony','cap'].includes(x)&&old));
  if(L.skin<3)hs=hs.filter(x=>x!=='afro');if(p.g==='m')hs=hs.filter(x=>x!=='bun'&&(x!=='cap'||p.age<30));
  L.hair=pick(hs,'hr');
  if(g==='m'&&L.hair==='long'&&h('lg')<.8)L.hair=h('lg')<.4?'side':'short';
  L.hc=p.age>=66?(h('gr')<.6?'#EDEBF0':'#B9B5BF'):p.age>=52&&h('gr')<.55?'#B9B5BF':p.age<30&&h('fun')<.04?pick(FUN,'fc'):L.skin>=3?HC[Math.floor(h('hc')*3)]:pick(HC,'hc');
  L.top=pick(TOP,'tp');L.body=Math.floor(h('bd')*3);L.age=p.age;
  L.w=Math.round(h('w')*9)-4+(L.body===2?4:0);L.jaw=Math.round(h('j')*10)-4+(g==='m'?3:-1);L.nose=Math.floor(h('n')*4);L.eye=Math.floor(h('e')*4);L.mouth=Math.floor(h('m')*4);L.brow=Math.floor(h('b')*3);L.neck=Math.floor(h('nk')*4);
  if(h('gl')<(old?.45:.2))L.glasses=pick(['round','square','thin'],'gt');
  if(g==='m'&&h('br')<.5)L.beard=pick(['stub','full','mus','thin'],'bt');
  if(g==='f'&&h('lp')<.6)L.lips=1;if(h('er')<(g==='f'?.6:.12))L.ear=1;if(L.skin<2&&h('fk')<.25)L.freck=1;
  return Object.assign(L,K.fixLook(Object.assign({},p.ov||{})));
};
const dark=(c,f)=>{const n=parseInt(c.slice(1),16),q=v=>Math.max(0,Math.min(255,Math.round(v*f)));return'#'+[(n>>16)&255,(n>>8)&255,n&255].map(q).map(v=>v.toString(16).padStart(2,'0')).join('');};
K.dark=dark;
const HM={mane:'long',curly:'curl',fade:'buzz',updo:'bun',fringe:'bob',messy:'quiff',wavy:'wave',shaved:'pixie'},BM={goatee:'thin',stache:'mus',big:'full'};
const CALM={'#3FA7A0':'#5A3A1E','#FF4FA3':'#8A4A3A','#7B5CFF':'#3A2418','#2BB673':'#2B1B17','#4A41C0':'#39406B','#FFC93C':'#B98A3A','#C2185B':'#8C2F4B','#2BB6B0':'#2F7672','#FF8A3C':'#A5603A','#3C6EE0':'#3A5A96','#7F75F2':'#4F5C8F','#D6336C':'#8C2F4B','#B3261E':'#8A3A22','#A84A2A':'#7E3F26','#8E2433':'#6F2530','#FF8FA8':'#8E5561','#FF4FA3':'#8C2F4B'};
/* πολύ έντονα χρώματα χαμηλώνουν */
const soft=c=>{if(!/^#[0-9a-f]{6}$/i.test(c||''))return c;const n=parseInt(c.slice(1),16),v=[(n>>16)&255,(n>>8)&255,n&255],mx=Math.max(...v),mn=Math.min(...v),t=mx?(mx-mn)/mx:0;if(t<.5||mx<130)return c;const m=(mx+mn)/2*.8;return'#'+v.map(x=>Math.round((x*.55+m*.45)*.86).toString(16).padStart(2,'0')).join('');};
K.fixLook=L=>{if(CALM[L.hc])L.hc=CALM[L.hc];if(CALM[L.top])L.top=CALM[L.top];if(L.top)L.top=soft(L.top);if(L.hc&&parseInt((L.hc||'#000').slice(3,5),16)>parseInt((L.hc||'#000').slice(1,3),16)||parseInt((L.hc||'#000').slice(5),16)>parseInt((L.hc||'#000').slice(1,3),16)+20)L.hc=soft(L.hc);if(HM[L.hair])L.hair=HM[L.hair];if(BM[L.beard])L.beard=BM[L.beard];if(L.glass){L.glasses=L.glass===2?'square':'round';delete L.glass;}if(L.lip){L.lips=1;delete L.lip;}return L;};
K.normLook=L=>{K.fixLook(L);if(L.w==null){const q=(L.hair||'')+(L.top||'')+(L.hc||'');L.w=Math.round(K.hf(q)*8)-3+(L.body===2?4:0);L.jaw=Math.round(K.hf(q+'j')*8)-3+(L.beard?3:0);['nose','eye','mouth','neck'].forEach(k=>{if(L[k]==null)L[k]=Math.floor(K.hf(q+k)*4);});if(L.brow==null)L.brow=Math.floor(K.hf(q+'b')*3);}return L;};
function hairBack(L){const c=L.hc,w=L.w;switch(L.hair){
  case'long':return`<path d="M${48-w} 118C28 40 88 18 112 28 C172 32 170 112 154 156 C160 190 128 184 132 152L68 152 C74 188 34 184 ${48-w} 118Z" fill="${c}"/>`;
  case'wave':return`<path d="M${50-w} 110C34 46 80 20 104 26 C160 24 170 84 156 116 q14 22 -4 40 q-12 12 -26 -2 L76 152 q-16 16 -30 2 q-16 -20 4 -44Z" fill="${c}"/>`;
  case'bob':return`<path d="M44 140 C34 26 166 26 156 140 Q140 150 130 140 L70 140 Q58 150 44 140Z" fill="${c}"/>`;
  case'big':return`<g fill="${c}"><circle cx="58" cy="72" r="32"/><circle cx="142" cy="72" r="32"/><circle cx="100" cy="48" r="38"/><circle cx="50" cy="108" r="26"/><circle cx="150" cy="108" r="26"/></g>`;
  case'afro':return`<circle cx="100" cy="74" r="64" fill="${c}"/>`;
  case'bun':return`<circle cx="100" cy="42" r="21" fill="${c}"/><path d="M52 100C46 44 154 44 148 100Z" fill="${c}"/>`;
  case'pony':return`<path d="M136 48 C182 44 178 120 162 158 C150 168 150 148 154 130 C158 100 150 80 130 70Z" fill="${c}"/>`;
  case'braids':return`<g fill="${c}"><path d="M52 90 q-14 40 -8 92 q8 8 14 0 q-2 -50 8 -90z M148 90 q14 40 8 92 q-8 8 -14 0 q2 -50 -8 -90z"/><path d="M52 98C46 42 154 42 148 98Z"/></g><g stroke="${dark(c,.6)}" stroke-width="3" opacity=".6"><path d="M44 112h13M42 130h13M42 148h13M144 112h13M145 130h13M145 148h13"/></g>`;
  case'scarf':return`<path d="M42 128 C34 30 166 30 158 128 C160 160 150 184 132 188 L68 188 C50 184 40 160 42 128Z" fill="${L.scarf||dark(L.top,.8)}"/>`;
  default:return'';}}
function hairFront(L){const c=L.hc,w=L.w;const cap=`M${54-w} 98 C${50-w} 44 ${150+w} 44 ${146+w} 98`;switch(L.hair){
  case'long':return`<path d="${cap} C142 78 126 66 104 62 C96 76 72 84 ${54-w} 98Z" fill="${c}"/>`;
  case'wave':return`<path d="${cap} C144 82 134 72 112 68 C92 66 66 78 ${54-w} 98Z" fill="${c}"/>`;
  case'bob':return`<path d="M${55-w} 96 C54 48 146 48 ${145+w} 96 C142 84 130 76 100 76 S58 84 ${55-w} 96Z" fill="${c}"/>`;
  case'bun':return`<path d="${cap} C143 86 124 73 100 73 S57 86 ${54-w} 98Z" fill="${c}"/>`;
  case'pony':return`<path d="${cap} C143 84 122 71 92 73 C76 76 62 86 ${54-w} 98Z" fill="${c}"/>`;
  case'big':return`<path d="${cap} C140 78 120 70 100 74 C80 70 62 80 ${54-w} 98Z" fill="${c}"/>`;
  case'afro':return`<path d="${cap} C138 74 62 74 ${54-w} 98Z" fill="${c}"/>`;
  case'curl':return`<g fill="${c}"><circle cx="54" cy="84" r="17"/><circle cx="56" cy="62" r="19"/><circle cx="74" cy="46" r="19"/><circle cx="98" cy="40" r="20"/><circle cx="122" cy="46" r="19"/><circle cx="143" cy="62" r="18"/><circle cx="147" cy="84" r="16"/><circle cx="82" cy="60" r="14"/><circle cx="116" cy="60" r="14"/></g>`;
  case'short':return`<path d="M${53-w} 100 C46 42 84 32 104 34 C142 32 154 62 ${147+w} 100 L141 82 C118 76 96 72 84 64 C76 74 64 78 60 84Z" fill="${c}"/>`;
  case'pixie':return`<path d="M${53-w} 104 C44 44 88 34 106 36 C146 38 152 70 ${147+w} 100 C140 84 134 74 122 68 C108 82 80 84 62 82Z" fill="${c}"/>`;
  case'side':return`<path d="M${53-w} 100 C48 46 82 36 108 36 C146 38 152 68 ${147+w} 100 L142 80 C120 78 96 70 82 56 C78 72 66 80 60 86Z" fill="${c}"/><path d="M82 56 C92 48 104 44 118 44" stroke="${dark(c,.65)}" stroke-width="3" fill="none"/>`;
  case'quiff':return`<path d="M${54-w} 96 C52 62 62 50 76 48 C72 22 128 14 140 40 C152 52 150 78 ${146+w} 96 L140 78 C120 72 84 72 62 80Z" fill="${c}"/>`;
  case'slick':return`<path d="${cap} C143 84 130 70 100 69 S57 84 ${54-w} 98Z" fill="${c}"/><g stroke="${dark(c,1.5)}" stroke-width="2" opacity=".45" fill="none"><path d="M76 60 Q86 48 100 46M100 58 Q112 48 126 54"/></g>`;
  case'buzz':return`<path d="${cap} C142 76 124 66 100 66 S58 76 ${54-w} 98Z" fill="${c}" opacity=".72"/>`;
  case'reced':return`<path d="M${53-w} 104 C48 80 54 64 66 56 C62 72 62 82 60 92Z M${147+w} 104 C152 80 146 64 134 56 C138 72 138 82 140 92Z" fill="${c}"/><path d="M80 48 q20 -9 40 0" stroke="${c}" stroke-width="5" fill="none" opacity=".45"/>`;
  case'bald':return`<path d="M78 58 q12 -8 26 -6" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".35" fill="none"/>`;
  case'cap':return`<path d="M50 86 C46 32 154 32 150 86Z" fill="${c}"/><path d="M50 84 Q100 70 172 92 Q164 100 146 96 Q100 82 52 92Z" fill="${dark(c,.7)}"/>`;
  case'braids':return`<path d="${cap} C143 86 122 74 100 74 S57 86 ${54-w} 98Z" fill="${c}"/><path d="M100 73V60M83 76L79 64M117 76L121 64" stroke="${dark(c,.55)}" stroke-width="3" opacity=".7"/>`;
  case'scarf':return`<path d="M${50-w} 104 C46 40 154 40 ${150+w} 104 C140 76 124 68 100 68 S60 76 ${50-w} 104Z" fill="${L.scarf||L.top}"/>`;
  default:return'';}}
const p_brow=L=>L.lips?3.2:L.beard?5:4;
K.mix=(a,b,t)=>{const x=parseInt(a.slice(1),16),y=parseInt(b.slice(1),16),q=k=>Math.round(((x>>k)&255)*(1-t)+((y>>k)&255)*t);return'#'+[16,8,0].map(k=>q(k).toString(16).padStart(2,'0')).join('');};
/* τούφες και φως πάνω στα μαλλιά */
const strands=L=>{if(['bald','reced','scarf','cap','curl','big','afro','buzz','slick','pony'].includes(L.hair))return'';const c=L.hc,w=L.w,hi=K.mix(c,'#ffffff',.22),lo=dark(c,.68);const lowH=['bun','pony','slick','buzz','braids','bob','long','wave'].includes(L.hair);return`<g fill="none" stroke-linecap="round"${lowH?' transform="translate(12 19) scale(.88 .9)"':''}><path d="M${70-w} 60 Q84 48 104 47" stroke="${hi}" stroke-width="4" opacity=".4"/><path d="M${62-w} 78 Q70 58 92 53 M${138+w} 80 Q134 60 116 52 M76 68 Q88 58 104 57" stroke="${lo}" stroke-width="1.800" opacity=".45"/></g>`;};
/* μόνο το κεφάλι, για να μπαίνει και στη σκηνή */
K.head=function(L){
  const s=SK[L.skin]||L.skin,w=L.w||0,j=L.jaw||0,d=dark(s,.72),bc=L.hair==='bald'||L.hair==='scarf'||L.hair==='cap'?(L.age>60?'#B9B5BF':'#3A2418'):L.hc;
  const ey=104,brow=dark(bc,.85);
  const IR=L.skin>=3?'#3B2314':['#5A3B22','#4A6A4C','#46688A','#3B2314'][((L.nose||0)+(L.brow||0)+(L.neck||0))%4];
  /* μάτι: σχήμα, ίριδα κομμένη από το βλέφαρο, σκιά και πτυχή */
  const eh=[7,8.500,5.500,6.500][L.eye||0],et=[0,0,1.500,-1.500][L.eye||0];
  const eyeAt=(cx,q)=>`<path d="M${cx-10} ${ey+(q>0?et:-et)*.3} Q${cx} ${ey-eh} ${cx+10} ${ey+(q>0?-et:et)*.3} Q${cx} ${ey+eh*.62} ${cx-10} ${ey+(q>0?et:-et)*.3}z" fill="#F6F1EC"/><circle cx="${cx}" cy="${ey-.6}" r="4.300" fill="${IR}"/><circle cx="${cx}" cy="${ey-.6}" r="2.100" fill="#120D0B"/><circle cx="${cx+1.5}" cy="${ey-2.4}" r="1.100" fill="#fff"/><path d="M${cx-11} ${ey+.6} Q${cx} ${ey-eh-1.4} ${cx+11} ${ey-.4}" fill="none" stroke="#1C1310" stroke-width="${L.lips?3:2.1}" stroke-linecap="round"/><path d="M${cx-10} ${ey-eh*.55-3.5} Q${cx} ${ey-eh-6} ${cx+10} ${ey-eh*.55-3.5}" fill="none" stroke="${d}" stroke-width="1.500" opacity=".55"/><path d="M${cx-8} ${ey+6.5} Q${cx} ${ey+9.5} ${cx+8} ${ey+6}" fill="none" stroke="${d}" stroke-width="1.300" opacity=".35"/>`;
  const ns=[[0,7],[1,8.500],[-1,6],[0,9]][L.nose||0], nose=`<path d="M${104+ns[0]} 100 Q${107+ns[0]} 114 ${100+ns[1]} 122" fill="none" stroke="${d}" stroke-width="2" opacity=".45" stroke-linecap="round"/><path d="M${100-ns[1]} 122.500 q${ns[1]*.45} 4.500 ${ns[1]} 2.500 q${ns[1]*.55} 2 ${ns[1]} -2.500" fill="none" stroke="${d}" stroke-width="2.300" stroke-linecap="round"/><path d="M97 100 L98 116" stroke="#fff" stroke-width="3" opacity=".14" stroke-linecap="round"/>`;
  const lc=L.lips?(L.skin>=3?'#8A3140':'#B2424F'):K.mix(s,'#A8473F',L.skin>=3?.3:.38), ld=dark(lc,.72), mw=[15,14,16,13][L.mouth||0], my=139, up=[1.500,3,4,.5][L.mouth||0];
  const mouthS=`<path d="M${100-mw} ${my-up*.5} Q${93} ${my-5} 100 ${my-3} Q107 ${my-5} ${100+mw} ${my-up*.5} Q100 ${my+3+up*.6} ${100-mw} ${my-up*.5}z" fill="${dark(lc,.86)}"/><path d="M${100-mw+2} ${my+.3} Q100 ${my+3+up*.6} ${100+mw-2} ${my+.3} Q100 ${my+(L.lips?13:10)+up*.4} ${100-mw+2} ${my+.3}z" fill="${lc}"/><path d="M${100-mw} ${my-up*.5} Q100 ${my+3.5+up*.7} ${100+mw} ${my-up*.5}" fill="none" stroke="${ld}" stroke-width="1.900" stroke-linecap="round"/><path d="M92 ${my+15} q8 3 16 0" stroke="${d}" stroke-width="2" opacity=".25" fill="none" stroke-linecap="round"/>`;
  let o=`<path d="M${56-w} 96 C${54-w} 46 ${146+w} 46 ${144+w} 96 C${144+w} ${134+j} ${124+j*.6} 162 100 162 S${56-w} ${134+j} ${56-w} 96Z" fill="${s}"/>`;
  o+=`<ellipse cx="${54-w}" cy="106" rx="7" ry="11" fill="${s}"/><ellipse cx="${146+w}" cy="106" rx="7" ry="11" fill="${s}"/>`;
  o+=`<path d="M112 54 C150 58 ${145+w} 80 ${144+w} 96 C${144+w} ${134+j} ${124+j*.6} 162 100 162 C122 148 132 122 128 96 C126 76 120 62 112 54Z" fill="${d}" opacity=".2"/><ellipse cx="76" cy="121" rx="11" ry="7" fill="#C2523F" opacity="${L.skin>=3?.1:.13}"/><ellipse cx="124" cy="121" rx="11" ry="7" fill="#C2523F" opacity="${L.skin>=3?.1:.13}"/><path d="M70 97 Q81 90 92 97 M108 97 Q119 90 130 97" fill="none" stroke="${d}" stroke-width="5" opacity=".14"/>`;
  if(L.beard==='full')o+=`<path d="M${58-w} 112 C${60-w} 160 82 170 100 170 S${140+w} 160 ${142+w} 112 C134 130 124 126 100 126 S66 130 ${58-w} 112Z" fill="${bc}"/>`;
  if(L.beard==='stub')o+=`<path d="M${59-w} 116 C${62-w} 156 82 163 100 163 S${138+w} 156 ${141+w} 116 C132 130 122 127 100 127 S68 130 ${59-w} 116Z" fill="${bc}" opacity=".28"/>`;
  if(L.age>=50)o+=`<g fill="none" stroke="${d}" stroke-width="2.6" stroke-linecap="round" opacity=".55"><path d="M78 124 q-6 8 -4 16M122 124 q6 8 4 16"/>${L.age>=62?'<path d="M80 72 q20 -5 40 0M84 80 q16 -4 32 0M66 110 q6 5 14 4M134 110 q-6 5 -14 4"/>':''}</g>`;
  if(L.freck)o+=`<g fill="${d}" opacity=".6"><circle cx="74" cy="118" r="1.8"/><circle cx="80" cy="122" r="1.8"/><circle cx="86" cy="118" r="1.8"/><circle cx="114" cy="118" r="1.8"/><circle cx="120" cy="122" r="1.8"/><circle cx="126" cy="118" r="1.8"/></g>`;
  o+=`<path d="${['M70 90 q11 -8 22 -2 M108 88 q11 -6 22 2','M70 92 q10 -4 22 -3 M108 89 q12 -1 22 3','M70 88 q12 -10 22 0 M108 88 q10 -10 22 0'][L.brow||0]}" fill="none" stroke="${brow}" stroke-width="${p_brow(L)}" opacity=".9" stroke-linecap="round"/>`;
  o+=eyeAt(81,1)+eyeAt(119,-1)+nose;
  if(L.beard==='mus'||L.beard==='full')o+=`<path d="M78 133 q11 -10 22 -3 q11 -7 22 3 q-11 4 -22 1 q-11 3 -22 -1z" fill="${bc}"/>`;
  if(L.beard==='thin')o+=`<path d="M84 131 q16 -7 32 0M100 148v10" stroke="${bc}" stroke-width="4" fill="none" stroke-linecap="round"/>`;
  o+=mouthS;
  if(L.glasses){const g=L.glasses;o+=g==='dark'?`<g><rect x="64" y="93" width="33" height="22" rx="9" fill="#14123B"/><rect x="103" y="93" width="33" height="22" rx="9" fill="#14123B"/><path d="M96 101h8" stroke="#14123B" stroke-width="5"/><path d="M70 98l8 0" stroke="#7F75F2" stroke-width="3" stroke-linecap="round"/></g>`:`<g fill="none" stroke="#1A1414" stroke-width="${g==='thin'?2.4:4}">${g==='round'?'<circle cx="81" cy="104" r="15"/><circle cx="119" cy="104" r="15"/>':'<rect x="65" y="92" width="32" height="24" rx="6"/><rect x="103" y="92" width="32" height="24" rx="6"/>'}<path d="M96 103h8"/></g>`;}
  o+=hairFront(L)+strands(L);
  if(L.ear)o+=`<circle cx="${53-w}" cy="122" r="5" fill="#FFC93C"/><circle cx="${147+w}" cy="122" r="5" fill="#FFC93C"/>`;
  return o;
};
K.hairBack=hairBack;
K.faceSvg=function(L,bg,cls){
  K.normLook(L);
  const s=SK[L.skin]||L.skin,b=[0,8,16][L.body||0];
  const nk=[`<path d="M${18-b} 230 C20 192 54 180 74 175 C86 196 114 196 126 175 C146 180 180 192 ${182+b} 230Z" fill="${L.top}"/>`,
   `<path d="M${18-b} 230 C20 190 56 178 80 172 L100 198 L120 172 C144 178 180 190 ${182+b} 230Z" fill="${L.top}"/><path d="M80 172L100 198L120 172" fill="none" stroke="${dark(L.top,.7)}" stroke-width="5"/>`,
   `<path d="M${18-b} 230 C20 190 58 178 80 168 q20 10 40 0 C142 178 180 190 ${182+b} 230Z" fill="${L.top}"/><path d="M80 168 q20 12 40 0" stroke="${dark(L.top,.7)}" stroke-width="6" fill="none"/>`,
   `<path d="M${18-b} 230 C20 190 56 178 76 173 L92 230Z M${182+b} 230 C180 190 144 178 124 173 L108 230Z" fill="${L.top}"/><path d="M76 173 L92 230 H108 L124 173 q-24 20 -48 0z" fill="#F3F1FB"/>`][L.neck||0];
  return`<svg class="${cls||'face'}" viewBox="0 0 200 230" aria-hidden="true"><rect width="200" height="230" fill="${bg}"/><circle cx="70" cy="70" r="120" fill="#fff" opacity=".07"/><circle cx="60" cy="60" r="70" fill="#fff" opacity=".06"/><path d="M0 180 Q100 130 200 180 V230 H0z" fill="#000" opacity=".12"/><g transform="translate(7 3) scale(.93 .985)">${hairBack(L)}</g><path d="M${18-b} 230 C20 186 60 176 82 170 V146 H118 V170 C140 176 180 186 ${182+b} 230Z" fill="${s}"/>${nk}<path d="M82 152 q18 16 36 0 v10 q-18 18 -36 0z" fill="#00000033"/><path d="M126 175 C150 182 180 192 ${182+b} 230 H128z" fill="#000" opacity=".13"/><g transform="translate(7 3) scale(.93 .985)">${K.head(L)}</g></svg>`;
};
K.bgOf=id=>BG[Math.floor(K.hf(id+'bg')*BG.length)];
})();
