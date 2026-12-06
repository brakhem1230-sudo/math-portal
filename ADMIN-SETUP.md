# Teacher admin setup (about 10 minutes, free)

How it works: the portal sends small progress events to a Google Sheet that you own. The admin page (`/admin.html`) asks Google's script for the data. The script checks your password on Google's side, so only you can read the data. The Sheet itself is also private to your Google account.

1. Go to sheets.google.com and create a blank Sheet named "Math Portal Progress".
2. Click **Extensions > Apps Script**. Delete the sample code and paste in everything from `apps-script/Code.gs`. Click Save.
3. Click the **gear (Project Settings)**. Under **Script properties**, click **Add script property**. Name: `ADMIN_PASSWORD`. Value: a long password only you know (12+ characters). Save.
4. Click **Deploy > New deployment**. Click the gear next to "Select type" and choose **Web app**. Set **Execute as: Me** and **Who has access: Anyone**. Click Deploy, then authorize when asked (choose Advanced > Go to project if Google warns).
5. Copy the **Web app URL** (ends in `/exec`).
6. Open `data/config.js` and paste the URL between the quotes: `window.MP_CONFIG={url:"https://script.google.com/macros/s/.../exec"};`
7. Upload the changed files to GitHub. Vercel redeploys on its own.
8. Open `your-site.vercel.app/admin.html` and enter your password.

Notes
- If you ever edit `Code.gs`, use **Deploy > Manage deployments > Edit > New version** to apply it.
- To change your password, edit the script property. Nothing needs re-uploading.
- Tracking is off while `config.js` has an empty URL.
- Anyone who finds the script URL could send fake progress events, but nobody can read data without your password.
- Students are 11–15 and the portal now stores names and progress. Check your school's data and consent rules before using it.
