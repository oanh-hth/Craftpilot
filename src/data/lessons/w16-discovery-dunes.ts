/* Moved from the reference app by scripts/extract-content.mjs. Edit freely: this file is now the source. */
import type { Stop } from "../types.ts";

/** Discovery Dunes: Briefs, research & user flows */
const stops: Stop[] = [
  {
    kind: "lesson",
    id: "design-brief",
    world: "w16",
    title: "Design Briefs",
    demo: "brief",
    blurb: "Turn \"make it look modern\" into a problem you can solve.",
    body: [
      "Real design work rarely starts with a clear task. It starts with requests like \"make the app look modern\" or \"users don't like checkout\". Your first job is to turn that into a <b>brief</b>: who has the problem, what the problem is, what success looks like, and the constraints.",
      "A useful format is the <b>problem statement</b>: \"<i>[User]</i> needs a way to <i>[need]</i> because <i>[insight]</i>.\" Add a <b>success metric</b> (\"checkout completion rises from 61% to 70%\") and <b>constraints</b> (time, platform, brand, tech). A good brief stops endless opinion debates, because every decision can be checked against it.",
    ],
    keyPoints: [
      "Ask who, what problem, why it matters, and how you'll measure success.",
      "Write a problem statement, not a solution.",
      "Constraints are helpful: they narrow the options.",
    ],
    hint: "Start from a vague request, then add each part of a brief and watch it become something you can design for.",
    quiz: [
      {
        question: "A manager says: \"Make the dashboard look modern.\" Your best first step?",
        options: [
          "Pick a trendy colour palette",
          "Ask what problem users have with it now and how success will be measured",
          "Copy a popular dashboard design",
        ],
        answer: 1,
        wrong: [
          "Styling first means guessing what the real problem is.",
          "",
          "Another product's users and goals are different from yours.",
        ],
        why: "\"Modern\" is a solution guess. Find the underlying problem (slow to scan? hard to find data?) and a measurable goal.",
      },
      {
        question: "Which is a good problem statement?",
        options: [
          "\"Add a dark mode.\"",
          "\"Busy freelancers need to log hours in under 10 seconds because they track time between client calls.\"",
          "\"Make onboarding better.\"",
        ],
        answer: 1,
        wrong: [
          "That's a solution, not a problem.",
          "",
          "Too vague: better for whom, and how would you know?",
        ],
        why: "It names the user, the need and the insight, and implies a way to measure success.",
      },
      {
        question: "Why write the success metric before designing?",
        options: [
          "To impress stakeholders",
          "So design decisions can be judged against a shared goal instead of personal taste",
          "Metrics are only for developers",
        ],
        answer: 1,
        wrong: ["", "", "Designers own outcomes too."],
        why: "It turns \"I like blue\" debates into \"does this help completion rise?\"",
      },
    ],
    mission: {
      title: "Rewrite a vague request",
      steps: [
        "Pick an app you use and imagine the request \"make it better\"",
        "Write a one-page brief: user, problem statement, success metric, constraints",
        "List 3 questions you'd ask a stakeholder before designing",
      ],
    },
    links: [
      {
        label: "NN/g: Problem statements",
        url: "https://www.nngroup.com/articles/problem-statements/",
      },
      {
        label: "IDEO Design Kit",
        url: "https://www.designkit.org/",
      },
    ],
  },
  {
    kind: "lesson",
    id: "user-research",
    world: "w16",
    title: "Research & Synthesis",
    demo: "affinity",
    blurb: "Talk to users, then turn messy notes into clear insights.",
    body: [
      "Design decisions are only as good as what you know about users. <b>User interviews</b> (5–8 people is usually enough to start) reveal what people actually do, not what they say they'd do. Ask about past behaviour (\"tell me about the last time you…\") and avoid leading questions (\"wouldn't it be great if…\").",
      "Afterwards, run <b>affinity mapping</b>: write each observation on a sticky note, then group similar notes into themes. Each theme becomes an <b>insight</b> and a <b>\"How might we…?\"</b> question that opens up design ideas. Personas are useful only when they come from this kind of evidence.",
    ],
    keyPoints: [
      "Ask about real past behaviour, not hypotheticals.",
      "Group observations into themes: affinity mapping.",
      "Turn each insight into a \"How might we…?\" question.",
    ],
    hint: "Sort the interview notes into themes, then open a theme to see its insight and \"How might we\" question.",
    quiz: [
      {
        question: "Which interview question gives the most reliable answer?",
        options: [
          "\"Would you use a feature that saves your cart?\"",
          "\"Tell me about the last time you abandoned a purchase online.\"",
          "\"Don't you hate long checkouts?\"",
        ],
        answer: 1,
        wrong: [
          "People are bad at predicting their future behaviour.",
          "",
          "That's leading: it puts the answer in their mouth.",
        ],
        why: "Past behaviour is concrete and honest; hypotheticals and leading questions are not.",
      },
      {
        question: "You've interviewed 6 users and have 80 sticky notes. Next step?",
        options: [
          "Start designing screens right away",
          "Group the notes into themes and write insights",
          "Count which words appear most",
        ],
        answer: 1,
        wrong: [
          "You'd lose the patterns hiding in the notes.",
          "",
          "Word counts miss meaning and context.",
        ],
        why: "Affinity mapping turns raw notes into patterns you can act on.",
      },
      {
        question: "A good \"How might we\" question is…",
        options: [
          "\"How might we add a chatbot?\"",
          "\"How might we help first-time buyers feel confident about delivery costs?\"",
          "\"How might we make everything better?\"",
        ],
        answer: 1,
        wrong: ["It jumps straight to one solution.", "", "Too broad to generate useful ideas."],
        why: "It's grounded in an insight and open to many solutions.",
      },
    ],
    mission: {
      title: "Mini research sprint",
      steps: [
        "Interview 3 people about how they use one app (15 minutes each)",
        "Write every observation on a sticky note (FigJam works well)",
        "Group them into themes and write 3 insights with \"How might we\" questions",
      ],
    },
    links: [
      {
        label: "NN/g: User interviews",
        url: "https://www.nngroup.com/articles/user-interviews/",
      },
      {
        label: "NN/g: Affinity diagramming",
        url: "https://www.nngroup.com/articles/affinity-diagram/",
      },
    ],
  },
  {
    kind: "lesson",
    id: "user-flows",
    world: "w16",
    title: "User Flows & IA",
    demo: "flow",
    blurb: "Map every step, then remove the ones that don't help.",
    body: [
      "A <b>user flow</b> maps the steps someone takes to reach a goal: sign up, buy, book. Drawing it shows where people might get stuck and which steps are unnecessary. Every extra step loses some users, so a shorter, clearer flow often beats a prettier one.",
      "<b>Information architecture</b> (IA) is how content is organised and labelled: navigation, categories, names. Test it with <b>card sorting</b> (users group topics the way that makes sense to them) and use the words your users use, not your company's internal names.",
    ],
    keyPoints: [
      "Map the flow before designing screens.",
      "Every step costs users; remove the ones that don't help.",
      "Organise and name things the way users think.",
    ],
    hint: "Toggle improvements to the checkout flow and watch the step count and estimated completion change. (The drop-off per step is an example number.)",
    quiz: [
      {
        question: "Checkout completion is low. A flow map shows 7 steps, including forced account creation. Best first change?",
        options: [
          "Make the buttons bigger",
          "Offer guest checkout and remove steps that don't help the user",
          "Add a progress bar only",
        ],
        answer: 1,
        wrong: [
          "Cosmetic changes rarely fix a structural problem.",
          "",
          "A progress bar helps, but 7 steps are still 7 steps.",
        ],
        why: "Forced sign-up is one of the most common reasons people abandon checkout.",
      },
      {
        question: "Your menu says \"Fulfilment\". Users can't find delivery info. Fix?",
        options: [
          "Add a tooltip",
          "Rename it to the word users use, such as \"Delivery\"",
          "Move it to the footer",
        ],
        answer: 1,
        wrong: [
          "A tooltip patches a confusing label instead of fixing it.",
          "",
          "Hiding it makes it even harder to find.",
        ],
        why: "Use users' language, which card sorting and interviews reveal.",
      },
      {
        question: "What does card sorting help you decide?",
        options: ["Colour palette", "How to group and label content and navigation", "Button sizes"],
        answer: 1,
        wrong: ["", "", ""],
        why: "Users group topics the way they expect to find them.",
      },
    ],
    mission: {
      title: "Flow clean-up",
      steps: [
        "Map the sign-up or checkout flow of an app you use, step by step",
        "Mark each step that adds friction and propose a shorter flow",
        "Run a 5-minute card sort with a friend for that app's menu",
      ],
    },
    links: [
      {
        label: "NN/g: User journeys vs. user flows",
        url: "https://www.nngroup.com/articles/user-journeys-vs-user-flows/",
      },
      {
        label: "Baymard Institute: Checkout usability",
        url: "https://baymard.com/research/checkout-usability",
      },
    ],
  },
];

export default stops;
