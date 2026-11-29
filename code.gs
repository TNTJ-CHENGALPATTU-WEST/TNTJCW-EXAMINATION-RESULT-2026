
const SHEET_ID = "PASTE_GOOGLE_SHEET_ID_HERE";
const SHEET_NAME = "All Candidates";

function doGet(e) {
  const reg = String(e.parameter.reg || "").trim();
  const callback = e.parameter.callback || "";

  let result;

  try {
    if (!reg) throw new Error("Enter Registration Number");

    const sheet = SpreadsheetApp
      .openById(SHEET_ID)
      .getSheetByName(SHEET_NAME);

    const data = sheet.getDataRange().getDisplayValues();

    let student = null;

    for (let i = 1; i < data.length; i++) {
      if (String(data[i][1]).trim() === reg) {
        student = {
          reg: data[i][1],
          name: data[i][2],
          branch: data[i][3],
          attendance: data[i][5],
          mark: data[i][6]
        };
        break;
      }
    }

    result = student
      ? {success: true, student: student}
      : {success: false, message: "Result Not Found"};

  } catch (error) {
    result = {
      success: false,
      message: error.message
    };
  }

  const json = JSON.stringify(result);

  if (/^[A-Za-z_$][0-9A-Za-z_$]*$/.test(callback)) {
    return ContentService.createTextOutput(
      callback + "(" + json + ");"
    ).setMimeType(ContentService.MimeType.JAVASCRIPT);
  }

  return ContentService.createTextOutput(json)
    .setMimeType(ContentService.MimeType.JSON);
}
