/* Moved from the reference app by scripts/extract-content.mjs. Edit freely: this file is now the source. */
import type { Stop } from "../types.ts";

/** Handoff Harbor: Components, prototypes, testing & handoff */
const stops: Stop[] = [
  {
    kind: "lesson",
    id: "components-variants",
    world: "w19",
    title: "Components & Variants",
    demo: "variants",
    blurb: "Design once, reuse everywhere, change in one place.",
    body: [
      "In tools like Figma, a <b>component</b> is a reusable element: change the main component and every copy updates. <b>Variants</b> group versions of a component by <b>properties</b> such as size, type and state, which map directly to the props developers use in code.",
      "Be careful: every property multiplies the variants (3 sizes × 3 types × 4 states = 36). Keep properties few and meaningful, name them the way developers name props, and use <b>auto layout</b> so components resize correctly with their content.",
    ],
    keyPoints: [
      "Components: one source, many copies.",
      "Variant properties = code props (size, type, state).",
      "Properties multiply; keep them few and meaningful.",
    ],
    hint: "Turn component properties on and off and watch how many variants you'd need to design.",
    quiz: [
      {
        question: "Your button has 4 sizes, 5 types, 5 states and an icon on/off option. How many variants is that?",
        options: ["18", "200", "100"],
        answer: 1,
        wrong: ["That's adding, not multiplying.", "", "Don't forget the icon option doubles it."],
        why: "4 × 5 × 5 × 2 = 200. That's why teams keep properties to what's really needed.",
      },
      {
        question: "Why name variant properties like code props (size, variant, disabled)?",
        options: [
          "It looks technical",
          "Designers and developers can talk about the same thing, and handoff maps directly to code",
          "Figma requires it",
        ],
        answer: 1,
        wrong: ["", "", ""],
        why: "A shared vocabulary removes translation mistakes.",
      },
      {
        question: "A button component breaks when its label is longer. What feature fixes this in Figma?",
        options: ["Auto layout", "Groups", "Masks"],
        answer: 0,
        wrong: ["", "Groups don't resize with content.", "Masks hide content, they don't resize it."],
        why: "Auto layout makes components grow with their content, like flexbox.",
      },
    ],
    mission: {
      title: "Component set",
      steps: [
        "Build a button component in Figma with size, variant and state properties",
        "Use auto layout so it handles long labels",
        "Build an input component the same way and use both in a form",
      ],
    },
    links: [
      {
        label: "Figma: Create and use variants",
        url: "https://help.figma.com/hc/en-us/articles/360056440594-Create-and-use-variants",
      },
      {
        label: "Figma: Guide to auto layout",
        url: "https://help.figma.com/hc/en-us/articles/360040451373-Guide-to-auto-layout",
      },
    ],
  },
  {
    kind: "lesson",
    id: "prototyping",
    world: "w19",
    title: "Prototyping & Interaction",
    demo: "proto",
    blurb: "Make it clickable so people can try it before it's built.",
    body: [
      "A <b>prototype</b> links screens together so people can click through a flow. Low-fidelity prototypes test the flow; high-fidelity ones test details like motion and microcopy. Prototype only what you need to learn: a full app prototype is rarely worth it.",
      "Transitions communicate meaning: <b>slide</b> shows moving forward or back, <b>dissolve</b> shows a change in place, <b>smart animate</b> shows how one element becomes another. Keep them short (200–300ms), consistent, and respectful of reduced motion.",
    ],
    keyPoints: [
      "Prototype just enough to answer your question.",
      "Transitions should mean something: forward, back, transform.",
      "Keep motion short and consistent.",
    ],
    hint: "Click through the tiny prototype. Change the transition and duration and feel the difference.",
    quiz: [
      {
        question: "You want to test whether users understand a new 3-step booking flow. What should you build?",
        options: [
          "A full high-fidelity app prototype",
          "A simple clickable prototype of just those 3 steps",
          "Static screenshots in a slide deck",
        ],
        answer: 1,
        wrong: [
          "Too slow and expensive for this question.",
          "",
          "People need to click to reveal flow problems.",
        ],
        why: "Prototype just enough to learn what you need.",
      },
      {
        question: "Going to the next step in a wizard, which transition makes most sense?",
        options: ["Slide from right to left", "A random spin", "No change at all"],
        answer: 0,
        wrong: [
          "",
          "Motion should carry meaning, not decoration.",
          "Instant changes can work, but slide shows forward progress.",
        ],
        why: "Sliding forward matches the mental model of moving ahead.",
      },
      {
        question: "A good duration for most UI transitions?",
        options: ["50ms", "200–300ms", "1–2 seconds"],
        answer: 1,
        wrong: ["Too fast to notice.", "", "Feels slow and blocks the user."],
        why: "Noticeable but never in the way.",
      },
    ],
    mission: {
      title: "Clickable flow",
      steps: [
        "Prototype a 3-screen flow in Figma (low fidelity first)",
        "Add meaningful transitions between the screens",
        "Ask a friend to complete the task without your help, and watch silently",
      ],
    },
    links: [
      {
        label: "Figma: Prototyping guide",
        url: "https://help.figma.com/hc/en-us/articles/360040314193-Guide-to-prototyping-in-Figma",
      },
      {
        label: "Material Design: Motion",
        url: "https://m3.material.io/styles/motion/overview",
      },
    ],
  },
  {
    kind: "lesson",
    id: "usability-testing",
    world: "w19",
    title: "Usability Testing",
    demo: "usability",
    blurb: "Watch real people use it. They'll find what you can't.",
    body: [
      "You can't judge your own design objectively; you know too much. In a <b>usability test</b>, you give a person a realistic task (\"find the delivery cost for this order\"), stay silent, and watch where they hesitate or fail. Ask them to think aloud.",
      "Research by Nielsen Norman Group suggests that around <b>5 users</b> uncover most usability problems in a design, so test small and often. Rate problems by <b>severity</b> (how many users, how badly blocked) and fix the worst first, then test again.",
    ],
    keyPoints: [
      "Give real tasks, stay silent, watch behaviour.",
      "About 5 users find most problems; test often.",
      "Rate problems by severity and fix the worst first.",
    ],
    hint: "Change the number of testers to see how many problems you'd likely find, then review the test results table.",
    quiz: [
      {
        question: "During a test, the user is stuck. What should you do?",
        options: [
          "Show them where to click",
          "Stay quiet, note what's happening, and ask what they expected afterwards",
          "End the test",
        ],
        answer: 1,
        wrong: ["Helping hides the very problem you're there to find.", "", "Being stuck is useful data."],
        why: "Their struggle is the finding.",
      },
      {
        question: "You have budget for 15 test sessions. Best plan?",
        options: [
          "One round with 15 users",
          "Three rounds of 5 users, fixing problems between rounds",
          "15 rounds with 1 user",
        ],
        answer: 1,
        wrong: ["Later users mostly repeat the same problems.", "", "One user can't show patterns."],
        why: "Small rounds with fixes in between find more distinct problems.",
      },
      {
        question: "Which problem should you fix first?",
        options: [
          "A typo noticed by 1 of 5 users",
          "3 of 5 users couldn't complete payment",
          "A user disliked the colour",
        ],
        answer: 1,
        wrong: ["", "", "Preferences matter less than blocked tasks."],
        why: "Severity = how many people, how badly blocked.",
      },
    ],
    mission: {
      title: "Run a test",
      steps: [
        "Write 3 realistic tasks for an app or your prototype",
        "Test with 3–5 people, staying silent while they think aloud",
        "List the problems with a severity rating and fix the top 2",
      ],
    },
    links: [
      {
        label: "NN/g: Why you only need to test with 5 users",
        url: "https://www.nngroup.com/articles/why-you-only-need-to-test-with-5-users/",
      },
      {
        label: "NN/g: Usability testing 101",
        url: "https://www.nngroup.com/articles/usability-testing-101/",
      },
    ],
  },
  {
    kind: "lesson",
    id: "design-handoff",
    world: "w19",
    title: "Handoff & Critique",
    demo: "handoff",
    blurb: "Specs developers can build from, and feedback that helps.",
    body: [
      "<b>Handoff</b> is where good designs often go wrong. Developers need exact <b>specs</b> (sizes, spacing, colours as tokens, fonts), all <b>states</b>, <b>responsive behaviour</b> (what happens at phone width?) and the <b>assets</b>. Tools like Figma Dev Mode show specs, but you still need to explain behaviour and edge cases.",
      "<b>Design critique</b> keeps quality high. Give feedback tied to the goal (\"the primary action is hard to find\"), not taste (\"I don't like it\"). The \"I like / I wish / What if\" format keeps critique kind and useful. When receiving feedback, ask questions before defending.",
    ],
    keyPoints: [
      "Handoff: specs as tokens, every state, responsive rules, assets.",
      "Critique the design against the goal, not personal taste.",
      "\"I like / I wish / What if\" keeps feedback useful.",
    ],
    hint: "Click parts of the design to inspect their specs, as a developer would in Dev Mode.",
    quiz: [
      {
        question: "A developer built your card but the spacing is off everywhere. Most likely cause?",
        options: [
          "The developer is careless",
          "The handoff gave pixel values instead of spacing tokens and didn't explain responsive behaviour",
          "The design tool has a bug",
        ],
        answer: 1,
        wrong: ["Blame doesn't fix the process.", "", ""],
        why: "Tokens and clear behaviour notes make specs unambiguous.",
      },
      {
        question: "Which is helpful critique?",
        options: [
          "\"I don't like the green.\"",
          "\"The goal is quick checkout, but the Pay button looks like a secondary action. What if it used the primary style?\"",
          "\"Make it pop.\"",
        ],
        answer: 1,
        wrong: ["Personal taste with no link to the goal.", "", "Vague: what should change, and why?"],
        why: "Tied to the goal, specific, and suggests an option.",
      },
      {
        question: "What must a handoff include besides the main screen?",
        options: [
          "Only the final colours",
          "States, responsive behaviour, edge cases like long text, and assets",
          "A mood board",
        ],
        answer: 1,
        wrong: ["", "", ""],
        why: "Developers build everything, not just the happy path.",
      },
    ],
    mission: {
      title: "Handoff package",
      steps: [
        "Prepare a handoff for one screen: tokens, states and phone layout",
        "Write notes for 3 edge cases (long names, no data, slow network)",
        "Run a 15-minute critique with a friend using I like / I wish / What if",
      ],
    },
    links: [
      {
        label: "Figma: Guide to Dev Mode",
        url: "https://help.figma.com/hc/en-us/articles/15023124644247-Guide-to-Dev-Mode",
      },
      {
        label: "NN/g: Design critiques",
        url: "https://www.nngroup.com/articles/design-critiques/",
      },
    ],
  },
];

export default stops;
