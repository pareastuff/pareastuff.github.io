/* Το Βιβλιοπωλείο της Κυρίας Νίτσας: μηχανή. Όλη η κατάσταση είναι στο S και σώζεται σε κάθε επιλογή. */
(function () {
  'use strict';
  const KEY = 'vivliopoleio:v1', OKEY = 'vivliopoleio:opts', ASKS = 2;
  const $ = s => document.querySelector(s), app = $('#app'), dlg = $('#dlg');
  const store = {
    ok: true,
    get(k) { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { store.ok = false; } }
  };
  const O = Object.assign({ music: true, fx: true, big: false, still: matchMedia('(prefers-reduced-motion: reduce)').matches }, store.get(OKEY) || {});
  let S = null, sel = null;

  /* w εβδομάδα, p φάση, i ποιος πελάτης, given[πελάτης] = βιβλία με τη σειρά, seen/asked[πελάτης+εβδομάδα], win[εβδομάδα] */
  const PH = ['season', 'window', 'in', 'look', 'shelf', 'gave', 'last', 'pass', 'close', 'party', 'fin', 'fwin', 'fcome', 'fshelf', 'fgave', 'fclose'];
  const ALL = Object.keys(PEOPLE), PAGES = 9;
  // Παλιά μορφή: σκέτο όνομα σημαίνει ότι είναι η επίσκεψη της ίδιας εβδομάδας
  WEEKS.forEach((W, w) => W.order = W.order.map(o => Array.isArray(o) ? o : [o, w]));
  const fresh = () => ({ v: 1, w: 0, p: 'window', i: 0, win: [], y: 1, given: ALL.reduce((o, p) => (o[p] = [], o), {}), self: {}, seen: {}, asked: {}, rep: {} });
  const isBook = b => Object.prototype.hasOwnProperty.call(BOOKS, b);
  // Αποθήκευση από την πρώτη έκδοση, με τρεις πελάτες: συνεχίζει από την 4η εβδομάδα
  function migrate(s) {
    if (s && s.v === 1 && !s.y && s.given) { s.y = 1; ALL.forEach(p => { if (!s.given[p]) s.given[p] = []; }); if (s.p === 'fin') { s.w = 3; s.p = 'window'; s.i = 0; } }
    return s;
  }
  const isFree = s => s.p[0] === 'f' && s.p !== 'fin';
  function valid(s) {
    if (!s || s.v !== 1 || !WEEKS[s.w] || !PH.includes(s.p) || !(s.i >= 0) || !s.given || !s.seen || !s.asked || !s.rep || !s.self || !Array.isArray(s.win)) return false;
    if (!ALL.every(k => Array.isArray(s.given[k]) && s.given[k].every(isBook))) return false;
    if (isFree(s)) { const f = s.fr; return !!(f && f.n >= 0 && Array.isArray(f.who) && f.who.length && f.who.every(p => PEOPLE[p] && f.sh[p]) && f.got && f.told && Array.isArray(f.win) && s.i < f.who.length && (s.p === 'fwin' || (isBook(f.book) && DECOR[f.decor])) && ALL.every(p => s.given[p].length >= 2)); }
    const O = WEEKS[s.w].order; if (s.i >= O.length) return false;
    const before = s.p === 'window' || s.p === 'season', after = ['pass', 'close', 'party', 'fin'].includes(s.p), day = s.win[s.w];
    if (!before && !(day && isBook(day.book) && DECOR[day.decor])) return false;
    return ALL.every(p => { // κάθε πελάτης έχει πάρει όσα βιβλία λέει το πρόγραμμα
      let n = 0; WEEKS.forEach((W, w) => W.order.forEach(([q, k], i) => { if (q === p && k < 2 && (w < s.w || (w === s.w && !before && (after || i < s.i || (i === s.i && s.p === 'gave'))))) n++; }));
      return s.given[p].length === n;
    });
  }
  const load = () => { try { const s = migrate(store.get(KEY)); return valid(s) ? s : null; } catch (e) { return null; } };
  const save = () => store.set(KEY, S);
  const order = () => WEEKS[S.w].order, id = () => isFree(S) ? S.fr.who[S.i] : order()[S.i][0], kth = () => order()[S.i][1], me = () => PEOPLE[id()], vis = () => me().v[kth()], tag = () => id() + kth();
  const week = () => isFree(S) ? WEEKS.length + S.fr.n : S.w, sea = () => Math.floor(week() / 4) % 4;
  const fem = p => PEOPLE[p].g === 'f', low = t => t[0].toLowerCase() + t.slice(1);
  const decOf = () => isFree(S) ? S.fr.decor : S.win[S.w].decor, winOf = () => isFree(S) ? S.fr.book : S.win[S.w].book;

  // Ο τόνος των κεφαλαίων (Έ, Ή, Ό) τρώει το κενό πριν από αυτά: βάζουμε λίγο αέρα ακόμα
  (function air(o) { Object.keys(o).forEach(k => { if (typeof o[k] === 'string') o[k] = o[k].replace(/ (?=[ΆΈΉΊΌΎΏ])/g, '\u2009 '); else if (o[k] && typeof o[k] === 'object') air(o[k]); }); })({ BOOKS, PEOPLE, WEEKS, PARTY, FREE, SEASONS });

  /* ---------- κομμάτια ---------- */
  const I = {
    book: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><path d="M6 3h13v18H6zM6 3v18M3 7h4M3 12h4M3 17h4M10 8h6M10 12h6"/></svg>',
    gear: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M4 7h9M19 7h1M4 17h1M11 17h9"/><circle cx="16" cy="7" r="3"/><circle cx="8" cy="17" r="3"/></svg>'
  };
  const tools = `<div class="tools"><button class="ic" data-a="notes" aria-label="Τετράδιο">${I.book}</button><button class="ic" data-a="opts" aria-label="Ρυθμίσεις">${I.gear}</button></div>`;
  const text = (ls, from) => ls.map((l, i) => `<p style="--i:${i + (from || 0)}" class="${l[0] === '_' ? 'nar' : 'say'}">${l[0] === '_' ? l.slice(1) : l}</p>`).join('');
  const nth = w => w + 1 + 'η';
  const label = () => `${SEASONS[sea()].n}, ${nth(week())}`;
  // Η σκηνή κόβεται στο πάνω μέρος (YMax slice), άρα τα σημεία μετράνε από κάτω
  const scene = (svg, extra) => `<div class="scene">${svg}${extra || ''}<span class="tag">${S.p === 'party' || S.p === 'fin' ? 'Η βραδιά' : label()}</span>${tools}</div>`;
  // βροχή το φθινόπωρο, χιόνι τον χειμώνα, την άνοιξη πότε βροχή πότε πέταλα, το καλοκαίρι μία μπόρα στις τέσσερις
  const sky = () => { const w = week(); return ['', 'snow', w % 2 ? 'petal' : '', w % 4 === 2 ? '' : 'none'][sea()]; };
  const RAIN = () => `<div class="rain ${sky()}" data-r="26,30,110,162"><i></i></div>`, WRAIN = () => `<div class="rain ${sky()}" data-r="28,46,334,212" style="opacity:.55"><i></i></div>`;
  function place() { // βροχή και κύκλοι πάνω στη ζωγραφιά, σε όποιο μέγεθος κι αν είναι
    const sc = app.querySelector('.page:not(.turn) .scene'); if (!sc) return;
    const W = sc.clientWidth, H = sc.clientHeight, k = Math.max(W / 390, H / 320), ox = (W - 390 * k) / 2, oy = H - 320 * k;
    sc.querySelectorAll('.spot').forEach(e => { const [x, y] = ART.spot(id(), kth(), e.dataset.v); e.style.left = ox + x * k + 'px'; e.style.top = oy + y * k + 'px'; });
    sc.querySelectorAll('.rain').forEach(e => { const [x, y, w, h] = e.dataset.r.split(',').map(Number); Object.assign(e.style, { left: ox + x * k + 'px', top: oy + y * k + 'px', width: w * k + 'px', height: h * k + 'px' }); });
  }
  addEventListener('resize', place);

  // Νέα οθόνη: η παλιά σελίδα γυρίζει και φεύγει. Με flip=false αλλάζει μόνο το περιεχόμενο
  function show(html, cls, flip) {
    const old = app.querySelector('.page:not(.turn)'), y = flip === false && old ? (old.querySelector('.main') || {}).scrollTop : 0;
    app.querySelectorAll('.turn').forEach(e => e.remove());
    const pg = document.createElement('main'); pg.className = 'page ' + (cls || ''); pg.innerHTML = html;
    if (old && flip !== false && !O.still) {
      old.classList.add('turn'); old.inert = true; old.setAttribute('aria-hidden', 'true');
      const gone = () => old.remove(); old.addEventListener('animationend', e => { if (e.target === old) gone(); }); setTimeout(gone, 900); Sound.page();
    } else if (old) old.remove();
    app.prepend(pg); place();
    const m = pg.querySelector('.main');
    if (flip === false) { pg.querySelectorAll('.main>p').forEach(p => p.style.animation = 'none'); if (m) m.scrollTop = y; }
    else { const h = pg.querySelector('h1,h2') || m; if (h) { h.tabIndex = -1; h.style.outline = 'none'; h.focus({ preventScroll: true }); } }
    if (m) { m.addEventListener('scroll', more, { passive: true }); requestAnimationFrame(more); }
    return pg;
  }
  // Αν το κείμενο συνεχίζει κάτω από το ορατό σημείο, το λέει ένα κουμπί
  function more() {
    const pg = app.querySelector('.page:not(.turn)'), m = pg && pg.querySelector('.main'); if (!m) return;
    const hid = m.scrollHeight - m.scrollTop - m.clientHeight > 24; let d = pg.querySelector('.down');
    if (!hid) { if (d) d.remove(); return; }
    if (!d) { d = document.createElement('button'); d.className = 'down'; d.dataset.a = 'down'; d.setAttribute('aria-label', 'Πιο κάτω'); d.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.600" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 4v15M5 13l7 7 7-7"/></svg>'; pg.append(d); }
    d.style.bottom = pg.clientHeight - m.offsetTop - m.offsetHeight + 8 + 'px';
  }
  addEventListener('resize', more);
  function go(p) { S.p = p; sel = null; save(); render(); }
  function render(flip) { ART.season = sea(); Sound.weather(sky() === '' ? 1 : 0); ({ season, window: morning, in: enter, look, shelf, gave, last, pass, close, party, fin, fwin: freeMorning, fcome: freeCome, fshelf: freeShelf, fgave: freeGave, fclose: freeClose })[S.p](flip); }

  /* ---------- αρχική ---------- */
  function title() {
    const sv = load(); S = null; ART.season = 0; Sound.weather(1);
    show(`${ART.title()}<div class="rain" id="trn"><i></i></div><h1><span>Το</span><span>Βιβλιοπωλείο</span><span>της Κυρίας Νίτσας</span></h1>
<div class="foot"><p>Κάποιος μπαίνει στενοχωρημένος και του διαλέγεις ένα βιβλίο. Την άλλη εβδομάδα γυρνάει και σου λέει τι άλλαξε. Χωρίς βιασύνη.</p>
${sv ? `<button class="cta" data-a="cont">${sv.p === 'fin' ? 'Συνέχισε, μετά τη βραδιά' : `Συνέχισε, ${nth(isFree(sv) ? WEEKS.length + sv.fr.n : sv.w)} εβδομάδα`}</button>` : '<button class="cta" data-a="new">Πάμε!</button>'}
<div class="duo">${sv ? '<button class="txt" data-a="new">Από την αρχή</button>' : ''}<button class="txt" data-a="how">Πώς παίζεται</button><button class="txt" data-a="opts">Ρυθμίσεις</button></div></div>`, 'title');
    fitTitle();
  }
  function fitTitle() {
    const bg = app.querySelector('.title:not(.turn) .bg'), r = $('#trn'); if (!bg) return;
    const f = app.querySelector('.title .foot').offsetHeight, H = app.clientHeight - f + 12, W = app.clientWidth, k = Math.max(W / 390, H / 620);
    bg.style.height = H + 'px'; const ox = (W - 390 * k) / 2;
    // σε χαμηλή οθόνη κρατάμε τη γάτα μέσα στο κάδρο και κόβουμε από πάνω
    bg.setAttribute('preserveAspectRatio', 'xMidYMax slice'); const oy = H - 620 * k;
    Object.assign(r.style, { left: ox + 33 * k + 'px', top: Math.max(0, oy + 170 * k) + 'px', width: 324 * k + 'px', height: Math.min(197 * k, oy + 367 * k) + 'px' });
    app.querySelector('.title h1').style.top = Math.max(14, oy + 50 * k) + 'px';
  }
  addEventListener('resize', fitTitle);

  /* ---------- πρωί: βιτρίνα ---------- */
  let vit = { book: null, decor: null };
  function winPage(o, flip) { // κοινή για τον χρόνο και για το ελεύθερο παιχνίδι
    const ok = vit.book && vit.decor;
    show(scene(ART.vitrine(vit.book, vit.decor), WRAIN()) + `<div class="main"><div class="memo">${o.note}<b>Νίτσα</b></div>
<h3>${o.q}</h3><div class="choose">${o.win.map(b => `<button class="bk" data-a="wbook" data-v="${b}" aria-pressed="${vit.book === b}" aria-label="${BOOKS[b].t}">${ART.cover(b)}</button>`).join('')}</div>
<p class="nar">${vit.book ? `«${BOOKS[vit.book].t}». ${BOOKS[vit.book].x}` : o.hint}</p>
<h3>Και δίπλα;</h3><div class="dec">${SEASONS[sea()].decor.map(d => `<button data-a="wdec" data-v="${d}" aria-pressed="${vit.decor === d}">${DECOR[d][0]}</button>`).join('')}</div></div>
<div class="foot"><button class="cta" data-a="open" ${ok ? '' : 'disabled'}>${ok ? 'Άνοιξε το μαγαζί' : vit.book ? 'Διάλεξε και κάτι δίπλα του' : 'Διάλεξε ένα βιβλίο'}</button></div>`, '', flip);
  }
  const winList = () => isFree(S) ? S.fr.win : WEEKS[S.w].win;
  function morning(flip) {
    const W = WEEKS[S.w];
    winPage({ note: W.note, win: W.win, q: W.last ? 'Ποιο θα διαβάσει κάποιος δυνατά, απόψε;' : 'Ποιο βιβλίο μπαίνει στη βιτρίνα;', hint: W.last ? 'Θα μείνει στη βιτρίνα ως το βράδυ.' : 'Σήμερα θα μπορείς να το δώσεις σε όποιον θέλεις.' }, flip);
  }
  function season() {
    const Q = SEASONS[sea()];
    show(scene(ART.empty(), RAIN()) + `<div class="main"><h2>${Q.n}</h2><p>${Q.x}</p></div><div class="foot"><button class="cta" data-a="towin">Άνοιξε τα παντζούρια</button></div>`);
  }

  /* ---------- πελάτης ---------- */
  const lastBook = () => S.given[id()][kth() - 1];
  function backText() { // τι άλλαξε με το βιβλίο της προηγούμενης εβδομάδας
    const b = lastBook(); return b ? me().back[b] : [];
  }
  const dir = k => BOOKS[S.given[id()][k]].d;
  function enter() {
    const v = vis(), b = lastBook(), first = S.i === 0 ? [`_Πριν μπει, στάθηκε έξω και κοίταξε ${DECOR[decOf()][1]}.`] : [];
    if (tag() !== 'renia0') Sound.bell();
    const ls = first.concat(v.in), back = kth() === 2 ? backText().concat(v.old[dir(0)]) : backText();
    show(scene(ART.shop(id(), kth()), RAIN()) + `<div class="main"><h2>${me().n}</h2>${text(ls)}${b ? `<h3>Πήρε «${BOOKS[b].t}»</h3>${text(back, ls.length)}` : ''}</div>
<div class="foot"><button class="cta" data-a="${kth() === 2 ? 'tolast' : 'tolook'}">${kth() === 2 ? 'Και μετά;' : b ? `Άκουσέ ${fem(id()) ? 'την' : 'τον'} λίγο ακόμα` : 'Παρατήρησε'}</button></div>`);
  }
  function look(flip) {
    const v = vis(), k = tag(), seen = S.seen[k] || [], asked = S.asked[k] || [], left = ASKS - asked.length;
    const spots = v.look.map(l => `<button class="spot ${seen.includes(l[0]) ? 'on' : ''}" data-a="see" data-v="${l[0]}" aria-label="Πρόσεξε: ${l[1]}"><i></i></button>`).join('');
    const open = v.ask.map((q, i) => [q, i]).filter(([q, i]) => !asked.includes(i) && (!q[2] || seen.includes(q[2])));
    show(scene(ART.shop(id(), kth()), RAIN() + spots) + `<div class="main"><h2>${me().n}</h2>${v.then ? text(v.then) : ''}
${seen.length ? '' : '<p class="nar">Πάτα τους κύκλους για να προσέξεις κάτι. Μετά κάνε έως δύο ερωτήσεις.</p>'}
${seen.map(s => { const l = v.look.find(x => x[0] === s); return `<div class="seen"><b>${l[1]}.</b> ${l[2]}</div>`; }).join('')}
${asked.map(i => `<p class="asked">${v.ask[i][0]}</p>${text(v.ask[i][1])}`).join('')}
${left ? `<h3>${left === 2 ? 'Δύο ερωτήσεις' : 'Άλλη μία ερώτηση'}</h3><div class="qs">${open.map(([q, i]) => `<button class="btn" data-a="ask" data-v="${i}">${q[0]}</button>`).join('')}</div>` : ''}</div>
<div class="foot"><button class="cta" data-a="toshelf">${id() === 'renia' ? 'Πήγαινε στα ράφια' : 'Διάλεξε βιβλίο'}</button></div>`, '', flip);
  }
  const offered = () => { // το ράφι της ημέρας, συν το βιβλίο της βιτρίνας, χωρίς ό,τι έχει ήδη πάρει
    const l = vis().shelf.slice(), w = winOf(); if (!l.includes(w)) l.push(w);
    const had = l.filter(b => !S.given[id()].includes(b));
    while (had.length > 5) had.splice(had.findIndex(b => b !== w && b !== vis().cat), 1);
    return had;
  };
  const catOn = l => l.includes(vis().cat) ? vis().cat : l[0];
  function shelf(flip) { shelfPage(offered(), catOn(offered()), me().pick, 'tolook', flip); }
  function shelfPage(l, c, q, back, flip) {
    const n = l.length > 4 ? 3 : l.length === 4 ? 2 : 3, rows = [l.slice(0, n), l.slice(n)].filter(r => r.length), b = sel && BOOKS[sel], P = me();
    const bk = x => `<button class="bk" data-a="book" data-v="${x}" aria-pressed="${sel === x}" aria-label="${BOOKS[x].t}${x === c ? '. Ο Κόμμας κάθεται πάνω του' : ''}">${ART.cover(x)}${x === c ? ART.catSvg() : ''}${x === winOf() ? '<em>βιτρίνα</em>' : ''}</button>`;
    const pg = show(`<div class="hd"><h2>${q}</h2>${tools}</div><div class="main">${rows.map(r => `<div class="row ${r.includes(c) ? 'k' : ''}">${r.map(bk).join('')}</div>`).join('')}</div>
<div class="det">${b ? `<div><h3>${b.t}</h3><p class="by">${b.by}</p></div><p>${b.x}</p><div class="attr">${b.a.map(a => `<span>${a}</span>`).join('')}</div>${sel === c ? '<p class="nar">Ο Κόμμας το συστήνει. Με το σώμα του.</p>' : ''}<button class="cta" data-a="give">${!isFree(S) && P.give || (fem(id()) ? 'Δώσ’ της αυτό' : 'Δώσ’ του αυτό')}</button>`
      : `<p>Πάτα ένα βιβλίο για να δεις τι έχει μέσα. Δεν υπάρχει λάθος.</p>${P.self && !isFree(S) ? '<button class="btn" data-a="self">Μην αφήσεις τίποτα. Άσ’ την να διαλέξει μόνη της.</button>' : ''}<button class="txt" data-a="${back}">Πίσω ${low(P.to)}</button>`}</div>`, 'shelfp', flip);
    if (flip === false && sel) pg.querySelector(`[data-v="${sel}"]`).focus({ preventScroll: true });
  }
  const nextLabel = () => S.i < order().length - 1 ? 'Χτυπάει το κουδουνάκι' : WEEKS[S.w].last ? 'Βραδιάζει' : WEEKS[S.w].pass ? 'Κάποιος περνάει' : 'Κλείσε το μαγαζί';
  function give(b, self) { S.given[id()].push(b); if (self) S.self[tag()] = 1; go('gave'); }
  function gave() {
    const v = vis(), b = S.given[id()][kth()], r = S.self[tag()] ? v.re.self : v.re[b] || v.re['*'];
    show(scene(ART.shop(id(), kth()), RAIN()) + `<div class="main"><h2>«${BOOKS[b].t}»</h2>${text(r.map(x => x.replace('{b}', BOOKS[b].t)).concat(v.out))}</div>
<div class="foot"><button class="cta" data-a="next">${nextLabel()}</button></div>`);
  }
  function last(flip) {
    const v = vis(), k = tag(), r = S.rep[k], fos = S.win[2].book === 'fos';
    let ls = v.end[dir(1)]; if (v.sold) ls = ls.concat(fos ? v.sold : v.kept); ls = ls.concat(v.offer);
    const after = r === undefined ? [] : v.reply[r][1].concat(v.tail || [], v.fos && fos ? v.fos : []);
    const pg = show(scene(ART.shop(id(), kth()), RAIN()) + `<div class="main"><h2>${me().n}</h2>${text(ls)}
${r === undefined ? `<div class="qs">${v.reply.map((x, i) => `<button class="btn" data-a="reply" data-v="${i}">${x[0]}</button>`).join('')}</div>` : `<p class="asked">${v.reply[r][0]}.</p>${text(after)}`}</div>
${r === undefined ? '' : `<div class="foot"><button class="cta" data-a="next">${nextLabel()}</button></div>`}`, '', flip);
    if (flip === false) { const a = pg.querySelector('.asked'); if (a) a.scrollIntoView({ block: 'start' }); }
  }

  /* ---------- ένας παλιός πελάτης περνάει ---------- */
  function pass() {
    const [p, t] = WEEKS[S.w].pass;
    show(scene(ART.shop(p, 9), RAIN()) + `<div class="main"><h2>${PEOPLE[p].n}</h2>${text(t[BOOKS[S.given[p][1]].d])}</div><div class="foot"><button class="cta" data-a="toclose">Κλείσε το μαγαζί</button></div>`);
  }

  /* ---------- βράδυ ---------- */
  const soldRow = (p, b) => `<div class="sold">${ART.cover(b)}<p>${PEOPLE[p].to}<br><b>${BOOKS[b].t}</b></p></div>`;
  function closePage(o) {
    show(scene(ART.night(o.at, o.win), o.at === 'win' ? WRAIN() : RAIN()) + `<div class="main"><h2>Κλείνεις</h2><p class="nar">Ψάχνεις τον Κόμμα για να του πεις καληνύχτα.</p><p>${o.cat}</p>
${o.list ? `<h3>Έφυγαν σήμερα</h3>${o.list}` : '<p>Σήμερα δεν διάλεξες βιβλίο για κανέναν. Ήρθαν έτσι.</p>'}</div><div class="foot"><button class="cta" data-a="nextweek">Μια εβδομάδα μετά</button></div>`);
  }
  function close() {
    const W = WEEKS[S.w], win = S.win[S.w];
    closePage({ at: W.at, win, cat: typeof W.cat === 'string' ? W.cat : W.cat[win.decor], list: W.order.filter(o => o[1] < 2).map(([p, k]) => soldRow(p, S.given[p][k])).join('') });
  }

  /* ---------- η βραδιά ---------- */
  function tone() { // ποιες λέξεις διάλεξες περισσότερο, στα 32 βιβλία του χρόνου
    const n = { act: 0, feel: 0, light: 0 }; ALL.forEach(p => S.given[p].slice(0, 2).forEach(b => n[BOOKS[b].d]++));
    const l = Object.keys(n).sort((a, b) => n[b] - n[a]); return n[l[0]] - n[l[1]] >= 3 ? l[0] : 'mix';
  }
  function party(flip) {
    const g = S.pg || 0, P = PARTY; let pic, h, body, cta = 'Γύρνα σελίδα';
    if (g === 0) { pic = ART.together(['nitsa']); h = 'Απόψε'; body = text(P.start); }
    else if (g < 5) { const [n, who] = P.groups[g - 1]; pic = ART.together(who); h = n; body = text(who.map(p => '_' + PEOPLE[p].party[BOOKS[S.given[p][1]].d])); }
    else if (g === 5) { const [who, t] = P.read[S.win[S.w].book]; pic = ART.together([who]); h = `«${BOOKS[S.win[S.w].book].t}»`; body = text(t); }
    else if (g === 6) { pic = ART.together(['nitsa', 'antonis', 'renia', 'toula']); h = 'Αργά'; body = text(P.tone[tone()]); }
    else if (g === 7) { const b = S.given.antonis[0]; pic = ART.night('table'); h = 'Ο Κόμμας'; body = `<div class="center">${ART.cover(b)}${ART.catSvg()}</div>` + text(P.cat.map(x => x.replace('{b}', BOOKS[b].t).replace('{to}', low(PEOPLE.antonis.to)))); }
    else {
      const r = S.rep.key; pic = ART.together(['nitsa']); h = 'Το κλειδί'; cta = r === undefined ? '' : 'Σβήσε το φως';
      body = text(P.key) + (r === undefined ? `<div class="qs">${P.ask.map((x, i) => `<button class="btn" data-a="keyr" data-v="${i}">${x[0]}</button>`).join('')}</div>` : `<p class="asked">${P.ask[r][0]}</p>${text(P.ask[r][1])}`);
    }
    const pg = show(scene(pic) + `<div class="main"><h2>${h}</h2>${body}</div>${cta ? `<div class="foot"><button class="cta" data-a="pnext">${cta}</button></div>` : ''}`, '', flip);
    if (flip === false) { const a = pg.querySelector('.asked'); if (a) a.scrollIntoView({ block: 'start' }); }
  }
  function fin() {
    show(scene(ART.empty()) + `<div class="main"><h2>Ένας χρόνος</h2><p>Δεκαέξι άνθρωποι, τριάντα δύο βιβλία. Με άλλα βιβλία θα σου έλεγαν άλλα.</p>
${ALL.map(p => `<div class="who"><h3>${PEOPLE[p].n}</h3><p>${S.given[p].slice(0, 2).map(b => BOOKS[b].t).join('<br>')}</p></div>`).join('')}</div>
<div class="foot"><button class="cta" data-a="tofree">Κράτα το ανοιχτό</button><button class="txt" data-a="home">Αρχική οθόνη</button></div>`);
  }

  /* ---------- ελεύθερο παιχνίδι: όσο θέλεις, με όσα βιβλία δεν έχουν πάρει ακόμα ---------- */
  const mixed = l => { l = l.slice(); for (let i = l.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [l[i], l[j]] = [l[j], l[i]]; } return l; };
  const pool = p => { const f = S.fr, g = S.given[p]; return Object.keys(PEOPLE[p].back).filter(b => !SKIP[p].includes(b) && !(f.got[p] || []).includes(b) && b !== g[g.length - 1] && (f.again || !g.slice(0, 2).includes(b))); };
  const owes = p => S.fr.told[p] !== S.given[p].length; // έχει να σου πει για το τελευταίο του βιβλίο
  function freeWeek(n) {
    const f = S.fr || (S.fr = { got: {}, told: ALL.reduce((o, p) => (o[p] = S.given[p].length, o), {}), again: 0 }); f.n = n;
    let can = ALL.filter(p => pool(p).length >= 3);
    if (can.length < 3) { f.got = {}; f.again = 1; can = ALL.filter(p => pool(p).length >= 3); } // τα πήραν όλα: ξαναδιαβάζουν
    const back = mixed(ALL.filter(owes)).slice(0, 2), prev = f.who || [], rest = mixed(can.filter(p => !back.includes(p))).sort((a, b) => prev.includes(a) - prev.includes(b));
    f.who = mixed(back.concat(rest.slice(0, 3 - back.length))); f.sh = {};
    f.who.forEach(p => f.sh[p] = pool(p).length < 3 ? [] : mixed(pool(p)).slice(0, 4));
    f.win = mixed([...new Set([].concat(...f.who.map(p => f.sh[p].length ? pool(p) : [])))]).slice(0, 3); f.note = Math.floor(n % FREE.notes.length); f.cat = (n * 3 + 1) % FREE.cats.length; f.book = f.decor = null;
    S.i = 0; vit = { book: null, decor: null }; delete S.vit; go('fwin');
  }
  const freeOffer = () => { const p = id(), l = S.fr.sh[p].slice(); if (l.length && !l.includes(S.fr.book) && pool(p).includes(S.fr.book)) l.push(S.fr.book); return l; };
  function freeMorning(flip) { winPage({ note: FREE.notes[S.fr.note], win: S.fr.win, q: 'Ποιο βιβλίο μπαίνει στη βιτρίνα;', hint: 'Κάποιος από τους σημερινούς θα το προσέξει.' }, flip); }
  function freeCome() {
    const p = id(), g = S.given[p], b = owes(p) && g[g.length - 1], has = S.fr.sh[p].length; Sound.bell();
    const hi = [PEOPLE[p].free[(S.fr.n + S.i) % PEOPLE[p].free.length]];
    show(scene(ART.shop(p, 9), RAIN()) + `<div class="main"><h2>${PEOPLE[p].n}</h2>${text(hi)}${b ? `<h3>Πήρε «${BOOKS[b].t}»</h3>${text(PEOPLE[p].back[b], 1)}` : ''}${has ? '' : '<p class="nar">Σήμερα δεν θέλει βιβλίο. Ήρθε να σου το πει.</p>'}</div>
<div class="foot"><button class="cta" data-a="${has ? 'fshelf' : 'fnext'}">${has ? 'Διάλεξε βιβλίο' : 'Τα λέμε'}</button></div>`);
  }
  function freeShelf(flip) { const l = freeOffer(); shelfPage(l, l[S.fr.n % l.length], fem(id()) ? 'Τι της δίνεις;' : 'Τι του δίνεις;', 'fback', flip); }
  const THANKS = ['_Το βάζει κάτω από τη μασχάλη και κάθεται λίγο ακόμα.', '_Διαβάζει την πρώτη σελίδα όρθιος, δίπλα στο τζάμι.', '_Ο Κόμμας μυρίζει το βιβλίο και δίνει την άδεια.'];
  function freeGave() {
    const p = id(), g = S.given[p], t = THANKS[(S.fr.n + S.i) % 3];
    show(scene(ART.shop(p, 9), RAIN()) + `<div class="main"><h2>«${BOOKS[g[g.length - 1]].t}»</h2>${text([fem(p) ? t.replace('όρθιος', 'όρθια') : t])}</div><div class="foot"><button class="cta" data-a="fnext">${S.i < S.fr.who.length - 1 ? 'Χτυπάει το κουδουνάκι' : 'Κλείσε το μαγαζί'}</button></div>`);
  }
  function freeClose() {
    const c = FREE.cats[S.fr.cat];
    closePage({ at: c[1], win: { book: S.fr.book, decor: S.fr.decor }, cat: c[0], list: S.fr.who.filter(owes).map(p => soldRow(p, S.given[p][S.given[p].length - 1])).join('') });
  }

  /* ---------- παράθυρα ---------- */
  function sheet(t, body) { dlg.innerHTML = `<div class="sheet"><header><h2 id="dlgT">${t}</h2><button class="btn" data-a="close">Κλείσε</button></header>${body}</div>`; if (!dlg.open) dlg.showModal(); }
  function notes() {
    const wk = (p, k) => WEEKS.findIndex(W => W.order.some(o => o[0] === p && o[1] === k));
    const out = ALL.slice().sort((a, b) => wk(b, 0) - wk(a, 0)).map(p => {
      const P = PEOPLE[p]; let h = '';
      P.v.forEach((v, w) => {
        const sn = S.seen[p + w] || [], g = S.given[p][w];
        if (sn.length) h += sn.map(s => `<p>${v.look.find(x => x[0] === s)[2]}</p>`).join('');
        (S.asked[p + w] || []).forEach(i => h += `<p><b>${v.ask[i][0]}</b> ${v.ask[i][1].map(x => x.replace(/^_/, '')).join(' ')}</p>`);
        if (g) h += `<div class="sold">${ART.cover(g)}<p>${nth(wk(p, w))} εβδομάδα<br><b>${BOOKS[g].t}</b></p></div>`;
      });
      if (S.given[p].length > 2) h += `<p>Και μετά: ${S.given[p].slice(2).map(b => `«${BOOKS[b].t}»`).join(', ')}.</p>`;
      return h ? `<div class="who"><h3>${P.n}</h3>${h}</div>` : '';
    }).join('');
    sheet('Τετράδιο', out || '<p>Άδειο ακόμα. Γράφονται εδώ όσα πρόσεξες και τα βιβλία που έδωσες.</p>');
  }
  function opts() {
    const seg = k => `<div class="seg" role="group">${[[true, 'Ναι'], [false, 'Όχι']].map(([v, t]) => `<button data-a="set" data-k="${k}" data-v="${v}" aria-pressed="${O[k] === v}">${t}</button>`).join('')}</div>`;
    sheet('Ρυθμίσεις', [['music', 'Πιάνο'], ['fx', 'Βροχή και ήχοι'], ['big', 'Μεγάλα γράμματα'], ['still', 'Λιγότερη κίνηση']].map(r => `<div class="set">${r[1]} ${seg(r[0])}</div>`).join('') + `<p class="nar">${store.ok ? 'Το παιχνίδι σώζεται μόνο του, σε κάθε επιλογή.' : 'Ο browser δεν επιτρέπει αποθήκευση. Αν κλείσεις τη σελίδα, θα χαθεί η συνέχεια.'}</p>${S ? '<button class="btn" data-a="how">Πώς παίζεται</button><button class="btn" data-a="home">Αρχική οθόνη</button>' : ''}`);
  }
  const how = () => sheet('Πώς παίζεται', ['Κάθε μέρα που ανοίγεις είναι μια εβδομάδα μετά. Στολίζεις τη βιτρίνα, και το βιβλίο που βάζεις εκεί μπορείς να το δώσεις σε όποιον έρθει.', 'Πάτα τους κύκλους για να προσέξεις κάτι πάνω στον πελάτη. Καμιά φορά σου δίνει καινούργια ερώτηση. Ερωτήσεις έχεις δύο.', 'Κάθε βιβλίο έχει τρεις λέξεις. Το πιο χαρούμενο δεν είναι πάντα αυτό που χρειάζεται κάποιος.', 'Λάθος βιβλίο δεν υπάρχει. Υπάρχει άλλη συνέχεια.', 'Ο Κόμμας έχει γνώμη. Συνήθως άδικη.', 'Ο χρόνος έχει δεκαέξι εβδομάδες και τελειώνει με μια βραδιά στο μαγαζί. Μετά συνεχίζεις όσο θέλεις.'].map(x => `<p>${x}</p>`).join(''));
  function applyOpts() { document.body.classList.toggle('big', O.big); document.body.classList.toggle('still', O.still); Sound.set({ music: O.music, fx: O.fx }); store.set(OKEY, O); place(); if (!S) fitTitle(); }
  function newGame() { if (dlg.open) dlg.close(); S = fresh(); vit = { book: null, decor: null }; sel = null; save(); render(); }

  const push = (o, k, v) => { const l = o[k] || (o[k] = []); if (!l.includes(v)) l.push(v); };
  const toEnd = () => { const m = app.querySelector('.page:not(.turn) .main'); if (m) m.scrollTop = m.scrollHeight; };
  document.addEventListener('click', ev => {
    if (ev.target === dlg) return dlg.close();
    const b = ev.target.closest('[data-a]'); if (!b || b.disabled || b.closest('.turn')) return;
    const v = b.dataset.v; Sound.init();
    const A = {
      new: () => load() ? sheet('Από την αρχή;', '<p>Ό,τι έχεις παίξει θα σβηστεί.</p><button class="cta" data-a="really">Ναι, από την αρχή</button>') : newGame(), really: newGame,
      cont: () => { S = load(); if (!S) return title(); vit = (S.p === 'window' || S.p === 'fwin') && S.vit && winList().includes(S.vit.book || winList()[0]) ? S.vit : { book: null, decor: null }; sel = null; render(); },
      down: () => { const m = app.querySelector('.page:not(.turn) .main'); m.scrollBy({ top: m.clientHeight * .8, behavior: O.still ? 'auto' : 'smooth' }); },
      home: () => { if (dlg.open) dlg.close(); title(); }, how, opts, notes, close: () => dlg.close(),
      wbook: () => { vit.book = v; S.vit = vit; save(); Sound.pick(); render(false); refocus(v); }, wdec: () => { vit.decor = v; S.vit = vit; save(); Sound.pick(); render(false); refocus(v); },
      towin: () => go('window'),
      open: () => { if (!(vit.book && vit.decor)) return; if (S.p === 'fwin') { S.fr.book = vit.book; S.fr.decor = vit.decor; delete S.vit; S.i = 0; return go('fcome'); } S.win[S.w] = { book: vit.book, decor: vit.decor }; delete S.vit; S.i = 0; go('in'); },
      tolook: () => go('look'), tolast: () => go('last'), toshelf: () => go('shelf'),
      see: () => { push(S.seen, tag(), v); save(); Sound.pick(); look(false); const e = [...app.querySelectorAll('.page:not(.turn) .seen')].pop(); if (e) e.scrollIntoView({ block: 'nearest' }); refocus(v); },
      ask: () => { if ((S.asked[tag()] || []).length < ASKS) { push(S.asked, tag(), +v); save(); look(false); toEnd(); } },
      book: () => { sel = sel === v ? null : v; Sound.pick(); render(false); },
      give: () => {
        if (S.p === 'shelf' && offered().includes(sel)) give(sel);
        else if (S.p === 'fshelf' && freeOffer().includes(sel)) { const p = id(); S.fr.told[p] = S.given[p].length; S.given[p].push(sel); (S.fr.got[p] || (S.fr.got[p] = [])).push(sel); go('fgave'); }
      },
      fshelf: () => go('fshelf'), fback: () => go('fcome'),
      fnext: () => { const p = id(); if (S.p === 'fcome') S.fr.told[p] = S.given[p].length; if (S.i < S.fr.who.length - 1) { S.i++; go('fcome'); } else go('fclose'); },
      tofree: () => { if (S.p === 'fin') freeWeek(0); }, toclose: () => go('close'),
      pnext: () => { if (S.p !== 'party') return; S.pg = (S.pg || 0) + 1; if (S.pg < PAGES) go('party'); else { delete S.pg; go('fin'); } },
      keyr: () => { if (S.rep.key === undefined) { S.rep.key = +v; save(); party(false); } },
      self: () => { if (S.p === 'shelf') give(me().self.find(x => !S.given[id()].includes(x)), true); },
      reply: () => { if (S.rep[tag()] === undefined) { S.rep[tag()] = +v; save(); last(false); } },
      next: () => { if (S.i < order().length - 1) { S.i++; go('in'); } else if (WEEKS[S.w].last) { S.pg = 0; go('party'); } else go(WEEKS[S.w].pass ? 'pass' : 'close'); },
      nextweek: () => { if (S.p === 'fclose') return freeWeek(S.fr.n + 1); if (S.p !== 'close') return; S.w++; S.i = 0; vit = { book: null, decor: null }; delete S.vit; go(S.w % 4 === 0 ? 'season' : 'window'); },
      set: () => { O[b.dataset.k] = v === 'true'; applyOpts(); opts(); const f = dlg.querySelector(`[data-k="${b.dataset.k}"][aria-pressed=true]`); if (f) f.focus(); }
    };
    A[b.dataset.a]();
  });
  function refocus(v) { const e = app.querySelector(`.page:not(.turn) [data-v="${v}"]`); if (e) e.focus({ preventScroll: true }); }

  applyOpts(); title();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { if (!S) fitTitle(); });
})();
