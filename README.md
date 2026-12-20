# rupee.

A private personal khata for accounts, income, expenses, budgets, monthly PDF reports, and CSV exports. Each person signs in to their own Firebase account; one person's records are not shared with siblings.

## Publish this version on GitHub Pages

1. Replace the current repository files with every file in this folder, including `enhancements.js`.
2. Commit the upload to the `main` branch. In **Settings → Pages**, keep **Deploy from a branch**, `main`, and `/(root)` selected. GitHub Pages should deploy after the commit.
3. In Firebase Console → **Firestore Database → Rules**, publish the contents of `firestore.rules`. This version stores each user's records under `users/{userId}/accounts`, `users/{userId}/transactions`, and `users/{userId}/budgets`.
4. In Firebase Console → **Authentication → Sign-in method**, enable **Email/Password** and **Google**.
5. Under **Authentication → Settings → Authorized domains**, include `theboss-shark.github.io` and any other hostname you use.
6. Open your GitHub Pages link, refresh once after deployment, then sign in. If an installed copy keeps old files, close it and reopen the HTTPS link so the updated service worker can refresh its cache.

The Firebase configuration in `firebase-cloud.js` is public web-app configuration. Firestore rules are what protect each user's records. Never share your Firebase owner credentials.

## Using Rupee

- **Accounts** are separate pockets for cash, a bank account, or a mobile wallet. Create one with its current balance, then choose it when adding a transaction so Rupee updates the right balance.
- **Activity** stores income and expenses, including the date and event time. New entries also save the time they were first recorded and last edited.
- **Budgets** set a monthly spending limit for a category.
- **Insights** summarize income sources and spending categories.
- **Settings** contains profile name, theme, language, downloads, and sign-out.
- **PDF report** opens the browser's print/save screen. Choose **Save as PDF**. CSV exports a spreadsheet-friendly copy.
- **Language** currently supports English and Urdu. Theme and language choices stay on the current device.

Time labels are based on the device clock. “Event time” is the time the user entered for the transaction; “Recorded at” is the app's timestamp when the entry was saved. This is useful recordkeeping, not a tamper-proof audit certificate.

## Sign-in and privacy

Google sign-in uses Google's account chooser. Email sign-up sends an email verification link. Each sibling should use their own email or Google account. Signing in on another phone retrieves the matching cloud account's records. Cloud sign-in and syncing need internet access.

Email verification and password reset emails can appear in spam. Follow the email link, then return to Rupee and choose **I verified my email — continue** if the screen has not updated.

## Existing device records

Keep the older browser copy until you have checked whether it has records you need. Records stored only in that browser are not automatically imported into a Firebase account.
