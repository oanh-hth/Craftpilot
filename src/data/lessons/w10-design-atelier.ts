/* Moved from the reference app by scripts/extract-content.mjs. Edit freely: this file is now the source. */
import type { Stop } from "../types.ts";

/** Design Atelier: Color, type & creative input */
const stops: Stop[] = [
  {
    kind: "lesson",
    id: "color-theory",
    world: "w10",
    title: "Color Theory",
    demo: "colorwheel",
    blurb: "Build palettes from relationships on the color wheel.",
    body: [
      "Palettes that feel right usually follow a <b>harmony</b>: <b>complementary</b> colors sit opposite on the wheel (strong contrast), <b>analogous</b> ones are neighbours (calm), <b>triadic</b> ones are evenly spaced (lively).",
      "Pick colors in <b>OKLCH</b>, a modern CSS color space where L is perceived lightness, C is chroma (colorfulness) and H is hue. Unlike HSL, the same L looks equally bright across hues, so a palette built in OKLCH has even contrast. A good rule: one dominant color, one accent, the rest tinted neutrals.",
    ],
    keyPoints: [
      "Harmonies: complementary, analogous, triadic.",
      "OKLCH keeps lightness consistent across hues.",
      "One accent, tinted neutrals, plenty of space.",
    ],
    hint: "Drag the hue and switch harmonies. The swatches are real oklch() colors.",
    quiz: [
      {
        question: "Two colors opposite each other on the wheel are…",
        options: ["Analogous", "Complementary", "Monochrome"],
        answer: 1,
        why: "Opposites give maximum hue contrast.",
      },
      {
        question: "Why prefer OKLCH over HSL for palettes?",
        options: [
          "It has more colors",
          "Equal L values look equally light across hues",
          "It is older and better supported",
        ],
        answer: 1,
        why: "HSL yellow at 50% looks far lighter than HSL blue at 50%.",
      },
    ],
    mission: {
      title: "Palette study",
      steps: [
        "Make 3 palettes for one brand: complementary, analogous and triadic",
        "Define them as oklch() custom properties",
        "Check every text pair for 4.5:1 contrast",
      ],
    },
    links: [
      {
        label: "Evil Martians: OKLCH in CSS",
        url: "https://evilmartians.com/chronicles/oklch-in-css-why-quit-rgb-hsl",
      },
      {
        label: "oklch.com picker",
        url: "https://oklch.com/",
      },
    ],
  },
  {
    kind: "lesson",
    id: "type-scale",
    world: "w10",
    title: "Typography & Scale",
    demo: "typescale",
    blurb: "Pick sizes from a ratio, not from thin air.",
    body: [
      "Good typography uses a <b>type scale</b>: start from a base size and multiply by a ratio for each step up (1.25 is a major third, 1.333 a perfect fourth, 1.618 the golden ratio). Every heading then relates to every other.",
      "On the web, make the scale <b>fluid</b> with <code>clamp(min, preferred, max)</code> so headings grow with the screen without media queries. Pair a characterful display face with a calm body face, keep lines around 65 characters and give body text a line height near 1.5.",
    ],
    keyPoints: [
      "Sizes = base × ratio^step.",
      "clamp() makes type fluid between screen sizes.",
      "65 characters per line, 1.5 line height for body.",
    ],
    hint: "Change the base size, ratio and screen width. Copy the generated clamp() values.",
    quiz: [
      {
        question: "Base 16px, ratio 1.25. Size of step 2?",
        options: ["20px", "25px", "32px"],
        answer: 1,
        why: "16 × 1.25 × 1.25 = 25px.",
      },
      {
        question: "What does clamp(1.5rem, 4vw, 3rem) do?",
        options: [
          "Picks a random size",
          "Scales with the viewport but never below 1.5rem or above 3rem",
          "Always uses 4vw",
        ],
        answer: 1,
        why: "Preferred value with a floor and a ceiling.",
      },
    ],
    mission: {
      title: "Type system",
      steps: [
        "Choose a font pairing on Google Fonts and justify it in one sentence",
        "Generate a fluid 6-step scale with clamp()",
        "Set an article page with it and test it on a phone and a wide screen",
      ],
    },
    links: [
      {
        label: "Utopia: fluid type scale calculator",
        url: "https://utopia.fyi/type/calculator/",
      },
      {
        label: "Butterick's Practical Typography",
        url: "https://practicaltypography.com/",
      },
    ],
  },
  {
    kind: "lesson",
    id: "pointer-art",
    world: "w10",
    title: "Pointer & Gestures",
    demo: "brush",
    blurb: "Turn input into expression: speed, pressure and gestures.",
    body: [
      "Pointer Events unify mouse, touch and pen in one API. Besides x and y you get <code>pressure</code>, <code>pointerType</code> and tilt for pens, and with <code>getCoalescedEvents()</code> you get every in-between point for smooth strokes.",
      "Creative interaction reads <b>how</b> people move, not just where: speed can change brush size, direction can change color, a long press can switch tools. Always call <code>setPointerCapture</code> on press so drags keep working outside the element, and add <code>touch-action: none</code> so the page doesn't scroll while drawing.",
    ],
    keyPoints: [
      "One API for mouse, touch and pen.",
      "Use speed and pressure as expressive inputs.",
      "setPointerCapture + touch-action: none for drawing.",
    ],
    hint: "Draw on the canvas. Fast strokes get thinner; switch brushes to map speed differently.",
    quiz: [
      {
        question: "Which CSS stops the page from scrolling while someone draws with a finger?",
        options: ["overflow: hidden", "touch-action: none", "user-select: none"],
        answer: 1,
        why: "It tells the browser not to treat the touch as a scroll.",
      },
      {
        question: "How do you compute pointer speed?",
        options: [
          "event.speed",
          "Distance between two events divided by the time between them",
          "event.pressure × 10",
        ],
        answer: 1,
        why: "Track the last position and timestamp.",
      },
    ],
    mission: {
      title: "Expressive drawing toy",
      steps: [
        "Build a canvas brush that maps speed to width and direction to hue",
        "Support pen pressure when available",
        "Add undo and export to PNG",
      ],
    },
    links: [
      {
        label: "MDN: Pointer events",
        url: "https://developer.mozilla.org/en-US/docs/Web/API/Pointer_events",
      },
    ],
  },
];

export default stops;
