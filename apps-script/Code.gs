/* Paste into Extensions > Apps Script of your Google Sheet. See ADMIN-SETUP.md. */
var SHEET = 'Events';
function sheet_() {
  var ss = SpreadsheetApp.getActiveSpreadsheet(), s = ss.getSheetByName(SHEET);
  if (!s) {
    s = ss.insertSheet(SHEET);
    s.appendRow(['Time', 'Name', 'Grade', 'Type', 'Topic', 'Data']);
    s.getRange('B:F').setNumberFormat('@'); // plain text: blocks formula injection
  }
  return s;
}
function out_(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }
function t_(v, n) { return String(v == null ? '' : v).slice(0, n); }
function doGet() { return out_({ ok: true, msg: 'Math portal tracker is running' }); }
function doPost(e) {
  var b;
  try { b = JSON.parse(e.postData.contents); } catch (x) { return out_({ ok: false }); }
  if (b.action === 'log') {
    if (!b.name || String(b.name).length > 80) return out_({ ok: false });
    sheet_().appendRow([new Date(), t_(b.name, 80), t_(b.grade, 2), t_(b.type, 20), t_(b.topic, 40), t_(JSON.stringify(b.data || {}), 2000)]);
    return out_({ ok: true });
  }
  if (b.action === 'list') {
    var pw = PropertiesService.getScriptProperties().getProperty('ADMIN_PASSWORD');
    if (!pw || b.pw !== pw) { Utilities.sleep(1000); return out_({ ok: false, error: 'denied' }); }
    var s = sheet_(), last = s.getLastRow();
    if (last < 2) return out_({ ok: true, rows: [] });
    var start = Math.max(2, last - 7999);
    var v = s.getRange(start, 1, last - start + 1, 6).getValues();
    return out_({ ok: true, rows: v.map(function (r) { return { t: new Date(r[0]).toISOString(), n: r[1], g: r[2], y: r[3], p: r[4], d: r[5] }; }) });
  }
  return out_({ ok: false });
}
