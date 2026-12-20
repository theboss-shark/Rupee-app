# rupee.

A private personal khata for accounts, income, expenses, budgets, finance learning, and practical work planning. Each person signs in to their own Firebase account; one sibling's records are not shared with another.

## Publish the current version

1. Extract the delivered ZIP. Replace the old repository files with all files inside it, including `enhancements.js`.
2. Commit to `main`. In GitHub **Settings → Pages**, keep **Deploy from a branch**, `main`, and `/(root)` selected.
3. In Firebase **Firestore Database → Rules**, publish the supplied `firestore.rules`. Records are stored under `users/{userId}/accounts`, `users/{userId}/transactions`, and `users/{userId}/budgets`.
4. In Firebase **Authentication → Sign-in method**, enable **Email/Password** and **Google**.
5. Under Authentication **Settings → Authorized domains**, add the exact hostname used by the published app (for example, `theboss-shark.github.io`).
6. Open the Pages link again after deployment. Close and reopen an installed copy if it still shows its older cached files.

Google sign-in opens a popup first and uses a redirect if the browser blocks popups. If the account is accepted but records cannot be fetched, Rupee identifies this separately and provides a retry; verify that the latest Firestore rules were published.

The Firebase web configuration in `firebase-cloud.js` is public app configuration. Firestore rules restrict access to the signed-in user's records. Do not share Firebase owner credentials.

## Personal finance pages

- **Accounts** are separate pockets for cash, a bank account, or a wallet. Add the current balance and choose the account when recording a transaction so the correct balance updates.
- **Activity** records income and expenses, including event date/time and the app's first-saved and last-updated timestamps.
- **Budgets** give a category a monthly spending limit.
- **Insights** groups monthly income sources and spending categories.
- **Money playbook** has 62 searchable lessons, a daily featured lesson, and saved lessons. They are original short takeaways inspired by broad themes from the books, films, and podcasts named on each card; they are not copied passages or personalised investment instructions.
- **Work toolkit** includes a cash runway estimate, a per-unit gross margin check, a three-priority daily list, and a weekly review checklist. Tasks and calculator inputs are stored locally on that device; they do not sync to Firebase.
- **Settings** contains profile name, light/dark display, English/Urdu language, CSV/PDF exports, and sign-out.

## Records and time labels

The transaction's **event time** is entered by the user. **Recorded at** and **updated at** are app timestamps based on that device's clock. They support ordinary recordkeeping, not a tamper-proof audit trail. The PDF report includes transaction, account, and budget timestamps. Its print dialog lets the user choose **Save as PDF**. CSV downloads a spreadsheet-friendly export.

## Shared family use

Each sibling should use their own Google or email account. Signing in on another phone retrieves that account's cloud records. Cloud sign-in and syncing need internet access. English and Urdu are available; theme and language choices are stored on the current device.

Email verification and password-reset messages may appear in spam. Keep an older browser copy until any device-only records you need have been moved; old local records are not automatically imported into Firebase.
