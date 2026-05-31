---
name: Waktu Solat PWA Architecture
description: Key decisions and patterns for the Waktu Solat Malaysia PWA app
---

## Stack
- React + Vite + TypeScript, wouter router, pnpm workspace monorepo
- Artifact at `artifacts/waktu-solat`, port from `process.env.PORT`, base from `BASE_PATH`

## CSS Palette
- `--accent-primary`: #2d7a4a (green)
- `--accent-gold`: #c9922a (gold/amber)
- Dark theme via `.dark-theme` class on body

## Routes (7 tabs)
- `/` → WaktuSolat
- `/doa` → DoaPage
- `/sahabat` → SahabatPage
- `/kiblat` → QiblaPage (Target-Lock compass)
- `/rekod` → TrackerPage
- `/amalan` → AmalanPage
- `/mathurat` → MathuratiPage

## iOS Audio Unlock Pattern
`useAdhan.ts` registers a one-time touchstart/click listener that calls `unlockAudioContext()` — plays a silent AudioContext buffer to unblock autoplay on iOS.
Use `testAdhan()` from `useAdhan` for the "Uji" test button.

## GPS Zone Lookup
`findNearestZone(lat, lon)` in `src/data/zoneCoords.ts` — Euclidean distance over hardcoded zone centroids.

## Prayer Log Toggle
`usePrayerLog.ts` — simple binary toggle (null → "done" → null). "missed" state preserved in storage but not reachable through UI toggle anymore.

## Amalan Daily Tracking
`useAmalan.ts` — stores per-day log in localStorage as `amalan_log_YYYY-MM-DD`.

## Share Pattern
Web Share API first, fallback to clipboard copy + show "Disalin!" state for 2 seconds.
