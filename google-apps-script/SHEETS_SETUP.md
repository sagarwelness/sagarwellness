# Google Sheets Enquiry Form Setup — Sagar Wellness Center

Follow these steps to connect the **Send an Enquiry** form (`#enquiry`) on your website to a private Google Sheet.

## Step-by-Step Instructions

1. Sign in to Google Drive and create a new Google Sheet named:
   **`Sagar Wellness Center - Website Enquiries`**
2. In the top menu, click **Extensions → Apps Script**.
3. Delete any default `myFunction` code in `Code.gs` and paste the full contents of [`google-apps-script/Code.gs`](Code.gs).
4. Click **Save** and name the project **`Sagar Wellness Center Enquiry API`**.
5. Click **Deploy → New deployment**.
6. Click the gear icon next to *Select type* and choose **Web app**.
7. Configure these settings:
   - **Description**: `Website Enquiry Form v1`
   - **Execute as**: `Me`
   - **Who has access**: `Anyone`
8. Click **Deploy**, authorize permissions (if Google shows a personal-script warning, click *Advanced → Go to Sagar Wellness Center Enquiry API (unsafe)*), and copy the **Web app URL** (it ends with `/exec`).
9. Open [`assets/js/main.js`](../assets/js/main.js), replace:
   ```js
   const GOOGLE_SCRIPT_URL = 'PASTE_YOUR_GOOGLE_APPS_SCRIPT_WEB_APP_URL_HERE';
   ```
   with your copied `/exec` URL, save the file, and push the change to GitHub.
10. Open your live website, submit one test enquiry, and verify a new row appears inside the **`Enquiries`** tab of your Google Sheet.

## Saved Columns
`Timestamp` | `Name` | `Phone` | `Email` | `Requirement` | `Additional Information` | `Source Page`
