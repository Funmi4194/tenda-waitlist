// Tenda waitlist: receives sign-ups from the waitlist page and adds them to this sheet.
// Paste into the "Tenda waitlist" sheet via Extensions > Apps Script, then deploy as a web app.

const SHEET_NAME = ""; // leave empty to use the first tab

function sheet_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  return SHEET_NAME ? ss.getSheetByName(SHEET_NAME) : ss.getSheets()[0];
}

function json_(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}

function clean_(v, max) {
  // Strip leading = + - @ so a value can't run as a spreadsheet formula.
  return String(v || "").trim().slice(0, max).replace(/^[=+\-@]+/, "");
}

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const d = JSON.parse(e.postData.contents || "{}");
    if (d.website) return json_({ ok: true }); // honeypot field: bots fill it, people don't

    const email = clean_(d.email, 200).toLowerCase();
    const first = clean_(d.first, 80);
    if (!first || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
      return json_({ ok: false, error: "invalid" });
    }

    const sh = sheet_();
    if (sh.getLastRow() === 0) {
      sh.appendRow(["Position", "Joined", "First name", "Last name", "Email", "Joining as", "Source"]);
      sh.setFrozenRows(1);
    }
    const last = sh.getLastRow();
    if (last > 1) {
      const emails = sh.getRange(2, 5, last - 1, 1).getValues();
      for (let i = 0; i < emails.length; i++) {
        if (String(emails[i][0]).toLowerCase() === email) {
          return json_({ ok: true, position: i + 1, existing: true });
        }
      }
    }

    const position = last; // header is row 1, so new row number - 1
    const roles = { individual: "Selling crypto myself", business: "A business or trader", partner: "Partner or investor" };
    sh.appendRow([
      position,
      new Date(),
      first,
      clean_(d.last, 80),
      email,
      roles[d.role] || "Selling crypto myself",
      clean_(d.source, 200),
    ]);
    return json_({ ok: true, position: position });
  } catch (err) {
    return json_({ ok: false, error: "server" });
  } finally {
    lock.releaseLock();
  }
}

function doGet() {
  return json_({ ok: true, service: "tenda-waitlist" });
}
