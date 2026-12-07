/* Math Portal server. Paste into Extensions > Apps Script of your Google Sheet. See ADMIN-SETUP.md.
   Sheet tabs: "Roster" (you import it) and "Events" (created automatically). */
var EV = 'Events', RO = 'Roster', DAYS = 30, MAXFAIL = 5;

function ss_() { return SpreadsheetApp.getActiveSpreadsheet(); }
function out_(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }
function t_(v, n) { return String(v == null ? '' : v).slice(0, n); }
function hex_(a) { return a.map(function (b) { return ('0' + (b & 255).toString(16)).slice(-2); }).join(''); }
function nz_(s) { return String(s).toLowerCase().replace(/[^a-z]/g, ''); }
function show_(name) { var p = String(name).split(','); return ((p[1] || '').trim() + ' ' + p[0].trim()).trim(); }

function events_() {
  var s = ss_().getSheetByName(EV);
  if (!s) {
    s = ss_().insertSheet(EV);
    s.appendRow(['Time', 'ID', 'Name', 'Class', 'Type', 'Topic', 'Data']);
    s.getRange('B:G').setNumberFormat('@'); // plain text blocks formula injection
  }
  return s;
}
function roster_() {
  var s = ss_().getSheetByName(RO);
  if (!s) return null;
  if (!s.getRange(1, 5).getValue()) {
    s.getRange(1, 5, 1, 3).setValues([['Salt', 'PinHash', 'PinSetAt']]);
    s.getRange('E:G').setNumberFormat('@');
  }
  return s;
}
function find_(id) { // 0 = no Roster sheet, null = not found
  var s = roster_();
  if (!s) return 0;
  var v = s.getDataRange().getValues();
  for (var i = 1; i < v.length; i++) {
    if (String(v[i][0]).trim() === id) {
      return { row: i + 1, id: id, name: String(v[i][1]), grade: String(v[i][2]), cls: String(v[i][3]), salt: String(v[i][4] || ''), hash: String(v[i][5] || '') };
    }
  }
  return null;
}
function hash_(salt, pin) { return hex_(Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, salt + ':' + pin)); }
function secret_() {
  var p = PropertiesService.getScriptProperties(), s = p.getProperty('TOKEN_SECRET');
  if (!s) { s = Utilities.getUuid() + Utilities.getUuid(); p.setProperty('TOKEN_SECRET', s); }
  return s;
}
function sig_(m) { return hex_(Utilities.computeHmacSha256Signature(m, secret_())); }
function mk_(st) { var ts = Date.now(); return ts + '.' + sig_(st.id + '|' + ts + '|' + st.salt); }
function tokOk_(st, tok) {
  var p = String(tok || '').split('.');
  if (p.length !== 2) return false;
  var ts = +p[0];
  if (!ts || Date.now() - ts > DAYS * 864e5) return false;
  return sig_(st.id + '|' + ts + '|' + st.salt) === p[1];
}
function sess_(st) { return { ok: true, id: st.id, name: show_(st.name), grade: st.grade, cls: st.cls, token: mk_(st) }; }

function locked_(id) { var c = CacheService.getScriptCache().get('f_' + id); return !!c && +c >= MAXFAIL; }
function fail_(id) {
  var c = CacheService.getScriptCache(), n = (+c.get('f_' + id) || 0) + 1;
  c.put('f_' + id, String(n), 900);
  Utilities.sleep(700);
}
function clearFail_(id) { CacheService.getScriptCache().remove('f_' + id); }
function weak_(pin) { return /^(\d)\1{5}$/.test(pin) || ['123456', '654321', '012345', '123123', '112233'].indexOf(pin) > -1; }
function sur_(name, typed) {
  var sn = String(name).split(',')[0], t = nz_(typed);
  if (t.length < 3) return false;
  if (t === nz_(sn)) return true;
  return sn.split(/[\s\-]+/).some(function (w) { return nz_(w) === t; });
}
function adminOk_(pw) {
  var p = PropertiesService.getScriptProperties().getProperty('ADMIN_PASSWORD');
  if (p && pw === p) return true;
  Utilities.sleep(1000);
  return false;
}

function login_(id, pin) {
  if (!/^\d{3,8}$/.test(id) || !/^\d{6}$/.test(pin)) return { ok: false, error: 'denied' };
  if (locked_(id)) return { ok: false, error: 'locked' };
  var st = find_(id);
  if (st === 0) return { ok: false, error: 'noroster' };
  if (!st || !st.hash || hash_(st.salt, pin) !== st.hash) { fail_(id); return { ok: false, error: 'denied' }; }
  clearFail_(id);
  return sess_(st);
}
function setup_(id, sur, pin) {
  if (!/^\d{3,8}$/.test(id)) return { ok: false, error: 'nosetup' };
  if (!/^\d{6}$/.test(pin)) return { ok: false, error: 'badpin' };
  if (weak_(pin)) return { ok: false, error: 'weak' };
  if (locked_(id)) return { ok: false, error: 'locked' };
  var lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    var st = find_(id);
    if (st === 0) return { ok: false, error: 'noroster' };
    if (!st || st.hash || !sur_(st.name, sur)) { fail_(id); return { ok: false, error: 'nosetup' }; }
    var salt = Utilities.getUuid();
    roster_().getRange(st.row, 5, 1, 3).setValues([[salt, hash_(salt, pin), new Date().toISOString()]]);
    st.salt = salt;
    clearFail_(id);
    return sess_(st);
  } finally { lock.releaseLock(); }
}
function log_(id, b) {
  var st = /^\d{3,8}$/.test(id) ? find_(id) : null;
  if (st === 0) return { ok: false, error: 'noroster' };
  if (!st || !st.hash || !tokOk_(st, b.tok)) return { ok: false, error: 'session' };
  events_().appendRow([new Date(), st.id, show_(st.name), st.cls, t_(b.type, 20), t_(b.topic, 40), t_(JSON.stringify(b.data || {}), 2000)]);
  return { ok: true };
}
function list_(b) {
  if (!adminOk_(b.pw)) return { ok: false, error: 'denied' };
  var r = roster_();
  if (!r) return { ok: false, error: 'noroster' };
  var ro = r.getDataRange().getValues().slice(1).filter(function (x) { return String(x[0]).trim(); })
    .map(function (x) { return { id: String(x[0]).trim(), n: show_(x[1]), g: String(x[2]), c: String(x[3]), pin: !!x[5] }; });
  var s = events_(), last = s.getLastRow(), ev = [];
  if (last > 1) {
    var st = Math.max(2, last - 7999);
    ev = s.getRange(st, 1, last - st + 1, 7).getValues().map(function (x) { return { t: new Date(x[0]).toISOString(), i: String(x[1]), n: x[2], c: x[3], y: x[4], p: x[5], d: x[6] }; });
  }
  return { ok: true, roster: ro, rows: ev };
}
function reset_(id, b) {
  if (!adminOk_(b.pw)) return { ok: false, error: 'denied' };
  var lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    var st = find_(id);
    if (!st) return { ok: false, error: 'unknown' };
    roster_().getRange(st.row, 5, 1, 3).setValues([['', '', '']]);
    clearFail_(id);
    return { ok: true };
  } finally { lock.releaseLock(); }
}

function doGet() { return out_({ ok: true, msg: 'Math portal server is running' }); }
function doPost(e) {
  var b;
  try { b = JSON.parse(e.postData.contents); } catch (x) { return out_({ ok: false }); }
  var id = String(b.id || '').trim();
  switch (b.action) {
    case 'login': return out_(login_(id, String(b.pin || '')));
    case 'setup': return out_(setup_(id, String(b.surname || ''), String(b.pin || '')));
    case 'log': return out_(log_(id, b));
    case 'list': return out_(list_(b));
    case 'reset': return out_(reset_(id, b));
  }
  return out_({ ok: false });
}
