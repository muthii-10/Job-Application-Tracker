// Job tracker backend. Bound to the "Job Application Tracker" Google Sheet.
var SHEET = 'Applications';
var COL = {co: 1, role: 2, date: 3, st: 4, link: 5, next: 6, notes: 7, source: 8, cv: 9, follow: 10};

function doGet() {
  return HtmlService.createHtmlOutputFromFile('Index')
    .setTitle('Job Tracker')
    .addMetaTag('viewport', 'width=device-width, initial-scale=1');
}

function sheet_() {
  return SpreadsheetApp.getActive().getSheetByName(SHEET);
}

function fmtDate_(v, tz) {
  return v instanceof Date ? Utilities.formatDate(v, tz, 'yyyy-MM-dd') : String(v || '');
}

function getApps() {
  var s = sheet_(), last = s.getLastRow();
  if (last < 2) return [];
  var tz = Session.getScriptTimeZone();
  return s.getRange(2, 1, last - 1, 10).getValues().map(function (r, i) {
    return {
      row: i + 2, co: String(r[0] || ''), role: String(r[1] || ''),
      date: fmtDate_(r[2], tz), st: String(r[3] || ''), link: String(r[4] || ''),
      next: String(r[5] || ''), notes: String(r[6] || ''),
      source: String(r[7] || ''), cv: String(r[8] || ''), follow: fmtDate_(r[9], tz)
    };
  }).filter(function (a) { return a.co || a.role; });
}

function withLock_(fn) {
  var lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try { fn(); } finally { lock.releaseLock(); }
}

// Refuse the change if the row no longer holds the company the page showed
// (the sheet was edited or sorted since the page loaded).
function check_(row, co) {
  if (row < 2 || String(sheet_().getRange(row, COL.co).getValue()) !== co) {
    throw new Error('The sheet changed. Refresh and try again.');
  }
}

function addApp(a) {
  withLock_(function () {
    sheet_().appendRow([a.co, a.role, a.date, a.st, a.link, a.next, a.notes || '', a.source || '', a.cv || '', a.follow || '']);
  });
  return getApps();
}

function setField(row, co, field, value) {
  if (!COL[field]) throw new Error('Unknown field');
  withLock_(function () {
    check_(row, co);
    sheet_().getRange(row, COL[field]).setValue(value);
  });
  return getApps();
}

function removeApp(row, co) {
  withLock_(function () {
    check_(row, co);
    sheet_().deleteRow(row);
  });
  return getApps();
}
