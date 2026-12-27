ANDŌ v7.12.0 — Adaptive Branding & UI Refinement
Update based on v7.11.2 (requires the preceding Andō installation).

1. Back up your learning data through Settings and confirm your cloud account is synchronized.
2. Extract this ZIP.
3. Upload ALL 12 app files below to your existing Kotoba GitHub Pages root in the SAME commit:
   index.html
   sw.js
   icon-192.png
   icon-512.png
   apple-touch-icon.png
   electric-192.png
   brand-aurora.png
   brand-flamingo.png
   brand-lilac.png
   brand-cherry.png
   brand-burgundy.png
   brand-eclipse.png
4. Keep the existing manifest.webmanifest, firebase-config.js, emerald-192.png,
   indigo-192.png, mascot images, and any other existing repository files.
   Do not upload this README or the Checks ZIP; they are not application files.
5. Open Andō online and refresh/reopen until Settings reports 7.12.0.
   The library of private audio files stays on each device. No audio reimport,
   storage reset, or change to your study schedule is necessary.
6. Try changing the colour palette under Settings > Appearance; the in-app
   header, AI and Settings branding match it. The installed app icon remains Ember.
   Your saved interface palette stays unchanged.
7. iOS may retain the old home-screen icon even after the website updates.
   First try closing and reopening the installed app. Do not remove/reinstall
   the PWA merely to update the icon without first confirming sync and backup:
   removing an installed web app may remove device-local data, including audio.
   A freshly added home-screen shortcut should use the new Ember icon.

This release includes new PNG icon assets, compact header and tutor controls,
palette-aware tutor level buttons, less redundant mistake-result headers,
and quiet successful completion feedback for result-card audio.
No changes to content, grading, learning IDs, cloud schema or audio catalog.
