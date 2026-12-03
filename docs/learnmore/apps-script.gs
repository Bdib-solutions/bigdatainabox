// Google Apps Script: receives the landing page's walkthrough form and appends a row to a Google Sheet.
// Setup (about five minutes, in the Google account that should own the requests, e.g. BDiB's Gmail):
// 1. Make a Google Sheet. Row 1: Received, Name, Email, Certifier, Source.
// 2. In the sheet: Extensions > Apps Script. Paste this file. Save.
// 3. Deploy > New deployment > type Web app. Execute as: Me. Who has access: Anyone. Deploy, and approve the access prompt.
// 4. Copy the web app URL into FORM_ENDPOINT at the bottom of public/learnmore.html, and redeploy the page.
// Optional: set NOTIFY to an address to get an email for each request (sent from the same Gmail, no paid service).

var NOTIFY = "";

function doPost(e) {
  var p = e.parameter || {};
  if (p.website) return ContentService.createTextOutput("ok"); // the hidden field only bots fill in
  var row = [new Date(), clip(p.name), clip(p.email), clip(p.certifier), clip(p.src)];
  SpreadsheetApp.getActiveSpreadsheet().getSheets()[0].appendRow(row);
  if (NOTIFY) {
    MailApp.sendEmail(NOTIFY, "Spider Ag walkthrough request: " + row[1],
      "Name: " + row[1] + "\nEmail: " + row[2] + "\nCertifier: " + row[3] + "\nSource: " + row[4]);
  }
  return ContentService.createTextOutput("ok");
}

// Trims each value and keeps a typed "=" or "+" from running as a spreadsheet formula.
function clip(v) {
  var s = String(v || "").slice(0, 200);
  return /^[=+\-@]/.test(s) ? "'" + s : s;
}
