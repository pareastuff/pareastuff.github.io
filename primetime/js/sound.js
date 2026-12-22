// Μικροί ήχοι, φτιαγμένοι εδώ. Παίζουν δίπλα στη μουσική του κινητού, δεν τη σταματούν.
const Snd = (() => {
  let c = null; const amb = !!(navigator.audioSession); if (amb) try { navigator.audioSession.type = 'ambient'; } catch (e) {}
  const apple = /iPhone|iPad|Mac/.test(navigator.userAgent), def = amb || !apple;
  const tone = (f, t, d, v = .05, w = 'triangle') => { const o = c.createOscillator(), g = c.createGain(), s = c.currentTime + t; o.type = w; o.frequency.value = f; g.gain.setValueAtTime(0, s); g.gain.linearRampToValueAtTime(v, s + .015); g.gain.exponentialRampToValueAtTime(.0001, s + d); o.connect(g).connect(c.destination); o.start(s); o.stop(s + d + .02); };
  const T = { tap: () => tone(520, 0, .07, .025), put: () => { tone(440, 0, .09); tone(660, .07, .12); }, up: () => [523, 659, 784, 1047].forEach((f, i) => tone(f, i * .09, .24)), down: () => [440, 392, 330].forEach((f, i) => tone(f, i * .13, .28)), cash: () => { tone(988, 0, .08, .04); tone(1319, .07, .2, .04); }, news: () => [392, 392, 523].forEach((f, i) => tone(f, i * .13, .16, .045, 'square')), era: () => [262, 330, 392, 523, 659, 784].forEach((f, i) => tone(f, i * .14, .5, .045)) };
  return { def, play(n) { if (!(O.snd == null ? def : O.snd)) return; try { c = c || new (window.AudioContext || window.webkitAudioContext)(); if (c.state === 'suspended') c.resume(); T[n](); } catch (e) {} } };
})();
