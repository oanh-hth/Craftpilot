/* Moved from the reference app by scripts/extract-content.mjs. Edit freely: this file is now the source. */
import type { Stop } from "../types.ts";

/** System Studio: Design systems in code */
const stops: Stop[] = [
  {
    kind: "lesson",
    id: "ds-component-api",
    world: "w20",
    title: "Component API Design",
    demo: "apidesign",
    blurb: "Props that are easy to use right and hard to use wrong.",
    body: [
      "A component's <b>API</b> is its props. A good API makes the common case easy and the wrong case impossible. A classic mistake is <b>boolean soup</b>: <code>&lt;Button primary secondary large small&gt;</code> allows nonsense like a button that is both primary and secondary, large and small.",
      "Prefer <b>variant props</b> with a fixed set of values (<code>variant=\"primary\" size=\"lg\"</code>), use <b>composition</b> with <code>children</code> instead of a prop for every piece of content, and mirror the names designers use in Figma variants. Good APIs are typed with TypeScript so mistakes show up in the editor.",
    ],
    keyPoints: [
      "Variant props beat boolean soup.",
      "Use children and composition for flexible content.",
      "Type props so wrong usage fails in the editor.",
    ],
    hint: "Compare the two APIs. Count how many impossible combinations each one allows.",
    quiz: [
      {
        question: "Which Button API is easiest to use correctly?",
        options: [
          "<Button isPrimary isLarge isOutline>",
          "<Button variant=\"primary\" size=\"lg\">",
          "<Button style=\"primary-large\">",
        ],
        answer: 1,
        wrong: [
          "Booleans can contradict each other, like primary and outline at once.",
          "",
          "A free string has no type checking or autocomplete.",
        ],
        why: "Each variant prop has a fixed set of values, so impossible states can't be expressed.",
      },
      {
        question: "A Card needs a title, image, body and optional footer in different layouts. Best API?",
        options: [
          "20 props: title, image, body, footerText, footerButtonLabel…",
          "Composition: <Card><Card.Image/><Card.Body/>…</Card>",
          "One giant config object prop",
        ],
        answer: 1,
        wrong: [
          "Prop explosion: every new layout needs new props.",
          "",
          "Hard to read and type; still rigid.",
        ],
        why: "Composition lets each screen arrange the parts it needs.",
      },
      {
        question: "Why match prop names to Figma variant properties?",
        options: [
          "Figma requires it",
          "Designers and developers share one vocabulary, so handoff maps 1:1 to code",
          "It makes components faster",
        ],
        answer: 1,
        wrong: ["", "", ""],
        why: "\"variant=Secondary, size=M\" means the same thing in both tools.",
      },
    ],
    mission: {
      title: "Design an API",
      steps: [
        "Write the TypeScript props type for a Button and an Alert in your design system",
        "Refactor one boolean-soup component you've written into variant props",
        "Use composition (children or sub-components) for a Card",
      ],
    },
    links: [
      {
        label: "React: Passing props to a component",
        url: "https://react.dev/learn/passing-props-to-a-component",
      },
      {
        label: "patterns.dev: Compound pattern",
        url: "https://www.patterns.dev/react/compound-pattern/",
      },
    ],
  },
  {
    kind: "lesson",
    id: "ds-theming",
    world: "w20",
    title: "Theming in Code",
    demo: "themecode",
    blurb: "Swap themes by changing tokens, never components.",
    body: [
      "In code, design tokens usually become <b>CSS custom properties</b>. Components only use <b>semantic tokens</b> (<code>var(--color-action)</code>), never raw colours. A theme is just a different set of values for those semantic tokens.",
      "That lets one component library support light, dark, high-contrast and even other brands. Switch themes with a data attribute on the root, like <code>[data-theme=\"dark\"]</code>, and respect the user's system setting with <code>prefers-color-scheme</code>.",
    ],
    keyPoints: [
      "Components use semantic tokens only.",
      "A theme = a new set of token values.",
      "Switch with a root attribute; respect system preferences.",
    ],
    hint: "Switch themes and notice the component CSS never changes, only the token values.",
    quiz: [
      {
        question: "Adding dark mode requires editing 140 component files. What went wrong?",
        options: [
          "Dark mode is always that hard",
          "Components used raw colour values instead of semantic tokens",
          "There are too many components",
        ],
        answer: 1,
        wrong: [
          "With semantic tokens it's one file.",
          "",
          "The count isn't the problem; the coupling is.",
        ],
        why: "Semantic tokens isolate components from the actual colour values.",
      },
      {
        question: "Where should --color-action be defined for a dark theme?",
        options: [
          "Inside every Button's CSS",
          "In a theme block like [data-theme=\"dark\"] { --color-action: … }",
          "In each page",
        ],
        answer: 1,
        wrong: ["That duplicates the theme into every component.", "", ""],
        why: "One theme block redefines the tokens; everything updates.",
      },
      {
        question: "A user's OS is in dark mode and they never picked a theme. What should happen?",
        options: ["Show light mode", "Follow prefers-color-scheme: dark", "Ask with a popup"],
        answer: 1,
        wrong: ["", "", "Unnecessary friction; respect the system setting."],
        why: "Default to the system preference; let users override it.",
      },
    ],
    mission: {
      title: "Themeable library",
      steps: [
        "Turn your Figma variables into CSS custom properties: primitive and semantic",
        "Make Button, Input and Card use only semantic tokens",
        "Add dark and high-contrast themes with a root attribute",
      ],
    },
    links: [
      {
        label: "MDN: Using CSS custom properties",
        url: "https://developer.mozilla.org/en-US/docs/Web/CSS/Using_CSS_custom_properties",
      },
      {
        label: "MDN: prefers-color-scheme",
        url: "https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-color-scheme",
      },
    ],
  },
  {
    kind: "lesson",
    id: "ds-a11y-components",
    world: "w20",
    title: "Accessible Components",
    demo: "a11ytabs",
    blurb: "Build tabs, dialogs and menus the way assistive tech expects.",
    body: [
      "Custom widgets (tabs, menus, dialogs, comboboxes) need more than looks. The <b>WAI-ARIA Authoring Practices</b> describe the expected roles, states and keyboard behaviour for each: tabs use <code>role=\"tablist\"</code>, <code>role=\"tab\"</code> and arrow keys; a dialog moves focus inside, traps it, and returns it on close.",
      "Get these right once in your design system and every product team inherits them. Many teams build on headless libraries like Radix or React Aria, which handle the hard keyboard and focus logic while you supply the styles.",
    ],
    keyPoints: [
      "Follow the ARIA Authoring Practices for each widget.",
      "Keyboard: arrows inside widgets, Tab between them, Escape closes.",
      "Headless libraries handle the hard parts; you style them.",
    ],
    hint: "Use the keyboard on the tabs: Tab to focus, then the arrow keys. Compare with the broken version.",
    quiz: [
      {
        question: "In an accessible tabs component, how do users switch tabs with the keyboard?",
        options: [
          "Tab key moves through every tab",
          "Arrow keys move between tabs; Tab moves into the panel",
          "Only with the mouse",
        ],
        answer: 1,
        wrong: ["That's the pattern for a list of buttons, not tabs.", "", ""],
        why: "Arrows inside the tablist, Tab to move on: the APG tabs pattern.",
      },
      {
        question: "A modal opens but keyboard focus stays on the page behind it. What's missing?",
        options: [
          "A higher z-index",
          "Moving focus into the dialog, trapping it there, and restoring it on close",
          "A darker backdrop",
        ],
        answer: 1,
        wrong: ["Visual stacking doesn't move focus.", "", "Looks don't affect focus."],
        why: "Focus management is the core of an accessible dialog.",
      },
      {
        question: "Why do many design systems use Radix or React Aria?",
        options: [
          "They're the only way to style components",
          "They solve keyboard, focus and ARIA behaviour so the team can focus on styling",
          "They make bundles smaller",
        ],
        answer: 1,
        wrong: ["", "", ""],
        why: "Headless primitives give you tested behaviour without imposing a look.",
      },
    ],
    mission: {
      title: "Accessible tabs",
      steps: [
        "Build a Tabs component following the APG tabs pattern",
        "Test it with only the keyboard and with a screen reader",
        "Rebuild it on Radix Tabs and compare the code",
      ],
    },
    links: [
      {
        label: "WAI-ARIA Authoring Practices Guide",
        url: "https://www.w3.org/WAI/ARIA/apg/",
      },
      {
        label: "Radix Primitives",
        url: "https://www.radix-ui.com/primitives",
      },
    ],
  },
  {
    kind: "lesson",
    id: "ds-storybook",
    world: "w20",
    title: "Docs with Storybook",
    demo: "storybook",
    blurb: "A workshop where every component and state lives on its own.",
    body: [
      "<b>Storybook</b> is a workshop for components. Each <b>story</b> renders one component in one state (Primary, Disabled, Loading, Long label). <b>Controls</b> let anyone change props live, and <b>Docs</b> pages generate usage tables from your TypeScript types.",
      "Stories double as tests: <b>visual regression</b> tools take screenshots of each story and flag pixel changes, and interaction tests click through them. For a design system, Storybook is the shared source of truth for designers, developers and QA.",
    ],
    keyPoints: [
      "One story = one component in one state.",
      "Controls and auto-docs come from your props.",
      "Stories power visual and interaction tests.",
    ],
    hint: "Pick a story in the sidebar and change its controls, as you would in Storybook.",
    quiz: [
      {
        question: "What is a \"story\" in Storybook?",
        options: [
          "A user persona",
          "One rendered state of a component, such as Button / Disabled",
          "A blog post about the component",
        ],
        answer: 1,
        wrong: ["", "", ""],
        why: "Stories capture each important state, including edge cases.",
      },
      {
        question: "A small CSS change accidentally altered 30 components. How could you have caught it?",
        options: [
          "Manual QA on every page",
          "Visual regression tests that compare screenshots of every story",
          "Code review only",
        ],
        answer: 1,
        wrong: ["Slow and easy to miss.", "", "Reviewers rarely spot visual side-effects."],
        why: "Screenshot diffs of every story catch unintended visual changes.",
      },
      {
        question: "Which stories should a Button have?",
        options: [
          "Only the default one",
          "Each variant and size, plus disabled, loading and long-label edge cases",
          "One per page that uses it",
        ],
        answer: 1,
        wrong: ["Bugs hide in the other states.", "", ""],
        why: "Stories document and test the states that matter.",
      },
    ],
    mission: {
      title: "Component workshop",
      steps: [
        "Add Storybook to your React project",
        "Write stories for every Button variant and state, including a long label",
        "Enable auto-docs and share the Storybook link with a friend for feedback",
      ],
    },
    links: [
      {
        label: "Storybook docs",
        url: "https://storybook.js.org/docs",
      },
      {
        label: "Storybook: Visual tests",
        url: "https://storybook.js.org/docs/writing-tests/visual-testing",
      },
    ],
  },
  {
    kind: "lesson",
    id: "ds-versioning",
    world: "w20",
    title: "Token Pipelines & Versioning",
    demo: "semver",
    blurb: "From Figma variables to a versioned package teams can trust.",
    body: [
      "Mature design systems automate the path from design to code: <b>Figma variables</b> are exported as <b>tokens JSON</b>, a build tool like <b>Style Dictionary</b> turns them into CSS variables, TypeScript constants or native formats, and the component library is published as a <b>package</b>.",
      "Consumers rely on <b>semantic versioning</b>: MAJOR.MINOR.PATCH. Breaking changes (removing or renaming a prop) bump MAJOR, new backward-compatible features bump MINOR, fixes bump PATCH. A clear <b>changelog</b> and migration notes keep teams willing to upgrade.",
    ],
    keyPoints: [
      "Figma variables → tokens JSON → build → CSS/TS.",
      "SemVer: breaking = major, feature = minor, fix = patch.",
      "Changelogs and migration notes earn trust.",
    ],
    hint: "Follow a token through the pipeline, then pick changes and see which version number they need.",
    quiz: [
      {
        question: "You rename the Button prop \"type\" to \"variant\". Current version 2.4.1. Next version?",
        options: ["2.4.2", "2.5.0", "3.0.0"],
        answer: 2,
        wrong: [
          "Patch is for fixes that change no API.",
          "Minor is for new, backward-compatible features.",
          "",
        ],
        why: "Renaming a prop breaks existing code: that's a major change.",
      },
      {
        question: "You add a new \"ghost\" variant without changing existing ones. Version 2.4.1 becomes…",
        options: ["2.4.2", "2.5.0", "3.0.0"],
        answer: 1,
        wrong: ["", "", "Nothing breaks, so no major bump."],
        why: "New feature, backward compatible: minor.",
      },
      {
        question: "Why generate tokens from one JSON source instead of copying values by hand?",
        options: [
          "JSON is faster to read",
          "One source of truth: Figma, web and mobile stay in sync automatically",
          "It's required by React",
        ],
        answer: 1,
        wrong: ["", "", ""],
        why: "Copying by hand drifts; a pipeline keeps every platform consistent.",
      },
    ],
    mission: {
      title: "Ship a release",
      steps: [
        "Export your Figma variables (or write tokens.json by hand)",
        "Build CSS variables from it with Style Dictionary",
        "Publish your component library as a package with a changelog and version 1.0.0",
      ],
    },
    links: [
      {
        label: "Style Dictionary",
        url: "https://styledictionary.com/",
      },
      {
        label: "Semantic Versioning",
        url: "https://semver.org/",
      },
    ],
  },
];

export default stops;
