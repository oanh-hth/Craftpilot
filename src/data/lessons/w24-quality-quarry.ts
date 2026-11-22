/* Moved from the reference app by scripts/extract-content.mjs. Edit freely: this file is now the source. */
import type { Stop } from "../types.ts";

/** Quality Quarry: Testing, CI/CD, monitoring & security */
const stops: Stop[] = [
  {
    kind: "lesson",
    id: "testing-strategy",
    world: "w24",
    title: "Testing Strategy",
    demo: "testmix",
    blurb: "Test what users do, mostly with integration tests.",
    body: [
      "Tests come in layers: <b>static</b> checks (TypeScript, ESLint) catch typos for free; <b>unit</b> tests check small pure functions; <b>integration</b> tests render components together and use them like a user would; <b>end-to-end</b> (E2E) tests drive a real browser through whole flows.",
      "The <b>testing trophy</b> suggests most of your effort in integration tests: they give the most confidence per minute of test time. Test behaviour, not implementation: <i>\"clicking Add shows the item in the cart\"</i>, not <i>\"setState was called\"</i>. Tools: Vitest, Testing Library and Playwright.",
    ],
    keyPoints: [
      "Static, unit, integration, E2E: each catches different bugs.",
      "Most effort in integration tests.",
      "Test behaviour users see, not internals.",
    ],
    hint: "Change the test mix and watch confidence and test-suite speed.",
    quiz: [
      {
        question: "Which test is most valuable for a checkout form?",
        options: [
          "A unit test that the component's state variable updates",
          "An integration test that fills the form, submits it and sees the confirmation",
          "A snapshot of the HTML",
        ],
        answer: 1,
        wrong: [
          "It tests internals; it breaks on refactors and misses real bugs.",
          "",
          "Snapshots break often and say little about behaviour.",
        ],
        why: "Test what the user does and sees.",
      },
      {
        question: "Your E2E suite takes 40 minutes and is flaky. Better balance?",
        options: [
          "Add more E2E tests",
          "Keep a few E2E tests for critical flows, move most checks to integration tests",
          "Delete all tests",
        ],
        answer: 1,
        wrong: ["Slower and flakier.", "", ""],
        why: "E2E for the critical paths, integration for breadth.",
      },
      {
        question: "Which layer catches \"called a function with the wrong argument type\" for free?",
        options: ["E2E tests", "Static checks with TypeScript", "Manual QA"],
        answer: 1,
        wrong: ["Expensive way to find a typo.", "", ""],
        why: "The type checker catches it before anything runs.",
      },
    ],
    mission: {
      title: "Test suite",
      steps: [
        "Add Vitest and Testing Library to a React project",
        "Write 3 integration tests for a real user flow",
        "Add one Playwright E2E test for the most critical path",
      ],
    },
    links: [
      {
        label: "Kent C. Dodds: The testing trophy",
        url: "https://kentcdodds.com/blog/the-testing-trophy-and-testing-classifications",
      },
      {
        label: "Testing Library",
        url: "https://testing-library.com/",
      },
      {
        label: "Playwright",
        url: "https://playwright.dev/",
      },
    ],
  },
  {
    kind: "lesson",
    id: "ci-cd",
    world: "w24",
    title: "Tooling & CI/CD",
    demo: "pipeline",
    blurb: "Let robots check every change before it ships.",
    body: [
      "<b>Continuous integration</b> (CI) runs checks on every pull request: install, lint, type-check, test and build. If any step fails, the change can't be merged. <b>Continuous delivery</b> (CD) then deploys automatically, often with a <b>preview deployment</b> for each pull request so reviewers can click through the change.",
      "Local tooling supports it: <b>Prettier</b> formats code, <b>ESLint</b> catches bugs and enforces rules, and pre-commit hooks run quick checks before code leaves your machine. The goal is boring, reliable releases.",
    ],
    keyPoints: [
      "CI on every PR: lint, type-check, test, build.",
      "A red pipeline blocks the merge.",
      "Preview deploys let reviewers try the change.",
    ],
    hint: "Run the pipeline, then inject a problem at a stage and see where it stops.",
    quiz: [
      {
        question: "A teammate merged code that breaks the build in production. What would have prevented it?",
        options: [
          "Code review only",
          "A CI pipeline that runs the build and tests and blocks merging on failure",
          "Deploying less often",
        ],
        answer: 1,
        wrong: ["Humans miss things; machines don't get tired.", "", "Slower releases, same risk."],
        why: "Required CI checks stop broken code before merge.",
      },
      {
        question: "What does a preview deployment give reviewers?",
        options: [
          "Faster builds",
          "A live URL of the pull request's version to click through",
          "Automatic approval",
        ],
        answer: 1,
        wrong: ["", "", ""],
        why: "Reviewers can see and use the change, not just read the diff.",
      },
      {
        question: "Which order makes sense for CI steps?",
        options: [
          "Deploy → test → lint",
          "Install → lint & type-check → test → build → deploy",
          "Build → deploy → lint",
        ],
        answer: 1,
        wrong: ["", "", ""],
        why: "Cheap, fast checks first; deploy only when everything passes.",
      },
    ],
    mission: {
      title: "Your pipeline",
      steps: [
        "Add ESLint, Prettier and a type-check script to a project",
        "Create a GitHub Actions workflow that runs lint, type-check, test and build on pull requests",
        "Connect the repo to Vercel or Netlify for preview deployments",
      ],
    },
    links: [
      {
        label: "GitHub Actions docs",
        url: "https://docs.github.com/en/actions",
      },
      {
        label: "ESLint",
        url: "https://eslint.org/",
      },
      {
        label: "Prettier",
        url: "https://prettier.io/",
      },
    ],
  },
  {
    kind: "lesson",
    id: "monitoring-security",
    world: "w24",
    title: "Monitoring & Security",
    demo: "xss",
    blurb: "Know when production breaks, and don't let attackers in.",
    body: [
      "After launch, you need to know what users experience. <b>Error monitoring</b> (like Sentry) reports crashes with stack traces and context; <b>real user monitoring</b> collects Core Web Vitals from real devices. Without them, you only hear about problems when users complain.",
      "Front-end security basics: never insert user content as HTML (<code>innerHTML</code>) without sanitising it, because that allows <b>cross-site scripting</b> (XSS); use <code>textContent</code> or your framework's default escaping. Add a <b>Content Security Policy</b>, keep secrets out of front-end code, and store auth tokens in secure, HttpOnly cookies rather than localStorage.",
    ],
    keyPoints: [
      "Monitor errors and real-user Web Vitals in production.",
      "Never inject user content as raw HTML: XSS.",
      "CSP, no secrets in the bundle, HttpOnly cookies for auth.",
    ],
    hint: "Post a comment containing HTML and compare unsafe innerHTML with safe text rendering. Nothing actually runs: it's a simulation.",
    quiz: [
      {
        question: "A comment box renders comments with innerHTML. A user posts <img src=x onerror=…>. What's the risk?",
        options: [
          "A broken image",
          "Cross-site scripting: their code runs in other users' browsers",
          "Nothing in modern browsers",
        ],
        answer: 1,
        wrong: [
          "The broken image is just the trigger.",
          "",
          "Browsers run inline event handlers inserted as HTML.",
        ],
        why: "Render user content as text, or sanitise it, never raw HTML.",
      },
      {
        question: "Where should a front-end store a session token?",
        options: [
          "localStorage",
          "A Secure, HttpOnly cookie set by the server",
          "A global JavaScript variable",
        ],
        answer: 1,
        wrong: [
          "Any injected script can read localStorage.",
          "",
          "Lost on reload, and readable by scripts.",
        ],
        why: "HttpOnly cookies can't be read by JavaScript, which limits XSS damage.",
      },
      {
        question: "Users report \"the page is blank sometimes\" but you can't reproduce it. What helps most?",
        options: [
          "Asking for screenshots",
          "Error monitoring that captures the crash, browser and stack trace",
          "Adding more console.log",
        ],
        answer: 1,
        wrong: ["Slow and incomplete.", "", "Logs on users' machines never reach you."],
        why: "Monitoring tells you what broke, where and for whom.",
      },
    ],
    mission: {
      title: "Production ready",
      steps: [
        "Add error monitoring (e.g. Sentry) to a deployed project",
        "Search your code for innerHTML and replace or sanitise each one",
        "Add a Content Security Policy header and check nothing breaks",
      ],
    },
    links: [
      {
        label: "OWASP: XSS prevention cheat sheet",
        url: "https://cheatsheetseries.owasp.org/cheatsheets/Cross_Site_Scripting_Prevention_Cheat_Sheet.html",
      },
      {
        label: "MDN: Content Security Policy",
        url: "https://developer.mozilla.org/en-US/docs/Web/HTTP/CSP",
      },
      {
        label: "Sentry docs",
        url: "https://docs.sentry.io/",
      },
    ],
  },
];

export default stops;
