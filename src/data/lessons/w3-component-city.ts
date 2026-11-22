/* Moved from the reference app by scripts/extract-content.mjs. Edit freely: this file is now the source. */
import type { Stop } from "../types.ts";

/** Component City: React, design systems, a11y, performance */
const stops: Stop[] = [
  {
    kind: "lesson",
    id: "react-render",
    world: "w3",
    title: "React Rendering",
    demo: "react",
    blurb: "State changes re-render a component and its children.",
    body: [
      "In React, UI is a function of state: <code>UI = f(state)</code>. When a component's state changes, React calls that component again, and by default <b>all of its children</b> render again too.",
      "Usually that's fast. When it isn't, keep state close to where it's used (local state re-renders less), or wrap expensive children in <code>React.memo</code> so they skip rendering when their props haven't changed. Measure with the React DevTools Profiler before you optimise.",
    ],
    keyPoints: [
      "A state change re-renders that component's subtree.",
      "Put state as low in the tree as you can.",
      "memo skips a child whose props are unchanged.",
    ],
    hint: "Update state in App, then in Counter. Turn on memo and compare which components flash.",
    quiz: [
      {
        question: "App holds count and renders <Header/> and <Counter count={count}/>. count changes. What re-renders?",
        options: ["Only Counter", "App, Header and Counter", "Only App"],
        answer: 1,
        why: "Children re-render with their parent unless memoized.",
      },
      {
        question: "Header is wrapped in React.memo and gets no props. App re-renders. Header…",
        options: ["re-renders", "skips rendering", "unmounts"],
        answer: 1,
        why: "memo compares props; nothing changed, so it skips.",
      },
    ],
    mission: {
      title: "Profile a real app",
      steps: [
        "Build a small React app with a counter and a long list",
        "Record a session in the React DevTools Profiler",
        "Fix one unnecessary render and record again",
      ],
    },
    links: [
      {
        label: "react.dev: Render and commit",
        url: "https://react.dev/learn/render-and-commit",
      },
      {
        label: "react.dev: memo",
        url: "https://react.dev/reference/react/memo",
      },
    ],
  },
  {
    kind: "lesson",
    id: "design-tokens",
    world: "w3",
    title: "Design Tokens",
    demo: "tokens",
    blurb: "Name your design decisions once, use them everywhere.",
    body: [
      "A <b>design system</b> is a shared language of decisions and components. Its smallest pieces are <b>design tokens</b>: named values for color, spacing, radius, type and motion.",
      "Tokens come in tiers. <b>Primitive</b> tokens are raw values (<code>blue-500</code>). <b>Semantic</b> tokens say what they're for (<code>color.action.primary</code>). <b>Component</b> tokens bind them to a part (<code>button.bg</code>). Change one primitive and every button, link and chip updates; swap the semantic layer and you have dark mode.",
    ],
    keyPoints: [
      "Tokens: primitive → semantic → component.",
      "Components read semantic tokens, never raw hex.",
      "Themes swap token values, not components.",
    ],
    hint: "Change the brand hue, radius, density and mode. Every component updates from the same tokens.",
    quiz: [
      {
        question: "Which token name is semantic?",
        options: ["blue-500", "color.text.danger", "#E5484D"],
        answer: 1,
        why: "It names the purpose, not the value.",
      },
      {
        question: "The best way to add dark mode in a token-based system?",
        options: [
          "Write dark styles for every component",
          "Remap semantic tokens to different primitives",
          "Invert colors with a CSS filter",
        ],
        answer: 1,
        why: "Components stay untouched; only the token values change.",
      },
    ],
    mission: {
      title: "Your mini design system",
      steps: [
        "Define 12 tokens as CSS custom properties: colors, spacing, radius",
        "Build Button, Input and Card using only those tokens",
        "Add a dark theme by remapping semantic tokens",
      ],
    },
    links: [
      {
        label: "Design Tokens Community Group",
        url: "https://www.designtokens.org/",
      },
      {
        label: "Brad Frost: Atomic Design",
        url: "https://atomicdesign.bradfrost.com/",
      },
    ],
  },
  {
    kind: "lesson",
    id: "accessibility",
    world: "w3",
    title: "Accessible Color",
    demo: "contrast",
    blurb: "If people can't read it, it doesn't matter how it looks.",
    body: [
      "Accessibility means everyone can perceive and use your work: people with low vision, color blindness, motor or cognitive differences, and anyone using a phone in bright sun.",
      "WCAG asks for a <b>contrast ratio</b> of at least <b>4.5:1</b> for normal text and <b>3:1</b> for large text and UI parts. Creative work adds one more rule: respect <code>prefers-reduced-motion</code> and tone down big animations for people who get motion sickness.",
    ],
    keyPoints: [
      "4.5:1 for body text, 3:1 for large text.",
      "Never use color alone to show meaning.",
      "Honor prefers-reduced-motion.",
    ],
    hint: "Pick colors and watch the contrast gauge. Find a pair that passes AA.",
    quiz: [
      {
        question: "Minimum WCAG AA contrast for normal body text?",
        options: ["3:1", "4.5:1", "7:1"],
        answer: 1,
        why: "7:1 is the stricter AAA level.",
      },
      {
        question: "A user has turned on reduced motion. Your hero animation should…",
        options: ["Play anyway", "Be replaced with a gentle fade or a static state", "Play twice as fast"],
        answer: 1,
        why: "Use @media (prefers-reduced-motion: reduce) to soften it.",
      },
    ],
    mission: {
      title: "Accessibility pass",
      steps: [
        "Run Lighthouse's accessibility audit on one of your pages",
        "Fix every contrast and label issue",
        "Add a prefers-reduced-motion fallback to your animations",
      ],
    },
    links: [
      {
        label: "web.dev: Learn Accessibility",
        url: "https://web.dev/learn/accessibility",
      },
      {
        label: "WebAIM contrast checker",
        url: "https://webaim.org/resources/contrastchecker/",
      },
    ],
  },
  {
    kind: "lesson",
    id: "web-vitals",
    world: "w3",
    title: "Core Web Vitals",
    demo: "vitals",
    blurb: "Fast to show, stable to read, quick to respond.",
    body: [
      "Google's <b>Core Web Vitals</b> measure how a page feels. <b>LCP</b> (Largest Contentful Paint) is when the main content appears; good is under 2.5s. <b>CLS</b> (Cumulative Layout Shift) is how much things jump around; good is under 0.1. <b>INP</b> (Interaction to Next Paint) is how quickly the page responds to taps; good is under 200ms.",
      "Creative sites are often heavy, so this matters more for you: preload the hero image, reserve space for late content with <code>aspect-ratio</code>, and break long JavaScript tasks into smaller pieces.",
    ],
    keyPoints: [
      "LCP < 2.5s, CLS < 0.1, INP < 200ms.",
      "Reserve space so nothing jumps.",
      "Split long tasks to stay responsive.",
    ],
    hint: "Play the page load, then turn on each fix and play it again.",
    quiz: [
      {
        question: "An ad loads late and pushes the article down. Which metric suffers?",
        options: ["LCP", "CLS", "INP"],
        answer: 1,
        why: "Unexpected movement is layout shift.",
      },
      {
        question: "Best fix for a slow hero image?",
        options: [
          "Lazy-load it",
          "Preload it and serve a modern, right-sized format",
          "Hide it until scroll",
        ],
        answer: 1,
        why: "Never lazy-load the LCP image; load it as early as possible.",
      },
    ],
    mission: {
      title: "Speed run",
      steps: [
        "Measure a page of yours with PageSpeed Insights",
        "Fix the worst metric",
        "Write down the before and after numbers",
      ],
    },
    links: [
      {
        label: "web.dev: Web Vitals",
        url: "https://web.dev/articles/vitals",
      },
    ],
  },
];

export default stops;
