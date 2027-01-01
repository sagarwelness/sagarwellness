/**
 * Sagar Wellness Center — Website Enquiry Receiver -> Google Sheets
 * Handles URL-encoded form POSTs reliably without CORS preflight failures.
 */
const SHEET_NAME = 'Enquiries';

function doPost(e) {
  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(10000);

    const ss = SpreadsheetApp.getActiveSpreadsheet();
    let sheet = ss.getSheetByName(SHEET_NAME);
    if (!sheet) {
      sheet = ss.insertSheet(SHEET_NAME);
    }

    if (sheet.getLastRow() === 0) {
      sheet.appendRow([
        'Timestamp',
        'Name',
        'Phone',
        'Email',
        'Requirement',
        'Additional Information',
        'Source Page'
      ]);
      sheet.getRange(1, 1, 1, 7).setFontWeight('bold');
      sheet.setFrozenRows(1);
    }

    const params = e.parameter || {};

    // Basic honeypot spam filter
    if (params.website_url && params.website_url.trim() !== '') {
      return createJsonResponse({ status: 'success', message: 'Received' });
    }

    const timestamp = Utilities.formatDate(
      new Date(),
      Session.getScriptTimeZone() || 'Asia/Kolkata',
      'yyyy-MM-dd HH:mm:ss'
    );

    const row = [
      timestamp,
      (params.name || '').trim(),
      (params.phone || '').trim(),
      (params.email || '').trim(),
      (params.requirement || '').trim(),
      (params.additional_info || '').trim(),
      (params.source_page || '').trim()
    ];

    sheet.appendRow(row);

    return createJsonResponse({
      status: 'success',
      message: 'Enquiry saved successfully.'
    });
  } catch (err) {
    return createJsonResponse({
      status: 'error',
      message: err.message || 'Could not save enquiry.'
    });
  } finally {
    lock.releaseLock();
  }
}

function createJsonResponse(payload) {
  return ContentService
    .createTextOutput(JSON.stringify(payload))
    .setMimeType(ContentService.MimeType.JSON);
}
