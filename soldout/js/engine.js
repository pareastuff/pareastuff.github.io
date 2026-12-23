/* Λογική του παιχνιδιού. Καθαρές συναρτήσεις χωρίς οθόνη: τρέχουν και στο Node για δοκιμές. */
(function (r) {
  var SO = r.SO = r.SO || {}, D = SO.D, E = SO.E = SO.E || {};
  E.SAVE_V = 1; E.WEEKS = 20;
  /* ---------- βοηθητικά ---------- */
  var clamp = E.clamp = function (x, a, b) { return x < a ? a : x > b ? b : x; };
  E.hash = function (s) { var h = 2166136261; s = String(s); for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } h ^= h >>> 15; h = Math.imul(h, 2246822507); h ^= h >>> 13; return (h >>> 0) / 4294967296; };
  E.rnd = function (S) { S.rng = (S.rng + 0x6D2B79F5) | 0; var t = Math.imul(S.rng ^ (S.rng >>> 15), 1 | S.rng); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  E.ri = function (S, a, b) { return a + Math.floor(E.rnd(S) * (b - a + 1)); };
  E.choose = function (S, a) { return a[Math.floor(E.rnd(S) * a.length)]; };
  E.nice = function (x) { x = Math.max(0, x); return x < 20 ? Math.round(x) : x < 200 ? Math.round(x / 5) * 5 : x < 2000 ? Math.round(x / 10) * 10 : Math.round(x / 50) * 50; };
  E.abs = function (S) { return (S.year - 1) * E.WEEKS + S.week; };
  E.fromAbs = function (a) { return { y: Math.floor((a - 1) / E.WEEKS) + 1, w: (a - 1) % E.WEEKS + 1 }; };
  E.season = function (a) { var w = E.fromAbs(a).w; return w <= 4 ? 0 : w <= 9 ? 1 : w <= 15 ? 2 : 3; };
  E.SEASONS = ['Χειμώνας', 'Άνοιξη', 'Καλοκαίρι', 'Φθινόπωρο'];
  E.fmt = function (n) { return String(Math.abs(Math.round(n))).replace(/\B(?=(\d{3})+(?!\d))/g, '.'); };
  E.eur = function (n) { return (n < 0 ? '−' : '') + E.fmt(n) + ' €'; };
  E.time = function (h) { var m = Math.round(h * 60) % 1440, hh = Math.floor(m / 60), mm = m % 60; return (hh < 10 ? '0' : '') + hh + ':' + (mm < 10 ? '0' : '') + mm; };
  /* ατάκες που δεν επαναλαμβάνονται στην ίδια παρτίδα */
  E.line = function (S, pool, list) {
    var u = S.used[pool] = S.used[pool] || [], free = [];
    list.forEach(function (x, i) { if (u.indexOf(i) < 0) free.push(i); });
    if (!free.length) { u.splice(0, Math.ceil(u.length / 2)); list.forEach(function (x, i) { if (u.indexOf(i) < 0) free.push(i); }); }
    var i = E.choose(S, free); u.push(i); return list[i];
  };
  /* ---------- νέα παρτίδα ---------- */
  E.DEFAULTS = { city: 'ath', cap: '5000', artists: 'all', picked: null, crises: 'norm', bust: 'second', years: 'inf', rival: 'smart', mini: 'big', miniPlan: true, miniNight: true };
  E.newGame = function (o) {
    o = o || {}; var st = Object.assign({}, E.DEFAULTS, o.settings || {});
    var S = { v: E.SAVE_V, seed: o.seed || 1, rng: (o.seed || 1) | 0, settings: st, company: Object.assign({ n: 'Τελευταία Στάση', c: '#FF6A2B', logo: 0, f: 0 }, o.company || {}), bio: {},
      year: 1, week: 1, energy: 10, bonusE: 0, money: st.cap === 'inf' ? 1000000 : +st.cap, rep: 0, street: 0, groups: { st: 0, rk: 0, fa: 0, no: 0, mo: 0 },
      artists: {}, venues: {}, custom: o.custom || {}, crew: {}, prods: [], history: [], ideas: [], recipes: {}, rival: { money: 30000, rep: 24, rel: 0, shows: [], log: [], offs: 0 },
      seen: {}, queue: [], inbox: [], pending: [], used: {}, flags: {}, learned: {}, tips: {}, news: [], pid: 1, neg: 0, bustUsed: 0, debts: [], ygr: 0, permitsBonus: 0, info: {}, unlocked: {}, shows: 0, over: null, goal: 0, cityId: 'ath' };
    for (var id in E.pool(S)) E.initArtist(S, id);
    for (var v in D.VENUES) S.venues[v] = { rel: 0 };
    return S;
  };
  E.pool = function (S) {
    var out = {}, m = S.settings.artists, k;
    if (m !== 'own') for (k in D.ARTISTS) if (m === 'all' || !S.settings.picked || S.settings.picked.indexOf(k) >= 0) out[k] = 1;
    for (k in S.custom) out[k] = 1; return out;
  };
  E.A = function (S, id) { return S.custom[id] || D.ARTISTS[id]; };
  E.V = function (S, id) { return D.VENUES[id] || (S.own && S.own.id === id ? S.own.v : null); };
  E.T = function (t) { return D.TIERS[clamp(t, 1, D.TIERS.length - 1)]; };
  E.initArtist = function (S, id) {
    var a = E.A(S, id), T = E.T(a.tier), h = E.hash(id + 'f'), h2 = E.hash(id + 'm');
    var fans = a.fans || Math.round(T.cap * .67 * (.88 + .3 * h)), fee = a.fee || E.nice(T.fee * (.88 + .24 * h2));
    if (id === 'aggelia') { fans = 420; fee = 4500; }
    S.artists[id] = { t: a.tier, fans: fans, fee: fee, rel: 0, buzz: 0, last: 0, shows: 0, off: 0 };
  };
  E.tier = function (S) { var t = 1; for (var i = 1; i < D.TIERS.length; i++) if (S.rep >= D.TIERS[i].rep) t = i; return Math.min(t, D.MAXTIER || 6); };
  E.addRep = function (S, d) { S.rep = clamp(Math.round((S.rep + d) * 10) / 10, 0, 100); };
  E.addRel = function (S, id, d) { if (S.artists[id]) S.artists[id].rel = clamp(Math.round(S.artists[id].rel + d), -100, 100); };
  E.artName = function (S, id) { var x = S.artists[id]; return (x && x.name) || E.A(S, id).n; };
  E.members = function (S, id) { var x = S.artists[id]; return (x && x.mem) || E.A(S, id).members; };
  E.aud = function (S, a) { return a.a || D.GENRES[a.genre].a; };
  /* ---------- χρήμα: κάθε ευρώ περνάει από εδώ ---------- */
  E.pay = function (S, P, label, amt, key) {
    amt = Math.round(amt); if (!amt) return 0; S.money += amt;
    if (P) { var L = P.ledger.find(function (l) { return l.k === (key || label) && (l.a > 0) === (amt > 0); }); if (L) L.a += amt; else P.ledger.push({ k: key || label, n: label, a: amt }); }
    else { S.cash = S.cash || []; S.cash.push([E.abs(S), label, amt]); if (S.cash.length > 60) S.cash.shift(); }
    return amt;
  };
  E.credit = function (S) { return S.settings.cap === 'inf' || S.settings.bust === 'never' ? 1e9 : 200 + Math.round(S.rep * 60); };
  E.canPay = function (S, amt) { return S.money - amt >= -E.credit(S); };
  /* ---------- επιλογές σόου ---------- */
  E.key = function (cat, id) { return cat === 'stage' && id === 'none' ? 'nostage' : cat === 'screens' && id === 'none' ? 'noscreen' : id; };
  E.banned = function (V, key) { return V && V.ban && V.ban.indexOf(key) >= 0; };
  E.fixShow = function (S, P) { /* διορθώνει ό,τι απαγορεύει ο χώρος */
    var V = P.venue && E.V(S, P.venue); if (!V) return [];
    var ch = [], c, sh = P.show;
    for (c in D.SHOW) {
      var o = D.SHOW[c].o;
      if (c === 'fx') { var f = sh.fx.filter(function (x) { return !E.banned(V, x); }); if (f.length !== sh.fx.length) { ch.push('Εφέ'); sh.fx = f; } continue; }
      if (E.banned(V, E.key(c, sh[c]))) { for (var k in o) if (!E.banned(V, E.key(c, k))) { sh[c] = k; ch.push(D.SHOW[c].n + ': ' + o[k].n); break; } }
    }
    for (var m in D.MOMENTS) if (E.banned(V, m + '_' + P.moments[m])) { for (var q in D.MOMENTS[m].o) if (!E.banned(V, m + '_' + q)) { P.moments[m] = q; ch.push(D.MOMENTS[m].n + ': ' + D.MOMENTS[m].o[q].n); break; } }
    if (V.native === 'sit' && sh.seat === 'stand') sh.seat = 'sit';
    return ch;
  };
  E.opts = function (P) {
    var out = [], sh = P.show;
    ['theme', 'stage', 'lights', 'screens', 'clothes', 'band', 'dancers', 'crowd', 'hour', 'seat'].forEach(function (c) { var o = D.SHOW[c].o[sh[c]]; if (o) out.push({ c: c, k: E.key(c, sh[c]), o: o }); });
    sh.fx.forEach(function (f) { out.push({ c: 'fx', k: f, o: D.SHOW.fx.o[f] }); });
    return out;
  };
  E.repeat = function (S, k) { var n = 0; S.ideas.slice(-5).forEach(function (l) { if (l.indexOf(k) >= 0) n++; }); return n; };
  E.nov = function (S, k) { return Math.pow(.8, E.repeat(S, k)); };
  E.match = function (S, P) {
    var a = E.A(S, P.artist), V = P.venue && E.V(S, P.venue), g = D.GENRES[a.genre], O = E.opts(P), why = [], i;
    function hit(list, x) { return list.indexOf(x) >= 0; }
    /* θέμα με είδος */
    var th = O[0], s = 0; th.o.t.forEach(function (t) { s += g.l[t] || 0; });
    var p1 = clamp(50 + 11 * s, 5, 100), nv = E.nov(S, 't_' + th.k); if (nv < 1) { p1 *= nv; why.push([-1, 'Το θέμα «' + th.o.n + '» το είδαν πρόσφατα.']); }
    if (s >= 2) why.push([1, 'Το θέμα «' + th.o.n + '» πάει με ' + g.n + '.']); if (s <= -1) why.push([-1, 'Το θέμα «' + th.o.n + '» δεν λέει τίποτα στο είδος ' + g.n + '.']);
    /* χαρακτήρας καλλιτέχνη */
    var p2 = 48; O.concat(Object.keys(P.moments).map(function (m) { return { c: 'mom', k: m + '_' + P.moments[m], o: D.MOMENTS[m].o[P.moments[m]] }; })).forEach(function (x) {
      var w = x.c === 'mom' ? .6 : 1;
      if (hit(a.loves, x.k)) { p2 += 11 * w * E.nov(S, (x.c === 'mom' ? '' : x.c === 'theme' ? 't_' : 'o_') + x.k); why.push([1, 'Λατρεύει: ' + x.o.n + '.']); }
      else if (hit(a.hates, x.k)) { p2 -= 15 * w; why.push([-1, 'Δεν αντέχει: ' + x.o.n + '.']); }
      else { if (x.o.t.some(function (t) { return hit(a.loves, t); })) p2 += 4 * w; if (x.o.t.some(function (t) { return hit(a.hates, t); })) p2 -= 6 * w; }
    });
    p2 = clamp(p2, 0, 100);
    /* χώρος */
    var p3 = 55; if (V) { O.forEach(function (x) { if (x.o.t.some(function (t) { return hit(V.t, t); })) p3 += 4.5; if (x.o.t.some(function (t) { return hit(V.x, t); })) p3 -= 6; }); if (V.tier <= 2 && (P.show.stage === 'classic' || P.show.stage === 'none')) p3 += 4; if (V.tier >= 5 && P.show.stage === 'none') p3 -= 12; }
    p3 = clamp(p3, 0, 100);
    /* ομάδες κοινού */
    var au = E.aud(S, a), p4 = 0, gs = {}; for (i in au) { var L = D.GROUPS[i].likes, z = 0; O.forEach(function (x) { x.o.t.forEach(function (t) { z += L[t] || 0; }); }); gs[i] = clamp(46 + 4.2 * z, 0, 100); p4 += gs[i] * au[i]; }
    /* συνοχή */
    var tagged = O.filter(function (x) { return x.o.t.length; }), ok = 0;
    tagged.forEach(function (x) { var n = tagged.filter(function (y) { return y !== x && y.o.t.some(function (t) { return hit(x.o.t, t); }); }).length; ok += n >= 2 ? 1 : n ? .5 : 0; });
    var p5 = tagged.length ? 20 + 80 * ok / tagged.length : 50; if (p5 < 55) why.push([-1, 'Οι επιλογές τραβάνε προς διαφορετικές βραδιές.']); else if (p5 > 88) why.push([1, 'Όλα δείχνουν την ίδια ιδέα.']);
    var tot = Math.round(p1 * .3 + p2 * .25 + p3 * .2 + p4 * .15 + p5 * .1);
    return { total: tot, parts: [['Θέμα με είδος', p1], ['Χαρακτήρας καλλιτέχνη', p2], ['Χώρος', p3], ['Ομάδες κοινού', p4], ['Συνοχή', p5]].map(function (x) { return [x[0], Math.round(x[1])]; }), why: why, groups: gs };
  };
  E.matchWord = function (m) { return m >= 80 ? 'τέλεια' : m >= 66 ? 'πολύ' : m >= 52 ? 'αρκετά' : m >= 38 ? 'λίγο' : 'καθόλου'; };
  /* ---------- κάτοψη 10×8 ---------- */
  E.GW = 10; E.GH = 8;
  E.planSize = function (P, k) { var st = D.SHOW.stage.o[P.show.stage]; return k === 'st' ? [st.w, st.h] : { sp1: [1, 1], sp2: [1, 1], desk: [2, 1], bar: [3, 1], wc: [2, 1], en: [1, 1], ex1: [1, 1], ex2: [1, 1], merch: [2, 1], st2: [2, 1] }[k]; };
  E.PLAN_N = { st: 'Σκηνή', st2: 'Δεύτερη σκηνή', sp1: 'Ηχείο', sp2: 'Ηχείο', desk: 'Κονσόλα', bar: 'Μπαρ', wc: 'Τουαλέτες', en: 'Είσοδος', ex1: 'Έξοδος', ex2: 'Έξοδος', merch: 'Πάγκος' };
  E.wall = function (x, y) { return x === 0 || y === 0 || x === E.GW - 1 || y === E.GH - 1; };
  E.blocked = function (V) { var b = {}; (V.bl || []).forEach(function (q) { for (var x = 0; x < q[2]; x++) for (var y = 0; y < q[3]; y++) b[(q[0] + x) + ',' + (q[1] + y)] = 1; }); return b; };
  E.fits = function (V, P, plan, k, x, y) {
    var z = E.planSize(P, k), b = E.blocked(V), i, j, m;
    if (x < 0 || y < 0 || x + z[0] > E.GW || y + z[1] > E.GH) return false;
    for (i = 0; i < z[0]; i++) for (j = 0; j < z[1]; j++) if (b[(x + i) + ',' + (y + j)]) return false;
    if (k === 'en' || k === 'ex1' || k === 'ex2') { var lim = V.narrow ? (x === 1 || x === 8 || y === 0 || y === 7) : E.wall(x, y); if (!lim) return false; }
    for (m in plan) if (m !== k && plan[m]) { var q = E.planSize(P, m), o = plan[m]; if (x < o[0] + q[0] && o[0] < x + z[0] && y < o[1] + q[1] && o[1] < y + z[1]) return false; }
    return true;
  };
  E.PRESETS = {
    bal: { n: 'Ισορροπημένη', d: 'Λίγο απ’ όλα.', p: { st: [3, 0], sp1: [2, 1], sp2: [7, 1], desk: [4, 5], bar: [0, 4], wc: [7, 7], en: [2, 7], ex1: [9, 4], ex2: [0, 2], merch: [4, 7], st2: [4, 6] } },
    snd: { n: 'Για τον ήχο', d: 'Ηχεία και κονσόλα στη θέση τους.', p: { st: [3, 0], sp1: [2, 0], sp2: [7, 0], desk: [4, 4], bar: [6, 7], wc: [0, 7], en: [0, 5], ex1: [9, 5], ex2: [3, 7], merch: [8, 3], st2: [4, 6] } },
    saf: { n: 'Ασφάλεια πρώτα', d: 'Καθαροί διάδρομοι, μακριά το μπαρ.', p: { st: [3, 0], sp1: [2, 1], sp2: [7, 1], desk: [4, 6], bar: [7, 3], wc: [8, 1], en: [4, 7], ex1: [0, 5], ex2: [9, 6], merch: [0, 1], st2: [6, 6] } }
  };
  E.makePlan = function (S, P, preset) {
    var V = E.V(S, P.venue), src = E.PRESETS[preset || 'bal'].p, plan = {}, order = ['st', 'sp1', 'sp2', 'desk', 'en', 'ex1', 'ex2', 'bar', 'wc', 'merch'];
    if (P.show.stage === 'two') order.splice(1, 0, 'st2');
    order.forEach(function (k) {
      var t = src[k].slice(); if (k === 'st' && P.show.stage === 'round') t = [3, 3]; if (k === 'desk' && P.show.stage === 'round') t = [4, 7]; if (k === 'desk' && P.show.stage === 'round') t = [4, 6];
      var best = null, bd = 1e9; for (var x = 0; x < E.GW; x++) for (var y = 0; y < E.GH; y++) if (E.fits(V, P, plan, k, x, y)) { var d = (x - t[0]) * (x - t[0]) + (y - t[1]) * (y - t[1]) * 1.1; if (d < bd) { bd = d; best = [x, y]; } }
      if (best) plan[k] = best;
    });
    return plan;
  };
  E.repairPlan = function (S, P) { if (!P.venue) return; var bad = !P.plan, k; if (P.plan) { if ((P.show.stage === 'two') !== !!P.plan.st2) bad = true; for (k in P.plan) if (!E.fits(E.V(S, P.venue), P, P.plan, k, P.plan[k][0], P.plan[k][1])) bad = true; } if (bad) P.plan = E.makePlan(S, P, P.preset || 'bal'); };
  E.planScore = function (S, P) {
    var V = E.V(S, P.venue), p = P.plan, z = E.planSize(P, 'st'), n = [], cx = p.st[0] + z[0] / 2, sy = p.st[1] + z[1], a = E.A(S, P.artist), ST = P.show.stage;
    function c(k) { var q = E.planSize(P, k); return [p[k][0] + q[0] / 2, p[k][1] + q[1] / 2]; }
    function dist(a1, b1) { return Math.abs(a1[0] - b1[0]) + Math.abs(a1[1] - b1[1]); }
    /* ήχος */
    var snd = V.sound * .55, k; ['sp1', 'sp2'].forEach(function (s) { var q = c(s), side = Math.abs(q[0] - cx) - z[0] / 2, dy = Math.abs(q[1] - (p.st[1] + z[1] / 2)); snd += side >= 0 && side <= 1.6 && dy <= 1.6 ? 12 : side >= 0 && side <= 3 && dy <= 3 ? 7 : 2; });
    if ((c('sp1')[0] - cx) * (c('sp2')[0] - cx) > 0) { snd -= 8; n.push([-1, 'Τα δύο ηχεία είναι από την ίδια πλευρά.']); } else n.push([1, 'Ένα ηχείο δεξιά, ένα αριστερά.']);
    var dk = c('desk'), dd = Math.abs(dk[1] - sy); if (Math.abs(dk[0] - cx) <= 1.2) { snd += 7; if (dd >= 1.4 && dd <= 5) { snd += 8; n.push([1, 'Η κονσόλα ακούει ό,τι ακούει ο κόσμος.']); } } else n.push([-1, 'Η κονσόλα είναι στο πλάι, ο ηχολήπτης μαντεύει.']);
    snd += [-10, 0, 10][P.sound]; if (S.crew.loukas) { snd += 8 - (S.crew.loukas.fat > 75 ? 6 : 0); n.push([1, 'Ο Λουκάς στην κονσόλα.']); } if (S.flags.desk) snd += 4;
    if (V.id === 'selida' && P.show.band !== 'acoustic') { snd -= 14; n.push([-1, 'Εδώ μόνο ακουστικά, και η μπάντα έφερε ενισχυτές.']); }
    /* ασφάλεια */
    var saf = 28, w = function (q) { return q[0] <= (V.narrow ? 1 : 0) ? 'a' : q[0] >= (V.narrow ? 8 : 9) ? 'd' : q[1] === 0 ? 'p' : 'k'; };
    var ed = dist(p.ex1, p.ex2); if (w(p.ex1) !== w(p.ex2) && ed >= 4) { saf += 24; n.push([1, 'Δύο έξοδοι σε διαφορετικές πλευρές.']); } else if (ed >= 5) saf += 14; else { saf += 2; n.push([-1, 'Οι δύο έξοδοι είναι τόσο κοντά που μετράνε για μία.']); }
    var bd = dist(c('bar'), [p.en[0] + .5, p.en[1] + .5]); if (bd < 3) { saf -= 10; n.push([-1, 'Μπαρ δίπλα στην είσοδο: ουρά μέσα στην ουρά.']); } else saf += 8;
    ['ex1', 'ex2'].forEach(function (e) { var free = 0; [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(function (d) { var x = p[e][0] + d[0], y = p[e][1] + d[1], hit = false, m; if (x < 0 || y < 0 || x > 9 || y > 7) return; for (m in p) if (m !== e) { var q = E.planSize(P, m); if (x >= p[m][0] && x < p[m][0] + q[0] && y >= p[m][1] && y < p[m][1] + q[1]) hit = true; } if (!hit && !E.blocked(V)[x + ',' + y]) free++; }); if (free >= 2) saf += 6; else if (!free) { saf -= 10; n.push([-1, 'Μια έξοδος είναι φραγμένη.']); } });
    if (dist(c('wc'), [cx, sy]) >= 4) saf += 3; saf += [-14, 0, 12][P.staff]; if (P.staff === 0) n.push([-1, 'Λίγο προσωπικό.']);
    if (P.safety.medic) saf += 7; if (P.show.seat === 'sit') saf += 6; if (P.show.seat === 'tables') saf += 4; if (V.narrow) saf -= 4;
    P.show.fx.forEach(function (f) { saf += D.SHOW.fx.o[f].safe || 0; }); saf += D.SHOW.crowd.o[P.show.crowd].safe || 0; for (k in P.moments) saf += D.MOMENTS[k].o[P.moments[k]].safe || 0;
    saf += a.eff.safe || 0; if (S.crew.fani) saf += 10; if (S.flags.fearhurt) saf += 5; var sp = D.SPONSORS.find(function (q) { return q.id === P.sponsor; }); if (sp && sp.safe) saf += sp.safe;
    /* θέαμα */
    var vw = 84, bl = E.blocked(V); if (Math.abs(dk[0] - cx) < 2 && dk[1] > sy && dk[1] - sy < 1.4 && ST !== 'round') { vw -= 14; n.push([-1, 'Η κονσόλα κόβει τη θέα.']); }
    var br = c('bar'); if (Math.abs(br[0] - cx) < 3 && br[1] - sy > 0 && br[1] - sy < 2) { vw -= 16; n.push([-1, 'Το μπαρ είναι μπροστά στη σκηνή.']); }
    for (k in bl) { var q = k.split(',').map(Number); if (q[0] >= p.st[0] && q[0] < p.st[0] + z[0] && q[1] >= sy && q[1] < 6) { vw -= 8; n.push([-1, 'Κάτι μένει μπροστά στη σκηνή: ' + (V.id === 'oura' ? 'η κολόνα.' : 'ένα εμπόδιο.')]); } }
    ['sp1', 'sp2'].forEach(function (s) { if (p[s][0] >= p.st[0] && p[s][0] < p.st[0] + z[0] && p[s][1] >= sy) vw -= 8; });
    if (ST === 'none') vw -= V.tier > 2 ? 22 : 6; if (ST === 'round' || ST === 'spin') vw += 8; if (ST === 'catwalk') vw += 5; if (ST === 'two') vw += 8; if (P.show.screens !== 'none' && V.tier >= 4) vw += 5;
    var cf = 1 - Math.max(0, z[0] * z[1] - 8) * .012 - (ST === 'two' ? .03 : 0); if (cf < .99) n.push([-1, 'Μεγάλη σκηνή, ' + Math.round((1 - cf) * 100) + '% λιγότερα εισιτήρια.']);
    return { sound: Math.round(clamp(snd, 5, 100)), safety: Math.round(clamp(saf, 0, 100)), view: Math.round(clamp(vw, 5, 100)), capF: cf, notes: n };
  };
  /* ---------- παραγωγή ---------- */
  E.blankShow = function () { return { theme: 'clean', stage: 'classic', lights: 'warm', color: '#FF6A2B', screens: 'none', clothes: 'own', band: 'basic', dancers: 'd0', fx: [], crowd: 'listen', len: 'm60', hour: 'eve', seat: 'stand', name: '' }; };
  E.newProd = function (S, artist, abs, day) {
    var P = { id: S.pid++, artist: artist, abs: abs, day: day, born: E.abs(S), phase: 'setup', city: S.cityId, fee: 0, pct: 0, perks: [], rider: [], venue: null, plan: null, preset: 'bal', show: E.blankShow(), moments: { pre: 'plain', ent: 'simple', open: 'story', mid: 'story', sur: 'none', fin: 'sing', enc: 'one' },
      set: [], support: [], zones: [{ n: 'Είσοδος', s: 1, p: 5 }], presale: false, student: false, ads: { poster: 0, social: 0, radio: 0, press: 0 }, sound: 1, staff: 1, safety: {}, sponsor: null, permits: 0, sold: 0, curve: [], onSale: 0, buzz: 0, mods: [], ledger: [], done: {} };
    P.set = E.autoSet(S, P); S.prods.push(P); return P;
  };
  E.prod = function (S, id) { return S.prods.find(function (p) { return p.id === id; }); };
  E.gate = function (S, P) { var V = P.venue ? E.V(S, P.venue) : null, T = E.T(V ? V.tier : S.artists[P.artist].t); return (V ? V.cap : T.cap) * T.price; };
  E.free = function (S, venue, abs, day, exceptId) { return !S.prods.some(function (p) { return p.id !== exceptId && p.venue === venue && p.abs === abs && p.day === day && p.phase !== 'gone'; }) && !S.rival.shows.some(function (q) { return q.venue === venue && q.abs === abs && q.day === day; }); };
  E.venueWhy = function (S, v, abs, day, P) { /* γιατί δεν γίνεται αυτός ο χώρος */
    var V = E.V(S, v), T = E.T(V.tier); if (S.rep < T.rep) return 'Θέλει φήμη ' + T.rep;
    if (V.city && V.city !== '*' && V.city !== S.cityId && !(P && P.tour)) return 'Άλλη πόλη';
    if (!E.free(S, v, abs, day, P && P.id)) return S.rival.shows.some(function (q) { return q.venue === v && q.abs === abs && q.day === day; }) ? 'Τον έκλεισε ο Βαλαβάνης' : 'Έχεις κι άλλη βραδιά εκεί';
    if (E.hash('v' + S.seed + v + abs + day) < (V.tier === 1 ? 0 : .16)) return 'Κλεισμένος';
    if (P && abs - P.born + 1 < T.weeks) return 'Θέλει ' + T.weeks + ' εβδομάδες δουλειά';
    if (V.season != null && V.season !== E.season(abs)) return 'Μόνο ' + ['χειμώνα', 'άνοιξη', 'καλοκαίρι', 'φθινόπωρο'][V.season];
    if (V.once && S.history.some(function (h) { return h.venue === v && E.fromAbs(h.abs).y === E.fromAbs(abs).y; })) return 'Μία φορά τον χρόνο';
    if (S.venues[v] && S.venues[v].rel <= -50) return 'Δεν σε θέλει ούτε ζωγραφιστό'; return '';
  };
  E.artistWhy = function (S, id, abs) {
    var x = S.artists[id]; if (x.off > E.abs(S)) return 'Δεν παίζει αυτή την εποχή'; if (x.rel <= -40) return 'Δεν σου σηκώνει το τηλέφωνο';
    if (x.t > E.tier(S) + 1) return 'Δεν σε ξέρει ακόμη'; if (S.prods.some(function (p) { return p.artist === id && p.phase !== 'gone' && (abs == null || p.abs === abs); })) return 'Είναι ήδη στο πρόγραμμά σου';
    if (abs != null) { if (S.rival.shows.some(function (q) { return q.artist === id && q.abs === abs; })) return 'Παίζει για τον Βαλαβάνη'; if (S.prods.some(function (p) { return p.support.indexOf(id) >= 0 && p.abs === abs; })) return 'Ανοίγει άλλη σου βραδιά'; if (E.hash('a' + S.seed + id + abs) < .14) return 'Έχει αλλού δουλειά'; }
    return '';
  };
  /* ---------- παζάρι ---------- */
  E.askFee = function (S, id, day) { var x = S.artists[id], up = (x.t > E.tier(S) ? 1.15 : 1) * (x.t === 8 ? 1.1 : x.t === 9 ? 1.25 : x.t === 10 ? 1.4 : 1); return E.nice(x.fee * 1.12 * up * (1 - x.rel / 450) * (day <= 3 ? .92 : 1)); };
  E.startDeal = function (S, id, abs, day) {
    var x = S.artists[id], a = E.A(S, id), ask = E.askFee(S, id, day), need = E.hash('n' + S.seed + id + E.fromAbs(abs).y);
    var minF = clamp(.95 - .1 * need - .1 * Math.max(0, x.rel) / 100 + .03 * (a.ego / 100), .75, .95); if (S.info[id] >= E.abs(S)) minF -= .15;
    return { artist: id, abs: abs, day: day, round: 1, ask: ask, askPct: a.ego > 55 && x.t >= 3 ? 10 : 0, min: Math.round(ask * minF), pat: 3 + Math.round(E.hash('p' + id + abs) * 2 + (x.rel > 20 ? 1 : 0)), max: 0, perks: [], log: [], state: 'open', info: S.info[id] >= E.abs(S) };
  };
  E.PERKS = [{ id: 'summer', n: 'Σας έχω και καλοκαίρι', v: .05, cost: 0, promise: 1 }, { id: 'first', n: 'Πρώτο όνομα, μεγάλα γράμματα', v: .04, cost: 0 }, { id: 'room', n: 'Δωμάτιο με θέα', v: .06, cost: .03 }];
  E.pctValue = function (S, d, pct) { var x = S.artists[d.artist], T = E.T(x.t); return Math.round(pct / 100 * Math.min(T.cap, x.fans * 1.15) * T.price * .8); };
  E.dealValue = function (S, d, fee, pct) { var pk = 0; d.perks.forEach(function (p) { pk += E.PERKS.find(function (q) { return q.id === p; }).v; }); return Math.round(fee + E.pctValue(S, d, pct) + pk * d.ask); };
  E.offer = function (S, d, fee, pct) {
    if (d.state !== 'open') return d; if (!d.max) d.max = d.pat;
    var v = E.dealValue(S, d, fee, pct), r1 = v / d.min;
    if (r1 >= 1) { d.state = 'yes'; d.fee = fee; d.pct = pct; d.mood = r1 > 1.12 ? 'over' : 'ok'; return d; }
    d.last = [fee, pct]; if (r1 >= .93) { d.pat -= 1; d.mood = 'near'; } else if (r1 >= .8) { d.pat -= 1; d.mood = 'far'; } else { d.pat -= 2; d.mood = 'insult'; }
    /* κατεβαίνει κι αυτός λίγο προς τα κάτω, ποτέ κάτω από το όριό του */
    d.ask = Math.max(d.min, E.nice(d.ask - (d.ask - d.min) * (d.mood === 'near' ? .55 : d.mood === 'far' ? .3 : .1))); d.round++;
    if (d.pat <= 0) { d.state = 'no'; E.addRel(S, d.artist, d.mood === 'insult' ? -8 : -3); } else if (d.round > 4) d.state = 'last'; return d;
  };
  E.signDeal = function (S, d, fee, pct) {
    var P = E.newProd(S, d.artist, d.abs, d.day); P.fee = fee; P.pct = pct; P.perks = d.perks.slice(); delete S.info[d.artist];
    E.pay(S, P, 'Αμοιβή καλλιτέχνη', -Math.round(fee * .3), 'fee'); if (d.mood === 'over') E.addRel(S, d.artist, 4);
    if (P.perks.indexOf('summer') >= 0) S.flags['sum_' + d.artist] = E.fromAbs(E.abs(S)).y; P.rider = E.makeRider(S, P); return P;
  };
  E.makeRider = function (S, P) {
    var a = E.A(S, P.artist), x = S.artists[P.artist], n = clamp(2 + Math.round(a.ego / 34) + (x.t >= 5 ? 1 : 0), 3, 6), list = [{ t: a.dem[0], c: E.nice(Math.max(a.dem[1] ? 2 : 0, P.fee * a.dem[1] / 100)), own: 1, ans: null }], used = {};
    while (list.length < n) { var i = Math.floor(E.rnd(S) * D.RIDER.length), q = D.RIDER[i]; if (used[i] || (q.t && x.t < q.t)) { used[i] = 1; if (Object.keys(used).length > D.RIDER.length - 2) break; continue; } used[i] = 1; list.push({ t: q.n, c: E.nice(Math.max(q.c ? 2 : 0, P.fee * q.c / 100)), r: i, ans: null }); }
    return list;
  };
  E.answerRider = function (S, P, i, ans) {
    var R = P.rider[i], q = R.r != null ? D.RIDER[R.r] : null, out; if (R.ans) return null; R.ans = ans;
    if (ans === 'yes') { E.pay(S, P, 'Απαιτήσεις', -R.c, 'rider'); E.addRel(S, P.artist, 2); out = { ok: 1, t: 'Δεκτό. ' + (R.c ? 'Κόστος ' + E.eur(R.c) + '.' : 'Δεν κόστισε τίποτα.') }; }
    else if (ans === 'mid') { var c = Math.round(R.c * .4); E.pay(S, P, 'Απαιτήσεις', -c, 'rider'); E.addRel(S, P.artist, E.rnd(S) < E.A(S, P.artist).ego / 170 ? -4 : 0); out = { ok: 1, t: (q ? q.m : 'Βρίσκετε κάτι στη μέση.') + (c ? ' Κόστος ' + E.eur(c) + '.' : '') }; }
    else { if (E.rnd(S) < .38) { R.caught = 1; E.addRel(S, P.artist, -14); S.street = clamp(S.street - 6, -50, 50); out = { ok: 0, t: 'Σε έπιασαν. ' + (q ? q.f : 'Κάποιος είπε την αλήθεια από ευγένεια.') + ' Το ξέρει όλη η πιάτσα.' }; } else out = { ok: 1, t: 'Πέρασε. ' + (q ? q.k : 'Κανείς δεν ρώτησε δεύτερη φορά.') }; }
    R.out = out.t; R.good = out.ok; return out;
  };
  /* ---------- τραγούδια ---------- */
  E.songs = function (S, P) { return E.A(S, P.artist).songs.concat(D.FILLERS); };
  E.song = function (S, P, id) { return E.songs(S, P).find(function (x) { return x.id === id; }); };
  E.wantSongs = function (P) { return D.SHOW.len.o[P.show.len].songs; };
  E.autoSet = function (S, P) {
    var n = E.wantSongs(P), all = E.songs(S, P).slice(), own = all.filter(function (s) { return s.id[0] === 's'; }), l = own.concat(all.filter(function (s) { return s.id[0] === 'x'; })).slice(0, Math.max(n, 6)).slice(0, n);
    if (n < own.length) { l = own.slice().sort(function (a, b) { return (b.hit * 40 + b.i) - (a.hit * 40 + a.i); }).slice(0, n - 1); var slow = own.filter(function (s) { return l.indexOf(s) < 0; }).sort(function (a, b) { return a.i - b.i; })[0]; if (slow) l.push(slow); }
    l.sort(function (a, b) { return a.i - b.i; });
    var out = [], hi = l.slice(), end = hi.splice(-2), first = hi.splice(Math.max(0, hi.length - 2), 1), lo = hi.splice(0, Math.floor(hi.length / 2)), k;
    out = first; while (hi.length || lo.length) { if (hi.length) out.push(hi.pop()); if (hi.length && out.length % 3 === 2) out.push(hi.pop()); if (lo.length) out.push(lo.pop()); } out = out.concat(end);
    return out.map(function (s) { return s.id; });
  };
  E.encN = function (P) { return { one: 1, three: 3, zero: 0, unplug: 1, repeat: 1, choose: 1 }[P.moments.enc]; };
  E.curve = function (S, P) { /* πρόβλεψη ενέργειας μόνο από τη σειρά */
    var e = 45, strong = 0, slow = 0, out = [], notes = [], seat = P.show.seat, n = P.set.length;
    P.set.forEach(function (id, i) {
      var s = E.song(S, P, id), t = 18 + s.i * .78 + (s.hit ? 4 : 0); strong = s.i >= 80 ? strong + 1 : 0; slow = s.i < 62 ? slow + 1 : 0;
      if (strong >= 3) { t -= 14; notes.push([-1, 'Τρία δυνατά στη σειρά: «' + s.n + '» βρίσκει κουρασμένο κόσμο.']); } if (slow >= 2) { t -= seat === 'stand' ? 14 : 5; if (seat === 'stand') notes.push([-1, 'Δύο αργά στη σειρά: στο «' + s.n + '» αδειάζει η πίστα.']); }
      if (i && E.song(S, P, P.set[i - 1]).i < 62 && s.i >= 75) t += 6; e += (t - e) * .62; out.push(Math.round(clamp(e, 5, 100)));
    });
    var L = n && E.song(S, P, P.set[n - 1]); if (L && L.i >= 85) notes.push([1, 'Κλείνει δυνατά, με «' + L.n + '».']); else if (n) notes.push([-1, 'Το τελευταίο τραγούδι δεν είναι από τα δυνατά.']);
    var want = E.wantSongs(P); if (n < want) notes.push([-1, 'Λίγα τραγούδια για ' + D.SHOW.len.o[P.show.len].n + '. Θέλει γύρω στα ' + want + '.']);
    return { e: out, notes: notes };
  };
  /* ---------- line-up ---------- */
  E.chem = function (S, a, b) {
    var k = [a, b].sort().join('+'); if (D.CHEM[k]) return D.CHEM[k]; var A = E.A(S, a), B = E.A(S, b), ga = D.GENRES[A.genre].l, gb = D.GENRES[B.genre].l, s = 0, t; for (t in ga) s += (ga[t] || 0) * (gb[t] || 0);
    var c = clamp(Math.round(s / 5 + (E.hash(k) - .5) * 2 - (A.ego + B.ego > 140 ? 1 : 0)), -2, 2); return [c, c >= 2 ? 'Κουμπώνουν από την πρώτη νότα.' : c === 1 ? 'Συμπαθιούνται, από απόσταση.' : c === 0 ? 'Ευγενικά αδιάφοροι.' : c === -1 ? 'Διαφορετικοί κόσμοι.' : 'Κάποιος θα φύγει νωρίς.'];
  };
  E.supFee = function (S, id) { return E.nice(S.artists[id].fee * .4); };
  E.supWhy = function (S, P, id) { var x = S.artists[id], h = S.artists[P.artist]; if (id === P.artist) return 'x'; if (x.t > h.t) return 'Δεν ανοίγει για μικρότερο όνομα'; if (x.off > E.abs(S)) return 'Δεν παίζει τώρα'; if (x.rel <= -40) return 'Δεν σου μιλάει'; if (S.prods.some(function (q) { return q.id !== P.id && q.abs === P.abs && q.phase !== 'gone' && (q.artist === id || q.support.indexOf(id) >= 0); })) return 'Έχει δικό σου live'; if (S.rival.shows.some(function (q) { return q.artist === id && q.abs === P.abs; })) return 'Παίζει για τον Βαλαβάνη'; if (E.hash('a' + S.seed + id + P.abs) < .14) return 'Έχει αλλού δουλειά'; return ''; };
  /* ---------- καιρός ---------- */
  E.weather = function (S, abs, day) { var h = E.hash('w' + S.seed + '_' + abs + '_' + day), p = [.34, .2, .05, .26][E.season(abs)], s = E.season(abs); return h < p ? 'rain' : h > .93 ? 'wind' : s === 2 && h > .55 ? 'hot' : (s === 0 && h > .7) ? 'cold' : 'ok'; };
  E.WN = { rain: 'Βροχή', wind: 'Αέρας', hot: 'Ζέστη', cold: 'Κρύο', ok: 'Καλός καιρός' };
  E.forecast = function (S, P) { var d = P.abs - E.abs(S); if (d > 2) return null; if (d === 0) return { w: E.weather(S, P.abs, P.day), p: 95 }; var real = E.weather(S, P.abs, P.day), ok = E.hash('fc' + S.seed + P.abs + P.day + d) < (d === 1 ? .82 : .65); return { w: ok ? real : (real === 'ok' ? 'rain' : 'ok'), p: d === 1 ? 80 : 60 }; };
  /* ---------- ζήτηση ---------- */
  E.suit = function (S, P) { var V = E.V(S, P.venue), a = E.A(S, P.artist), l = D.GENRES[a.genre].l, s = 0; V.t.forEach(function (t) { s += l[t] || 0; }); V.x.forEach(function (t) { s -= (l[t] || 0) * .7; }); var f = .94 + s * .015; if (V.acoustic && 'elec hip metal punk'.indexOf(a.genre) >= 0) f -= .25; if (V.dem) f *= V.dem; return clamp(Math.round(f * 100) / 100, .6, 1.2); };
  E.fair = function (S, P, m) { var V = E.V(S, P.venue), T = E.T(V.tier), a = E.A(S, P.artist), x = S.artists[P.artist], t = clamp((x.t - V.tier) * .12, -.24, .24); return Math.max(2, Math.round(T.price * (.7 + a.live / 300 + t + (m - 50) * .002) * 2) / 2); };
  E.avgPrice = function (S, P) { var st = P.student ? (E.aud(S, E.A(S, P.artist)).st || 0) * .8 : 0, t = 0; P.zones.forEach(function (z) { t += z.s * z.p; }); return t * (1 - st * .3) * (P.presale ? .9625 : 1); };
  E.elast = function (S, P) { var au = E.aud(S, E.A(S, P.artist)), e = 0, k; for (k in au) e += au[k] * (D.GROUPS[k].el - (k === 'no' && S.groups.no >= 30 ? .1 : 0)); return e; };
  E.cap = function (S, P, ps) {
    var V = E.V(S, P.venue), s = P.show.seat, f = V.native === 'sit' ? { sit: 1, stand: 1, tables: .7, mix: .92, zones: 1 }[s] : D.SHOW.seat.o[s].cap; ps = ps || E.planScore(S, P); return Math.floor(V.cap * f * Math.min(1, ps.capF));
  };
  E.adSpend = function (P, S) { var T = E.T(E.V(S, P.venue).tier), n = 0, k; for (k in P.ads) n += P.ads[k]; return Math.round(T.prod * .25 / 3 * n * E.scale(S, P)); };
  E.scale = function (S, P) { var V = E.V(S, P.venue), T = E.T(V.tier); return clamp(V.cap / T.cap, .7, 1.3); };
  E.adPct = function (S, P, spend) {
    var V = E.V(S, P.venue), T = E.T(V.tier), a = E.A(S, P.artist), au = E.aud(S, a), n = 0, r1 = 0; D.ADS.forEach(function (c) { var l = P.ads[c.id]; if (!l) return; var q = 0; for (var g in c.g) q += c.g[g] * (au[g] || 0); n += l; r1 += l * q / 1.5; });
    var m = n ? .7 + .3 * Math.min(1.7, r1 / n) : 1; m *= 1 + (a.eff.ads || 0) / 100; if (S.crew.daniela) m *= 1.12; if (S.groups.mo >= 30) m *= 1.06; if (S.flags.fearempty) m *= 1.05;
    return clamp(.3 * (1 - Math.exp(-(spend == null ? E.adSpend(P, S) : spend) / (T.prod * .19956 * E.scale(S, P)))) * m, 0, .36);
  };
  E.compPct = function (S, P) {
    var a = E.aud(S, E.A(S, P.artist)), c = 0, who = null, V = E.V(S, P.venue);
    function ov(id) { var b = E.aud(S, E.A(S, id)), d = 0, na = 0, nb = 0, k; for (k in D.GROUPS) { d += (a[k] || 0) * (b[k] || 0); na += (a[k] || 0) * (a[k] || 0); nb += (b[k] || 0) * (b[k] || 0); } return d / Math.sqrt(na * nb); }
    S.rival.shows.forEach(function (q) { if (q.abs !== P.abs || (E.cityOf && E.cityOf(S, q.venue) !== E.cityOf(S, P.venue))) return; var o = ov(q.artist) * (q.day === P.day ? .13 : .05) * (Math.abs(E.V(S, q.venue).tier - V.tier) <= 1 ? 1 : .5); if (o > .01) who = q; c += o; });
    S.prods.forEach(function (q) { if (q.id !== P.id && q.abs === P.abs && q.venue && q.phase !== 'gone' && (!E.cityOf || E.cityOf(S, q.venue) === E.cityOf(S, P.venue))) c += ov(q.artist) * (q.day === P.day ? .12 : .05); });
    return { p: clamp(c, 0, .25), who: who };
  };
  E.buzzPct = function (S, P) { var x = S.artists[P.artist], b = x.buzz + P.buzz + (S.groups.st >= 30 ? 3 : 0) + (S.groups.rk >= 30 && (E.aud(S, E.A(S, P.artist)).rk || 0) > .3 ? 4 : 0) + clamp((S.rep - E.T(E.V(S, P.venue).tier).rep) * .25, -2, 5) + (P.presale ? 2 : 0); return clamp(b / 100, -.2, .35); };
  E.demand = function (S, P, o) {
    o = o || {}; var V = E.V(S, P.venue), a = E.A(S, P.artist), x = S.artists[P.artist], m = o.match != null ? o.match : E.match(S, P).total, base = Math.round(x.fans * (o.suit || E.suit(S, P))), parts = [];
    function add(k, n, f, d) { var v = Math.round(base * f); if (v || d) parts.push({ k: k, n: n, v: v }); }
    var dn = D.DAYS[P.day]; add('day', dn[0], dn[1] + ((P.day === 5 ? a.eff.sat : P.day === 4 ? a.eff.fri : P.day === 6 ? a.eff.sun : P.day <= 3 ? a.eff.wk : 0) || 0) / 100 * (o.plain ? 0 : 1));
    add('ads', 'Διαφήμιση', E.adPct(S, P, o.spend)); add('buzz', 'Συζήτηση και κριτικές', o.buzz != null ? o.buzz : E.buzzPct(S, P));
    add('show', 'Ανακοίνωση σόου', m < 50 ? -.05 * (50 - m) / 50 : .2 * (m - 50) / 50);
    var fair = E.fair(S, P, m), pr = E.avgPrice(S, P); add('price', 'Τιμή ' + (Math.round(pr * 10) / 10 + '').replace('.', ',') + ' €', clamp(-(pr - fair) / fair * E.elast(S, P), -.8, .3), 1);
    var c = o.comp != null ? { p: o.comp } : E.compPct(S, P); add('comp', c.who ? 'Άλλη συναυλία: ' + E.artName(S, c.who.artist) : 'Άλλη συναυλία', -c.p);
    if (!o.plain) {
      if (P.support.length) { var sf = 0; P.support.forEach(function (id) { sf += S.artists[id].fans * .35; }); add('sup', 'Κοινό του line-up', Math.min(.22, sf / Math.max(1, base))); }
      if (V.out) { var w = o.weather || (E.forecast(S, P) || { w: 'ok' }).w; add('wx', 'Καιρός', { rain: P.safety.tents ? -.12 : -.3, wind: -.07, cold: -.1, hot: 0, ok: 0 }[w]); }
      if (V.hot && E.season(P.abs) === 2) add('wx', 'Ζέστη μέσα', -.1);
      var T = E.T(V.tier), need = Math.max(1, Math.round(T.weeks * .45)), on = o.onSale != null ? o.onSale : P.launch ? P.abs - P.launch + 1 : P.abs - E.abs(S) + 1; if (on < need) add('time', 'Λίγος χρόνος πώλησης', -.3 * (need - on) / need);
      P.mods.forEach(function (q) { add('mod', q[0], q[1] / 100); });
    }
    var tot = base; parts.forEach(function (q) { tot += q.v; }); tot = Math.max(0, tot); var cap = E.cap(S, P);
    return { base: base, parts: parts, total: tot, cap: cap, sold: Math.min(tot, cap), fair: fair };
  };
  E.range = function (S, P) { var d = E.demand(S, P), left = P.abs - E.abs(S), w = clamp(.03 + left * .035, .03, .25), sh = (E.hash('r' + S.seed + P.id + left) - .5) * w; return { d: d, lo: Math.min(d.cap, Math.round(d.total * (1 - w + sh))), hi: Math.min(d.cap, Math.round(d.total * (1 + w + sh))) }; };
  /* ---------- κόστη ---------- */
  E.costs = function (S, P) {
    var V = E.V(S, P.venue), T = E.T(V.tier), g = E.gate(S, P), sc = E.scale(S, P), sh = 0, i, L = [];
    E.opts(P).forEach(function (o) { sh += (o.o.c || 0) * g; }); sh += (D.SHOW.len.o[P.show.len].c || 0) * g; for (i in P.moments) sh += (D.MOMENTS[i].o[P.moments[i]].c || 0) * g;
    var sup = 0; P.support.forEach(function (id) { sup += E.supFee(S, id); }); var safe = 0; D.SAFETY.forEach(function (q) { if (P.safety[q.id]) safe += E.safeCost(S, P, q); });
    var a = E.A(S, P.artist), sf = S.crew.samir ? .9 : 1;
    return { show: E.nice(sh * sf), sound: Math.round(T.prod * 1600 / 3600 * [.6, 1, 1.5][P.sound] * sc), staff: Math.round(T.prod * 1100 / 3600 * [.6, 1, 1.5][P.staff] * sc), ads: E.adSpend(P, S), support: sup, safety: safe, travel: 0, venue: E.rent(S, P), extra: a.eff.cost ? Math.round(P.fee * a.eff.cost / 100) : 0, fee: P.fee };
  };
  E.rent = function (S, P) { var V = E.V(S, P.venue), T = E.T(V.tier); if (V.own) return 0; return E.nice(T.rent * clamp(V.cap / T.cap, .75, 1.25) * (1 - (S.venues[P.venue] ? S.venues[P.venue].rel : 0) / 500)); };
  E.safeCost = function (S, P, q) { return E.nice(Math.max(q.min, E.gate(S, P) * q.c)); };
  E.permitNeed = function (S, P) { var V = E.V(S, P.venue); return V.permits || 0; };
  E.permitCost = function (S, P) { return E.nice(E.gate(S, P) * .02); };
  /* όλα όσα λείπουν πριν βγουν τα εισιτήρια */
  E.missing = function (S, P) {
    var m = []; if (!P.venue) { m.push('Διάλεξε χώρο'); return m; } if (!P.done.show) m.push('Σχεδίασε το σόου'); if (E.planScore(S, P).safety < 40) m.push('Ασφάλεια κάτω από 40: δεν βγαίνει άδεια'); if (P.set.length < 4) m.push('Θέλει τουλάχιστον 4 τραγούδια');
    if (P.rider.some(function (r1) { return !r1.ans; })) m.push('Απάντησε στις απαιτήσεις'); var c = E.launchCost(S, P); if (!E.canPay(S, c)) m.push('Λείπουν λεφτά: χρειάζονται ' + E.eur(c)); return m;
  };
  E.launchCost = function (S, P) { var c = E.costs(S, P); return c.show + c.ads + c.safety + c.travel + Math.round(c.venue * .5) + (E.launchX ? E.launchX(S, P) : 0); };
  E.launch = function (S, P) {
    var c = E.costs(S, P); E.pay(S, P, 'Χώρος', -Math.round(c.venue * .5), 'venue'); E.pay(S, P, 'Σόου', -c.show, 'show'); E.pay(S, P, 'Διαφήμιση', -c.ads, 'ads'); E.pay(S, P, 'Δίχτυ ασφαλείας', -c.safety, 'safety'); E.pay(S, P, 'Μεταφορά', -c.travel, 'travel'); if (E.launchDo) E.launchDo(S, P);
    P.paid = { venue: Math.round(c.venue * .5), ads: c.ads, rent: c.venue }; P.phase = 'sell'; P.launch = E.abs(S); P.zones.forEach(function (z) { z.p = Math.max(1, Math.round(z.p)); }); return P;
  };
  E.moreAds = function (S, P, ch) { if (P.ads[ch] >= 3) return 0; var b = E.adSpend(P, S); P.ads[ch]++; var c = E.adSpend(P, S) - b; if (!E.canPay(S, c)) { P.ads[ch]--; return 0; } E.pay(S, P, 'Διαφήμιση', -c, 'ads'); return c; };
  E.cancel = function (S, P) { /* ακύρωση: χάνεις ό,τι πλήρωσες, το μαθαίνουν όλοι */
    var ref = P.phase === 'sell' ? 1 : 0; P.phase = 'gone'; E.addRel(S, P.artist, ref ? -18 : -10); E.addRep(S, ref ? -2 - E.V(S, P.venue).tier * .5 : -.5); if (P.venue) S.venues[P.venue].rel -= 8; S.prods = S.prods.filter(function (q) { return q !== P; }); return -P.ledger.reduce(function (t, l) { return t + l.a; }, 0);
  };
  /* πόσα έχουν φύγει ως τώρα */
  E.sellStep = function (S, P, final) {
    var d = E.demand(S, P, final ? { weather: E.V(S, P.venue).out ? E.weather(S, P.abs, P.day) : null } : null), on = E.abs(S) - P.launch + 1, tot = P.abs - P.launch + 1, f = final ? 1 : Math.pow(on / (tot + .6), 1.25) * .9 + (P.presale ? .06 : 0), n = Math.min(d.cap, Math.round(d.total * Math.min(1, f)));
    P.sold = Math.min(d.cap, Math.max(P.sold, n)); P.curve.push(P.sold); if (final) P.final = d; return d;
  };
  /* ---------- γραμμές εισιτηρίων, στο ευρώ ---------- */
  E.tickets = function (S, P, sold) {
    var st = P.student ? (E.aud(S, E.A(S, P.artist)).st || 0) * .8 : 0, L = [], left = sold, z = P.zones, q = z.map(function (x) { return Math.floor(sold * x.s); }), sum = q.reduce(function (a, b) { return a + b; }, 0); q[0] += left - sum;
    z.forEach(function (x, i) { var n = q[i], pre = P.presale ? Math.floor(n * .25) : 0, s = Math.floor((n - pre) * st), f = n - pre - s, nm = z.length > 1 ? x.n : 'Εισιτήρια'; if (f) L.push({ n: nm, c: f, p: x.p }); if (s) L.push({ n: nm + ', φοιτητικό', c: s, p: Math.max(1, Math.round(x.p * .7)) }); if (pre) L.push({ n: nm + ', προπώληση', c: pre, p: Math.max(1, Math.round(x.p * .85)) }); });
    return L;
  };
  E.barMoney = function (S, P, n) { var V = E.V(S, P.venue), T = E.T(V.tier), a = E.A(S, P.artist), k = 1 + (a.eff.bar || 0) / 100 + (P.moments.mid === 'bar' ? .3 : 0) + (P.barMod || 0) / 100, sp = D.SPONSORS.find(function (q) { return q.id === P.sponsor; }); if (sp && sp.bar) k += sp.bar; if (P.show.seat === 'tables') k += .25; if (P.show.hour === 'noon') k -= .1; if (P.beer === 1) k += .15; if (P.beer === -1) k -= .12; return Math.max(0, Math.round(n * T.bar * k)); };
  E.sponsorMoney = function (S, P) { if (!P.sponsor) return 0; var T = E.T(E.V(S, P.venue).tier), q = D.SPONSORS.find(function (x) { return x.id === P.sponsor; }), a = E.A(S, P.artist), m = q.m * (1 + (a.eff.spon || 0) / 100); if (q.hate.indexOf(a.genre) >= 0) m *= .5; return Math.max(0, Math.round(T.sponsor * m / 10) * 10); };
  E.chip = function (t, g) { return { t: t, g: g }; };
  function sg(n) { return (n > 0 ? '+' : '−') + Math.abs(Math.round(n * 10) / 10).toString().replace('.', ','); }
  /* ---------- επιδράσεις από γεγονότα ---------- */
  E.apply = function (S, P, N, e, label) {
    var c = [], g = P ? E.gate(S, P) : E.T(E.tier(S)).cap * E.T(E.tier(S)).price, k; if (!e) return c;
    function gate(x) { return Math.sign(x) * Math.max(1, E.nice(Math.abs(x) * g)); }
    if (e.money) { var m = gate(e.money); E.pay(S, P, label || (m > 0 ? 'Έκτακτο έσοδο' : 'Έκτακτο έξοδο'), m, (label || 'ext') + (m > 0 ? '+' : '-')); c.push(E.chip((m > 0 ? '+' : '−') + E.fmt(m) + ' €', m > 0)); }
    if (e.eur) { E.pay(S, P, label || (e.eur > 0 ? 'Έκτακτο έσοδο' : 'Έκτακτο έξοδο'), e.eur, (label || 'ext') + (e.eur > 0 ? '+' : '-')); c.push(E.chip((e.eur > 0 ? '+' : '−') + E.fmt(e.eur) + ' €', e.eur > 0)); }
    if (e.rep) { E.addRep(S, e.rep); c.push(E.chip('Φήμη ' + sg(e.rep), e.rep > 0)); }
    if (e.buzz) { if (P) P.buzz += e.buzz; else S.genBuzz = (S.genBuzz || 0) + e.buzz; c.push(E.chip('Συζήτηση ' + sg(e.buzz), e.buzz > 0)); }
    if (e.en && N) { N.e = clamp(N.e + e.en, 0, 100); c.push(E.chip('Ενέργεια ' + sg(e.en), e.en > 0)); }
    if (e.rel && P) { E.addRel(S, P.artist, e.rel); c.push(E.chip('Σχέση με καλλιτέχνη ' + sg(e.rel), e.rel > 0)); }
    if (e.arel) for (k in e.arel) if (S.artists[k]) { E.addRel(S, k, e.arel[k]); c.push(E.chip(E.artName(S, k) + ' ' + sg(e.arel[k]), e.arel[k] > 0)); }
    if (e.vrel && P && P.venue) { S.venues[P.venue].rel = clamp(S.venues[P.venue].rel + e.vrel, -100, 100); c.push(E.chip('Σχέση με τον χώρο ' + sg(e.vrel), e.vrel > 0)); }
    if (e.crew) for (k in e.crew) if (S.crew[k]) { S.crew[k].loy = clamp(S.crew[k].loy + e.crew[k], 0, 100); c.push(E.chip(D.PEOPLE[k].n + ', αφοσίωση ' + sg(e.crew[k]), e.crew[k] > 0)); }
    if (e.fat) for (k in e.fat) if (S.crew[k]) { S.crew[k].fat = clamp(S.crew[k].fat + e.fat[k], 0, 100); c.push(E.chip(D.PEOPLE[k].n + ', κούραση ' + sg(e.fat[k]), e.fat[k] < 0)); }
    if (e.grp) for (k in e.grp) { S.groups[k] = clamp(S.groups[k] + e.grp[k], -50, 50); c.push(E.chip(D.GROUPS[k].n + ' ' + sg(e.grp[k]), e.grp[k] > 0)); }
    if (e.nrg) { S.bonusE += e.nrg; c.push(E.chip('Ενέργεια επόμενης εβδομάδας ' + sg(e.nrg), e.nrg > 0)); }
    if (e.street) { S.street = clamp(S.street + e.street, -50, 50); c.push(E.chip('Πιάτσα ' + sg(e.street), e.street > 0)); }
    if (e.rival) { S.rival.rel = clamp(S.rival.rel + e.rival, -50, 50); c.push(E.chip('Βαλαβάνης ' + sg(e.rival), e.rival > 0)); }
    if (e.sales && P) { P.mods.push([label || 'Απρόοπτο', e.sales]); c.push(E.chip('Ζήτηση ' + sg(e.sales) + '%', e.sales > 0)); }
    if (e.bar && P) { P.barMod = (P.barMod || 0) + e.bar; c.push(E.chip('Μπαρ ' + sg(e.bar) + '%', e.bar > 0)); }
    if (e.crowd && P) { P.extra = (P.extra || 0) + e.crowd; }
    if (e.safe && N) { N.safe = clamp(N.safe + e.safe, 0, 100); c.push(E.chip('Ασφάλεια ' + sg(e.safe), e.safe > 0)); }
    if (e.permit) { S.permitsBonus += e.permit; c.push(E.chip('Άδειες ' + sg(e.permit), e.permit > 0)); }
    if (e.flag) S.flags[e.flag] = E.abs(S); if (e.ygr) S.ygr = Math.max(S.ygr, e.ygr); if (e.learnSong) S.flags.song = 1;
    if (e.fans && P) { S.artists[P.artist].fans = Math.round(S.artists[P.artist].fans * (1 + e.fans / 100)); c.push(E.chip('Κοινό του καλλιτέχνη ' + sg(e.fans) + '%', e.fans > 0)); }
    if (E.applyX) E.applyX(S, P, N, e, c, sg);
    return c;
  };
  E.optCost = function (S, P, o) { if (!o.c) return 0; if (o.c >= 1) return o.c; var g = P ? E.gate(S, P) : E.T(E.tier(S)).cap * E.T(E.tier(S)).price; return Math.max(1, E.nice(g * o.c)); };
  E.ctx = function (S, P, N) {
    var a = P && E.A(S, P.artist), V = P && P.venue && E.V(S, P.venue);
    return { S: S, P: P, N: N, a: a, V: V, tier: V ? V.tier : E.tier(S), rep: S.rep, w: P ? (P.phase === 'night' || N ? E.weather(S, P.abs, P.day) : null) : null, out: V && V.out, fx: function (k) { return P && P.show.fx.indexOf(k) >= 0; }, has: function (k) { return P && !!P.safety[k]; }, eff: function (k) { return a ? a.eff[k] || 0 : 0; }, g: a && a.genre, crew: function (k) { return !!S.crew[k]; }, fill: P && P.final ? P.sold / P.final.cap : 0, art: function (k) { return !!S.artists[k]; }, year: S.year };
  };
  E.evOK = function (S, ev, cx) { var s = S.seen[ev.id]; if (s && E.abs(S) - s < (ev.cd || 40)) return false; try { return !ev.if || !!ev.if(cx); } catch (e) { return false; } };
  E.pickEvents = function (S, phase, cx, n) {
    var pool = D.EVENTS.filter(function (ev) { return ev.ph === phase && E.evOK(S, ev, cx); }), out = [];
    while (n-- > 0 && pool.length) { var ws = pool.map(function (ev) { return (typeof ev.w === 'function' ? ev.w(cx) : ev.w || 1) * (S.seen[ev.id] ? .35 : 1); }), t = ws.reduce(function (a, b) { return a + b; }, 0), x = E.rnd(S) * t, i = 0; while (i < pool.length - 1 && (x -= ws[i]) > 0) i++; out.push(pool[i].id); pool.splice(i, 1); }
    return out;
  };
  E.ev = function (id) { return D.EV_IX[id]; };
  E.tpl = function (S, P, t) { /* {A} όνομα, [ενικός/πληθυντικός], {V} χώρος */
    var a = P && E.A(S, P.artist); return t.replace(/\{A\}/g, a ? E.artName(S, P.artist) : '').replace(/\{V\}/g, P && P.venue ? E.V(S, P.venue).n : '').replace(/\{C\}/g, S.company.n).replace(/\[([^\/\]]*)\/([^\]]*)\]/g, function (m, x, y) { return a && a.pl ? y : x; });
  };
  E.resolve = function (S, id, i, P, N) {
    var ev = E.ev(id), o = ev.o[i], cost = E.optCost(S, P, o), out = o.out, e = o.e, c = []; S.seen[id] = E.abs(S);
    if (cost) { E.pay(S, P, ev.t, -cost, 'ev_' + id); c.push(E.chip('−' + E.fmt(cost) + ' €', false)); }
    if (o.p != null) { var pr = typeof o.p === 'function' ? o.p(E.ctx(S, P, N)) : o.p; if (E.rnd(S) >= pr) { out = o.bad.out; e = o.bad.e; } }
    c = c.concat(E.apply(S, P, N, e, ev.t)); var f = (e && e.next) || o.f; if (f) S.queue.push({ id: f, at: E.abs(S) + (o.d || 2), pid: P ? P.id : 0, art: P ? P.artist : null });
    if (!c.length) c.push(E.chip(f ? 'Θα έχει συνέχεια' : 'Δεν άλλαξε κάτι σήμερα', true)); return { out: E.tpl(S, P, out), chips: c };
  };
  /* ---------- βραδιά ---------- */
  E.startNight = function (S, P) {
    E.sellStep(S, P, true); P.phase = 'night'; var ps = E.planScore(S, P), m = E.match(S, P), V = E.V(S, P.venue), a = E.A(S, P.artist), cx, w = E.weather(S, P.abs, P.day), n = P.set.length, en = Math.min(E.encN(P), n - 3), main = P.set.slice(0, n - en), B = [], t0 = D.SHOW.hour.o[P.show.hour].start;
    B.push({ k: 'pre', n: D.MOMENTS.pre.o[P.moments.pre].n, m: ['pre'] }); P.support.forEach(function (id) { B.push({ k: 'sup', a: id, n: 'Ανοίγει: ' + E.artName(S, id) }); });
    main.forEach(function (id, i) { var b = { k: 'song', s: id, m: [] }; if (!i) b.m = ['ent', 'open']; if (i === Math.floor(main.length / 2) && i) b.m.push('mid'); if (i === Math.floor(main.length * .75) && i > 1 && b.m.indexOf('mid') < 0) b.m.push('sur'); if (i === main.length - 1) b.m.push('fin'); B.push(b); });
    if (!B.some(function (b) { return b.m && b.m.indexOf('sur') >= 0; })) B[B.length - 1].m.unshift('sur');
    if (en > 0) P.set.slice(n - en).forEach(function (id, i) { B.push({ k: 'enc', s: id, m: i ? [] : ['enc'] }); });
    var fill = P.sold / Math.max(1, P.final.cap), N = { pid: P.id, B: B, i: 0, e: 0, hist: [], log: [], safe: ps.safety, sound: ps.sound, view: ps.view, match: m.total, fill: fill, w: w, sig: { lights: 0, bass: 0 }, sigLog: [], strong: 0, slow: 0, t: t0 - .5 * P.support.length, cr: {}, danger: null, dseen: 0, stops: 0, hurt: 0, done: false, cut: false, auto: false, seen: [], over: 0 };
    N.e = clamp(26 + fill * 22 + (m.total - 50) * .15 + (P.reh || 0), 10, 75); N.reh = P.reh || 0; P.night = N; S.nightId = P.id;
    cx = E.ctx(S, P, N); var set = S.settings.crises, k = set === 'rare' ? E.ri(S, 1, 2) : set === 'chaos' ? E.ri(S, 3, 5) : E.ri(S, 2, 4); if (V.tier === 1) k = Math.min(k, 2); if (S.shows === 0) k = 1; if (cx.eff('chaos') > 8 && E.rnd(S) < .5) k++;
    var ids = E.pickEvents(S, 'night', cx, k), slots = []; for (var i = 1; i < B.length; i++) slots.push(i); ids.forEach(function (id) { if (!slots.length) return; var ev = E.ev(id), pos = ev.at === 'pre' ? 0 : ev.at === 'end' ? B.length - 1 : null; if (pos == null || N.cr[pos]) pos = slots[Math.floor(E.rnd(S) * slots.length)]; slots = slots.filter(function (q) { return Math.abs(q - pos) > 1; }); N.cr[pos] = id; });
    N.inc = [E.ri(S, 1, B.length - 1)]; if (V.tier >= 2 && E.rnd(S) < .45) N.inc.push(E.ri(S, 1, B.length - 1)); return N;
  };
  E.beatLabel = function (S, P, b) { if (b.k === 'song' || b.k === 'enc') return E.song(S, P, b.s).n; return b.n; };
  /* σήμα στη σωστή στιγμή. q = 0..1 ακρίβεια */
  E.signal = function (S, P, N, type, q) {
    var used = N.sig[type]++, d, f = Math.pow(type === 'lights' ? .45 : .62, used);
    if (type === 'lights') d = N.e < 48 ? 17 * f * (.5 + .5 * q) : 6 * f * q - (used ? 3 : 0); else d = q < .25 ? -4 : 15 * q * f - (used > 2 ? 3 : 0);
    d = Math.round(d); N.e = clamp(N.e + d, 0, 100); N.sigLog.push([type, q, d]); return { d: d, used: used };
  };
  E.stop = function (S, P, N) { N.stops++; if (N.danger) { N.danger = null; N.saved = (N.saved || 0) + 1; N.e = clamp(N.e - 6, 0, 100); N.safe = clamp(N.safe + 10, 0, 100); return { ok: 1, t: 'Σταμάτησες τη μουσική. Ο κόσμος έκανε δύο βήματα πίσω, σηκώθηκε ένα κορίτσι, ήπιε νερό. Μετά χειροκρότησαν.' }; } N.e = clamp(N.e - 14, 0, 100); return { ok: 0, t: 'Σταμάτησε η μουσική χωρίς λόγο. Κοιτάζονται όλοι μεταξύ τους.' }; };
  E.target = function (S, P, N, b) {
    var a = E.A(S, P.artist), t, why = [], end = N.B.length;
    if (b.k === 'pre') t = 30 + N.fill * 14 + (D.MOMENTS.pre.o[P.moments.pre].en * E.nov(S, 'pre_' + P.moments.pre)) * 1.5;
    else if (b.k === 'sup') { var x = E.A(S, b.a), c = E.chem(S, b.a, P.artist)[0]; t = 34 + x.live * .22 + c * 5 + 0; if (x.live > a.live + 8) { N.steal = b.a; } }
    else {
      var s = E.song(S, P, b.s), i = s.i; N.strong = i >= 80 ? N.strong + 1 : 0; N.slow = i < 62 ? N.slow + 1 : 0; t = 9 + i * .56 + (a.live - 65) * .22 + (s.hit ? 4 : 0) - (s.nu ? 2 : 0);
      if (N.strong >= 3) { t -= 12; why.push('κουρασμένοι'); } if (N.slow >= 2) { t -= P.show.seat === 'stand' ? 12 : 4; why.push('δύο αργά'); }
      t += (N.match - 60) * .42 + (N.sound - 62) * .18 + (N.view - 80) * .1 + (N.fill > .9 ? 7 : N.fill > .6 ? 2 : N.fill < .35 ? -11 : -4); if (P.show.crowd === 'sing' && s.hit) t += 4; if (P.show.crowd === 'pick') t += 2; if (P.show.dancers === 'd6') t += 2; if (P.show.dancers === 'd14') t += 4;
      P.show.fx.forEach(function (f) { t += D.SHOW.fx.o[f].en * E.nov(S, 'o_' + f) * .5; }); t += (a.eff.en || 0) * .8;
      (b.m || []).forEach(function (m) { var o = D.MOMENTS[m].o[P.moments[m]]; t += o.en * E.nov(S, m + '_' + P.moments[m]) * 1.25; if (o.later) N.later = (N.later || 0) + o.later; });
      if (N.later) t += N.later * .5; if (N.i <= 2 + P.support.length) t += (a.eff.st || 0) + (N.reh || 0); if (N.i >= end - 3) t += (a.eff.fin || 0) * .8 + (S.flags.fearend ? 4 : 0); if (b.k === 'enc') t += 5; if (S.crew.samir) t += 1;
      if (E.A(S, P.artist).hates.indexOf('noon') >= 0 && P.show.hour === 'noon') t -= 6; if (N.steal) t -= 4;
      if (P.show.hour === 'midn' && (E.aud(S, a).fa || 0) > .3) t -= 8;
    }
    return { t: clamp(t, 4, 100), why: why };
  };
  E.beat = function (S) { /* προχωράει μία στιγμή της βραδιάς */
    var P = E.prod(S, S.nightId), N = P.night, b = N.B[N.i], V = E.V(S, P.venue), log = [];
    if (N.danger) { N.danger = null; N.hurt++; N.e = clamp(N.e - 18, 0, 100); E.addRep(S, -1.5 - V.tier * .3); S.groups.fa = clamp(S.groups.fa - 5, -50, 50); log.push([-1, 'Ένα παιδί λιποθύμησε στα κάγκελα. Το πήραν οι δικοί του. Είναι καλά, αλλά το είδαν όλοι.']); }
    var r1 = E.target(S, P, N, b), n = (E.rnd(S) - .5) * 7; N.e = clamp(N.e + (r1.t - N.e) * .58 + n, 2, 100);
    if (N.auto && (b.k === 'song' || b.k === 'enc')) { if (N.e < 44 && !N.sig.lights) { E.signal(S, P, N, 'lights', .5); log.push([1, 'Φώτα στο κοινό.']); } else if (N.sig.bass < 2 && N.i % 3 === 2) { E.signal(S, P, N, 'bass', .5); log.push([1, 'Καπνός και μπάσο.']); } }
    var L = E.beatLabel(S, P, b); N.hist.push({ t: N.t, e: Math.round(N.e), n: L, k: b.k }); if (N.inc.indexOf(N.i) >= 0) { var q = V.inc.filter(function (x) { return N.seen.indexOf(x[0]) < 0; })[S.venues[V.id] && (S.venues[V.id].n || 0) % 2 && N.seen.length === 0 ? 1 : 0] || null; if (q) { N.seen.push(q[0]); log.push([q[1].en > 0 ? 1 : -1, q[0]]); E.apply(S, P, N, q[1], V.n); } }
    var len = D.SHOW.len.o[P.show.len], mins = +len.n.split(' ')[0] / Math.max(4, P.set.length) + (N.i === 1 ? Math.max(0, E.A(S, P.artist).eff.st < -4 ? 12 : 0) : 0); N.t += b.k === 'pre' ? .5 * 0 + .02 : b.k === 'sup' ? .5 : mins / 60;
    if (b.k === 'song' && N.i === N.B.length - 1 - E.encN(P) && E.A(S, P.artist).eff.over) N.t += E.A(S, P.artist).eff.over / 60; if (b.k === 'enc' && b.m && b.m.length) N.t += (D.MOMENTS.enc.o[P.moments.enc].over || 0) / 120;
    N.i++; if (N.i >= N.B.length) N.done = true;
    var cl = V.close, dawn = P.show.hour === 'dawn', late = !dawn && N.t > cl + .01; if (late) { N.over = Math.round((N.t - cl) * 60); if (V.strict && !N.done && !N.cut) { N.cut = true; N.done = true; N.e = clamp(N.e - 22, 0, 100); log.push([-1, 'Στις ' + E.time(cl) + ' ακριβώς έπεσε ο γενικός. Το τελευταίο ρεφρέν το είπε το κοινό στο σκοτάδι.']); } }
    if (!N.done && N.B[N.i].k !== 'pre' && N.safe < 62 && N.fill > .6 && N.e > 55 && N.dseen < 2 && E.rnd(S) < (66 - N.safe) / 90) { N.danger = 1; N.dseen++; }
    log.forEach(function (l) { N.log.push([N.t, l[0], l[1]]); }); return { b: b, e: Math.round(N.e), log: log };
  };
  E.crisisAt = function (N) { return N.cr[N.i] && !N['c' + N.i] ? N.cr[N.i] : null; };
  E.fullAuto = function (S, chooser) { /* ολόκληρη βραδιά χωρίς παίκτη */
    var P = E.prod(S, S.nightId), N = P.night; N.auto = true; while (!N.done) { var c = E.crisisAt(N); if (c) { N['c' + N.i] = 1; E.resolve(S, c, chooser ? chooser(E.ev(c)) : 0, P, N); } if (N.danger) E.stop(S, P, N); E.beat(S); } return N;
  };
  /* ---------- το επόμενο πρωί ---------- */
  E.settle = function (S) {
    var P = E.prod(S, S.nightId), N = P.night, V = E.V(S, P.venue), T = E.T(V.tier), a = E.A(S, P.artist), x = S.artists[P.artist], c = E.costs(S, P), i, k, R = { chips: [], notes: [] };
    var L = E.tickets(S, P, P.sold), gate = 0; L.forEach(function (l) { gate += l.c * l.p; E.pay(S, P, l.n + ', ' + E.fmt(l.c) + ' × ' + l.p + ' €', l.c * l.p, 'tk' + l.n); });
    E.pay(S, P, 'Ποσοστό από το μπαρ', E.barMoney(S, P, P.sold), 'bar'); if (P.sponsor) E.pay(S, P, 'Χορηγός', E.sponsorMoney(S, P), 'spon');
    E.pay(S, P, 'Αμοιβή καλλιτέχνη', -(P.fee - Math.round(P.fee * .3)), 'fee'); if (P.pct) E.pay(S, P, 'Ποσοστό καλλιτέχνη ' + P.pct + '%', -Math.round(gate * P.pct / 100), 'pct'); E.pay(S, P, 'Χώρος', -(P.paid.rent - P.paid.venue), 'venue'); E.pay(S, P, 'Ήχος και φώτα', -c.sound, 'sound'); E.pay(S, P, 'Προσωπικό και ασφάλεια', -c.staff, 'staff'); if (c.support) E.pay(S, P, 'Line-up', -c.support, 'sup'); if (c.extra > 0) E.pay(S, P, 'Ιδιοτροπίες καλλιτέχνη', -c.extra, 'ecc');
    if (N.over > 0 && V.neigh && !P.quiet) { var fine = E.nice(E.gate(S, P) * .004 * Math.min(30, N.over) / 5 * V.neigh * (P.safety.neigh ? .4 : 1)); if (fine > 0) { E.pay(S, P, 'Πρόστιμο ώρας, ' + N.over + ' λεπτά', -fine, 'fine'); S.venues[P.venue].rel -= 4; } }
    /* ποιότητα */
    var H = N.hist.filter(function (h) { return h.k !== 'pre'; }); if (!H.length) H = [{ e: 12 }]; var avg = H.reduce(function (t, h) { return t + h.e; }, 0) / Math.max(1, H.length), last = H.slice(-2).reduce(function (t, h) { return t + h.e; }, 0) / Math.min(2, H.length), q = avg * .36 + last * .17 + N.match * .28 + N.sound * .09 + Math.min(100, N.safe + 15) * .05 + N.view * .05; q = clamp(Math.round(q - N.hurt * 6 + (S.shows === 0 ? 6 : 0)), 0, 100); R.q = q; R.avg = Math.round(avg); R.last = Math.round(last);
    var fill = P.sold / Math.max(1, P.final.cap); R.fill = fill; R.sold = P.sold; R.cap = P.final.cap; R.out = P.sold >= P.final.cap;
    var g = clamp((q - 50) / 26 * .62 + (fill - .5) * .85, -1, 1.1), room = clamp((E.T(Math.min(V.tier + 1, D.TIERS.length - 1)).rep + 6 - S.rep) / 8, .08, 1), d = g > 0 ? g * (1.1 + 1.0 * V.tier) * room : g * (.5 + .45 * V.tier); if (S.shows === 0) d = Math.max(d, 1.5); if (V.tier < E.tier(S) - 1 && q > 60) S.street = clamp(S.street + 3, -50, 50); d = Math.round(d * 10) / 10; E.addRep(S, d); R.rep = d;
    /* σχέση, κοινό και αξία καλλιτέχνη */
    var rd = Math.round((q - 52) / 6 + (fill - .55) * 8); P.rider.forEach(function (z) { if (z.caught) rd -= 2; }); E.addRel(S, P.artist, rd); R.rel = rd; x.shows++; x.last = P.abs; x.buzz = clamp(x.buzz * .5 + (q - 52) / 4 + (a.eff.buzz || 0) + P.buzz * .4, -20, 30); var gr = clamp((q - 50) / 100 * .28 + (fill > .95 ? .05 : fill < .4 ? -.05 : 0), -.1, .2) * (V.tier >= x.t ? 1 : .4); x.fans = Math.max(10, Math.round(x.fans * (1 + gr))); R.fans = Math.round(gr * 100); E.retier(S, P.artist);
    P.support.forEach(function (id) { var y = S.artists[id]; E.addRel(S, id, q > 55 ? 4 : 0); y.fans = Math.round(y.fans * (1 + clamp((q - 50) / 200, 0, .15) + (x.t > y.t ? .06 : 0))); y.buzz = clamp(y.buzz + 4, -20, 30); y.shows++; E.retier(S, id); });
    S.venues[P.venue].rel = clamp(S.venues[P.venue].rel + (q > 60 ? 5 : q < 40 ? -4 : 1), -100, 100); S.venues[P.venue].n = (S.venues[P.venue].n || 0) + 1;
    /* ομάδες κοινού */
    var au = E.aud(S, a), hits = 0, nw = 0; P.set.forEach(function (id) { var s = E.song(S, P, id); if (s.hit || s.old) hits++; if (s.nu) nw++; }); var pr = E.avgPrice(S, P), fair = P.final.fair, seat = P.show.seat, GR = {}; for (k in au) { var z = (q - 56) / 6, w = [];
      if (k === 'st') { if (pr <= fair * .95) { z += 2; w.push('φτηνό εισιτήριο'); } if (pr > fair * 1.12) { z -= 4; w.push('ακριβό εισιτήριο'); } if (P.beer === 1) { z -= 3; w.push('ακριβή μπίρα'); } if (P.beer === -1) z += 2; if (P.student) z += 1; }
      if (k === 'rk') { z += (N.sound - 66) / 6; w.push(N.sound >= 72 ? 'ήχος που τον νιώθεις' : N.sound < 58 ? 'άτονος ήχος' : ''); if (P.show.len === 'm60') { z -= 3; w.push('μικρή διάρκεια'); } if (P.show.len === 'm120' || P.show.len === 'm180') z += 1.5; }
      if (k === 'fa') { if (seat === 'stand') { z -= 2; w.push('χωρίς καθίσματα'); } else z += 1.5; if (P.show.hour === 'noon') z += 2.5; if (P.show.hour === 'midn') { z -= 4; w.push('πολύ αργά'); } if (P.show.fx.indexOf('fog') >= 0) { z -= 1.5; w.push('καπνός'); } z += (N.safe - 60) / 15; }
      if (k === 'no') { z += hits >= 3 ? 2 : -2; if (nw > 1) { z -= 1.5; w.push('καινούργια τραγούδια'); } if (hits >= 3) w.push('τα παλιά τραγούδια'); }
      if (k === 'mo') { if (P.show.lights === 'color' || P.show.lights === 'laser' || P.show.screens === 'live') { z += 2; w.push('ωραίο φως για φωτογραφία'); } if (P.show.lights === 'candle' || P.show.crowd === 'nophone') { z -= 1; w.push('δεν βγήκε καμία φωτογραφία'); } }
      z = clamp(z, -8, 8); GR[k] = { z: Math.round(z), w: w.filter(Boolean)[0] || (z > 0 ? 'πέρασαν καλά' : 'δεν ενθουσιάστηκαν') }; S.groups[k] = clamp(Math.round(S.groups[k] + z * (.35 + au[k])), -50, 50); } R.groups = GR;
    for (k in a.eff) if (k === 'fam') S.groups.fa = clamp(S.groups.fa + a.eff.fam, -50, 50);
    R.rev = P.ledger.filter(function (l) { return l.a > 0; }).reduce(function (t, l) { return t + l.a; }, 0); R.exp = -P.ledger.filter(function (l) { return l.a < 0; }).reduce(function (t, l) { return t + l.a; }, 0); R.net = R.rev - R.exp; if (S.shows === 0 && R.net < 0) { E.pay(S, P, 'Κουτί στην είσοδο: η μαμά', -R.net + 5, 'mama'); R.rev += -R.net + 5; R.net = R.rev - R.exp; }
    R.reviews = E.reviews(S, P, N, R); R.moment = E.moment(S, P, N, R);
    for (k in S.crew) { S.crew[k].fat = clamp(S.crew[k].fat + 14 + V.tier * 2, 0, 100); if (q > 65) S.crew[k].loy = clamp(S.crew[k].loy + 2, 0, 100); }
    S.ideas.push(['t_' + P.show.theme].concat(E.opts(P).filter(function (o) { return o.c !== 'theme' && o.o.c > 0; }).map(function (o) { return 'o_' + o.k; }), Object.keys(P.moments).filter(function (m) { return D.MOMENTS[m].o[P.moments[m]].en; }).map(function (m) { return m + '_' + P.moments[m]; }))); if (S.ideas.length > 8) S.ideas.shift();
    var hrec = { id: P.id, artist: P.artist, an: E.artName(S, P.artist), venue: P.venue, abs: P.abs, day: P.day, name: P.show.name, show: P.show, sold: P.sold, cap: P.final.cap, net: R.net, q: q, rep: d, review: R.reviews[0], moment: R.moment, tour: P.tour || null }; S.history.push(hrec); S.shows++;
    if (R.out && P.venue === 'ntamari' && !S.goal) { S.goal = E.abs(S); R.goal = 1; } P.phase = 'morning'; P.report = R; if (E.settleX) E.settleX(S, P, N, R, hrec); return R;
  };
  E.close = function (S, P) { P.phase = 'gone'; S.prods = S.prods.filter(function (q) { return q !== P; }); S.nightId = null; };
  E.retier = function (S, id) { var x = S.artists[id], a = E.A(S, id), t = 1, i; for (i = 1; i < D.TIERS.length; i++) if (x.fans >= D.TIERS[i].cap * .52) t = i; if (t > x.t) { x.t++; x.fee = E.nice(Math.max(x.fee * 1.5, D.TIERS[x.t].fee * (x.rel > 40 ? .62 : .8))); S.news.push([E.abs(S), E.artName(S, id) + ': ' + (a.pl ? 'ανέβηκαν' : 'ανέβηκε') + ' σκαλί. Τώρα γεμίζ' + (a.pl ? 'ουν' : 'ει') + ' ' + ['', 'σαλόνια', 'υπόγεια', 'μπαρ', 'κλαμπ', 'παλιά σινεμά', 'θέατρα βράχων', 'κλειστά γήπεδα', 'λιμάνια', 'αεροδρόμια', 'στάδια'][x.t] + '.']); } else if (x.fans < D.TIERS[x.t].cap * .28 && x.t > 1) { x.t--; x.fee = E.nice(x.fee * .6); } };
  E.reviews = function (S, P, N, R) {
    var c = { P: P, N: N, R: R, a: E.A(S, P.artist), V: E.V(S, P.venue), q: R.q, fill: R.fill }, L = []; D.REVIEWS.forEach(function (x, i) { try { if (x[0](c)) L.push([x[1], i, x[2] || 1]); } catch (e) { } }); var u = S.used.rev = S.used.rev || [], F = L.filter(function (x) { return u.indexOf(x[1]) < 0; }); if (F.length < 2) F = L; F.sort(function (a1, b1) { return b1[2] - a1[2] || E.hash(P.id + '_' + a1[1]) - E.hash(P.id + '_' + b1[1]); }); var o = F.slice(0, 2); o.forEach(function (x) { u.push(x[1]); }); return o.map(function (x) { return E.tpl(S, P, x[0]); });
  };
  E.moment = function (S, P, N, R) { var top = N.hist.reduce(function (a, b) { return b.e > a.e ? b : a; }, N.hist[0]); if (N.saved) return 'Στις ' + E.time(top.t) + ' σταμάτησες τα πάντα για έναν άνθρωπο. Μετά τραγούδησαν όλοι.'; if (N.cut) return 'Το τελευταίο ρεφρέν ειπώθηκε στο σκοτάδι, χωρίς ρεύμα, από όλους.'; return E.line(S, 'mom', D.MOMLINES).replace('{S}', top.n).replace('{T}', E.time(top.t)).replace('{E}', top.e); };
  /* ---------- αντίπαλος: οι ίδιοι κανόνες ---------- */
  E.rivalTier = function (S) { var t = 1; for (var i = 1; i < D.TIERS.length; i++) if (S.rival.rep >= D.TIERS[i].rep) t = i; return Math.min(t, D.MAXTIER || 6); };
  E.rivalWeek = function (S) {
    var R = S.rival, m = S.settings.rival, now = E.abs(S), out = []; if (m === 'none') return out;
    R.shows.filter(function (q) { return q.abs === now; }).forEach(function (q) { var P = q.P, d; P.launch = P.abs - 3; d = E.demand(S, P, { weather: E.weather(S, P.abs, P.day) }); q.sold = d.sold; var gate = 0; P.sold = d.sold; E.tickets(S, P, d.sold).forEach(function (l) { gate += l.c * l.p; }); var c = E.costs(S, P), net = gate + E.barMoney(S, P, d.sold) + (E.V(S, P.venue).tier >= 3 ? E.T(E.V(S, P.venue).tier).sponsor : 0) - c.show - c.sound - c.staff - c.ads - c.venue - P.fee; R.money += net; q.net = net; var f = d.sold / d.cap; R.rep = clamp(R.rep + (f - .55) * 3 * clamp((E.T(Math.min(E.V(S, P.venue).tier + 1, D.TIERS.length - 1)).rep + 8 - R.rep) / 10, .1, 1), 0, 100); var x = S.artists[q.artist]; x.fans = Math.round(x.fans * (f > .85 ? 1.04 : f < .4 ? .96 : 1)); x.last = now; x.fee = E.nice(x.fee * (m === 'ruth' ? 1.03 : 1.01)); out.push(q); });
    R.shows = R.shows.filter(function (q) { return q.abs > now - 1; }); var max = m === 'mild' ? 2 : m === 'ruth' ? 5 : 4; if (R.shows.length < max && E.rnd(S) < (m === 'mild' ? .35 : .65)) E.rivalBook(S, out);
    if (R.money < 0) { R.money = 15000; R.rep = Math.max(20, R.rep - 5); S.news.push([now, 'Η «Μεγάλη Σκηνή ΑΕ» πούλησε ένα φορτηγάκι. Ο Βαλαβάνης το λέει «στρατηγική ελαφρότητα».']); } return out;
  };
  E.rivalBook = function (S) {
    var R = S.rival, m = S.settings.rival, t = E.rivalTier(S), now = E.abs(S), abs = now + E.ri(S, 4, 7), day = E.choose(S, [3, 4, 5, 5]); if (m === 'ruth' && E.rnd(S) < .6) { var my = S.prods.filter(function (p) { return p.abs > now + 1 && p.phase !== 'gone'; }); if (my.length) { var h = E.choose(S, my); abs = h.abs; day = h.day; } }
    var A = Object.keys(S.artists).filter(function (id) { var x = S.artists[id]; return (x.t === t || x.t === t - 1) && !S.custom[id] && !(S.signed && S.signed[id]) && x.off <= now && !S.prods.some(function (p) { return (p.artist === id && p.phase !== 'gone' && Math.abs(p.abs - abs) < 3) || p.support.indexOf(id) >= 0 && p.abs === abs; }) && !R.shows.some(function (q) { return q.artist === id && Math.abs(q.abs - abs) < 4; }) && !(E.busyX && E.busyX(S, id, abs)) && E.hash('a' + S.seed + id + abs) >= .14; });
    if (!A.length) return; A.sort(function (a, b) { return S.artists[b].fans / S.artists[b].fee - S.artists[a].fans / S.artists[a].fee; }); var id = E.choose(S, A.slice(0, m === 'mild' ? A.length : 8)), x = S.artists[id], V = Object.keys(D.VENUES).filter(function (v) { var q = D.VENUES[v]; return (q.city || 'ath') !== '*' && (E.cityOf ? E.cityOf(S, v) === S.cityId || E.hash('rc' + v + abs) < .12 : true) && !q.weeks && !q.once && q.tier === x.t && E.free(S, v, abs, day) && !(q.season != null && q.season !== E.season(abs)) && E.hash('v' + S.seed + v + abs + day) >= (q.tier === 1 ? 0 : .16) && v !== 'salon' && v !== 'taratsa'; }); if (!V.length) return; if (R.money < x.fee) return;
    var pid = S.pid, P = E.newProd(S, id, abs, day); S.prods.pop(); S.pid = pid; P.id = -1; P.venue = E.choose(S, V); P.fee = E.nice(x.fee * 1.05); P.ads = { poster: 1, social: 1, radio: 1, press: 0 }; if (E.rnd(S) < .7) { var best = 'clean', bs = -9, k; for (k in D.SHOW.theme.o) { var s = 0; D.SHOW.theme.o[k].t.forEach(function (z) { s += D.GENRES[E.A(S, id).genre].l[z] || 0; }); if (s > bs) { bs = s; best = k; } } P.show.theme = best; } else P.show.theme = E.choose(S, Object.keys(D.SHOW.theme.o)); E.fixShow(S, P); P.plan = E.makePlan(S, P, 'bal'); P.zones = [{ n: 'Είσοδος', s: 1, p: Math.round(E.T(x.t).price * (E.rnd(S) < .2 ? 1.25 : 1)) }]; R.shows.push({ artist: id, venue: P.venue, abs: abs, day: day, P: P });
  };
  /* ---------- τέλος εβδομάδας ---------- */
  E.weekCost = function (S) { var c = 25 + Math.round(S.rep * 4), k; if (S.flags.van) c -= 25; if (S.flags.mama) c -= 20; if (S.settings.cap === 'inf') c = 0; c = Math.max(0, c); for (k in S.crew) c += S.crew[k].pay; return c; };
  E.showsNow = function (S) { return S.prods.filter(function (p) { return p.abs === E.abs(S) && (p.phase === 'sell' || p.phase === 'night' || p.phase === 'morning'); }); };
  E.lateProds = function (S) { return S.prods.filter(function (p) { return p.abs === E.abs(S) && p.phase === 'setup'; }); };
  E.endWeek = function (S) {
    var rep = { sales: [], rival: [], news: [], ev: [] }, now = E.abs(S), k;
    E.lateProds(S).forEach(function (P) { var l = E.cancel(S, P); rep.news.push('Δεν βγήκαν ποτέ εισιτήρια για: ' + E.artName(S, P.artist) + '. Η βραδιά χάθηκε, μαζί με ' + E.eur(l) + '.'); });
    S.prods.forEach(function (P) { if (P.phase === 'sell') { var b = P.sold; E.sellStep(S, P); rep.sales.push([P.id, P.sold - b, P.sold]); } }); rep.rival = E.rivalWeek(S).map(function (q) { return { a: E.artName(S, q.artist), v: E.V(S, q.venue).n, sold: q.sold, net: q.net }; });
    var wc = E.weekCost(S); if (wc) E.pay(S, null, 'Πάγια εβδομάδας', -wc); rep.cost = wc; S.debts = S.debts.filter(function (d) { var a = Math.min(d.w, d.left); E.pay(S, null, d.n, -a); d.left -= a; return d.left > 0; });
    for (k in S.crew) { S.crew[k].fat = clamp(S.crew[k].fat - 9, 0, 100); if (S.crew[k].fat > 80) S.crew[k].loy = clamp(S.crew[k].loy - 3, 0, 100); } for (k in S.artists) S.artists[k].buzz *= .93; if (S.genBuzz) { S.prods.forEach(function (p) { p.buzz += S.genBuzz * .5; }); S.genBuzz = 0; }
    if (E.weekX) E.weekX(S, rep); S.week++; if (S.week > E.WEEKS) { S.week = 1; S.year++; rep.year = 1; E.yearly(S, rep); } S.energy = clamp(10 + S.bonusE + (S.flags.stavroula2 ? 1 : 0), 4, 12); S.bonusE = 0;
    E.bust(S, rep); E.queueEvents(S); if (S.settings.years !== 'inf' && S.year > +S.settings.years && !S.over) S.over = { k: 'years' }; return rep;
  };
  E.bust = function (S, rep) {
    if (S.settings.bust === 'never' || S.settings.cap === 'inf') return; if (S.money < 0) S.neg++; else S.neg = 0; var soon = S.prods.some(function (p) { return p.phase === 'sell' && p.abs - E.abs(S) <= 1; });
    if (S.money < 0 && S.neg >= 3 && !soon || S.money < -E.credit(S) * 1.5 && !soon) { if (S.settings.bust === 'second' && !S.bustUsed) { S.bustUsed = 1; S.neg = 0; var give = 2000 - S.money; S.debts.push({ n: 'Δόση στον θείο', w: 60, left: Math.round(give * 1.1) }); E.pay(S, null, 'Δάνειο από τον θείο', give); S.prods.filter(function (p) { return p.phase === 'setup'; }).forEach(function (p) { E.cancel(S, p); }); E.addRep(S, -3); rep.second = 1; } else S.over = { k: 'bust' }; }
  };
  E.yearly = function (S, rep) { /* οι καλλιτέχνες δεν μένουν ίδιοι */
    var ids = Object.keys(S.artists), n = 0; Object.keys(S.flags).forEach(function (f) { if (f.indexOf('sum_') !== 0) return; var id = f.slice(4); if (S.flags[f] >= S.year) return; delete S.flags[f]; var kept = S.history.filter(function (h) { return h.artist === id && E.fromAbs(h.abs).y === S.year - 1; }).length > 1 || S.prods.some(function (p) { return p.artist === id; }); if (!kept && S.artists[id]) { E.addRel(S, id, -12); S.news.push([E.abs(S), E.artName(S, id) + ': περίμενε εκείνο το καλοκαίρι που υποσχέθηκες.']); } }); ids.forEach(function (id) { var x = S.artists[id], a = E.A(S, id), h = E.rnd(S), nm = E.artName(S, id); if (S.prods.some(function (p) { return p.artist === id || p.support.indexOf(id) >= 0; })) return; if (S.custom[id]) return; if (x.back && x.back <= S.year) { x.back = 0; x.fans = Math.round(x.fans * 1.25); S.news.push([E.abs(S), nm + ': επιστροφή. Λένε ότι δεν ήταν ποτέ για τα λεφτά.']); return; }
      if (h < .09) { x.fans = Math.round(x.fans * 1.3); x.buzz = 10; if (n++ < 5) S.news.push([E.abs(S), nm + ': ' + E.line(S, 'up', D.NEWS_UP)]); E.retier(S, id); } else if (h < .17) { x.fans = Math.round(x.fans * .78); if (n++ < 5) S.news.push([E.abs(S), nm + ': ' + E.line(S, 'down', D.NEWS_DOWN)]); E.retier(S, id); } else if (h < .19 && a.members > 1 && a.members < 8 && id !== 'ygr') { x.off = E.abs(S) + E.WEEKS * E.ri(S, 1, 2); x.back = S.year + Math.ceil((x.off - E.abs(S)) / E.WEEKS); S.news.push([E.abs(S), nm + ': διάλυση. Η ανακοίνωση είχε τρία ορθογραφικά και δύο δικηγόρους.']); } else if (h < .2 && a.members > 1 && a.members < 6 && id !== 'ygr' && !x.mem) { x.mem = 1; x.name = a.n + ' (σόλο)'; x.fans = Math.round(x.fans * .85); S.news.push([E.abs(S), a.n + ': έμεινε ένας. Κρατάει το όνομα και το βαν.']); } });
    if (S.news.length > 40) S.news = S.news.slice(-40);
  };
  E.queueEvents = function (S) {
    var now = E.abs(S), due = S.queue.filter(function (q) { return q.at <= now; }); S.queue = S.queue.filter(function (q) { return q.at > now; }); due.forEach(function (q) { var P = q.pid && E.prod(S, q.pid); S.pending.push({ id: q.id, pid: P ? P.id : 0, art: q.art || null }); });
    if (S.shows < 1) return; var n = { rare: .35, norm: .7, chaos: 1 }[S.settings.crises]; if (S.pending.length < 2 && E.rnd(S) < n) { var sell = S.prods.filter(function (p) { return p.phase === 'sell' && p.abs > now; }), P1 = sell.length && E.rnd(S) < .55 ? E.choose(S, sell) : null, id = P1 ? E.pickEvents(S, 'sell', E.ctx(S, P1), 1)[0] : null; if (!id) { P1 = null; id = E.pickEvents(S, 'week', E.ctx(S, null), 1)[0]; } if (id) S.pending.push({ id: id, pid: P1 ? P1.id : 0 }); }
    var st = E.story && E.story(S); if (st) S.pending.push(st);
  };
  /* ---------- ομάδα ---------- */
  E.hire = function (S, k) { var p = D.PEOPLE[k]; S.crew[k] = { pay: p.pay, fat: 10, loy: 55, since: E.abs(S), sc: 0 }; };
  E.recipe = function (P) { return { show: JSON.parse(JSON.stringify(P.show)), moments: Object.assign({}, P.moments) }; };
  E.useRecipe = function (S, P, r1) { var nm = P.show.name; P.show = JSON.parse(JSON.stringify(r1.show)); P.show.name = nm || r1.show.name; P.moments = Object.assign({}, r1.moments); E.fixShow(S, P); P.set = E.autoSet(S, P); if (P.venue) E.repairPlan(S, P); };
  /* μετατροπή παλιών αποθηκεύσεων */
  E.migrate = function (S) { if (!S || !S.v) return null; var id, base = E.newGame({ seed: S.seed }); for (id in base) if (S[id] === undefined) S[id] = base[id]; for (id in E.pool(S)) if (!S.artists[id]) E.initArtist(S, id); for (id in D.VENUES) if (!S.venues[id]) S.venues[id] = { rel: 0 }; if (E.migrateX) E.migrateX(S); S.v = E.SAVE_V; return S; };
})(typeof globalThis !== 'undefined' ? globalThis : window);
