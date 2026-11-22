# Craftpilot

**Learn it by hand. Fly it with AI.**

A playful, mobile-first learning app for front-end developers: 6 paths, 30 worlds and 111 stops. This repository is the rebuild in React + TypeScript + Vite. The lesson content lives here as typed data with no design in it, so you can design the app your own way.

## Open it

**In the browser, no install:** [open in StackBlitz](https://stackblitz.com/github/oanh-hth/Craftpilot/tree/claude/rebuild-plan-next-step-ktndu4). If the repository is private, StackBlitz asks you to sign in with GitHub first.

**On your computer** (needs Node 20.19 or newer):

```sh
npm install
npm run dev
```

## Commands

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the app with live reload |
| `npm run check` | Typecheck, lint and test: run this before every commit |
| `npm test` | Run the tests only |
| `npm run build` | Build for production into `dist/` |

## Folders

| Folder | What's in it |
| --- | --- |
| `src/data/` | All course content as typed data. `types.ts` explains every field. |
| `src/data/lessons/` | One file per world, for example `w1-layout-lagoon.ts` |
| `src/` | The app. For now a placeholder page that proves the content loads. |
| `reference/` | The current app, unchanged, to compare with and borrow playgrounds from. Frozen: don't edit it. |
| `scripts/` | `extract-content.mjs`, the one-off script that moved the content out of `reference/` |

## The content

Import everything from `src/data/index.ts`:

```ts
import { WORLDS, PATHS, STOPS, PROJECTS, APPLY_TASKS, LEVELS } from "./data/index.ts";
import type { Stop, Lesson } from "./data/index.ts";
```

- A **stop** is a lesson or a capstone. Check `stop.kind` (`"lesson"` or `"capstone"`) and TypeScript knows which fields exist.
- `body` is HTML. Every other text field is plain text: render it as text, never as HTML.
- A few bodies use three CSS classes your design needs to style: `callout`, `tagtable` and `codeout`.
- Colours are token names (`"coral"`), not CSS. Your design tokens decide what they look like.
- Lesson and quiz ids are the same as in the old app, so saved progress can move over later.

Some fields have clearer names than in the old app:

| Old app | Here |
| --- | --- |
| `hue: "var(--c-coral)"` | `color: "coral"` |
| `keys` | `keyPoints` |
| quiz `q`, `a`, `c` | `question`, `options`, `answer` |
| `links: [[label, url]]` | `links: [{ label, url }]` |
| capstone `type: "project"`, `uses` | `kind: "capstone"`, `skills` |
| `APPLY: { w1: [project, task] }` | `APPLY_TASKS: { w1: { project, task } }` |

The tests in `src/data/data.test.ts` check that the data is consistent, and that every word matches the reference app.

## The one rule

You write Craftpilot's app code yourself. Claude teaches and reviews: you write it first, Claude explains what to improve, you fix it, and you can explain every line.

## Live app

The current app is still live at https://claude.ai/artifact/1iM8G4K16hEf2kDaZriYEW. Its source is in `reference/`.
