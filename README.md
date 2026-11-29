# TNTJ Public Examination Result Website — 2026

Premium English-language public result portal for **Prophet Muhammad (PBUH) Biography Written Examination 2026**, TNTJ Chengalpattu West District.

## Included files
- `index.html` — public registration-number lookup and printable/downloadable marksheet
- `Code.gs` — Google Apps Script read-only result API
- `assets/logo.jpg` — supplied organization logo

## Spreadsheet structure
The supplied workbook has 20 sheets and an `All Candidates` sheet with 242 candidate records. The public API reads these columns from `All Candidates`:

| Column | Field | Public? |
|---|---|---|
| A | Branch Code | No |
| B | Register Number | Used for lookup |
| C | Name | Yes |
| D | Branch | Yes |
| E | Mobile Number | **Never exposed** |
| F | Attendance | Yes; values such as `AAA` are preserved |
| G | Mark | Yes |

No rank, father name, or pass/fail status is displayed. Blank marks are shown as **Not Published**.

## Setup

### 1. Convert the workbook to Google Sheets
Upload `Prophet_Exam_2026_Candidate_List_Corrected.xlsx` to Google Drive and open it with Google Sheets. Confirm the sheet named `All Candidates` exists and that columns A–G retain the order above.

### 2. Deploy the read-only API
1. Open the Google Sheet.
2. Select **Extensions → Apps Script**.
3. Replace the editor contents with `Code.gs`.
4. Replace `PASTE_GOOGLE_SHEET_ID_HERE` with the spreadsheet ID. The ID is the long text between `/d/` and `/edit` in the Google Sheets URL.
5. Save the project.
6. Select **Deploy → New deployment → Web app**.
7. Set **Execute as: Me**.
8. Set access to **Anyone** (required for public result lookup), then Deploy and authorize.
9. Copy the Web App URL ending in `/exec`.

### 3. Connect the website
In `index.html`, find:
`const API_URL = "PASTE_YOUR_GOOGLE_APPS_SCRIPT_WEB_APP_URL_HERE";`

Replace the placeholder with the copied Web App URL, keeping the quotation marks.

### 4. Publish with GitHub Pages
1. Upload `index.html` and the `assets` folder to the root of your GitHub repository.
2. Commit the changes.
3. Open **Settings → Pages**.
4. Select **Deploy from a branch**, branch `main`, folder `/(root)`, then Save.
5. Open the published GitHub Pages URL.

## Updating results
Edit marks and attendance in the Google Sheet's `All Candidates` sheet. New lookups read the current sheet data, so updates appear on the next search. If you change the Apps Script code or deployment settings, create a new deployment version.

## Important privacy and publishing notes
- The public API returns only registration number, name, branch, attendance, and mark. It does not return mobile numbers.
- The web app is read-only; public visitors cannot edit the spreadsheet.
- Anyone with the web app URL can query records by registration number. Share it only as intended for public results. For stronger privacy, add an additional verification step before publication.
- The downloadable marksheet uses the browser's Print dialog. Choose **Save as PDF**.
- This starter portal does not include an admin login or a shared multi-user mark-entry dashboard. Administrators update the Google Sheet directly.
