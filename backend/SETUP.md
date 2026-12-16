# Enquiry backend setup (10 minutes, free)
All enquiries and site-visit requests from the website (popup + every form) are saved into a **Google Sheet** and emailed to you. No server needed — it works with GitHub Pages.

1. Go to sheets.new → name it **N Birla Enquiries**.
2. Menu **Extensions → Apps Script**. Delete the sample code, paste everything from `backend/Code.gs`.
3. Change `NOTIFY_EMAIL` to the address that should receive alerts. Click **Save**.
4. Click **Deploy → New deployment → ⚙ Select type: Web app**.
   - Execute as: **Me**
   - Who has access: **Anyone**
   - **Deploy** → authorise the permissions → copy the **Web app URL** (ends with `/exec`).
5. Open `js/data.js` and paste the URL: `formEndpoint:"https://script.google.com/macros/s/XXXX/exec"`. Push to GitHub.
6. Test: submit the website form → a new row appears in the **Enquiries** tab and an email arrives.

Columns saved: Received, Type (Enquiry / Site Visit), Name, Phone, Email, Project, Plot, Visit date, Visit time, Message, Page, Status (edit Status to “Called”, “Visited”… to track leads).

Notes
- After changing `Code.gs` you must **Deploy → Manage deployments → Edit → New version**.
- Google limits free emails to about 100/day; rows are always saved regardless.
- If you later need a database server (login dashboard, SQL), tell me and I will provide a Node.js + database version.
