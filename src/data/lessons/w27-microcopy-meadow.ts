/* Moved from the reference app by scripts/extract-content.mjs. Edit freely: this file is now the source. */
import type { Stop } from "../types.ts";

/** Microcopy Meadow: UX writing */
const stops: Stop[] = [
  {
    kind: "lesson",
    id: "ux-labels",
    world: "w27",
    title: "Buttons & Labels",
    demo: "uxlabels",
    blurb: "Say exactly what will happen, in the user's words.",
    body: [
      "The best button labels are <b>specific verbs</b>: \"Delete project\", \"Send invoice\", \"Save draft\", not \"OK\", \"Submit\" or \"Yes\". A dialog should make sense from its buttons alone, because many people read only the buttons.",
      "Use the <b>user's words</b>, not the system's (\"Sign in\", not \"Authenticate\"), keep labels <b>short</b> and front-load the important word, stay <b>consistent</b> (don't mix \"Delete\" and \"Remove\" for the same action), and spell out <b>consequences</b> for anything destructive.",
    ],
    keyPoints: [
      "Buttons are specific verbs: 'Delete project', not 'OK'.",
      "A dialog should make sense from its buttons alone.",
      "User's words, short, consistent, consequences spelled out.",
    ],
    hint: "Pick a title, a message and two buttons for the delete dialog, and watch the clarity checklist.",
    quiz: [
      {
        question: "Which dialog is clearest?",
        options: [
          "'Are you sure?' [OK] [Cancel]",
          "'Delete \"Garden notes\"? Its 42 notes will be gone for good.' [Delete project] [Keep it]",
          "'Warning!' [Yes] [No]",
        ],
        answer: 1,
        wrong: ["Sure about what? OK to what?", "", "Yes and No to an unstated question."],
        why: "It names the object, the consequence and the action.",
      },
      {
        question: "Your app uses 'Remove', 'Delete' and 'Discard' for the same action on different screens. Why fix it?",
        options: [
          "Consistency: people wonder whether they're different actions",
          "To make the code shorter",
          "It's a translation problem only",
        ],
        answer: 0,
        wrong: ["", "This is about users, not code.", "It confuses people in every language."],
        why: "One action, one word.",
      },
      {
        question: "Which is the better sign-in label?",
        options: ["Authenticate", "Sign in", "Initiate session"],
        answer: 1,
        wrong: ["System language.", "", "Even more system language."],
        why: "Use the words people already use.",
      },
    ],
    mission: {
      title: "Label sweep",
      steps: [
        "List every button in one of your apps",
        "Rewrite any 'OK', 'Submit' or 'Yes' as a specific verb",
        "Make one word per action across the whole app",
      ],
    },
    links: [
      {
        label: "NN/g: UX writing study guide",
        url: "https://www.nngroup.com/articles/ux-writing-study-guide/",
      },
      {
        label: "NN/g: OK and Cancel buttons",
        url: "https://www.nngroup.com/articles/ok-cancel-or-cancel-ok/",
      },
    ],
  },
  {
    kind: "lesson",
    id: "ux-errors",
    world: "w27",
    title: "Error Messages & Empty States",
    demo: "uxerrors",
    blurb: "Help people recover, and turn blank screens into a first step.",
    body: [
      "A good <b>error message</b> says <b>what happened</b>, <b>why</b> (if it helps), and <b>how to fix it</b>, in plain words, next to the problem, without blaming the user. It <b>keeps what they typed</b>. \"Error 400\" or \"Invalid input\" helps no one; \"That email is missing an @, like name@example.com\" does.",
      "An <b>empty state</b> is the screen before there's any content: no notes yet, no results, nothing due today. Don't leave it blank. Explain what will appear here and offer the <b>first action</b> (\"Add your first note\"). For no-results states, suggest how to widen the search.",
    ],
    keyPoints: [
      "Errors: what happened, why, how to fix, next to the problem, no blame.",
      "Never wipe what the user typed.",
      "Empty states explain and offer the first action.",
    ],
    hint: "Build an error message part by part, then compare a blank empty state with a helpful one.",
    quiz: [
      {
        question: "Which error message is best?",
        options: [
          "'Invalid input.'",
          "'Error: VALIDATION_FAILED (400)'",
          "'Card number is 15 digits; it needs 16. Check the number on the front of your card.'",
        ],
        answer: 2,
        wrong: ["Which input? What's wrong?", "System language with no way forward.", ""],
        why: "It says what's wrong and how to fix it.",
      },
      {
        question: "A signup form shows an error and clears every field. What's the problem?",
        options: [
          "Nothing, it's a fresh start",
          "People must retype everything, and many give up",
          "It's faster for the server",
        ],
        answer: 1,
        wrong: ["A fresh start is a punishment here.", "", "Users don't care about the server."],
        why: "Keep what they typed; only highlight what needs fixing.",
      },
      {
        question: "Lexigrow's Review screen on day one shows just 'No cards.' How should it look?",
        options: [
          "Leave it; it's accurate",
          "'Nothing due yet. New notes come back tomorrow.' with an 'Add a note' button",
          "Hide the Review tab until there are cards",
        ],
        answer: 1,
        wrong: ["Accurate but unhelpful.", "", "Hiding it makes people wonder where review went."],
        why: "Explain what will appear and offer the next step.",
      },
    ],
    mission: {
      title: "Error and empty-state audit",
      steps: [
        "Trigger every error you can find in one app and rewrite each message",
        "Find every empty state and add an explanation and a first action",
        "Check that no error clears what the user typed",
      ],
    },
    links: [
      {
        label: "NN/g: Error message guidelines",
        url: "https://www.nngroup.com/articles/error-message-guidelines/",
      },
      {
        label: "NN/g: Designing empty states",
        url: "https://www.nngroup.com/articles/empty-state-interface-design/",
      },
    ],
  },
  {
    kind: "lesson",
    id: "ux-onboarding",
    world: "w27",
    title: "Onboarding & Progressive Disclosure",
    demo: "uxonboard",
    blurb: "Get people to their first success fast, and reveal complexity gradually.",
    body: [
      "Onboarding's job is <b>time to first value</b>: how fast a new user gets something useful done. Long product tours are mostly skipped and forgotten. Better options: start with a <b>helpful empty state</b>, show <b>sample content</b> people can play with, or teach a feature <b>at the moment it's needed</b> (a one-time tip next to the button).",
      "<b>Progressive disclosure</b> shows the essentials first and reveals advanced options only when asked (\"More options\", a second step). Beginners aren't overwhelmed and experts can still go deep. Craftpilot's \"Go deeper\" links and optional Hangar samples are examples.",
    ],
    keyPoints: [
      "Measure onboarding by time to first value.",
      "Prefer empty states, sample content and just-in-time tips over long tours.",
      "Progressive disclosure: essentials first, advanced on request.",
    ],
    hint: "Compare four onboarding styles for a new Lexigrow user and see the time to first value.",
    quiz: [
      {
        question: "Your app opens with a 7-step tour and most people skip it, then get lost. What's a better approach?",
        options: [
          "Make the tour 12 steps so it covers everything",
          "Drop the tour and teach each feature with a short tip when people first reach it",
          "Force people to finish the tour",
        ],
        answer: 1,
        wrong: [
          "Longer tours are skipped even more.",
          "",
          "Forcing it annoys people and they still forget.",
        ],
        why: "Learning at the moment of need sticks.",
      },
      {
        question: "What is progressive disclosure?",
        options: [
          "Showing all options at once",
          "Showing the essentials first and the advanced options when someone asks",
          "Releasing features slowly over months",
        ],
        answer: 1,
        wrong: ["That's the opposite.", "", "That's a release plan, not a UI pattern."],
        why: "It keeps screens simple without removing power.",
      },
      {
        question: "Which metric best tells you onboarding works?",
        options: [
          "Number of tour screens",
          "Time until a new user completes their first real task",
          "Number of features",
        ],
        answer: 1,
        wrong: ["More screens doesn't mean better.", "", "Features aren't value until people use them."],
        why: "Onboarding exists to get people to value fast.",
      },
    ],
    mission: {
      title: "First-run redesign",
      steps: [
        "Time how long a new user takes to do the first useful thing in one of your apps",
        "Replace one explanation screen with an empty state or a just-in-time tip",
        "Hide one advanced option behind 'More options' and time it again",
      ],
    },
    links: [
      {
        label: "NN/g: Progressive disclosure",
        url: "https://www.nngroup.com/articles/progressive-disclosure/",
      },
      {
        label: "NN/g: Mobile app onboarding",
        url: "https://www.nngroup.com/articles/mobile-app-onboarding/",
      },
    ],
  },
];

export default stops;
