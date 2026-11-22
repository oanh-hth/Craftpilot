/* Moved from the reference app by scripts/extract-content.mjs. Edit freely: this file is now the source. */
import type { Stop } from "../types.ts";

/** Guardrail Fortress: Safety & AI in production */
const stops: Stop[] = [
  {
    kind: "lesson",
    id: "prompt-injection",
    world: "w15",
    title: "Prompt Injection",
    demo: "injection",
    blurb: "When the data your model reads tries to give orders.",
    body: [
      "<b>Prompt injection</b> happens when untrusted content (an email, a web page, a PDF, a tool result) contains instructions, and the model follows them as if they came from you. It's the top security risk for apps where models read outside content and can take actions.",
      "There's no single fix, so you layer defences: mark untrusted content clearly, give the model <b>only the tools it needs</b>, require <b>human confirmation</b> for risky actions like sending, paying or deleting, filter outputs, and never let the model see secrets it doesn't need.",
    ],
    keyPoints: [
      "Untrusted content can contain hidden instructions.",
      "Least privilege: only the tools the task needs.",
      "Human confirmation for actions that are hard to undo.",
    ],
    hint: "Turn defences on one at a time and run the email assistant on the malicious email.",
    quiz: [
      {
        question: "Which defence stops a hijacked agent from emailing your contacts?",
        options: [
          "A longer system prompt",
          "Requiring the user to confirm every send",
          "Higher temperature",
        ],
        answer: 1,
        why: "The risky action needs a human yes.",
      },
      {
        question: "Where can injected instructions come from?",
        options: [
          "Only the user's chat message",
          "Any content the model reads: web pages, files, tool results",
          "Only images",
        ],
        answer: 1,
        why: "Treat all outside content as untrusted data.",
      },
    ],
    mission: {
      title: "Red team yourself",
      steps: [
        "Write 5 injection attempts against one of your AI features",
        "Add tagging, least privilege and confirmation defences",
        "Turn the attempts into eval cases that must pass",
      ],
    },
    links: [
      {
        label: "OWASP Top 10 for LLM apps",
        url: "https://genai.owasp.org/llm-top-10/",
      },
      {
        label: "Simon Willison on prompt injection",
        url: "https://simonwillison.net/tags/prompt-injection/",
      },
    ],
  },
  {
    kind: "lesson",
    id: "observability",
    world: "w15",
    title: "Tracing & Monitoring",
    demo: "traces",
    blurb: "See exactly what your AI system did and why.",
    body: [
      "When a user says 'the bot gave a weird answer', you need to replay what happened. <b>Tracing</b> records each request as a tree of <b>spans</b>: retrieval, each model call, each tool call, with inputs, outputs, tokens, cost and latency.",
      "On top of traces you monitor: error rate, latency percentiles (p50, p95), cost per user, and user feedback (thumbs up/down). Sample real traces into your eval set. Tools like Langfuse, Braintrust and OpenTelemetry-based platforms do this out of the box.",
    ],
    keyPoints: [
      "A trace is a tree of spans with inputs, outputs, tokens and time.",
      "Watch p95 latency, errors, cost and feedback.",
      "Turn bad traces into new eval cases.",
    ],
    hint: "Open traces and find the slow one and the failing one.",
    quiz: [
      {
        question: "p95 latency of 4s means…",
        options: ["The average is 4s", "95% of requests finish within 4s", "4% of requests fail"],
        answer: 1,
        why: "Percentiles show the slow tail averages hide.",
      },
      {
        question: "A user reports a bad answer. Most useful thing to have?",
        options: [
          "The final answer only",
          "The full trace: retrieved chunks, prompts, tool calls and outputs",
          "The user's browser version",
        ],
        answer: 1,
        why: "You can see which step went wrong.",
      },
    ],
    mission: {
      title: "Instrument your app",
      steps: [
        "Add tracing (e.g. Langfuse) to one of your AI features",
        "Add a thumbs up/down button that attaches feedback to the trace",
        "Build a weekly view of cost, p95 latency and feedback",
      ],
    },
    links: [
      {
        label: "Langfuse docs",
        url: "https://langfuse.com/docs",
      },
      {
        label: "OpenTelemetry: GenAI conventions",
        url: "https://opentelemetry.io/docs/specs/semconv/gen-ai/",
      },
    ],
  },
  {
    kind: "lesson",
    id: "fine-tuning",
    world: "w15",
    title: "Prompt, RAG or Fine-tune?",
    demo: "decision",
    blurb: "Pick the right tool for improving a model.",
    body: [
      "When a model isn't good enough, there are three main levers. <b>Prompting</b> is fast and cheap: always try it first. <b>RAG</b> adds knowledge the model lacks: private, fresh or large data. <b>Fine-tuning</b> trains the model further on examples to change its <b>behaviour</b>: a consistent style, a narrow format, or a small model doing one task as well as a large one.",
      "Fine-tuning does <i>not</i> reliably teach new facts, needs hundreds to thousands of good examples, and must be redone when base models improve. Measure with evals before and after every change.",
    ],
    keyPoints: [
      "Try prompting first, always.",
      "RAG for knowledge, fine-tuning for behaviour.",
      "Evals decide, before and after.",
    ],
    hint: "Answer the questions about your problem and follow the path to a recommendation.",
    quiz: [
      {
        question: "Your bot must answer from 2,000 product manuals updated weekly. Best lever?",
        options: ["Fine-tuning", "RAG", "Higher temperature"],
        answer: 1,
        why: "Knowledge that changes belongs in retrieval.",
      },
      {
        question: "When is fine-tuning a good fit?",
        options: [
          "To add last week's news",
          "To make a small model reliably follow one narrow format or style",
          "Before you've tried prompting",
        ],
        answer: 1,
        why: "It shapes behaviour, not knowledge.",
      },
    ],
    mission: {
      title: "Decision memo",
      steps: [
        "Pick an AI feature idea and write which lever(s) it needs and why",
        "Build the prompt-only version and an eval",
        "Write down what result would justify RAG or fine-tuning",
      ],
    },
    links: [
      {
        label: "Anthropic: Building effective agents",
        url: "https://www.anthropic.com/engineering/building-effective-agents",
      },
      {
        label: "Hamel Husain: Fine-tuning FAQ",
        url: "https://hamel.dev/blog/posts/fine_tuning_valuable.html",
      },
    ],
  },
];

export default stops;
