/* Moved from the reference app by scripts/extract-content.mjs. Edit freely: this file is now the source. */
import type { Stop } from "../types.ts";

/** Wireframe Woods: Hierarchy, grids & composition */
const stops: Stop[] = [
  {
    kind: "lesson",
    id: "visual-hierarchy",
    world: "w17",
    title: "Visual Hierarchy",
    demo: "hierarchy",
    blurb: "Decide what people see first, second and third.",
    body: [
      "<b>Visual hierarchy</b> is the order in which the eye moves through a design. You control it with <b>size</b>, <b>weight</b>, <b>colour and contrast</b>, <b>position</b> and <b>space</b>. If everything is bold and colourful, nothing stands out.",
      "Designers use the <b>squint test</b>: blur your eyes (or the design) and see what remains. The most important thing, usually the main message and the primary action, should still be clear. Start in <b>greyscale wireframes</b> so hierarchy works before colour is added.",
    ],
    keyPoints: [
      "Size, weight, contrast, position and space create hierarchy.",
      "One primary action per screen.",
      "Squint test: the important parts survive the blur.",
    ],
    hint: "Blur the screen with the squint slider, then apply each fix and squint again.",
    quiz: [
      {
        question: "A landing page has 4 buttons in the same bright colour. Users don't know where to click. Fix?",
        options: [
          "Make all four bigger",
          "Keep one primary button in the brand colour and make the others secondary",
          "Add arrows pointing to all of them",
        ],
        answer: 1,
        wrong: [
          "Equal emphasis is the problem; bigger doesn't fix it.",
          "",
          "More noise, same confusion.",
        ],
        why: "Hierarchy needs contrast: one clear primary action, quieter secondary ones.",
      },
      {
        question: "Why start with greyscale wireframes?",
        options: [
          "Colour is expensive",
          "To make sure structure and hierarchy work before colour can hide problems",
          "Clients prefer grey",
        ],
        answer: 1,
        wrong: ["", "", ""],
        why: "Colour can mask a weak layout; greyscale forces hierarchy to come from size, weight and space.",
      },
      {
        question: "In the squint test, the headline and the button disappear but a decorative image stays prominent. What's wrong?",
        options: [
          "Nothing",
          "The decoration is competing with the important content; reduce its contrast or size",
          "The blur is too strong",
        ],
        answer: 1,
        wrong: [
          "The most visible thing should be the most important thing.",
          "",
          "The test is meant to be blurry.",
        ],
        why: "Decoration shouldn't win the attention contest.",
      },
    ],
    mission: {
      title: "Hierarchy makeover",
      steps: [
        "Screenshot a cluttered page or app screen",
        "Number its elements in the order your eye reads them",
        "Redraw it as a greyscale wireframe with one clear focal point",
      ],
    },
    links: [
      {
        label: "NN/g: Visual hierarchy",
        url: "https://www.nngroup.com/articles/visual-hierarchy-ux-definition/",
      },
      {
        label: "Refactoring UI",
        url: "https://www.refactoringui.com/",
      },
    ],
  },
  {
    kind: "lesson",
    id: "grids-spacing",
    world: "w17",
    title: "Grids & Spacing",
    demo: "grid8",
    blurb: "A spacing system makes everything feel intentional.",
    body: [
      "Random spacing (13px here, 22px there) makes a design feel messy even when people can't say why. Most teams use an <b>8-point system</b>: every space and size is a multiple of 8 (with 4 for small adjustments). It's easy to remember and scales cleanly across screens.",
      "<b>Layout grids</b> (12 columns on desktop, 4 on mobile, with consistent gutters and margins) keep elements aligned across a whole page. Use <b>less space inside</b> a group and <b>more space between</b> groups, so related things clearly belong together.",
    ],
    keyPoints: [
      "Use an 8-point spacing scale (4 for fine-tuning).",
      "Align to a column grid: 12 on desktop, 4 on mobile.",
      "Small space inside groups, bigger space between them.",
    ],
    hint: "Switch between random spacing and the 8-point system, and turn on the grid overlays.",
    quiz: [
      {
        question: "A developer asks why the card padding is 13px on one card and 18px on another. Best fix?",
        options: [
          "Pick whichever looks nicer each time",
          "Define a spacing scale (4, 8, 16, 24, 32…) and use only those values",
          "Let the developer decide",
        ],
        answer: 1,
        wrong: [
          "That's how inconsistency starts.",
          "",
          "Spacing is a design decision; make it a shared system.",
        ],
        why: "A scale makes decisions faster and the product consistent.",
      },
      {
        question: "Two labels and their inputs feel disconnected in a form. What spacing helps?",
        options: [
          "Equal spacing everywhere",
          "Less space between each label and its input than between form groups",
          "More space between label and input",
        ],
        answer: 1,
        wrong: [
          "Equal spacing hides which things belong together.",
          "",
          "That pushes related things apart.",
        ],
        why: "Proximity shows relationships.",
      },
      {
        question: "How many columns does a typical mobile layout grid use?",
        options: ["12", "4", "1"],
        answer: 1,
        wrong: [
          "12 is typical for desktop.",
          "",
          "One column is the content, but the grid underneath usually has 4.",
        ],
        why: "4 columns give enough flexibility on a narrow screen.",
      },
    ],
    mission: {
      title: "Spacing system",
      steps: [
        "Define a spacing scale and a 12/4-column grid in Figma",
        "Rebuild one screen using only values from the scale",
        "Write the scale as design tokens (space-1 = 4px, space-2 = 8px…)",
      ],
    },
    links: [
      {
        label: "The 8-point grid",
        url: "https://spec.fm/specifics/8-pt-grid",
      },
      {
        label: "Material Design: Layout grid",
        url: "https://m2.material.io/design/layout/responsive-layout-grid.html",
      },
    ],
  },
  {
    kind: "lesson",
    id: "gestalt",
    world: "w17",
    title: "Gestalt & Grouping",
    demo: "gestalt",
    blurb: "How people's brains group what they see.",
    body: [
      "Gestalt principles describe how people automatically group visual elements. <b>Proximity</b>: things close together seem related. <b>Similarity</b>: things that look alike seem to belong together. <b>Common region</b>: a shared background or border creates a group. <b>Continuity</b>: the eye follows lines and alignments.",
      "These principles do the work that labels and lines would otherwise do. A well-grouped settings page needs fewer dividers; a card grid with a shared style instantly reads as a set. When grouping is wrong, people misread the interface even if every element is beautiful.",
    ],
    keyPoints: [
      "Proximity: close = related.",
      "Similarity: same look = same kind of thing.",
      "Common region: a shared container makes a group.",
    ],
    hint: "Pick a principle and switch between the broken and fixed versions.",
    quiz: [
      {
        question: "In a product card, the price sits closer to the next card than to its own product. What happens?",
        options: [
          "Nothing",
          "Users may think the price belongs to the next product",
          "The price looks bolder",
        ],
        answer: 1,
        wrong: ["Proximity grouping is automatic; people will misread it.", "", ""],
        why: "Proximity: elements near each other are seen as a group.",
      },
      {
        question: "Links and plain text look identical in your app. Which principle fixes it?",
        options: ["Similarity: give all links the same distinct style", "Continuity", "Closure"],
        answer: 0,
        wrong: ["", "Continuity is about following lines.", "Closure is about completing shapes."],
        why: "A consistent link style tells people \"these all behave the same\".",
      },
      {
        question: "A settings page has dividers between every row and still feels confusing. Better approach?",
        options: [
          "Add more dividers",
          "Group related settings with spacing or shared cards, and give each group a heading",
          "Make the text smaller",
        ],
        answer: 1,
        wrong: ["More lines, more noise.", "", ""],
        why: "Common region and proximity create clear groups with less clutter.",
      },
    ],
    mission: {
      title: "Grouping audit",
      steps: [
        "Find a screen where grouping confused you",
        "Name which Gestalt principle is broken",
        "Redraw it using proximity and common region instead of extra lines",
      ],
    },
    links: [
      {
        label: "Laws of UX",
        url: "https://lawsofux.com/",
      },
      {
        label: "NN/g: Proximity principle",
        url: "https://www.nngroup.com/articles/gestalt-proximity/",
      },
    ],
  },
];

export default stops;
