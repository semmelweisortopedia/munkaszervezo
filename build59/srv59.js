/* ---------- v59: Leadott jelenlét – kivétel egy hónapból, havi tutor választása, tutorok a Ma oldalon ---------- */
var SH_XOFF = 'Rezidens hónap-kivételek';
/** Az egy-egy hónapból kivett rezidensek: { 'kulcs|ÉÉÉÉ-HH': { row, by, at } }. */
function xoutAll_() {
  var sh = SpreadsheetApp.getActive().getSheetByName(SH_XOFF), out = {}; if (!sh) return out;
  rows_(sh).forEach(function (r, i) { var k = xresKey_(r[0]), m = monthKey_(r[1]); if (k && /^\d{4}-\d{2}$/.test(m)) out[k + '|' + m] = { row: i + 2, by: String(r[2] || ''), at: String(r[3] || '') }; });
  return out;
}
function ensureXout_() {
  var ss = SpreadsheetApp.getActive(), sh = ss.getSheetByName(SH_XOFF); if (sh) return sh;
  sh = ss.insertSheet(SH_XOFF);
  sh.getRange(1, 1, 1, 4).setValues([['Név', 'Hónap (ÉÉÉÉ-HH)', 'Kivette', 'Időpont']]);
  sh.getRange(2, 1, 500, 4).setNumberFormat('@'); styleHeader_(sh, 4);
  [220, 130, 200, 150].forEach(function (w, i) { sh.setColumnWidth(i + 1, w); });
  return sh;
}
/** A hónap részlege: a legtöbb napot lefedő jóváhagyott szakasz (egy beolvasásból mindenkire). */
function segUnitMap_(month) {
  var k = month.split('-'), a = new Date(+k[0], +k[1] - 1, 1), b = new Date(+k[0], +k[1], 0), D = {}, out = {};
  segAll_().forEach(function (x) {
    if (x.status !== 'jóváhagyott' || x.f > b || x.t < a) return;
    var d = (Math.min(x.t, b) - Math.max(x.f, a)) / 864e5 + 1; if (d > (D[x.key] || 0)) { D[x.key] = d; out[x.key] = x.unit; }
  });
  return out;
}
function tutIs_(name) {
  var k = xresKey_(name), R = tutRanks_();
  return !!k && Object.keys(R).some(function (u) { return R[u].some(function (t) { return xresKey_(t) === k; }); });
}
function adminXres(pw, month) {
  var r = adminXres58_(pw, month), OFF = xoutAll_(), U = segUnitMap_(r.month), T = {};
  tutAll_().forEach(function (x) { if (x.m === r.month && x.status === 'jóváhagyott') T[x.key] = x.tutor; });
  r.people.forEach(function (p) { var k = xresKey_(p.name), o = OFF[k + '|' + r.month]; p.mu = (p.req && p.req.unit) || U[k] || p.unit || ''; p.tutor = T[k] || ''; p.off = o ? { by: o.by, at: o.at } : null; });
  r.ranks = tutRanks_();
  return r;
}
function xmonthOk_(m) { m = String(m || ''); if (!/^\d{4}-(0[1-9]|1[0-2])$/.test(m)) throw new Error('Hibás hónap.'); return m; }
/** Kivétel egy hónap listájából (off = true) vagy visszatétel. A leadott igény, a részleg-beosztás és a tutor megmarad. */
function adminXresOff(pw, o) {
  var w = checkSzk_(pw); o = o || {};
  var m = xmonthOk_(o.month), X = {}; xresAll_().forEach(function (x) { X[x.key] = x; });
  var L = (o.names || []).map(function (n) { var x = X[xresKey_(n)]; if (!x) throw new Error('Nincs ilyen rezidens a listán: ' + n); return x; });
  if (!L.length) throw new Error('Jelölj ki legalább egy rezidenst.');
  var lock = LockService.getScriptLock(); lock.waitLock(30000);
  try {
    var sh = ensureXout_(), A = xoutAll_(), now = Utilities.formatDate(new Date(), Session.getScriptTimeZone(), 'yyyy-MM-dd HH:mm');
    if (o.off) {
      var add = L.filter(function (x) { return !A[x.key + '|' + m]; }).map(function (x) { return [x.name, m, w ? w.name : 'Beosztó', now]; });
      if (add.length) sh.getRange(Math.max(2, sh.getLastRow() + 1), 1, add.length, 4).setNumberFormat('@').setValues(add);
    } else segDelRows_(sh, L.map(function (x) { return A[x.key + '|' + m]; }).filter(Boolean).map(function (x) { return x.row; }));
    try { xgridOff_(m, L, !!o.off); } catch (e) { console.warn('jelenlét lap: ' + e); }
  } finally { lock.releaseLock(); }
  return adminXres(pw, m);
}
/** A „Rezidens jelenlét” lapon csak az érintett sorok rejtődnek el / jelennek meg, a lap többi része nem íródik újra. */
function xgridOff_(m, L, off) {
  var sh = SpreadsheetApp.getActive().getSheetByName('Rezidens jelenlét ' + m); if (!sh || sh.getLastRow() < 3) return;
  var K = {}; L.forEach(function (x) { K[x.key] = 1; });
  sh.getRange(3, 2, sh.getLastRow() - 2, 1).getValues().forEach(function (r, i) { if (K[xresKey_(String(r[0]).replace(/^\s*dr\.?\s*/i, ''))]) { if (off) sh.hideRows(i + 3); else sh.showRows(i + 3); } });
}
/** Havi tutor beállítása vagy törlése egy rezidensnél; csak az adott hónap sora változik. */
function adminXresTut(pw, o) {
  checkSzk_(pw); o = o || {};
  var m = xmonthOk_(o.month), p = xresFind_(o.name); if (!p || p.applicant || p.rejected) throw new Error('Nincs ilyen rezidens a listán.');
  var t = String(o.tutor || '').replace(/^\s*dr\.?\s*/i, '').trim(), R = tutRanks_(), fresh = false, unit = '';
  if (t && !Object.keys(R).some(function (u) { return R[u].indexOf(t) >= 0; })) throw new Error('Ez a tutor már nincs a tutorlistában (Beállítások). Frissítsd az oldalt.');
  var lock = LockService.getScriptLock(); lock.waitLock(30000);
  try {
    var sh = ensureTut_(), old = tutAll_().filter(function (x) { return x.key === p.key && x.m === m; }), now = Utilities.formatDate(new Date(), Session.getScriptTimeZone(), 'yyyy-MM-dd HH:mm');
    var q = xresReqAll_(m)[p.name]; unit = (q && q.unit) || segUnitMap_(m)[p.key] || p.unit || '';
    fresh = !!t && !old.some(function (x) { return x.status === 'jóváhagyott' && xresKey_(x.tutor) === xresKey_(t); });
    if (t && old.length) sh.getRange(old[0].row, 3, 1, 4).setNumberFormat('@').setValues([[unit, t, 'jóváhagyott', now]]);
    else if (t) sh.getRange(Math.max(2, sh.getLastRow() + 1), 1, 1, 6).setNumberFormat('@').setValues([[p.name, m, unit, t, 'jóváhagyott', now]]);
    segDelRows_(sh, old.slice(t ? 1 : 0).map(function (x) { return x.row; }));
  } finally { lock.releaseLock(); }
  var cm = Utilities.formatDate(new Date(), Session.getScriptTimeZone(), 'yyyy-MM').slice(0, 7);
  if (fresh && m >= cm && !xoutAll_()[p.key + '|' + m]) { try { tutNotify_({ name: p.name }, [], [{ m: m, unit: unit, tutor: t }]); } catch (e) { console.warn('tutor-értesítés: ' + e); } }
  return adminXres(pw, m);
}
