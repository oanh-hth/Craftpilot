# Craftpilot · demo

**Learn it by hand. Fly it with AI.**

This branch holds the current Craftpilot app, copied from the live claude.ai artifact on 25 Nov 2026. It is plain HTML, CSS and JavaScript with no build step: 6 paths, 30 worlds and 112 stops, with a playground for each lesson and Hangar code challenges.

The React + TypeScript rebuild lives on `main`. This branch has its own history, so it can't be merged into `main` by mistake.

## Open it

**Quickest:** download the branch and double-click `index.html`.

**With a local server** (closer to how it runs online):

```sh
python3 -m http.server 8000
# then open http://localhost:8000
```

or `npx serve .` if you have Node.

**Online with GitHub Pages:** Settings → Pages → Source: "Deploy from a branch" → branch `demo`, folder `/ (root)`. The `.nojekyll` file makes GitHub serve the files as they are.

## What works outside claude.ai

| Feature | Here | On claude.ai |
| --- | --- | --- |
| All lessons, playgrounds, quizzes, missions, Hangar, flight map, Projects, Logbook, Wings | ✅ | ✅ |
| Progress, notes and tester flags | Saved in this browser (localStorage) | Also synced to your account |
| Bit's AI answers | Built-in tips only | Live answers from Claude |

The app checks for `window.claude` and quietly falls back when it isn't there, so nothing breaks. Real accounts and the AI co-pilot are milestones M9 and M10 of the rebuild plan.

## Files

| File | What it does |
| --- | --- |
| `index.html` | Shell: top bar, bottom tab bar, script order |
| `styles.css` | Sky theme tokens, Christmas and Spring themes, components, mobile-first layer (bottom tab bar under 720 px) |
| `app.js` | State and saving, paths, flight map, lesson page, tester flags, Logbook, Wings, Projects, router |
| `content.js` … `content-6.js` | Worlds and lessons (`content-5.js` = Co-pilot Cove, `content-6.js` = UX path) |
| `projects.js` | The 3 projects, their milestones, and an Apply it task per world |
| `builds.js`, `buildlab.js` | Hangar samples with their checks, and the in-browser editor |
| `demos-a.js` … `demos-g.js` | One playground per lesson |

Lessons open at `#<lesson-id>`, for example `index.html#ui-contrast`.

## Updating this branch

The claude.ai artifact is the source. When it changes, copy the changed files here, open the app at desktop and phone width, and commit.
