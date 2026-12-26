/* Ό,τι είναι κοινό με τα άλλα παιχνίδια της σελίδας: αρχική, μενού σε κάθε οθόνη, ρυθμίσεις, καθαρισμός δεδομένων */
(function (r) {
  var SO = r.SO, G = SO.G, X = SO.Store, U = SO.UI, A = U.A, V = U.V, esc = U.esc, btn = U.btn, $ = function (q) { return document.querySelector(q); }, front = 1;
  var B3 = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 6h18M3 12h18M3 18h18" stroke="currentColor" stroke-width="3" stroke-linecap="round"/></svg>';
  var ic = G.i; G.i = function (k) { return k === 'bars' ? B3.replace('<svg ', '<svg class="ic" width="24" height="24" ') : ic.apply(G, arguments); };
  var BAR = '<a class="allg" href="../" aria-label="Άλλα παιχνίδια: Η Γειτονιά"><img src="all-games.png" alt=""></a><button class="gear" data-a="sets" aria-label="Ρυθμίσεις">' + B3 + '</button><h1 class="logoi"><img src="title.png" alt="Sold Out" width="640" height="215"></h1>';
  /* αρχική: τι είναι το παιχνίδι. Μετά ανοίγει το μενού */
  V.title = function () {
    var l = X.data.last, s = l != null && X.data.slots[l], used = X.data.slots.some(Boolean), no = X.ok ? '' : '<p class="nosv">Αυτός ο browser δεν κρατάει αποθηκεύσεις. Μπορείς να παίξεις, αλλά βγάλε αντίγραφο πριν κλείσεις.</p>';
    if (front) return '<div class="title wide">' + G.cover() + BAR + '<div class="tkt"><p class="abt">Στήνεις εταιρεία που οργανώνει συναυλίες. Ξεκινάς με 25 άτομα στο σαλόνι σου και θέλεις να φτάσεις στους πιο μεγάλους χώρους. Βρίσκεις καλλιτέχνη, κάνεις παζάρι για την αμοιβή, διαλέγεις χώρο, σκηνικό, τραγούδια και τιμή εισιτηρίου. Μετά ζεις τη βραδιά και λύνεις ό,τι στραβώσει. Αν ο κόσμος φύγει χαρούμενος, η φήμη σου ανεβαίνει και σου ανοίγουν μεγαλύτερες πόρτες. Αν πέσεις έξω, πληρώνεις εσύ τη ζημιά.</p><div class="bar"></div></div><div class="menu">' + btn('Πάμε!', 'enter', { c: 'main' }) + btn('Ρυθμίσεις', 'sets', { c: 'lt' }) + no + '</div></div>';
    return '<div class="title wide">' + G.cover() + BAR + '<div class="menu">' + (s ? btn('Συνέχεια<small>' + esc(s.company.n) + ', έτος ' + s.year + '</small>', 'load', { c: 'main', d_v: l }) + btn('Νέα παρτίδα', 'newg', { c: 'y' }) : btn('Νέα παρτίδα', 'newg', { c: 'main' })) + btn('Γρήγορη αρχή<small>χωρίς ερωτήσεις</small>', 'quick', { c: 'lt' }) + btn(used ? 'Αποθηκεύσεις' : 'Φόρτωση από αρχείο', 'go', { c: 'lt', d_v: 'slots' }) + no + '</div></div>';
  };
  A.enter = function () { front = 0; U.render(); r.scrollTo(0, 0); };
  /* κουμπί μενού όπου δεν υπάρχει η κάτω μπάρα */
  U.site = function () { var on = U.S && U.nonav[U.scr] && U.scr !== 'title' && U.scr !== 'slots'; $('#mb').innerHTML = on ? '<button class="mbt" data-a="menu" aria-label="Μενού">' + B3 + '</button>' : ''; document.body.classList.toggle('hasmb', !!on); };
  function lay(h) { U.held = 1; $('#ml').innerHTML = '<div class="ov"><div class="box" role="dialog" aria-modal="true" tabindex="-1">' + h + '</div></div>'; $('#ml .box').focus({ preventScroll: true }); }
  A.mclose = function () { U.held = 0; $('#ml').innerHTML = ''; };
  A.menu = function () { U.save(); lay('<h2>Μενού</h2><p class="x">Η παρτίδα σου σώζεται μόνη της. Θα συνεχίσεις από εδώ.</p><div class="sp"></div><div class="stack">' + btn('Συνέχισε', 'mclose', { c: 'main' }) + btn('Αρχική οθόνη', 'quit', { c: 'lt' }) + btn('Όλα τα παιχνίδια', 'games', { c: 'lt' }) + '</div>'); };
  A.quit = function () { U.save(); A.mclose(); U.close(); U.demo = 0; front = 0; U.S = null; U.go('title'); };
  A.shr = function () { r.SHR(); };
  A.games = function () { U.save(); r.location.replace('../'); };
  A.sets = function () { lay('<h2>Ρυθμίσεις</h2><div class="stack">' + btn('Αποθηκεύσεις και αντίγραφα', 'slotsm', { c: 'lt' }) + btn('Δείξε μου ξανά τις οδηγίες', 'relearnm', { c: 'lt' }) + btn('Στείλ’ το σε φίλο', 'shr', { c: 'lt' }) + btn('Άλλα παιχνίδια', 'games', { c: 'lt' }) + btn('Καθαρισμός δεδομένων', 'wipeq', { c: 'ln' }) + btn('Κλείσιμο', 'mclose', { c: 'main' }) + '</div><p class="x" style="margin-top:14px">Τις ρυθμίσεις κάθε παρτίδας, όπως δυσκολίες και αντίπαλο, τις διαλέγεις όταν την ξεκινάς και τις αλλάζεις από το «Μενού» μέσα στο παιχνίδι.</p>'); };
  A.slotsm = function () { A.mclose(); front = 0; U.go('slots'); };
  A.relearnm = function () { X.data.learned = {}; X.data.slots.forEach(function (s) { if (s) s.tips = {}; }); X.flush(); A.mclose(); U.toast('Οι οδηγίες θα ξαναεμφανιστούν.'); };
  A.wipeq = function () { lay('<h2>Να ξεκινήσεις από την αρχή;</h2><p class="x">Θα σβηστούν και οι τρεις θέσεις, οι καλλιτέχνες που έφτιαξες και οι συνταγές σου. Δεν γυρνάνε πίσω.</p><div class="sp"></div><div class="stack">' + btn('Σβήσ’ τα όλα', 'wipe', { c: 'main' }) + btn('Άσ’ το', 'mclose', { c: 'lt' }) + '</div>'); };
  A.wipe = function () { U.leave && U.leave(); U.leave = null; U.S = null; try { r.localStorage.removeItem('soldout_save_v1'); } catch (e) { } r.location.reload(); };
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && $('#ml').innerHTML) A.mclose(); });
})(typeof globalThis !== 'undefined' ? globalThis : window);
