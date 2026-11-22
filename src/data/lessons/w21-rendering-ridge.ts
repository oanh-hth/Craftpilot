/* Moved from the reference app by scripts/extract-content.mjs. Edit freely: this file is now the source. */
import type { Stop } from "../types.ts";

/** Rendering Ridge: Rendering strategies, RSC & bundles */
const stops: Stop[] = [
  {
    kind: "lesson",
    id: "rendering-strategies",
    world: "w21",
    title: "Rendering Strategies",
    demo: "render",
    blurb: "Client, server, static: where your HTML gets made.",
    body: [
      "<b>Client-side rendering</b> (CSR) sends an almost empty HTML page and JavaScript builds it in the browser: simple to host, but slow first paint and weaker SEO. <b>Server-side rendering</b> (SSR) builds HTML on each request: fast to show, fresh data, but needs a server. <b>Static generation</b> (SSG) builds HTML once at deploy time: fastest, but data is only as fresh as the last build.",
      "Modern frameworks like Next.js mix them per page: a static marketing page, a server-rendered product page, a client-heavy dashboard. <b>Hydration</b> is the step where JavaScript makes server-rendered HTML interactive, and it's a common performance cost.",
    ],
    keyPoints: [
      "CSR: build in the browser. SSR: build per request. SSG: build at deploy.",
      "Choose per page, based on freshness and speed needs.",
      "Hydration makes server HTML interactive, at a cost.",
    ],
    hint: "Pick a strategy and watch when the content appears and when the page becomes interactive. Timings are illustrative.",
    quiz: [
      {
        question: "A blog with posts that change weekly, where SEO matters most. Best default?",
        options: [
          "Client-side rendering",
          "Static generation, rebuilt or revalidated when posts change",
          "Server-side rendering on every request",
        ],
        answer: 1,
        wrong: [
          "Slow first paint and weaker SEO.",
          "",
          "Works, but wastes server time on content that rarely changes.",
        ],
        why: "Static pages are fastest and crawlable; revalidation keeps them fresh enough.",
      },
      {
        question: "A logged-in dashboard with live, personal data. Best fit?",
        options: [
          "Static generation",
          "Server rendering for the shell plus client fetching for live data",
          "A PDF",
        ],
        answer: 1,
        wrong: ["Personal, changing data can't be built once at deploy.", "", ""],
        why: "Personal and live data needs request-time or client-side work.",
      },
      {
        question: "What is hydration?",
        options: [
          "Compressing images",
          "JavaScript attaching event handlers and state to server-rendered HTML",
          "Caching API data",
        ],
        answer: 1,
        wrong: ["", "", ""],
        why: "Until hydration finishes, the page can look ready but not respond.",
      },
    ],
    mission: {
      title: "Strategy map",
      steps: [
        "List 6 pages of an app you'd build and pick CSR, SSR or SSG for each, with a reason",
        "Build one static and one server-rendered page in Next.js",
        "Compare their load in Chrome DevTools' Performance panel",
      ],
    },
    links: [
      {
        label: "web.dev: Rendering on the web",
        url: "https://web.dev/articles/rendering-on-the-web",
      },
      {
        label: "Next.js docs",
        url: "https://nextjs.org/docs",
      },
    ],
  },
  {
    kind: "lesson",
    id: "server-components",
    world: "w21",
    title: "Server Components",
    demo: "rsc",
    blurb: "Run components on the server and ship less JavaScript.",
    body: [
      "<b>React Server Components</b> (RSC) run only on the server: they can read databases or files directly, and their code is never sent to the browser. <b>Client Components</b>, marked with <code>\"use client\"</code>, run in the browser and can use state, effects and event handlers.",
      "The skill is drawing the boundary: keep most of the tree as server components, and push <code>\"use client\"</code> down to the small interactive leaves (a Like button, a carousel). Everything a client component imports joins the browser bundle, so a <code>\"use client\"</code> at the top of a page makes the whole page client-side.",
    ],
    keyPoints: [
      "Server components: data access, zero browser JavaScript.",
      "Client components: state, effects, events.",
      "Push \"use client\" down to the interactive leaves.",
    ],
    hint: "Toggle \"use client\" on parts of the product page and watch the JavaScript sent to the browser.",
    quiz: [
      {
        question: "A product page puts \"use client\" at the very top because one Like button needs state. Problem?",
        options: [
          "None",
          "The whole page and its imports become client JavaScript; only the Like button needed it",
          "Server components can't show images",
        ],
        answer: 1,
        wrong: ["It works, but ships far more JavaScript than needed.", "", ""],
        why: "Move \"use client\" to the Like button; keep the rest on the server.",
      },
      {
        question: "Which can a Server Component do?",
        options: [
          "useState and onClick handlers",
          "Read from a database directly",
          "Access window.localStorage",
        ],
        answer: 1,
        wrong: ["Those need the browser: client components.", "", "There's no window on the server."],
        why: "Server components run where your data is.",
      },
      {
        question: "Why do server components reduce bundle size?",
        options: [
          "They are minified more",
          "Their code and dependencies never ship to the browser",
          "They use less CSS",
        ],
        answer: 1,
        wrong: ["", "", ""],
        why: "Only client components (and their imports) end up in the bundle.",
      },
    ],
    mission: {
      title: "Draw the boundary",
      steps: [
        "Build a Next.js page that fetches data in a server component",
        "Add one interactive client component (a Like button) as a leaf",
        "Check the bundle with the Next.js build output and compare with an all-client version",
      ],
    },
    links: [
      {
        label: "React: Server Components",
        url: "https://react.dev/reference/rsc/server-components",
      },
      {
        label: "React: 'use client'",
        url: "https://react.dev/reference/rsc/use-client",
      },
    ],
  },
  {
    kind: "lesson",
    id: "code-splitting",
    world: "w21",
    title: "Routing & Code Splitting",
    demo: "bundles",
    blurb: "Load only the code the current page needs.",
    body: [
      "If an app ships all its JavaScript at once, the first screen waits for code it doesn't need yet: the settings page, the chart library, the rich-text editor. <b>Code splitting</b> cuts the bundle into chunks that load on demand.",
      "Frameworks split by <b>route</b> automatically. You can also split heavy components with <code>React.lazy</code> and dynamic <code>import()</code>, loading them when the user opens that feature. Keep an eye on the <b>initial bundle</b>, the code needed before anything is interactive, because it hits LCP and INP directly.",
    ],
    keyPoints: [
      "Split by route first; frameworks often do it for you.",
      "Lazy-load heavy, rarely used features.",
      "Watch the initial bundle size: it delays interactivity.",
    ],
    hint: "Lazy-load the heavy features and watch the initial download shrink. Sizes are example numbers.",
    quiz: [
      {
        question: "A 400 KB chart library is used only on the Reports page, but loads on the home page. Fix?",
        options: [
          "Minify it more",
          "Load it only on the Reports route (route splitting or dynamic import)",
          "Use a CDN",
        ],
        answer: 1,
        wrong: [
          "Still 400 KB the home page doesn't need.",
          "",
          "Faster delivery, but still unneeded code on the home page.",
        ],
        why: "Code that isn't needed yet shouldn't be in the initial bundle.",
      },
      {
        question: "What does React.lazy(() => import(\"./Editor\")) do?",
        options: [
          "Makes Editor render slower",
          "Loads the Editor's code only when it's first rendered",
          "Removes Editor from the app",
        ],
        answer: 1,
        wrong: ["", "", ""],
        why: "It creates a separate chunk fetched on demand (with a Suspense fallback).",
      },
      {
        question: "Which metric does a huge initial bundle hurt most directly?",
        options: ["CLS", "INP and time to interactive", "Image quality"],
        answer: 1,
        wrong: ["Layout shift isn't caused by bundle size.", "", ""],
        why: "The main thread is busy parsing and running code before it can respond.",
      },
    ],
    mission: {
      title: "Bundle diet",
      steps: [
        "Run a bundle analyser on one of your projects",
        "Lazy-load the two heaviest features",
        "Measure the initial bundle size and LCP before and after",
      ],
    },
    links: [
      {
        label: "React: lazy",
        url: "https://react.dev/reference/react/lazy",
      },
      {
        label: "MDN: Dynamic import()",
        url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/import",
      },
    ],
  },
];

export default stops;
