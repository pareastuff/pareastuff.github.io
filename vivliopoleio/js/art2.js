/* Εξώφυλλα των 27 βιβλίων, πρόσωπα των 13 νέων πελατών (και Νίτσα, Φανή), νέα στολίδια. Τα διαβάζει το art.js */
window.ART2 = (function () {
  'use strict';
  const G = '#2f5a47', HON = '#e2b04f', RED = '#b94e3a', BLU = '#58778a', CR = '#f7ecd4', INK = '#33251a', WL = '#a87443';
  const covers = {
    kleidi: ['#c9d3a8', '#5b2a1c', ['Το Κλειδί', 'κάτω από', 'τη Γλάστρα'], 21, `<path d="M34 104h52l-7 38H41z" fill="${RED}"/><path d="M30 94h60v12H30z" fill="#c9694f"/><path d="M60 94q-20-22-24-6 12 8 24 6 4-26 20-18 0 14-20 18" fill="#5f8a4e"/><circle cx="46" cy="154" r="6" fill="none" stroke="${HON}" stroke-width="4"/><path d="M52 154h26M72 154v7M66 154v5" stroke="${HON}" stroke-width="4"/>`],
    apogevma: ['#f0c27a', '#6a2f1f', ['Ένα Ελεύθερο', 'Απόγευμα'], 25, `<circle cx="60" cy="104" r="24" fill="#f7ecd4"/><path d="M0 124h120v44H0z" fill="#c9784f"/><path d="M52 168l6-44h4l22 44z" fill="#f3d796"/><path d="M58 142v-14M58 130l-6 7M58 130l6 6M58 142l-5 9M58 142l5 9" stroke-width="3"/><circle cx="58" cy="123" r="4" fill="${INK}"/>`],
    nani: ['#4b5f86', '#f7ecd4', ['Νανουρίσματα', 'για Μεγάλους'], 25, `<path d="M16 124h88v28H16z" fill="${RED}"/><path d="M16 104v50M104 116v38" stroke="${HON}" stroke-width="5"/><ellipse cx="36" cy="120" rx="16" ry="8" fill="#fff"/><circle cx="38" cy="112" r="9" fill="#edbd97"/><path d="M33 112h3M40 112h3" stroke-width="1.800"/><path d="M84 66a14 14 0 1 0 14 18 11 11 0 0 1-14-18z" fill="#f3d796"/><path d="M56 98h7l-7 8h7M68 84h9l-9 10h9" fill="none" stroke="#f7ecd4"/>`],
    piano: ['#d9c3a5', '#3a2d22', ['Το Ελάττωμα', 'του Πιάνου'], 25, `<path d="M10 82h100v62H10z" fill="#fff8e6"/><path d="M24.300 82v62M38.600 82v62M52.900 82v62M67.200 82v62M81.500 82v62M95.800 82v62" stroke-width="1.800"/><path d="M20 82h9v36h-9zM34 82h9v36h-9zM63 82h9v36h-9zM77 82h9v36h-9zM91 82h9v36h-9z" fill="${INK}"/><path d="M53 98h14v46H53z" fill="${RED}" opacity=".85"/>`],
    dinos: ['#f3dfa2', '#2f5a47', ['Ο Δεινόσαυρος που', 'Ήρθε για Καφέ'], 25, `<path d="M20 150q-6-40 22-46 4-26 26-26 20 2 18 20-6 8-20 6-2 12 6 22 14 6 16 26z" fill="#7fa86f"/><path d="M34 106l-6-8M28 116l-9-5M24 128l-9-2" stroke="${G}" stroke-width="5"/><path d="M74 88h.1" stroke-width="6"/><path d="M66 100q8 2 14-2" fill="none"/><path d="M84 124h18v14H84z" fill="#fff"/><path d="M102 127q8 2 0 8M90 118q-3-5 0-9M96 118q-3-5 0-9" fill="none"/>`],
    xartis: ['#bcd0cb', '#7d2f22', ['Χάρτης για', 'Καινούργιους'], 25, `<path d="M14 80l30-8 32 8 30-8v72l-30 8-32-8-30 8z" fill="${CR}"/><path d="M44 72v72M76 80v72" stroke-width="1.500"/><path d="M24 136q14-30 34-22t36-24" stroke="${RED}" stroke-dasharray="5 5" stroke-width="3" fill="none"/><path d="M88 82l10 10M98 82l-10 10" stroke="${RED}" stroke-width="4"/><path d="M22 96h12v10H22zM54 124h12v10H54z" fill="${HON}"/>`],
    domatio: ['#e8dccb', '#46636f', ['Δωμάτιο με Θέα', 'τον Τοίχο'], 25, `<path d="M0 134h120v34H0z" fill="#c8b79d"/><path d="M12 116h36v28H12zM72 116h36v28H72z" fill="#fff"/><path d="M12 128h36M72 128h36" stroke="${BLU}" stroke-width="7"/><circle cx="22" cy="110" r="8" fill="#edbd97"/><circle cx="98" cy="110" r="8" fill="#d99f7a"/><path d="M42 76h34v22H42z" fill="none" stroke-dasharray="4 4"/><path d="M50 88q8-10 16 0" fill="none"/>`],
    misi: ['#a5554a', '#fff3d6', ['Μισή Σελίδα', 'Ακόμα'], 27, `<path d="M12 90q24-12 48 0 24-12 48 0v52q-24-12-48 0-24-12-48 0z" fill="#fff8e6"/><path d="M60 90v52" /><path d="M20 98q16-6 32 0M20 108q16-6 32 0M20 118q16-6 32 0M68 98q10-4 18-4" fill="none" stroke-width="1.600"/><path d="M74 84v46l7-7 7 7V84z" fill="${HON}"/>`],
    souidia: ['#dfe8ea', '#2c4a63', ['Η Σουηδία σε', 'Δέκα Λέξεις'], 25, `<path d="M26 150l14-40 14 40zM66 150l18-52 18 52z" fill="${G}"/><path d="M44 150v-30h28v30z" fill="${RED}"/><path d="M38 122l20-18 20 18z" fill="#fff"/><path d="M53 134h10v16H53z" fill="${HON}"/><path d="M0 150h120v18H0z" fill="#fff"/><path d="M22 78h.1M50 84h.1M88 74h.1M104 92h.1M12 100h.1" stroke="#fff" stroke-width="7"/>`],
    valitsa: ['#5d6a5c', '#f3d796', ['Η Βαλίτσα που', 'Δεν Άδειασε'], 25, `<path d="M20 98h80v46H20z" fill="#a8693f"/><path d="M46 98v-12h28v12" fill="none" stroke-width="5"/><path d="M36 98v46M84 98v46" stroke="${HON}" stroke-width="5"/><path d="M52 116l16-5 4 12-16 5z" fill="${CR}"/>`],
    adelfi: ['#e6c5b0', '#5b2a1c', ['Δύο Αδελφές', 'και Ένα Παλτό'], 25, `<path d="M40 82l20-8 20 8 18 26-14 8-6-10v46H42v-46l-6 10-14-8z" fill="${BLU}"/><path d="M60 78v74" /><path d="M54 98h.1M54 128h.1" stroke="${HON}" stroke-width="8"/><path d="M54 113h.1M54 143h.1" stroke="${RED}" stroke-width="8"/>`],
    logos: ['#8c3f3f', '#fff3d6', ['Λίγα Λόγια', 'στο Ποτήρι'], 27, `<path d="M38 82h44q2 34-22 38-24-4-22-38z" fill="${CR}"/><path d="M41 96h38q-3 22-19 23-16-1-19-23z" fill="${HON}"/><path d="M60 120v24M44 146h32" stroke-width="4"/><path d="M92 78l8-8M94 90h11M26 78l-8-8M24 90H14" stroke="${HON}" stroke-width="3"/>`],
    naftis: ['#6f98a3', '#fff6df', ['Ο Ναύτης που', 'Γύρισε Αργά'], 25, `<path d="M0 138q15-8 30 0t30 0 30 0 30 0v30H0z" fill="#2c4a57"/><path d="M22 124h76l-14 20H36z" fill="${RED}"/><path d="M58 124V72M58 76l28 40H58zM54 84l-22 32h22z" fill="${CR}"/><circle cx="100" cy="76" r="9" fill="#f3d796"/>`],
    kompos: ['#e8d6ae', '#2c4a57', ['Εκατό', 'Κόμποι'], 30, `<path d="M4 98h30q34 2 34 20t-34 18-22-30h-8M116 98H86q-34 2-34 20t34 18 22-30h8" fill="none" stroke="${INK}" stroke-width="13"/><path d="M4 98h30q34 2 34 20t-34 18-22-30h-8" fill="none" stroke="${HON}" stroke-width="8"/><path d="M116 98H86q-34 2-34 20t34 18 22-30h8" fill="none" stroke="${RED}" stroke-width="8"/>`],
    eikones: ['#f7ecd4', '#93402f', ['Χωρίς', 'Λόγια'], 32, `<path d="M8 76h48v36H8z" fill="#a9c9c4"/><path d="M64 76h48v36H64z" fill="#f0c27a"/><path d="M8 120h48v36H8z" fill="#c9694f"/><path d="M64 120h48v36H64z" fill="#7fa86f"/><path d="M8 104l16-14 12 10 20-14v26H8z" fill="${G}"/><circle cx="88" cy="94" r="10" fill="#fff6df"/><path d="M20 148q12-24 24 0z" fill="${CR}"/><path d="M74 146h26v-12q-14-8-26 0z" fill="#fff"/><path d="M80 138h.1M92 140h.1" stroke-width="6"/>`],
    dynata: ['#e08e5a', '#2c2018', ['Διάβασέ το', 'Δυνατά'], 28, `<circle cx="36" cy="112" r="21" fill="#edbd97"/><path d="M15 106q4-24 24-22 16 2 18 16-20-6-42 6z" fill="#4a352c"/><path d="M42 106h.1" stroke-width="5"/><ellipse cx="51" cy="120" rx="7" ry="9" fill="#7f2f22"/><path d="M68 106q8 12 0 26M80 98q14 20 0 42M92 90q20 28 0 58" fill="none" stroke="#fff6df" stroke-width="5"/>`],
    rixa: ['#cfe3dc', '#1f4a57', ['Στα', 'Ρηχά'], 34, `<path d="M0 118q15-7 30 0t30 0 30 0 30 0v50H0z" fill="#6fa3a8"/><path d="M50 78v54M66 78v54" stroke="#edbd97" stroke-width="10"/><path d="M38 74h42l4 16H34z" fill="${RED}"/><path d="M0 134q15-6 30 0t30 0 30 0 30 0v34H0z" fill="#8fc0bf"/><path d="M20 158q12-4 22 0M74 154q12-4 22 0" stroke="#fff" fill="none"/>`],
    kapelo: ['#f6d98a', '#a03a2a', ['Το Καπέλο της', 'Θείας Ευτέρπης'], 25, `<ellipse cx="60" cy="130" rx="50" ry="14" fill="#c9694f"/><path d="M34 128q-2-44 26-44t26 44q-26 10-52 0z" fill="${RED}"/><path d="M33 120q28 10 54 0v9q-28 10-54 0z" fill="${G}"/><circle cx="78" cy="112" r="9" fill="#d8718a"/><circle cx="90" cy="104" r="8" fill="${CR}"/><circle cx="68" cy="100" r="7" fill="${HON}"/><path d="M96 98l10-14" stroke="${G}" stroke-width="4"/>`],
    zymi: ['#d8bd96', '#4a2d20', ['Η Ζύμη', 'Ξέρει'], 31, `<path d="M20 116h80q-4 34-40 34t-40-34z" fill="${BLU}"/><path d="M22 116q2-26 20-22 10-14 28-4 24-4 28 26-38 10-76 0z" fill="#fff6df"/><path d="M44 104q8 4 14 0M70 100q6 4 12 0" fill="none" stroke-width="1.800"/>`],
    vathmoi: ['#dfe2d6', '#a03a2a', ['Κάτω από', 'τη Βάση'], 29, `<path d="M26 76h60l8 70-62 6z" fill="#fff"/><path d="M36 90h40M38 100h36M40 110h26" stroke="${BLU}" stroke-width="2"/><circle cx="70" cy="130" r="15" fill="none" stroke="${RED}" stroke-width="4"/><path d="M64 122h10l-5 7q8 2 2 9-4 2-8-1" fill="none" stroke="${RED}" stroke-width="3"/>`],
    lathi: ['#93b1a6', '#fff6df', ['Εγκώμιο στα', 'Τυπογραφικά', 'Λάθη'], 21, `<path d="M20 82h80v62H20z" fill="#fff8e6"/><path d="M30 94h34M74 94h16M30 106h12M52 106h38M30 118h46M30 130h28" stroke-width="3"/><path d="M42 110q5 6 10 0M64 88l8 11M72 88l-8 11" stroke="${RED}" stroke-width="3" fill="none"/><circle cx="84" cy="126" r="9" fill="none" stroke="${RED}" stroke-width="3"/>`],
    proti: ['#7d9fb0', '#fff6df', ['Η Πρώτη Φορά', 'που Διάβασα'], 25, `<path d="M22 86h76v30H22z" fill="${HON}"/><path d="M60 116v40" stroke-width="7"/><path d="M34 107l7-13 7 13M36 103h10M56 94v13h8q6-4 0-7 5-3-1-6zM74 107V94h11" fill="none" stroke-width="3.200"/><circle cx="28" cy="140" r="8" fill="#edbd97"/><path d="M20 162q0-14 8-14t8 14z" fill="${RED}"/>`],
    skamni: ['#dcc7a0', '#2f5a47', ['Το Σκαμνί', 'της Αυλής'], 28, `<path d="M0 142h120v26H0z" fill="#c9a876"/><path d="M34 104h52v10H34z" fill="${WL}"/><path d="M40 114l-5 36M80 114l5 36M37 132h46" stroke-width="5" stroke="${WL}"/><path d="M90 150v-20h20v20z" fill="${RED}"/><path d="M100 130q-14-24 0-34 14 12 0 34" fill="#5f8a4e"/><path d="M50 104q-2-14 10-14t10 14z" fill="${BLU}"/>`],
    marmelada: ['#f1b765', '#6a1f1f', ['Μαρμελάδα', 'χωρίς Ζάχαρη'], 25, `<path d="M36 94h48q6 6 6 14v32q0 8-8 8H38q-8 0-8-8v-32q0-8 6-14z" fill="#c9502f"/><path d="M34 82h52v13H34z" fill="${CR}"/><path d="M40 112h40v20H40z" fill="#fff8e6"/><path d="M46 122h28" stroke-width="3"/><path d="M90 78l14-10M96 88l14 0" stroke-width="3"/>`],
    chioni: ['#b9cbd6', '#2c3f55', ['Το Χιόνι', 'Έπεσε Αλλού'], 27, `<path d="M0 140h120v28H0z" fill="#9c8462"/><path d="M34 142v-32h52v32z" fill="${CR}"/><path d="M26 112l34-26 34 26z" fill="#7a4f3a"/><path d="M44 120h12v12H44zM64 120h12v12H64z" fill="#f1c56f"/><path d="M76 98V80h9v24" fill="#7a4f3a"/><path d="M82 74q-6-6 2-10t0-8" fill="none" stroke="#fff"/><path d="M106 68h.1M112 84h.1M100 80h.1" stroke="#fff" stroke-width="7"/>`],
    kipos: ['#efe2bf', '#2f5a47', ['Κήπος σε', 'Κονσέρβα'], 29, `<path d="M38 104h44v44H38z" fill="${RED}"/><path d="M38 116h44v18H38z" fill="${CR}"/><circle cx="60" cy="125" r="6" fill="${RED}"/><path d="M60 104V80M60 92q-18 0-20-14 18 0 20 14M60 86q14 0 18-16-18 0-18 16" fill="#7fa86f"/>`],
    asteria: ['#26364f', '#f3d796', ['Αστέρια για', 'Αργοπορημένους'], 25, `<path d="M0 148h120v20H0z" fill="#17233a" stroke="none"/><path d="M22 90l20 14 22-10 14 20 24-6" stroke="#8fa6c4" stroke-width="1.500" fill="none"/><path d="M22 90h.1M42 104h.1M64 94h.1M78 114h.1M102 108h.1M90 76h.1M34 128h.1" stroke="#ffe9b8" stroke-width="8"/><path d="M54 148l8-22M70 148l-8-22" stroke="${WL}" stroke-width="3"/><path d="M50 128l26-12 4 8-26 12z" fill="${HON}"/>`]
  };

  /* ---------- πρόσωπα από κομμάτια ---------- */
  const F = {
    toula: { skin: '#e8b48e', coat: '#a5554a', collar: 'open', hair: 'curly', hc: '#9c5a3a', age: 1, lips: '#b3403a', ear: 1 },
    stelios: { skin: '#e6b48c', coat: '#6f8796', collar: 'round', hair: 'tuft', hc: '#4a3426', stub: 1, tired: 1 },
    despoina: { skin: '#efc5a6', coat: '#5b4a6b', collar: 'scarf', cc: '#d9c08a', hair: 'bun', hc: '#d9d3c8', age: 1, lips: '#b86a66', ear: 1 },
    ilias: { skin: '#e9b78f', coat: '#d99a3d', collar: 'zip', hair: 'tuft', hc: '#5a3b26', kid: 1, freck: 1 },
    ioanna: { skin: '#d9a27c', coat: '#4f7d85', collar: 'v', hair: 'pony', hc: '#2f231e', tired: 1, lips: '#a8574a' },
    thodoris: { skin: '#dca47c', coat: '#3f5a72', collar: 'shirt', cc: '#c9d6dc', hair: 'short', hc: '#7a7168', mous: '#6a6259' },
    klairi: { skin: '#f0c5a4', coat: '#d98f86', collar: 'v', hair: 'long', hc: '#a8622f', lips: '#c0504a', cheek: 1 },
    nikiforos: { skin: '#d59a72', coat: '#2c3f55', collar: 'shirt', cc: '#efe6d2', hair: 'cap', hc: '#e8e2d6', beard: '#e8e2d6', age: 1 },
    aris: { skin: '#c98e66', coat: '#c1583d', collar: 'zip', hair: 'curly2', hc: '#241a16' },
    marianthi: { skin: '#dda67f', coat: '#4f9296', collar: 'open', hair: 'swim', hc: '#d8718a', age: 1, lips: '#b3403a' },
    orestis: { skin: '#ebbd98', coat: '#e9e2d2', collar: 'apron', cc: '#7d9a86', hair: 'short', hc: '#6b4326', flour: 1 },
    lena: { skin: '#e8bb98', coat: '#3a3f45', collar: 'shirt', cc: '#f3efe4', hair: 'bobg', hc: '#3a2f2b', glasses: 1, lips: '#a03a3a' },
    evanthia: { skin: '#e6b591', coat: '#7a8a5a', collar: 'round', hair: 'bun', hc: '#8d857b', age: 1, lips: '#a86a5a', brow: 1 },
    nitsa: { skin: '#efc3a0', coat: '#3f7a5c', collar: 'round', cc: '#f3d796', hair: 'bun', hc: '#f1ece2', age: 1, glasses: 1, lips: '#b86a66', cheek: 1 },
    fani: { skin: '#e9bd9b', coat: '#8c5a7a', collar: 'v', hair: 'bobg', hc: '#e3ddd2', age: 1, glasses: 1, lips: '#b3403a' }
  };
  function hairBack(o) {
    if (o.hair === 'long') return `<path d="M156 206q-8-130 50-142 58 12 50 142-20 10-30-10h-40q-10 20-30 10z" fill="${o.hc}"/>`;
    if (o.hair === 'bobg') return `<path d="M156 160q-10-92 50-96 60 4 50 96-10 10-22 0h-56q-12 10-22 0z" fill="${o.hc}"/>`;
    if (o.hair === 'pony') return `<path d="M236 84q40 0 34 60-2 26-16 36 0-50-24-70z" fill="${o.hc}"/>`;
    if (o.hair === 'curly') return `<path d="M158 150q-18-10-8-28-14-16 2-32 0-24 24-26 14-16 34-8 24-8 34 10 22 6 18 28 14 16 0 32 6 20-14 26z" fill="${o.hc}"/>`;
    return '';
  }
  function hairFront(o) {
    const c = o.hc;
    switch (o.hair) {
      case 'short': return `<path d="M162 112q-6-52 44-54 50 2 44 54-8-6-10-24-34 6-60-4-12 8-18 28z" fill="${c}"/>`;
      case 'tuft': return `<path d="M161 110q-6-42 18-46-2-10 10-12 4 6 10 4 6-10 18-4 34 4 34 58-8-8-11-22-14 6-26-2-14 8-28-2-16 6-25 26z" fill="${c}"/>`;
      case 'bun': return `<circle cx="206" cy="48" r="19" fill="${c}"/><path d="M192 44q14 10 28 0" fill="none"/><path d="M162 116q-6-56 44-58 50 2 44 58-6-24-22-34-22-8-44 0-16 10-22 34z" fill="${c}"/>`;
      case 'pony': return `<path d="M162 114q-4-54 44-56 48 2 44 56-8-10-14-26-30 6-52-6-14 12-22 32z" fill="${c}"/><path d="M240 76q12-2 12 10" stroke="${RED}" stroke-width="6" fill="none"/>`;
      case 'long': return `<path d="M163 120q-4-56 43-58 47 2 43 58-10-12-16-30-10-6-22-10-26 8-48 40z" fill="${c}"/>`;
      case 'bobg': return `<path d="M162 118q-2-54 44-56 46 2 44 56-6-16-16-20-30 2-56 0-10 4-16 20z" fill="${c}"/>`;
      case 'curly': return `<path d="M164 112q-4-20 12-28 8-12 20-6 10-8 22 0 14-4 20 10 14 6 10 24-10-6-16-14-28 4-50-2-10 6-18 16z" fill="${c}"/>`;
      case 'curly2': return `<path d="M160 108q-8-10 0-20-2-14 12-18 4-14 18-12 12-10 24 0 16-4 22 10 14 4 12 20 8 10 0 20-6-10-12-14-30 6-62-2-8 6-14 16z" fill="${c}"/>`;
      case 'cap': return `<path d="M165 116q-6 14 0 26M247 116q6 14 0 26" stroke="${c}" stroke-width="7" fill="none"/><path d="M158 92q-2-34 48-36 50 2 48 36-48-12-96 0z" fill="#f3efe4"/><path d="M160 88q46-14 92 0v10q-46-12-92 0z" fill="#2c3f55"/><path d="M168 98q38-14 76 0-38 10-76 0z" fill="#1f2d3d"/><path d="M206 82h.1" stroke="${HON}" stroke-width="10"/>`;
      case 'swim': return `<path d="M160 108q-4-54 46-56 50 2 46 56-46-20-92 0z" fill="${c}"/><g stroke-width="1.500">${[[180, 74], [206, 64], [232, 74], [194, 90], [220, 90]].map(q => `<circle cx="${q[0]}" cy="${q[1]}" r="7" fill="#fff6df"/><path d="M${q[0]} ${q[1]}h.1" stroke="${HON}" stroke-width="5"/>`).join('')}</g>`;
    }
    return '';
  }
  // Αντικείμενα: πατάνε στο 0,0
  const book = (c, a) => `<path d="M-24 0v-46h44v46z" fill="${c}"/><path d="M-18 0v-46M-8-34h20M-8-26h14" ${a || ''}/>`;
  const X = {
    keys: `<circle cx="0" cy="-30" r="13" fill="none" stroke="#8d8578" stroke-width="4"/><path d="M-6-18l-10 18M0-17v18M7-18l10 16" stroke="#8d8578" stroke-width="5"/><path d="M12-22l16 14" stroke="${HON}" stroke-width="6"/>`,
    puzzle: `<path d="M-20 16v-32h40v32z" fill="#fff8e6"/><path d="M-10 16v-32M0 16v-32M10 16v-32M-20 0h40M-20-8h40M-20 8h40" stroke-width="1"/><path d="M-10-8H0V0h-10zM10 0h10v8H10z" fill="${INK}"/>`,
    coffee: `<path d="M-13 0l-4-36h34L13 0z" fill="#fff8e6"/><path d="M-16-26h32l-2 14h-28z" fill="${WL}"/><path d="M-6-44q-5-6 0-12M6-44q-5-6 0-12" fill="none" stroke="#f7ecd4" stroke-width="3"/>`,
    sack: `<path d="M-30 0q-8-44 14-52h32q22 8 14 52z" fill="${BLU}"/><path d="M-16-52q16 10 32 0" fill="none"/><path d="M-8-52q8-14 16 0" fill="none" stroke-width="4"/>`,
    bottle: `<path d="M-12 0v-34h24V0z" fill="#fff8e6"/><path d="M-12-14h24" stroke="${BLU}"/><path d="M-13-34h26v-8h-26z" fill="${BLU}"/><path d="M-6-42q0-14 6-14t6 14z" fill="${HON}"/>`,
    hand: `<path d="M-30 4q-2-26 16-30l22 6 8 20-6 4z" fill="SKIN"/><path d="M8-18l8 16M0-20l8 18" stroke-width="1.500"/>`,
    baby: `<path d="M-46 52q-8-66 46-68 54 2 46 68z" fill="#8f9f74"/><path d="M-30-14l-24-34M30-14l24-34" stroke="#8f9f74" stroke-width="12"/><circle cx="0" cy="-10" r="24" fill="#f3cba9"/><path d="M-25-12q2-26 25-26t25 26q-25-10-50 0z" fill="${HON}"/><circle cx="0" cy="-40" r="6" fill="${CR}"/>BABY`,
    metro: `<path d="M-20 0l12-58h16l12 58z" fill="${WL}"/><path d="M-12-10l7-42h10l7 42z" fill="${CR}"/><path d="M0-8l9-42" stroke-width="2.600"/><path d="M4-34h7v7H4z" fill="${RED}"/>`,
    hbox: `<path d="M-22 0v-26h44V0z" fill="#fff"/><path d="M-22-18h44" stroke="${BLU}" stroke-width="4"/><path d="M-4-8q0-6 5-6t4 6q-4 0-4 4" fill="none"/>`,
    score: `<path d="M-30 0l4-44 52 4-4 42z" fill="#fff8e6"/><path d="M-22-34l42 3M-23-27l42 3M-24-14l42 3M-25-7l42 3" stroke-width="1.200"/><path d="M-10-28h.1M4-30h.1M-14-10h.1M8-8h.1" stroke-width="6"/>`,
    bag: `<path d="M-28 0v-44q0-14 28-14t28 14V0z" fill="${RED}"/><path d="M-18 0v-24h36V0z" fill="#d06a50"/><path d="M-10-58q10-12 20 0" fill="none" stroke-width="4"/><path d="M22-46q18-4 20 12 2 10-6 12" fill="none" stroke="#7fa86f" stroke-width="8"/>`,
    map: `<path d="M-34 2l6-32 60 2 4 32z" fill="#fff8e6"/><path d="M-20-20h22v16h-22zM10-22q14 4 12 18" fill="none" stroke="${BLU}"/><path d="M14-12l8 8M22-12l-8 8" stroke="${RED}" stroke-width="3"/>`,
    thermos: `<path d="M-13 0v-52h26V0z" fill="${G}"/><path d="M-13-52h26l-3-14h-20z" fill="#c9c2b4"/><path d="M-13-34h26v18h-26z" fill="#fff8e6"/><path d="M-8-28h16M-8-22h12" stroke-width="1.400"/>`,
    oldbook: book('#9c6a48', `stroke="${HON}"`) + `<path d="M-2-46v-9h8v9" fill="${CR}"/>`,
    glasses: `<circle cx="-10" cy="0" r="9" fill="#fff" fill-opacity=".5"/><circle cx="12" cy="0" r="9" fill="#fff" fill-opacity=".5"/><path d="M-1 0h4M-19-2l-7-6" fill="none"/>`,
    parcel: `<path d="M-32 0v-44h64V0z" fill="#c9a06a"/><path d="M0 0v-44M-32-22h64" stroke="${RED}" stroke-width="3"/><path d="M-26-40h20v13h-20z" fill="#fff8e6"/>`,
    note: `<path d="M-16 13v-26h32v26z" fill="#fff8e6"/><path d="M-10-5h20M-10 3h12" stroke-width="1.600"/>`,
    card: `<path d="M-30 0l3-36 56 3-3 36z" fill="#fff8e6"/><path d="M-27-36l28 21 28-18" fill="none"/>`,
    wallet: `<path d="M-28 0v-36h56V0z" fill="#8f7a5a"/><path d="M28-24H10v12h18" fill="#a98f69"/>`,
    shoebox: `<path d="M-36 0v-34h72V0z" fill="#d6b98c"/><path d="M-40-34h80v-12h-80z" fill="#c4a272"/><path d="M-16-46l4-14 18 4-2 10z" fill="#fff"/>`,
    dress: `<path d="M-32 4l10-86h40l12 86z" fill="#e6e2d8" fill-opacity=".9"/><path d="M-2-82q0-14 8-12" fill="none" stroke-width="3"/><path d="M-20 4l8-50h22l8 50z" fill="#6fa37f"/>`,
    ear: `<path d="M0 0h.1" stroke="${HON}" stroke-width="11"/>`,
    paper71: `<path d="M-28 0v-46h56V0z" fill="#e4d9bd"/><path d="M-22-38h44M-22-31h20M6-31h16M-22-24h20M6-24h16M-22-17h20M-22-10h44" stroke-width="1.300"/><path d="M0 0v-46M-28-22h56" stroke="${WL}" stroke-width="2.600"/>`,
    poems: book('#7d9fb0', `stroke="#fff6df"`),
    rope: `<path d="M-30-2c14 2 16-24 28-24s12 20-1 20-12-20-1-20 14 24 32 22" fill="none" stroke="${WL}" stroke-width="6"/>`,
    postc: `<path d="M-30 0l3-38 58 4-3 38z" fill="#6fa3a8"/><path d="M-28-12q14-8 28-2t29 0l-2 16-57-4z" fill="#2c4a57"/><path d="M-8-16l10-12v14z" fill="#fff"/>`,
    tie: `<path d="M-6-34h12l5 36-11 14-11-14z" fill="${RED}"/>`,
    helmet: `<path d="M-34 0q-6-50 34-52 40 2 34 52z" fill="${HON}"/><path d="M-30-8q2-24 30-24t30 24z" fill="#46636f"/><path d="M-16-42h.1M8-44h.1" stroke="${RED}" stroke-width="9"/>`,
    phone: `<path d="M-13 0v-44h26V0z" fill="#2c3f49"/><path d="M-9-6v-32H9v32z" fill="#a9c9c4"/>`,
    form: `<path d="M-30 2l4-46 52 3-3 45z" fill="#fff"/><path d="M-20-36h16" stroke="${RED}" stroke-width="4"/><path d="M-20-26h38M-21-18h38M-22-10h38" stroke-width="1.300"/>`,
    ruler: `<path d="M-6 18v-44h12v44z" fill="${HON}"/><path d="M-6-18h5M-6-10h5M-6-2h5M-6 6h5" stroke-width="1.500"/>`,
    bike: `<circle cx="-24" cy="-22" r="20" fill="none" stroke-width="4"/><circle cx="30" cy="-22" r="20" fill="none" stroke-width="4"/><path d="M-24-22l16-28h26l12 28M-8-50l10 28h-26M18-50L2-22M14-60h12M-14-54h14" fill="none" stroke="${RED}" stroke-width="5"/>`,
    ring: `<circle cx="0" cy="-26" r="22" fill="none" stroke="#f3d24f" stroke-width="15"/><path d="M-20-38h.1M18-40h.1M20-14h.1M-18-12h.1" stroke="#e2803a" stroke-width="7"/>`,
    towel: `<path d="M-36 0q-4-20 8-26h56q12 6 8 26z" fill="#e6efe8"/><path d="M-32-8h64M-32-16h64" stroke="#4f9296" stroke-width="4"/>`,
    flat: `<path d="M-34 0q-2-14 20-16 30 2 48-2 8 14-6 18z" fill="#f3d24f"/><path d="M-10-8h.1M14-10h.1" stroke="#e2803a" stroke-width="7"/>`,
    loaf: `<path d="M-38 0q-6-34 20-38 36-6 54 8 8 14 0 30z" fill="#c98a4a"/><path d="M-18-34l10 14M0-38l10 15M18-34l8 13" stroke="#f3dcae" stroke-width="4"/>`,
    jar: `<path d="M-18 0v-36h36V0z" fill="#efe2c8"/><path d="M-20-36h40v-10h-40z" fill="${WL}"/><path d="M-8-10h.1M4-20h.1M8-8h.1M-6-24h.1" stroke="#fff" stroke-width="6"/>`,
    phoneb: `<path d="M-26 0v-14h54v14z" fill="#2c3f49"/><path d="M-10-8h22" stroke="#a9c9c4"/>`,
    sheet: `<path d="M-28 2l3-42 50 2-2 42z" fill="#fff"/><circle cx="6" cy="-14" r="11" fill="none" stroke="${WL}" stroke-width="3"/><path d="M-20-32h32M-20-25h14" stroke-width="1.600"/>`,
    pile: `<path d="M-34 0v-12h66V0zM-30-12v-13h64v13zM-34-25v-12h64v12z" fill="#fff8e6"/><path d="M0 0v-37" stroke="${RED}" stroke-width="4"/>`,
    pencil: `<path d="M-4 18v-34l4-10 4 10v34z" fill="#d0342c"/>`,
    ledger: `<path d="M-30 2l3-46 56 3-3 45z" fill="#fff"/><path d="M-22-36h42M-22-28h42M-23-12h42M-23-5h42" stroke-width="1.300"/><ellipse cx="-2" cy="-20" rx="24" ry="6" fill="none" stroke="${RED}" stroke-width="3"/>`,
    pbox: `<path d="M-36 0v-40h72V0z" fill="#c9a06a"/><path d="M-36-22h72" stroke="${G}" stroke-width="5"/><path d="M-14-22q-8-12 0-14t10 14M-4-22q4-16 12-12t-6 12" fill="none" stroke="${G}" stroke-width="3"/>`,
    stick: `<path d="M0 0v-84q0-14-14-14t-14 12" fill="none" stroke="${INK}" stroke-width="11"/><path d="M0 0v-84q0-14-14-14t-14 12" fill="none" stroke="#a8693f" stroke-width="7"/>`,
    jam: `<path d="M-17 0v-34h34V0z" fill="#c9502f"/><path d="M-19-34h38v-11h-38z" fill="${CR}"/><path d="M-12-10h24v-14h-24z" fill="#fff8e6"/><path d="M-8-17h16" stroke-width="2"/>`,
    suitc: `<path d="M-38 0v-46h76V0z" fill="#8f5a36"/><path d="M-14-46v-10h28v10" fill="none" stroke-width="5"/><path d="M-22 0v-46M22 0v-46" stroke="${HON}" stroke-width="4"/>`,
    sock: `<path d="M-8-16h14v18l12 8q0 10-10 8l-16-8z" fill="${RED}"/><path d="M-8-10h14" stroke="${CR}" stroke-width="3"/>`,
    bun2: `<circle cx="-7" cy="0" r="12" fill="none" stroke="#7a4a22" stroke-width="8"/><circle cx="9" cy="3" r="12" fill="none" stroke="#8f5a2c" stroke-width="8"/>`,
    whistle: `<path d="M-10 0h22v-9h-14a9 9 0 1 0-8 9z" fill="${HON}"/>`
  };
  // Τι κρατάει ο καθένας σε κάθε επίσκεψη: [αριστερά, δεξιά, στήθος]
  const H = {
    toula: [[0, 'keys', 'puzzle'], ['coffee', 0, 'puzzle'], [0, 'sack', 0]], stelios: [['bottle', 0, 'baby'], ['hand', 0, 'baby+sock'], [0, 0, 'babyawake']],
    despoina: [['hand', 'metro', 0], ['score', 'hbox', 0], [0, 'metro', 0]], ilias: [['map', 'bag', 0], ['map', 'bag', 'bun2'], ['map', 0, 'whistle']],
    ioanna: [['thermos', 'oldbook', 0], ['thermos', 'oldbook', 'glasses'], [0, 'oldbook', 0]], thodoris: [[0, 'parcel', 'note'], ['note2', 'parcel', 0], [0, 'shoebox', 0]],
    klairi: [['card', 'shoebox', 0], ['form', 'dress', 'ear'], ['hand', 0, 0]], nikiforos: [['rope', 'paper71', 0], ['postc', 'poems', 'tie'], [0, 'poems', 0]],
    aris: [['phone', 'helmet', 0], ['form', 'helmet', 'ruler'], [0, 'bike', 0]], marianthi: [[0, 'ring', 0], ['hand', 'towel', 0], [0, 'flat', 0]],
    orestis: [['hand', 'phoneb', 0], ['sheet', 'loaf', 0], [0, 'jar', 0]], lena: [[0, 'pile', 'pencil'], ['hand', 'ledger', 0], [0, 'pbox', 0]],
    evanthia: [['jam', 'stick', 0], ['jam', 'suitc', 0], [0, 0, 0]], nitsa: [[0, 0, 0]], fani: [[0, 'poems', 0]]
  };
  const at = (k, x, y, o) => k ? `<g transform="translate(${x} ${y})">${(X[k] || '').replace('SKIN', o.skin)}</g>` : '';
  function fig(w, vis) { // vis 9: στη βραδιά, χωρίς πράγματα στα χέρια
    const o = F[w], h = vis === 9 ? [0, 0, w === 'stelios' ? 'babyawake' : 0] : (H[w] || [])[vis] || [0, 0, 0], cc = o.cc || CR;
    const collar = { open: `<path d="M176 184l30 34 30-34-12-6h-36z" fill="${o.skin}"/><path d="M174 182l-6 26 32 12M238 182l6 26-32 12" fill="none"/>`, v: `<path d="M182 182l24 40 24-40z" fill="${o.skin}"/><path d="M180 180l26 44 26-44" fill="none" stroke-width="4"/>`, round: `<path d="M178 184q28 26 56 0" fill="none" stroke-width="7" stroke="${INK}"/><path d="M178 184q28 26 56 0" fill="none" stroke-width="3.500" stroke="${cc}"/><path d="M206 206v88" fill="none"/>`, shirt: `<path d="M180 180l26 30 26-30 6 20-22 18h-20l-22-18z" fill="${cc}"/><path d="M206 212v82" fill="none"/>`, zip: `<path d="M178 180q28 18 56 0l4 20q-32 18-64 0z" fill="${o.coat}"/><path d="M206 196v98" fill="none" stroke="${CR}" stroke-width="3" stroke-dasharray="4 3"/>`, scarf: `<path d="M172 180q34 24 68 0l4 18q-36 26-76 0z" fill="${cc}"/><path d="M190 204l-6 54 20 4 4-54z" fill="${cc}"/>`, apron: `<path d="M180 184q26 20 52 0" fill="none"/><path d="M172 294v-74h68v74z" fill="${cc}"/><path d="M174 220l-2-38M238 220l2-38" stroke="${cc}" stroke-width="7"/>` }[o.collar];
    const eyes = o.tired ? '<path d="M181 126q7 4 13 0M217 126q7 4 13 0" fill="none" stroke-width="1.600"/><path d="M180 116q8-4 15 0M216 116q8-4 15 0" fill="none"/>' : '';
    const g = `${hairBack(o)}<path d="M118 294q-4-92 34-108 54-20 108 0 38 16 34 108z" fill="${o.coat}"/><path d="M150 236q-6 26-4 58M262 236q6 26 4 58" fill="none"/>
<path d="M188 158h36v30q-18 16-36 0z" fill="${o.skin}"/><path d="M188 170q18 14 36 0v8q-18 12-36 0z" fill="#5a2a14" opacity=".18" stroke="none"/>${collar}
<path d="M164 112q0-46 42-46t42 46q0 58-42 64-42-6-42-64z" fill="${o.skin}"/>${['long', 'bobg', 'curly'].includes(o.hair) ? '' : `<path d="M164 114q-11-6-11 8t13 13M248 114q11-6 11 8t-13 13" fill="${o.skin}"/>`}
${o.beard ? `<path d="M164 126q8 16 22 18 20-8 40 0 14-2 22-18 2 60-42 66-44-6-42-66z" fill="${o.beard}"/>` : ''}${hairFront(o)}
${o.cheek || o.kid ? '<path d="M180 140h.1M232 140h.1" stroke="#dd8d76" stroke-width="13" stroke-linecap="round" opacity=".55"/>' : ''}${o.freck ? '<path d="M190 138h.1M196 141h.1M220 138h.1M226 141h.1" stroke="#a8693f" stroke-width="3"/>' : ''}
<path d="M179 ${o.brow ? '108q8-1 16 5' : '110q8-6 16-1'}M217 ${o.brow ? '113q8-6 16-5' : '109q8-5 16 1'}" fill="none" stroke="${['#f1ece2', '#e8e2d6', '#d9d3c8', '#e3ddd2'].includes(o.hc) ? '#a39a8c' : o.hair === 'swim' ? '#6b5a4a' : o.hc}" stroke-width="3.500"/>${eyes}<path d="M188 122h.1M224 122h.1" stroke-width="6" stroke-linecap="round"/>
<path d="M207 124q-6 13 3 16" fill="none"/>${o.glasses ? '<circle cx="188" cy="122" r="13" fill="#fff" fill-opacity=".25"/><circle cx="224" cy="122" r="13" fill="#fff" fill-opacity=".25"/><path d="M201 121q5-4 10 0" fill="none"/>' : ''}
${o.age ? '<path d="M174 130l-5 3M238 130l5 3M186 146q-4 5-2 10M227 146q4 5 2 10" fill="none" stroke-width="1.300"/>' : ''}${o.stub ? '<path d="M178 148q8 20 28 22 20-2 28-22" fill="none" stroke="#4a3426" stroke-width="9" opacity=".22"/>' : ''}
${o.mous ? `<path d="M184 148q10-10 22-3 12-7 22 3-12 7-22 2-10 5-22-2z" fill="${o.mous}"/><path d="M200 158q6 3 13 0" fill="none"/>` : o.lips ? `<path d="M196 153q10 9 21-1-10 2-21 1z" fill="${o.lips}" stroke-width="1.500"/>` : `<path d="M196 ${o.tired && vis === 0 ? 156 : 153}q10 ${o.tired && vis === 0 ? 2 : 8} 20-1" fill="none"/>`}
${o.ear ? `<path d="M156 142h.1M256 142h.1" stroke="${HON}" stroke-width="8" stroke-linecap="round"/>` : ''}${o.flour ? '<path d="M176 106h.1M234 146h.1M150 220h.1M250 252h.1M186 250h.1" stroke="#fff" stroke-width="11" stroke-linecap="round" opacity=".85"/>' : ''}`;
    const c = h[2] || '', baby = c.startsWith('baby') ? X.baby.replace('BABY', c === 'babyawake' ? '<path d="M-9-10h.1M9-10h.1" stroke-width="5"/><path d="M-5 0q5 5 10 0" fill="none"/>' : '<path d="M-13-9q4 4 8 0M5-9q4 4 8 0" fill="none"/><circle cx="0" cy="3" r="3" fill="#7f2f22"/>') : '';
    const chest = baby ? `<g transform="translate(206 238)">${baby}</g>${c.includes('sock') ? at('sock', 254, 200, o) : ''}` : c === 'ear' ? '<path d="M256 142h.1" stroke="#e2b04f" stroke-width="10" stroke-linecap="round"/>' : c === 'tie' ? at(c, 206, 238, o) : at(c, 252, 246, o);
    const props = chest + at(h[0] === 'note2' ? 'form' : h[0], 156, 290, o) + at(h[1], 300, 290, o);
    return o.kid ? `<g transform="translate(205 290) scale(.8) translate(-205 -290)">${g}</g>${at(c, 238, 262, o)}${at(h[0], 156, 290, o)}${at(h[1], 300, 290, o)}` : g + props;
  }
  function spot(w, vis, k) { // πού μπαίνει ο κύκλος
    const kid = F[w].kid, c = ((H[w] || [])[vis] || [])[2] || '';
    if (k === 'eyes') return kid ? [220, 156] : [224, 122];
    if (k === 'L') return [154, 268];
    if (k === 'R') return [300, 262];
    if (w === 'marianthi') return [206, 74];
    if (c === 'tie') return [206, 232];
    if (w === 'klairi') return [256, 144];
    if (c.includes('sock')) return [258, 202];
    if (c.startsWith('baby')) return [206, 228];
    return kid ? [238, 262] : [252, 244];
  }

  const S = (b, w) => `<g filter="url(#pc)" stroke="${INK}" stroke-width="2" stroke-linejoin="round" stroke-linecap="round">${b}</g>`;
  const decor = {
    fotakia: S(`<path d="M30 60q40 40 82 12t82 0 82 0 86-10" fill="none" stroke="${G}" stroke-width="3"/>${[[50, 76], [78, 86], [108, 78], [138, 66], [166, 70], [196, 74], [226, 64], [256, 68], [286, 76], [316, 68], [344, 64]].map((p, i) => `<circle cx="${p[0]}" cy="${p[1]}" r="15" fill="#ffd98a" stroke="none" opacity=".35"/><path d="M${p[0] - 5} ${p[1]}h10l-2 11h-6z" fill="${['#ffd98a', '#e2803a', '#fff6df'][i % 3]}"/>`).join('')}`),
    xionobala: S(`<path d="M272 262l8-22h48l8 22z" fill="${RED}"/><circle cx="304" cy="208" r="36" fill="#dfeaf0"/><path d="M273 224q31-10 62 0-8 20-31 20t-31-20z" fill="#fff"/><path d="M292 224v-20h22v20z" fill="${CR}"/><path d="M286 206l17-15 17 15z" fill="${G}"/><path d="M284 188h.1M318 184h.1M326 204h.1M300 180h.1M280 206h.1" stroke="#fff" stroke-width="5"/>`),
    aetos: S(`<path d="M302 92l40 34-24 58-54-20 2-50z" fill="${RED}"/><path d="M302 92l16 92M264 164l78-38M266 114l52 70" stroke="${CR}"/><path d="M302 92l40 34-31 14z" fill="${HON}"/><path d="M290 176q-26 20-4 36t-8 34" fill="none"/><path d="M276 200l-10-6v12zM276 200l10-6v12zM290 224l-10-6v12zM290 224l10-6v12z" fill="${BLU}"/>`),
    kochylia: S(`<path d="M290 262q-34-10-26-36 14-30 34-30t34 30q8 26-26 36z" fill="#f0c9a4"/><path d="M298 260v-62M288 258l-14-50M308 258l14-50M280 252l-14-28M316 252l14-28" fill="none"/><path d="M70 262q-16-20 4-32 22-8 30 10 4 14-10 18-10 0-8-10" fill="${CR}"/><path d="M112 262l6-12 6 12zM336 262q6-14 16 0z" fill="#c9694f"/>`),
    anemistiras: S(`<path d="M304 262v-34" stroke="#46636f" stroke-width="8"/><path d="M276 262q28-14 56 0z" fill="#46636f"/><circle cx="304" cy="184" r="44" fill="#dfe8e4" fill-opacity=".7"/><g fill="#8fb0b5"><path d="M304 184q-30-10-22-32 20-4 22 32zM304 184q24-22 38-4-4 20-38 4zM304 184q8 32-14 34-14-14 14-34z"/></g><circle cx="304" cy="184" r="7" fill="${RED}"/><circle cx="304" cy="184" r="36" fill="none" stroke-width="1.300"/><circle cx="304" cy="184" r="24" fill="none" stroke-width="1.300"/>`)
  };
  return { covers, fig, spot, decor, has: w => !!F[w] };
})();
