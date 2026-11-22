/* Moved from the reference app by scripts/extract-content.mjs. Edit freely: this file is now the source. */
import type { Stop } from "../types.ts";

/** Schema Springs: Python, structured output, cost */
const stops: Stop[] = [
  {
    kind: "lesson",
    id: "python-basics",
    world: "w12",
    title: "Python for JS Devs",
    demo: "pyjs",
    blurb: "Read and write the language most AI tools speak.",
    body: [
      "Most AI research, notebooks, SDK examples and data tools are in <b>Python</b>, so an AI engineer needs to read it fluently even when shipping in TypeScript. The good news: you already know the concepts.",
      "The big differences: <b>indentation</b> defines blocks instead of braces, <code>def</code> instead of <code>function</code>, <b>lists</b> and <b>dicts</b> instead of arrays and objects, and <b>list comprehensions</b> instead of <code>map</code>/<code>filter</code>. Use a virtual environment (<code>uv</code> or <code>venv</code>) per project and Jupyter notebooks for experiments.",
    ],
    keyPoints: [
      "Indentation is syntax.",
      "list/dict ≈ array/object; comprehensions ≈ map/filter.",
      "One virtual environment per project.",
    ],
    hint: "Flip each card between JavaScript and Python to see the same idea in both.",
    quiz: [
      {
        question: "Python for [x * 2 for x in nums if x > 0] in JS is…",
        options: [
          "nums.map(x => x * 2).filter(x => x > 0)",
          "nums.filter(x => x > 0).map(x => x * 2)",
          "nums.reduce(x => x * 2)",
        ],
        answer: 1,
        why: "The filter runs first, then the map.",
      },
      {
        question: "What defines a block in Python?",
        options: ["Curly braces", "Indentation", "Semicolons"],
        answer: 1,
        why: "Wrong indentation is a syntax error.",
      },
    ],
    mission: {
      title: "Python warm-up",
      steps: [
        "Install uv and create a project with a virtual environment",
        "Call the Claude API from a Python script",
        "Rewrite one of your JS utilities in Python in a Jupyter notebook",
      ],
    },
    links: [
      {
        label: "Python official tutorial",
        url: "https://docs.python.org/3/tutorial/",
      },
      {
        label: "uv package manager",
        url: "https://docs.astral.sh/uv/",
      },
    ],
  },
  {
    kind: "lesson",
    id: "structured-output",
    world: "w12",
    title: "Structured Output",
    demo: "schema",
    blurb: "Make the model return data your code can trust.",
    body: [
      "When code reads an answer, free text is fragile. Ask for <b>JSON that matches a schema</b>, then <b>validate</b> it before using it, with zod in TypeScript or Pydantic in Python.",
      "Many APIs can now enforce a schema for you (structured outputs or a forced tool call), which removes most parsing failures. You still validate the <b>meaning</b>: is the date real, is the price positive? When validation fails, retry once with the error message included, then fall back gracefully.",
    ],
    keyPoints: [
      "Define a schema; validate every response.",
      "Let the API enforce the schema when it can.",
      "On failure: retry with the error, then fall back.",
    ],
    hint: "Run the validator on each model reply. See which ones fail and why.",
    quiz: [
      {
        question: "The model returns valid JSON with \"price\": -5. What catches this?",
        options: ["JSON.parse", "Schema validation with a rule like price ≥ 0", "Nothing can"],
        answer: 1,
        why: "Parsing checks syntax; your schema checks meaning.",
      },
      {
        question: "A response fails validation. A good first step?",
        options: [
          "Crash the app",
          "Retry once, telling the model the exact validation error",
          "Show raw JSON to the user",
        ],
        answer: 1,
        why: "Models fix specific errors well.",
      },
    ],
    mission: {
      title: "Recipe extractor",
      steps: [
        "Extract {title, ingredients[], minutes} from any recipe page text",
        "Validate with zod or Pydantic",
        "Add a retry-with-error loop and log failures",
      ],
    },
    links: [
      {
        label: "Anthropic docs: Structured outputs",
        url: "https://docs.anthropic.com/en/docs/build-with-claude/structured-outputs",
      },
      {
        label: "zod",
        url: "https://zod.dev/",
      },
      {
        label: "Pydantic",
        url: "https://docs.pydantic.dev/",
      },
    ],
  },
  {
    kind: "lesson",
    id: "cost-latency",
    world: "w12",
    title: "Cost, Speed & Caching",
    demo: "costcalc",
    blurb: "Design AI features people can afford and don't wait for.",
    body: [
      "Every call costs money per <b>input</b> and <b>output</b> token (output is usually several times pricier) and takes time. The levers: pick the <b>smallest model</b> that passes your evals, keep prompts lean, cap output length, and stream.",
      "<b>Prompt caching</b> helps when many requests share a long prefix (a big system prompt, a document, tool definitions). The provider stores the processed prefix, so later calls read it at a fraction of the price and much faster. Put stable content first and the changing part last.",
    ],
    keyPoints: [
      "Cost = input tokens × price + output tokens × price.",
      "Use the smallest model that passes your evals.",
      "Cache long shared prefixes; put changing text last.",
    ],
    hint: "Adjust usage and the cache hit rate. Prices here are example numbers; check your provider's pricing page for real ones.",
    quiz: [
      {
        question: "Which prompt layout benefits most from caching?",
        options: [
          "User question first, then a long document",
          "Long stable document and instructions first, user question last",
          "Random order",
        ],
        answer: 1,
        why: "Caches match from the start of the prompt.",
      },
      {
        question: "Your feature is too slow and too expensive but quality is high. First experiment?",
        options: ["Try a smaller, faster model and run your evals", "Raise max_tokens", "Remove streaming"],
        answer: 0,
        why: "Evals tell you whether the cheaper model is good enough.",
      },
    ],
    mission: {
      title: "Budget a feature",
      steps: [
        "Estimate tokens per request for one AI feature you want to build",
        "Compute monthly cost for 1k, 10k and 100k users",
        "Add prompt caching and measure the change in latency",
      ],
    },
    links: [
      {
        label: "Anthropic docs: Prompt caching",
        url: "https://docs.anthropic.com/en/docs/build-with-claude/prompt-caching",
      },
      {
        label: "Anthropic pricing",
        url: "https://www.anthropic.com/pricing",
      },
    ],
  },
];

export default stops;
