/* Ό,τι δένει το παιχνίδι με το pareastuff.gr: περιγραφή, εικονίδιο για όλα τα παιχνίδια, μοίρασμα, καθαρισμός.
   Δεν αγγίζει το game.js. Κοιτάει πότε βγαίνει η αρχική ή οι ρυθμίσεις και προσθέτει τα κομμάτια του. */
(function () {
  'use strict';
  const PRE = 'vivliopoleio:', app = document.getElementById('app'), dlg = document.getElementById('dlg');
  const ABT = 'Κρατάς για λίγο το βιβλιοπωλείο της κυρίας Νίτσας, μαζί με τον Κόμμα, έναν πορτοκαλή γάτο που έχει γνώμη για όλα. Κάθε εβδομάδα στολίζεις τη βιτρίνα και μπαίνουν άνθρωποι που κάτι τους απασχολεί. Προσέχεις τις λεπτομέρειες πάνω τους, κάνεις δύο ερωτήσεις και τους διαλέγεις ένα βιβλίο. Την άλλη εβδομάδα γυρίζουν και σου λένε τι άλλαξε. Λάθος βιβλίο δεν υπάρχει, υπάρχει άλλη συνέχεια. Περνούν τέσσερις εποχές, και στο τέλος μαζεύονται όλοι ένα βράδυ στο μαγαζί.';
  const css = document.createElement('style');
  css.textContent = '@media(min-width:760px){body{background:radial-gradient(38vw 60vh at 50% 60%,#5b7d4e 0,transparent 72%),repeating-linear-gradient(90deg,#1d3a2e 0 58px,#22463a 58px 62px)}#app{box-shadow:0 0 0 4px #14281f,0 14px 60px rgba(0,0,0,.45)}}.title .allg{position:absolute;left:12px;top:calc(12px + env(safe-area-inset-top));z-index:3;width:48px;height:48px;border:2px solid #1d3a2e;border-radius:12px 15px 11px 16px;overflow:hidden;box-shadow:0 3px 8px rgba(20,35,28,.45)}.title .allg img{width:100%;height:100%;display:block}.pgl{color:inherit;text-decoration:none;display:block}.btn.hot{background:var(--red);color:var(--cream);border-color:var(--ink)}.title .foot .abt.mrO{max-height:38dvh;overflow-y:auto}';
  document.head.append(css);
  function front() {
    const f = app.querySelector('.title:not(.turn) .foot'); if (!f || f.dataset.pg) return; f.dataset.pg = 1;
    const p = f.querySelector('p'); if (p) { if (!/τέλη\.$/.test(p.textContent)) p.textContent = ABT; p.className = 'abt'; }
    f.closest('.title').insertAdjacentHTML('beforeend', '<a class="allg" href="../" aria-label="Όλα τα παιχνίδια" title="Όλα τα παιχνίδια"><img src="all-games.png" alt=""></a>');
    if (window.ResizeObserver) new ResizeObserver(() => dispatchEvent(new Event('resize'))).observe(f);
  }
  function menu() {
    const s = dlg.querySelector('.sheet'), h = dlg.querySelector('#dlgT'); if (!s || s.dataset.pg || !h || h.textContent !== 'Ρυθμίσεις') return; s.dataset.pg = 1;
    h.textContent = 'Μενού';
    s.insertAdjacentHTML('beforeend', '<button class="btn" data-shr>Στείλ’ το σε φίλο</button><a class="btn pgl" href="../">Όλα τα παιχνίδια</a><button class="btn" data-pgw="1">Καθαρισμός δεδομένων</button>');
  }
  const look = () => { front(); menu(); document.querySelectorAll('[data-a=opts][aria-label=Ρυθμίσεις]').forEach(b => b.setAttribute('aria-label', 'Μενού και ρυθμίσεις')); };
  const mo = new MutationObserver(look); mo.observe(app, { childList: true, subtree: true }); mo.observe(dlg, { childList: true, subtree: true });
  dlg.addEventListener('click', e => {
    const b = e.target.closest('[data-pgw]'); if (!b) return;
    if (b.dataset.pgw === '1') { dlg.innerHTML = '<div class="sheet"><header><h2 id="dlgT">Να σβηστούν όλα;</h2></header><p>Χάνονται η παρτίδα σου και οι ρυθμίσεις. Δεν γυρίζουν πίσω.</p><button class="btn hot" data-pgw="2">Σβήσ’ τα όλα</button><button class="btn" data-a="close">Άσ’ το</button></div>'; dlg.querySelector('[data-a]').focus(); return; }
    try { Object.keys(localStorage).filter(k => k.startsWith(PRE)).forEach(k => localStorage.removeItem(k)); } catch (x) { } location.reload();
  });
})();
