# rupee.

Personal finance tracking for accounts, transactions, budgets, and PDF reports. Sign-in and cloud saving keep each person's records in their own Firebase account.

## Firebase setup

The app uses Firebase Authentication and Cloud Firestore. Firebase web configuration is included in `firebase-cloud.js`; Firestore security rules restrict each person's data to their own signed-in account.

1. In Firebase Console → **Authentication → Sign-in method**, enable **Email/Password** and **Google**.
2. Under **Authentication → Settings → Authorized domains**, add `theboss-shark.github.io` (and any other domain hosting the app).
3. In **Firestore Database → Rules**, publish the rules from `firestore.rules`.
4. Upload all app files to the root of the GitHub repository and wait for GitHub Pages to deploy.
5. Open the HTTPS app link. You can continue with Google or create an email account. Email sign-up sends a verification link. A password must be at least 6 characters; confirmation is checked before creating the account.

The Firebase SDK is pinned to version 12.19.0 to avoid the newer Auth IndexedDB timeout that could show `DB_TIMEOUT` during sign-in. The app uses Google's account chooser when Google sign-in is selected.

Each sibling should use their own sign-in. Sharing one sign-in shares that one account's finance data.

## Phone and cloud use

Open the published HTTPS link. In Chrome on Android, choose **Install app** or **Add to Home screen**. In Safari on iPhone, tap **Share → Add to Home Screen**. Sign in with the same email on another device to access that account's cloud records. Cloud sign-in and saving need an internet connection; offline sync is planned for the next project step.

## Existing device records

Your previous browser-saved records are not copied into a new Firebase account yet. Keep the old browser data until local-to-cloud migration is added in step 2. Do not clear browser data in the meantime.

## PDF reports

Tap **PDF report**. In the print dialog, choose **Save as PDF**. On a phone, use the browser's print or share option to save it to Files or Downloads. The PDF is generated on your device.
