ANDŌ v7.15.0 — Simplification & Stabilisation
Update from v7.14.3

1. Export a progress backup and sync your account.
2. Extract this ZIP. Replace ONLY index.html and sw.js together in the
   root of your existing Kotoba GitHub Pages repository.
3. Keep firebase-config.js, manifest.webmanifest, icons, mascot assets
   and all other deployment files untouched.
4. Refresh online on your laptop and iPhone. Close and reopen the
   installed PWA if necessary until Settings reports v7.15.0.
5. Do not reset progress or reimport recordings.

Changes:
- Retired the duplicate Notebook practice session and its Resume entry.
  Bookmarks remain a saved collection. Mistake history remains readable,
  with existing manual resolve/reopen/remove controls and saved answers.
- Review → Review mode → Items with mistakes uses the existing review
  engine, including subject/lesson/unit filters. It includes only learned
  canonical items linked to unresolved records. Unlearned items and old
  exam mistakes without a reliable learning ID remain in history; they
  are not silently marked learned or resolved. A related question is not
  necessarily the identical missed question.
- Existing learned progress, review schedules, history, saved bookmarks,
  original mistake records, prior Notebook checkpoints and audio catalog
  are retained. Archived Notebook checkpoints no longer appear in Resume.
- Compact pronunciation controls: tap to play, tap again to stop. Changing
  clips stops the previous one. No routine playing/finished speech-source
  text overlaps cards. Audio failures use an inline retry message.
  Long reading audio retains extended playback controls. Settings retains
  audio diagnostics. The recording engine and imported clips are unchanged.
- No change to lesson content, palettes, mascot, written mock exam format
  or cloud schemas.

Validation: actual JavaScript application executed in a Node VM with a
simulated DOM, browser speech and recorded audio APIs; source comparison
and regression tests. A physical iPhone/Safari and audio playback test
was not performed. See the optional checks archive for evidence.
