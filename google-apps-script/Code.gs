/**
 * Google Apps Script Web App for Katakam Prasad Portfolio Contact Form
 * Target Google Sheet ID: 1R8uKcVDXFfaFbsYY_P0CqMrc7fPr7aet-L7TvStvJLw
 *
 * Step-by-Step Setup:
 * 1. Open your Google Sheet -> Extensions -> Apps Script.
 * 2. Delete everything in Code.gs and paste this entire script, then press Ctrl+S.
 * 3. (Optional quick test) Select `setupHeadersAndTest` in the top toolbar and click Run
 *    to create the column headers and verify a row is added to your sheet.
 * 4. Click Deploy -> New deployment -> Select type: "Web app".
 *    - Execute as: "Me"
 *    - Who has access: "Anyone"
 * 5. Click Deploy, copy the Web app URL (ends with /exec), and paste it into `.env`
 *    as VITE_GOOGLE_SHEET_URL=<YOUR_EXEC_URL> (or paste it in chat).
 */

var SPREADSHEET_ID = "1R8uKcVDXFfaFbsYY_P0CqMrc7fPr7aet-L7TvStvJLw";

function getTargetSheet_() {
  var ss = SpreadsheetApp.getActiveSpreadsheet() || SpreadsheetApp.openById(SPREADSHEET_ID);
  var sheet = ss.getActiveSheet();

  if (sheet.getLastRow() === 0) {
    sheet.appendRow(["Timestamp", "Name", "Email", "Message", "Source"]);
    sheet.getRange(1, 1, 1, 5).setFontWeight("bold");
  }
  return sheet;
}

function appendMessageRow_(name, email, message, source) {
  var sheet = getTargetSheet_();
  sheet.appendRow([new Date(), name || "", email || "", message || "", source || "Portfolio Contact Form"]);
}

function setupHeadersAndTest() {
  appendMessageRow_("Test Visitor", "test@example.com", "Test message from Apps Script", "Manual Test");
}

function doPost(e) {
  try {
    var name = "";
    var email = "";
    var message = "";
    var source = "Katakam Prasad Portfolio";

    if (e && e.parameter && (e.parameter.name || e.parameter.email || e.parameter.message)) {
      name = e.parameter.name || "";
      email = e.parameter.email || "";
      message = e.parameter.message || "";
      source = e.parameter.source || source;
    } else if (e && e.postData && e.postData.contents) {
      var data = JSON.parse(e.postData.contents);
      name = data.name || "";
      email = data.email || "";
      message = data.message || "";
      source = data.source || source;
    }

    appendMessageRow_(name, email, message, source);

    return ContentService
      .createTextOutput(JSON.stringify({ status: "success" }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ status: "error", message: err.toString() }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

function doGet() {
  return ContentService
    .createTextOutput(JSON.stringify({ status: "ready", service: "Portfolio Contact Sheet Webhook" }))
    .setMimeType(ContentService.MimeType.JSON);
}
