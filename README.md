# rupee.

A personal finance tracker for accounts, transactions, budgets, and PDF reports. Sign-in and cloud saving keep each person's records in their own Firebase account.

## Firebase setup for cloud accounts

This version uses Firebase Authentication and Cloud Firestore. Do not enable Analytics for this app; it is not needed. The Firebase web configuration is included in `firebase-cloud.js`. It identifies your Firebase project, while the Firestore rules below protect each person's records.

1. In Firebase Console → **Authentication** → **Sign-in method**, enable **Email/Password**.
2. In Authentication → **Settings** → **Authorized domains**, add `theboss-shark.github.io` (and any domain you use to host the app). `localhost` is useful for local testing.
3. In Firestore Database → **Rules**, replace the rules with the contents of `firestore.rules`, then click **Publish**. Without these rules, cloud access is denied.
4. Upload all app files to the root of the `main` branch in your GitHub repository and let GitHub Pages deploy.
5. Open the HTTPS site, create an account with your email and a password of at least 6 characters, then use the reset link if you forget the password.

Each sibling should create a separate sign-in. Sharing one sign-in shares that one account's finance data. Do not use the same login for multiple people.

## Use on your phone

Open the published HTTPS link. In Chrome on Android, choose **Install app** or **Add to Home screen** from the browser menu. In Safari on iPhone, tap **Share** → **Add to Home Screen**. The app can be installed on multiple devices; sign in with the same email to access the same cloud account.

Cloud sign-in and cloud saving require internet access. Offline caching and queued sync are planned for the next project step. Until that is added, avoid making changes while offline. This version writes accounts, transactions, and budgets to private per-user Firestore collections.

## Existing device records

Records you previously saved in the browser are left on that device and are not automatically copied to a new Firebase account yet. A new cloud account starts empty. Keep the old app/device data until the next step, where local-to-cloud migration and offline sync will be added. Do not clear browser data in the meantime.

## PDF reports

Tap **PDF report**. In the print dialog, choose **Save as PDF**. On a phone, use the browser's print or share option to save the report to Files or Downloads. The PDF is generated on your device.

## Run locally

Because sign-in uses Firebase, use an internet connection for the first load and account actions. Opening `index.html` directly can be blocked by browser security; for a local preview, serve this folder through a local web server. Keep the app on HTTPS when you share it.
