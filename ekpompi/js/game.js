/* Νυχτερινή Εκπομπή: μηχανή. Όλη η κατάσταση είναι στο S και σώζεται σε κάθε επιλογή. */
(function () {
  'use strict';
  const KEY = 'ekpompi:v1', OKEY = 'ekpompi:opts', NKEY = 'ekpompi:nights', EKEY = 'ekpompi:ends';
  const LAST = 10, HANGS = 5, MANY = 10, TRIES = 2; // πόσα «το έκλεισες» και πόσες συνδέσεις χρειάζονται για τα δύο ειδικά τέλη
  const $ = s => document.querySelector(s), app = $('#app'), dlg = $('#dlg');
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const EMO = { // χρώμα, πλάτος, συχνότητα, αγκάθια, ταχύτητα, όνομα
    ang: ['#ff5468', .95, 5, 1, 2.3, 'νεύρα'], sha: ['#ff8fc0', .38, 3, 0, 1, 'ντροπή'], joy: ['#ffcf73', .85, 3.6, .1, 1.9, 'κέφι'],
    sad: ['#7fb0ff', .5, 1.4, 0, .55, 'στενοχώρια'], fear: ['#c79bff', .6, 9, .45, 3, 'αγωνία'], calm: ['#7fe3dd', .5, 2, 0, .8, 'ηρεμία'], sil: ['#9d8bca', .05, 1, 0, .3, 'σιωπή']
  };
  const MC = { kefi: '#ffcf73', melo: '#7fb0ff', para: '#c79bff', eros: '#ff8fc0' }, LAMP = ['#ff3f56', '#ffcf73', '#7fe3dd'];

  const C = {}; Object.keys(NIGHTS).forEach(n => Object.keys(NIGHTS[n].callers).forEach(id => { C[id] = NIGHTS[n].callers[id]; C[id].night = +n; }));
  let O = { music: true, fx: true, speed: 1, big: false, still: matchMedia('(prefers-reduced-motion: reduce)').matches };
  let S = null, N = null, token = 0, canSave = true;
  const store = {
    get(k) { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { canSave = false; } },
    del(k) { try { localStorage.removeItem(k); } catch (e) { } }
  };
  Object.assign(O, store.get(OKEY) || {});
  const save = () => store.set(KEY, S);
  function applyOpts() { document.body.classList.toggle('big', O.big); document.body.classList.toggle('still', O.still); Sound.set({ music: O.music, fx: O.fx }); store.set(OKEY, O); }

  const PH = ['intro', 'lines', 'call', 'song', 'play', 'silent', 'end', 'final', 'ending'];
  function valid(s) { return s && s.v === 1 && NIGHTS[s.night] && PH.includes(s.phase) && Array.isArray(s.heard) && s.heard.every(i => C[i]) && Array.isArray(s.notes) && s.shown && s.links && (!['call', 'silent', 'final'].includes(s.phase) || (s.call && Array.isArray(s.call.log))); }
  function fresh() {
    return { v: 1, night: 1, phase: 'intro', round: 0, seed: 1 + Math.floor(Math.random() * 1e6), mood: null, heard: [], nh: [], nl: [], out: {}, shown: {}, lines: [], notes: [], links: {}, songs: [], call: null, sil: {}, tags: [], tries: {}, ending: null };
  }
  // Παιχνίδια που σώθηκαν όταν υπήρχε μόνο η 1η νύχτα
  function migrate(s) {
    if (!s.sil) { s.sil = {}; if (s.silent) s.sil[1] = s.silent; delete s.silent; }
    if (!s.nh) s.nh = s.heard.slice(); if (!s.nl) s.nl = Object.keys(s.links); if (!s.tags) s.tags = []; if (!s.tries) s.tries = {};
    return s;
  }
  const load = () => { const s = store.get(KEY); return valid(s) ? migrate(s) : null; };
  const silNow = () => S.sil[S.night] || (S.sil[S.night] = { t: 0, j: 0, q: 0, hang: 0 });
  const HX = { heard: id => S.heard.includes(id), linked: (a, b) => !!S.links[pairKey(a, b)] };
  const T = x => typeof x === 'function' ? x(HX) : x;
  const DAYS = ['', 'πρώτης', 'δεύτερης', 'τρίτης', 'τέταρτης', 'πέμπτης', 'έκτης', 'έβδομης', 'όγδοης', 'ένατης', 'δέκατης'];
  function moodsNow() { return S.night === 1 ? ['kefi', 'melo', 'para'] : ['kefi', 'melo', 'para', 'eros'].filter((m, i) => i !== (S.night + S.round) % 3); }
  function songOf(m) { return S.night === 1 ? N.songs[m][S.round] : SONGPOOL[m][(S.night * 4 + S.round) % SONGPOOL[m].length]; }
  function betweenOf(m) { return S.night === 1 ? N.between[m][S.round] : BETWEEN[m][(S.night * 4 + S.round) % BETWEEN[m].length]; }
  const songIdx = () => S.night === 1 ? S.round : S.night * 4 + S.round;
  function startNight(n) {
    Object.assign(S, { night: n, round: 0, lines: [], nh: [], nl: [], mood: null, call: null, phase: 'intro' });
    const snaps = store.get(NKEY) || {}; snaps[n] = S; store.set(NKEY, snaps);
    save(); render();
  }
  function rnd() { S.seed = (S.seed * 48271) % 2147483647; return S.seed / 2147483647; }

  /* ---------- ποιος παίρνει ---------- */
  function dealLines() {
    const all = Object.keys(N.callers).filter(id => !S.heard.includes(id));
    if (S.round === 0) S.lines = N.first.filter(i => !S.heard.includes(i));
    else {
      const sc = {};
      all.forEach(id => {
        const c = N.callers[id];
        sc[id] = (c.mood === S.mood ? 3 : 0) + (c.pair && S.heard.includes(c.pair) ? 2.4 : 0) - (S.shown[id] || 0) * 1.7 + rnd() * 1.5;
      });
      S.lines = all.sort((a, b) => sc[b] - sc[a]).slice(0, 3);
    }
    S.lines.forEach(id => S.shown[id] = (S.shown[id] || 0) + 1);
  }
  const pairKey = (a, b) => [a, b].sort().join('+');
  function addNote(by, id, t) { if (!S.notes.some(n => n.id === id)) { S.notes.push({ id, by, t }); return true; } return false; }

  /* ---------- σκηνικό ---------- */
  const mix = (a, b, t) => '#' + [1, 3, 5].map(i => Math.round(parseInt(a.substr(i, 2), 16) * (1 - t) + parseInt(b.substr(i, 2), 16) * t).toString(16).padStart(2, '0')).join('');
  function dawn() { // κάθε νύχτα ξημερώνει λίγο νωρίτερα
    if (!S) return 0;
    const p = ['end', 'ending'].includes(S.phase) ? 1 : ['silent', 'final'].includes(S.phase) ? .9 : S.round / (N.times.length + .6);
    const start = .82 - (S.night - 1) * .055;
    return Math.max(S.night === LAST ? .22 : 0, Math.min(1, (p - start) / .5));
  }
  function sceneBack(id, d) {
    const nn = id === 'b' ? S.night : 1, K0 = ART.SKY[nn], mn = ART.moon(nn);
    return `<defs><linearGradient id="${id}s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${mix(K0[0], '#4a3a86', d)}"/><stop offset="1" stop-color="${mix(K0[1], '#ff9d8a', d)}"/></linearGradient>
<filter id="${id}g" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="8"/></filter><filter id="${id}b" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="5"/></filter>
<pattern id="${id}p" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 0H10M0 0V10" stroke="#2a1c48" stroke-width="3.5"/></pattern>
<linearGradient id="${id}m" x1="0" x2="1"><stop offset="0" stop-color="#4f9ba1"/><stop offset=".45" stop-color="#cdeceb"/><stop offset="1" stop-color="#8f4a8f"/></linearGradient></defs>
<rect x="-200" width="790" height="430" fill="url(#${id}s)"/>
${ART.weather(nn, true)}${mn === null ? `<g opacity="${1 - d * .6}" ${id === 'b' ? 'transform="translate(319 291) scale(.46) translate(-322 -248)"' : ''}><path d="M317.96 218.27A30 30 0 1 0 347.9 263.15A27 27 0 0 1 317.96 218.27z" fill="#ffe9c4"/></g>` : `<g opacity="${1 - d * .6}">${mn}</g>`}
<path d="M-200 330H34v-28h40v44h32v-66h46v50h30v-24h44v58h34v-90h42v62h30v-26h258v130H-200z" fill="${mix('#173f50', '#6d4a78', d)}"/>
<path d="M-200 372H52v-30h38v36h56v-42h48v34h62v-48h40v40h52v-20h242v98H-200z" fill="#120c24"/>
<g fill="#ffcf73"><path d="M64 354h8v10h-8zM160 350h8v10h-8zM272 338h8v10h-8zM362 362h8v10h-8z"/></g><g fill="#e36fae"><path d="M22 386h8v10h-8zM320 374h8v10h-8z"/></g>
<path d="M-6 0V430M128 0V430M262 0V430M396 0V430" stroke="#0d081b" stroke-width="7"/><rect x="-200" y="424" width="790" height="12" fill="#0d081b"/><rect x="-200" y="436" width="790" height="408" fill="#21153c"/><g transform="translate(0 200)">${ART.weather(nn, false).replace(/ y="(\d+)"/g, (m, y) => ` y="${y - 200}"`)}</g>`;
  }
  function mic(id, on) {
    return `<ellipse cx="195" cy="330" rx="112" ry="150" fill="#ff3f56" opacity="${on ? .22 : .06}" filter="url(#${id}g)"/>
<path d="M195 446V560" stroke="#0d081b" stroke-width="24"/><path d="M195 446V560" stroke="#6b5a92" stroke-width="10"/>
<path d="M126 312v46q0 70 69 70t69-70v-46" fill="none" stroke="#0d081b" stroke-width="17"/><path d="M126 312v46q0 70 69 70t69-70v-46" fill="none" stroke="#8a78b5" stroke-width="7"/>
<rect x="141" y="226" width="108" height="176" rx="54" fill="url(#${id}m)" stroke="#0d081b" stroke-width="5"/><rect x="150" y="235" width="90" height="158" rx="45" fill="url(#${id}p)"/>
<rect x="139" y="298" width="112" height="28" fill="#0d081b"/><rect x="139" y="303" width="112" height="18" fill="${on ? '#ff3f56' : '#4d3a78'}"/><path d="M165 254q8-14 22-16" stroke="#fff" stroke-width="7" stroke-linecap="round" fill="none"/>`;
  }
  const smoke = id => `<g filter="url(#${id}b)" fill="none" stroke="#bfb0dd" stroke-width="9" stroke-linecap="round" opacity=".38"><path d="M52 520q-30-50 6-92t-4-92q-20-34 6-66">${O.still ? '' : '<animate attributeName="d" dur="9s" repeatCount="indefinite" values="M52 520q-30-50 6-92t-4-92q-20-34 6-66;M52 520q24-50-4-92t8-92q22-34-8-66;M52 520q-30-50 6-92t-4-92q-20-34 6-66"/>'}</path></g>`;
  function titleScene() {
    return `<svg class="scene" viewBox="0 0 390 600" preserveAspectRatio="xMidYMin slice" aria-hidden="true">${sceneBack('t', 0)}
<g fill="none" stroke-linecap="round" stroke-width="5"><path d="M8 456v18M20 444v42M32 452v26M44 436v58M56 448v34M68 458v14M80 442v46M92 454v22" stroke="#7fe3dd"/><path d="M298 454v22M310 440v50M322 450v30M334 434v62M346 446v38M358 456v18M370 444v42M382 453v24" stroke="#ff8fc0"/></g>
${mic('t', true)}${smoke('t')}<path d="M-200 560H590V844H-200z" fill="#120b22"/>
<path d="M32 526h42q4 0 4 5l-4 29H32l-5-29q0-5 5-5z" fill="#1d5461" stroke="#0d081b" stroke-width="3"/><path d="M77 534q19-2 15 10-3 9-18 8" fill="none" stroke="#1d5461" stroke-width="6"/>
<path d="M120 560q0-14 14-14h122q14 0 14 14z" fill="#0d081b"/><rect x="286" y="520" width="92" height="40" rx="6" fill="#3a2862" stroke="#0d081b" stroke-width="3"/>
<circle cx="307" cy="540" r="8" fill="#ff3f56"/><circle cx="332" cy="540" r="8" fill="#ffcf73"/><circle cx="357" cy="540" r="8" fill="#7fe3dd"/></svg>`;
  }
  const I = {
    book: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><path d="M6 3h13v18H6zM6 3v18M3 7h4M3 12h4M3 17h4M10 8h6M10 12h6"/></svg>',
    gear: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M4 7h9M19 7h1M4 17h1M11 17h9"/><circle cx="16" cy="7" r="3"/><circle cx="8" cy="17" r="3"/></svg>'
  };
  const souv = () => S.heard.filter(i => SOUV[i] && ['good', 'link'].includes(S.out[i]));
  function sill() { const l = souv().slice(-6), h = Math.ceil(l.length / 2); return `<div class="sill" aria-hidden="true"><span>${l.slice(0, h).map(i => ART.icon(SOUV[i][0])).join('')}</span><span>${l.slice(h).map(i => ART.icon(SOUV[i][0])).join('')}</span></div>`; }
  function stage(time, on, wave) {
    const vb = '45 206 300 232';
    return `<div class="stage"><svg viewBox="${vb}" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${sceneBack('b', dawn())}${wave ? '' : smoke('b')}</svg>${wave ? '<canvas id="wave" aria-hidden="true"></canvas>' : ''}
<svg viewBox="${vb}" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><g transform="translate(195 438) scale(.7) translate(-195 -438)">${mic('b', on)}</g></svg>${wave ? '' : sill()}
<div class="bar"><span class="clock">${time}</span><span class="air ${on ? '' : 'off'}">ON AIR</span><span class="tools">
<button class="ic" data-a="book" aria-label="Σημειωματάριο, ${S.notes.length} σημειώσεις">${I.book}${S.notes.length ? `<b>${S.notes.length}</b>` : ''}</button><button class="ic" data-a="opts" aria-label="Ρυθμίσεις">${I.gear}</button></span></div></div>`;
  }

  /* ---------- κύμα φωνής ---------- */
  // Κάθε ακροατής έχει δικό του σχήμα φωνής, βγαλμένο από το όνομά του
  function voiceOf(id) { let h = 7; for (const c of id || 'x') h = (h * 31 + c.charCodeAt(0)) % 9973; const z = n => (h * n % 97) / 97; return { f: .75 + z(3) * .7, a: .45 + z(5) * .4, m: [1.5, 2.3, 3.1, 4.2][h % 4], sq: h % 3 === 0 ? z(7) : 0, p: [0, 2, 3, 5][(h >> 2) % 4] }; }
  const W = { voice: voiceOf(''), e: 'sil', amp: 0, talk: 0, cur: null, run: false };
  function startWave() {
    const cv = $('#wave'); if (!cv) return;
    const cx = cv.getContext('2d'); if (!cx) return;
    const my = token; W.cur = EMO[W.e].slice(1, 5);
    let col = EMO[W.e][0], lastT = 0;
    const draw = t => {
      if (my !== token || !cv.isConnected) return;
      requestAnimationFrame(draw);
      if (document.hidden || (O.still && t - lastT < 400)) return; lastT = t;
      const dpr = Math.min(2, devicePixelRatio || 1), w = cv.clientWidth, h = cv.clientHeight;
      if (cv.width !== Math.round(w * dpr)) { cv.width = w * dpr; cv.height = h * dpr; }
      const E = EMO[W.e]; W.cur = W.cur.map((v, i) => v + (E[i + 1] - v) * .06); col = mix(col, E[0], .1);
      W.amp += ((W.talk ? 1 : .28) - W.amp) * .09;
      const [A, F, J, V] = W.cur, T = O.still ? 1 : t / 1000 * V, v = W.voice;
      cx.setTransform(dpr, 0, 0, dpr, 0, 0); cx.clearRect(0, 0, w, h); cx.lineCap = cx.lineJoin = 'round';
      const line = (k, shift) => {
        cx.beginPath();
        for (let x = 0; x <= w; x += 3) {
          const u = x / w, ph = u * F * v.f * 6.283 + T * 3 + k * .7;
          let y = Math.sin(ph) * v.a + Math.sin(ph * v.m + T) * (1 - v.a);
          if (v.sq) y = Math.tanh(y * (1 + v.sq * 2)) * .85;
          const tri = Math.abs(((ph * 1.6) / 6.283 % 1 + 1) % 1 - .5) * 4 - 1;
          y = y * (1 - J) + tri * J;
          const env = v.p ? .35 + .65 * Math.pow(Math.abs(Math.sin(u * 3.1416 * v.p + T * .4)), 1.5) : .75 + .25 * Math.sin(u * 23 + T * 5);
          cx.lineTo(x, h * .57 + shift + y * env * h * .42 * A * W.amp * (1 - k * .2));
        }
      };
      // λάμψη νέον: φαρδιές διάφανες γραμμές, μετά το χρώμα, μετά λευκός πυρήνας
      for (let k = 2; k >= 1; k--) { line(k, 0); cx.strokeStyle = col; cx.globalAlpha = .34 / k; cx.lineWidth = 3; cx.stroke(); }
      line(0, 0); cx.strokeStyle = col;
      [[26, .1], [16, .16], [9, .3], [5, 1]].forEach(q => { cx.lineWidth = q[0]; cx.globalAlpha = q[1]; cx.stroke(); });
      cx.strokeStyle = '#fff'; cx.lineWidth = 1.8; cx.globalAlpha = .85; cx.stroke();
      cx.globalAlpha = 1;
    };
    requestAnimationFrame(draw);
  }
  function setEmo(e) { W.e = e; const el = $('#emo'); app.style.setProperty('--emo', EMO[e][0]); if (el) el.textContent = EMO[e][5]; }

  /* ---------- οθόνες ---------- */
  function show(html) { token++; app.className = 'n' + S.night + (S.phase === 'silent' || (S.phase === 'final' && S.call.log.length < 6) ? ' dark' : '') + (['call', 'silent', 'final'].includes(S.phase) ? ' talk' : ''); app.innerHTML = html; }
  function go(phase) { S.phase = phase; save(); render(); }
  function render() {
    N = NIGHTS[S.night]; if (S.phase !== 'silent') Sound.clock(false);
    ({ intro, lines, call: callScreen, song: songPick, play: songPlay, silent: callScreen, final: callScreen, end, ending })[S.phase]();
    const h = app.querySelector('h2'); if (h) { h.tabIndex = -1; h.focus({ preventScroll: true }); h.style.outline = 'none'; }
  }

  function title() {
    token++; Sound.stopSong(); Sound.clock(false); app.className = '';
    const sv = load(), ends = store.get(EKEY) || [], snaps = store.get(NKEY) || {};
    const go = sv && (sv.phase === 'ending' ? 'Δες το τέλος σου' : sv.phase === 'end' ? `Πάμε στη ${sv.night + 1}η νύχτα` : `Συνέχισε, ${sv.night}η νύχτα`);
    app.innerHTML = `<main class="title">${titleScene()}<span class="air">ON AIR</span><h1><span class="a">Νυχτερινή</span><span class="b">Εκπομπή</span></h1>
<div class="foot"><p>${ends.length ? `Βρήκες ${ends.length} από τα ${Object.keys(ENDINGS).length} τέλη.` : 'Είσαι στον αέρα από τις 2 ως τις 5. Διάλεξε ποιον θα σηκώσεις και τι θα του πεις. Στις 4:44 κάποιος παίρνει και δεν μιλάει.'}</p>
${sv ? `<button class="cta" data-a="cont">${go}</button>` : '<button class="cta" data-a="new">Βγες στον αέρα</button>'}
<div class="trio"><button class="txt" data-a="how">Πώς παίζεται</button>${sv ? '<button class="txt" data-a="new">Από την αρχή</button>' : ''}${Object.keys(snaps).length > 1 ? '<button class="txt" data-a="nights">Νύχτες</button>' : ''}<button class="txt" data-a="opts">Ρυθμίσεις</button></div></div></main>`;
  }
  function intro() {
    show(stage('1:55', false) + `<main class="main"><h2>${N.title}</h2><p>${N.intro.join(' ')}</p>${N.memo ? `<div class="memo">${N.memo.map(m => `<p><b>${m[0]}</b>${m[1]}</p>`).join('')}</div>` : ''}<p>${N.open}</p><button class="cta" data-a="start">Άναψε το κόκκινο φως</button></main>`);
  }
  function lines() {
    if (!S.lines.length) { dealLines(); save(); }
    Sound.ring(); Sound.duck();
    show(stage(N.times[S.round], true) + `<main class="main"><h2>Ποιον βγάζεις;</h2>${S.lines.map((id, i) => {
      const c = N.callers[id];
      return `<button class="lineb" style="--lamp:${LAMP[i]}" data-a="pick" data-v="${id}"><i></i><b>${c.name} <small>${c.job}</small></b><span>«${T(S.shown[id] > 1 ? c.again : c.line)}»</span></button>`;
    }).join('')}<p class="dim">Κλήση ${S.round + 1} από ${N.times.length}. Οι άλλοι ίσως δεν ξαναπάρουν.</p></main>`);
  }

  /* ---------- κλήση ---------- */
  function pick(id) {
    const c = C[id]; S.heard.push(id); S.nh.push(id); Sound.stopSong(); Sound.click();
    S.call = { id, i: 0, trust: 0, sil: 0, log: [], done: false, opened: false, wrong: false };
    if (S.round && c.mood === S.mood) { S.call.trust = 1; S.call.log.push({ w: 'n', t: 'Το τραγούδι άρεσε. Ξεκινάτε καλά.' }); }
    say(c.beats[0], c, id); addNote(id, id, c.note);
    S.phase = 'call'; save(); render();
    animateFrom(0);
  }
  function say(b, c, id) { S.call.log.push({ w: 'c', t: T(b.s), e: b.e }); if (b.n && addNote(id, id + '2', b.n)) S.call.log.push({ w: 'x', t: b.n }); }
  function endCall(why, line, e) { S.call.log.push({ w: 'c', t: line, e }); S.call.done = true; S.out[S.call.id] = why; }

  // Πόση εμπιστοσύνη θέλει για να κλείσει καλά: γύρω στο 80% του καλύτερου δυνατού
  const best = c => c.beats.reduce((a, b) => a + Math.max(b.j[3], b.t[3], b.q[2]), 0);
  const need = c => Math.ceil(best(c) * .78);
  function bars() {
    const el = $('#sig'); if (!el || !S.call || !S.call.id) return;
    const c = C[S.call.id], n = S.call.trust < 0 ? 0 : Math.min(4, 1 + Math.floor(S.call.trust / need(c) * 3));
    el.innerHTML = [0, 1, 2, 3].map(i => `<i class="${i < n ? 'on' : ''}"></i>`).join(''); el.className = n <= 1 ? 'low' : ''; el.setAttribute('aria-label', `Δέσιμο: ${n} από 4`);
  }
  function choose(k) {
    const st = S.call, from = st.log.length;
    if (S.phase === 'silent') return chooseSilent(k, from);
    if (S.phase === 'final') return chooseFinal(k, from);
    const c = C[st.id], b = c.beats[st.i], last = st.i === c.beats.length - 1;
    let r; st.run = st.lastK === k ? (st.run || 1) + 1 : 1; st.lastK = k;
    // Το ίδιο κόλπο τρεις φορές στη σειρά κουράζει
    const tired = k !== 'q' && st.run >= 3;
    if (k === 'q') {
      st.sil++; st.log.push({ w: 'n', t: 'Δεν λες τίποτα.' });
      if (st.sil > c.pat) { endCall('quiet', c.hq, 'ang'); return commit(from); }
      r = b.q; st.log.push({ w: 'c', t: r[0], e: r[1] }); st.trust += r[2];
      if (r[3] && addNote(st.id, st.id + '2', r[3])) st.log.push({ w: 'x', t: r[3] });
      if (st.sil === c.pat && !last) st.log.push({ w: 'n', t: 'Περιμένει να πεις κι εσύ κάτι.' });
    } else {
      r = b[k]; st.log.push({ w: 'm', t: r[0] }, { w: 'c', t: r[1], e: r[2] }); st.trust += tired ? Math.min(-1, r[3]) : r[3];
      if (tired) st.log.push({ w: 'n', t: k === 'j' ? 'Τρίτο αστείο στη σειρά. Το πρόσεξε.' : 'Όλο ερωτήσεις και συμβουλές. Αρχίζει να κουράζεται.' });
      if ((r[3] <= -3 && st.trust < 0) || (st.trust <= -3 && st.i >= 2)) { endCall('hurt', c.hb, 'sad'); return commit(from); }
    }
    if (last) { const good = st.trust >= need(c); endCall(good ? 'good' : 'plain', c.fin[good ? 'good' : 'plain'], good ? 'joy' : 'calm'); }
    else { st.i++; say(c.beats[st.i], c, st.id); }
    commit(from);
  }
  function commit(from) { save(); drawLog(from); animateFrom(from); }

  function useNote(id) {
    const st = S.call, from = st.log.length;
    if (S.phase === 'final') return finalNote(id, from);
    const c = C[st.id];
    if (id === c.pair) {
      S.links[pairKey(id, st.id)] = 'live'; S.nl.push(pairKey(id, st.id));
      st.log.push({ w: 'm', t: c.link[0] }, { w: 'c', t: c.link[1], e: 'fear' }, { w: 'c', t: c.link[2], e: 'joy' }, { w: 'x', lk: 1, t: `${C[id].name} και ${c.name}: ήταν η ίδια ιστορία.` });
      endCall('link', c.fin.link, 'joy');
    } else {
      st.wrong = true;
      st.log.push({ w: 'm', t: `Μήπως έχει σχέση με κάποιον που πήρε πριν; ${C[id].name}, ${C[id].job}.` }, { w: 'c', t: c.wrong, e: 'calm' });
    }
    commit(from);
  }

  function startSilent() {
    const q = N.silent; S.lines = []; S.phase = 'silent';
    S.call = { id: null, i: 0, log: [{ w: 'n', t: q.enter }, { w: 'n', t: q.beats[0].s }], done: false };
    save(); render(); animateFrom(0);
  }
  function chooseSilent(k, from) {
    const st = S.call, q = N.silent, b = q.beats[st.i];
    if (k === 'h') { silNow().hang = 1; st.log.push({ w: 'n', t: q.hang }); addNote(null, 'silent' + S.night, st.i ? q.note : q.noteHang); st.done = true; return commit(from); }
    silNow()[k]++;
    const r = b[k]; if (k !== 'q' && r[2]) S.tags.push(r[2]);
    if (k === 'q') { st.log.push({ w: 'n', t: 'Δεν λες τίποτα.' }, { w: 'n', t: r[0] }); if (r[1] && addNote(null, 'silentx' + S.night, q.extra)) st.log.push({ w: 'x', t: q.extra }); }
    else st.log.push({ w: 'm', t: r[0] }, { w: 'n', t: r[1] });
    if (st.i === q.beats.length - 1) { addNote(null, 'silent' + S.night, q.note); st.log.push({ w: 'x', t: q.note }); st.done = true; }
    else { st.i++; st.log.push({ w: 'n', t: q.beats[st.i].s }); }
    commit(from);
  }

  /* ---------- το τελευταίο τηλεφώνημα ---------- */
  function style() {
    const v = Object.values(S.sil), sum = k => v.reduce((a, x) => a + (x[k] || 0), 0);
    if (sum('hang') >= HANGS) return 'hang';
    const q = sum('q'), t = sum('t'), j = sum('j');
    return q >= t && q >= j ? 'quiet' : t >= j ? 'talk' : 'joke';
  }
  function startFinal() {
    const o = OURANIA, st = style(), c = (t, e) => ({ w: 'c', t, e }); S.lines = []; S.phase = 'final'; Sound.stopSong();
    const log = o.enter.map(t => ({ w: 'n', t })).concat([{ w: 'n', t: o.open[st][0] }, c(o.open[st][1], st === 'joke' ? 'joy' : 'calm')]);
    if (st === 'hang') log.push(c(o.storyShort[0], 'sad'), c(o.beats[1].s, 'sad'));
    else log.push(c(o.story[0], 'calm'), c(o.story[1], 'sad'), c(o.after[st], 'sad'));
    S.call = { id: null, st, i: st === 'hang' ? 1 : 0, log, done: false, wrong: false }; addNote(null, 'ourania', o.note);
    save(); render(); animateFrom(0);
  }
  function chooseFinal(k, from) {
    const st = S.call, o = OURANIA, b = o.beats[st.i];
    if (k === 'h') { st.log.push({ w: 'n', t: o.hangLate }); return finish('sima', from); }
    if (k === 'q') st.log.push({ w: 'n', t: 'Δεν λες τίποτα.' }); else st.log.push({ w: 'm', t: b[k][0] });
    if (st.st !== 'hang') st.log.push({ w: 'c', t: b[k][1].full, e: b[k][2] });
    if (st.i === 0) {
      st.i = 1; Object.keys(o.recall).filter(x => S.tags.includes(x)).slice(0, 3).forEach(x => st.log.push({ w: 'c', t: o.recall[x], e: 'calm' }));
      st.log.push({ w: 'c', t: o.beats[1].s, e: o.beats[1].e }); return commit(from);
    }
    st.log.push({ w: 'c', t: o.bye[st.st], e: 'calm' });
    finish(st.st === 'hang' ? 'sima' : Object.keys(S.links).length >= MANY ? 'grammi' : { quiet: 'siopi', joke: 'briki', talk: 'sikose' }[st.st], from);
  }
  function finalNote(id, from) {
    const st = S.call, l = OURANIA.link;
    if (id !== 'ismini') { st.wrong = true; st.log.push({ w: 'm', t: `Μήπως σας λέει κάτι αυτό; ${C[id].name}, ${C[id].job}.` }, { w: 'c', t: OURANIA.wrong, e: 'calm' }); return commit(from); }
    st.log.push({ w: 'm', t: l.me }, { w: 'c', t: l.re[0], e: 'fear' }, { w: 'c', t: l.re[1], e: 'sad' }, { w: 'x', lk: 1, t: 'Η Ουρανία και η Ισμήνη: η ίδια γραμμή, απασχολημένη.' },
      { w: 'c', t: S.links['ismini+thanasis'] ? l.taxi : l.no, e: 'joy' });
    finish('dipla', from);
  }
  function finish(id, from) {
    S.call.done = true; S.ending = id; const e = store.get(EKEY) || []; if (!e.includes(id)) { e.push(id); store.set(EKEY, e); } commit(from);
  }
  function ending() {
    const E = ENDINGS[S.ending], lk = Object.keys(S.links), found = store.get(EKEY) || [S.ending], all = Object.keys(ENDINGS);
    show(`${ART.ending(S.ending)}<main class="main"><h2>${E.t}</h2>${E.p.map(x => `<p>${x}</p>`).join('')}
${lk.length ? `<div class="stat"><h3>Τι απέγιναν</h3>${lk.map(k => `<p>${LATE[k][1]}</p>`).join('')}</div>` : ''}
<div class="stat"><h3>Η εκπομπή σου</h3><p>Άκουσες ${S.heard.length} από τις ${Object.keys(C).length} κλήσεις και ένωσες ${lk.length} από τις ${Object.keys(LATE).length} ιστορίες.</p></div>
<div class="stat"><h3>Τέλη: ${found.length} από ${all.length}</h3>${all.map(k => `<p>${found.includes(k) ? `<b>${ENDINGS[k].t}</b>` : `<span class="dim">${ENDINGS[k].hint}</span>`}</p>`).join('')}</div>
${souv().length ? `<div class="stat"><h3>Στο περβάζι σου</h3><div class="shelf">${souv().map(i => `<p>${ART.icon(SOUV[i][0])}<span>${SOUV[i][1]}</span></p>`).join('')}</div></div>` : ''}
<button class="btn" data-a="book">Άνοιξε το σημειωματάριο</button><button class="btn" data-a="home">Αρχική οθόνη</button><button class="btn" data-a="nights">Γύρνα σε άλλη νύχτα</button><button class="cta" data-a="new">Από την αρχή</button></main>`);
  }

  function callScreen() {
    const fin = S.phase === 'final', sil = S.phase === 'silent' || fin, c = sil ? null : C[S.call.id];
    const lastE = [...S.call.log].reverse().find(l => l.w === 'c');
    W.voice = voiceOf(sil ? 'ourania' : S.call.id);
    W.e = sil && !lastE ? 'sil' : (lastE ? lastE.e : 'calm'); W.talk = 0;
    show(stage(sil ? '4:44' : N.times[S.round], true, true) + `<div class="who"><b>${fin && S.call.log.length > 5 ? 'Ουρανία' : sil ? 'Χωρίς όνομα' : c.name}</b><span class="dim">${sil ? '' : c.job}</span><em id="emo"></em>${sil ? '' : '<span id="sig" role="img"></span>'}</div><div class="log" id="log" role="log" aria-live="polite" tabindex="0" aria-label="Η συζήτηση"></div><div class="opts" id="opts"></div>`);
    setEmo(W.e); startWave(); drawLog(S.call.log.length); bars(); drawOpts();
  }
  const gift = id => `<p class="gift">${ART.icon(SOUV[id][0])}<span><b>Μένει στο περβάζι:</b> ${SOUV[id][1]}</span></p>`;
  function entry(l) {
    if (l.w === 'x') return `<p class="x${l.lk ? ' lk' : ''}"><b>${l.lk ? 'Ένωσες δύο ιστορίες.' : 'Στο σημειωματάριο:'}</b> ${esc(l.t)}</p>`;
    return `<p class="${l.w}" ${l.w === 'c' ? `style="--e:${EMO[l.e][0]}"` : ''}>${esc(l.t)}</p>`;
  }
  // Γράφει όσα έχουν ήδη ειπωθεί. Τα καινούργια τα προσθέτει το animateFrom
  function drawLog(upto) { const el = $('#log'); if (!el) return; el.innerHTML = S.call.log.slice(0, upto).map(entry).join(''); el.scrollTop = el.scrollHeight; }

  let skip = null;
  function animateFrom(from) {
    const my = ++animateFrom.id, el = $('#log'), items = S.call.log.slice(from), sil = S.phase === 'silent';
    if (!from && S.phase === 'final') { $('.who b').textContent = 'Χωρίς όνομα'; setEmo('sil'); }
    const alive = () => my === animateFrom.id && el.isConnected;
    if (!from) el.innerHTML = '';
    let fast = O.speed === 0;
    $('#opts').innerHTML = '<button class="wait" data-a="skip">Πάτα για να προχωρήσει πιο γρήγορα</button>';
    if (sil && S.night === 1 && S.call.i >= 1 && !S.call.done) Sound.clock(true);
    const wait = ms => new Promise(r => { if (fast) return r(); const t = setTimeout(done, ms); function done() { clearTimeout(t); skip = null; r(); } skip = () => { fast = true; done(); }; });
    (async () => {
      for (const l of items) {
        if (!alive()) return;
        el.insertAdjacentHTML('beforeend', entry(l)); const p = el.lastElementChild; el.scrollTop = el.scrollHeight;
        if (l.w === 'c') {
          setEmo(l.e); W.talk = 1; if (S.phase === 'final' && l.t.startsWith('Ουρανία με λένε')) app.classList.remove('dark');
          const pitch = S.call.id ? C[S.call.id].pitch : 172; if (l.t.startsWith('Ουρανία με λένε')) $('.who b').textContent = 'Ουρανία';
          if (!fast) {
            const a = document.createElement('span'), h = document.createElement('span'); h.className = 'h'; p.textContent = ''; p.append(a, h);
            for (let i = 0; i <= l.t.length && !fast; i += 2) {
              a.textContent = l.t.slice(0, i); h.textContent = l.t.slice(i);
              if (i % 6 === 0 && /\S/.test(l.t[i] || '')) Sound.babble(pitch, l.e);
              const pause = /[.;!]/.test(l.t[i - 1] || '') || /[.;!]/.test(l.t[i - 2] || '') ? 230 : 0;
              await wait((60 + pause) / O.speed); if (!alive()) return;
            }
            p.textContent = l.t;
          }
          W.talk = 0; await wait(450 / (O.speed || 1));
        } else if (l.w === 'm') await wait(700 / (O.speed || 1));
        else if (l.lk) { Sound.link(); await wait(900); }
        else { if (!sil && l.t.startsWith('Δεν λες')) { setEmo('sil'); await wait(900); } await wait((sil || S.phase === 'final' ? 1700 : 600) / (O.speed || 1)); }
        el.scrollTop = el.scrollHeight;
      }
      if (!alive()) return; skip = null; bars(); if (S.call.done && S.call.id && SOUV[S.call.id] && ['good', 'link'].includes(S.out[S.call.id])) { el.insertAdjacentHTML('beforeend', gift(S.call.id)); el.scrollTop = el.scrollHeight; }
      if (S.call.done) { Sound.clock(false); Sound.click(); }
      drawOpts();
      const b = $('.ic[data-a=book]'); if (b) { b.innerHTML = I.book + (S.notes.length ? `<b>${S.notes.length}</b>` : ''); b.setAttribute('aria-label', `Σημειωματάριο, ${S.notes.length} σημειώσεις`); }
    })();
  }
  animateFrom.id = 0;

  let kb = false; // με πληκτρολόγιο, η εστίαση πάει στην πρώτη απάντηση
  document.addEventListener('keydown', () => kb = true, true); document.addEventListener('pointerdown', () => kb = false, true);
  function drawOpts() {
    const el = $('#opts'), st = S.call; if (!el) return;
    if (st.done) el.innerHTML = `<button class="cta" style="grid-column:1/-1" data-a="next">${S.phase === 'final' ? 'Κλείσε την εκπομπή' : S.phase === 'silent' ? 'Κλείσε τη νύχτα' : S.round < N.times.length - 1 ? 'Βάλε τραγούδι' : S.night === LAST ? 'Περίμενε' : 'Δες ποιος μένει'}</button>`;
    else {
      const fin = S.phase === 'final', sil = S.phase === 'silent' || fin, b = fin ? OURANIA.beats[st.i] : sil ? N.silent.beats[st.i] : C[st.id].beats[st.i];
      const canNote = !st.wrong && S.heard.length > 1 && (fin ? st.i === 1 && st.st !== 'hang' : !sil && S.night < LAST && st.i === C[st.id].beats.length - 1);
      el.innerHTML = `<button class="opt kj" data-a="say" data-v="j"><small>Αστείο</small>${b.j[0]}</button><button class="opt kt" data-a="say" data-v="t"><small>Αλήθεια</small>${b.t[0]}</button>
<button class="opt kq half" data-a="say" data-v="q"><small>Σιωπή</small>Μη μιλήσεις</button>${sil ? '<button class="opt kh half" data-a="say" data-v="h"><small>Τέλος</small>Κλείσε το</button>' : ''}${canNote ? '<button class="opt kn half" data-a="usenote"><small>Σημειωματάριο</small>Κάτι μου θυμίζει</button>' : ''}`;
      if (S.phase === 'silent' && S.night === 1 && st.i >= 1) Sound.clock(true);
    }
    if (kb && !dlg.open) el.querySelector('button').focus();
    const lg = $('#log'); lg.scrollTop = lg.scrollHeight;
  }

  /* ---------- τραγούδι ---------- */
  function songPick() {
    show(stage(N.times[S.round], true) + `<main class="main"><h2>Τι βάζεις τώρα;</h2>${moodsNow().map(m => {
      const s = songOf(m);
      return `<button class="rec" style="--d:${MC[m]}" data-a="song" data-v="${m}"><span class="disc"></span><span><b>${s[0]}</b><small>${s[1]}</small><small><em>${MN[m]}.</em> ${MH[m]}.</small></span></button>`;
    }).join('')}</main>`);
  }
  const SONGLEN = 14000;
  const MN = { kefi: 'Κεφάτο', melo: 'Ήσυχο', para: 'Παράξενο', eros: 'Ερωτικό' }, MH = Object.assign({ eros: 'Φέρνει όσους σκέφτονται κάποιον' }, NIGHTS[1].moodHint);
  function songPlay() {
    const s = songOf(S.mood); Sound.song(S.mood, songIdx());
    show(stage(N.times[S.round], true) + `<main class="main play" style="--d:${MC[S.mood]};--len:${SONGLEN}ms"><span class="disc"></span><div><h2>${s[0]}</h2><p class="dim">${s[1]}</p></div><p>${betweenOf(S.mood)}</p><span class="prog"><i></i></span><button class="btn" data-a="afterSong">Πάμε στις γραμμές</button></main>`);
    const my = token; setTimeout(() => { if (my === token && S && S.phase === 'play' && !dlg.open) afterSong(); }, SONGLEN);
  }
  function afterSong() { S.round++; S.lines = []; dealLines(); go('lines'); }

  /* ---------- τέλος νύχτας ---------- */
  function end() {
    const GOOD = ['Είπε αυτό που ήθελε να πει.', 'Έκλεισε πιο ήσυχα απ\' ό,τι πήρε.', 'Δεν ήθελε να κλείσει.', 'Κάτι άλλαξε στη φωνή, προς το τέλος.', 'Τα είπατε καλά οι δυο σας.'];
    const H = { plain: 'Τα είπατε.', link: 'Βρήκε αυτό που δεν ήξερε ότι ψάχνει.', quiet: 'Δεν άντεξε τη σιωπή.', hurt: 'Το αστείο ήρθε σε λάθος στιγμή.' };
    const miss = Object.keys(N.callers).filter(i => !S.heard.includes(i) && S.shown[i]), lk = S.nl, q = silNow();
    const sl = q.hang ? 'Το έκλεισες.' : q.q > q.t && q.q > q.j ? 'Έμειναν δύο άνθρωποι στη σιωπή. Ο ένας ήσουν εσύ.' : q.j > q.t && q.j > q.q ? 'Έκανες αστεία, και δεν το έκλεισε.' : q.t > q.j && q.t > q.q ? 'Μίλησες, και κάποιος άκουγε.' : 'Λίγα λόγια, λίγη σιωπή.';
    show(stage('4:58', false) + `<main class="main"><h2>Τέλος ${DAYS[S.night]} νύχτας</h2><p>${N.bye}</p><button class="cta" data-a="nextNight">Πάμε στη ${S.night + 1}η νύχτα</button>
<div class="stat"><h3>Ποιους άκουσες</h3>${S.nh.map(i => `<p><b>${C[i].name}.</b> ${S.out[i] === 'good' ? GOOD[Object.keys(C).indexOf(i) % 5] : H[S.out[i]]}</p>`).join('')}</div>
<div class="stat"><h3>Ιστορίες που ένωσες απόψε: ${lk.length}</h3>${lk.length ? lk.map(k => `<p>${k.split('+').map(i => C[i].name).join(' και ')}</p>`).join('') : '<p>Καμία. Το σημειωματάριο μένει ανοιχτό.</p>'}</div>
${miss.length ? `<div class="stat"><h3>Δεν πρόλαβες</h3>${miss.map(i => `<p><b>${C[i].name}.</b> «${T(C[i].line)}»</p>`).join('')}</div>` : ''}
<div class="stat"><h3>4:44</h3><p>${sl}</p></div>
<button class="btn" data-a="book">Άνοιξε το σημειωματάριο</button></main>`);
  }

  /* ---------- παράθυρα ---------- */
  function sheet(t, body) { dlg.innerHTML = `<div class="sheet"><header><h2 id="dlgT">${t}</h2><button class="btn" data-a="close">Κλείσε</button></header>${body}</div>`; if (!dlg.open) dlg.showModal(); }
  let sel = [], msg = '';
  function book() {
    const inCall = ['call', 'silent', 'final'].includes(S.phase) && !S.call.done, ids = [...new Set(S.notes.map(n => n.by))].filter(Boolean).reverse();
    const open = !inCall && S.heard.length > 1 && S.phase !== 'ending' && left() > 0, mys = S.notes.filter(n => !n.by), lk = Object.keys(S.links); let ng = 0;
    sheet('Σημειωματάριο', (S.notes.length ? `<p class="dim">${S.phase === 'ending' ? 'Όσα έμειναν γραμμένα.' : open ? 'Διάλεξε δύο ανθρώπους που μοιάζουν να είναι στην ίδια ιστορία. Μπορεί να πήραν σε διαφορετική νύχτα. Έχεις δύο λάθη τη νύχτα.' : left() < 1 ? 'Τέλος οι προσπάθειες για απόψε. Αύριο πάλι.' : inCall ? 'Μπορείς να ενώσεις ιστορίες όταν τελειώσει η κλήση.' : 'Χρειάζεσαι τουλάχιστον δύο ανθρώπους για να ενώσεις ιστορίες.'}</p>` : '<p>Άδειο ακόμα. Γεμίζει μόνο του, με όσα σου λένε.</p>')
      + (mys.length ? `<details class="mys"><summary>4:44</summary>${mys.map(n => `<p>${n.t}</p>`).join('')}</details>` : '')
      + (lk.length ? `<details class="mys"><summary>Όσους ένωσες: ${lk.length}</summary>${lk.map(k => `<p><b>${k.split('+').map(i => C[i].name).join(' και ')}.</b> ${S.links[k] === 'late' ? (NIGHTS[1].late[k] || LATE[k][0]) : 'Τους ένωσες στον αέρα.'}</p>`).join('')}</details>` : '')
      + (souv().length ? `<details class="mys"><summary>Στο περβάζι: ${souv().length}</summary><div class="shelf">${souv().map(i => `<p>${ART.icon(SOUV[i][0])}<span>${SOUV[i][1]}</span></p>`).join('')}</div></details>` : '')
      + ids.map(by => { const hd = C[by].night !== ng ? `<h3 class="nh">${ng = C[by].night}η νύχτα</h3>` : ''; return hd + card(by, open ? 'sel' : ''); }).join('')
      + (open || msg ? `<div class="joinb"><p role="status">${msg}</p>${open ? `<button class="btn hot" data-a="join" ${sel.length === 2 ? '' : 'disabled'}>${sel.length === 2 ? `Ένωσε: ${sel.map(i => C[i].name).join(' και ')}` : 'Ένωσέ τους'}</button><p class="dim">Προσπάθειες απόψε: ${left()}</p>` : ''}</div>` : ''));
  }
  function card(by, act) {
    const ns = S.notes.filter(n => n.by === by).map(n => `<span>${n.t}</span>`).join('');
    return act ? `<button class="nt" data-a="${act}" data-v="${by}" ${act === 'sel' ? `aria-pressed="${sel.includes(by)}"` : ''}><b>${C[by].name}</b>${ns}</button>` : `<div class="nt"><b>${C[by].name}</b>${ns}</div>`;
  }
  const left = () => TRIES - (S.tries[S.night] || 0);
  function join() {
    const k = pairKey(sel[0], sel[1]); if (left() < 1) return;
    if (S.links[k]) msg = 'Αυτούς τους έχεις ήδη ενώσει.';
    else if (LATE[k]) { S.links[k] = 'late'; S.nl.push(k); msg = 'Ταιριάζουν. ' + (NIGHTS[1].late[k] || LATE[k][0]); Sound.link(); save(); }
    else { S.tries[S.night] = (S.tries[S.night] || 0) + 1; save(); msg = 'Δεν κολλάει. ' + (left() ? 'Σου μένει μία προσπάθεια απόψε.' : 'Τέλος οι προσπάθειες για απόψε.'); }
    sel = []; book(); if (S.phase === 'end') end();
  }
  function noteUse() {
    let ng = 0;
    sheet('Ποιος σου ήρθε στο μυαλό;', S.heard.filter(i => i !== S.call.id && C[i].night < LAST).reverse().map(i => (C[i].night !== ng ? `<h3 class="nh">${ng = C[i].night}η νύχτα</h3>` : '') + card(i, 'used')).join(''));
  }
  function nights() {
    const sn = store.get(NKEY) || {};
    sheet('Νύχτες', '<p class="dim">Γυρίζεις στην αρχή μιας νύχτας, με ό,τι είχες κάνει ως τότε. Ό,τι έπαιξες μετά από αυτή σβήνεται. Τα τέλη που βρήκες μένουν.</p>' + Object.keys(sn).filter(n => valid(sn[n])).map(n => `<button class="btn" data-a="toNight" data-v="${n}">${n}η νύχτα</button>`).join(''));
  }
  function opts() {
    const seg = (k, l) => `<div class="seg" role="group">${l.map(([v, t]) => `<button data-a="set" data-k="${k}" data-v='${JSON.stringify(v)}' aria-pressed="${O[k] === v}">${t}</button>`).join('')}</div>`, yn = [[true, 'Ναι'], [false, 'Όχι']];
    sheet('Ρυθμίσεις', `<div class="row">Μουσική ${seg('music', yn)}</div><div class="row">Ήχοι ${seg('fx', yn)}</div><div class="row">Κείμενο ${seg('speed', [[.7, 'Αργό'], [1, 'Κανονικό'], [0, 'Αμέσως']])}</div><div class="row">Μεγάλα γράμματα ${seg('big', yn)}</div><div class="row">Λιγότερη κίνηση ${seg('still', yn)}</div>
<p class="dim">${canSave ? 'Το παιχνίδι παίζεται και χωρίς ήχο. Σώζεται μόνο του, σε κάθε επιλογή.' : 'Ο browser δεν επιτρέπει αποθήκευση. Αν κλείσεις τη σελίδα, η νύχτα θα χαθεί.'}</p><button class="btn" data-a="how">Πώς παίζεται</button>${app.querySelector('.title') ? '' : '<button class="btn" data-a="home">Πίσω στην αρχική οθόνη</button>'}`);
  }
  function how() {
    const p = (k, t, x) => `<div class="hw"><b style="color:${k}">${t}</b><p>${x}</p></div>`;
    sheet('Πώς παίζεται', p('#ff8a96', 'Διάλεξε γραμμή', 'Ανάβουν τρεις. Σηκώνεις μία. Οι άλλοι ίσως δεν ξαναπάρουν.')
      + p('#ffcf73', 'Αστείο', 'Ελαφραίνει την κουβέντα. Σε λάθος στιγμή, πληγώνει.')
      + p('#7fe3dd', 'Αλήθεια', 'Μια ερώτηση ή μια κουβέντα στα ίσια. Μερικοί δεν θέλουν συμβουλές.')
      + p('#c3b1f2', 'Σιωπή', 'Λένε περισσότερα, και συχνά ένα μυστικό. Οι ανυπόμονοι όμως το κλείνουν.')
      + p('#f3ecff', 'Οι μπάρες δίπλα στο όνομα', 'Δείχνουν πόσο έχετε δεθεί. Αν γεμίσουν, η κλήση κλείνει καλά και σου μένει ένα ενθύμιο. Αν επαναλαμβάνεσαι, πέφτουν.')
      + p('#ff8fc0', 'Τραγούδι', 'Ό,τι βάλεις αλλάζει ποιος θα πάρει μετά.')
      + p('#ffe9c4', 'Σημειωματάριο', 'Αν μια ιστορία σου θυμίζει κάποιον άλλον, ένωσέ τους. Στο τέλος της κλήσης με το «Κάτι μου θυμίζει», ή αργότερα από το σημειωματάριο. Εκεί έχεις δύο λάθη τη νύχτα.')
      + p('#ff8a96', '4:44', 'Κάποιος παίρνει και δεν μιλάει. Ό,τι κάνεις εκεί μετράει για το τέλος.'));
  }
  function confirmNew() { sheet('Από την αρχή;', '<p>Ό,τι έχεις παίξει θα σβηστεί. Τα τέλη που βρήκες μένουν.</p><button class="btn hot" data-a="reallyNew">Ναι, ξεκίνα από την αρχή</button>'); }
  function newGame() { dlg.close(); Sound.stopSong(); S = fresh(); store.del(NKEY); startNight(1); }

  /* ---------- είσοδος ---------- */
  document.addEventListener('click', ev => {
    if (ev.target === dlg) return dlg.close();
    const b = ev.target.closest('[data-a]');
    if (!b) { if (ev.target.closest('#log') && skip) skip(); return; }
    const v = b.dataset.v;
    ({
      new: () => { Sound.init(); load() ? confirmNew() : newGame(); }, reallyNew: newGame,
      cont: () => { Sound.init(); S = load(); S.phase === 'end' ? startNight(S.night + 1) : render(); }, nextNight: () => { if (S.phase === 'end') startNight(S.night + 1); }, nights, how,
      toNight: () => { const sn = store.get(NKEY); S = migrate(sn[v]); Object.keys(sn).forEach(n => { if (+n > +v) delete sn[n]; }); store.set(NKEY, sn); dlg.close(); animateFrom.id++; Sound.stopSong(); save(); render(); }, start: () => { Sound.init(); dealLines(); go('lines'); },
      home: () => { dlg.close(); animateFrom.id++; title(); },
      pick: () => { if (S.phase === 'lines') pick(v); }, say: () => { if (!S.call.done) choose(v); }, skip: () => skip && skip(),
      next: () => { if (S.phase === 'final') go('ending'); else if (S.phase === 'silent') go('end'); else if (S.round < N.times.length - 1) go('song'); else if (S.night === LAST) startFinal(); else startSilent(); },
      song: () => { S.mood = v; S.songs.push(songOf(v)[0]); go('play'); }, afterSong: () => { if (S.phase === 'play') afterSong(); },
      book: () => { sel = []; msg = ''; book(); }, sel: () => { msg = ''; sel = sel.includes(v) ? sel.filter(x => x !== v) : [...sel, v].slice(-2); const y = dlg.scrollTop, od = [...dlg.querySelectorAll('details')].map(d => d.open); book(); dlg.querySelectorAll('details').forEach((d, i) => d.open = od[i]); dlg.scrollTop = y; const f = dlg.querySelector(`[data-v="${v}"]`); f && f.focus({ preventScroll: true }); }, join,
      usenote: noteUse, used: () => { dlg.close(); useNote(v); },
      opts, close: () => dlg.close(),
      set: () => { O[b.dataset.k] = JSON.parse(v); applyOpts(); opts(); const f = dlg.querySelector(`[data-k="${b.dataset.k}"][aria-pressed=true]`); f && f.focus(); }
    })[b.dataset.a]();
  });
  dlg.addEventListener('close', () => { if (S && S.phase === 'play' && app.querySelector('.play')) { const my = token; setTimeout(() => { if (my === token && !dlg.open) afterSong(); }, 3000); } });

  applyOpts(); title();
})();
