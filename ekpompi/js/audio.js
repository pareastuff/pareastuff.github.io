/* Όλος ο ήχος φτιάχνεται εδώ, νότα νότα. Κανένα ηχητικό αρχείο, καμία ξένη μελωδία. */
window.Sound = (function () {
  let ac, master, musicBus, fxBus, timer = null, tick = null, opt = { music: true, fx: true };
  const f = m => 440 * Math.pow(2, (m - 69) / 12);
  function init() {
    if (ac) { if (ac.state === 'suspended') ac.resume().catch(() => {}); return true; }
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return false;
    try {
      ac = new AC(); master = ac.createDynamicsCompressor(); master.connect(ac.destination);
      musicBus = ac.createGain(); musicBus.gain.value = 0; musicBus.connect(master);
      fxBus = ac.createGain(); fxBus.gain.value = opt.fx ? .5 : 0; fxBus.connect(master);
    } catch (e) { ac = null; return false; }
    return true;
  }
  function note(bus, type, freq, at, len, vol, cut) {
    const o = ac.createOscillator(), g = ac.createGain(), l = ac.createBiquadFilter();
    o.type = type; o.frequency.value = freq; l.type = 'lowpass'; l.frequency.value = cut || 2400;
    g.gain.setValueAtTime(0.0001, at); g.gain.exponentialRampToValueAtTime(vol, at + Math.min(.03, len / 3));
    g.gain.exponentialRampToValueAtTime(0.0001, at + len);
    o.connect(l); l.connect(g); g.connect(bus); o.start(at); o.stop(at + len + .05);
  }
  let nb;
  function noise(bus, at, len, vol, freq, type) {
    if (!nb) { nb = ac.createBuffer(1, ac.sampleRate, ac.sampleRate); const d = nb.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; }
    const s = ac.createBufferSource(), g = ac.createGain(), l = ac.createBiquadFilter();
    s.buffer = nb; l.type = type || 'highpass'; l.frequency.value = freq;
    g.gain.setValueAtTime(vol, at); g.gain.exponentialRampToValueAtTime(0.0001, at + len);
    s.connect(l); l.connect(g); g.connect(bus); s.start(at, Math.random() * .5, len + .02);
  }
  const STY = {
    kefi: { bpm: 122, prog: [[0, 4, 7], [9, 12, 16], [5, 9, 12], [7, 11, 14]], sc: [0, 2, 4, 7, 9, 12, 14, 16], root: 57, lead: 'square', dens: .62 },
    eros: { bpm: 80, prog: [[0, 3, 7, 10], [5, 8, 12, 15], [10, 14, 17], [3, 7, 10, 14]], sc: [0, 3, 5, 7, 10, 12, 14, 15], root: 50, lead: 'triangle', dens: .42 },
    melo: { bpm: 68, prog: [[0, 3, 7], [8, 12, 15], [3, 7, 10], [10, 14, 17]], sc: [0, 2, 3, 7, 8, 10, 12, 15], root: 55, lead: 'triangle', dens: .4 },
    para: { bpm: 92, prog: [[0, 3, 7], [1, 5, 8], [0, 3, 7], [6, 10, 13]], sc: [0, 1, 3, 6, 7, 10, 12, 13], root: 52, lead: 'sawtooth', dens: .5 }
  };
  function rng(s) { return () => { s = (s * 16807) % 2147483647; return s / 2147483647; }; }
  function song(mood, idx) {
    if (!init()) return;
    stopSong(true);
    const st = STY[mood], r = rng(1000 + idx * 97 + mood.charCodeAt(0) * 13), spb = 60 / (st.bpm + (idx % 4) * 4 - 6), step = spb / 2;
    const root = st.root + [0, 3, -2, 5][idx % 4];
    // σταθερή φράση 16 βημάτων, με απάντηση, ώστε να μοιάζει με τραγούδι
    const ph = Array.from({ length: 16 }, () => r() < st.dens ? Math.floor(r() * st.sc.length) : -1); ph[0] = 0;
    const an = ph.map((p, i) => i > 11 ? (r() < .7 ? Math.floor(r() * 5) : -1) : p);
    let i = 0, next = ac.currentTime + .08;
    musicBus.gain.cancelScheduledValues(ac.currentTime);
    musicBus.gain.setValueAtTime(0.0001, ac.currentTime);
    musicBus.gain.linearRampToValueAtTime(opt.music ? .55 : 0, ac.currentTime + .6);
    const run = () => {
      while (next < ac.currentTime + .35) {
        const bar = Math.floor(i / 8), s = i % 8, ch = st.prog[bar % 4], bus = musicBus;
        if (s === 0) ch.forEach(c => note(bus, 'triangle', f(root + c), next, spb * 3.8, .07, 1100));
        if (s % 4 === 0 || (mood === 'kefi' && s % 2 === 0)) note(bus, 'sine', f(root - 24 + ch[s === 4 ? 2 : 0]), next, spb * .9, .26, 500);
        const p = (bar % 4 < 2 ? ph : an)[i % 16];
        if (p >= 0) note(bus, st.lead, f(root + 12 + st.sc[p]), next, step * (mood === 'melo' || mood === 'eros' ? 2.4 : 1.2), st.lead === 'triangle' ? .13 : .05, mood === 'para' ? 900 : 1700);
        if (mood !== 'melo') { if (s % 4 === 2) noise(bus, next, .12, .12, 1800, 'bandpass'); noise(bus, next, .03, .035, 7000); }
        else if (s === 4) noise(bus, next, .2, .05, 2500, 'bandpass');
        if (Math.random() < .3) noise(bus, next + Math.random() * step, .008, .05, 3500);
        next += step; i++;
      }
    };
    run(); timer = setInterval(run, 90);
  }
  function duck() { if (ac && timer) { musicBus.gain.cancelScheduledValues(ac.currentTime); musicBus.gain.linearRampToValueAtTime(opt.music ? .16 : 0, ac.currentTime + .8); } }
  function stopSong(now) {
    if (!timer) return; const t = timer; timer = null;
    if (now) return clearInterval(t);
    musicBus.gain.cancelScheduledValues(ac.currentTime);
    musicBus.gain.setValueAtTime(musicBus.gain.value, ac.currentTime);
    musicBus.gain.linearRampToValueAtTime(0, ac.currentTime + .9);
    clearInterval(t);
  }
  const ok = () => ac && opt.fx && ac.state === 'running';
  function babble(pitch, emo) {
    if (!ok()) return;
    const k = { joy: 1.15, ang: 1.1, fear: 1.2, sad: .88, sha: .95, calm: 1 }[emo] || 1;
    note(fxBus, 'sawtooth', pitch * k * (.92 + Math.random() * .18), ac.currentTime, .07, .09, 700 + Math.random() * 500);
  }
  function ring() { if (ok()) [0, .16].forEach(d => { note(fxBus, 'sine', 880, ac.currentTime + d, .11, .1); note(fxBus, 'sine', 1108, ac.currentTime + d, .11, .07); }); }
  function click() { if (ok()) noise(fxBus, ac.currentTime, .04, .3, 1500, 'bandpass'); }
  function link() { if (ok()) [0, 4, 7, 12].forEach((n, i) => note(fxBus, 'triangle', f(69 + n), ac.currentTime + i * .09, .4, .14)); }
  function clock(on) {
    clearInterval(tick); tick = null; if (!on) return;
    let a = 0; tick = setInterval(() => { if (ok() && !document.hidden) noise(fxBus, ac.currentTime, .025, .28, a++ % 2 ? 1900 : 2500, 'bandpass'); }, 1080);
  }
  function set(o) { Object.assign(opt, o); if (!ac) return; fxBus.gain.value = opt.fx ? .5 : 0; if (timer || !opt.music) { musicBus.gain.cancelScheduledValues(ac.currentTime); musicBus.gain.value = opt.music && timer ? .3 : 0; } }
  document.addEventListener('visibilitychange', () => { if (!ac) return; document.hidden ? ac.suspend().catch(() => {}) : ac.resume().catch(() => {}); });
  return { init, song, duck, stopSong, babble, ring, click, link, clock, set, state: () => ({ on: !!timer, ctx: ac && ac.state }) };
})();
