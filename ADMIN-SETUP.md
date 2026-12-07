# Teacher setup: student logins and admin dashboard (about 15 minutes, free)

How it works: student IDs and PINs are checked by a Google Apps Script that you own. The class list lives in your private Google Sheet, not in the website files, so it is never public. PINs are stored as salted hashes, so even you cannot read them (you can only reset them). The admin page asks the script for data, and the script checks your password.

## Part 1: Google Sheet and script
1. Go to sheets.google.com and create a blank Sheet named "Math Portal Progress".
2. **Import the class list:** File > Import > Upload, choose `roster.csv`. Under "Import location" choose **Insert new sheet(s)**, then Import data. Rename the new tab to exactly `Roster`. Keep `roster.csv` off GitHub.
3. Click **Extensions > Apps Script**. Delete the sample code and paste in everything from `apps-script/Code.gs`. Save.
4. Click the **gear (Project Settings)**. Under **Script properties**, add `ADMIN_PASSWORD` with a long password only you know (12+ characters). Save.
5. **Deploy > New deployment**. Click the gear next to "Select type" and choose **Web app**. Set **Execute as: Me** and **Who has access: Anyone**. Deploy and authorize (Advanced > Go to project).
6. Copy the **Web app URL** (ends in `/exec`).

## Part 2: connect the website
7. Open `data/config.js` and paste the URL between the quotes: `window.MP_CONFIG={url:"https://script.google.com/macros/s/.../exec"};`
8. Upload the changed files to GitHub. Vercel redeploys on its own. Do not upload `roster.csv`.
9. Open `/admin.html` on your site and enter your password.

## Day to day
- **Students' first time:** they tap "First time? Set up my PIN" and enter their Student ID, family name and a 6-digit PIN of their choice.
- **Forgotten PIN:** on the admin page, click **Reset PIN** next to the student. They set a new one next time. Resetting also logs out any device they were signed in on.
- **Add or fix a student:** edit the `Roster` tab. Columns: ID, Name (Surname, Given names), Grade, Class. Do not touch columns E to G.
- **Security:** 5 wrong PIN tries lock that ID for 15 minutes. Students stay signed in on a device for 30 days unless they choose Log out.
- If you edit `Code.gs`, use **Deploy > Manage deployments > Edit > New version**.
- If you made an `Events` tab with an older version of this code, delete that tab so it is recreated.
- Students are 11–15. Check your school's data and consent rules.
