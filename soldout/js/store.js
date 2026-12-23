/* Αποθήκευση στη συσκευή: 3 θέσεις, κλειδί soldout_save_v1 */
(function (r) {
  var SO = r.SO, E = SO.E, KEY = 'soldout_save_v1', mem = null, X = SO.Store = {};
  X.ok = true;
  X.read = function () { var t = null; try { t = r.localStorage.getItem(KEY); } catch (e) { X.ok = false; } var o = null; try { o = t ? JSON.parse(t) : null; } catch (e) { o = null; } o = o || mem || {}; o.v = o.v || 1; o.slots = o.slots || [null, null, null]; o.learned = o.learned || {}; o.artists = o.artists || {}; o.presets = o.presets || {}; o.recipes = o.recipes || {}; return o; };
  X.data = null;
  X.init = function () { X.data = X.read(); return X.data; };
  X.flush = function () { mem = X.data; try { r.localStorage.setItem(KEY, JSON.stringify(X.data)); X.ok = true; } catch (e) { X.ok = false; } };
  X.save = function (S, slot) { X.data.slots[slot] = JSON.parse(JSON.stringify(S)); X.data.last = slot; X.data.slots[slot].at = Date.now(); X.flush(); };
  X.load = function (slot) { var s = X.data.slots[slot]; return s ? E.migrate(JSON.parse(JSON.stringify(s))) : null; };
  X.del = function (slot) { X.data.slots[slot] = null; if (X.data.last === slot) X.data.last = null; X.flush(); };
  X.export = function (slot) { return JSON.stringify({ game: 'soldout', v: X.data.v, save: X.data.slots[slot] }); };
  X.import = function (txt, slot) { var o; try { o = JSON.parse(txt); } catch (e) { return 'Το αρχείο δεν διαβάζεται.'; } if (!o || o.game !== 'soldout' || !o.save || !o.save.v || !o.save.artists || !o.save.settings) return 'Δεν είναι αποθήκευση του Sold Out.'; try { E.migrate(o.save); } catch (e) { return 'Η αποθήκευση είναι χαλασμένη.'; } X.data.slots[slot] = o.save; X.data.last = slot; X.flush(); return ''; };
})(typeof globalThis !== 'undefined' ? globalThis : window);
