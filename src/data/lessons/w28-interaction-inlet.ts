/* Moved from the reference app by scripts/extract-content.mjs. Edit freely: this file is now the source. */
import type { Stop } from "../types.ts";

/** Interaction Inlet: Forms, navigation & perceived speed */
const stops: Stop[] = [
  {
    kind: "lesson",
    id: "ux-forms",
    world: "w28",
    title: "Form UX",
    demo: "uxforms",
    blurb: "Labels, input types and validation that arrives at the right moment.",
    body: [
      "Every field needs a visible <b>label</b> above it; a placeholder is not a label, because it disappears when you type. Ask only for what you need, use the right <b>input type</b> (<code>type=\"email\"</code>, <code>inputmode=\"numeric\"</code>, <code>autocomplete</code>) so phones show the right keyboard and browsers can fill it in, and mark optional fields rather than required ones when most are required.",
      "<b>When</b> you validate matters. Errors while someone is still typing feel like nagging; errors only after Submit mean scrolling back up. A good default is <b>\"reward early, punish late\"</b>: check a field when the person <b>leaves it</b>, and once it shows an error, re-check <b>as they type</b> so the error clears the moment it's fixed.",
    ],
    keyPoints: [
      "Visible labels; placeholders are hints, not labels.",
      "Right input type and autocomplete for every field.",
      "Validate on leaving the field, then live once there's an error.",
    ],
    hint: "Type into the email field with each validation timing and feel the difference.",
    quiz: [
      {
        question: "A form uses only placeholders as labels. What goes wrong?",
        options: [
          "Nothing, it looks clean",
          "The label disappears while typing, so people forget what the field was and can't check their answers",
          "Placeholders are slower",
        ],
        answer: 1,
        wrong: ["Clean but costly.", "", "It's about memory, not speed."],
        why: "Keep a visible label above the field.",
      },
      {
        question: "The email field shows 'Invalid email' after the first letter you type. What's better?",
        options: [
          "Validate only after Submit",
          "Validate when you leave the field; once there's an error, re-check live as you fix it",
          "Never validate",
        ],
        answer: 1,
        wrong: ["Then people scroll back to fix things.", "", "Then mistakes reach the server."],
        why: "Reward early, punish late.",
      },
      {
        question: "Why add autocomplete=\"email\" and type=\"email\"?",
        options: [
          "The browser can autofill it and phones show a keyboard with @",
          "It makes the field bigger",
          "Only for SEO",
        ],
        answer: 0,
        wrong: ["", "Size is CSS.", "Nothing to do with SEO."],
        why: "Less typing and fewer mistakes.",
      },
    ],
    mission: {
      title: "Fix a real form",
      steps: [
        "Pick the longest form in your apps",
        "Add visible labels, correct input types and autocomplete to every field",
        "Switch validation to on-blur, then live after an error",
      ],
    },
    links: [
      {
        label: "NN/g: Website forms usability",
        url: "https://www.nngroup.com/articles/web-form-design/",
      },
      {
        label: "A List Apart: Inline validation in web forms",
        url: "https://alistapart.com/article/inline-validation-in-web-forms/",
      },
    ],
  },
  {
    kind: "lesson",
    id: "ux-navigation",
    world: "w28",
    title: "Navigation & Wayfinding",
    demo: "uxnav",
    blurb: "People should always know where they are, and how to get where they want.",
    body: [
      "Good navigation answers three questions on every screen: <b>Where am I?</b> (a highlighted tab, a page title, breadcrumbs), <b>Where can I go?</b> (visible main sections) and <b>How do I get back?</b> (a back button that behaves predictably).",
      "Pick the pattern by the number of top-level sections and the device. On phones, a <b>bottom tab bar</b> suits 3 to 5 main sections and keeps them visible; a <b>hamburger menu</b> hides navigation, so people use it less. On desktop, a <b>top bar</b> fits a few sections and a <b>sidebar</b> fits many. Keep labels short and familiar.",
    ],
    keyPoints: [
      "Every screen answers: where am I, where can I go, how do I get back.",
      "Phone: tab bar for 3 to 5 sections; hamburger hides things.",
      "Desktop: top bar for few sections, sidebar for many.",
    ],
    hint: "Change the number of sections and the device to see which navigation pattern fits.",
    quiz: [
      {
        question: "A phone app with 4 main sections hides them all in a hamburger menu. What's the usual effect?",
        options: [
          "People use those sections less, because they can't see them",
          "Nothing changes",
          "The app loads faster",
        ],
        answer: 0,
        wrong: ["", "Hidden navigation is used less.", "Navigation style barely affects load."],
        why: "Out of sight, out of mind. Use a bottom tab bar for 3 to 5 sections.",
      },
      {
        question: "What shows people where they are?",
        options: [
          "A highlighted current tab or menu item and a clear page title",
          "A bigger logo",
          "A dark theme",
        ],
        answer: 0,
        wrong: ["", "Logos don't show location.", "Theme isn't wayfinding."],
        why: "The current location should always be marked.",
      },
      {
        question: "Your desktop app has 12 main sections. Which pattern fits best?",
        options: ["A bottom tab bar", "A sidebar with grouped sections", "12 buttons in the footer"],
        answer: 1,
        wrong: ["Tab bars hold about 5.", "", "Nobody looks there for main navigation."],
        why: "Sidebars scale to many sections and can group them.",
      },
    ],
    mission: {
      title: "Wayfinding check",
      steps: [
        "Open each screen of one app and check: where am I, where can I go, how do I get back?",
        "Fix any screen that fails one of the three",
        "Check the back button never loses what the user did",
      ],
    },
    links: [
      {
        label: "NN/g: Basic patterns for mobile navigation",
        url: "https://www.nngroup.com/articles/mobile-navigation-patterns/",
      },
      {
        label: "NN/g: Breadcrumbs",
        url: "https://www.nngroup.com/articles/breadcrumbs/",
      },
    ],
  },
  {
    kind: "lesson",
    id: "ux-perceived-speed",
    world: "w28",
    title: "Loading & Perceived Speed",
    demo: "uxspeed",
    blurb: "Make waiting feel shorter, and make actions feel instant.",
    body: [
      "Three time limits matter: under <b>0.1 s</b> feels instant, under <b>1 s</b> keeps people's flow of thought, and past <b>10 s</b> they lose attention. Under 1 s, show nothing special. From 1 to 10 s, show a <b>skeleton</b> (the page's shape, filling in) or a spinner. Past 10 s, show a <b>progress bar</b> with time left and let people do something else.",
      "<b>Optimistic UI</b> updates the screen immediately (the star turns gold) and saves in the background, rolling back with a message if the save fails. It makes common actions feel instant. Use it for small, likely-to-succeed actions, not payments.",
    ],
    keyPoints: [
      "0.1 s instant, 1 s keeps flow, 10 s loses attention.",
      "Skeletons for 1 to 10 s; progress bars past 10 s.",
      "Optimistic UI for small, likely-to-succeed actions.",
    ],
    hint: "Pick a wait time and a loading style, run it, and compare how long it feels.",
    quiz: [
      {
        question: "A list takes about 2 seconds to load. Which loading style is usually best?",
        options: [
          "A blank screen",
          "A skeleton that shows the shape of the list",
          "A progress bar with time remaining",
        ],
        answer: 1,
        wrong: ["Blank looks broken.", "", "Progress bars fit long waits; 2 s is short."],
        why: "Skeletons set expectations and feel faster.",
      },
      {
        question: "When is optimistic UI a bad idea?",
        options: ["Liking a post", "Starring a note", "Confirming a bank transfer"],
        answer: 2,
        wrong: ["Small and likely to succeed: good fit.", "Good fit.", ""],
        why: "If it fails, showing success first would mislead people about their money.",
      },
      {
        question: "An export takes 40 seconds. What should the UI do?",
        options: [
          "Spin with no information",
          "Show progress and time left, and let people keep working while it runs",
          "Freeze the page",
        ],
        answer: 1,
        wrong: ["People will assume it's stuck.", "", "Never block for that long."],
        why: "Long waits need progress and freedom.",
      },
    ],
    mission: {
      title: "Speed pass",
      steps: [
        "List every wait in one app and time it",
        "Give each one the right pattern: none, skeleton, or progress bar",
        "Make one small action optimistic, with rollback on failure",
      ],
    },
    links: [
      {
        label: "NN/g: Response times, the 3 important limits",
        url: "https://www.nngroup.com/articles/response-times-3-important-limits/",
      },
      {
        label: "NN/g: Skeleton screens",
        url: "https://www.nngroup.com/articles/skeleton-screens/",
      },
    ],
  },
];

export default stops;
