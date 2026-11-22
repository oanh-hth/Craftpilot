/* Moved from the reference app by scripts/extract-content.mjs. Edit freely: this file is now the source. */
import type { Stop } from "../types.ts";

/** Visual Valley: UI type, colour systems & states */
const stops: Stop[] = [
  {
    kind: "lesson",
    id: "ui-type",
    world: "w18",
    title: "Type for Interfaces",
    demo: "uitype",
    blurb: "Readable, scannable text is most of what UI is.",
    body: [
      "Most of an interface is text, so typography is the biggest lever on quality. For UI, choose a highly readable sans-serif, use <b>2–3 weights</b> at most, and create hierarchy with <b>size and weight contrast</b> rather than many fonts.",
      "Body text needs a comfortable <b>line height</b> (about 1.4–1.6) and <b>line length</b> (about 45–75 characters). Secondary text should be lighter but still pass contrast. Align text to the left in most UI: centred paragraphs are hard to scan.",
    ],
    keyPoints: [
      "One family, 2–3 weights, clear size steps.",
      "Body line height ~1.5, line length 45–75 characters.",
      "Left-align most text; centre only short headings.",
    ],
    hint: "Adjust the type settings for the card and watch the readability checks.",
    quiz: [
      {
        question: "A product page uses 4 different fonts to look interesting. Users say it feels messy. Fix?",
        options: [
          "Add a fifth font for headings",
          "Use one family and create hierarchy with size and weight",
          "Make everything bold",
        ],
        answer: 1,
        wrong: ["More fonts, more mess.", "", "If everything is bold, nothing is."],
        why: "Consistency reads as quality; hierarchy comes from contrast.",
      },
      {
        question: "Article text runs across a 1400px-wide screen. What should you do?",
        options: [
          "Use a smaller font",
          "Limit the text column to about 65–75 characters wide",
          "Justify the text",
        ],
        answer: 1,
        wrong: [
          "Smaller makes it worse.",
          "",
          "Justified text creates uneven gaps and still has long lines.",
        ],
        why: "Long lines make it hard to find the start of the next line.",
      },
      {
        question: "Help text under inputs is light grey #BBB on white and hard to read. Fix?",
        options: [
          "Make it italic",
          "Darken it until it passes 4.5:1 contrast",
          "Make it smaller so it's less noticeable",
        ],
        answer: 1,
        wrong: ["Italics don't fix contrast.", "", "Less readable is the opposite of the goal."],
        why: "Secondary doesn't mean unreadable: it still needs to pass contrast.",
      },
    ],
    mission: {
      title: "Type system for UI",
      steps: [
        "Pick one UI font family and define 6 text styles (Display, H1, H2, Body, Small, Label)",
        "Apply them to a settings screen",
        "Check every text colour against 4.5:1 contrast",
      ],
    },
    links: [
      {
        label: "Practical Typography",
        url: "https://practicaltypography.com/",
      },
      {
        label: "Material Design: Type scale",
        url: "https://m3.material.io/styles/typography/type-scale-tokens",
      },
    ],
  },
  {
    kind: "lesson",
    id: "ui-color",
    world: "w18",
    title: "Colour Systems for UI",
    demo: "uicolor",
    blurb: "A palette that works for buttons, alerts and every state.",
    body: [
      "A UI colour system is more than a brand colour. It needs <b>neutrals</b> (backgrounds, borders, text), a <b>primary</b> colour with light-to-dark shades, and <b>semantic</b> colours: success, warning, danger and info. Each needs shades for backgrounds, borders and text.",
      "Use colour with purpose: the <b>60-30-10</b> rule (60% neutral, 30% secondary, 10% accent) keeps interfaces calm. Never use colour alone to show meaning (add an icon or text), and test every text and background pair for contrast.",
    ],
    keyPoints: [
      "Neutrals + primary + semantic colours, each with a range of shades.",
      "60-30-10: mostly neutral, accent sparingly.",
      "Never rely on colour alone; always check contrast.",
    ],
    hint: "Pick a brand hue and watch the whole system and the sample UI update. Contrast is checked live.",
    quiz: [
      {
        question: "Errors are shown only by turning the input border red. What's the problem?",
        options: [
          "Red is too bright",
          "Colour-blind users may miss it; add an icon and an error message",
          "Borders can't be red",
        ],
        answer: 1,
        wrong: ["", "", ""],
        why: "Never use colour alone to carry meaning.",
      },
      {
        question: "Your app uses the brand colour on every heading, icon and button. The primary button doesn't stand out. Fix?",
        options: [
          "Make the brand colour brighter",
          "Use mostly neutrals and save the brand colour for primary actions and key highlights",
          "Use a gradient",
        ],
        answer: 1,
        wrong: ["Brighter everywhere is still everywhere.", "", ""],
        why: "Accent colours work because they're rare: 60-30-10.",
      },
      {
        question: "Why does each semantic colour need several shades?",
        options: [
          "For variety",
          "You need a light background, a border and dark readable text for the same alert or badge",
          "Design tools require it",
        ],
        answer: 1,
        wrong: ["", "", ""],
        why: "One shade can't be both a soft background and readable text.",
      },
    ],
    mission: {
      title: "Build a colour system",
      steps: [
        "Create neutral, primary and 4 semantic colour ramps (50–900)",
        "Design success, warning, error and info alerts with them",
        "Check every text/background pair for 4.5:1 contrast",
      ],
    },
    links: [
      {
        label: "Refactoring UI: Building your colour palette",
        url: "https://www.refactoringui.com/previews/building-your-color-palette",
      },
      {
        label: "Radix Colors",
        url: "https://www.radix-ui.com/colors",
      },
    ],
  },
  {
    kind: "lesson",
    id: "ui-states",
    world: "w18",
    title: "States & Feedback",
    demo: "states",
    blurb: "Design every state, not just the happy one.",
    body: [
      "Junior designs show the perfect screen; real products need every <b>state</b>. Interactive elements need default, hover, focus, pressed and disabled states. Screens need <b>empty</b>, <b>loading</b>, <b>error</b>, <b>partial</b> and <b>success</b> states.",
      "Missing states are the most common reason developers have to guess, and guesses create inconsistent products. Good <b>feedback</b> tells people what happened: a button shows it's working, a form explains what went wrong and how to fix it, an empty state explains what to do first.",
    ],
    keyPoints: [
      "Components: default, hover, focus, pressed, disabled, loading.",
      "Screens: empty, loading, error, partial, success.",
      "Every action gets visible feedback.",
    ],
    hint: "Step through the states of the sign-up form. Which ones do designs usually forget?",
    quiz: [
      {
        question: "A developer asks: \"What does the list look like with no items?\" Your design doesn't show it. What's missing?",
        options: ["A loading state", "An empty state", "A hover state"],
        answer: 1,
        wrong: ["", "", ""],
        why: "Empty states are often forgotten, and they're a great place to guide new users.",
      },
      {
        question: "A user clicks \"Pay\" and nothing seems to happen for 3 seconds, so they click again. What should the design include?",
        options: [
          "A bigger button",
          "A loading state that shows progress and prevents double clicks",
          "A success sound",
        ],
        answer: 1,
        wrong: ["", "", ""],
        why: "Feedback prevents duplicate actions and anxiety.",
      },
      {
        question: "A good error message…",
        options: [
          "Says \"Error 422\"",
          "Says what went wrong and how to fix it, next to the problem",
          "Is a red popup that disappears after 2 seconds",
        ],
        answer: 1,
        wrong: [
          "Codes mean nothing to users.",
          "",
          "People might miss it, and it doesn't show where the problem is.",
        ],
        why: "Errors should be specific, helpful and placed where the problem is.",
      },
    ],
    mission: {
      title: "State inventory",
      steps: [
        "Pick one screen you've designed or like",
        "Design its empty, loading, error and success states",
        "Design every state of its main button and input",
      ],
    },
    links: [
      {
        label: "NN/g: Error message guidelines",
        url: "https://www.nngroup.com/articles/error-message-guidelines/",
      },
      {
        label: "NN/g: Empty states",
        url: "https://www.nngroup.com/articles/empty-state-interface-design/",
      },
    ],
  },
];

export default stops;
