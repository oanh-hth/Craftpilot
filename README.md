# Craftpilot · demo

**Learn it by hand. Fly it with AI.**

A creative + AI course: learn to draw anything with CSS, SVG, canvas and Three.js, make it move, and learn to pilot AI. It is plain HTML, CSS and JavaScript with no build step.

- **Flight School** (4 stops): the box model, events, async JavaScript, React rendering
- **Creative path** (25 stops): starts in Sketch Studio (positioning and transforms, drawing with CSS, CSS animation, drawing and animating SVG), then colour, motion, springs, canvas, generative art, Three.js Harbor (your first scene, controls and models, animating in 3D), then 3D Studio and shaders
- **AI path** (31 stops): models, prompting, structured output, AI-assisted coding, RAG, agents, multimodal, safety and UX for AI
- **Portfolio Peak** (4 capstones)
- **Studio**: draw anything with HTML, CSS and JS, with Three.js and GSAP ready to import. Every lesson's Build tab has one too.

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
| All lessons, playgrounds, quizzes, missions, Studio, flight map, Projects, Logbook, Wings | ✅ | ✅ |
| Progress, Studio pieces, notes and tester flags | Saved in this browser (localStorage) | Also synced to your account |
| Bit's AI answers | Built-in tips only | Live answers from Claude |

The app checks for `window.claude` and quietly falls back when it isn't there, so nothing breaks. Real accounts and the AI co-pilot are milestones M9 and M10 of the rebuild plan.

## Files

| File | What it does |
| --- | --- |
| `index.html` | Shell: top bar, bottom tab bar, script order |
| `styles.css` | Sky theme tokens, Christmas and Spring themes, components, mobile-first layer (bottom tab bar under 720 px) |
| `app.js` | State and saving, paths, flight map, lesson page, tester flags, Logbook, Wings, Projects, router |
| `content.js`, `content-2.js`, `content-5.js`, `content-6.js`, `content-7.js` | Worlds and lessons (`content-5.js` = Co-pilot Cove, `content-6.js` = Trust Tides, `content-7.js` = Sketch Studio, `content-8.js` = Three.js Harbor) |
| `projects.js` | The 2 projects (Lexigrow, Phòng Trữ Đồ), their milestones, and an Apply it task per world |
| `studio.js` | The Studio: code editor, live preview with a console, starters, gallery, download |
| `demos-a.js`, `demos-b.js`, `demos-c.js`, `demos-f.js`, `demos-g.js`, `demos-h.js`, `demos-i.js` | One playground per lesson (`demos-h.js` = Sketch Studio, `demos-i.js` = Three.js Harbor, with a small robot model) |

Lessons open at `#<lesson-id>`, for example `index.html#svg-draw`. The Studio is `#studio`, and a piece is `#studio/<piece-id>`.

## The Studio

- Six starters: blank, CSS drawing, SVG drawing, canvas sketch, Three.js scene, GSAP animation.
- Your code runs in a sandboxed iframe as an ES module. An import map loads Three.js 0.170.0 (plus `three/addons/`) and GSAP 3.12.5 from jsDelivr, so `import * as THREE from "three"` and `import { gsap } from "gsap"` just work. It needs an internet connection for those two.
- `console.log` and errors show under the preview, with the line number in your JS.
- Three.js Harbor's playgrounds load Three.js 0.170.0 through an import map in `index.html`, so those three lessons need an internet connection too.
- Sketch Studio and Three.js Harbor lessons have a Studio challenge in their Build tab: a brief plus starter code with numbered comments.
- Pieces save automatically. Add them to your gallery, duplicate them, or download a piece as one `.html` file.

## Updating this branch

This branch is now the source for the creative + AI version. The claude.ai artifact still holds the old full course (112 stops). Before each commit, open the app at desktop and phone width and check that the browser console has no errors.
