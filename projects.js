/* Your real projects: every world has one "Apply it" task in one of them, and each project has milestones. */
(function () {
  "use strict";
  window.PROJECTS = [
    { id: "room", name: "Phòng Trữ Đồ", emoji: "📦", hue: "var(--c-orange)", role: "Engineering project",
      repo: "https://github.com/oanh-hth/room", repoLabel: "oanh-hth/room",
      blurb: "The room that holds everything you buy. Rebuild it with TypeScript, React and Node through its 8-part course, then grow it with AI under your instructions.",
      paths: ["base", "arch", "ai", "ux"],
      milestones: [
        "Course parts 0–4 done: npm run check is green for the domain, bills and API",
        "Course parts 5–8 done: the full-stack app runs with npm run dev and npm run server",
        "One feature of your own, spec'd and built with AI in small reviewed steps",
        "CI is green on every push and the app is deployed at a live URL",
        "Case study written: README with screenshots, your decisions and how you directed the AI"
      ] },
    { id: "lexigrow", name: "Lexigrow", emoji: "🌱", hue: "var(--c-leaf)", role: "Creative + AI project",
      repo: "https://github.com/oanh-hth/English", repoLabel: "oanh-hth/English",
      blurb: "Your English notebook with spaced review and a plant that grows as you study. Make it delightful with motion and sound, then give it an AI tutor.",
      paths: ["creative", "ai", "ux"],
      milestones: [
        "Visual refresh: your own palette, type scale and plant animations",
        "The plant is an interactive character, with sound for watering and harvest",
        "AI tutor live: structured feedback on your practice sentences",
        "Similar-word search with embeddings, and evals for the tutor",
        "Case study written: before and after, the motion details, the AI design"
      ] },
    { id: "p2p", name: "Craftpilot", emoji: "✈️", hue: "var(--c-teal)", role: "Design project",
      repo: "", repoLabel: "Not in a repo yet",
      blurb: "This app. Use your tester notes to redesign it your way, and grow the design system that all three apps share.",
      paths: ["design", "ux"],
      milestones: [
        "Craftpilot saved to its own GitHub repo",
        "Redesign brief, research notes and wireframes, based on your tester notes",
        "New visual design for both vibes, built and shipped",
        "One shared design system (tokens, Button, Card, Chip, mascots) used by all three apps",
        "Case study written: the problem, your process, before and after"
      ] }
  ];

  /* One task per world. */
  window.APPLY = {
    w1: ["room", "Lay out the room app's screens with semantic HTML: header, main room, aside list, a real form. Grid for the room, Flexbox for item cards."],
    w2: ["room", "Course parts 1–3: types, dates (watch the toISOString UTC trap), the rebuy and dormant rules, and the bill readers. npm run check 1, 2, 3."],
    w3: ["room", "Course parts 5–6: SpendingCard, ExpiringList, ItemForm, the reducer and dragging. Then check keyboard use, contrast and Lighthouse."],
    w10: ["lexigrow", "Choose Lexigrow's own palette and type scale as tokens, and add a swipe gesture to grade review cards."],
    w4: ["lexigrow", "Animate the plant growing with good easing, draw the stem with an SVG line animation, and FLIP the notes list when it reorders."],
    w9: ["lexigrow", "Make the plant an interactive character (springs or Rive) that reacts to right answers, and a harvest timeline with stagger."],
    w5: ["lexigrow", "Canvas weather particles (rain, snow, sun rays) driven by the real Open-Meteo sky in the garden."],
    w11: ["lexigrow", "Sound for watering, harvest and correct answers with Web Audio. Stretch: a small 3D garden with React Three Fiber."],
    w16: ["p2p", "Write the redesign brief from your tester notes, talk to 3 learners, and map the flow from map to lesson to journey."],
    w17: ["p2p", "Wireframe the map, a lesson page and the Journey page on a grid, grouping what belongs together."],
    w18: ["p2p", "Your own type and colour system for both vibes, and every state designed: empty, loading, error, done."],
    w19: ["p2p", "Turn the wireframes into components and a clickable prototype, test it with 3 people, and write the handoff."],
    w20: ["p2p", "Extract one shared design system (tokens, Button, Card, Chip, the mascots) and use it in all three apps. Document it in Storybook."],
    w26: ["room", "Run a heuristic review of the room app's add-item flow, log every issue with a severity, and fix the worst two."],
    w27: ["lexigrow", "Rewrite Lexigrow's buttons, error messages and empty states (start with Review on day one) using UX-writing rules."],
    w28: ["room", "Make the item form great: visible labels, the right input types, on-blur validation, and skeletons or optimistic updates for slow actions."],
    w29: ["lexigrow", "Measure Lexigrow: a funnel from first note to day-7 return, plus a SUS score from 3 people, before and after one change."],
    w30: ["lexigrow", "Design the AI tutor's UX: example prompts, streaming with Stop, sources from your notes, undo for AI edits, and thumbs-down reports that become eval cases."],
    w21: ["room", "Decide how the room app renders (Vite SPA or server-rendered), write down why, and code-split the bill import."],
    w22: ["room", "Course part 7: useItems with optimistic updates, and validate the item form with zod on both client and server."],
    w23: ["room", "Course part 8, then review the folders: pure domain, server, client, and one API client with typed errors."],
    w24: ["room", "CI with GitHub Actions (typecheck and tests on every push), error monitoring, and an XSS check on imported bill text."],
    w6: ["lexigrow", "Call Claude with streaming so “copy to ask someone” becomes “Ask the tutor” for feedback on your practice sentences."],
    w12: ["lexigrow", "Make the tutor return structured JSON (score, fixes, a better sentence) checked against a schema. Cache it and track the cost."],
    w25: ["room", "Build your own room feature with AI: write the spec and a CLAUDE.md, work in small steps, review every change, test the tests."],
    w7: ["lexigrow", "Embed your notes to find similar and easily confused words, and write evals for the tutor's feedback."],
    w13: ["lexigrow", "Search your notebook by meaning with hybrid search. Stretch: an MCP server so Claude can read your notes."],
    w14: ["room", "Read bill photos with a vision model into reviewed items. Stretch: speech for Lexigrow's listen-and-type cards."],
    w15: ["lexigrow", "Guard the tutor against prompt injection hidden in notes, trace every call, and decide prompt, RAG or fine-tune for it."]
  };
})();
