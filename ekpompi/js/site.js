/* Ό,τι δένει το παιχνίδι με το pareastuff.gr: περιγραφή, εικονίδιο για όλα τα παιχνίδια, μοίρασμα, καθαρισμός.
   Δεν αγγίζει το game.js. Κοιτάει πότε βγαίνει η αρχική ή οι ρυθμίσεις και προσθέτει τα κομμάτια του. */
(function () {
  'use strict';
  const PRE = 'ekpompi:', app = document.getElementById('app'), dlg = document.getElementById('dlg');
  const ABT = 'Κάνεις εκπομπή στο ραδιόφωνο, από τις 2 ως τις 5 το πρωί. Ανάβουν τρεις γραμμές και σηκώνεις μόνο μία. Στην άλλη άκρη είναι άνθρωποι που δεν κοιμούνται: ένας φούρναρης, μια νοσοκόμα, κάποιος που κρύβει έναν κόκορα. Τους λες την αλήθεια, κάνεις ένα αστείο ή δεν μιλάς καθόλου, και μετά βάζεις τραγούδι. Μερικοί ζουν την ίδια ιστορία χωρίς να το ξέρουν, και μπορείς να τους ενώσεις. Και κάθε νύχτα, στις 4:44, κάποιος παίρνει και δεν μιλάει.';
  const css = document.createElement('style');
  css.textContent = '@media(min-width:760px){body{background:radial-gradient(60vw 70vh at 50% 100%,#3a1f5e 0,transparent 70%),radial-gradient(40vw 50vh at 82% 12%,#1d4a5a 0,transparent 70%),#0d081b}#app{box-shadow:0 0 0 4px #2c1e4e,0 0 80px rgba(255,95,165,.22)}}.title .allg{position:absolute;left:14px;top:calc(14px + env(safe-area-inset-top));z-index:3;width:50px;height:50px;border:3px solid #0d081b;border-radius:15px;overflow:hidden;box-shadow:0 0 14px rgba(255,95,165,.5)}.title .allg img{width:100%;height:100%;display:block}.pgl{display:flex;align-items:center;justify-content:center;color:inherit;text-decoration:none}.title .foot .abt.mrO{max-height:38dvh;overflow-y:auto}';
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
    if (b.dataset.pgw === '1') { dlg.innerHTML = '<div class="sheet"><header><h2 id="dlgT">Να σβηστούν όλα;</h2></header><p>Χάνονται η παρτίδα σου, οι νύχτες που μπορείς να ξαναπαίξεις και τα τέλη που βρήκες. Δεν γυρίζουν πίσω.</p><button class="btn hot" data-pgw="2">Σβήσ’ τα όλα</button><button class="btn" data-a="close">Άσ’ το</button></div>'; dlg.querySelector('[data-a]').focus(); return; }
    try { Object.keys(localStorage).filter(k => k.startsWith(PRE)).forEach(k => localStorage.removeItem(k)); } catch (x) { } location.reload();
  });
})();
