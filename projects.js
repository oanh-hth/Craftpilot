/* Your real projects: every world has one "Apply it" task in one of them, and each project has milestones. */
(function () {
  "use strict";
  window.PROJECTS = [
    { id: "room", name: "Phòng Trữ Đồ", emoji: "📦", hue: "var(--c-orange)", role: "Engineering project",
      repo: "https://github.com/oanh-hth/room", repoLabel: "oanh-hth/room",
      blurb: "The room that holds everything you buy. Rebuild it with TypeScript, React and Node through its 8-part course, then grow it with AI under your instructions.",
      paths: ["base", "ai"],
      milestones: [
        "Course parts 0–4 done: npm run check is green for the domain, bills and API",
        "Course parts 5–8 done: the full-stack app runs with npm run dev and npm run server",
        "One feature of your own, spec'd and built with AI in small reviewed steps",
        "CI is green on every push and the app is deployed at a live URL",
        "Case study written: README with screenshots, your decisions and how you directed the AI"
      ] },
    { id: "lexigrow", name: "Lexigrow", emoji: "🌱", hue: "var(--c-leaf)", role: "Creative + AI project",
      repo: "https://github.com/oanh-hth/English", repoLabel: "oanh-hth/English",
      blurb: "Your English notebook with spaced review and a plant that grows as you study. Make it delightful with motion and 3D, then give it an AI tutor.",
      paths: ["creative", "ai"],
      milestones: [
        "Visual refresh: your own palette, type scale and plant animations",
        "The plant is an interactive character that reacts when you water and harvest it",
        "AI tutor live: structured feedback on your practice sentences",
        "Similar-word search with embeddings, and evals for the tutor",
        "Case study written: before and after, the motion details, the AI design"
      ] },
  ];

  /* One task per world. */
  window.APPLY = {
    w1: ["room", "Use the box model on the room app's item cards: border-box sizing, padding inside, margin between, so every card lines up."],
    w2: ["room", "Use event delegation for the room's item list, and load a bill with async/await that shows a clear message when it fails."],
    w3: ["room", "Course parts 5–6: SpendingCard, ExpiringList, ItemForm, the reducer and dragging. Use React DevTools to stop needless re-renders."],
    w31: ["lexigrow", "Draw Lexigrow's plant yourself: the pot and leaves in CSS or SVG, with a gentle sway animation that stops for reduced motion."],
    w10: ["lexigrow", "Choose Lexigrow's own palette and type scale as tokens, and add a swipe gesture to grade review cards."],
    w4: ["lexigrow", "Animate the plant growing with good easing, draw the stem with an SVG line animation, and FLIP the notes list when it reorders."],
    w9: ["lexigrow", "Make the plant an interactive character (springs or Rive) that reacts to right answers, and a harvest timeline with stagger."],
    w5: ["lexigrow", "Canvas weather particles (rain, snow, sun rays) driven by the real Open-Meteo sky in the garden."],
    w32: ["lexigrow", "A 3D plant pot for Lexigrow's home screen with Three.js: orbit it, and let it sway with time-based motion."],
    w11: ["lexigrow", "A small 3D garden with React Three Fiber: light the plant, give it a soft material and let it sway."],
    w30: ["lexigrow", "Design the AI tutor's UX: example prompts, streaming with Stop, sources from your notes, undo for AI edits, and thumbs-down reports that become eval cases."],
    w6: ["lexigrow", "Call Claude with streaming so “copy to ask someone” becomes “Ask the tutor” for feedback on your practice sentences."],
    w12: ["lexigrow", "Make the tutor return structured JSON (score, fixes, a better sentence) checked against a schema. Cache it and track the cost."],
    w25: ["room", "Build your own room feature with AI: write the spec and a CLAUDE.md, work in small steps, review every change, test the tests."],
    w7: ["lexigrow", "Embed your notes to find similar and easily confused words, and write evals for the tutor's feedback."],
    w13: ["lexigrow", "Search your notebook by meaning with hybrid search. Stretch: an MCP server so Claude can read your notes."],
    w14: ["room", "Read bill photos with a vision model into reviewed items. Stretch: speech for Lexigrow's listen-and-type cards."],
    w15: ["lexigrow", "Guard the tutor against prompt injection hidden in notes, trace every call, and decide prompt, RAG or fine-tune for it."]
  };
})();
