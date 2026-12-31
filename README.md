# DSA Quest

An interactive Data Structures & Algorithms quiz and learning game for VTU students.

- **Live Demo:** _Add your GitHub Pages URL after enabling Pages in repository settings_
- **Screenshot:** _Add a screenshot of the World Map or Quiz screen here_

## Features

- 8 themed worlds, 5 levels each, 120 curated questions
- Difficulty-based timers (`20s` / `35s` / `55s`), streak tracking, stars, and XP-gated world unlocks
- Versioned `localStorage` saves with automatic migration from legacy `dsaquest_*` keys
- Keyboard-accessible UI (`A–D` / `1–4` to answer, `Enter` / `Space` to advance), 360px responsive layout, and `prefers-reduced-motion` support

## Setup

```bash
npm install
npm run dev
```

## Checks & Build

```bash
npm run typecheck
npm run validate:content
npm test
npm run build
```

## How to Add a Question

1. Open `src/content/questions.ts` and append a `Question` object with a unique `id` (e.g. `w1-l1-q4`), `world`, `level` (`1`–`5`), `topic`, `difficulty`, `type`, `prompt`, `options`, `answer`, and `explanation`.
2. If you have not verified the VTU syllabus module mapping against an official PDF, set `syllabus: []` and `needsReview: true`.
3. Run `npm run validate:content` and `npm test` to verify IDs, options, answers, and explanations.
