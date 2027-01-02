# Andō (安道)

Your Japanese learning companion.
Designed and developed by Andy.

**Version:** 7.15.0  
**Status:** Maintenance and stabilisation  
**Platform:** Progressive Web App (PWA)

## Overview

Andō is a personal Japanese learning application designed
to support JLPT N5 and N4 preparation through structured
lessons, interactive study materials, spaced repetition
and written mock examinations.

The application follows the Minna no Nihongo curriculum
for vocabulary and grammar, alongside Nihongo Challenge
for kanji.

## Core Features

### Vocabulary
- Lesson-based vocabulary learning
- Japanese readings and English meanings
- Example sentences and translations
- Verb conjugation practice
- Natural Japanese pronunciation
- Interactive practice questions

### Kanji
- On'yomi and Kun'yomi readings
- English meanings
- Visual component breakdown
- Memory tips
- Common vocabulary examples
- Show and hide reading controls
- Pronunciation audio
- Contextual kanji practice

### Grammar
- Structured grammar explanations
- Clear formation rules
- Japanese and English example sentences
- Related grammar patterns grouped where appropriate
- Interactive practice questions
- Answer explanations and translations
- Furigana controls

### Reading
- JLPT-oriented reading passages
- Reading comprehension questions
- Vocabulary lookup
- Furigana controls
- Recorded pronunciation and passage playback

### Review
- Spaced repetition scheduling
- Daily Review
- All learned items
- Weak items
- Items with mistakes
- Subject, lesson and unit filters
- Adjustable session sizes
- Mistake history
- Saved bookmarks

### Mock Examinations
- N5 and N4 written mock examinations
- Mini, Standard and Full practice formats
- Lesson-specific practice
- Timed examinations
- Performance results and answer explanations
- Incorrect-answer practice

Listening comprehension is currently excluded.
Mock examinations are written practice assessments,
not official JLPT examinations or scaled scores.

### Andō AI
- Japanese learning assistance
- Vocabulary and grammar explanations
- Contextual learning support

### Progress Tracking
- Daily learning goals
- Study streaks
- Learned item counts
- Subject-specific progress
- Review schedules
- Examination history

### User Interface
- Responsive desktop and mobile layouts
- Multiple selectable colour themes
- Light and dark appearance options
- Custom application branding and mascot
- Installable PWA experience

## Technology Stack

| Technology | Purpose |
|---|---|
| HTML5 | Application structure |
| CSS3 | Responsive interface and themes |
| JavaScript | Application logic and interactions |
| Firebase Authentication | Account authentication |
| Cloud Firestore | Cloud data synchronisation |
| IndexedDB | Local audio storage |
| Local Storage | Local preferences and study data |
| Service Worker | Application caching |
| GitHub Pages | Web hosting |

## Application Architecture

Andō uses a client-side application architecture with
Firebase providing authentication and cloud persistence.

Core study materials, question generation, review
scheduling and user interactions are handled by
the application on the user's device.

Cloud synchronisation supports learning continuity
between authenticated devices.

## Live Application

https://andy-thawng.github.io/Kotoba/

## Installation

### iPhone

1. Open the application using Safari.
2. Tap Share.
3. Select Add to Home Screen.
4. Launch Andō from the Home Screen.

### Desktop

1. Open the application in a compatible browser.
2. Select the browser's application installation option,
   if available.
3. Launch Andō as a standalone application.

Installation is optional. Andō can also be used directly
through a web browser.

## Cloud Synchronisation

Andō uses Firebase Authentication and Cloud Firestore
to synchronise supported learning data across devices.

Sign in using the same account on both devices.

Synchronised data includes supported learning progress,
review schedules, study history, bookmarks, mistakes
and resumable study sessions.

An internet connection is required for authentication
and cloud synchronisation.

## Audio System

Andō supports imported recorded Japanese pronunciation,
with device-native speech synthesis as a fallback.

Recorded audio provides more consistent pronunciation
across desktop and mobile devices.

Audio recordings are stored locally and are not
automatically transferred between devices through
progress synchronisation.

Use only audio recordings that you have permission
to generate, store and use.

Routine application updates do not normally require
reimporting existing audio packs.

## Deployment

Andō is hosted through GitHub Pages.

For routine application updates:

1. Export a progress backup.
2. Extract the latest release package.
3. Replace index.html and sw.js in the repository root.
4. Commit the changes.
5. Wait for GitHub Pages to publish the update.
6. Refresh the application and verify the version.

Retain existing Firebase configuration, application
manifest, icons and other assets unless a release
explicitly requires their replacement.

## Firebase Configuration

Firebase is required for cloud authentication
and synchronisation.

The application uses firebase-config.js to initialise
the configured Firebase project.

Firestore security rules must restrict users to their
authorised data.

Never commit private service-account credentials,
administrative keys or other sensitive secrets
to the public repository.

## Data Backup and Recovery

Export progress backups regularly, especially before
major updates.

Ensure pending changes have synchronised before
clearing browser data or reinstalling the application.

Local audio recordings may need to be restored
if browser storage is cleared.

## Testing and Quality Assurance

Development and maintenance include:

- Regression testing
- Curriculum and content validation
- Question and answer consistency checks
- Review scheduling validation
- Stored-data compatibility checks
- Responsive interface checks
- Simulated cloud synchronisation tests
- Audio playback logic tests

Automated tests do not replace physical-device
testing or production cloud verification.

## Known Limitations

- Currently focused on JLPT N5 and N4.
- Listening comprehension is not currently supported.
- Mock examination scores are unofficial.
- Device voice quality depends on platform support.
- Imported recordings require local device storage.
- Cloud features depend on Firebase availability
  and applicable service quotas.
- Learning materials may require further corrections.

Andō is an independent learning companion and is
not affiliated with the JLPT organisers or the
publishers of the referenced textbooks.

## Development Status

Andō has entered a feature-freeze phase.

Current maintenance priorities are:

1. Learning content accuracy
2. Application stability
3. Review reliability
4. Cross-device compatibility
5. Data preservation
6. Performance and usability

New features will only be considered when they provide
meaningful educational value without introducing
unnecessary complexity.

## Developer

Designed and developed by Andy.

安道 — Andō
