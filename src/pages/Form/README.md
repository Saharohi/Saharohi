# Saharohi direct submission

1. Replace BusinessJourneyPage.jsx and journeyFields.js in src/pages. Keep the existing Tailwind, React Router, Navbar and Footer setup. No JourneyConfig.gs is needed.
2. In App.jsx import BusinessJourneyPage from './pages/BusinessJourneyPage' and add this inside Routes.

    <Route path="/share-your-story" element={<BusinessJourneyPage />} />

   Navbar entry: { name: 'Share Your Story', href: '/share-your-story' }

3. Open a private Google Sheet, optionally the one already linked to the Google Form. Open Extensions → Apps Script. Use an empty script project or add Code.gs without overwriting existing functions. Avoid duplicate doPost functions. Save, select setup, click Run and authorize. Verify the Website Responses tab. Keep its headers and column order intact.
4. Deploy → New deployment → Web app. Execute as Me, access Anyone. Copy the deployed /exec URL into endpoint in BusinessJourneyPage.jsx in place of PASTE_WEB_APP_URL_HERE. Rebuild and publish the React site over HTTPS. For script edits, deploy a new version under Manage deployments.
5. Test in a signed-out browser with dummy details. Confirm the on-site thank-you and a single row in Website Responses. Check the tab if confirmation fails. An unchanged retry on the same page reuses the request ID. Refreshing or changing answers creates a new ID. Never switch fetch to no-cors because it hides the result. If your account disallows public deployments or your browser blocks the response, use a same-origin backend proxy. If using a restrictive connect-src allow script.google.com and script.googleusercontent.com.

The endpoint accepts public writes. Keep the spreadsheet private. No Google login or email verification is performed. Website responses do not populate Google Forms or trigger Forms notifications. For large campaigns consider server-side anti-spam controls. Phone accepts 10 digits optionally preceded by 0 or +91.
