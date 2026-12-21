/**
 * N Birla Group — enquiry backend (Google Apps Script + Google Sheets).
 * Every website enquiry / site-visit request is saved as a row in the "Enquiries" sheet
 * and an email notification is sent. See backend/SETUP.md.
 */
const NOTIFY_EMAIL = 'info@nbirlagroup.com';   // who receives the email alerts (comma-separate for several)
const SHEET_NAME   = 'Enquiries';
const HEADERS = ['Received','Type','Name','Phone','Email','Project','Plot','Visit date','Visit time','Message','Page','Status'];

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    const d = JSON.parse(e.postData.contents);
    if (d.website) return out({ ok: true });                                   // honeypot (bots)
    if (!d.name || !/^[0-9+ ]{10,15}$/.test(d.phone || '')) return out({ ok: false, error: 'invalid' });
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const sh = ss.getSheetByName(SHEET_NAME) || ss.insertSheet(SHEET_NAME);
    if (!sh.getLastRow()) { sh.appendRow(HEADERS); sh.setFrozenRows(1); sh.getRange(1, 1, 1, HEADERS.length).setFontWeight('bold'); }
    const c = v => String(v || '').slice(0, 1000).replace(/^[=+\-@]/, "'$&");  // stop spreadsheet-formula injection
    const row = [new Date(), c(d.type), c(d.name), c(d.phone), c(d.email), c(d.project), c(d.plot), c(d.date), c(d.date ? d.time : ''), c(d.message), c(d.page), 'New'];
    sh.appendRow(row);
    MailApp.sendEmail(NOTIFY_EMAIL, 'New ' + (d.type || 'enquiry') + ' — ' + d.name,
      HEADERS.map((h, i) => h + ': ' + row[i]).join('\n'));
    return out({ ok: true });
  } catch (err) {
    return out({ ok: false, error: String(err) });
  } finally { lock.releaseLock(); }
}
function doGet() { return out({ ok: true, service: 'N Birla enquiry endpoint' }); }
function out(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }
