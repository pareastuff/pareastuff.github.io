/* Όλες οι ζωγραφιές: ακουαρέλα (φίλτρο wc) και μολύβι (φίλτρο pc). Τα φίλτρα βρίσκονται μία φορά, στο index.html. */
window.ART = (function () {
  'use strict';
  const INK = '#33251a', G = '#2f5a47', GD = '#1f4234', HON = '#e2b04f', RED = '#b94e3a', BLU = '#58778a', CRM = '#efe0bd', WOOD = '#8b5a32', WL = '#a87443';
  const rng = s => () => (s = s * 16807 % 2147483647) / 2147483647;
  const SP = [RED, HON, BLU, CRM, '#e39a62', '#7d9a86', '#46636f', '#c98b6b', '#d9c08a'];

  /* ---------- εξώφυλλα 120x168 ---------- */
  const C = { // φόντο, χρώμα τίτλου, γραμμές τίτλου, ύψος τίτλου, ζωγραφιά
    alati: ['#e9c46f', '#5b2a1c', ['Αλάτι', 'με το Μάτι'], 24, `<path d="M36 92h48l6 52H30z" fill="#f7ecd4"/><path d="M36 92q2-22 24-22t24 22z" fill="${BLU}"/><path d="M50 80h.1M60 77h.1M70 80h.1M55 86h.1M65 86h.1" stroke-width="4"/><path d="M42 118q18-14 36 0-18 14-36 0z" fill="#fff"/><circle cx="60" cy="118" r="6" fill="${G}"/>`],
    nero: ['#8fb0b5', '#1d3a2e', ['Ο Άνθρωπος', 'που Έβραζε', 'Νερό'], 22, `<path d="M28 108h64v30q0 8-8 8H36q-8 0-8-8z" fill="${RED}"/><path d="M22 108h76M92 118h14v8H92M28 118H14v8h14" fill="none" stroke-width="3"/><path d="M44 100q-6-8 0-15M60 100q-6-8 0-15M76 100q-6-8 0-15" fill="none" stroke="#f7ecd4" stroke-width="4"/>`],
    karekla: ['#4a5d68', '#f7ecd4', ['Η Δεύτερη', 'Καρέκλα'], 26, `<path d="M0 140h120v28H0z" fill="#3a4a53" stroke="none"/><path d="M38 78v72M66 78v72M38 114h36v34M38 84h28M38 96h28" fill="none" stroke="${HON}" stroke-width="6"/><path d="M84 66q10-10 20 0v34H84z" fill="#f1c56f" stroke="none" opacity=".45"/>`],
    vroxes: ['#d5dfda', '#2c4a57', ['Μικρές', 'Βροχές'], 30, `<path d="M26 74l-5 18M50 70l-5 18M76 76l-5 18M98 72l-5 18M36 100l-5 16M86 104l-5 16" stroke="${BLU}" stroke-width="4"/><path d="M34 146q26 12 54 0-6-8-27-8t-27 8z" fill="#9db7bd"/><path d="M50 142q3-10 12-10-2 8-4 10" fill="#f7ecd4"/>`],
    tsepes: ['#c9694f', '#fff3d6', ['Τσέπες'], 34, `<path d="M28 66h64v50q0 28-32 30-32-2-32-30z" fill="#46636f"/><path d="M28 78h64" stroke-dasharray="5 4" stroke="#f7ecd4" stroke-width="2"/><path d="M52 66V52q8-8 14 0v14" fill="none" stroke="${HON}" stroke-width="5"/><circle cx="76" cy="58" r="8" fill="#f7ecd4"/><path d="M74 58h.1M79 58h.1" stroke-width="3"/>`],
    leoforeio: ['#f3d796', '#8a2f20', ['Πώς να Χάσεις', 'ένα Λεωφορείο'], 24, `<rect x="42" y="72" width="70" height="46" rx="7" fill="${RED}"/><path d="M50 80h16v14H50zM71 80h16v14H71zM92 80h14v14H92z" fill="#d5e4e4"/><circle cx="58" cy="120" r="8" fill="#3a2d22"/><circle cx="96" cy="120" r="8" fill="#3a2d22"/><circle cx="18" cy="106" r="6" fill="#f0c9a4"/><path d="M18 112l-2 18-9 12M16 130l9 12M17 118l12-8M17 118l-9 7" fill="none" stroke-width="3"/><path d="M4 150h112" stroke-dasharray="10 7"/>`],
    faros: ['#7fa7a4', '#fff6df', ['Ο Φάρος', 'Έχει Ρεπό'], 25, `<path d="M0 138q15-8 30 0t30 0 30 0 30 0v30H0z" fill="${BLU}" stroke="none"/><path d="M48 142l6-58h18l6 58z" fill="#f7ecd4"/><path d="M52 104l23 0 1 14H50zM54 84h18l1 8H53z" fill="${RED}"/><rect x="53" y="70" width="20" height="14" fill="#f1c56f"/><path d="M50 70l13-10 13 10z" fill="${RED}"/><path d="M84 132q14 10 28-2" fill="none" stroke="#f7ecd4" stroke-width="4"/>`],
    grammata: ['#ecd9bb', '#4a2d20', ['Γράμματα', 'που δεν', 'Έστειλα'], 24, `<rect x="20" y="92" width="80" height="52" fill="#fff8e6"/><path d="M20 92l40 30 40-30" fill="none"/><rect x="82" y="98" width="12" height="15" fill="${RED}"/><path d="M30 86l60-6" stroke="${BLU}" stroke-width="4"/>`],
    spiti: ['#a9bd9c', '#24402f', ['Το Σπίτι', 'με τις Δύο', 'Πόρτες'], 21, `<path d="M20 98v48h80V98z" fill="#f7ecd4"/><path d="M12 100l48-36 48 36z" fill="${RED}"/><path d="M60 98v48" stroke-dasharray="4 4"/><rect x="32" y="114" width="18" height="32" fill="${BLU}"/><rect x="70" y="114" width="18" height="32" fill="${HON}"/><path d="M46 131h.1M74 131h.1" stroke-width="4"/>`],
    piratina: ['#e39a62', '#2c3f49', ['Η Γιαγιά μου', 'η Πειρατίνα'], 24, `<circle cx="60" cy="108" r="26" fill="#f0c9a4"/><path d="M34 104q-10 6-8 20M86 104q10 6 8 20" stroke="#efe9df" stroke-width="9"/><path d="M24 92q36-46 72 0-36-12-72 0z" fill="#2c3f49"/><path d="M56 78h8M60 74v8" stroke="#f7ecd4" stroke-width="3"/><circle cx="50" cy="106" r="7" fill="#2c3f49"/><path d="M36 98l48 14" stroke-width="2"/><path d="M68 106h5M50 122q10 8 20 0" fill="none" stroke-width="2.600"/>`],
    peripatites: ['#2c4350', '#f3d796', ['Οδηγός για', 'Νυχτερινούς', 'Περιπατητές'], 22, `<path d="M0 146h24v-34h20v20h22v-44h22v30h32v50H0z" fill="#1d2f39" stroke="none"/><path d="M30 118h6v7h-6zM72 96h6v7h-6zM72 110h6v7h-6zM98 126h6v7h-6z" fill="#f1c56f" stroke="none"/><circle cx="96" cy="86" r="10" fill="#f7ecd4" stroke="none"/><path d="M12 158q30-14 52-4t46-6" stroke="${HON}" stroke-width="3" fill="none" stroke-dasharray="3 7"/>`],
    xartopetseta: ['#f4ead6', '#93402f', ['Χειρόγραφο σε', 'Χαρτοπετσέτα'], 24, `<path d="M26 82l66-8 8 62-66 8z" fill="#fff"/><path d="M36 94l44-5M37 104l50-6M39 114l36-4M40 124l20-3" stroke="${BLU}" stroke-width="2.600"/><circle cx="86" cy="128" r="15" fill="none" stroke="#a87443" stroke-width="4" opacity=".7"/><path d="M70 132l34-44 6 5-34 44-8 3z" fill="${HON}"/>`],
    fos: ['#2f5a47', '#fff3d6', ['Το Φως', 'της Κουζίνας'], 25, `<circle cx="60" cy="112" r="44" fill="#ffd98a" stroke="none" opacity=".35"/><path d="M60 62v22" stroke-width="3"/><path d="M36 106q2-24 24-24t24 24z" fill="${HON}"/><circle cx="60" cy="108" r="7" fill="#fff6df"/><path d="M22 146h76" stroke="#f7ecd4" stroke-width="5"/><path d="M68 144v-12h13v12z" fill="${RED}"/>`]
  };
  Object.assign(C, ART2.covers);
  function cover(id) {
    const c = C[id], fs = Math.min(c[2].length > 2 ? 17 : c[2].length === 1 ? 30 : 21, 100 / (.51 * Math.max(...c[2].map(l => l.length)))), lh = fs * 1.08;
    return `<svg class="cov" viewBox="0 0 120 168" aria-hidden="true"><rect x="1" y="1" width="118" height="166" rx="4" fill="${c[0]}"/><g filter="url(#wash)"><path d="M0 0h120v168H0z" fill="#fff" opacity=".12"/><path d="M4 10q50 30 112 4v40q-60 24-112 0z" fill="#fff" opacity=".13"/></g>
<g filter="url(#pc)" stroke="${INK}" stroke-width="2" stroke-linejoin="round" stroke-linecap="round">${c[4]}</g>
<path d="M9 1v166" stroke="#000" opacity=".16" stroke-width="3"/><rect x="1.200" y="1.200" width="117.600" height="165.600" rx="4" fill="none" stroke="${INK}" stroke-width="2.200"/>
<text x="63" y="${c[3]}" text-anchor="middle" font-family="Mynerve,cursive" font-size="${fs}" fill="${c[1]}">${c[2].map((l, i) => `<tspan x="63" y="${c[3] + i * lh}">${l}</tspan>`).join('')}</text></svg>`;
  }

  /* ---------- ο Κόμμας ---------- */
  const CAT = `<g filter="url(#pc)" stroke="${INK}" stroke-width="2.200" stroke-linejoin="round"><path d="M88 454q-8-44 34-60 48-18 88 6 32 20 26 54z" fill="#e79a4b"/>
<path d="M150 392q6 12 2 22M170 388q8 12 4 24M190 392q9 11 6 22M208 401q9 9 8 19" fill="none" stroke="#b7652a" stroke-width="5" stroke-linecap="round"/>
<path d="M236 452q-4-26-40-22-42 8-84 16-10 10 2 11h114q9 0 8-5z" fill="#d98436"/><path d="M112 446q10-6 20-4l-4 15h-14q-12 0-2-11z" fill="#fff3d6"/>
<path d="M86 432l-3-31 20 13q12-4 23 0l19-13-1 31q-3 23-29 24-27-1-29-24z" fill="#e79a4b"/><path d="M101 440q13-9 28 0-2 14-14 15-13-1-14-15z" fill="#fff3d6"/><path d="M94 430q6 6 13 0M123 430q7 6 13 0" fill="none" stroke-width="2.600" stroke-linecap="round"/><path d="M112 439h6l-3 4zM115 443v4" fill="#b94e3a"/><path d="M80 438l-15-3M81 444l-15 3M149 438l15-3M148 444l15 3" fill="none" stroke-width="1.500"/></g>`;
  const TEX = '<rect x="-10" y="-10" width="410" height="340" filter="url(#tex)"/>'; // νερά της ακουαρέλας
  const cat = (x, y, k) => `<g transform="translate(${x} ${y}) scale(${k}) translate(-162 -457)">${CAT}</g>`; // x,y: μέση και βάση
  const catSvg = () => `<svg class="kat" viewBox="62 382 182 78" aria-hidden="true">${CAT}</svg>`;

  /* ---------- πίσω από το τζάμι ---------- */
  let season = 0;
  const SKY = [[BLU, '#46636f', '#3d5560'], ['#8fa3b3', '#64798a', '#e9eef0'], ['#a9cbc6', '#86a89a', '#9dbb88'], ['#f0c893', '#c98f6c', '#6fa3a8']], NSKY = ['#33485a', '#3d4c66', '#35506a', '#3b4a72'];
  const extra = [ '', '<path d="M30 206h70v8H30zM100 146h60v8h-60zM160 226h70v8h-70zM220 126h70v8h-70zM290 196h70v8h-70z" fill="#fff"/>',
    '<g fill="#eaa9b4"><circle cx="70" cy="190" r="34"/><circle cx="108" cy="172" r="26"/><circle cx="330" cy="200" r="30"/></g>', '<circle cx="250" cy="86" r="26" fill="#fff0c2"/><path d="M30 300h330v30H30z" fill="#7fb4b8"/>'];
  const street = (x, y, w, h, night) => `<svg x="${x}" y="${y}" width="${w}" height="${h}" viewBox="30 30 330 340" preserveAspectRatio="xMidYMax slice"><rect x="30" y="30" width="330" height="340" fill="${night ? NSKY[season] : SKY[season][0]}"/>
<g filter="url(#soft)"><path d="M30 210h70v-60h70v80h60v-100h70v70h60v180H30z" fill="${night ? '#26384a' : SKY[season][1]}"/>${night ? '' : extra[season]}<circle cx="78" cy="262" r="20" fill="#f1c56f"/><circle cx="292" cy="236" r="15" fill="#f1c56f"/><circle cx="322" cy="290" r="22" fill="#e39a62"/><circle cx="180" cy="300" r="14" fill="#f3d796"/><path d="M30 330h330v50H30z" fill="${night && season !== 1 ? '#3d5560' : SKY[season][2]}"/></g></svg>`;
  const umbrella = `<g filter="url(#pc)"><path d="M243 370v-44q0-16 16-16t16 16v44z" fill="#2c3f49"/><path d="M214 312q6-42 45-44 39 2 45 44-11-9-22 0-11-9-23 0-11-9-22 0-12-9-23 0z" fill="${RED}"/><path d="M259 268v44M259 268q-20 14-22 44M259 268q20 14 23 44" stroke="#7f2f22" stroke-width="2" fill="none"/></g>`;

  function spines(x, y, w, h, seed) { // μια σειρά ράχες που πατάνε στο y
    const r = rng(seed); let s = '', c = x, i = 0;
    while (c < x + w - 9) {
      const bw = Math.min(9 + r() * 11, x + w - c), bh = h * (.68 + r() * .3), f = SP[Math.floor(r() * SP.length)];
      if (r() < .07) { c += bw * .8; continue; }
      s += `<path d="M${c.toFixed(1)} ${y}v${(-bh).toFixed(1)}h${(bw - 1).toFixed(1)}v${bh.toFixed(1)}z" fill="${f}"/>`;
      if (bw > 12) s += `<path d="M${(c + 2.5).toFixed(1)} ${(y - bh * .78).toFixed(1)}h${(bw - 6).toFixed(1)}M${(c + 2.5).toFixed(1)} ${(y - bh * .68).toFixed(1)}h${(bw - 6).toFixed(1)}" stroke-width="1.200"/>`;
      c += bw; i++;
    }
    return s;
  }
  function room(night) {
    const row = (x, y, w, h, s) => spines(x, y, w, h, s) + `<rect x="${x - 6}" y="${y}" width="${w + 12}" height="8" fill="${WOOD}"/>`;
    return `<g filter="url(#wc)"><rect x="-20" y="-20" width="430" height="370" fill="${night ? '#1d3a2e' : G}"/><path d="M-20 40q200 40 430-10v60q-220 40-430 10z" fill="#fff" opacity=".05"/></g>
${street(22, 26, 118, 170, night)}
<g filter="url(#pc)" fill="none"><rect x="20" y="24" width="122" height="174" stroke="#7a4f2c" stroke-width="9"/><path d="M81 26v170M22 96h118" stroke="#7a4f2c" stroke-width="5"/><rect x="25" y="29" width="112" height="164" stroke="${WL}" stroke-width="2"/></g>
<g filter="url(#pc)" stroke="${INK}" stroke-width="1.700" stroke-linejoin="round"><rect x="168" y="6" width="240" height="262" fill="${GD}"/>${row(176, 66, 214, 52, 41)}${row(176, 136, 214, 54, 77)}${row(176, 206, 214, 54, 131)}${row(-4, 270, 160, 46, 201)}</g>`;
  }
  const lamp = (x, y, k, on) => `${on === false ? '' : `<circle cx="${x}" cy="${y - 78 * k}" r="${120 * k}" fill="url(#lamp)"/>`}<g transform="translate(${x} ${y}) scale(${k}) translate(-314 -560)" filter="url(#pc)" stroke="${INK}" stroke-width="2.200" stroke-linejoin="round"><path d="M314 560v-104" stroke="${HON}" stroke-width="7"/><path d="M288 560q26-16 52 0z" fill="${HON}"/><path d="M278 456l16-52h42l16 52z" fill="#ffe3a3"/></g>`;
  const counter = `<g filter="url(#pc)" stroke="${INK}" stroke-width="2" stroke-linejoin="round"><rect x="-8" y="286" width="406" height="50" fill="${WOOD}"/><path d="M-8 296H398" stroke="${WL}" stroke-width="4"/></g>`;

  /* ---------- άνθρωποι: μέση στο x=205, πατάνε στον πάγκο y=290 ---------- */
  const P = {
    antonis: w => `<path d="M118 294q-4-92 34-108 54-20 108 0 38 16 34 108z" fill="#8a6b4a"/><path d="M178 182l28 34 28-34 4 112h-66z" fill="#efe6d2"/><path d="M178 182l28 34 28-34M206 216v78" fill="none"/>
<path d="M174 184l-8 110M238 184l${w === 0 ? '-2 60 14 50' : '8 110'}" fill="none"/><path d="${w === 0 ? 'M226 224h.1M230 246h.1M238 268h.1' : 'M172 226h.1M170 250h.1'}" stroke-width="7" stroke-linecap="round" stroke="${HON}"/>
<path d="M188 160h36v26q-18 16-36 0z" fill="#dfa983"/><path d="M164 112q0-46 42-46t42 46q0 58-42 62-42-4-42-62z" fill="#edbd97"/><path d="M164 116q-12-6-12 8t14 14M248 116q12-6 12 8t-14 14" fill="#edbd97"/>
<path d="M166 108q-6 18 2 30M246 108q6 18-2 30" stroke="#e8e2d6" stroke-width="7" fill="none"/>
<path d="M152 92q4-42 54-44 50 2 56 40 0 8-10 6-46-12-100-2z" fill="#5d6a5c"/><path d="M150 94q30-16 74-12-34 6-58 20-16 2-16-8z" fill="#4a564a"/>
<path d="M180 114q8-5 14 0M218 114q8-5 14 0" fill="none" stroke="#d9d2c4" stroke-width="5"/><path d="M187 124h.1M225 124h.1" stroke-width="6" stroke-linecap="round"/><path d="M206 120q-7 16 3 19" fill="none"/>
<path d="M180 148q12-12 26-4 14-8 26 4-14 6-26 2-12 4-26-2z" fill="#efe9dc"/><path d="M198 158q8 4 16 0" fill="none"/>
<g><path d="M268 292l5-54h48l6 54z" fill="#d5e0d8"/><path d="M282 238q2-24 14-24t16 24" fill="none" stroke-width="3"/>${w === 2 ? `<rect x="262" y="252" width="76" height="40" rx="6" fill="${BLU}"/><path d="M262 264h76" stroke="#f7ecd4" stroke-width="4"/>` : `<path d="M286 236q-2-14 12-20 14 6 12 20z" fill="#c98a5a"/><path d="M298 216q-2-8 2-12" fill="none"/>${w ? `<path d="M308 238q0-26 12-34M314 238q4-20 16-24M304 238q-2-18 4-32" stroke="#5f8a4e" stroke-width="3" fill="none"/>` : ''}`}</g>`,
    renia: w => `<path d="M126 294q-2-76 32-92 48-18 96 0 34 16 32 92z" fill="#66764c"/><path d="M206 206v88" fill="none"/><path d="M164 208q42 34 84 0-6-16-20-18h-44q-14 2-20 18z" fill="#58673f"/>
${w === 0 ? '<path d="M222 236q26-8 36 6l4 34-38 4z" fill="#70815a"/><path d="M244 240l24-14 8 20-20 12z" fill="#b94e3a"/><path d="M248 242l22-13" stroke="#fff3d6"/>' : ''}
<path d="M190 164h32v30q-16 14-32 0z" fill="#d99f7a"/>
<path d="M158 176q-14-108 48-110 62 2 48 110-10 12-20 2V120h-56v58q-10 10-20-2z" fill="#3b2a24"/>
<path d="M172 118q2-38 34-38t34 38q0 50-34 56-32-6-34-56z" fill="#eebf9c"/><path d="M170 122q0-44 38-46 34 2 34 44-14-6-20-20-18 20-52 22z" fill="#4a352c"/>
<path d="M184 118q7-4 13-1M216 117q7-3 13 1" fill="none"/><path d="M191 128h.1M222 128h.1" stroke-width="6" stroke-linecap="round"/><path d="M207 126q-5 12 2 14" fill="none"/><path d="${w === 2 ? 'M196 153q11 9 21 0' : 'M199 155q8 2 15-1'}" fill="none"/><path d="M181 142h.1M230 142h.1" stroke="#dd8d76" stroke-width="9" stroke-linecap="round" opacity=".6"/>
<path d="M138 292q-4-44 12-54l22 8 2 46z" fill="#5c6b44"/>
${w === 0 ? '<path d="M150 292q-2-26 14-30 16 2 16 30z" fill="#eebf9c"/><path d="M156 276h16M156 282h12" stroke="#2c4a86" stroke-width="1.600"/>' : w === 1 ? `<g><path d="M146 246l54-8 8 48-54 8z" fill="#2c3f49"/><path d="M190 239l8 48" stroke="${RED}" stroke-width="4"/><path d="M196 262q16-4 18 8-4 12-16 10z" fill="#eebf9c"/></g><path d="M258 236h20v18h-20z" fill="#f6d64f" transform="rotate(8 268 245)"/>` : `<g><path d="M262 292l-6-58h66l6 58z" fill="#e8dcc0"/><path d="M264 234l2-20 18 2 0 18zM284 234v-28h12v28zM298 234l3-22 16 3-2 19z" fill="${RED}"/><path d="M284 234v-28h12v28z" fill="${HON}"/></g><path d="M212 240h22v20h-22z" fill="#8fbf6f" transform="rotate(-6 222 250)"/>`}`,
    markos: w => `<path d="M112 294q-4-92 38-108 56-18 112 0 40 16 36 108z" fill="#d6a13f"/><path d="M206 190v104M176 186l-8 24 38 8M236 186l8 24-38 8" fill="none"/><path d="M174 182l32 30 32-30-10-10h-44z" fill="#46636f"/>
<path d="M186 158h40v26q-20 16-40 0z" fill="#cf9470"/><path d="M164 108q0-46 42-46t42 46q0 60-42 66-42-6-42-66z" fill="#e3ad85"/><path d="M164 112q-11-6-11 8t13 13M248 112q11-6 11 8t-13 13" fill="#e3ad85"/>
<path d="M164 118q4 24 18 26 24-8 48 0 14-2 18-26 4 62-42 66-46-4-42-66z" fill="#5a3c2a"/><path d="M194 154q12 5 24 0-3 8-12 8t-12-8z" fill="#c9705f"/>
<path d="M160 104q-4-50 46-52 50 0 46 52-8-4-10-18-34 6-62-6-14 6-20 24z" fill="#5a3c2a"/>
<circle cx="188" cy="118" r="13" fill="#f7ecd4" fill-opacity=".35"/><circle cx="226" cy="118" r="13" fill="#f7ecd4" fill-opacity=".35"/><path d="M201 117q6-4 12 0M175 116l-10-4M239 116l10-4" fill="none"/><path d="M188 119h.1M226 119h.1" stroke-width="6" stroke-linecap="round"/><path d="M180 101q8-5 15-1M219 100q8-4 15 1" fill="none" stroke-width="3.500" stroke="#4a3022"/><path d="M207 122q-6 14 3 17" fill="none"/>
${w === 2 ? `<path d="M250 244h26v44h-26z" fill="#2c3f49" transform="rotate(8 262 266)"/><path d="M240 292q-2-28 14-32l22 6 2 26z" fill="#e3ad85"/>` : `<g transform="translate(-6 0)"><path d="M168 236h58v56h-58z" fill="${G}"/><circle cx="197" cy="268" r="11" fill="#ffd98a"/><path d="M176 246h40" stroke="#fff3d6" stroke-width="3"/>${w === 0 ? '<path d="M150 292q0-30 20-32l12 10-2 22z" fill="#f4eee0"/>' : ''}<path d="M146 292q-2-26 18-28l14 10v18zM222 270q18-6 24 6v16h-24z" fill="#e3ad85"/>${w === 0 ? '<path d="M152 280l8-4M232 280l8 3M156 288l6-3" stroke="#57534e" stroke-width="4"/>' : ''}</g><path d="M262 238h26l-2 16h-26z" fill="#fff8e6"/><path d="M266 243h14M265 248h10" stroke-width="1"/>`}`
  };
  // Πού δείχνει κάθε κύκλος παρατήρησης, σε συντεταγμένες 390x320
  const SPOT = { antonis: { coat: [232, 246], bag: [298, 236], eyes: [225, 122] }, renia: { coat: [262, 240], eyes: [222, 126], hand: [170, 272] }, markos: { hand: [160, 278], eyes: [226, 118], coat: [274, 246] } };

  const body = (who, k) => P[who] ? P[who](k) : ART2.fig(who, k);
  function shop(who, week) {
    return `<svg class="pic" viewBox="0 0 390 320" preserveAspectRatio="xMidYMax slice" aria-hidden="true">${room()}${lamp(364, 290, .62)}<g filter="url(#pc)" stroke="${INK}" stroke-width="2.200" stroke-linejoin="round" stroke-linecap="round">${body(who, week)}</g>${counter}${cat(56, 290, .5)}${TEX}</svg>`;
  }

  /* ---------- βιτρίνα, από τον δρόμο ---------- */
  const DEC = {
    lampa: lamp(300, 262, .95),
    karavia: `<g filter="url(#pc)" stroke="${INK}" stroke-width="2" stroke-linejoin="round">${[[72, 262, 1.1, '#f7ecd4'], [306, 262, 1.35, '#d5e0d8'], [262, 264, .8, '#f3d796']].map(b => `<g transform="translate(${b[0]} ${b[1]}) scale(${b[2]})"><path d="M-34-18h68L18 0h-36z" fill="${b[3]}"/><path d="M-16-18L0-44l16 26z" fill="${b[3]}"/><path d="M0-44v26" fill="none"/></g>`).join('')}</g>`,
    glastra: `<g filter="url(#pc)" stroke="${INK}" stroke-width="2" stroke-linejoin="round"><path d="M274 214h56l-7 48h-42z" fill="${RED}"/><path d="M270 206h64v12h-64z" fill="#c9694f"/><path d="M302 206q-34-22-36-2 16 8 36 2 34-24 40-4-18 10-40 4-6-30-22-26 4 20 22 26 8-28 24-24-6 20-24 24" fill="#4f7a56"/><path d="M296 200q-4-30-16-44M304 200q2-36 6-54M310 200q8-24 22-36" fill="none" stroke="#7d5a4a" stroke-width="3"/>${[[278, 152], [312, 140], [334, 160]].map(c => `<path d="M${c[0]} ${c[1] + 8}q-16-6-10-24 6 4 8 10 2-14 8-16 4 6 2 16 6-6 12-4 0 14-20 18z" fill="#d8718a"/>`).join('')}</g>`
  };
  Object.assign(DEC, ART2.decor);
  function vitrine(book, dec, opt) {
    const o = opt || {};
    return `<svg class="pic" viewBox="0 0 390 320" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><g filter="url(#wc)"><rect x="-20" y="-20" width="430" height="370" fill="${GD}"/></g><rect x="26" y="44" width="338" height="222" fill="${o.night ? '#7a6440' : '#d9b573'}"/>
<g opacity=".5" filter="url(#pc)" stroke="${INK}" stroke-width="1">${spines(30, 120, 330, 56, 9)}<rect x="26" y="120" width="338" height="6" fill="${WOOD}"/></g><rect x="26" y="44" width="338" height="222" fill="url(#lampbg)"/>
<g filter="url(#pc)" stroke="${INK}" stroke-width="2"><rect x="20" y="258" width="350" height="20" fill="${WOOD}"/></g>
${dec ? DEC[dec] : ''}${book ? `<g filter="url(#pc)" stroke="${INK}" stroke-width="2"><path d="M150 262l10-20h70l10 20z" fill="${WL}"/></g><svg x="150" y="116" width="92" height="130" viewBox="0 0 120 168">${cover(book)}</svg>` : ''}
${o.cat ? cat(100, 262, .72) : ''}
<g filter="url(#pc)" fill="none"><rect x="22" y="40" width="346" height="232" stroke="#7a4f2c" stroke-width="11"/><rect x="28" y="46" width="334" height="220" stroke="${WL}" stroke-width="2.500"/></g>
<g filter="url(#wc)"><path d="M-10 0h410v30H-10z" fill="${G}"/><rect x="-10" y="281" width="410" height="60" fill="${G}"/></g><text x="195" y="307" text-anchor="middle" font-family="Mynerve,cursive" font-size="21" fill="#fff6df">Βιβλιοπωλείο</text>${TEX}</svg>`;
  }

  /* ---------- βράδυ ---------- */
  function night(at, win) {
    if (at === 'win') return vitrine(win.book, win.decor, { night: true, cat: true });
    const till = `<g filter="url(#pc)" stroke="${INK}" stroke-width="2.200" stroke-linejoin="round"><path d="M196 290l8-44h96l8 44z" fill="#a8574a"/><rect x="196" y="282" width="112" height="14" fill="#8a4438"/><path d="M218 246v-24h64v24z" fill="#c9694f"/><rect x="224" y="226" width="52" height="14" fill="#f3efe0"/><path d="M214 258h8M230 258h8M246 258h8M262 258h8M278 258h8M212 270h8M229 270h8M246 270h8M263 270h8M280 270h8" stroke="#f3d796" stroke-width="6"/></g>`;
    const steps = `<g filter="url(#pc)" stroke="${INK}" stroke-width="2.200"><path d="M196 330l26-190M316 330l-26-190" stroke="${WL}" stroke-width="9"/><path d="M218 176h76v9h-76zM212 220h88v9h-88zM204 268h104v10H204z" fill="${WL}"/></g>`;
    const st = b => `<g filter="url(#pc)" stroke="${INK}" stroke-width="2.200" stroke-linejoin="round">${b}</g>`;
    const place = {
      till: () => counter + till + cat(252, 224, .62), step: () => steps + cat(256, 220, .6), sill: () => counter + cat(82, 197, .56), shelf: () => counter + cat(290, 137, .5),
      box: () => counter + st('<path d="M188 290v-52h118v52z" fill="#b98a55"/>') + cat(246, 262, .66) + st('<path d="M188 290v-38h118v38z" fill="#c9a06a"/><path d="M188 252l-20-14M306 252l20-14" stroke="#a87443" stroke-width="7"/>'),
      chair: () => st(`<path d="M190 330V150M300 330V150M190 164h110M190 186h110" fill="none" stroke="${BLU}" stroke-width="11"/><path d="M178 252h134v15H178z" fill="${BLU}"/><path d="M186 252q58-20 118 0z" fill="${RED}"/>`) + cat(245, 248, .66)
    }[at] || (() => counter + cat(200, 290, .7));
    return `<svg class="pic" viewBox="0 0 390 320" preserveAspectRatio="xMidYMax slice" aria-hidden="true">${room(true)}${lamp(364, 290, .62)}${place()}${TEX}</svg>`;
  }

  /* ---------- τελευταία εικόνα: το μαγαζί με τους τρεις ---------- */
  function together(who) {
    const l = who || ['antonis', 'renia', 'markos'], n = l.length, k = n > 3 ? .6 : n > 1 ? .7 : .95, step = 390 / n;
    const one = (w, i) => `<g transform="translate(${step * (i + .5)} 290) scale(${ w === 'ilias' ? k * 1.05 : k}) translate(-205 -290)" filter="url(#pc)" stroke="${INK}" stroke-width="2.600" stroke-linejoin="round" stroke-linecap="round">${body(w, 9)}</g>`;
    return `<svg class="pic" viewBox="0 0 390 320" preserveAspectRatio="xMidYMax slice" aria-hidden="true">${room(true)}${lamp(n === 1 ? 364 : 195, 290, .7)}${l.map(one).join('')}${counter}${n === 1 ? cat(60, 290, .5) : cat(195, 292, .4)}${TEX}</svg>`;
  }
  const empty = () => `<svg class="pic" viewBox="0 0 390 320" preserveAspectRatio="xMidYMax slice" aria-hidden="true">${room()}${lamp(330, 290, .8)}${counter}${cat(200, 290, .85)}${TEX}</svg>`;

  /* ---------- αρχική οθόνη, όπως στο σχέδιο ---------- */
  const title = () => `<svg class="bg" viewBox="0 0 390 620" preserveAspectRatio="xMidYMin slice" aria-hidden="true">
<g filter="url(#wc)"><rect x="-120" y="-20" width="630" height="660" fill="${G}"/><path d="M-20 0H410M-20 14H20V600" stroke="#3f7059" stroke-width="12" fill="none"/></g>
<svg x="30" y="30" width="330" height="340" viewBox="30 30 330 340">${street(30, 30, 330, 340)}${umbrella}</svg>
<g filter="url(#pc)" fill="none"><rect x="26" y="26" width="338" height="348" stroke="#7a4f2c" stroke-width="13"/><rect x="33" y="33" width="324" height="334" stroke="${WL}" stroke-width="3"/></g><circle cx="330" cy="440" r="140" fill="url(#lamp)"/>
<g filter="url(#wc)"><rect x="-120" y="368" width="630" height="24" fill="${WL}"/><rect x="-120" y="388" width="630" height="250" fill="${GD}"/></g>
<g filter="url(#pc)" stroke="${INK}" stroke-width="2.200" stroke-linejoin="round"><rect x="-120" y="560" width="630" height="70" fill="${WOOD}"/>
<rect x="64" y="532" width="200" height="29" rx="3" fill="${RED}"/><rect x="78" y="504" width="178" height="28" rx="3" fill="${HON}"/><rect x="56" y="478" width="196" height="26" rx="3" fill="${BLU}"/><rect x="84" y="455" width="156" height="23" rx="3" fill="${CRM}"/>
<path d="M84 532v29M94 532v29M236 532v29M98 504v28M238 504v28M76 478v26M86 478v26M226 478v26M100 455v23M224 455v23" fill="none"/><path d="M130 546h72M136 518h72M118 491h76" fill="none" stroke="#fff3d6" stroke-width="3"/></g>${CAT}
<g filter="url(#pc)" stroke="${INK}" stroke-width="2.200" stroke-linejoin="round"><path d="M314 560v-104" stroke="${HON}" stroke-width="7"/><path d="M288 560q26-16 52 0z" fill="${HON}"/><path d="M278 456l16-52h42l16 52z" fill="#ffe3a3"/>
<path d="M16 560l6-104h27l-4 104z" fill="${RED}"/><path d="M-6 560v-122h24v122z" fill="${HON}"/><path d="M-2 458h16M-2 466h16M24 482h20" fill="none"/><path d="M352 560q-7-34 0-38h34v38z" fill="#f7ecd4"/><path d="M360 512q-6-9 0-16t0-15M374 512q-6-9 0-16t0-15" fill="none" stroke="#f7ecd4" stroke-width="2"/></g><rect x="-120" y="-10" width="630" height="640" filter="url(#tex)"/></svg>`;

  const spot = (w, k, key) => SPOT[w] ? SPOT[w][key] : ART2.spot(w, k, key);
  return { cover, catSvg, shop, vitrine, night, together, empty, title, spot, covers: Object.keys(C), set season(v) { season = v; }, get season() { return season; } };
})();
