/* Moved from the reference app by scripts/extract-content.mjs. Edit freely: this file is now the source. */
import type { Stop } from "../types.ts";

/** Co-pilot Cove: AI-assisted development */
const stops: Stop[] = [
  {
    kind: "lesson",
    id: "ai-specs",
    world: "w25",
    title: "Specs Before Code",
    demo: "aispec",
    blurb: "A clear spec gets you the code you meant, not the code AI guessed.",
    body: [
      "\"Build me a todo app\" lets the AI make hundreds of decisions for you: framework, data model, folder structure, error handling. Some will be wrong for your project, and you won't notice until later. A <b>spec</b> makes those decisions yours.",
      "A good spec for AI covers: the <b>goal</b> and who it's for, the <b>scope</b> (and what's out of scope), the <b>data model</b>, <b>constraints</b> (stack, conventions, files to touch), and <b>acceptance criteria</b>: how you'll know it's done. Writing it takes 10 minutes and saves hours of rework. It's also exactly what a tech lead writes for a human developer.",
    ],
    keyPoints: [
      "A vague prompt hands your decisions to the AI.",
      "Spec: goal, scope and non-goals, data model, constraints, acceptance criteria.",
      "Acceptance criteria tell you, and the AI, when it's done.",
    ],
    hint: "Start from a vague request, add the parts of a spec, and watch what the AI would have to guess shrink.",
    quiz: [
      {
        question: "You ask AI to \"add favourites\" and it creates a new database table, a new API and a global store you didn't want. What would have prevented this?",
        options: [
          "A more polite prompt",
          "A spec with scope, constraints (use the existing notes table and TanStack Query) and non-goals",
          "A bigger AI model",
        ],
        answer: 1,
        wrong: [
          "Tone doesn't fix missing decisions.",
          "",
          "A smarter model still has to guess what you want.",
        ],
        why: "Constraints and non-goals stop the AI from inventing architecture.",
      },
      {
        question: "Which is a good acceptance criterion?",
        options: [
          "\"It should work well.\"",
          "\"Tapping the star toggles the favourite instantly, survives a reload, and is reachable with the keyboard.\"",
          "\"Use clean code.\"",
        ],
        answer: 1,
        wrong: ["Not testable.", "", "Not specific or checkable."],
        why: "Concrete, testable behaviour you (and tests) can verify.",
      },
      {
        question: "Why list non-goals in a spec?",
        options: [
          "To make it longer",
          "To stop the AI from doing extra work you'd have to review and undo",
          "AI tools require it",
        ],
        answer: 1,
        wrong: ["", "", ""],
        why: "AI tends to over-build; non-goals keep the change small.",
      },
    ],
    mission: {
      title: "Spec a feature for Phòng Trữ Đồ",
      steps: [
        "Pick a new feature for your room app, e.g. a shopping list built from expiring items and the rebuy rule, or a monthly budget that makes Miso complain",
        "Write a one-page spec: goal, scope and non-goals, which fields it adds to the Item type in src/domain/types.ts, constraints, and acceptance criteria written as test names",
        "Give the same AI both the spec and the one-line prompt, and compare the two results",
      ],
    },
    links: [
      {
        label: "Anthropic: Claude Code best practices",
        url: "https://www.anthropic.com/engineering/claude-code-best-practices",
      },
      {
        label: "Anthropic: Prompt engineering overview",
        url: "https://docs.anthropic.com/en/docs/build-with-claude/prompt-engineering/overview",
      },
    ],
  },
  {
    kind: "lesson",
    id: "ai-small-steps",
    world: "w25",
    title: "Small Steps & Context",
    demo: "aisteps",
    blurb: "Changes small enough to actually review, with the right context.",
    body: [
      "The bigger the AI's change, the less carefully you'll review it, and the more mistakes slip through. Break features into <b>small steps</b>: one component, one endpoint, one migration at a time, each with a quick check (it runs, tests pass) before the next.",
      "Give the AI the right <b>context</b>: the relevant files, your conventions, and a project <b>rules file</b> (for example <code>CLAUDE.md</code>) with your stack, folder structure and do's and don'ts, so you don't repeat them in every prompt. Commit after each good step, so you can always roll back a bad one.",
    ],
    keyPoints: [
      "Small, reviewable steps beat one giant change.",
      "Give context: relevant files, conventions, a project rules file.",
      "Commit after every good step so you can roll back.",
    ],
    hint: "Change the size of each AI step and see how review quality and slipped bugs change (illustrative model). Then look at the feature broken into steps.",
    quiz: [
      {
        question: "AI produced a 1,200-line change across 25 files. What's the best move?",
        options: [
          "Accept it if the app runs",
          "Roll it back and redo it in smaller steps you can review",
          "Ask AI to review its own change",
        ],
        answer: 1,
        wrong: [
          "\"It runs\" says nothing about hidden bugs or security issues.",
          "",
          "Useful as an extra check, but it doesn't replace your review.",
        ],
        why: "If you can't review it properly, you don't really own it.",
      },
      {
        question: "What belongs in a project rules file like CLAUDE.md?",
        options: [
          "Your passwords",
          "Stack, folder structure, conventions, commands to run tests, and things to avoid",
          "The full source code",
        ],
        answer: 1,
        wrong: ["Never put secrets in it.", "", "The AI can read files; rules are about conventions."],
        why: "It gives every session the same ground rules.",
      },
      {
        question: "Why commit after each good AI step?",
        options: [
          "To get more GitHub stars",
          "So a bad next step can be undone without losing the good work",
          "Commits make code faster",
        ],
        answer: 1,
        wrong: ["", "", ""],
        why: "Small commits are your safety net.",
      },
    ],
    mission: {
      title: "CLAUDE.md and a step plan for the room app",
      steps: [
        "Write a CLAUDE.md for oanh-hth/room: the stack (TypeScript, Express 5, zod 4, React 19, Vite, Vitest), the folders (src/domain pure functions, src/server, src/client), the commands (npm run check, npm run typecheck) and the rules (never edit tests/ or solutions/)",
        "Break your spec'd feature into 4–6 steps: domain function and tests first, then the API, then the component",
        "Build it with AI one step at a time, running npm run check and committing after each step",
      ],
    },
    links: [
      {
        label: "Claude Code: Memory and CLAUDE.md",
        url: "https://docs.anthropic.com/en/docs/claude-code/memory",
      },
      {
        label: "Anthropic: Claude Code best practices",
        url: "https://www.anthropic.com/engineering/claude-code-best-practices",
      },
    ],
  },
  {
    kind: "lesson",
    id: "ai-code-review",
    world: "w25",
    title: "Reviewing AI Code",
    demo: "aireview",
    blurb: "Read every change like a senior engineer, because you're the one shipping it.",
    body: [
      "AI-written code often looks confident and clean while hiding problems. Typical mistakes: <b>invented APIs</b> or wrong library versions, missing <b>edge cases</b> (empty lists, errors, slow networks), <b>accessibility</b> gaps, <b>security</b> issues like rendering user input as HTML, <b>duplicated logic</b> that already exists in your codebase, and <b>over-engineering</b>.",
      "Review with a checklist: does it do what the spec says, and nothing more? What happens when data is missing or the request fails? Can a keyboard user use it? Would I be able to explain every line? If not, ask the AI to explain or simplify, or rewrite that part yourself.",
    ],
    keyPoints: [
      "Looks clean ≠ correct: check edge cases, errors, a11y, security.",
      "Watch for invented APIs, duplication and over-engineering.",
      "If you can't explain a line, don't ship it.",
    ],
    hint: "Click every line you think has a problem, then check your review. There are 5 planted issues.",
    quiz: [
      {
        question: "AI uses a function useFetchy() that you can't find in your project or its libraries. What is it probably?",
        options: [
          "A new React feature",
          "An invented (hallucinated) API: check the docs and replace it",
          "A browser built-in",
        ],
        answer: 1,
        wrong: ["React features are documented; check before trusting.", "", ""],
        why: "AI sometimes invents plausible-sounding APIs.",
      },
      {
        question: "An AI component renders a list but has no loading, empty or error handling. Ship it?",
        options: [
          "Yes, it works with good data",
          "No: ask for (or add) loading, empty and error states first",
          "Yes, errors are rare",
        ],
        answer: 1,
        wrong: [
          "Real data is slow, empty or broken sometimes.",
          "",
          "Rare errors still happen to real users.",
        ],
        why: "Happy-path-only code is the most common AI review finding.",
      },
      {
        question: "The AI added a new formatDate() helper, but your project already has one. Why does it matter?",
        options: [
          "It doesn't",
          "Duplicates drift apart and cause inconsistent behaviour; reuse the existing helper",
          "Two helpers are faster",
        ],
        answer: 1,
        wrong: ["", "", ""],
        why: "Give the AI your existing utilities as context, and catch duplicates in review.",
      },
    ],
    mission: {
      title: "Review AI code against your own solution",
      steps: [
        "Write your own 8-point review checklist for AI-written code",
        "Ask AI to implement one room-app stub you haven't done yet (for example isRebuy in src/domain/rebuy.ts) and review it with the checklist before running the tests",
        "Compare it with solutions/src/domain/ and log what the AI missed, what it overcomplicated and what your tests caught",
      ],
    },
    links: [
      {
        label: "Google: Code review developer guide",
        url: "https://google.github.io/eng-practices/review/",
      },
      {
        label: "OWASP: XSS prevention cheat sheet",
        url: "https://cheatsheetseries.owasp.org/cheatsheets/Cross_Site_Scripting_Prevention_Cheat_Sheet.html",
      },
    ],
  },
  {
    kind: "lesson",
    id: "ai-testing",
    world: "w25",
    title: "Testing AI Code",
    demo: "aitests",
    blurb: "Tests are your contract with the AI. Make sure they can actually fail.",
    body: [
      "Tests turn your acceptance criteria into something a machine checks. A powerful workflow: <b>you</b> decide what to test (from the spec), the AI writes the tests, you check them, and then the AI writes code until they pass.",
      "But AI-written tests can be weak: they may only test the happy path, mirror the implementation, or assert nothing meaningful. Check them with a simple trick: <b>break the code on purpose</b> and see if a test fails. If everything still passes, the tests aren't protecting you. (This is the idea behind mutation testing.)",
    ],
    keyPoints: [
      "You decide what to test; AI can write the test code.",
      "Weak tests pass even when the code is broken.",
      "Break the code on purpose: a good test suite turns red.",
    ],
    hint: "Introduce a bug into the function, then see which of the AI-written tests catch it.",
    quiz: [
      {
        question: "You change > to >= in the code by mistake and all 12 tests still pass. What does that tell you?",
        options: [
          "The code is fine",
          "The tests don't cover that boundary; add a test for it",
          "Tests should never fail",
        ],
        answer: 1,
        wrong: ["The behaviour changed and nothing noticed.", "", ""],
        why: "A test suite that can't detect a bug isn't protecting you.",
      },
      {
        question: "Which test is weakest?",
        options: [
          "expect(nextReview(card, 'good')).toEqual({ stage: 3, dueInDays: 7 })",
          "expect(nextReview(card, 'good')).toBeDefined()",
          "expect(nextReview(card, 'again').stage).toBe(1)",
        ],
        answer: 1,
        wrong: ["Specific and meaningful.", "", "Specific about one behaviour."],
        why: "toBeDefined passes for almost any wrong answer.",
      },
      {
        question: "Best order when building with AI?",
        options: [
          "AI writes code, then tests that match whatever it wrote",
          "Decide the behaviour, write or check tests, then let AI write code until they pass",
          "Skip tests if the AI is good",
        ],
        answer: 1,
        wrong: ["Tests written to match the code just confirm its bugs.", "", ""],
        why: "Tests first make them a real contract.",
      },
    ],
    mission: {
      title: "Test the tests in the room app",
      steps: [
        "Open src/domain/dormant.ts after finishing it, and break it 3 ways: change > to >= in the idle check, remove 'yarn' from LONG_IDLE, ignore the snooze",
        "Run npm run check 2 and note which tests in tests/part2/dormant.test.ts turn red",
        "For your new feature, ask AI to write the tests, then break your code the same way and add tests for every bug that slipped through",
      ],
    },
    links: [
      {
        label: "Vitest",
        url: "https://vitest.dev/",
      },
      {
        label: "Kent C. Dodds: Write tests",
        url: "https://kentcdodds.com/blog/write-tests",
      },
    ],
  },
  {
    kind: "lesson",
    id: "ai-debugging",
    world: "w25",
    title: "Debug First, Then Ask",
    demo: "aidebug",
    blurb: "Find the cause yourself first; then ask AI with a sharp bug report.",
    body: [
      "Pasting \"it doesn't work\" into an AI often starts a loop of random fixes that add new bugs. Debug first: <b>reproduce</b> the bug, <b>read</b> the error and the console, form a <b>hypothesis</b>, <b>isolate</b> it (logs, breakpoints, smaller input), then <b>fix</b> and add a test so it never returns.",
      "When you do ask AI, write a proper bug report: what you expected, what actually happened, the exact error, steps to reproduce, the relevant code, and what you already tried. You'll get far better answers, and you'll often find the bug while writing it.",
    ],
    keyPoints: [
      "Reproduce, read, hypothesise, isolate, fix, test.",
      "Spend 15–20 minutes yourself before asking.",
      "A good bug report: expected, actual, error, steps, code, what you tried.",
    ],
    hint: "Solve the bug by choosing your next debugging step, then build a bug report for AI and compare it with a vague one.",
    quiz: [
      {
        question: "The app crashes after you click Save. What's the best first step?",
        options: [
          "Paste \"Save is broken, fix it\" into AI",
          "Reproduce it and read the exact error in the console",
          "Rewrite the Save feature",
        ],
        answer: 1,
        wrong: ["Without the error, the AI can only guess.", "", "You don't know the cause yet."],
        why: "The error message and stack trace usually point to the cause.",
      },
      {
        question: "AI's fix creates a new bug, and its next fix creates another. What should you do?",
        options: [
          "Keep asking for fixes",
          "Stop, roll back to the last good commit, and find the root cause yourself",
          "Switch to a different AI",
        ],
        answer: 1,
        wrong: [
          "Fix loops pile up changes nobody understands.",
          "",
          "Another model can loop just the same.",
        ],
        why: "Roll back, understand, then fix once, with a test.",
      },
      {
        question: "Which bug report gets the best help?",
        options: [
          "\"The list is wrong.\"",
          "\"Expected 3 due cards, got 0. Steps: add 3 notes, open Review. No console error. Started after I changed srs.js line 40. Tried clearing storage.\"",
          "\"Please fix my app, urgent!!\"",
        ],
        answer: 1,
        wrong: ["No details to work with.", "", "Urgency isn't information."],
        why: "Expected vs actual, steps, context and what you tried narrow it down fast.",
      },
    ],
    mission: {
      title: "Debug log for the room app",
      steps: [
        "Next time a room-app test or the app breaks, debug for 20 minutes before asking AI. Classic traps here: toISOString() uses UTC, so dates shift by a day in Vietnam (UTC+7), and 'đ' does not lose its mark with normalize('NFD')",
        "Write the bug report even if you solve it yourself: expected, actual, steps, the failing test, what you tried",
        "Add a test that would have caught the bug",
      ],
    },
    links: [
      {
        label: "Chrome DevTools: Debug JavaScript",
        url: "https://developer.chrome.com/docs/devtools/javascript",
      },
      {
        label: "How to report bugs effectively",
        url: "https://www.chiark.greenend.org.uk/~sgtatham/bugs.html",
      },
    ],
  },
];

export default stops;
