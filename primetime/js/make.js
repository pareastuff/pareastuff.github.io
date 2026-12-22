// Prime Time: σεζόν, αγορά, δημιουργία εκπομπών, κρίσεις, συμβούλιο
const ERAY = [1994, 2002, 2011, 2020];
const personOf = (S, p) => {
  const age = S.year - (ERAY[p.from || 0] - p.age), look = { ...p.look };
  if (age >= 50) look.old = 1; if (age > 57 && look.h !== 'bald') look.hc = age > 66 ? '#d8d4cf' : '#a39c96'; if (age > 60 && !look.g && p.id.charCodeAt(1) % 2) look.g = 1;
  return { ...p, age, look, star: clamp(p.star + (S.sd[p.id] || 0), 8, 99) };
};
const alive = (S, p) => (p.from || 0) <= S.era && S.year - (ERAY[p.from || 0] - p.age) < 79;
const pay = h => Math.round(((h.star / 100) ** 2 * .9 + h.skill * .002) * 20) / 20;
const stdProg = (id, [t, g, cost, q, eps, pres, d], x = {}) => ({ id, t, g, cost, q, eps, host: '', pres, d, aff: x.aff || GEN[g].aff, fit: { ...GEN[g].fit, ...(x.fit || {}) }, fat: GEN[g].fat, len: GEN[g].len, ...x.more });
const myPeople = (S, roles) => Object.values(H).filter(h => S.at[h.id] === 0 && (!roles || roles.includes(h.role)));
const rolesFor = g => Object.keys(ROLEG).filter(r => ROLEG[r].includes(g));
// Ξαναχτίζει τον κατάλογο από την κατάσταση της σεζόν
function reg(S) {
  H = {}; PEOPLE.forEach(p => { if (alive(S, p)) { H[p.id] = personOf(S, p); if (S.at[p.id] == null) S.at[p.id] = p.at > ERAS[S.era].riv ? 0 : p.at; } });
  CAT = [];
  if (S.era === 0) PROGS.forEach(p => CAT.push({ ...p, len: GEN[p.g].len }));
  else {
    HOUSE[S.era].forEach((h, i) => CAT.push(stdProg(slug(S.era, i, 'h'), h, { more: { host: '?' } })));
    FOR[S.era].forEach(([t, g, c, q, e, pr, pk, d, aff], i) => CAT.push(stdProg(slug(S.era, i, 'f'), [t, g, c, q, e, pr, d], { aff, fit: aff[2] > 8 ? { n: 9, a: 8 } : aff[0] > 8 ? { l: 9, p: 7 } : {}, more: pk ? { pk } : {} })));
    PROGS.filter(p => p.g === 'cheap' || p.auc).forEach(p => CAT.push({ ...p, len: GEN[p.g].len, host: p.host ? '?' : '' }));
  }
  FORMATS.forEach((f, i) => { if (f[2] <= S.era) CAT.push(stdProg('x' + i, [f[0], f[1], f[4], f[5], f[6], f[7], f[8]], { more: { fmt: f[3], host: '?' } })); });
  Object.entries(SPECIALS).forEach(([k, s]) => CAT.push(stdProg('s_' + k, [s[0], s[1], s[5], s[6], 1, s[7], s[8]], { more: { sp: k, host: '?' } })));
  S.own.forEach(o => CAT.push({ ...stdProg(o.id, [o.t, o.g, o.cost, o.q, o.eps, o.pres, o.d], { aff: o.aff, fit: o.fit }), len: o.len, host: o.host, own: 1, sea: o.sea, rule: o.rule, ready: o.ready, spec: o.spec }));
  (S.nights || []).forEach(n => { const N = NIGHTS[n.k]; if (!H[n.f.host] || S.at[n.f.host] !== 0) n.f.host = nightHosts(S, n.k)[0].id; const p = stdProg('s_' + n.k, [N.t, N.g, N.bud[n.f.bud], nightQ(S, n), 1, n.k === 'elec' ? 90 : 55, N.txt], { ...NFIT, more: { sp: n.k, host: n.f.host, len: 8 } }); CAT.push(p); S.spec[n.w] = { all: 1, c: 0, d: N.d, id: p.id, ps: n.ps, m: N.m }; });
  CAT.forEach(p => { if (S.qm && S.qm[p.id]) p.q = clamp(p.q + S.qm[p.id], 20, 98); });
  P = Object.fromEntries(CAT.map(p => [p.id, p]));
  const load = {}; CAT.forEach(p => { if (p.host && p.host !== '?' && S.at[p.host] === 0) load[p.host] = (load[p.host] || 0) + 1; });
  CAT.forEach(p => {
    if (!p.host) return; let h = S.hosts[p.id] || p.host;
    if (p.sp && NIGHTS[p.sp]) return; if (h === '?' || !H[h] || S.at[h] !== 0) { const L = myPeople(S, rolesFor(p.g)); h = L.sort((a, b) => (load[a.id] || 0) * 18 - a.star * .5 + (a.age > 62 ? 22 : 0) - (load[b.id] || 0) * 18 + b.star * .5 - (b.age > 62 ? 22 : 0) || (a.id < b.id ? -1 : 1))[0]; h = h ? h.id : ''; if (h) load[h] = (load[h] || 0) + 1; S.hosts[p.id] = h; }
    p.host = h;
  });
}
const NFIT = { fit: { p: 9, l: 9 }, aff: [8, 9, 8] };
const nightHosts = (S, k) => { const w = k === 'elec' ? h => h.cred * .7 + h.skill * .3 : h => h.star * .75 + h.skill * .25, L = myPeople(S, NIGHTS[k].roles); return (L.length ? L : myPeople(S)).sort((a, b) => w(b) - w(a)); };
function nightQ(S, n) { const h = H[n.f.host], N = NIGHTS[n.k], b = [0, 7, 12][n.f.bud], s = { cred: (h.cred - 60) * .16, skill: (h.skill - 65) * .22, star: (h.star - 65) * .22, pres: (S.pres - 45) * .22 }[N.sty[n.f.sty][2]]; return Math.round(clamp((n.k === 'elec' ? 45 + h.cred * .16 + S.pres * .12 : 48 + h.star * .2) + b + s + (n.luck || 0), 30, 97)); }
// Το ρίσκο της βραδιάς κρίνεται τη στιγμή που βγαίνει στον αέρα
function nightPoll(S) { const n = (S.nights || []).find(x => x.w === S.week); if (!n || n.done) return; n.done = 1; if (n.f.opt === 0) { n.ok = Math.random() < .58; n.luck = n.ok ? 10 : -9; if (n.k === 'elec') S.pres = clamp(S.pres + (n.ok ? 4 : -8), 0, 100); } else n.luck = 1; reg(S); }
function mkNights(S) {
  const L = [{ k: 'ny', w: 8 }]; if (Math.random() < .5) { const w = pick([5, 18]); L.push({ k: 'elec', w }); S.ev[w] = 'elections'; }
  return L.map(n => ({ ...n, f: { host: null, bud: 1, sty: 0, opt: 1 }, ps: S.riv.map(r => ({ ...genProg(NIGHTS[n.k].t, NIGHTS[n.k].g, Math.round(70 + rnd(17) + (r.k - .95) * 90)), ...NFIT })) }));
}
const avail = (S, p) => !p.sp && (!p.pk || S.packs.includes(p.pk)) && (!p.auc || S.won.includes(p.auc)) && (!p.fmt || S.fmts.includes(p.id)) && (!p.own || p.ready <= (S.phase === 'prep' ? 1 : S.week));

/* ---------- αντίπαλοι ---------- */
const FLAV = [['ser', 'show', 'ser', 'game', 'mov'], ['sport', 'info', 'ser', 'show', 'mov'], ['for', 'talk', 'mov', 'ser', 'show'], ['game', 'talk', 'ser', 'show', 'mov'], ['for', 'mov', 'for', 'talk', 'info'], ['soap', 'ser', 'mov', 'show', 'soap'], ['sport', 'mov', 'info', 'for', 'sport'], ['info', 'mov', 'cheap', 'talk', 'show']];
// z: η θέση όπου θα παίξει. Χωρίς θέση, αποφεύγει τίτλους με μέρα ή ώρα
function titleOf(S, g, z, st) { const A = TITLES[g].filter(t => z ? okRule(RULES[t], z, st || 99) : !RULES[t]), L = A.filter(t => !S.tl.includes(t)), t = pick(L.length ? L : A.length ? A : TITLES[g]); S.tl.push(t); return t; }
function mkRivals(S) {
  const n = ERAS[S.era].riv, bs = [...RIVALS.map(r => ({ n: r.n, k: r.k, c: r.c, d: r.d })), ...NEWRIV].slice(0, n).map((r, i) => ({ ...r, ...((S.riv || [])[i] ? { n: S.riv[i].n, k: S.riv[i].k } : {}) }));
  S.tl = CAT.filter(p => p.own).map(p => p.t); const hand = S.season === 1, up = .008 * ((S.season - 1) % 3);
  S.riv = bs.map((b, c) => {
    const q = (lo, hi) => lo + rnd(hi - lo) + (c === 0 ? 0 : c > 4 ? -6 : -3), G = (g, lo, hi, z, st) => genProg(titleOf(S, g, z, st), g, q(lo, hi)), R = RIVALS[c], j = p => ({ ...p, q: p.q + rnd(9) - 4 });
    const zone = (h, pat, one, zk) => { const [a, x] = pat.split(' '); return h > 2 && x ? { l: LAY[h][2], p: [one ? j(parseR(one)) : G(a, 60, 74, zk), G(x, 58, 72, zk)] } : { l: [h], p: [one ? j(parseR(one)) : G(a, 62, 78, zk)] }; };
    const eve = DAYS.map((_, d) => {
      if (hand) { const L = R.eve[d].map(s => j(parseR(s))); return { l: LAY[8][L.length], p: L }; }
      const f = FLAV[c], g1 = S.era > 0 && (c + d) % 4 === 0 ? 'rea' : f[(d + c) % 5], g2 = f[(d + 2) % 5], two = rnd(2), zk = 'e' + d; return two ? { l: [4, 4], p: [G(g1, 72, 84, zk, 42), G(g2, 64, 76, zk, 46)] } : { l: [3, 3, 2], p: [G(g1, 72, 84, zk, 42), G(g2, 64, 76, zk, 45), G(pick(['for', 'talk', 'cheap']), 52, 66, zk, 48)] };
    });
    return { n: b.n, c: b.c, d: b.d, k: b.k + up, wk: ZH.map((h, i) => zone(h, RT.day[i], hand && R.day[i], 'wk' + i)), we: ZH.map((h, i) => zone(h, RT.wday[i], hand && R.wday[i], 'we' + i)), eve };
  });
  // πρεμιέρες που ξέρουμε ότι έρχονται
  S.plan = hand ? RIVAL_MOVES.map(([c, w, d, , s]) => ({ c, w, d, p: parseR(s) })) : [4, 5, 7, 9, 10, 12, 13, 15, 17].map(w => { const c = rnd(Math.min(n, 5)), d = rnd(7), g = pick(['ser', 'show', S.era ? 'rea' : 'game', 'ser']); return { c, w, d, p: genProg(titleOf(S, g, 'e' + d, 42), g, 80 + rnd(8)) }; });
}
function applyPlan(S) { S.plan.filter(m => m.w === S.week).forEach(m => { const b = S.riv[m.c] && S.riv[m.c].eve[m.d]; if (b) b.p[0] = { ...m.p, age: 0 }; }); }

/* ---------- σεζόν ---------- */
function mkEvents() { const mob = ['rain', 'politics', 'national', 'strike', 'carnival'].sort(() => Math.random() - .5), wk = [3, 6, 11, 13, 14], ev = { 8: 'xmas', 16: 'easter', 19: 'heat' }; mob.forEach((e, i) => { ev[wk[i]] = e; }); return ev; }
function mkGoals(S) {
  const sh = [.2, .15, .12, .092][S.era] * [.92, 1, 1.06][S.diff] + ((S.season - 1) % 3) * .006, x = pick([{ t: 'pres', v: 52 }, { t: 'top', v: 2 }, { t: 'spec', v: 1 }]);
  return [{ t: 'share', v: Math.round(sh * 1000) / 1000 }, { t: 'cash', v: [120, 90, 60][S.diff] }, x];
}
const goalText = g => ({ share: `Μέσο μερίδιο πάνω από ${pct(g.v)}`, cash: `Κέρδος πάνω από ${money(g.v)}`, pres: `Κύρος πάνω από ${g.v} στο τέλος`, top: `${g.v} δικά σου προγράμματα στα 10 πρώτα την ίδια εβδομάδα`, spec: 'Κέρδισε μία μεγάλη βραδιά στην αγορά' }[g.t]);
const avgShare = S => S.hist.length ? S.hist.reduce((a, r) => a + r.share[0], 0) / S.hist.length : 0;
const profit = S => S.cash - S.cash0;
const goalOk = (S, g) => g.t === 'share' ? avgShare(S) >= g.v : g.t === 'cash' ? profit(S) >= g.v : g.t === 'pres' ? S.pres >= g.v : g.t === 'top' ? S.hist.some(r => r.top.filter(t => !t.c).length >= g.v) : (S.specWon || 0) >= g.v;
function seasonInit(S) {
  S.era = Math.floor((S.season - 1) / 3); S.year = ERAS[S.era].years[(S.season - 1) % 3];
  Object.assign(S, { phase: 'prep', prep: 1, week: 1, last: null, habit: {}, promo: [], hist: [], ev: mkEvents(), packs: [], won: [], bids: {}, spec: {}, boost: [], crisis: null, tip: null, tipw: -9, nights: [], qm: {}, awd: null, adp: S.adp || [], cont: S.cont || {}, lk: {}, used: [], news: [], offers: [], spent: 0, specWon: 0, fail: null, rec: false, tried: {}, deal: null, cash0: S.cash, soldOut: 0 });
  S.won = Object.keys(S.cont).filter(k => S.cont[k] >= S.season); reg(S); mkRivals(S); S.nights = mkNights(S); reg(S); S.goals = mkGoals(S); S.offers = mkOffers(S, 3);
  const old = S.sched, ok = b => ({ l: b.l, p: b.p.map(id => id && P[id] && avail(S, P[id]) ? id : null) }); S.sched = old ? { wk: old.wk.map(ok), we: old.we.map(ok), eve: old.eve.map(ok) } : emptySched();
}
function newState(o) {
  const S = { v: 2, name: o.name, color: o.color, logo: o.logo, diff: o.diff, season: o.season || 1, cash: DIFFS[o.diff].cash, pres: 45, boss: 55, at: {}, sd: {}, hosts: {}, own: [], nid: 1, age: {}, fmts: [], sched: null, riv: null, car: [], book: {}, aw: [], adp: [], cont: {}, asst: 0, school: 0, chance: 1 };
  seasonInit(S); return S;
}
function endSeason(S) {
  if (S.rec) return; S.rec = true; const n = S.riv.length, av = Array.from({ length: n + 1 }, (_, c) => S.hist.reduce((a, r) => a + r.share[c], 0) / S.hist.length);
  S.car.push({ season: S.season, year: S.year, name: S.name, share: av[0], rank: 1 + av.slice(1).filter(x => x > av[0]).length, of: n + 1, profit: profit(S), goals: S.goals.filter(g => goalOk(S, g)).length, fail: S.fail || null });
}
// Μεταγραφή του ίδιου του διευθυντή: αλλάζει κανάλι, το παλιό γίνεται αντίπαλος
function nextSeason(S, move) {
  const g = S.car[S.car.length - 1], era0 = S.era, p = profit(S);
  if (move != null) { const r = S.riv[move], old = S.name; S.name = r.n; r.n = old; S.own = []; S.fmts = []; S.cont = {}; S.adp = []; S.cash = 330; S.boss = 62; S.sched = null; S.age = {}; const L = Object.keys(S.at).filter(i => S.at[i] === move + 1); Object.keys(S.at).forEach(i => { if (S.at[i] === 0 && Math.random() < .5) S.at[i] = move + 1; }); L.forEach(i => { S.at[i] = 0; }); }
  else if (S.fail) { S.cash = DIFFS[S.diff].cash * .7; S.boss = 35; S.chance--; }
  else { S.cash = DIFFS[S.diff].cash + clamp(p * .3, -60, 220); S.boss = clamp(S.boss * .6 + 14 + g.goals * 9, 30, 85); }
  // όσοι δούλεψαν σε επιτυχίες ανεβαίνουν, οι υπόλοιποι ξεχνιούνται λίγο
  const best = {}; S.hist.forEach(r => Object.entries(r.mine).forEach(([id, q]) => { const h = P[id] && P[id].host; if (h) best[h] = Math.max(best[h] || 0, q.s); })); const t = S.goals[0].v;
  Object.keys(H).forEach(i => { const d = S.at[i] ? rnd(5) - 2 : best[i] ? Math.round(clamp((best[i] / t - 1) * 9, -4, 8)) : -3; S.sd[i] = clamp((S.sd[i] || 0) + d + (S.school && H[i].age < 34 && S.at[i] === 0 ? 5 : 0), -30, 22); });
  Object.keys(S.age).forEach(i => { S.age[i] = Math.floor(S.age[i] * .2); }); S.own.forEach(o => { o.q = Math.max(35, o.q - 2); o.ready = 0; });
  S.season++; S.school = 0; if (Math.floor((S.season - 1) / 3) !== era0) { S.sched = null; S.hosts = {}; S.own.forEach(o => { o.q = Math.max(35, o.q - 4); }); S.own = S.own.filter(o => { const p2 = PEOPLE.find(x => x.id === o.host); return p2 && ERAS[era0 + 1].years[0] - (ERAY[p2.from || 0] - p2.age) < 79; }); }
  seasonInit(S);
}

/* ---------- δημιουργία εκπομπών ---------- */
const shared = (a, b) => [...a].filter(c => b.includes(c)).length;
const hash = s => { let h = 7; for (const c of s) h = (h * 31 + c.charCodeAt(0)) % 9973; return h; };
const chem = (a, b) => a && b ? hash([a, b].sort().join('')) % 16 - 6 : 0;
const isFic = g => g === 'ser' || g === 'soap';
const EPS = { info: [1, 2, 5, 7], mag: [2, 5, 7], game: [1, 2, 5], ser: [1, 2, 3], soap: [5], show: [1, 2], talk: [1, 2, 3], sport: [1, 2], kids: [2, 5, 7], rea: [1, 2, 5] };
const LENS = { info: [2, 3, 4], mag: [2, 3, 4, 6], game: [1, 2, 3], ser: [2, 3], soap: [1, 2], show: [3, 4, 5], talk: [2, 3, 4], sport: [2, 3, 4], kids: [1, 2, 3], rea: [2, 3, 4] };
function draftCost(f) { const h = f.len / 2, m = f.eps > 4 ? .62 : f.eps > 2 ? .82 : 1, cs = [f.host, f.two].map(i => H[i]).filter(Boolean); return Math.round((BASEC[f.g] * h ** .8 * BUDGETS[f.bud][1] * m + (cs[0] ? pay(cs[0]) : 0) * m + (cs[1] ? pay(cs[1]) * .7 * m : 0) + (f.crew ? .15 : 0)) * 20) / 20; }
function judge(f) {
  const id = IDEAS[f.g][f.idea], st = (isFic(f.g) ? PLACES : STYLES)[f.style], tw = (isFic(f.g) ? PLOTS : TWISTS)[f.twist], h = H[f.host], c = H[f.crew], roles = rolesFor(f.g);
  const syn = shared(id[1], st[1]) + shared(id[1], tw[1]) + shared(st[1], tw[1]) * .5, ch = chem(f.host, f.two), parts = {
    match: f.ad ? syn * 2 + (f.ad.q - 70) * .35 + [6, 4 + (f.style === 2 || f.style === 0 ? 4 : 0), 3][f.fid || 0] : syn * 4.5 - (syn ? 0 : 5), host: h.skill * .15 + h.star * .06 - 14 - (roles.includes(h.role) ? 0 : 9), chem: ch, crew: c ? (c.skill - 55) * .2 : -3, money: BUDGETS[f.bud][2] - 8, date: WHEN[f.when || 0][1] ? 3 : 0, pace: f.eps > 4 && f.g === 'ser' ? -9 : f.eps > 2 && f.g !== 'soap' && f.g !== 'mag' && f.g !== 'kids' && f.g !== 'info' && f.g !== 'game' ? -3 : 0
  };
  return { parts, q: 60 + Object.values(parts).reduce((a, b) => a + b, 0), st, tw, id };
}
function produce(S, f, luck) {
  if (f.ad) luck *= [.6, 1, 2.1][f.fid || 0];
  const J = judge(f), q = Math.round(clamp(J.q + luck, 28, 96)), tg = TARGETS[f.tar][1], y = shared('y', J.id[1] + J.st[1] + J.tw[1]) - shared('v', J.id[1] + J.st[1] + J.tw[1]), G = GEN[f.g];
  const aff = G.aff.map((a, i) => clamp(a + tg[i] + [y, 0, -y][i], 1, 9)), pres = Math.round(clamp(46 + J.id[2] + (J.st[1].includes('s') ? 6 : 0) + (H[f.host].cred - 60) * .2 + BUDGETS[f.bud][2] * .4, 3, 98)), fit = {};
  if (f.g === 'info' && f.idea === 1) fit.e = 9; if (f.g === 'mag' && f.idea === 0) fit.n = 9; if (f.tar === 1) { fit.a = Math.min(9, G.fit.a + 1); fit.l = Math.min(9, G.fit.l + 1); }
  return { id: 'o' + S.nid, t: f.t, g: f.g, cost: draftCost(f), q, eps: f.eps, pres, len: f.len, host: f.host, aff, fit, rule: WHEN[f.when || 0][1], ready: S.phase === 'prep' ? 1 : S.week + (isFic(f.g) || f.g === 'rea' ? 2 : 1), ad: f.ad ? f.ad.t : undefined, sea: S.season, d: (f.ad ? `Ελληνική διασκευή: ${f.ad.t}. ` : '') + `${J.id[0]}, ${J.st[0].toLowerCase()}. ${J.tw[0]}.`, spec: { two: f.two, crew: f.crew }, parts: J.parts };
}
function randDraft(S, g) {
  g = g || pick(Object.keys(IDEAS).filter(x => x !== 'rea' || S.era > 0)); const h = pick(myPeople(S, rolesFor(g))) || pick(myPeople(S)), two = Math.random() < .5 ? pick(myPeople(S, rolesFor(g)).filter(x => x.id !== h.id)) : null, crew = pick(myPeople(S, 'wdp'));
  return { g, idea: rnd(IDEAS[g].length), tar: rnd(4), host: h.id, two: two ? two.id : null, crew: crew ? crew.id : null, style: rnd(6), bud: pick([0, 1, 1, 1, 2]), eps: pick(EPS[g]), len: pick(LENS[g]), twist: rnd(8), when: 0, t: titleOf(S, g) };
}
const FROM = ['Σεναριογράφος με ντοσιέ', 'Παραγωγός που βιάζεται', 'Ο ξάδερφος του ιδιοκτήτη', 'Μια ομάδα από το θέατρο', 'Εταιρεία παραγωγής', 'Πρώην συνεργάτης της Κορυφής', 'Δύο φοιτητές κινηματογράφου', 'Το ίδιο το πρόσωπο της εκπομπής'];
const mkOffers = (S, n) => Array.from({ length: n }, () => { const f = randDraft(S); return { f, by: pick(FROM), luck: rnd(15) - 6, adv: rnd(9) - 4 }; });

/* ---------- αγορά ---------- */
const signFee = h => Math.round((h.star / 100) ** 2 * 34 + h.skill * .06);
const spend = (S, x) => { S.cash -= x; S.spent = (S.spent || 0) + x; };
const AUCS = S => [...['agonas', 'basket'].filter(a => S.phase === 'prep' && S.prep === 1).map(a => ({ k: a, t: P[a].t, d: P[a].d, v: a === 'agonas' ? 44 : 26, prog: 1 })), ...Object.entries(SPECIALS).filter(([, s]) => S.phase === 'air' && S.week >= s[2] - 3 && S.week < s[2]).map(([k, s]) => ({ k, t: s[0], d: s[8], v: s[4], w: s[2], day: s[3] }))].filter(a => !S.bids[a.k] && !S.won.includes(a.k));
const YRS = [1, 1.85, 2.6];
function bid(S, a, amt, y = 1) {
  const L = S.riv.slice(0, 5).map((r, c) => ({ c: c + 1, v: Math.round(a.v * (.45 + Math.random() * .75) * (r.k > 1 ? 1.12 : 1)) })), me = { c: 0, v: amt }, val = x => x.c ? x.v : x.v * (1 + .07 * (y - 1)), all = [...L, me].sort((p, q) => val(q) - val(p) || p.c - q.c), win = all[0];
  S.bids[a.k] = { all, c: win.c }; if (win.c === 0) { spend(S, a.prog ? amt * YRS[y - 1] : amt); if (a.prog) { S.won.push(a.k); S.cont[a.k] = S.season + y - 1; } else S.specWon++; }
  if (!a.prog) S.spec[a.w] = { c: win.c, d: a.day, id: 's_' + a.k, p: win.c ? genProg(a.t, SPECIALS[a.k][1], SPECIALS[a.k][6]) : null };
  else if (win.c) { const d = a.k === 'agonas' ? 2 : 3; S.riv[win.c - 1].eve[d].p[0] = genProg(a.t, 'sport', 82); }
  return S.bids[a.k];
}
// μεγάλες βραδιές που δεν διεκδίκησε ο παίκτης πάνε σε αντίπαλο
function lateSpecials(S) { Object.entries(SPECIALS).forEach(([k, s]) => { if (S.week === s[2] && !S.bids[k]) { const c = 1 + rnd(Math.min(4, S.riv.length)); S.bids[k] = { c, all: [] }; S.spec[s[2]] = { c, d: s[3], id: 's_' + k, p: genProg(s[0], s[1], s[6]) }; } }); }

/* ---------- κρίσεις ---------- */
function drawCrisis(S) {
  const on = Object.keys(airings(S.sched)).filter(i => P[i].host), hs = [...new Set(on.map(i => P[i].host))]; if (!on.length) return;
  const L = CRISES.filter(c => !S.used.includes(c.n) && (c.from || 0) <= S.era && (c.to == null || c.to >= S.era) && (!c.h || hs.length >= c.h) && !(c.n === 'feud' && hs.length < 4) && (!c.need || c.need.some(x => on.includes(x))) && !(c.n === 'asst' && S.asst)); if (!L.length) return;
  const c = pick(L), h = pick(hs), h2 = pick(hs.filter(x => x !== h)), ps = on.filter(i => c.h ? P[i].host === h : true), p = c.need ? c.need.find(x => on.includes(x)) : pick(ps);
  S.used.push(c.n); S.crisis = { n: c.n, h, h2, p, p2: on.find(i => P[i].host === h2), r: rnd(Math.min(4, S.riv.length)) };
}
const fill = (t, x, S) => t.replace(/\{(\w+)\}/g, (_, k) => k === 'p' ? '«' + (P[x.p] || {}).t + '»' : k === 'r' ? S.riv[x.r].n : (H[x[k]] || {}).name || '');
function answer(S, i) {
  const x = S.crisis, c = CRISES.find(y => y.n === x.n), [, txt, e0] = c.o[i], e = e0.gamble ? e0.gamble[Math.random() < .5 ? 0 : 1] : e0; let t = txt, u = S.week + (e.w || 2) - 1;
  if (e0.gamble) t += e === e0.gamble[0] ? ' Βγήκε σε καλό.' : ' Αυτή τη φορά δεν βγήκε.';
  if (e.cash) { S.cash += e.cash; S.spent -= e.cash; } if (e.pres) S.pres = clamp(S.pres + e.pres, 0, 100); if (e.boss) S.boss = clamp(S.boss + e.boss, 1, 100);
  if (e.star) { S.sd[x.h] = (S.sd[x.h] || 0) + e.star; } if (e.b) S.boost.push({ id: x.p, f: e.b, u }); if (e.b2 && x.p2) S.boost.push({ id: x.p2, f: e.b2, u }); if (e.ch) S.boost.push({ id: '*', f: e.ch, u }); if (e.news) S.boost.push({ id: 'news', f: e.news, u });
  if (e.asst) { S.asst = 1; t += ` Στη θέση ήρθε η ${ASSTS[1].n}: ${ASSTS[1].d}.`; }
  if (e.lose) { const nm = H[x.h].name; S.at[x.h] = x.r + 1; const mine = CAT.filter(p => p.host === x.h).map(p => p.id); mine.forEach(p => { delete S.hosts[p]; }); S.own.forEach(o => { if (o.host === x.h) { o.q -= 6; } }); reg(S); S.own.forEach(o => { if (P[o.id]) o.host = P[o.id].host; }); S.boost.push({ id: x.p, f: .92, u: S.week + 4 }); t += ` ${nm}: τώρα στο κανάλι ${S.riv[x.r].n}. Στη θέση μπήκε: ${(H[P[x.p].host] || {}).name || 'κανείς'}.`; }
  else reg(S);
  S.crisis = null; return { t, e };
}
const ART = { 'Κορυφή': 'Η', 'Κρατική': 'Η', 'Ίρις': 'Η', 'Πόλις': 'Η', 'Δίκτυο 5': 'Το', 'Φως': 'Το', 'Άλμα': 'Το', 'Βορράς': 'Ο' }, artN = n => ART[n] ? ART[n] + ' ' + n : 'Το κανάλι ' + n;
function afterWeek(S, R, w) {
  S.news = []; lateSpecials(S);
  const sp = S.spec[w]; if (sp && sp.c === 0) S.news.push(`${P[sp.id].t}: ${pct(R.mine[sp.id].s)}. Η βραδιά ήταν δική σου.`);
  if (w === 9 && S.won.includes('agonas')) { const out = Math.random() < .45; S.qm.agonas = out ? -15 : 6; S.news.push(out ? 'Η ελληνική ομάδα αποκλείστηκε από την Ευρώπη. Ο αγώνας της Τετάρτης θα τραβάει λιγότερο.' : 'Η ελληνική ομάδα πέρασε στους επόμενους γύρους. Οι Τετάρτες σου ανεβαίνουν.'); }
  const nx = (S.nights || []).find(n => n.w === S.week || n.w === S.week + 1); if (nx && !nx.done) S.news.push(`${NIGHTS[nx.k].t}: ${nx.w === S.week ? 'αυτή την εβδομάδα' : 'την επόμενη εβδομάδα'}. Στήσε τη βραδιά από το γραφείο.`);
  // βιβλίο ρεκόρ
  const B = S.book, rec = (k, v, o) => { if (!B[k] || v > B[k].v) B[k] = { v, ...o, y: S.year, w }; }; rec('share', R.share[0], {}); rec('net', R.net, {}); Object.entries(R.mine).forEach(([id, q]) => { rec('view', q.v, { t: P[id].t, g: P[id].g, h: P[id].host }); });
  // αν κάτι δικό σου κυριαρχεί, κάποιος απαντάει
  const strong = Object.entries(R.cell).filter(([k, s]) => k[0] === 'e' && s > 1.75 / (S.riv.length + 1) && (S.age[kGet(S.sched, k)] || 0) > 2);
  if (strong.length && Math.random() < .16 && S.week < 19) { const k = pick(strong)[0], d = +k[1], c = rnd(Math.min(3, S.riv.length)), g = pick(['ser', 'show', 'game']), p = genProg(titleOf(S, g, 'e' + d, 42), g, 84 + rnd(6)); S.plan.push({ c, w: S.week, d, p, hit: kGet(S.sched, k) }); S.news.push(`${artN(S.riv[c].n)} βάζει «${p.t}» ${DAYFULL[d]}, απέναντι στο δικό σου «${P[kGet(S.sched, k)].t}».`); }
  S.offers.forEach(o => { if (o.f.g !== 'kids' && o.f.g !== 'mag' && Math.random() < .16) { const c = rnd(Math.min(4, S.riv.length)), q = clamp(judge(o.f).q + o.luck, 50, 92); S.plan.push({ c, w: S.week + 1, d: rnd(7), p: genProg(o.f.t, o.f.g, q) }); S.news.push(`Το «${o.f.t}» που άφησες πήγε στο κανάλι ${S.riv[c].n}.`); } });
  if (S.deal && (w === 10 || w === 20)) { const L = S.hist.slice(-10), a = L.reduce((x, r) => x + r.share[0], 0) / L.length, ok = a >= S.deal.v; if (!ok) { S.cash -= S.deal.pen; R.pen = S.deal.pen; } S.news.push(ok ? `Κράτησες την υπόσχεση στους διαφημιστές: ${pct(a)}.` : `Υποσχέθηκες ${pct(S.deal.v)} και έφερες ${pct(a)}. Επιστρέφεις ${money(S.deal.pen)}.`); }
  if (S.week <= 20) { applyPlan(S); S.offers = mkOffers(S, 2 + rnd(2)); S.boost = S.boost.filter(b => b.u >= S.week); S.tried = {}; const wk = weak(S); S.tip = wk && !freeWeek(S.week) && S.week - (S.tipw || -9) >= 4 ? wk.i : null; if (S.tip) S.tipw = S.week; if (S.week > 2 && Math.random() < .4) drawCrisis(S); }
}
const DEALS = S => [['Σίγουρη', .9, 12, 14], ['Λογική', 1.03, 26, 34], ['Τολμηρή', 1.2, 46, 70]].map(([n, m, get, pen]) => ({ n, v: Math.round(S.goals[0].v * m * 1000) / 1000, get, pen }));

/* ---------- διασκευές ---------- */
const adList = S => CAT.filter(p => p.g === 'for' && p.q >= 64).sort((a, b) => b.q - a.q);
const adIdea = (t, g) => g === 'soap' ? hash(t) % 4 : /X-Files|Twin|Columbo|CSI|24|Castle|FBI|Κοπεγχάγης|Homeland|MacGyver|Lost|Murder/.test(t) ? 2 : /Friends|Bang|Betty|City|Housewives/.test(t) ? 1 : /Beverly|Baywatch|Buffy/.test(t) ? 5 : /Thrones|Dragon|Chernobyl|Μεγαλοπρεπής/.test(t) ? 4 : /έρωτας|Σιλά|Άγκυρα/.test(t) ? 3 : 0;
const adFee = p => Math.round(6 + (p.q - 55) * .8);
/* ---------- βραβεία ---------- */
function mkAwards(S) {
  const m = {}; S.hist.forEach(r => Object.entries(r.mine).forEach(([i, q]) => { if (!P[i] || P[i].sp) return; const x = m[i] = m[i] || { s: 0, n: 0 }; x.s += q.s; x.n++; })); const L = Object.entries(m).filter(([, x]) => x.n > 3).map(([i, x]) => ({ i, s: x.s / x.n })), gl = S.goals[0].v;
  const sc = x => P[x.i].q * .5 + P[x.i].pres * .14 + clamp(x.s / gl, .3, 2) * 9, riv = S.riv.slice(0, 6).flatMap((r, c) => [...r.wk, ...r.we, ...r.eve].flatMap(b => b.p).map(p => ({ c: c + 1, t: p.t, g: p.g, v: p.q * .5 + 7 + 9 * r.k + rnd(4) })));
  const uni = a => a.filter((x, i) => a.findIndex(y => y.t === x.t) === i);
  const cats = AWARDS.map(([k, n, gs]) => {
    let me, them;
    if (k === 'who') { const b = {}; L.forEach(x => { const h = P[x.i].host; if (h && (!b[h] || b[h].s < x.s)) b[h] = x; }); me = Object.entries(b).map(([h, x]) => ({ i: x.i, h, t: H[h].name, v: H[h].star * .3 + H[h].skill * .2 + clamp(x.s / gl, .3, 2) * 9 })); them = Object.values(H).filter(h => S.at[h.id] > 0 && 'haj'.includes(h.role)).map(h => ({ c: S.at[h.id], t: h.name, h: h.id, v: h.star * .3 + h.skill * .2 + 6 + rnd(8) })); }
    else { const f = k === 'own' ? x => P[x.i].own && (P[x.i].sea || 0) === S.season : x => gs.includes(P[x.i].g); me = L.filter(f).map(x => ({ i: x.i, h: P[x.i].host, t: P[x.i].t, v: sc(x) })); them = k === 'own' ? riv.filter(p => !['news', 'mov', 'for', 'cheap'].includes(p.g)).map(p => ({ ...p, v: p.v - 5 })) : riv.filter(p => gs.includes(p.g)); }
    return { k, n, me: me.sort((a, b) => b.v - a.v).slice(0, 3), them: uni(them.sort((a, b) => b.v - a.v)).slice(0, 7).sort(() => Math.random() - .5).slice(0, 3), pick: 0 };
  }).filter(c => c.them.length);
  return { cats, i: -1, rev: 0 };
}
function openAward(S) { const c = S.awd.cats[S.awd.i], me = c.me[c.pick], A = [...(me ? [{ ...me, c: 0, v: me.v - ({ own: 7, who: 6 }[c.k] || 6.5) }] : []), ...c.them].map(x => ({ ...x, z: x.v + Math.random() * 15 })); c.win = A.sort((a, b) => b.z - a.z)[0]; S.awd.rev = 1; if (c.win.c === 0) { S.pres = clamp(S.pres + 3, 0, 100); S.boss = clamp(S.boss + 3, 1, 100); if (c.win.h) S.sd[c.win.h] = clamp((S.sd[c.win.h] || 0) + 4, -30, 24); S.aw.push({ y: S.year, n: c.n, t: c.win.t }); } return c.win; }

/* ---------- σύμβουλοι ---------- */
const ADV = [['Λία Μάνου', 'Πρόγραμμα', { h: 'bob', hc: '#c2440a', s: 1, c: '#1c1442', e: '#5fe0d2' }], ['Πάρης Βλάχος', 'Ειδήσεις', { h: 'side', hc: '#8b8580', s: 2, c: '#4a5a8a', t: '#d11e5c', g: 1 }], ['Ρένα Κόντη', 'Διαφημίσεις', { h: 'puff', hc: '#26151b', s: 2, c: '#c2440a', e: '#fff' }], ['Ηρακλής Δόβας', 'Νομικά', { h: 'bald', hc: '#26151b', s: 1, c: '#3a3550', t: '#ffd9a0', b: 1 }], ['Νάντια Ρω', 'Έρευνα κοινού', { h: 'curl', hc: '#5a2a1c', s: 3, c: '#7a2fc0', g: 1 }]];
function advise(S) {
  const R = S.hist[S.hist.length - 1]; if (!R) return []; const ps = Object.entries(R.mine).filter(([i]) => P[i] && !P[i].sp), ev = Object.entries(R.cell).filter(([k]) => k[0] === 'e' && kGet(S.sched, k) && +split(k)[1] < 2).sort((a, b) => a[1] - b[1])[0];
  const o = [], w = ev && ev[0], yng = w && (S.age[kGet(S.sched, w)] || 0) < 4, loss = [...ps].sort((a, b) => a[1].rev - a[1].cost - b[1].rev + b[1].cost)[0], nw = R.zones[4], low = ps.filter(([i]) => P[i].pres < 22).sort((a, b) => P[a[0]].pres - P[b[0]].pres)[0], ag = R.ages, mi = ag.indexOf(Math.min(...ag)), nm = ['τους νέους', 'τις μεσαίες ηλικίες', 'τους μεγαλύτερους'];
  if (w) o.push(`${DAYFULL[+w[1]][0].toUpperCase() + DAYFULL[+w[1]].slice(1)} στις ${timeOf(S.sched, w)} πονάμε: ${pct(ev[1])}. ${yng ? `Το «${P[kGet(S.sched, w)].t}» όμως είναι καινούργιο. Πριν από τις 4-5 εβδομάδες δεν το πειράζω.` : `Εγώ θα έβγαζα το «${P[kGet(S.sched, w)].t}», ακόμα κι αν κοστίσει.`}`); else o.push('Το βράδυ κρατάει.');
  o.push(nw[0] >= Math.max(...nw.slice(1, -1)) ? 'Πρώτοι στο δελτίο. Μην πειράξεις τίποτα στις οκτώ.' : S.pres < 45 ? `Στο δελτίο έχουμε ${pct(nw[0])}. Με τόσο χαμηλό κύρος, δεν μας πιστεύουν. Θέλουμε έρευνα και ντοκιμαντέρ.` : `Στο δελτίο έχουμε ${pct(nw[0])}. Ένα πιο δυνατό πρόγραμμα στις 17:00 θα μας έφερνε κόσμο.`);
  o.push(loss && loss[1].rev < loss[1].cost ? `Το «${P[loss[0]].t}» μας κοστίζει ${money(loss[1].cost - loss[1].rev)} την εβδομάδα. Κόψ’ το. Τα βραβεία δεν πληρώνουν ρεύμα.` : 'Όλα τα προγράμματα βγάζουν τα έξοδά τους. Βάλε και τηλεπωλήσεις, να γελάσει το ταμείο.');
  o.push(low ? `Με το «${P[low[0]].t}» περιμένω αγωγή από μέρα σε μέρα. Ρίχνει και το κύρος.` : S.crisis ? 'Για το θέμα της εβδομάδας, υπέγραψε όσο λιγότερα γίνεται.' : 'Κανένα δικαστήριο αυτή την εβδομάδα. Ύποπτο.');
  const bg = Object.entries(GEN).filter(([g]) => g !== 'cheap' && (g !== 'rea' || S.era)).sort((a, b) => b[1].aff[mi] - a[1].aff[mi]).slice(0, 3).map(x => x[1].n.toLowerCase());
  o.push(`Χάνουμε ${nm[mi]}: μόνο ${pct(ag[mi])}. Τους αρέσουν: ${bg.join(', ')}.${mi === 2 ? ' Οι διαφημιστές όμως πληρώνουν λιγότερα γι’ αυτούς.' : ''}`);
  return o;
}
// Μεταφορά παλιάς αποθήκευσης (Βήμα 1)
function migrate(o) {
  const S = newState({ name: String(o.name).slice(0, 12), color: o.color, logo: o.logo, diff: o.diff }), L = { 2: [4, 4], 3: [3, 3, 2], 4: [2, 2, 2, 2] };
  S.packs = ['a', 'b', 'c', 'd']; S.won = ['agonas', 'basket']; reg(S);
  const c = s => s && { wk: s.wk.map((id, i) => ({ l: [ZH[i]], p: [P[id] ? id : null] })), we: s.we.map((id, i) => ({ l: [ZH[i]], p: [P[id] ? id : null] })), eve: s.eve.map(a => ({ l: L[a.length], p: a.map(id => P[id] ? id : null) })) };
  Object.assign(S, { sched: c(o.sched), last: c(o.last), week: o.week, cash: o.cash, pres: o.pres, age: o.age || {}, promo: (o.promo || []).filter(i => P[i]), hist: o.hist || [], ev: o.ev, phase: o.phase, prep: o.phase === 'prep' ? 1 : 4 });
  S.hist.forEach(r => { r.cell = {}; r.cash0 = 0; }); S.cash0 = DIFFS[o.diff].cash; return S;
}
if (typeof module !== 'undefined') module.exports = {};
