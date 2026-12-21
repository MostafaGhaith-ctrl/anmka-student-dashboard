# Anmka Student Dashboard — React + TypeScript rebuild

A single screen from an Arabic learning platform (the student dashboard), rebuilt from
scratch with React, TypeScript and Vite.

The original platform is a single-file HTML/JavaScript app with a Supabase backend. This
repository takes one screen of it — the student home — and rebuilds the interface as a
typed, component-based React app: same right-to-left Arabic layout, same dark-purple
identity, rebuilt structure underneath.

**Live demo:** https://mostafaghaith-ctrl.github.io/anmka-student-dashboard/ (published with GitHub Pages from `docs/`)

## What's in the screen

- Greeting header with the student's grade and an unread-notifications badge.
- Subscription card: days remaining, a progress bar for the 30-day plan, and a renewal action.
- Four summary stats (completed lessons, average score, study streak, upcoming exams).
- "Continue where you left off" card for the next lesson.
- Course grid with per-course progress, next lesson, and a locked state for courses that
  need a subscription.
- Teacher directory and a table of recent exam results.

Everything is responsive: a sidebar on desktop, a fixed bottom navigation bar on mobile.

## Tech

| Layer | Choice |
| --- | --- |
| UI | React 18 (function components + hooks) |
| Language | TypeScript, `strict` mode |
| Build | Vite 6 |
| Styling | CSS Modules with design tokens in `src/styles/global.css` |
| Icons | Hand-written inline SVG components (no icon library) |
| Lint | ESLint 9 flat config + `typescript-eslint` |

No UI kit and no CSS framework — the layout is plain CSS Grid and Flexbox, written with
logical properties (`margin-inline-start`, `inset-inline-end`) so the interface stays
correct in RTL.

## Getting started

```bash
npm install
npm run dev        # local dev server
npm run build      # type-check + production build into dist/
npm run preview    # serve the production build
npm run lint       # eslint
```

## Project structure

```
src/
├── App.tsx                  # page composition and section order
├── navigation.ts            # single source of truth for the nav items
├── types.ts                 # domain types (Course, Subscription, ExamResult, ...)
├── data/mockData.ts         # fake data used by the demo
├── hooks/useActiveSection.ts# highlights the nav item for the section in view
├── utils/format.ts          # Arabic date/number wording, percentages, initials
├── components/              # one component + one CSS Module per file
└── styles/global.css        # design tokens, reset, base typography
```

Each component owns its styles, receives typed props, and has no knowledge of the mock
data module — swapping in a real API would only touch `data/` and the types.

## About the data

All names, grades, dates and scores are fake. They exist so the interface can be reviewed
without a backend. No real student or teacher data is included, and the project is a
portfolio piece — it is not affiliated with the original platform.

## Notes

- The demo clock is fixed (`DEMO_TODAY` in `App.tsx`) so the mock dates stay consistent.
- Accessibility: semantic landmarks, `aria-current` on the active nav link, `role="progressbar"`
  with values, a skip link, visible focus styles, and `prefers-reduced-motion` support.
- Built with the help of an AI assistant; the screen, structure and code were reviewed and
  adjusted by hand.
