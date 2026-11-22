/* Moved from the reference app by scripts/extract-content.mjs. Edit freely: this file is now the source. */
import type { Stop } from "../types.ts";

/** Motion Studio: Animation & interaction */
const stops: Stop[] = [
  {
    kind: "lesson",
    id: "easing",
    world: "w4",
    title: "Easing Curves",
    demo: "easing",
    blurb: "The curve is the personality of your motion.",
    body: [
      "Nothing in the real world moves at a constant speed. <b>Easing</b> describes how speed changes over time. In CSS it's a <code>cubic-bezier(x1, y1, x2, y2)</code>: two control points that bend the curve.",
      "<b>Ease-out</b> (fast, then slow) feels responsive, so use it for things entering the screen. <b>Ease-in</b> suits things leaving. Pull a control point above 1 and you get <b>overshoot</b>, a playful bounce. Keep UI motion between 150 and 400ms.",
    ],
    keyPoints: [
      "Ease-out for entrances, ease-in for exits.",
      "y values above 1 overshoot.",
      "Short durations: 150–400ms for UI.",
    ],
    hint: "Drag the two handles to shape your own curve, then race it against linear.",
    quiz: [
      {
        question: "A dropdown opens. Which easing feels most natural?",
        options: ["ease-in", "ease-out", "linear"],
        answer: 1,
        why: "It reacts instantly, then settles gently.",
      },
      {
        question: "cubic-bezier(.34, 1.56, .64, 1) creates…",
        options: ["A slow start", "An overshoot past the end, then a settle", "Constant speed"],
        answer: 1,
        why: "y1 = 1.56 pushes the value beyond 100% before it returns.",
      },
    ],
    mission: {
      title: "Motion tokens",
      steps: [
        "Define 3 duration and 3 easing tokens for your design system",
        "Apply them to a modal, a toast and a dropdown",
        "Compare against linear easing and write one sentence on how each feels",
      ],
    },
    links: [
      {
        label: "easings.net",
        url: "https://easings.net/",
      },
      {
        label: "Emil Kowalski: Animations on the web",
        url: "https://animations.dev/",
      },
    ],
  },
  {
    kind: "lesson",
    id: "flip",
    world: "w4",
    title: "FLIP Layout Animation",
    demo: "flip",
    blurb: "Animate layout changes smoothly with First, Last, Invert, Play.",
    body: [
      "Browsers can't animate an element moving from one grid cell to another. The <b>FLIP</b> trick fakes it: record the <b>F</b>irst position, apply the change to get the <b>L</b>ast position, <b>I</b>nvert by translating it back to where it started, then <b>P</b>lay by removing the transform with a transition.",
      "Because it only animates <code>transform</code>, it runs on the GPU compositor and stays smooth. Libraries like Framer Motion's <code>layout</code> prop and GSAP's Flip plugin use this exact idea.",
    ],
    keyPoints: [
      "First, Last, Invert, Play.",
      "Animate transform and opacity only.",
      "The same idea powers layout animations in Motion and GSAP.",
    ],
    hint: "Shuffle, sort and filter with FLIP on and off. Watch the letters light up.",
    quiz: [
      {
        question: "In FLIP, what does Invert do?",
        options: [
          "Reverses the list",
          "Applies a transform so the element looks like it's still in its first position",
          "Swaps colors",
        ],
        answer: 1,
        why: "Then Play animates that transform away.",
      },
      {
        question: "Why animate transform instead of top/left?",
        options: [
          "It's shorter to type",
          "Transform skips layout and paint, so it stays smooth",
          "top/left don't animate",
        ],
        answer: 1,
        why: "Layout changes on every frame are expensive.",
      },
    ],
    mission: {
      title: "Filterable gallery",
      steps: [
        "Build a filterable image gallery",
        "Write your own FLIP function with the Web Animations API",
        "Rebuild it with Motion's layout prop or GSAP Flip and compare",
      ],
    },
    links: [
      {
        label: "Paul Lewis: FLIP your animations",
        url: "https://aerotwist.com/blog/flip-your-animations/",
      },
      {
        label: "GSAP Flip plugin",
        url: "https://gsap.com/docs/v3/Plugins/Flip/",
      },
    ],
  },
  {
    kind: "lesson",
    id: "svg-draw",
    world: "w4",
    title: "SVG Line Drawing",
    demo: "svgdraw",
    blurb: "Make illustrations draw themselves.",
    body: [
      "SVG is vector graphics in markup: shapes stay sharp at any size and every part can be styled and animated. A <code>&lt;path&gt;</code> draws lines from a list of commands (M move, L line, C curve).",
      "The classic draw-on effect uses two stroke properties: set <code>stroke-dasharray</code> to the path's length so the stroke is one long dash, then animate <code>stroke-dashoffset</code> from that length to 0. Get the length with <code>path.getTotalLength()</code>.",
    ],
    keyPoints: [
      "SVG is resolution-independent and scriptable.",
      "dasharray = length, animate dashoffset → 0.",
      "getTotalLength() measures any path.",
    ],
    hint: "Scrub the slider to draw the illustration, or press Play.",
    quiz: [
      {
        question: "A path is 500 units long. To show it fully hidden, set stroke-dashoffset to…",
        options: ["0", "500", "-1"],
        answer: 1,
        why: "An offset equal to the length shifts the dash completely out of view.",
      },
      {
        question: "Which tool gives you a path's length in JS?",
        options: ["path.length", "path.getTotalLength()", "path.getBBox().width"],
        answer: 1,
        why: "getTotalLength() returns the stroke length.",
      },
    ],
    mission: {
      title: "Signature intro",
      steps: [
        "Draw your signature or logo as an SVG path (Figma or Inkscape)",
        "Animate it drawing in on page load",
        "Add a reduced-motion fallback that shows it fully drawn",
      ],
    },
    links: [
      {
        label: "CSS-Tricks: How SVG line animation works",
        url: "https://css-tricks.com/svg-line-animation-works/",
      },
    ],
  },
  {
    kind: "lesson",
    id: "scroll-motion",
    world: "w4",
    title: "Scroll Storytelling",
    demo: "scroll",
    blurb: "Tie animation progress to the scroll position.",
    body: [
      "Scroll-driven animation maps scroll progress (0 to 1) onto animation progress. Layers moving at different speeds create <b>parallax</b> depth, and elements can reveal as they enter.",
      "Modern CSS does this natively with <code>animation-timeline: scroll()</code> and <code>view()</code>. In JavaScript, GSAP ScrollTrigger is the industry favourite. Either way, animate only transform and opacity, and never take away the user's control of scrolling.",
    ],
    keyPoints: [
      "Map scroll progress 0→1 to animation progress.",
      "Different speeds create parallax depth.",
      "CSS scroll timelines need no JavaScript.",
    ],
    hint: "Scroll inside the little window and watch every layer move at its own speed.",
    quiz: [
      {
        question: "Parallax works because layers…",
        options: ["Use different colors", "Move at different speeds for the same scroll", "Are blurred"],
        answer: 1,
        why: "Far layers move slower, like scenery out of a train window.",
      },
      {
        question: "Which CSS property ties an animation to scrolling?",
        options: ["scroll-behavior", "animation-timeline", "overflow-anchor"],
        answer: 1,
        why: "animation-timeline: scroll() or view().",
      },
    ],
    mission: {
      title: "Scroll story",
      steps: [
        "Tell a 4-section story about yourself with scroll-driven animation",
        "Use CSS scroll timelines for one effect and GSAP ScrollTrigger for another",
        "Test it on a phone",
      ],
    },
    links: [
      {
        label: "Chrome: Scroll-driven animations",
        url: "https://scroll-driven-animations.style/",
      },
      {
        label: "GSAP ScrollTrigger",
        url: "https://gsap.com/docs/v3/Plugins/ScrollTrigger/",
      },
    ],
  },
];

export default stops;
