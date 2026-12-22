// Prime Time: πρόσωπα, πλατό, λογότυπα. Όλα σχεδιασμένα εδώ, χωρίς εικόνες.
const SKIN = { 1: ['#f3bf9c', '#d79a76'], 2: ['#e6ab84', '#c5845d'], 3: ['#d2966c', '#ad7049'] };
const circ = a => a.map(([x, y, r]) => `M${x - r} ${y}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0z`).join('');
const FACE_FRONT = 'M151 112c-8-46 8-72 48-72 34 0 46 34 40 70-4-22-14-36-30-44-14 22-38 26-52 28-3 6-5 12-6 18z';
const HAIR = {
  big: ['M136 176c-22-22-18-60-10-92 8-36 34-60 69-60s61 24 69 60c8 32 12 70-10 92-30 12-88 12-118 0z', 'M152 104c-4-42 14-66 44-66s46 24 42 66c-6-18-14-30-26-36-14 12-38 10-50 12-6 6-8 14-10 24z'],
  curl: [circ([[195, 48, 32], [160, 56, 28], [230, 56, 28], [138, 84, 27], [252, 84, 27], [132, 116, 27], [258, 116, 27], [140, 146, 24], [250, 146, 24]]), 'M154 104c-6-34 6-58 41-60 35 2 47 26 41 60-3-14-8-22-16-27-10 6-20 2-26-3-8 6-20 6-26 3-8 6-12 14-14 27z'],
  bob: ['M146 140c-8-20-10-44-4-62 8-28 28-44 53-44s45 16 53 44c6 18 4 42-4 62z', 'M150 104c-4-44 14-66 45-66s49 22 45 66l-8-22h-74z'],
  straight: ['M150 210c-18-30-18-86-10-120 8-34 26-54 55-54s47 20 55 54c8 34 8 90-10 120-30 6-60 6-90 0z', 'M150 128c-8-50 6-88 45-88s53 38 45 88c-6-28-18-52-43-74-28 20-41 46-47 74z'],
  wave: ['M146 172c-18-22-14-52-8-80 8-34 28-52 57-52s49 18 57 52c6 28 10 58-8 80-16 10-82 10-98 0z', FACE_FRONT],
  puff: ['M140 128c-20-8-22-34-10-48-2-26 22-48 65-48s67 22 65 48c12 14 10 40-10 48z', 'M150 106c-6-38 10-62 45-62s51 24 45 62c-6-16-12-28-24-34-16 8-32 8-46 2-10 6-16 18-20 32z'],
  bun: [circ([[195, 30, 22]]) + 'M152 112c-10-44 8-74 43-74s53 30 43 74z', 'M152 104c-6-40 12-62 43-62s49 22 43 62c-6-20-20-34-43-34s-37 14-43 34z'],
  side: ['M152 106c-6-40 12-68 43-68s49 28 43 68z', 'M151 102c-8-44 14-66 46-66s48 22 42 66c-4-10-6-18-8-26-20-2-40-4-58-14-10 10-18 22-22 40z'],
  slick: ['M152 106c-6-40 12-66 43-66s49 26 43 66z', 'M152 98c-4-40 14-58 43-58s47 18 43 58c-6-16-16-26-43-28-27 2-37 12-43 28z'],
  short: ['M153 104c-6-38 12-62 42-62s48 24 42 62z', 'M153 96c-4-36 14-54 42-54s46 18 42 54l-8-16c-22-6-46-6-68 0z'],
  curt: ['M152 108c-10-42 8-70 43-70s53 28 43 70z', 'M151 104c-10-46 12-68 46-68s50 26 42 66l-7-20c-8 2-16 0-24-8-6 10-24 14-34 8-8 4-18 10-23 22z'],
  long: ['M148 176c-14-26-14-62-8-90 8-32 26-50 55-50s47 18 55 50c6 28 6 64-8 90l-14-10h-66z', 'M151 114c-8-46 6-74 44-74s52 28 44 74c-4-24-16-42-44-56-28 14-40 32-44 56z'],
  curlm: [circ([[195, 50, 24], [170, 56, 20], [220, 56, 20], [158, 76, 16], [232, 76, 16]]), 'M155 94c-4-30 8-48 40-48s44 18 40 48c-6-10-12-16-20-18-8 4-14 2-20-2-8 5-14 5-20 2-10 3-16 9-20 18z'],
  bald: ['M153 112c-6-10-6-22-2-30h88c4 8 4 20-2 30z', '']
};
function bust(look) {
  const [sk, sh] = SKIN[look.s], [hb, hf] = HAIR[look.h], br = look.h === 'bun' && look.old ? '#8b8580' : look.hc === '#e6c27a' || look.hc === '#d9b26a' ? '#8a5a2c' : look.hc;
  let o = `<path d="${hb}" fill="${look.hc}"></path><path d="M104 300c0-96 32-130 91-130s91 34 91 130z" fill="${look.c}"></path><path d="M195 170c40 0 66 16 80 50-20 20-30 50-34 80h-46z" opacity=".13"></path>`;
  o += look.o ? `<path d="M172 168h46l-23 34z" fill="${sk}"></path>` : `<path d="M168 170h54l-27 66z" fill="${look.c === '#ffffff' ? '#ffd9e6' : '#ffffff'}"></path>`;
  o += `<path d="M178 138h34v34q-17 18-34 0z" fill="${sh}"></path>`;
  if (look.t) o += `<path d="M189 184h12l7 52-13 14-13-14z" fill="${look.t}"></path>`;
  o += `<path d="M155 98c0-36 16-52 40-52s40 16 40 52c0 34-20 58-40 58s-40-24-40-58z" fill="${sk}"></path>`;
  if (look.b) o += `<path d="M156 108c4 34 20 50 39 50s35-16 39-50c-6 12-12 16-20 16h-38c-8 0-14-4-20-16z" fill="${look.hc}"></path>`;
  if (look.old) o += `<path d="M166 124q5 6 4 13M224 124q-5 6-4 13" fill="none" stroke="${sh}" stroke-width="2.5" stroke-linecap="round"></path>`;
  if (hf) o += `<path d="${hf}" fill="${look.hc}"></path>`;
  o += `<path d="M170 91q8-6 17-1M203 90q9-5 17 1" fill="none" stroke="${br}" stroke-width="4" stroke-linecap="round"></path><ellipse cx="179" cy="103" rx="7" ry="5" fill="#fff"></ellipse><ellipse cx="211" cy="103" rx="7" ry="5" fill="#fff"></ellipse><circle cx="180" cy="103" r="4" fill="#2c1310"></circle><circle cx="212" cy="103" r="4" fill="#2c1310"></circle><path d="M196 106l-4 15h8" fill="none" stroke="${sh}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"></path>`;
  o += `<path d="M180 131h30q-3 12-15 12t-15-12z" fill="#fff" stroke="${look.e ? '#b0303f' : '#9a4a3a'}" stroke-width="3" stroke-linejoin="round"></path>`;
  if (look.m) o += `<path d="M195 122c-8-2-20 0-24 9 8 2 16 1 24-3 8 4 16 5 24 3-4-9-16-11-24-9z" fill="${look.hc}"></path>`;
  if (look.g) o += `<path d="M167 95h24v14a8 8 0 0 1-8 7h-8a8 8 0 0 1-8-7zM199 95h24v14a8 8 0 0 1-8 7h-8a8 8 0 0 1-8-7zM191 100h8" fill="none" stroke="#1c1442" stroke-width="3"></path>`;
  if (look.e) o += `<circle cx="154" cy="122" r="6.500" fill="${look.e}" stroke="#1c1442" stroke-opacity=".25"></circle><circle cx="236" cy="122" r="6.500" fill="${look.e}" stroke="#1c1442" stroke-opacity=".25"></circle>`;
  return o;
}
const portrait = (p, bg = '#5fd3c6') => `<svg viewBox="100 8 190 190" role="img" aria-label="${p.name}"><rect x="100" y="8" width="190" height="190" fill="${bg}"></rect><circle cx="240" cy="60" r="46" fill="#fff" opacity=".22"></circle>${bust(p.look)}</svg>`;

// Εικόνες ανά είδος, για προγράμματα χωρίς πρόσωπο
const PIC = {
  for: '<rect width="390" height="294" fill="#ff8a3c"/><circle cx="270" cy="120" r="66" fill="#ffd9a0"/><path d="M0 210h390v84H0z" fill="#7a2fc0"/><path d="M20 210V120h46v90zM74 210V84h40v126zM122 210v-70h52v70zM300 210v-94h40v94z" fill="#1c1442"/><path d="M34 134h8v10h-8zM50 134h8v10h-8zM34 156h8v10h-8zM86 100h8v10h-8zM98 100h8v10h-8zM86 126h8v10h-8zM136 154h8v10h-8zM154 154h8v10h-8zM312 132h8v10h-8z" fill="#ffd9a0"/><path d="M118 262l22-30h92l34 30h34v18H92v-18z" fill="#d11e5c"/><path d="M148 238h34v22h-50zM190 238h38l22 22h-60z" fill="#bfe9ee"/><circle cx="136" cy="280" r="15" fill="#1c1442"/><circle cx="262" cy="280" r="15" fill="#1c1442"/>',
  mov: '<rect width="390" height="294" fill="#7a2fc0"/><path d="M0 0h70v294H0zM320 0h70v294h-70z" fill="#d11e5c"/><path d="M20 0h16v294H20zM350 0h16v294h-16z" fill="#a5134a"/><path d="M110 120h176v120H110z" fill="#1c1442"/><path d="M106 84l172-30 8 40-172 30z" fill="#fff"/><path d="M128 80l26-5 16 40-26 5zM182 71l26-5 16 40-26 5zM236 61l26-5 14 38-22 4z" fill="#1c1442"/><path d="M178 152l52 28-52 28z" fill="#5fe0d2"/>',
  kids: '<rect width="390" height="294" fill="#5fd3c6"/><circle cx="70" cy="60" r="34" fill="#ffd9a0"/><path d="M0 220q100-60 200 0t190-10v84H0z" fill="#2f7d3a"/><path d="M150 230c-20-60 0-110 46-110s66 50 46 110z" fill="#ff7fa8"/><circle cx="178" cy="160" r="14" fill="#fff"/><circle cx="214" cy="160" r="14" fill="#fff"/><circle cx="181" cy="162" r="6" fill="#1c1442"/><circle cx="211" cy="162" r="6" fill="#1c1442"/><path d="M176 192q20 20 40 0z" fill="#1c1442"/><path d="M168 126l-10-28 26 16zM222 126l10-28-26 16z" fill="#d11e5c"/><path d="M300 150a26 32 0 1 1 1 0zM300 150v80" fill="#3550e6" stroke="#1c1442" stroke-width="3"/>',
  cheap: '<rect width="390" height="294" fill="#8f86c9"/><path d="M0 200h390v94H0z" fill="#1c1442"/><path d="M96 70h190v130H96z" fill="#e6dac3"/><path d="M112 84h128v100H112z" fill="#5f6b8c"/><path d="M112 100h128M112 124h128M112 148h128M112 170h128" stroke="#fff" stroke-width="5" opacity=".5"/><circle cx="263" cy="104" r="11" fill="#1c1442"/><circle cx="263" cy="136" r="11" fill="#1c1442"/><path d="M150 70l-34-44M210 70l40-50" stroke="#1c1442" stroke-width="6"/>'
};
const memphis = a => `<rect width="390" height="294" fill="${a[0]}"/><path d="M0 0h170L60 252H0z" fill="${a[1]}"/><circle cx="318" cy="86" r="62" fill="${a[2]}"/><circle cx="318" cy="86" r="34" fill="${a[0]}"/><path d="M296 214l46-66 46 66z" fill="${a[3]}"/><path d="M18 206l16-20 16 20 16-20 16 20 16-20" fill="none" stroke="#fff" stroke-width="7" stroke-linejoin="round"/><path d="M30 40h30v30H30z" fill="${a[3]}" transform="rotate(18 45 55)"/><path d="M0 252h390v42H0z" fill="#1c1442"/>` + [252, 266, 280].map((y, j) => { let o = ''; for (let x = j % 2 ? 30 : 0; x < 390; x += 60) o += `<path d="M${x} ${y}h30v14h-30z" fill="#fff"/>`; return o; }).join('');
const SETS = { news: ['#3550e6', '#1c1442', '#5fe0d2', '#d11e5c'], info: ['#3550e6', '#12a5a0', '#ffd9a0', '#1c1442'], mag: ['#ff8a3c', '#ff7fa8', '#5fd3c6', '#7a2fc0'], game: ['#12a5a0', '#ff5c8f', '#ff8a3c', '#2a3fd0'], ser: ['#7a2fc0', '#ff5c8f', '#ff8a3c', '#1c1442'], soap: ['#ff7fa8', '#7a2fc0', '#ffd9a0', '#d11e5c'], show: ['#d11e5c', '#ff8a3c', '#5fe0d2', '#1c1442'], talk: ['#12817d', '#2a3fd0', '#ff8a3c', '#d11e5c'], sport: ['#2f7d3a', '#12a5a0', '#ffffff', '#2a3fd0'] };
// Πλατό ανά εποχή
const glossy = a => `<defs><linearGradient id="gA" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a[0]}"/><stop offset="1" stop-color="#bfe6fb"/></linearGradient><linearGradient id="gB"><stop offset="0" stop-color="${a[2]}"/><stop offset="1" stop-color="#ffd9a0"/></linearGradient></defs><rect width="390" height="294" fill="url(#gA)"/><path d="M-20 170C80 60 250 40 420 110v34C260 80 100 100-20 220z" fill="url(#gB)"/><path d="M-20 210C90 110 260 100 420 170v12C260 130 100 140-20 240z" fill="#fff" opacity=".75"/><path d="M25 26h80a7 7 0 0 1 7 7v46a7 7 0 0 1-7 7H25a7 7 0 0 1-7-7V33a7 7 0 0 1 7-7zM285 26h80a7 7 0 0 1 7 7v46a7 7 0 0 1-7 7h-80a7 7 0 0 1-7-7V33a7 7 0 0 1 7-7z" fill="#e8f0f6"/><path d="M25 33h80v46H25zM285 33h80v46h-80z" fill="${a[3]}"/><circle cx="65" cy="56" r="14" fill="${a[1]}"/><path d="M296 72l18-24 14 16 12-10 16 18z" fill="${a[1]}"/>`;
const flat = a => `<rect width="390" height="294" fill="#eef0f2"/><path d="M0 120h44v74H0zM44 86h34v108H44zM78 136h40v58H78zM270 110h40v84h-40zM310 138h34v56h-34zM344 80h46v114h-46z" fill="${a[0]}" opacity=".3"/><path d="M0 194h390v100H0z" fill="${a[0]}"/><path d="M0 194h390v7H0z" fill="#fff"/>`;
const led = a => `<defs><linearGradient id="gC" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a[3]}"/><stop offset="1" stop-color="${a[0]}"/></linearGradient></defs><rect width="390" height="294" fill="url(#gC)"/><circle cx="296" cy="86" r="50" fill="${a[2]}" opacity=".9"/><path d="M0 190l70-70 60 50 80-90 90 100 50-40 40 30v124H0z" fill="${a[1]}" opacity=".45"/><path d="M0 240l90-50 90 50 110-60 100 50v64H0z" fill="#0c1210" opacity=".45"/>`;
const backdrop = (e, a) => [memphis, glossy, flat, led][e](a);
const wrapT = (e, t, s2, wide) => e === 0 ? `<path d="M22 226h${wide}l-14 46H8z" fill="#fff"/><path d="M8 272h${wide}l-3 9H5z" fill="var(--ch)"/><text x="28" y="248" class="svgh" font-size="24" fill="#1c1442">${t}</text><text x="24" y="265" font-size="14" font-weight="600" fill="#1c1442">${s2}</text>`
  : e === 1 ? `<path d="M34 230h${wide - 10}a22 22 0 0 1 0 46H34a22 22 0 0 1 0-46z" fill="#f4f8fb"/><path d="M34 253h${wide - 10}a22 22 0 0 1-8 21H42a22 22 0 0 1-8-21z" fill="#cfdeea"/><circle cx="35" cy="253" r="17" fill="var(--ch)"/><path d="M35 243v11l7 5" fill="none" stroke="#fff" stroke-width="3.500" stroke-linecap="round"/><text x="60" y="250" font-size="16" font-weight="700" fill="#0b3558">${t}</text><text x="60" y="268" font-size="13" fill="#0b3558">${s2}</text>`
  : e === 2 ? `<path d="M0 232h${wide + 10}v42H0z" fill="#fff"/><path d="M0 232h9v42H0z" fill="#23262b"/><text x="20" y="250" font-size="16" font-weight="700" fill="#23262b">${t}</text><text x="20" y="267" font-size="13" fill="#23262b">${s2}</text><path d="M338 14h40v22h-40z" fill="#23262b"/><text x="347" y="30" font-size="14" font-weight="700" fill="#fff">HD</text>`
  : `<defs><linearGradient id="gF" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0c1210" stop-opacity="0"/><stop offset="1" stop-color="#0c1210"/></linearGradient></defs><path d="M0 170h390v124H0z" fill="url(#gF)"/><text x="16" y="258" font-size="25" font-weight="700" fill="#fff"${t.length > 24 ? ' textLength="355" lengthAdjust="spacingAndGlyphs"' : ''}>${t}</text><text x="16" y="279" font-size="14" fill="#dfeae5">${s2}</text>`;
// Η σκηνή που παίζει τώρα στην τηλεόραση
function scene(p, sub) {
  const e = S ? S.era : 0, h = H[p.host], s2 = sub || (h ? h.name : GEN[p.g].n), k = e === 0 ? 11.5 : 9.4, wide = Math.min(335, Math.max(60 + p.t.length * k, 46 + s2.length * 7.8));
  return `<svg viewBox="0 0 390 294" role="img" aria-label="${p.t}">${h ? backdrop(e, SETS[p.g] || SETS.mag) + bust(h.look) : PIC[p.g] || PIC.cheap}${wrapT(e, p.t, s2, wide)}</svg>`;
}
SETS.rea = ['#12817d', '#ff8a3c', '#ff7fa8', '#1c1442']; SETS.kids = ['#12a5a0', '#ffd9a0', '#ff8a3c', '#2f7d3a'];
const GLY = [c => '<circle cx="28" cy="28" r="22" fill="' + c + '"/>', c => `<path d="M8 8h40v40H8z" fill="${c}"/>`, c => `<path d="M4 48L28 6l24 42z" fill="${c}"/>`, c => `<path d="M28 4l8 17 19 2-14 13 4 19-17-10-17 10 4-19L1 23l19-2z" fill="${c}"/>`, c => `<path d="M28 6a22 22 0 1 0 0 44 22 22 0 0 0 0-44zm0 12a10 10 0 1 1 0 20 10 10 0 0 1 0-20z" fill="${c}"/>`, c => `<path d="M4 34q12-26 24 0t24 0" fill="none" stroke="${c}" stroke-width="11"/>`];
const LOGOS = [0, 1, 2, 3, 4, 5], OLDG = ['#ff8fb0', '#5fe0d2', '#ff8a3c', '#ffd9a0', '#ff8fb0', '#5fe0d2'];
function logo(n, c, name, e) {
  e = e == null ? (S ? S.era : 0) : e; const fit = (l, w) => name.length > l ? ` textLength="${w}" lengthAdjust="spacingAndGlyphs"` : '';
  const b = e === 0 ? `${GLY[n](OLDG[n])}<path d="M48 13h152l-10 38H38z" fill="#1c1442"/><path d="M44 9h152l-10 38H34z" fill="${c}"/><text x="58" y="38" class="svgh" font-size="30" fill="#fff"${fit(9, 122)}>${name}</text>`
    : e === 1 ? `<g>${GLY[n](c)}</g><path d="M9 26a19 15 0 0 1 38 0q-19 9-38 0z" fill="#fff" opacity=".45"/><text x="62" y="39" font-size="29" font-weight="700" fill="#fff"${fit(8, 138)}>${name}</text>`
    : e === 2 ? `<path d="M0 6h204v46H0z" fill="${c}"/><g transform="translate(9 11) scale(.64)">${GLY[n]('#fff')}</g><text x="54" y="39" font-size="26" font-weight="700" fill="#fff"${fit(9, 140)}>${name}</text>`
    : `<g transform="translate(2 10) scale(.66)">${GLY[n](c === '#1c1442' ? '#8ce0a8' : c)}</g><text x="48" y="39" font-size="29" font-weight="700" fill="#fff"${fit(9, 150)}>${name}</text>`;
  return `<svg viewBox="0 0 204 58" role="img" aria-label="${name}">${b}</svg>`;
}
const STELIOS = '<svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="24" fill="#c9b6f2"/><path d="M8 42c1-10 7-14 16-14s15 4 16 14a24 24 0 0 1-32 0z" fill="#2b7f80"/><ellipse cx="24" cy="20" rx="9" ry="11" fill="#e8ab86"/><path d="M14 19c0-9 4-13 10-13s11 4 10 13c-3-5-6-7-10-7s-7 2-10 7z" fill="#26151b"/><path d="M17 17h6v5h-6zM25 17h6v5h-6zM23 19h2" fill="none" stroke="#26151b" stroke-width="1.600"/><path d="M20 26q4 3 8 0" fill="none" stroke="#9a4a3a" stroke-width="1.600"/></svg>';
