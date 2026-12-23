/* Βάση διεπαφής: πλοήγηση, παράθυρα, συμβουλές */
(function (r) {
  var SO = r.SO, E = SO.E, D = SO.D, G = SO.G, X = SO.Store, U = SO.UI = {}, A = U.A = {}, V = U.V = {};
  var esc = U.esc = G.esc, eur = E.eur, $ = function (q) { return document.querySelector(q); };
  U.S = null; U.slot = 0; U.scr = 'title'; U.arg = {};
  U.unl = function (k) { var S = U.S; if (S.unlocked.all) return true; return S.shows >= ({ deal: 1, plan: 1, show: 1, moments: 1, songs: 1, budget: 1, lineup: 2 }[k] || 0); };
  U.maxProds = function () { var S = U.S; return S.unlocked.all ? 3 : S.shows < 1 ? 1 : S.shows < 2 ? 2 : 3; };
  U.save = function () { if (U.S && !U.demo) X.save(U.S, U.slot); };
  U.go = function (scr, arg) { U.leave && U.leave(); U.leave = null; U.scr = scr; U.arg = arg || {}; if (U.S) { U.S.at_ = null; } U.render(); r.scrollTo(0, 0); };
  U.dark = { deal: 1, rider: 1, show: 1, moments: 1, songs: 1, night: 1, own: 0 };
  U.nonav = { title: 1, slots: 1, setup: 1, bio: 1, firm: 1, pick: 1, night: 1, over: 1, own: 0, share: 1 };
  U.render = function () {
    var S = U.S, h = V[U.scr](U.arg), nav = S && !U.nonav[U.scr] && !(U.scr === 'own' && U.arg.from === 'setup');
    document.body.className = U.dark[U.scr] ? 'dk' : ''; $('#app').innerHTML = (nav ? U.hud() : '') + h + (nav ? U.nav() : ''); U.site && U.site(); if (U.after) { var f = U.after; U.after = null; f(); }
  };
  U.keep = function (f) { var y = r.scrollY; f && f(); U.render(); r.scrollTo(0, y); };
  U.hud = function () { var S = U.S; return '<div class="hud"><span class="wk">Εβδ. ' + S.week + '<span style="font:600 15px var(--body);color:var(--pale)">Έτος ' + S.year + '</span></span><span title="Ενέργεια" aria-label="Ενέργεια">' + G.i('bolt') + S.energy + '</span><span title="Φήμη" aria-label="Φήμη">' + G.i('star') + String(S.rep).replace('.', ',') + '</span><span class="mo' + (S.money < 0 ? ' neg' : '') + '">' + (S.settings.cap === 'inf' ? 'Χωρίς όριο' : eur(S.money)) + '</span></div>'; };
  U.NAV = [['office', 'desk', 'Γραφείο'], ['map', 'map', 'Χάρτης'], ['artists', 'mic', 'Καλλιτέχνες'], ['company', 'firm', 'Εταιρεία'], ['options', 'bars', 'Μενού']];
  U.nav = function () { return '<nav aria-label="Μενού">' + U.NAV.map(function (n) { return '<button data-a="nav" data-v="' + n[0] + '"' + (U.scr === n[0] ? ' class="on" aria-current="page"' : '') + '>' + G.i(n[1]) + n[2] + '</button>'; }).join('') + '</nav>'; };
  A.nav = function (d) { U.go(d.v); };
  A.go = function (d) { U.go(d.v, d.id ? { id: +d.id || d.id } : {}); };
  U.back = function (t, v, id) { return '<button class="bk" data-a="go" data-v="' + v + '"' + (id != null ? ' data-id="' + id + '"' : '') + '>' + G.i('back') + esc(t) + '</button>'; };
  U.btn = function (t, a, o) { o = o || {}; var s = ''; for (var k in o) if (k.indexOf('d_') === 0) s += ' data-' + k.slice(2) + '="' + esc(o[k]) + '"'; return '<button class="btn ' + (o.c || '') + '" data-a="' + a + '"' + s + (o.off ? ' disabled' : '') + '>' + t + '</button>'; };
  /* παράθυρο */
  U.modal = function (h, dark) { U.lastF = document.activeElement; $('#layer').innerHTML = '<div class="ov"><div class="box' + (dark ? ' dk' : '') + '" role="dialog" aria-modal="true" tabindex="-1">' + h + '</div></div>'; var b = $('.box'); if (b) b.focus({ preventScroll: true }); };
  U.close = function () { $('#layer').innerHTML = ''; };
  A.close = function () { U.close(); U.keep(); };
  U.ask = function (t, x, yes, act, d) { var o = { c: 'main' }, k; for (k in d || {}) o['d_' + k] = d[k]; U.modal('<h2>' + t + '</h2><p class="x">' + x + '</p><div class="sp"></div><div class="stack">' + U.btn(yes, act, o) + U.btn('Άσ’ το', 'close', { c: 'lt' }) + '</div>'); };
  var tt; U.toast = function (t) { clearTimeout(tt); $('#toast').innerHTML = '<div class="toast' + (U.nonav[U.scr] ? ' top' : '') + '">' + esc(t) + '</div>'; tt = setTimeout(function () { $('#toast').innerHTML = ''; }, 3600); };
  U.chips = function (c) { return '<div class="tags">' + c.map(function (x) { return '<span class="tag ' + (x.g ? 'g' : 'r') + '">' + esc(x.t) + '</span>'; }).join('') + '</div>'; };
  U.stat = function (n, v, max) { return '<div class="stat"><span>' + n + '</span><span class="b"><i style="width:' + E.clamp(v / (max || 100) * 100, 0, 100) + '%"></i></span><b>' + String(v).replace('.', ',') + '</b></div>'; };
  /* σύντομες συμβουλές, μία φορά η καθεμία */
  U.TIPS = {
    office: 'Τα μηνύματα είναι κάτω από το γραφείο. Κάποια περιμένουν απάντηση πριν τελειώσει η εβδομάδα.', map: 'Κάθε μέρος κοστίζει ενέργεια και ανοίγει μια μικρή σκηνή. Η ενέργεια γεμίζει κάθε εβδομάδα.', artists: 'Κοίτα πόσους φέρνει ο καθένας και πόσο ζητάει. Αν δεν σε ξέρει, δεν σηκώνει το τηλέφωνο.', deal: 'Κάτω από το όριό του χάνει υπομονή. Ένα καλό αντάλλαγμα μετράει όσο τα λεφτά.', rider: 'Η αντιπρόταση κοστίζει λιγότερο. Η κοροϊδία τίποτα, αρκεί να μη σε πιάσουν.',
    show: 'Κάθε επιλογή αλλάζει την εικόνα, το κόστος και το ταίριασμα. Πάτα «Γιατί;» για να δεις τι βοηθάει.', songs: 'Σύρε τα τραγούδια ή πάτα τα βελάκια. Τρία δυνατά στη σειρά κουράζουν, δύο αργά αδειάζουν την πίστα.', moments: 'Όποια ιδέα ξαναβάλεις μέσα σε πέντε συναυλίες, χάνει λίγη από τη λάμψη της.', lineup: 'Το support φέρνει κόσμο και ζεσταίνει. Κοίτα τη χημεία.', tickets: 'Πιο ακριβό εισιτήριο σημαίνει λιγότερος κόσμος. Η πρόβλεψη κάτω αλλάζει αμέσως.', budget: 'Ό,τι κόψεις εδώ, μπορεί να επιστρέψει στη βραδιά.', company: 'Η φήμη ανοίγει μεγαλύτερους χώρους. Μπορείς πάντα να γυρίσεις σε μικρότερο.'
  };
  U.tip = function (k) { var S = U.S; if (!S || S.tips[k] || S.tips.off || !U.TIPS[k]) return ''; return '<div class="tip"><span>' + U.TIPS[k] + '</span><button data-a="tip" data-v="' + k + '">Οκ</button></div>'; };
  A.tip = function (d) { U.S.tips[d.v] = 1; U.save(); U.keep(); };
  /* βελάκια σελίδων */
  U.pager = function (p, n, a) { return n < 2 ? '' : '<div class="pager"><button data-a="' + a + '" data-v="' + (p - 1) + '"' + (p < 1 ? ' disabled' : '') + ' aria-label="Προηγούμενα">' + G.i('back') + '</button><span>' + (p + 1) + ' από ' + n + '</span><button data-a="' + a + '" data-v="' + (p + 1) + '"' + (p >= n - 1 ? ' disabled' : '') + ' aria-label="Επόμενα">' + G.i('next') + '</button></div>'; };
  U.date = function (abs, day) { var f = E.fromAbs(abs); return D.DAYS[day][0] + ', εβδομάδα ' + f.w + (f.y !== U.S.year ? ' (έτος ' + f.y + ')' : ''); };
  U.start = function () {
    X.init();
    document.addEventListener('click', function (e) { var b = e.target.closest('[data-a]'); if (!b || b.disabled) return; var f = A[b.dataset.a]; if (f) { try { f(b.dataset, b, e); } catch (err) { console.error(err); U.toast('Κάτι στράβωσε. Η παρτίδα σου είναι αποθηκευμένη.'); throw err; } } });
    document.addEventListener('input', function (e) { var b = e.target.closest('[data-i]'); if (b && U.I[b.dataset.i]) U.I[b.dataset.i](b.value, b.dataset, b); });
    document.addEventListener('change', function (e) { var b = e.target.closest('[data-c]'); if (b && U.I[b.dataset.c]) U.I[b.dataset.c](b.value, b.dataset, b); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && $('.ov [data-a=close]')) A.close(); if ((e.key === 'Enter' || e.key === ' ') && e.target.getAttribute && e.target.getAttribute('role') === 'button') { e.preventDefault(); e.target.click(); } });
    U.render();
  };
  U.I = {};
})(typeof globalThis !== 'undefined' ? globalThis : window);
