# Craftpilot

**Learn it by hand. Fly it with AI.**

A playful, mobile-first learning app for front-end developers: 6 paths, 30 worlds and 111 stops, each lesson with a hands-on playground, a quiz and a mission. Bit, the kawaii co-pilot, helps along the way.

## Run it

Plain HTML, CSS and JavaScript with no build step. Serve the folder with any static server and open `index.html`:

```sh
python3 -m http.server 8000
# then open http://localhost:8000
```

On claude.ai the app saves progress per user (the `db` and `user` capabilities) and uses Bit through `sample`. Run locally, progress lives in `localStorage` under the key `pixel-to-prompt-v1`, and Bit's AI replies are off.

## Files

| File | Role |
| --- | --- |
| `index.html` | Shell: top bar, bottom tab bar, script order |
| `styles.css` | Sky theme tokens, Christmas and Spring overrides, components; mobile-first layer at the end (bottom tab bar under 720 px) |
| `app.js` | Core: state and saving, paths, flight map, overview, lesson page, tester flags, Logbook, Wings, Projects, router |
| `content.js` to `content-6.js` | Worlds and lessons (`content-5` = Co-pilot Cove, `content-6` = UX path) |
| `projects.js` | The 3 projects, milestones, and one Apply it task per world |
| `builds.js`, `buildlab.js` | Hangar samples and the in-browser editor |
| `demos-a.js` to `demos-g.js` | One playground per lesson |

## Where it lives

- Live app: https://claude.ai/artifact/1iM8G4K16hEf2kDaZriYEW
- This repository is the source of truth from now on. Change code here first, then republish the changed files to the artifact.
