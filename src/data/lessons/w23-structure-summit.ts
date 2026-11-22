/* Moved from the reference app by scripts/extract-content.mjs. Edit freely: this file is now the source. */
import type { Stop } from "../types.ts";

/** Structure Summit: Component patterns, folders & API layer */
const stops: Stop[] = [
  {
    kind: "lesson",
    id: "component-patterns",
    world: "w23",
    title: "Component Patterns",
    demo: "patterns",
    blurb: "Composition, custom hooks and context, used at the right time.",
    body: [
      "As apps grow, a few patterns keep components simple. <b>Composition</b> passes components as children instead of passing data through layers. <b>Custom hooks</b> extract reusable logic (<code>useDebounce</code>, <code>useCart</code>) from components. <b>Context</b> shares values many components need, like the theme or the current user.",
      "The common smell is <b>prop drilling</b>: passing a prop through five components that don't use it. Fix it with composition first (it's simpler), and reach for context only when data is truly needed in many places. Keep components focused: one reason to change.",
    ],
    keyPoints: [
      "Prefer composition before context.",
      "Custom hooks extract reusable logic.",
      "Context for app-wide values; avoid drilling through layers that don't care.",
    ],
    hint: "Compare prop drilling with composition and context. Watch which components have to know about the user.",
    quiz: [
      {
        question: "The user object is passed through 5 components that don't use it, just to reach Avatar. Fix?",
        options: [
          "Pass it through more components",
          "Use composition (pass <Avatar user={user}/> as a child) or context if many places need it",
          "Make user a global variable",
        ],
        answer: 1,
        wrong: ["", "", "Untracked globals break re-rendering and testing."],
        why: "Composition removes the middlemen; context helps when many components need it.",
      },
      {
        question: "Three components repeat the same 30 lines of fetch + loading + error logic. Best refactor?",
        options: [
          "Copy it into a utils.js file",
          "Extract a custom hook like useProducts()",
          "Put it all in one giant component",
        ],
        answer: 1,
        wrong: ["Logic with state needs to be a hook.", "", ""],
        why: "Custom hooks share stateful logic between components.",
      },
      {
        question: "When is context a poor choice?",
        options: [
          "For the theme",
          "For a value that changes very often and that only one small subtree needs",
          "For the logged-in user",
        ],
        answer: 1,
        wrong: ["Theme is a classic good use.", "", "Also a classic good use."],
        why: "Every consumer re-renders on change; keep frequent, local state local.",
      },
    ],
    mission: {
      title: "Refactor session",
      steps: [
        "Find prop drilling in a project and fix it with composition",
        "Extract one custom hook from duplicated logic",
        "Add a ThemeContext and use it in two components",
      ],
    },
    links: [
      {
        label: "React: Passing data deeply with context",
        url: "https://react.dev/learn/passing-data-deeply-with-context",
      },
      {
        label: "React: Reusing logic with custom hooks",
        url: "https://react.dev/learn/reusing-logic-with-custom-hooks",
      },
    ],
  },
  {
    kind: "lesson",
    id: "project-structure",
    world: "w23",
    title: "Project Structure",
    demo: "folders",
    blurb: "Organise by feature so changes stay in one place.",
    body: [
      "Small apps often group files by <b>type</b>: <code>components/</code>, <code>hooks/</code>, <code>services/</code>. As they grow, one feature gets scattered across many folders. <b>Feature-based</b> structure groups everything for a feature together: <code>features/cart/</code> holds its components, hooks, API calls and tests.",
      "Add simple <b>dependency rules</b>: shared UI (your design system) never imports from features; features don't reach into each other's internals, only their public <code>index.ts</code>. Rules like these keep a codebase changeable for years, and tools like ESLint can enforce them.",
    ],
    keyPoints: [
      "Group by feature, not by file type.",
      "Shared code never depends on feature code.",
      "Features expose a small public API (index.ts).",
    ],
    hint: "Pick a change and see how many folders you'd touch in each structure.",
    quiz: [
      {
        question: "Adding a \"favourites\" feature means editing files in 6 different top-level folders. What structure would help?",
        options: [
          "Put everything in one folder",
          "Feature-based folders, so favourites lives in features/favourites/",
          "More type folders",
        ],
        answer: 1,
        wrong: ["Chaos at scale.", "", ""],
        why: "Feature folders keep a change in one place.",
      },
      {
        question: "Your shared Button imports from features/cart. Why is that a problem?",
        options: [
          "It's not",
          "Shared UI now depends on a feature, creating tangled dependencies and possible cycles",
          "Buttons can't import anything",
        ],
        answer: 1,
        wrong: ["", "", ""],
        why: "Dependencies should point one way: features → shared, never back.",
      },
      {
        question: "What should features/cart/index.ts do?",
        options: [
          "Contain all the cart code",
          "Export only what other parts of the app may use",
          "Nothing, it's optional",
        ],
        answer: 1,
        wrong: ["", "", ""],
        why: "A small public API lets you change internals freely.",
      },
    ],
    mission: {
      title: "Restructure",
      steps: [
        "Draw the current folder tree of one of your projects",
        "Move one feature into features/<name>/ with an index.ts",
        "Add an ESLint import rule that stops shared code importing features",
      ],
    },
    links: [
      {
        label: "Bulletproof React",
        url: "https://github.com/alan2207/bulletproof-react",
      },
      {
        label: "Feature-Sliced Design",
        url: "https://feature-sliced.design/",
      },
    ],
  },
  {
    kind: "lesson",
    id: "api-errors",
    world: "w23",
    title: "API Layer & Errors",
    demo: "errorbound",
    blurb: "One place for API calls, and failures that don't break everything.",
    body: [
      "Scattering <code>fetch</code> calls across components makes changes painful. Put them in an <b>API layer</b>: typed functions like <code>getProducts()</code> that handle the base URL, auth headers, JSON parsing and errors in one place.",
      "Then plan for failure. Every data view needs <b>loading</b>, <b>empty</b>, <b>error</b> and <b>success</b> states. In React, an <b>error boundary</b> catches crashes in part of the tree and shows a fallback with a retry, so one broken widget doesn't blank the whole page. Report errors to monitoring so you hear about them.",
    ],
    keyPoints: [
      "A typed API layer: one place for URLs, auth and parsing.",
      "Every view handles loading, empty, error and success.",
      "Error boundaries contain crashes to one area.",
    ],
    hint: "Break the recommendations widget and compare the page with and without an error boundary.",
    quiz: [
      {
        question: "The API base URL changes and you must edit 40 components. What would have prevented this?",
        options: [
          "Using axios",
          "An API layer: components call typed functions, only the layer knows URLs",
          "Environment variables alone",
        ],
        answer: 1,
        wrong: ["A library doesn't stop scattering calls.", "", "Helps, but calls are still scattered."],
        why: "Centralising calls makes changes one-line edits.",
      },
      {
        question: "A crash in the recommendations widget blanks the entire page. Fix?",
        options: [
          "try/catch around the whole app",
          "Wrap the widget in an error boundary with a fallback and retry",
          "Remove the widget",
        ],
        answer: 1,
        wrong: ["try/catch doesn't catch React render errors.", "", ""],
        why: "Error boundaries isolate failures to one part of the UI.",
      },
      {
        question: "Which states should a data-driven list design and handle?",
        options: ["Success only", "Loading, empty, error and success", "Loading and success"],
        answer: 1,
        wrong: ["", "", "Empty and error still happen in real life."],
        why: "Real data is slow, missing or broken sometimes.",
      },
    ],
    mission: {
      title: "Resilient data",
      steps: [
        "Create an api/ module with typed functions for your app's endpoints",
        "Add loading, empty and error states to one list",
        "Wrap a risky widget in an error boundary with a retry button",
      ],
    },
    links: [
      {
        label: "React: Error boundaries",
        url: "https://react.dev/reference/react/Component#catching-rendering-errors-with-an-error-boundary",
      },
      {
        label: "react-error-boundary",
        url: "https://github.com/bvaughn/react-error-boundary",
      },
    ],
  },
];

export default stops;
