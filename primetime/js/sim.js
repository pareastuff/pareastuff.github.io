// Prime Time: υπολογισμός τηλεθέασης και χρημάτων. Δεν αγγίζει την οθόνη.
let P = {}, CAT = [], H = {};       // προγράμματα και πρόσωπα της τρέχουσας σεζόν, τα φτιάχνει το reg()
const ZH = [8, 6, 8, 6, 2];        // διάρκεια ζωνών σε μισάωρα. Το βράδυ έχει 8 (21:00-01:00)
const AUD = { wk: [380, 620, 1350, 1550, 2700], we: [450, 950, 1750, 1550, 2500], eve: [3700, 3900, 3900, 3500, 2900, 2200, 1500, 900] };
const MIX = { e: [.2, .35, .45], m: [.2, .35, .45], n: [.28, .34, .38], a: [.36, .32, .32], w: [.25, .4, .35], p: [.33, .4, .27], l: [.45, .38, .17] };
const GW = [1.15, 1.12, .78], PRICE = { p: 1.75, l: .9, w: 1.1 }, dayPrice = .56;
const FIXED = 50, POW = 2, ADRATE = 11.8;
const clamp = (x, a, b) => Math.max(a, Math.min(b, x)), copy = o => JSON.parse(JSON.stringify(o)), rnd = n => Math.random() * n | 0, pick = a => a[rnd(a.length)];
const LAY = { 8: { 1: [8], 2: [4, 4], 3: [3, 3, 2], 4: [2, 2, 2, 2] }, 6: { 1: [6], 2: [3, 3], 3: [2, 2, 2] }, 2: { 1: [2] } };
const blk = (h, n) => ({ l: [...LAY[h][n]], p: LAY[h][n].map(() => null) });
const emptySched = () => ({ wk: ZH.map(h => blk(h, 1)), we: ZH.map(h => blk(h, 1)), eve: DAYS.map(() => blk(8, 3)) });
const zoneOf = (s, z) => z[0] === 'e' ? s.eve[+z[1]] : s[z.slice(0, 2)][+z[2]];
const zones = () => [...ZH.map((_, i) => 'wk' + i), ...ZH.map((_, i) => 'we' + i), ...DAYS.map((_, d) => 'e' + d)];
const daysOf = z => z[0] === 'e' ? 1 : z[1] === 'k' ? 5 : 2;
const split = k => { const i = k.lastIndexOf('-'); return [k.slice(0, i), +k.slice(i + 1)]; };
const kGet = (s, k) => { const [z, i] = split(k); return zoneOf(s, z).p[i]; }, kSet = (s, k, v) => { const [z, i] = split(k); zoneOf(s, z).p[i] = v; };
const cellsOf = s => zones().flatMap(z => zoneOf(s, z).p.map((id, i) => ({ k: z + '-' + i, z, i, id, bl: zoneOf(s, z).l[i], n: daysOf(z) })));
const gaps = s => cellsOf(s).filter(c => !c.id).length;
const airings = s => { const m = {}; cellsOf(s).forEach(c => { if (c.id) m[c.id] = (m[c.id] || 0) + c.n; }); return m; };
const startOf = z => z[0] === 'e' ? 42 : [12, 20, 26, 34, 40][+z[2]];      // σε μισάωρα από τα μεσάνυχτα
const hhmm = h => String(Math.floor(h / 2) % 24).padStart(2, '0') + (h % 2 ? ':30' : ':00');
const timeOf = (s, k) => { const [z, i] = split(k); return hhmm(startOf(z) + zoneOf(s, z).l.slice(0, i).reduce((a, b) => a + b, 0)); };
// διάρκεια: ό,τι κόβεται πολύ ή τραβιέται πολύ χάνει. Σειρές, παιδικά και ταινίες απλώς παίζουν περισσότερα
const lenF = (p, bl) => bl < p.len - 1 ? .85 : ELASTIC[p.g] ? 1 : clamp(1 - .045 * (bl - p.len - 1), .72, 1);
// νέα επεισόδια που μπορούν να παίξουν τώρα: στα ξένα πακέτα τελειώνουν
const epN = p => p.now == null ? p.eps : p.now;
const costOf = (p, bl) => { const r = bl / p.len; return p.cost * (p.cost < 0 || ELASTIC[p.g] ? r : r < 1 ? Math.max(.7, r) : r ** .7); };
function costs(s) {
  const lft = {}, by = {}; let sum = 0;
  cellsOf(s).forEach(c => {
    if (!c.id) return; const p = P[c.id]; if (lft[c.id] == null) lft[c.id] = epN(p);
    const f = Math.min(c.n, lft[c.id]); lft[c.id] -= f;
    const k = costOf(p, c.bl) * (f + (p.cost < 0 ? c.n - f : (c.n - f) * .12)); sum += k; by[c.id] = (by[c.id] || 0) + k;
  });
  return { sum, by };
}
// ίδια αντικατάσταση σε πολλές μέρες μετράει για μία αλλαγή
function changes(a, b) {
  if (!a) return []; const m = {};
  zones().forEach(z => { const x = zoneOf(a, z), y = zoneOf(b, z); if (x.l.join() !== y.l.join()) m['L' + x.l + x.p + '>' + y.l + y.p] = 1; else x.p.forEach((id, i) => { if (id && id !== y.p[i]) m[id + '>' + y.p[i]] = 1; }); });
  return Object.keys(m);
}
const freeWeek = w => w === 8 || w === 9;
function cutFee(a, b, w) {
  if (!a || freeWeek(w)) return { sum: 0, list: [] };
  const x = airings(a), y = airings(b), list = Object.keys(x).filter(id => !y[id] && P[id] && P[id].host);
  return { list, sum: list.reduce((s, id) => s + P[id].cost * Math.min(x[id], P[id].eps) * 1.5, 0) };
}
const genProg = (t, g, q) => ({ t, g, q: +q, age: 0, lk: 1 + (Math.random() - .5) * .08 }), parseR = s => genProg(...s.split('|'));
const gfit = p => p.fit || GEN[p.g].fit, gaff = p => p.aff || GEN[p.g].aff, gfat = p => p.fat || GEN[p.g].fat;
const at = (b, h) => { let n = 0; for (let i = 0; i < b.l.length; i++) { n += b.l[i]; if (h < n) return i; } return b.l.length - 1; };
const freshOf = (age, fat) => 1 + .06 * Math.min(age, 4) / 4 - fat * .016 * Math.max(0, age - 8);
const baseQ = (q, zf) => (.18 + .82 * q / 100) * (.34 + .66 * zf / 9);
const starF = h => h ? .9 + .2 * (h.star * .6 + h.skill * .4) / 100 : .97;
const priceOf = z => PRICE[z] || dayPrice, eraOf = S => ERAS[S.era];
const starts = S => { const e = copy(S.sched), x = (S.spec || {})[S.week]; if (x && x.c === 0) e.eve[x.d] = { l: [8], p: [x.id] }; return e; };

// Ένα πέρασμα της εβδομάδας. est=true: πρόβλεψη χωρίς τύχη
function simulate(S, sched, est) {
  const w = S.week, E = eraOf(S), ev0 = EVENTS[S.ev[w]] || { aud: 1, g: {} }, ev = { aud: ev0.aud, g: Object.fromEntries(Object.entries(ev0.g).map(([k, v]) => [k, 1 + (v - 1) * .6])) }, D = DIFFS[S.diff], air = airings(sched), nz = {}, N = S.riv.length, sp = (S.spec || {})[w];
  const noise = k => est ? 1 : (nz[k] = nz[k] || 1 + (Math.random() + Math.random() - 1) * .035);
  const prog = {}, tot = Array(N + 2).fill(0), ages = [[0, 0], [0, 0], [0, 0]], zr = [], rp = {}; let rev = 0;
  const bst = id => (S.boost || []).filter(b => b.u >= w && (b.id === id || b.id === '*' || (b.id === 'news' && 'news info'.includes(P[id].g)))).reduce((a, b) => a * b.f, 1);
  const memo = {};
  function mine(id, z, bl) {
    const mk = id + z + bl; if (memo[mk]) return memo[mk];
    const p = P[id], f = {};
    f.star = starF(H[p.host]); f.habit = p.sp ? 1.05 : S.last ? (S.habit[z + id] || .88) : .95; f.fresh = freshOf(S.age[id] || 0, p.fat);
    f.rerun = 1 - .38 * Math.max(0, air[id] - epN(p)) / air[id]; f.promo = S.promo.includes(id) ? 1.09 : 1; f.event = ev.g[p.g] || 1; f.len = lenF(p, bl); f.boost = bst(id); f.luck = noise('m' + id) * (est ? 1 : (S.lk || {})[id] || 1);
    return memo[mk] = { p, id, f, m: Object.values(f).reduce((x, y) => x * y, 1) };
  }
  const rival = (p, c) => memo['r' + c + p.t] || (memo['r' + c + p.t] = { p, m: 1.03 * freshOf(p.age, gfat(p)) * (ev.g[p.g] || 1) * S.riv[c].k * D.k * (est ? 1 : p.lk || 1) * noise('r' + c + p.t) });
  function slot(X, z, aud, hours, days, lead) {
    const mix = MIX[z], V = Array(N + 2).fill(0), H2 = hours * days; let r = 0, rv = 0;
    for (let g = 0; g < 3; g++) {
      const a = X.map((x, c) => (x ? baseQ(x.p.q, gfit(x.p)[z]) * (.42 + .58 * gaff(x.p)[g] / 9) * x.m * lead[c] : .02) ** POW);
      a.push((E.other * (S.era === 3 ? [1.35, 1, .55][g] : 1)) ** POW * (N > 3 && S.era < 3 ? 1.2 : 1)); const s = a.reduce((x, y) => x + y, 0), A = aud * mix[g];
      a.forEach((v, c) => { V[c] += A * v / s; });
      const mv = A * a[0] / s; ages[g][0] += mv * H2; ages[g][1] += A * H2; r += mv * GW[g] * H2; rv += s - a[0] - a[N + 1];
    }
    const sh = V.map(v => v / aud), W = aud * H2, money = r / 1000 * ADRATE * E.ad * priceOf(z) / 4 * (.88 + .24 * S.pres / 100);
    V.forEach((v, c) => { tot[c] += v * H2; }); rev += money;
    if (X[0]) {
      const q = prog[X[0].id] = prog[X[0].id] || { v: 0, W: 0, T: 0, rev: 0, f: {}, riv: 0, lead: 0 };
      q.v += V[0] * W; q.W += W; q.T += sh[0] * W; q.rev += money; q.riv += rv / 3 * W; q.lead += lead[0] * W;
      for (const k in X[0].f) q.f[k] = (q.f[k] || 0) + X[0].f[k] * W;
    }
    for (let c = 1; c <= N; c++) { const x = X[c], k = c + x.p.t, q = rp[k] = rp[k] || { c, t: x.p.t, v: 0, W: 0, T: 0 }; q.v += V[c] * W; q.W += W; q.T += sh[c] * W; }
    return sh;
  }
  const base = 1 / (N + 1.3), leadOf = sh => sh.slice(0, N + 1).map(s => clamp(1 + .22 * (s - base) / base, .92, 1.1));
  const cs = {}, news = [], acc = (o, sh, W) => { sh.forEach((s, c) => { o.s[c] += s * W; }); o.W += W; }, mk = () => ({ s: Array(N + 2).fill(0), W: 0 });
  const cellAdd = (k, s, W) => { const q = cs[k] = cs[k] || { s: 0, W: 0 }; q.s += s * W; q.W += W; };
  ['wk', 'we'].forEach(m => {
    let lead = Array(N + 1).fill(1); const days = m === 'wk' ? 5 : 2;
    ZONES.forEach((Z, i) => {
      const b = sched[m][i], z = m + i, o = mk(); let h = 0;
      while (h < ZH[i]) {   // προχωράμε ως την επόμενη αλλαγή προγράμματος σε οποιοδήποτε κανάλι
        const idx = [at(b, h), ...S.riv.map(r => at(r[m][i], h))]; let e = h + 1;
        while (e < ZH[i] && at(b, e) === idx[0] && S.riv.every((r, c) => at(r[m][i], e) === idx[c + 1])) e++;
        const id = b.p[idx[0]], sh = slot([id ? mine(id, z, b.l[idx[0]]) : null, ...S.riv.map((r, c) => rival(r[m][i].p[idx[c + 1]], c))], Z.z, AUD[m][i] * ev.aud, (e - h) / 2, days, lead);
        lead = leadOf(sh); acc(o, sh, e - h); cellAdd(z + '-' + idx[0], sh[0], e - h); h = e; if (i === 4) news.push(sh);
      }
      zr.push(o.s.map(x => x / o.W));
    });
  });
  const eve = { wk: mk(), we: mk() }, nt = mk();
  for (let d = 0; d < 7; d++) {
    let lead = leadOf(news[d < 5 ? 0 : 1]);
    for (let h = 0; h < 8; h++) {
      const b = sched.eve[d], i = at(b, h), id = b.p[i];
      const X = [id ? mine(id, 'e' + d, b.l[i]) : null, ...S.riv.map((r, c) => rival(sp && sp.d === d && sp.all ? sp.ps[c] : sp && sp.c === c + 1 && sp.d === d ? sp.p : r.eve[d].p[at(r.eve[d], h)], c))];
      const aud = AUD.eve[h] * ev.aud * (d > 4 ? 1.05 : 1) * (sp && sp.d === d ? sp.m || 1.12 : 1), sh = slot(X, h < 6 ? 'p' : 'l', aud, .5, 1, lead);
      lead = leadOf(sh); acc(eve[d < 5 ? 'wk' : 'we'], sh, aud); if (sp && sp.d === d) acc(nt, sh, aud); cellAdd('e' + d + '-' + i, sh[0], aud);
    }
  }
  const T = tot.reduce((a, b) => a + b, 0), C = costs(sched), avg = o => o.s.map(x => x / o.W);
  const mineP = Object.fromEntries(Object.entries(prog).map(([id, q]) => [id, { v: q.v / q.W, s: q.T / q.W, rev: q.rev, cost: C.by[id] || 0, riv: q.riv / q.W, f: { ...Object.fromEntries(Object.entries(q.f).map(([k, v]) => [k, v / q.W])), lead: q.lead / q.W } }]));
  const top = [...Object.entries(mineP).map(([id, q]) => ({ c: 0, id, t: P[id].t, v: q.v, s: q.s })), ...Object.values(rp).map(q => ({ c: q.c, t: q.t, v: q.v / q.W, s: q.T / q.W }))].sort((a, b) => b.v - a.v);
  return { week: w, share: tot.map(t => t / T), mine: mineP, cell: Object.fromEntries(Object.entries(cs).map(([k, q]) => [k, q.s / q.W])), top: top.slice(0, 10), ages: ages.map(a => a[0] / a[1]),
    zones: [...zr.slice(0, 5), avg(eve.wk), Array.from({ length: N + 2 }, (_, c) => (zr.slice(5).reduce((a, z) => a + z[c], 0) / 5 + eve.we.s[c] / eve.we.W) / 2)], rev, cost: C.sum, ev: S.ev[w] || null, night: nt.W ? { id: sp.id, all: sp.all, s: avg(nt) } : null };
}

const WHY = {
  habit: ['Ο κόσμος το συνήθισε στη θέση του.', 'Άλλαξε θέση και ο κόσμος το ψάχνει.'], fresh: ['Βρήκε τον ρυθμό του και το συζητούν.', 'Αρχίζει να κουράζει.'], rerun: ['Λιγότερες επαναλήψεις αυτή την εβδομάδα.', 'Πολλές επαναλήψεις μέσα στην εβδομάδα.'],
  promo: ['Τα τρέιλερ έπιασαν.', 'Σταμάτησαν τα τρέιλερ και ξεχάστηκε.'], event: ['Το ευνόησε η επικαιρότητα.', 'Δεν ταίριαζε με το κλίμα της εβδομάδας.'], lead: ['Πήρε έτοιμο κοινό από το προηγούμενο πρόγραμμα.', 'Το προηγούμενο πρόγραμμα του άφησε άδειο σαλόνι.'],
  riv: ['Οι αντίπαλοι ήταν πιο αδύναμοι απέναντι.', 'Απέναντι έπαιζε κάτι πιο δυνατό.'], luck: ['Μαζεύει κόσμο λίγο λίγο.', 'Χάνει κόσμο λίγο λίγο.'], len: ['Η νέα διάρκεια του ταιριάζει.', 'Η διάρκεια δεν του ταιριάζει.'], boost: ['Όσα έγιναν στα παρασκήνια έφεραν κόσμο.', 'Πληρώνει όσα έγιναν στα παρασκήνια.'], star: ['Το πρόσωπό του ανεβαίνει.', 'Το πρόσωπό του δεν τραβάει όπως πριν.']
};
// Τάση: η εβδομάδα απέναντι στον μέσο όρο των 3 προηγούμενων. Μικρές διακυμάνσεις δεν μετράνε
function movers(S, R) {
  const H3 = S.hist.slice(-3); if (H3.length < 2) return { ups: [], downs: [] };
  const L = Object.entries(R.mine).map(([id, q]) => {
    const old = H3.map(h => h.mine[id]).filter(x => x && x.f); if (old.length < 2) return null;
    const m = old.reduce((a, x) => a + x.s, 0) / old.length, d = q.s - m, o = old[0]; if (Math.abs(d) < Math.max(.018, m * .1)) return null; let best = 'luck', bv = .012;
    Object.keys(q.f).forEach(k => { const x = Math.log(q.f[k] / (o.f[k] || 1)) * Math.sign(d); if (x > bv) { bv = x; best = k; } });
    const x = -Math.log(q.riv / o.riv) / POW * Math.sign(d); if (x > bv) best = 'riv';
    return { id, d, s: q.s, why: WHY[best][d > 0 ? 0 : 1] };
  }).filter(Boolean).sort((a, b) => Math.abs(b.d) - Math.abs(a.d));
  return { ups: L.filter(x => x.d > 0).slice(0, 3), downs: L.filter(x => x.d < 0).slice(0, 3) };
}
const rankOf = R => 1 + R.share.slice(1, -1).filter(x => x > R.share[0]).length;

function runWeek(S) {
  nightPoll(S); const prev = S.hist[S.hist.length - 1], fee = cutFee(S.last, S.sched, S.week).sum, eff = starts(S), w = S.week;
  S.lk = S.lk || {}; Object.keys(airings(eff)).forEach(id => { S.lk[id] = S.lk[id] || 1 + (Math.random() + Math.random() - 1) * .07; });
  const R = simulate(S, eff), extra = S.spent || 0; Object.assign(R, movers(S, R));
  R.fee = fee; R.fixed = FIXED; R.extra = extra; R.net = R.rev - R.cost - FIXED - fee; S.spent = 0;
  S.cash += R.net; R.cash = S.cash;
  let a = 0, n = 0; cellsOf(eff).forEach(c => { const p = P[c.id], x = c.n * c.bl * (c.z[0] === 'e' ? 1.6 : 1); a += (p.pres + (H[p.host] ? (H[p.host].cred - 60) * .15 : 0)) * x; n += x; });
  S.pres = clamp(S.pres + (a / n - S.pres) * .14, 0, 100); R.pres = S.pres;
  const nh = {}; cellsOf(S.sched).forEach(c => { const k = c.z + c.id; nh[k] = Math.min(1.07, (S.habit[k] || (S.last ? .88 : .95)) + .02); }); S.habit = nh;
  const on = airings(S.sched); Object.keys(S.age).forEach(id => { if (!on[id]) S.age[id] = Math.max(0, S.age[id] - 1); }); Object.keys(on).forEach(id => { S.age[id] = (S.age[id] || 0) + 1; });
  S.riv.forEach(r => [...r.wk, ...r.we, ...r.eve].forEach(b => b.p.forEach(p => { p.age++; })));
  S.out = []; Object.keys(on).forEach(id => { if (P[id].pk && S.left && S.left[id] > 0) { S.left[id] = Math.max(0, S.left[id] - Math.min(on[id], P[id].eps)); if (!S.left[id]) S.out.push(id); } });
  S.last = copy(S.sched); S.hist.push(R); S.week++;
  S.boss = clamp(S.boss + clamp((R.share[0] - S.goals[0].v) * 45, -2.5, 2.5) + (R.net > 0 ? .7 : -1), 0, 100);
  afterWeek(S, R, w);
  if (S.cash < -150) { S.phase = 'end'; S.fail = 'cash'; } else if (S.boss <= 0 && S.week > 8) { S.phase = 'end'; S.fail = 'boss'; } else if (S.week > 20) S.phase = 'end';
  return R;
}

/* ---------- εκτιμήσεις και βοηθός ---------- */
function slotInfo(S, k, lay) {
  const [z, i] = split(k), l = lay || zoneOf(S.sched, z).l, st = l.slice(0, i).reduce((a, b) => a + b, 0), bl = l[i], mid = st + bl / 2 - .01, days = daysOf(z);
  const rb = r => z[0] === 'e' ? r.eve[+z[1]] : r[z.slice(0, 2)][+z[2]], riv = S.riv.map(r => { const b = rb(r); return b.p[at(b, mid)]; });
  if (z[0] !== 'e') return { z: ZONES[+z[2]].z, aud: AUD[z.slice(0, 2)][+z[2]], h: bl / 2, days, riv, bl };
  let aud = 0; for (let b = st; b < st + bl; b++) aud += AUD.eve[b] / bl;
  return { z: st >= 5 ? 'l' : 'p', aud, h: bl / 2, days, riv, bl };
}
function quick(S, p, I) {
  const E = eraOf(S), N = S.riv.length, ev = EVENTS[S.ev[S.week]], z = I.z; let r = 0, sh = 0;
  const m = starF(H[p.host]) * .96 * lenF(p, I.bl) * (1 - p.fat * .02 * Math.max(0, (S.age[p.id] || 0) - 5)) * (ev && ev.g[p.g] ? 1 + (ev.g[p.g] - 1) * .3 : 1);
  for (let g = 0; g < 3; g++) {
    const af = q => .42 + .58 * gaff(q)[g] / 9, a = (baseQ(p.q, p.fit[z]) * af(p) * m) ** POW;
    const o = I.riv.reduce((s, q, c) => s + (baseQ(q.q, gfit(q)[z]) * af(q) * 1.05 * S.riv[c].k * DIFFS[S.diff].k) ** POW, (E.other * (S.era === 3 ? [1.35, 1, .55][g] : 1)) ** POW * (N > 3 && S.era < 3 ? 1.2 : 1));
    const x = a / (a + o); r += I.aud * MIX[z][g] * x * GW[g]; sh += MIX[z][g] * x;
  }
  return { sh, rev: r / 1000 * ADRATE * E.ad * priceOf(z) / 4 * I.h * I.days * (.88 + .24 * S.pres / 100), view: I.aud * I.h * I.days * sh };
}
const guess = (S, id, k) => quick(S, P[id], slotInfo(S, k));
function value(S, p, I, used) {
  const e = quick(S, p, I), fr = Math.min(I.days, Math.max(0, epN(p) - (used[p.id] || 0))), over = 1 - .5 * (I.days - fr) / I.days, c = costOf(p, I.bl) * (fr + (I.days - fr) * .12);
  return (e.rev * over + e.view / 1000 * 1.25 * over) * (ASSTS[S.asst || 0].taste[p.g] || 1) - c * 1.05 + p.pres * .004 * I.h * I.days;
}
// Μέρα και ώρα που δέχεται ένα πρόγραμμα
const ruleOf = p => p.rule || RULES[p.t] || GRULE[p.g] || null;
const zdays = z => z[0] === 'e' ? [+z[1]] : z[1] === 'k' ? [0, 1, 2, 3, 4] : [5, 6];
function okRule(r, z, start) { if (!r) return true; const l = z[0] === 'e' ? 'v' : ZONES[+z[2]].z; return (!r.z || r.z.includes(l)) && (!r.d || zdays(z).every(d => r.d.includes(d))) && (!r.from || z[0] !== 'e' || start >= r.from); }
const okAt = (S, p, k) => { const [z, i] = split(k); return okRule(ruleOf(p), z, startOf(z) + zoneOf(S.sched, z).l.slice(0, i).reduce((a, b) => a + b, 0)); };
const ZN = { e: 'πολύ πρωί', m: 'πρωί', n: 'μεσημέρι', a: 'απόγευμα', w: 'ώρα δελτίου', v: 'βράδυ' };
const ruleText = p => { const r = ruleOf(p); if (!r) return ''; const a = []; if (r.d) a.push(r.d.map(d => DAYS[d]).join(', ')); if (r.z) a.push(r.z === 'emna' ? 'έως τις 20:00' : [...r.z].map(c => ZN[c]).join(', ')); if (r.from) a.push('από τις ' + hhmm(r.from)); return 'Μόνο ' + a.join(', '); };
const isNews = k => /^w[ke]4-/.test(k);
const DEFLAY = { 8: 2, 6: 2, 2: 1 };
function autofill(S, zs) {
  const s = copy(S.sched); let zz = zs;
  zz.forEach(z => { const b = zoneOf(s, z); if (z[0] !== 'e' && b.l.length === 1 && !b.p[0]) { const n = blk(ZH[+z[2]], DEFLAY[ZH[+z[2]]]); b.l = n.l; b.p = n.p; } else b.p = b.p.map(() => null); });
  const L = CAT.filter(p => avail(S, p)), T = { ...S, sched: s }; let used = airings(s);
  zz.forEach(z => zoneOf(s, z).p.forEach((_, i) => {
    const k = z + '-' + i, I = slotInfo(T, k), prev = i ? zoneOf(s, z).p[i - 1] : null; let b = null, bv = -1e9;
    L.forEach(p => { if (p.id === prev || (used[p.id] || 0) + I.days > epN(p) || (z[0] === 'w' && used[p.id] && !isNews(k)) || (isNews(k) && p.g !== 'news') || !okAt(T, p, k)) return; const v = value(S, p, I, used) * (1 + (Math.random() - .5) * .08); if (v > bv) { bv = v; b = p.id; } });
    if (!b) b = L.filter(p => p.id !== prev && okAt(T, p, k)).sort((x, y) => value(S, y, I, used) - value(S, x, I, used))[0].id;
    zoneOf(s, z).p[i] = b; used = airings(s);
  }));
  return s;
}
// Προτείνει αλλαγή μόνο για ό,τι έχει δοκιμαστεί αρκετά και όταν το κέρδος είναι καθαρό
function suggest(S) {
  const used = airings(S.sched), out = [], L = CAT.filter(p => avail(S, p) && !used[p.id]), min = freeWeek(S.week) ? .7 : 1.1;
  cellsOf(S.sched).forEach(c => {
    if (!c.id || (S.age[c.id] || 0) < 4) return; const u = { ...used, [c.id]: used[c.id] - c.n }, I = slotInfo(S, c.k), now = value(S, P[c.id], I, u) * (S.habit[c.z + c.id] || .95) ** 1.5 * ((S.lk || {})[c.id] || 1) ** 2;
    L.forEach(p => { if (c.n > epN(p) || (isNews(c.k) && p.g !== 'news') || !okAt(S, p, c.k)) return; const fee = !freeWeek(S.week) && !u[c.id] && P[c.id].host ? P[c.id].cost * Math.min(c.n, P[c.id].eps) * 1.5 : 0, g = value(S, p, I, used) * .88 - now - fee / Math.max(3, 21 - S.week); if (g > min) out.push({ k: c.k, from: c.id, to: p.id, g }); });
  });
  return out.sort((a, b) => b.g - a.g)[0] || null;
}
// Κάτι που πάει σταθερά άσχημα εδώ και εβδομάδες. Το λέει μία φορά, όχι κάθε εβδομάδα
function weak(S) {
  const h = S.hist.slice(-3); if (h.length < 3) return null; const av = h.reduce((a, r) => a + r.share[0], 0) / 3;
  return Object.keys(airings(S.sched)).filter(i => P[i].g !== 'cheap' && (S.age[i] || 0) >= 5 && h.every(r => r.mine[i])).map(i => ({ i, m: h.reduce((a, r) => a + r.mine[i].s, 0) / 3 })).filter(x => x.m < av * .62).sort((a, b) => a.m - b.m)[0] || null;
}
