ANDŌ v7.14.3 — Refined Ember Theme
Update from v7.14.2

1. Export a progress backup and sync your account.
2. Extract the ZIP. Replace ONLY index.html and sw.js together in the root
   of the existing Kotoba GitHub Pages repository.
3. Keep firebase-config.js, manifest.webmanifest, icons, mascot assets and
   all remaining deployment files untouched.
4. Refresh online on your laptop and iPhone. Close and reopen the installed
   PWA if necessary until Settings reports v7.14.3.
5. If necessary, select Ember in Settings. Your previously selected palette
   is preserved. Do not reset progress or reimport audio.

Changes:
- Neutral soft grey background (#F5F5F5), white cards, header and navigation.
- Neutral grey borders, secondary surfaces and progress tracks.
- Soft coral selection highlights; existing orange, charcoal, logo and
  accent colors preserved. Mobile and desktop navigation use the neutral
  surfaces; the Violet Eclipse desktop navigation stays dark.
- No layout changes, no changes to other palettes or study functionality.
- Exact source comparison: JS identical except app version; service worker
  identical except cache version. No changes to learning records or audio.

Validation: source and syntax checks, color contrast for key text pairs,
simulated UI and stored-state upgrade tests. No actual iPhone/browser
screenshot or physical playback verification was performed.
