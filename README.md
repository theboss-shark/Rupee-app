# rupee.

A private, personal money tracker with a responsive dashboard, accounts, transactions, category budgets, PDF reports, and an optional installable home-screen app.

## Start on your computer

Open `index.html` to look around. The app starts with clearly labelled sample entries. Choose **Continue without saving** to explore without keeping changes, or **Save my data on this device** to let the app keep your finance data in this browser. The app never sends your financial entries to a server. Use a trusted, private browser profile on a device you control.

When you are ready to replace the examples, choose **Clear samples & start fresh** in the banner. Add an account with the current amount in it, then tap **Add transaction** whenever money comes in or goes out. Use **Edit** on a transaction or account to correct it. Budgets are optional. The **How to use** button explains the basics inside the app.

## Save a PDF report

Tap **PDF report**. Your browser opens its print screen; choose **Save as PDF**. On a phone, use the browser's print or share menu to save the PDF to Files or Downloads. The report contains the selected month's income, expenses, net amount, account balances, budgets, and transactions. The browser asks where to save the PDF. PDFs are files; they are not stored inside browser local storage.

## Use it on your phone and share it

For a dependable phone link, this folder needs to be published as a small HTTPS website. Opening the computer's `index.html` is fine for a preview, but that computer file path is not a link your siblings can open on their phones.

1. Publish the app files (`index.html`, `styles.css`, `extras.css`, `app.js`, `manifest.json`, `icon.svg`, and `sw.js`) to a static website host that serves HTTPS. No database or account system is needed for the app.
2. Open the secure website link on your phone. In Chrome on Android, open the browser menu and choose **Install app** or **Add to Home screen**. In Safari on iPhone, tap **Share**, then **Add to Home Screen**.
3. Send the website link to your siblings. They open it on their own phones and add it to their home screens the same way.

Each sibling starts with their own sample data and must choose their own save preference. Each person's finance data remains in their own browser on their own device; the app does not sync it between phones. The static website can be public, so do not put personal finance entries into the website files themselves. Only the app code and empty sample data belong there.

## Keeping and clearing data

Saved data stays in the browser on the device where it was entered. It does not automatically move to a new phone or browser. Browser cleanup can delete it. **Manage saving** in the overview lets you turn device saving off and erase saved entries; this action asks you to confirm first.

PDF reports are designed for reading or sharing. They do not contain credentials or bank connection details because Rupee does not connect to banks.
Thanks for using my APP.
