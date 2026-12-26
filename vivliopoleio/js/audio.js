/* Βροχή, κουδουνάκι, σελίδα και λίγες νότες. Όλα φτιάχνονται εδώ, κανένα αρχείο ήχου. */
window.Sound = (function () {
  let wet = 1, ac, rainG, musG, fxG, nb, timer = null; const opt = { music: true, fx: true };
  const f = m => 440 * Math.pow(2, (m - 69) / 12);
  const levels = () => { if (!ac) return; const t = ac.currentTime; rainG.gain.setTargetAtTime(opt.fx ? .05 * wet : 0, t, .4); musG.gain.setTargetAtTime(opt.music ? .5 : 0, t, .4); fxG.gain.setTargetAtTime(opt.fx ? .5 : 0, t, .05); };
  function init() {
    if (ac) { if (ac.state === 'suspended') ac.resume().catch(() => {}); return; }
    const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
    try {
      ac = new AC(); const out = ac.createDynamicsCompressor(); out.connect(ac.destination);
      [rainG, musG, fxG] = [0, 0, 0].map(() => { const g = ac.createGain(); g.gain.value = 0; g.connect(out); return g; });
      nb = ac.createBuffer(1, ac.sampleRate * 3, ac.sampleRate); const d = nb.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
      const s = ac.createBufferSource(), l = ac.createBiquadFilter(); s.buffer = nb; s.loop = true; l.type = 'lowpass'; l.frequency.value = 1500; s.connect(l); l.connect(rainG); s.start();
      levels(); timer = setInterval(phrase, 4200); setTimeout(phrase, 900);
    } catch (e) { ac = null; }
  }
  function note(bus, m, at, len, vol) {
    [[1, 1], [2, .25], [3, .08]].forEach(h => { const o = ac.createOscillator(), g = ac.createGain(); o.type = 'sine'; o.frequency.value = f(m) * h[0]; g.gain.setValueAtTime(.0001, at); g.gain.exponentialRampToValueAtTime(vol * h[1], at + .02); g.gain.exponentialRampToValueAtTime(.0001, at + len / h[0]); o.connect(g); g.connect(bus); o.start(at); o.stop(at + len + .1); });
  }
  const CH = [[50, 57, 62, 66], [47, 54, 62, 66], [43, 50, 59, 66], [45, 52, 61, 64]]; let bar = 0;
  function phrase() { // δύο τρεις νότες πιάνου, με πολύ αέρα ανάμεσα
    if (!ac || !opt.music || document.hidden || ac.state !== 'running') return;
    const c = CH[bar++ % 4], t = ac.currentTime + .05; note(musG, c[0], t, 4, .16);
    [1, 2, 3].forEach(i => { if (Math.random() < .75) note(musG, c[i] + (Math.random() < .25 ? 12 : 0), t + i * .55, 3, .09); });
  }
  const ok = () => ac && opt.fx && ac.state === 'running';
  function hiss(at, len, vol, a, b) { const s = ac.createBufferSource(), g = ac.createGain(), l = ac.createBiquadFilter(); s.buffer = nb; l.type = 'bandpass'; l.Q.value = .8; l.frequency.setValueAtTime(a, at); l.frequency.linearRampToValueAtTime(b, at + len); g.gain.setValueAtTime(.0001, at); g.gain.linearRampToValueAtTime(vol, at + len * .35); g.gain.linearRampToValueAtTime(.0001, at + len); s.connect(l); l.connect(g); g.connect(fxG); s.start(at, Math.random() * 2, len + .05); }
  const page = () => { if (ok()) hiss(ac.currentTime, .32, .28, 1200, 4200); };
  const bell = () => { if (ok()) { const t = ac.currentTime + .25; note(fxG, 91, t, .9, .12); note(fxG, 96, t + .12, 1.100, .1); } };
  const pick = () => { if (ok()) hiss(ac.currentTime, .08, .3, 900, 600); };
  document.addEventListener('visibilitychange', () => { if (ac) (document.hidden ? ac.suspend() : ac.resume()).catch(() => {}); });
  return { weather(v) { if (v !== wet) { wet = v; levels(); } }, init, page, bell, pick, set(o) { Object.assign(opt, o); levels(); } };
})();
