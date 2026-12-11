# Kotoba 2.0 — Lavender Pop

## Deploy the design and PWA
1. Export progress from the old Kotoba Settings before replacing files. On the same GitHub Pages origin, guest progress should be retained (same browser storage key). A home-screen app may have separate storage, so use the import option on the device where old progress exists.
2. Extract the ZIP, and upload the files inside it directly to the existing GitHub repository root, replacing index.html. Do not upload the ZIP or nest a folder. Commit the files. GitHub Pages should already be set to main / (root).
3. Open the Pages URL over HTTPS. In Safari on iPhone choose Share > Add to Home Screen, then Add. Open online at least once for offline caching. On an existing install, close/reopen online to load the new version. The built-in deck works without Firebase.

## Enable cloud synchronization (one-time)
1. Visit https://console.firebase.google.com/ and create a Firebase project (Spark/free plan is sufficient for light personal use; do not enable billing unnecessarily). Google Analytics is optional.
2. Under project overview, add a Web app (</>), name it Kotoba. Copy the firebaseConfig object from the web setup screen. No Firebase Hosting setup is required.
3. In GitHub edit firebase-config.js. Replace the placeholder object, keeping the assignment `window.KOTOBA_FIREBASE_CONFIG = { ... };`. Do not paste private service-account credentials. Commit.
4. Firebase Console > Authentication > Get started > Sign-in method > Email/Password > Enable > Save. In Authentication > Settings > Authorized domains, add the GitHub Pages hostname (e.g. andy-thawng.github.io, no path or scheme).
5. Firebase Console > Firestore Database > Create database. Choose the standard Firestore database, a region, and production mode. In the Rules tab replace the rules with the contents of firestore.rules and Publish. (Uploading rules to GitHub alone does not deploy them.) These rules restrict each account to its own device progress documents. Do not set public read/write rules.
6. Reload the Pages site after the new deployment. Settings > Create account with email and password. On the second device sign in to that same account, not a second account.
7. If you previously studied as a guest, use Settings > Import previous guest progress once on the device containing that data. Do not import copies of the same backup on two devices, or counts may be duplicated.
8. Test with one flashcard on the computer. Confirm the chip says Cloud account / the status says Progress synchronized, then open Overview on the iPhone with the same account. Test again in the opposite direction. When offline, review changes stay on the device and are uploaded when online and authenticated. A sign-in requires an internet connection. Do not clear storage before pending changes sync.

## Scope and limitations
- All original 950 built-in study cards, approximate JLPT labels, quizzes, audio, optional deck import, and review schedules retained. The extended dataset import remains optional and not independently verified.
- Cloud merges counters from each browser installation; the most recent per-card review timestamp determines the schedule. Study using one tab per device (simultaneous same-browser tabs are not supported). The user's clock should be accurate. Goal, level and optional imported decks are device-local, so import the same expanded deck separately if you use it.
- Guest reset and restore remain supported; signed-in reset and restore are disabled to avoid deleting shared progress. Account progress is cached on the device; only sign in on trusted devices. Export is available. Storage deletion can remove unsynced changes.
- Firestore documents store per-device aggregates; a very large custom deck or long history may eventually hit Firestore's document size limit. Free tier has quotas and can be changed by Firebase; no guarantee of unlimited free service.
- Actual cloud login, deployed security rules, and iPhone installation require your Firebase project and HTTPS deployment. Not end-to-end tested here. Offline pronunciation depends on installed voices. If the app has never been opened online, offline startup cannot be guaranteed.
