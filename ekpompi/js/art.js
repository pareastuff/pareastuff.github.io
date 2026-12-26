/* Εικόνες: ουρανός και καιρός κάθε νύχτας, ενθύμια, και μία εικόνα για κάθε τέλος. Όλα SVG, γραμμένα στο χέρι. */
window.ART = (function () {
  const K = '#0d081b';
  /* ---------- καιρός ---------- */
  // [ουρανός πάνω, ουρανός κάτω, καιρός]
  const SKY = { 1: ['#1b1238', '#1d5461', 'clear'], 2: ['#14143a', '#1c4a66', 'rain'], 3: ['#2a1f45', '#3f6470', 'fog'], 4: ['#170d3a', '#4a2a68', 'stars'], 5: ['#101a40', '#28688a', 'full'], 6: ['#25123d', '#7a3560', 'wind'], 7: ['#1a2046', '#5a6f96', 'snow'], 8: ['#0f1532', '#24555e', 'rain'], 9: ['#1c1040', '#7b3a6c', 'stars'], 10: ['#2b1c55', '#8a4f7c', 'clear'] };
  let s = 7; const r = () => (s = s * 16807 % 2147483647) / 2147483647;
  const many = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');
  const rain = many(34, () => { const x = r() * 420 - 10, y = r() * 230; return `M${x.toFixed(0)} ${y.toFixed(0)}l-5 20`; });
  const flakes = many(38, () => `<circle cx="${(r() * 400).toFixed(0)}" cy="${(r() * 230).toFixed(0)}" r="${(1 + r() * 1.8).toFixed(1)}"/>`);
  const stars = many(34, i => `<circle cx="${(r() * 390).toFixed(0)}" cy="${(205 + r() * 105).toFixed(0)}" r="${(.7 + r() * 1.3).toFixed(1)}"${i % 4 ? '' : ' class="tw"'}/>`);
  const cloud = (x, y, k, o) => `<path transform="translate(${x} ${y}) scale(${k})" d="M0 22q-2-16 15-16 6-16 24-10 12-10 24 2 20-2 20 14 12 0 10 10z" fill="#cbbdf0" opacity="${o}"/>`;
  function weather(n, behind) {
    const w = SKY[n][2];
    if (behind) {
      if (w === 'stars') return `<g fill="#fff3d6">${stars}</g>` + (n === 9 ? '' : '<path d="M52 226l44 16" stroke="#fff3d6" stroke-width="1.6" stroke-linecap="round" class="shoot"/>');
      if (w === 'wind') return `<g class="drift">${cloud(40, 250, 1, .32)}${cloud(190, 232, .8, .24)}${cloud(300, 262, 1.1, .3)}</g>`;
      if (w === 'snow') return cloud(20, 226, 1.3, .16) + cloud(230, 220, 1.5, .16);
      if (w === 'full') return `<g fill="#fff3d6" opacity=".7">${stars}</g>`;
      return '';
    }
    if (w === 'rain') return `<g class="fall"><g stroke="#a9e6ef" stroke-width="1.6" stroke-linecap="round" opacity=".7"><path transform="translate(0 0)" d="${rain}"/><path transform="translate(0 230)" d="${rain}"/></g></g>`;
    if (w === 'snow') return `<g class="fall slow" fill="#fff" opacity=".85"><g>${flakes}</g><g transform="translate(0 230)">${flakes}</g></g>`;
    if (w === 'fog') return '<g class="drift" fill="#d8d3ec"><rect x="-60" y="296" width="300" height="24" rx="12" opacity=".2"/><rect x="120" y="326" width="340" height="30" rx="15" opacity=".24"/><rect x="-30" y="360" width="260" height="34" rx="17" opacity=".2"/><rect x="190" y="392" width="260" height="26" rx="13" opacity=".22"/></g>';
    return '';
  }
  function moon(n) {
    const w = SKY[n][2];
    if (w === 'rain' || w === 'fog' || w === 'snow') return '';
    if (w === 'full') return '<g transform="translate(317 292) scale(.68)"><circle r="34" fill="#ffe9c4" opacity=".16"/><circle r="22" fill="#ffe9c4"/><g fill="#e6cda2"><circle cx="-7" cy="-6" r="5"/><circle cx="7" cy="5" r="4"/><circle cx="4" cy="-11" r="2.5"/></g></g>';
    return null;
  }
  /* ---------- ενθύμια, 24x24 ---------- */
  const st = `stroke="${K}" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"`;
  const IC = {
    lamp: `<path d="M12 3a7 7 0 0 1 4 12.500V18H8v-2.500A7 7 0 0 1 12 3z" fill="#ffcf73" ${st}/><path d="M9 21h6" ${st} fill="none"/>`,
    button: `<circle cx="12" cy="12" r="8.500" fill="#ff5468" ${st}/><g fill="${K}"><circle cx="9.500" cy="10" r="1.300"/><circle cx="14.500" cy="10" r="1.300"/><circle cx="9.500" cy="14.500" r="1.300"/><circle cx="14.500" cy="14.500" r="1.300"/></g>`,
    feather: `<path d="M5 20C5 10 11 4 20 3c0 9-5 14-13 14z" fill="#e2fffd" ${st}/><path d="M4 21L15 9" ${st} fill="none"/>`,
    cap: `<path d="M12 3l2 2 3-1 1 3 3 1-1 3 2 2-2 2 1 3-3 1-1 3-3-1-2 2-2-2-3 1-1-3-3-1 1-3-2-2 2-2-1-3 3-1 1-3 3 1z" fill="#ffcf73" ${st}/><circle cx="12" cy="13" r="4" fill="#d4213d"/>`,
    ring: `<circle cx="12" cy="12" r="9" fill="#d98a3d" ${st}/><circle cx="12" cy="12" r="3.500" fill="${K}"/><g fill="#ffe9c4"><circle cx="6" cy="10" r="1"/><circle cx="9" cy="5.500" r="1"/><circle cx="16" cy="6.500" r="1"/><circle cx="18.500" cy="13" r="1"/><circle cx="13" cy="18.500" r="1"/><circle cx="7" cy="16" r="1"/></g>`,
    heart: `<path d="M12 21C4 15 2 11 3 7.500 4.500 3 10 3 12 7.500 14 3 19.500 3 21 7.500 22 11 20 15 12 21z" fill="#ff3f56" ${st}/>`,
    key: `<circle cx="8" cy="8" r="5" fill="#ffcf73" ${st}/><circle cx="8" cy="8" r="1.600" fill="${K}"/><path d="M12 12l8 8M17 17l2.500-2.500M14.500 14.500L17 12" fill="none" stroke="${K}" stroke-width="4"/><path d="M12 12l8 8M17 17l2.500-2.500" fill="none" stroke="#ffcf73" stroke-width="2"/>`,
    paper: `<path d="M5 3h10l4 4v14H5z" fill="#ffe9c4" ${st}/><path d="M8 10h8M8 13.500h8M8 17h5" ${st} fill="none"/>`,
    tape: `<rect x="2" y="5" width="20" height="14" rx="2" fill="#8f4a8f" ${st}/><rect x="5" y="8" width="14" height="6" rx="3" fill="#ffe9c4"/><circle cx="8" cy="11" r="1.800" fill="${K}"/><circle cx="16" cy="11" r="1.800" fill="${K}"/>`,
    spool: `<path d="M6 3h12v3H6zM6 18h12v3H6z" fill="#d98a3d" ${st}/><path d="M8 6h8v12H8z" fill="#4f8fe0" ${st}/><path d="M8 9l8 2M8 12l8 2M8 15l8 2" stroke="#cfe2ff" stroke-width="1"/>`,
    cube: `<path d="M12 3l8 4.500v9L12 21l-8-4.500v-9z" fill="#fff" ${st}/><path d="M4 7.500l8 4.500 8-4.500M12 12v9" ${st} fill="none"/>`,
    umbrella: `<path d="M2 13a10 10 0 0 1 20 0q-2.500-2-5 0-2.500-2-5 0-2.500-2-5 0-2.500-2-5 0z" fill="#7fe3dd" ${st}/><path d="M12 12v7q0 2.500 3 2" ${st} fill="none"/>`,
    cup: `<path d="M4 7h13v8q0 5-6.500 5T4 15z" fill="#7fe3dd" ${st}/><path d="M17 9q5-1 4 3-1 3-4 3" ${st} fill="none"/>`,
    note: `<path d="M9 18V5l10-2v13" fill="none" stroke="${K}" stroke-width="4"/><path d="M9 18V5l10-2v13" fill="none" stroke="#ff8fc0" stroke-width="2"/><circle cx="6.500" cy="18" r="3.200" fill="#ff8fc0" ${st}/><circle cx="16.500" cy="16" r="3.200" fill="#ff8fc0" ${st}/>`,
    cork: `<path d="M7 4h10l1 16H6z" fill="#d9a56c" ${st}/><g fill="#8a5a30"><circle cx="10" cy="9" r="1"/><circle cx="14" cy="12" r="1"/><circle cx="10" cy="15" r="1"/></g>`,
    leaf: `<path d="M4 20C3 9 9 3 21 3c0 12-6 18-17 17z" fill="#5fd08a" ${st}/><path d="M4 20L15 9" ${st} fill="none"/>`,
    flower: `<path d="M12 13v9" stroke="#2f8f5b" stroke-width="2.400"/><g fill="#ff8fc0" ${st}><circle cx="12" cy="5" r="3.200"/><circle cx="7.500" cy="8" r="3.200"/><circle cx="16.500" cy="8" r="3.200"/><circle cx="9.200" cy="12.500" r="3.200"/><circle cx="14.800" cy="12.500" r="3.200"/></g><circle cx="12" cy="9" r="2.400" fill="#ffcf73"/>`,
    pawn: `<path d="M9 11h6l2 8H7z" fill="#f3ecff" ${st}/><circle cx="12" cy="7" r="4" fill="#f3ecff" ${st}/><path d="M5 21h14v-2.500H5z" fill="#f3ecff" ${st}/>`,
    star: `<path d="M12 2l3 7 7 .600-5.300 4.700L18.500 22 12 18l-6.500 4 1.800-7.700L2 9.600 9 9z" fill="#ffcf73" ${st}/>`,
    glasses: `<circle cx="6.500" cy="13" r="4.200" fill="#cdeceb" ${st}/><circle cx="17.500" cy="13" r="4.200" fill="#cdeceb" ${st}/><path d="M10.500 12q1.500-1.500 3 0M2.500 11L5 6M21.500 11L19 6" ${st} fill="none"/>`,
    pin: `<path d="M12 22C5 14 4 12 4 9a8 8 0 0 1 16 0c0 3-1 5-8 13z" fill="#ff5468" ${st}/><circle cx="12" cy="9" r="3" fill="#fff"/>`,
    letter: `<rect x="2" y="5" width="20" height="14" rx="1.500" fill="#ffe9c4" ${st}/><path d="M2.500 6l9.500 7 9.500-7" ${st} fill="none"/><circle cx="12" cy="13" r="2.200" fill="#d4213d"/>`,
    peg: `<path d="M8 2h3v20H8zM13 2h3v20h-3z" fill="#d9a56c" ${st}/><path d="M7 9h10" stroke="#8a93a8" stroke-width="2.400"/>`,
    orange: `<circle cx="12" cy="14" r="8" fill="#ff9d3d" ${st}/><path d="M12 6Q8 1 6 4q1 3 6 2 5 1 6-2-2-3-6 2z" fill="#ff5468" ${st}/>`,
    milk: `<path d="M7 9l2-5h6l2 5v12H7z" fill="#fff" ${st}/><path d="M7 13h10v5H7z" fill="#4f8fe0"/>`,
    spoon: `<ellipse cx="7.500" cy="7.500" rx="4" ry="5" transform="rotate(-45 7.500 7.500)" fill="#d9a56c" ${st}/><path d="M10.500 10.500L21 21" stroke="${K}" stroke-width="4.400" stroke-linecap="round"/><path d="M10.500 10.500L21 21" stroke="#d9a56c" stroke-width="2.200" stroke-linecap="round"/>`,
    candle: `<path d="M9 10h6v11H9z" fill="#ffe3f0" ${st}/><path d="M12 9q-3.500-3 0-7 3.500 4 0 7z" fill="#ffcf73" ${st}/>`,
    clock: `<circle cx="12" cy="12" r="9" fill="#fff" ${st}/><path d="M12 7v5l3.500 2" ${st} fill="none"/>`,
    sock: `<path d="M8 2h7v11l5 4q2 5-4 5-3 0-8-6z" fill="#ff8fc0" ${st}/><path d="M8 5h7" stroke="#fff" stroke-width="2"/>`,
    fish: `<path d="M3 12q7-8 14 0-7 8-14 0z" fill="#ff9d3d" ${st}/><path d="M16 12l6-5v10z" fill="#ff9d3d" ${st}/><circle cx="7" cy="11" r="1.200" fill="${K}"/>`,
    ribbon: `<path d="M12 9L4 4v10zM12 9l8-5v10z" fill="#ff8fc0" ${st}/><path d="M11 11l-4 10M13 11l4 10" stroke="#ff8fc0" stroke-width="2.600"/><circle cx="12" cy="9" r="2.400" fill="#ff5fa5" ${st}/>`,
    boat: `<path d="M2 15h20l-4 6H6z" fill="#7fe3dd" ${st}/><path d="M12 2l7 11H5z" fill="#fff" ${st}/>`,
    coin: `<circle cx="12" cy="12" r="9" fill="#ffcf73" ${st}/><circle cx="12" cy="12" r="5.500" fill="none" stroke="#b9802a" stroke-width="1.600"/>`,
    glass: `<path d="M6 3h12l-2 18H8z" fill="#cdeceb" ${st}/><path d="M7 10h10l-1 9H8.500z" fill="#ff9d3d" opacity=".8"/>`,
    fig: `<path d="M12 3q1 4 4 6 5 5 2 9-3 4-6 4t-6-4q-3-4 2-9 3-2 4-6z" fill="#7a4a9c" ${st}/><path d="M9 12q-2 3 0 7" stroke="#b48ad0" stroke-width="1.600" fill="none"/>`
  };
  const icon = (id, t) => `<svg viewBox="0 0 24 24" ${t ? `role="img" aria-label="${t}"` : 'aria-hidden="true"'}>${IC[id]}</svg>`;

  /* ---------- τα τέλη, 390x230 ---------- */
  const city = (a, b) => `<path d="M0 150h34v-22h40v40h32v-58h46v46h30v-20h44v50h34v-80h42v56h30v-22h58v90H0z" fill="${a}"/><path d="M0 184h52v-26h38v30h56v-36h48v30h62v-42h40v36h52v-18h42v72H0z" fill="${b}"/>`;
  const sky = (id, a, b) => `<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient><filter id="${id}g" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="7"/></filter></defs><rect width="390" height="230" fill="url(#${id})"/>`;
  const cup = (x, y, c) => `<g transform="translate(${x} ${y})"><path d="M0 0h34v16q0 14-17 14T0 16z" fill="${c}" stroke="${K}" stroke-width="3"/><path d="M34 5q12-2 9 8-2 6-10 6" fill="none" stroke="${K}" stroke-width="7"/><path d="M34 5q12-2 9 8-2 6-10 6" fill="none" stroke="${c}" stroke-width="3"/><path d="M10-8q-5-6 0-12t0-12M22-8q-5-6 0-12t0-12" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".55" class="steam"/></g>`;
  const briki = (x, y, k) => `<g transform="translate(${x} ${y}) scale(${k})"><path d="M52 14L112-6" stroke="${K}" stroke-width="13" stroke-linecap="round"/><path d="M52 14L112-6" stroke="#8a5a30" stroke-width="7" stroke-linecap="round"/><path d="M4 0h50l-6 16q14 26-2 40H12Q-4 42 10 16z" fill="#d98a3d" stroke="${K}" stroke-width="4" stroke-linejoin="round"/><path d="M4 0h50l-2 7H7z" fill="#5a2f1a"/><path d="M15 24q-5 12 1 24" stroke="#ffd9a0" stroke-width="4" stroke-linecap="round" fill="none"/></g>`;
  const END = {
    dipla: () => sky('e1', '#4a3a86', '#ff9d8a') + `<rect x="0" y="0" width="390" height="230" fill="#2a1c48"/><path d="M0 0h390v176H0z" fill="#3a2862"/><rect x="70" y="16" width="250" height="126" rx="4" fill="${K}"/><rect x="78" y="24" width="234" height="110" fill="url(#e1)"/><g transform="translate(78 24) scale(.6)"><path d="M0 130h34v-22h40v40h32v-58h46v46h30v-20h44v50h34v-80h42v56h30v-22h58v80H0z" fill="#6d4a78"/></g><rect x="190" y="24" width="8" height="110" fill="${K}"/><path d="M70 16q-14 60 4 126h26q-10-60 0-126zM320 16q14 60-4 126h-26q10-60 0-126z" fill="#ff8fc0" stroke="${K}" stroke-width="3"/><path d="M0 176h390v54H0z" fill="#8a5a30"/><path d="M0 176h390" stroke="${K}" stroke-width="4"/>${cup(118, 150, '#7fe3dd')}${cup(212, 150, '#ff8fc0')}${briki(300, 140, .7)}`,
    grammi: () => sky('e2', '#1b1238', '#8a4f7c') + city('#4a3568', '#120c24') + `<g fill="none" stroke-width="3" stroke-linecap="round" class="glow"><path d="M50 128Q110 20 128 110" stroke="#7fe3dd"/><path d="M128 110Q200 10 246 74" stroke="#ff8fc0"/><path d="M246 74Q300 10 348 120" stroke="#ffcf73"/><path d="M50 128Q150 60 300 128" stroke="#c79bff"/><path d="M90 176Q180 90 246 74" stroke="#ff5468"/><path d="M90 176Q230 120 348 120" stroke="#7fe3dd"/></g>${[[50, 128, '#7fe3dd'], [128, 110, '#ff8fc0'], [246, 74, '#ffcf73'], [348, 120, '#7fe3dd'], [90, 176, '#ff5468'], [300, 128, '#c79bff'], [196, 168, '#ffcf73'], [276, 178, '#ff8fc0'], [30, 190, '#ffcf73'], [350, 176, '#ff5468']].map(p => `<circle cx="${p[0]}" cy="${p[1]}" r="13" fill="${p[2]}" opacity=".3"/><rect x="${p[0] - 6}" y="${p[1] - 7}" width="12" height="14" fill="${p[2]}" stroke="${K}" stroke-width="2"/>`).join('')}`,
    siopi: () => sky('e3', '#170f2b', '#1d5461') + `<g transform="translate(195 88)"><circle r="66" fill="#7fe3dd" opacity=".16" filter="url(#e3g)"/><circle r="54" fill="#ffe9c4" stroke="${K}" stroke-width="7"/>${many(12, i => `<path d="M0-44V-37" transform="rotate(${i * 30})" stroke="${K}" stroke-width="${i % 3 ? 2 : 4}"/>`)}<path d="M0 0L18.500 18.500" stroke="${K}" stroke-width="7" stroke-linecap="round" transform="rotate(7)"/><path d="M0 0L-38-4" stroke="${K}" stroke-width="4" stroke-linecap="round"/><circle r="5" fill="#d4213d"/></g><path d="M0 190h390" stroke="#7fe3dd" stroke-width="10" opacity=".25" filter="url(#e3g)"/><path d="M0 184h160q18-9 35 0t35 0h160M0 198h390" stroke="#7fe3dd" stroke-width="4" fill="none"/>`,
    briki: () => sky('e4', '#2a1c48', '#7a3560') + `<ellipse cx="185" cy="150" rx="130" ry="80" fill="#ffcf73" opacity=".28" filter="url(#e4g)"/><path d="M0 196h390v34H0z" fill="#120c24"/><path d="M110 186h150v12H110z" fill="${K}"/><g class="flame"><path d="M150 186q-12-16 4-30 2 12 10 8 0-14 14-24 0 16 12 20 8-4 8-14 16 18 4 40z" fill="#ff7a3d"/><path d="M164 186q-4-12 8-20 6 10 14 6 8 4 2 14z" fill="#ffe28a"/></g>${briki(128, 48, 1.7)}<path d="M150 34q-12-10 0-20M180 34q-12-10 0-20" stroke="#fff" stroke-width="5" stroke-linecap="round" fill="none" opacity=".6" class="steam"/>${cup(300, 166, '#7fe3dd')}${cup(36, 166, '#ff8fc0')}`,
    sikose: () => sky('e5', '#6a58b8', '#ffc38a') + `<circle cx="195" cy="150" r="58" fill="#fff1c4"/><g stroke="#fff1c4" stroke-width="8" stroke-linecap="round" opacity=".6">${many(9, i => `<path d="M195 74V52" transform="rotate(${i * 22.5 - 90} 195 150)"/>`)}</g>${city('#8d5f8c', '#3a2454')}<g transform="translate(195 150)"><path d="M-46 62q0-40 20-46h52q20 6 20 46z" fill="#d4213d" stroke="${K}" stroke-width="5"/><circle cy="38" r="17" fill="#ffe9c4" stroke="${K}" stroke-width="4"/><circle cy="38" r="5" fill="${K}"/><g transform="rotate(-14 0 -24)"><path d="M-62-18q0-24 62-24t62 24v12H34v-10q-34-8-68 0v10h-28z" fill="#d4213d" stroke="${K}" stroke-width="5" stroke-linejoin="round"/></g><path d="M44 50q34-6 20-24t10-30" fill="none" stroke="${K}" stroke-width="5"/></g>`,
    sima: () => `<rect width="390" height="230" fill="#0a0714"/><rect y="180" width="390" height="50" fill="#120c24"/><g fill="#1b1430"><path d="M130 180q0-90 28-96h74q28 6 28 96z"/><path d="M120 120h16v60h-16zM254 120h16v60h-16z"/></g><rect x="152" y="24" width="86" height="28" rx="6" fill="#171029" stroke="#3a2f55" stroke-width="2"/><path d="M168 38h54" stroke="#3a2f55" stroke-width="5" stroke-dasharray="8 5"/><g transform="translate(316 160)"><rect x="-26" y="0" width="60" height="24" rx="4" fill="#221839"/><circle cx="4" cy="11" r="6" fill="#5a1a28"/></g><g transform="translate(60 152)"><path d="M0 0h52v28H0z" fill="#3b2d57"/><path d="M12 0q14-18 28 0" fill="none" stroke="#3b2d57" stroke-width="5"/></g>`
  };
  const ending = id => `<svg class="endart" viewBox="0 0 390 230" role="img" aria-label="${ENDINGS[id].t}">${END[id]()}</svg>`;
  return { SKY, weather, moon, icon, ending };
})();
