/* Moved from the reference app by scripts/extract-content.mjs. Edit freely: this file is now the source. */
import type { Stop } from "../types.ts";

/** Engine Room: JavaScript & TypeScript */
const stops: Stop[] = [
  {
    kind: "lesson",
    id: "event-loop",
    world: "w2",
    title: "The Event Loop",
    demo: "eventloop",
    blurb: "Why setTimeout(…, 0) runs after a Promise.",
    body: [
      "JavaScript runs on <b>one thread</b> with one <b>call stack</b>. Slow things (timers, network, user input) are handed to the browser's Web APIs. When they finish, their callbacks wait in a queue.",
      "The <b>event loop</b> only takes a new task when the stack is empty. Before each new task it runs <b>every microtask</b> (Promise callbacks, <code>queueMicrotask</code>). That's why Promise callbacks beat timers, and why a long loop freezes the page: nothing else can run until the stack clears.",
    ],
    keyPoints: [
      "One call stack, one thing at a time.",
      "Microtasks (promises) drain before the next task (timers, events).",
      "Long tasks block rendering and input.",
    ],
    hint: "Step through the code and watch each callback move between the boxes.",
    quiz: [
      {
        question: "What does this print? console.log(1); setTimeout(()=>console.log(2)); Promise.resolve().then(()=>console.log(3)); console.log(4)",
        options: ["1 2 3 4", "1 4 3 2", "1 4 2 3"],
        answer: 1,
        why: "Sync code first (1, 4), then microtasks (3), then the timer task (2).",
      },
      {
        question: "Why does a heavy for-loop freeze animations?",
        options: [
          "It uses too much memory",
          "The stack never empties, so the browser can't render or handle events",
          "Animations run on the same timer",
        ],
        answer: 1,
        why: "Rendering waits for the current task to finish.",
      },
    ],
    mission: {
      title: "Predict and prove",
      steps: [
        "Write 5 snippets mixing setTimeout, Promise and await",
        "Predict each output on paper, then run them",
        "Try them in Loupe (link below) to watch the loop",
      ],
    },
    links: [
      {
        label: "Jake Archibald: In the loop (video)",
        url: "https://www.youtube.com/watch?v=cCOL7MC4Pl0",
      },
      {
        label: "MDN: Event loop",
        url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Event_loop",
      },
    ],
  },
  {
    kind: "lesson",
    id: "dom-events",
    world: "w2",
    title: "Events & Bubbling",
    demo: "bubbling",
    blurb: "A click travels down the tree and back up again.",
    body: [
      "When you click a button, the event doesn't only fire on the button. It travels from the window <b>down</b> to the target (the <b>capture</b> phase) and then <b>bubbles up</b> through every ancestor.",
      "That's what makes <b>event delegation</b> work: one listener on a list can handle clicks on every item with <code>event.target.closest('li')</code>. <code>stopPropagation()</code> stops the journey, so use it sparingly.",
    ],
    keyPoints: [
      "Capture goes down, bubbling goes up.",
      "Delegate: one listener on the parent.",
      "event.target is where it started; currentTarget is where the listener is.",
    ],
    hint: "Click the button inside the boxes. Turn on stopPropagation and click again.",
    quiz: [
      {
        question: "You attach one click listener to a <ul>. Which tells you which <li> was clicked?",
        options: ["event.currentTarget", "event.target.closest('li')", "this.parentNode"],
        answer: 1,
        why: "target is the deepest element clicked; closest finds the li it sits in.",
      },
      {
        question: "In which order do bubbling listeners run when you click the button?",
        options: ["Window, then card, then button", "Button, then card, then window", "Random"],
        answer: 1,
        why: "Bubbling goes from the target outward.",
      },
    ],
    mission: {
      title: "Delegated to-do list",
      steps: [
        "Build a to-do list with one listener on the <ul>",
        "Support delete and toggle buttons in each item",
        "Add items dynamically and confirm they work without new listeners",
      ],
    },
    links: [
      {
        label: "javascript.info: Bubbling and capturing",
        url: "https://javascript.info/bubbling-and-capturing",
      },
    ],
  },
  {
    kind: "lesson",
    id: "async-await",
    world: "w2",
    title: "Promises & Async",
    demo: "async",
    blurb: "Run independent requests in parallel, not in a line.",
    body: [
      "A <b>Promise</b> is a value that arrives later. <code>await</code> pauses your async function until it settles, without blocking the thread.",
      "A common mistake is awaiting independent requests one after another. If they don't depend on each other, start them together and wait with <code>Promise.all</code>; the total time becomes the slowest request, not the sum. AI apps do this constantly: fetch the user, their documents and settings at once.",
    ],
    keyPoints: [
      "await pauses the function, not the page.",
      "Promise.all runs independent work in parallel.",
      "Always handle errors with try/catch or .catch.",
    ],
    hint: "Run the three requests in sequence, then with Promise.all, and compare the total time.",
    quiz: [
      {
        question: "Three requests take 300ms, 500ms and 200ms. How long does Promise.all take?",
        options: ["1000ms", "500ms", "200ms"],
        answer: 1,
        why: "They run together, so you wait for the slowest one.",
      },
      {
        question: "Promise.all rejects when…",
        options: ["All promises reject", "Any one promise rejects", "Never"],
        answer: 1,
        why: "Use Promise.allSettled when you want every result, failed or not.",
      },
    ],
    mission: {
      title: "Dashboard loader",
      steps: [
        "Fetch 3 public APIs (e.g. a joke, the weather, a quote) with Promise.all",
        "Show a skeleton while loading",
        "Show a friendly error when one fails, using allSettled",
      ],
    },
    links: [
      {
        label: "javascript.info: Promises, async/await",
        url: "https://javascript.info/async",
      },
    ],
  },
  {
    kind: "lesson",
    id: "typescript",
    world: "w2",
    title: "TypeScript Shapes",
    demo: "types",
    blurb: "Types are shapes; values must fit the hole.",
    body: [
      "TypeScript checks your code before it runs. A <code>type</code> or <code>interface</code> describes a <b>shape</b>, and every value you use there must fit it: the right properties with the right types.",
      "TypeScript is <b>structural</b>: it doesn't care what a value is called, only whether its shape fits. Optional properties use <code>?</code>. In AI work you'll type API responses and tool inputs so mistakes show up in your editor instead of in production.",
    ],
    keyPoints: [
      "Types describe shapes, checked at compile time.",
      "Structural typing: if it fits, it's accepted.",
      "Type your API data at the boundaries.",
    ],
    hint: "Drop each value into the User slot and read the compiler's verdict.",
    quiz: [
      {
        question: "type P = { x: number; label?: string }. Which value is valid?",
        options: ["{ x: \"3\" }", "{ x: 3 }", "{ label: \"a\" }"],
        answer: 1,
        why: "x must be a number and is required; label is optional.",
      },
      {
        question: "When does TypeScript catch type errors?",
        options: [
          "While the code runs in the browser",
          "When you compile or edit the code",
          "Only in tests",
        ],
        answer: 1,
        why: "Types are erased at runtime; checking happens in your editor and build.",
      },
    ],
    mission: {
      title: "Type an API",
      steps: [
        "Pick a public JSON API and write types for its response",
        "Write a fetch helper that returns that type",
        "Turn on strict mode and fix every error",
      ],
    },
    links: [
      {
        label: "TypeScript Handbook",
        url: "https://www.typescriptlang.org/docs/handbook/intro.html",
      },
      {
        label: "Total TypeScript (free tutorials)",
        url: "https://www.totaltypescript.com/tutorials",
      },
    ],
  },
];

export default stops;
