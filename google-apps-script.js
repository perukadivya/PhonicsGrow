// ============================================
// Google Apps Script - Paste this into your 
// Google Sheet's Apps Script editor
// ============================================
// 
// HOW TO SET UP:
// 1. Create a new Google Sheet at https://docs.google.com/spreadsheets
// 2. Name it "PhonicsGrow Signups"
// 3. In Row 1, add these headers:
//    A1: Timestamp
//    B1: Parent Name
//    C1: Child Name
//    D1: Child Age
//    E1: Phone
//    F1: Email
//    G1: Program
//    H1: Message
// 4. Go to Extensions > Apps Script
// 5. Delete the default code and paste this entire file
// 6. Click Deploy > New deployment
// 7. Select "Web app" as the type
// 8. Set "Execute as" to "Me"
// 9. Set "Who has access" to "Anyone"
// 10. Click "Deploy"
// 11. Copy the Web App URL
// 12. Paste it in script.js where it says GOOGLE_SHEET_URL
//
// That's it! Form submissions will now appear in your Google Sheet.

function doPost(e) {
  try {
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
    var data = JSON.parse(e.postData.contents);
    
    sheet.appendRow([
      data.timestamp,
      data.parentName,
      data.childName,
      data.childAge,
      data.phone,
      data.email,
      data.program,
      data.message
    ]);
    
    // Optional: Send email notification
    // Uncomment and update the email below to get notified on new signups
    /*
    MailApp.sendEmail({
      to: "your-email@gmail.com",
      subject: "New PhonicsGrow Signup: " + data.parentName,
      body: "New demo class request!\n\n" +
            "Parent: " + data.parentName + "\n" +
            "Child: " + data.childName + " (Age " + data.childAge + ")\n" +
            "Phone: " + data.phone + "\n" +
            "Email: " + data.email + "\n" +
            "Program: " + data.program + "\n" +
            "Message: " + data.message + "\n" +
            "Time: " + data.timestamp
    });
    */
    
    return ContentService.createTextOutput(
      JSON.stringify({ result: "success" })
    ).setMimeType(ContentService.MimeType.JSON);
    
  } catch (error) {
    return ContentService.createTextOutput(
      JSON.stringify({ result: "error", error: error.toString() })
    ).setMimeType(ContentService.MimeType.JSON);
  }
}

function doGet(e) {
  return ContentService.createTextOutput(
    JSON.stringify({ status: "PhonicsGrow Form API is running" })
  ).setMimeType(ContentService.MimeType.JSON);
}
