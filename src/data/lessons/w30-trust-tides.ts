/* Moved from the reference app by scripts/extract-content.mjs. Edit freely: this file is now the source. */
import type { Stop } from "../types.ts";

/** Trust Tides: UX for AI features */
const stops: Stop[] = [
  {
    kind: "lesson",
    id: "aiux-expectations",
    world: "w30",
    title: "Setting Expectations for AI",
    demo: "aiuxexpect",
    blurb: "Show what the AI can do, what it can't, and how to get good results.",
    body: [
      "An empty chat box asks people to guess what to type. Help them start: show <b>example prompts</b> for real tasks, say <b>what the AI can and can't do</b> (\"I can explain words and check your sentences; I can't see your other apps\"), and be honest that it <b>can make mistakes</b>.",
      "Explain what happens to their <b>data</b>, and make results <b>editable</b> so people stay the author. Good expectations prevent both over-trust (believing everything) and under-trust (never trying it).",
    ],
    keyPoints: [
      "Example prompts beat an empty box.",
      "Say what it can and can't do, and that it can be wrong.",
      "Be clear about data, and keep results editable.",
    ],
    hint: "Add each element to the AI tutor's start screen and watch the trust meter.",
    quiz: [
      {
        question: "People type random things into your AI tutor and get poor results. What helps most?",
        options: [
          "A bigger model",
          "Example prompts for real tasks and a short line on what the tutor is good at",
          "A longer privacy policy",
        ],
        answer: 1,
        wrong: [
          "Better guesses still start from bad prompts.",
          "",
          "Important, but it doesn't help them start.",
        ],
        why: "Examples teach by showing.",
      },
      {
        question: "Why say 'the tutor can make mistakes'?",
        options: [
          "Legal reasons only",
          "So people check important answers instead of over-trusting",
          "It makes the AI more accurate",
        ],
        answer: 1,
        wrong: ["It's mainly about calibrated trust.", "", "It doesn't change the model."],
        why: "Calibrated trust means people rely on AI the right amount.",
      },
      {
        question: "What's 'under-trust'?",
        options: [
          "People never try a useful AI feature because they don't know what it does",
          "The AI refuses everything",
          "Users trusting each other less",
        ],
        answer: 0,
        wrong: ["", "That's a model behaviour.", ""],
        why: "Clear expectations fix both over-trust and under-trust.",
      },
    ],
    mission: {
      title: "AI start screen",
      steps: [
        "Design the first screen of an AI feature in one of your apps",
        "Add 3 example prompts, one can-and-can't line, and a data note",
        "Ask someone to use it without help and note their first message",
      ],
    },
    links: [
      {
        label: "Google PAIR: People + AI Guidebook",
        url: "https://pair.withgoogle.com/guidebook/",
      },
      {
        label: "Microsoft: Guidelines for human-AI interaction",
        url: "https://www.microsoft.com/en-us/haxtoolkit/ai-guidelines/",
      },
    ],
  },
  {
    kind: "lesson",
    id: "aiux-latency",
    world: "w30",
    title: "Streaming & Waiting for AI",
    demo: "aiuxlatency",
    blurb: "AI is slow. Design the wait so it feels fast and stays in the user's control.",
    body: [
      "A full AI answer can take several seconds. <b>Streaming</b> shows words as they arrive, so the first ones appear in under a second and people can start reading. Add a <b>Stop</b> button so people can cut off a wrong answer, and keep the input usable.",
      "For structured results (a list, a card, a form filled by AI), show a <b>skeleton</b> of the shape while it works, then fill it in. Show what the AI is doing for long tasks (\"Searching your notes… Writing the answer…\"), and never block the whole app while it thinks.",
    ],
    keyPoints: [
      "Stream text so the first words arrive fast.",
      "Always offer Stop; keep the app usable.",
      "Skeletons for structured AI results; status text for long tasks.",
    ],
    hint: "Run the same AI answer three ways and compare the time until you can start reading.",
    quiz: [
      {
        question: "An AI answer takes 8 seconds in total. Why stream it?",
        options: [
          "Streaming makes the model think faster",
          "People can start reading in under a second instead of waiting 8",
          "It uses less data",
        ],
        answer: 1,
        wrong: ["The total time is the same.", "", "Roughly the same data."],
        why: "Time to first token matters more than total time.",
      },
      {
        question: "Why add a Stop button?",
        options: [
          "So people can cut off an answer that's going the wrong way",
          "It's required by law",
          "To save the model's feelings",
        ],
        answer: 0,
        wrong: ["", "", ""],
        why: "Control matters more when output is slow and unpredictable.",
      },
      {
        question: "The AI fills in a 5-field card. What should show while it works?",
        options: ["A full-screen spinner", "A skeleton of the card that fills in field by field", "Nothing"],
        answer: 1,
        wrong: ["Blocks everything and hides progress.", "", "Looks broken."],
        why: "Skeletons show the shape and progress.",
      },
    ],
    mission: {
      title: "Better AI waiting",
      steps: [
        "Measure time to first word and total time for one AI call in your apps",
        "Add streaming and a Stop button",
        "Add a skeleton or status text for any structured or long AI result",
      ],
    },
    links: [
      {
        label: "NN/g: Progress indicators",
        url: "https://www.nngroup.com/articles/progress-indicators/",
      },
      {
        label: "Anthropic: Streaming messages",
        url: "https://docs.anthropic.com/en/api/messages-streaming",
      },
    ],
  },
  {
    kind: "lesson",
    id: "aiux-uncertainty",
    world: "w30",
    title: "Showing Uncertainty & Sources",
    demo: "aiuxuncertain",
    blurb: "Help people judge when to trust an answer, and recover when it's wrong.",
    body: [
      "AI sounds equally confident when it's right and when it's wrong. Help people judge: show <b>sources</b> they can check, mark answers based on little evidence, and say so plainly when the AI <b>doesn't know</b> instead of guessing. Don't hedge everything, though: warnings on every line get ignored.",
      "Plan for <b>errors and fallbacks</b>: if the AI fails or isn't sure, offer a next step (try rephrasing, search your notes, ask a person). Let people <b>report a bad answer</b> in one tap, and use those reports in your evals.",
    ],
    keyPoints: [
      "Show sources people can check.",
      "Say 'I don't know' instead of guessing; don't hedge everything.",
      "Always have a fallback, and a one-tap way to report bad answers.",
    ],
    hint: "Compare an overconfident, an over-hedged and a calibrated answer to the same question.",
    quiz: [
      {
        question: "Your RAG tutor answers a question that isn't covered by the user's notes. What should it do?",
        options: [
          "Make up a plausible answer",
          "Say the notes don't cover it, and offer a general answer clearly marked as not from their notes",
          "Show an error code",
        ],
        answer: 1,
        wrong: ["That's a confident hallucination.", "", "Unhelpful."],
        why: "Honest gaps plus a clearly labelled fallback keep trust.",
      },
      {
        question: "Every AI answer in your app starts with 'This may be wrong. Please verify.' What happens?",
        options: [
          "People read it every time",
          "People learn to ignore it, so it stops protecting them",
          "Accuracy improves",
        ],
        answer: 1,
        wrong: ["Repeated warnings become invisible.", "", "Warnings don't change the model."],
        why: "Make uncertainty specific: flag the answers that are actually weak.",
      },
      {
        question: "Why add a 'Report bad answer' button?",
        options: [
          "To blame users",
          "It gives people control and gives you real examples for your evals",
          "It's decoration",
        ],
        answer: 1,
        wrong: ["", "", ""],
        why: "Feedback loops improve the feature over time.",
      },
    ],
    mission: {
      title: "Trustworthy answers",
      steps: [
        "Show sources for one AI feature in your apps",
        "Add an honest 'not covered' answer with a fallback",
        "Add a one-tap 'bad answer' report and save the reports",
      ],
    },
    links: [
      {
        label: "Google PAIR: Explainability and trust",
        url: "https://pair.withgoogle.com/chapter/explainability-trust/",
      },
      {
        label: "Microsoft: Guidelines for human-AI interaction",
        url: "https://www.microsoft.com/en-us/haxtoolkit/ai-guidelines/",
      },
    ],
  },
  {
    kind: "lesson",
    id: "aiux-control",
    world: "w30",
    title: "Keeping People in Control",
    demo: "aiuxcontrol",
    blurb: "Choose how much the AI may do on its own, based on what's at stake.",
    body: [
      "AI features sit on a scale of <b>autonomy</b>: the AI <b>suggests</b> and you decide; the AI acts and you can <b>undo</b>; or the AI acts <b>silently</b>. The right level depends on <b>stakes</b> (how bad is a mistake?) and <b>reversibility</b> (can it be undone?).",
      "Low stakes and easy to undo (sorting notes into categories): let it act, with a clear undo. High stakes or permanent (sending an email, deleting data, spending money): let it <b>suggest</b>, show exactly what will happen, and wait for a person to <b>approve</b>. Let people <b>edit</b> AI output before it's used, and remember their corrections.",
    ],
    keyPoints: [
      "Autonomy: suggest, act with undo, act silently.",
      "Higher stakes or no undo means the human approves first.",
      "Let people edit AI output and learn from corrections.",
    ],
    hint: "Set the stakes of the task, choose an autonomy level, and see the risk and effort.",
    quiz: [
      {
        question: "An AI agent can email your customers. What autonomy level fits?",
        options: [
          "Send silently",
          "Draft the email, show it, and wait for a person to approve",
          "Send, then offer undo",
        ],
        answer: 1,
        wrong: ["A wrong email can't be unsent.", "", "Email can't really be undone."],
        why: "High stakes and irreversible: a person approves first.",
      },
      {
        question: "The AI sorts new room-app items into categories. What fits?",
        options: [
          "Ask the user to approve every item",
          "Let it sort automatically, show what it did, and make it easy to change or undo",
          "Hide the categories",
        ],
        answer: 1,
        wrong: ["Too much effort for a small, reversible action.", "", ""],
        why: "Low stakes and reversible: act, with undo.",
      },
      {
        question: "Why let people edit AI output before using it?",
        options: [
          "They stay the author, and their edits show where the AI falls short",
          "It slows them down on purpose",
          "Editing is required by browsers",
        ],
        answer: 0,
        wrong: ["", "", ""],
        why: "Control builds trust, and corrections are useful data.",
      },
    ],
    mission: {
      title: "Autonomy map",
      steps: [
        "List every AI action in your apps (or planned ones)",
        "Rate each for stakes and reversibility, and choose suggest, act-with-undo or silent",
        "Add an approval step or undo where it's missing",
      ],
    },
    links: [
      {
        label: "Google PAIR: Feedback and control",
        url: "https://pair.withgoogle.com/chapter/feedback-controls/",
      },
      {
        label: "Microsoft: Guidelines for human-AI interaction",
        url: "https://www.microsoft.com/en-us/haxtoolkit/ai-guidelines/",
      },
    ],
  },
  {
    kind: "lesson",
    id: "aiux-feedback",
    world: "w30",
    title: "AI Feedback Loops",
    demo: "aiuxfeedback",
    blurb: "Turn thumbs-up and corrections into a feature that gets better.",
    body: [
      "Good AI features <b>learn from use</b>. Collect <b>explicit feedback</b> (thumbs up or down, a short reason, an edited version) and <b>implicit signals</b> (copied the answer, regenerated it, ignored it). Ask for feedback at the right moment, in one tap, without nagging.",
      "Close the loop: save bad answers as <b>eval cases</b>, fix the prompt or retrieval, and re-run your evals before shipping. Tell people their feedback mattered (\"Thanks, the tutor will handle this better\") only if it really does.",
    ],
    keyPoints: [
      "Explicit feedback: thumbs, reasons, edits. Implicit: copy, regenerate, ignore.",
      "One tap, at the right moment, no nagging.",
      "Bad answers become eval cases; re-run evals before shipping.",
    ],
    hint: "Give feedback on a few AI answers and see them turn into eval cases.",
    quiz: [
      {
        question: "Which is an implicit signal that an AI answer was poor?",
        options: [
          "The user pressed Regenerate right away",
          "The user copied the answer",
          "The user said thanks",
        ],
        answer: 0,
        wrong: ["", "Copying usually means it was useful.", "That's explicit and positive."],
        why: "Regenerating suggests the first answer missed.",
      },
      {
        question: "What should happen to answers people mark as bad?",
        options: [
          "Delete them",
          "Save them as eval cases and check the fix against them before shipping",
          "Show them to other users",
        ],
        answer: 1,
        wrong: ["You'd lose your best test data.", "", "Privacy problem."],
        why: "Real failures make the best evals.",
      },
      {
        question: "When should you ask for feedback?",
        options: [
          "A pop-up after every message",
          "One tap next to each answer, plus an optional reason",
          "Only in a yearly survey",
        ],
        answer: 1,
        wrong: ["Nagging gets ignored or annoys people.", "", "Too late and too vague."],
        why: "Low effort, in context.",
      },
    ],
    mission: {
      title: "Close the loop",
      steps: [
        "Add thumbs up and down to one AI feature",
        "Save thumbs-down answers with the prompt as eval cases",
        "Fix one problem and re-run the cases",
      ],
    },
    links: [
      {
        label: "Google PAIR: Feedback and control",
        url: "https://pair.withgoogle.com/chapter/feedback-controls/",
      },
      {
        label: "Anthropic: Create strong empirical evaluations",
        url: "https://docs.anthropic.com/en/docs/test-and-evaluate/develop-tests",
      },
    ],
  },
];

export default stops;
