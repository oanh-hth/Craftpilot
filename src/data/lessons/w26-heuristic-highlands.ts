/* Moved from the reference app by scripts/extract-content.mjs. Edit freely: this file is now the source. */
import type { Stop } from "../types.ts";

/** Heuristic Highlands: Heuristics, UX laws & mental models */
const stops: Stop[] = [
  {
    kind: "lesson",
    id: "ux-heuristics",
    world: "w26",
    title: "Usability Heuristics",
    demo: "uxheur",
    blurb: "Ten rules of thumb that catch most usability problems before users do.",
    body: [
      "Jakob Nielsen's <b>10 usability heuristics</b> are broad rules that good interfaces follow: show <b>system status</b>, speak the user's language, give <b>control and freedom</b> (undo, cancel), stay <b>consistent</b>, <b>prevent errors</b>, prefer <b>recognition over recall</b>, support shortcuts for experts, keep designs <b>minimal</b>, help people <b>recover from errors</b>, and provide help when needed.",
      "A <b>heuristic review</b> means walking through a screen with the list and noting every violation, with how severe it is and a fix. It's fast and cheap, and it finds the obvious problems so your usability tests can find the subtle ones. It does not replace testing with real users.",
    ],
    keyPoints: [
      "Ten heuristics: status, real-world match, control, consistency, error prevention, recognition, efficiency, minimalism, recovery, help.",
      "A heuristic review = issue + heuristic + severity + fix.",
      "Reviews find the obvious problems; user tests find the rest.",
    ],
    hint: "Tap each numbered spot on the checkout to find the heuristic it breaks, then switch to the fixed version.",
    quiz: [
      {
        question: "After pressing Pay, nothing changes for 4 seconds, so people press it again and get charged twice. Which heuristic is broken first?",
        options: [
          "Aesthetic and minimalist design",
          "Visibility of system status",
          "Help and documentation",
        ],
        answer: 1,
        wrong: ["The screen may be tidy; the problem is silence.", "", "Docs won't stop the double tap."],
        why: "The app gave no feedback. A loading state on the button (and disabling it) fixes both the confusion and the double charge.",
      },
      {
        question: "A form asks you to type your 8-digit customer ID from an email you got last month. Which heuristic does this break?",
        options: [
          "Recognition rather than recall",
          "Consistency and standards",
          "Flexibility and efficiency",
        ],
        answer: 0,
        wrong: ["", "Nothing is inconsistent here.", "This is about memory, not shortcuts."],
        why: "People must remember something instead of choosing it. Let them sign in or pick from a list.",
      },
      {
        question: "What should every issue in a heuristic review include?",
        options: [
          "Only a screenshot",
          "The issue, the heuristic it breaks, how severe it is, and a suggested fix",
          "The designer's name",
        ],
        answer: 1,
        wrong: [
          "A screenshot alone doesn't say what to do.",
          "",
          "Reviews are about the design, never blame.",
        ],
        why: "That makes the review actionable and lets the team fix the worst problems first.",
      },
    ],
    mission: {
      title: "Heuristic review",
      steps: [
        "Pick one screen of one of your apps",
        "Walk through all 10 heuristics and log every issue with severity (1 cosmetic to 4 critical) and a fix",
        "Fix the two most severe issues",
      ],
    },
    links: [
      {
        label: "Nielsen Norman Group: 10 usability heuristics",
        url: "https://www.nngroup.com/articles/ten-usability-heuristics/",
      },
      {
        label: "NN/g: How to conduct a heuristic evaluation",
        url: "https://www.nngroup.com/articles/how-to-conduct-a-heuristic-evaluation/",
      },
    ],
  },
  {
    kind: "lesson",
    id: "ux-laws",
    world: "w26",
    title: "Laws of UX",
    demo: "uxlaws",
    blurb: "Hick, Fitts and Jakob: the science behind fast, easy interfaces.",
    body: [
      "<b>Hick's law</b>: the more choices you show, the longer people take to decide, so group options, recommend one, and hide rare ones. <b>Fitts's law</b>: a target is faster to hit when it's <b>bigger and closer</b>, so put primary buttons near where attention already is, and make touch targets at least about 44 px.",
      "<b>Jakob's law</b>: people spend most of their time on <i>other</i> apps, so they expect yours to work the same way. Use familiar patterns (a cart icon top right, a search box that looks like one) unless you have a strong reason not to. <b>Working memory</b> is small too, around four chunks, so don't make people remember things between screens.",
    ],
    keyPoints: [
      "Hick: fewer, grouped choices mean faster decisions.",
      "Fitts: bigger and closer targets are faster to hit.",
      "Jakob: follow conventions people already know.",
    ],
    hint: "Try Hick's law with a growing menu, then play the Fitts target game with big and small targets.",
    quiz: [
      {
        question: "Your settings page has 40 options in one list and people can't find anything. Which law suggests the first fix?",
        options: [
          "Fitts's law: make the options bigger",
          "Hick's law: group them into a few sections and show the common ones first",
          "Jakob's law: copy a random app",
        ],
        answer: 1,
        wrong: [
          "Bigger targets don't help with choosing.",
          "",
          "Conventions help, but the main issue is too many choices.",
        ],
        why: "Fewer, grouped choices cut decision time.",
      },
      {
        question: "On mobile, your Save button is a tiny link in the top-left corner. Why is that slow?",
        options: [
          "It's far from the thumb and small, so it's hard to hit (Fitts's law)",
          "Links can't save data",
          "Top-left is reserved for the logo",
        ],
        answer: 0,
        wrong: ["", "Any element can trigger save.", "That's a convention, not the reason it's slow."],
        why: "Make it bigger and put it where thumbs are, for example a full-width button at the bottom.",
      },
      {
        question: "A designer wants the search box at the bottom-left with a custom icon \"to be unique\". What's the risk?",
        options: [
          "None, unique is always better",
          "People look where search usually is and may not find it (Jakob's law)",
          "It's slower to load",
        ],
        answer: 1,
        wrong: ["Unique often means unfamiliar.", "", "Placement doesn't change load time."],
        why: "Break conventions only with a strong reason, and test it.",
      },
    ],
    mission: {
      title: "Apply the laws",
      steps: [
        "Find one menu or list in your apps with too many choices and group it",
        "Measure your smallest touch target and make it at least 44 × 44 px",
        "List three conventions your app follows and one it breaks, and decide whether that's on purpose",
      ],
    },
    links: [
      {
        label: "Laws of UX",
        url: "https://lawsofux.com/",
      },
      {
        label: "Laws of UX: Fitts's law",
        url: "https://lawsofux.com/fittss-law/",
      },
    ],
  },
  {
    kind: "lesson",
    id: "ux-mental-models",
    world: "w26",
    title: "Mental Models & Signifiers",
    demo: "uxmental",
    blurb: "Design for what people expect, and make it obvious what they can do.",
    body: [
      "A <b>mental model</b> is what someone believes about how a system works. Problems appear when your design model doesn't match theirs: if people think \"Save\" saves the whole document but it only saves one field, they lose work. Learn their model in research, then design to match it, or teach the difference clearly.",
      "An <b>affordance</b> is what an element lets you do; a <b>signifier</b> is the visible clue that tells you. Flat designs often remove signifiers: text that is secretly a link, icons with no labels, cards that may or may not be clickable. Buttons should look like buttons, links like links, and clickable cards should show it (a hover state, an arrow, a cursor change).",
    ],
    keyPoints: [
      "Mental model = what people believe the system does.",
      "Affordance = what you can do; signifier = the clue that shows it.",
      "If people can't tell it's clickable, it isn't, for them.",
    ],
    hint: "Click everything you think is clickable on the flat design, check your guesses, then add signifiers.",
    quiz: [
      {
        question: "Users keep missing that the project titles on your dashboard are clickable. What's the fix?",
        options: [
          "Add a tooltip that says 'clickable'",
          "Add signifiers: link style or a card with a hover state and an arrow",
          "Make the text bigger",
        ],
        answer: 1,
        wrong: [
          "Tooltips need a hover first, so people still have to guess.",
          "",
          "Bigger text isn't a clickability clue.",
        ],
        why: "Signifiers show the affordance without anyone having to explore.",
      },
      {
        question: "People think deleting a shared file only removes it for them, but it deletes it for everyone. What's this?",
        options: [
          "A mental model mismatch, which needs a clear message about the real effect",
          "A colour problem",
          "A performance bug",
        ],
        answer: 0,
        wrong: [
          "",
          "Colour won't explain the consequence.",
          "It's working as designed; the design is the problem.",
        ],
        why: "Say exactly what happens: 'Delete for everyone? 4 people will lose access.'",
      },
      {
        question: "Where do you learn your users' mental models?",
        options: [
          "In research: interviews, card sorting and watching people use the app",
          "From the database schema",
          "From competitor pricing",
        ],
        answer: 0,
        wrong: [
          "",
          "The schema is your model, not theirs.",
          "Pricing tells you little about expectations.",
        ],
        why: "Their words and their mistakes reveal what they expect.",
      },
    ],
    mission: {
      title: "Clickability audit",
      steps: [
        "Screenshot one screen of your app and mark everything that's clickable",
        "Ask someone to point at what they think is clickable, and note the misses",
        "Add signifiers for every miss",
      ],
    },
    links: [
      {
        label: "NN/g: Mental models",
        url: "https://www.nngroup.com/articles/mental-models/",
      },
      {
        label: "NN/g: Clickable elements",
        url: "https://www.nngroup.com/articles/clickable-elements/",
      },
    ],
  },
];

export default stops;
