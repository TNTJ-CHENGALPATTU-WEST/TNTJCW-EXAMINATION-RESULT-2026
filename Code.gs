/**
 * TNTJ Public Result API – 2026
 * Attach this script to the Google Spreadsheet containing the "All Candidates" tab.
 * Public API returns only register number, name, branch, attendance and mark.
 * Mobile numbers and all other private columns are never returned.
 */
function doGet(e) {
  var callback = (e && e.parameter && e.parameter.callback) || "";
  if (!/^[A-Za-z_$][0-9A-Za-z_$]*$/.test(callback)) {
    return ContentService.createTextOutput("Invalid callback");
  }

  var action = (e.parameter.action || "").toLowerCase();
  var output;

  if (action !== "lookup") {
    output = {ok:false, message:"Invalid request"};
  } else {
    output = lookupStudent_(String(e.parameter.reg || "").trim());
  }

  var body = callback + "(" + JSON.stringify(output) + ");";
  return ContentService.createTextOutput(body)
    .setMimeType(ContentService.MimeType.JAVASCRIPT);
}

function lookupStudent_(registerNumber) {
  if (!registerNumber) return {ok:false, message:"Enter your Register Number"};

  var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName("All Candidates");
  if (!sheet) return {ok:false, message:"Result sheet is not configured"};

  var values = sheet.getDataRange().getDisplayValues();
  if (values.length < 2) return {ok:false, message:"Results are not published yet"};

  var headers = values[0].map(function(h){ return String(h).trim().toLowerCase(); });
  var regCol = headers.indexOf("register number");
  var nameCol = headers.indexOf("name");
  var branchCol = headers.indexOf("branch");
  var attendanceCol = headers.indexOf("attendance");
  var markCol = headers.indexOf("mark");

  if ([regCol,nameCol,branchCol,attendanceCol,markCol].some(function(i){return i < 0;})) {
    return {ok:false, message:"Required columns are missing from All Candidates"};
  }

  for (var i = 1; i < values.length; i++) {
    if (String(values[i][regCol]).trim() === registerNumber) {
      return {
        ok:true,
        student:{
          registerNumber: values[i][regCol],
          name: values[i][nameCol],
          branch: values[i][branchCol],
          attendance: values[i][attendanceCol],
          mark: values[i][markCol]
        }
      };
    }
  }
  return {ok:false, message:"Register Number not found"};
}
