# TNTJ Public Examination Result Website – 2026

This project provides a public result lookup page. A student enters their Register Number, sees only their own result, and can print/save the marksheet as PDF.

## Files
- `index.html` – public result website (host on GitHub Pages)
- `assets/logo.jpg` – supplied Daruth Tawheed Madrasa logo
- `Code.gs` – Google Apps Script API (copy into the spreadsheet's Apps Script editor)

## Workbook format
The supplied workbook has an `All Candidates` sheet with these exact columns:
1. Branch Code
2. Register Number
3. Name
4. Branch
5. Mobile Number
6. Attendance
7. Mark

There are 20 sheets total: `All Candidates` plus 19 branch sheets. The public API reads only `All Candidates` and returns only Register Number, Name, Branch, Attendance and Mark. It never returns Mobile Number.

## Setup
1. Upload the supplied Excel workbook to Google Drive and open it as a Google Sheet.
2. In that Google Sheet, choose **Extensions → Apps Script**.
3. Replace the editor contents with `Code.gs` from this folder and save.
4. Choose **Deploy → New deployment → Web app**.
5. Set **Execute as: Me** and **Who has access: Anyone**, then Deploy and authorize.
6. Copy the Web App URL ending in `/exec`.
7. Open `index.html` and replace `PASTE_YOUR_GOOGLE_APPS_SCRIPT_WEB_APP_URL_HERE` with that URL.
8. Upload `index.html` and the `assets` folder to the GitHub repository (keep the folder name `assets`).
9. In GitHub, open **Settings → Pages**, choose **Deploy from a branch**, branch `main`, folder `/(root)`, and Save.
10. Open the GitHub Pages URL and test with a valid Register Number.

## Updating results
Edit the `Attendance` and `Mark` columns in the Google Sheet's `All Candidates` tab. The public page reads the latest sheet values each time a student searches.

## Important privacy note
The public page does not display or return Mobile Number. Anyone with a valid Register Number can see that student's published result. Share Register Numbers carefully. For stronger privacy, add a second verification field before publishing.

## Important
- Do not publish results until the marks have been checked and approved.
- Keep the `All Candidates` header names unchanged.
- This starter shows the entered mark as supplied; it does not calculate PASS/FAIL because the exam's pass-mark rule has not yet been confirmed.
- The PDF action opens the browser print dialog; select **Save as PDF**.
