/* Moved from the reference app by scripts/extract-content.mjs. Edit freely: this file is now the source. */
import type { Stop } from "../types.ts";

/** Agent Archipelago: AI systems engineering */
const stops: Stop[] = [
  {
    kind: "lesson",
    id: "embeddings",
    world: "w7",
    title: "Embeddings",
    demo: "embeddings",
    blurb: "Turn meaning into coordinates and search by similarity.",
    body: [
      "An <b>embedding model</b> turns text into a long list of numbers, a vector, where texts with similar <b>meaning</b> land close together. 'kitten' sits near 'cat', far from 'database'.",
      "To search by meaning, embed your documents once, embed the user's query, then find the closest vectors with <b>cosine similarity</b> (1 = same direction, 0 = unrelated). Real embeddings have hundreds or thousands of dimensions. This demo flattens them to 2 so you can see them.",
    ],
    keyPoints: [
      "Embeddings place meaning in space.",
      "Cosine similarity measures closeness.",
      "Search finds the nearest vectors, not matching words.",
    ],
    hint: "Pick a query. It finds the closest phrases by angle, even without sharing a word.",
    quiz: [
      {
        question: "A query 'feline nap' finds 'cat sleeping on a sofa' because…",
        options: ["They share keywords", "Their vectors point in a similar direction", "Alphabetical order"],
        answer: 1,
        why: "Semantic search compares meaning, not words.",
      },
      {
        question: "Cosine similarity close to 0 means…",
        options: ["Identical", "Unrelated", "Opposite meaning, always"],
        answer: 1,
        why: "The vectors are roughly perpendicular.",
      },
    ],
    mission: {
      title: "Semantic search",
      steps: [
        "Embed 50 short notes with an embedding API (Voyage, OpenAI or a local model)",
        "Store vectors in a JSON file or pgvector",
        "Build a search box that returns the top 5 matches",
      ],
    },
    links: [
      {
        label: "Anthropic docs: Embeddings",
        url: "https://docs.anthropic.com/en/docs/build-with-claude/embeddings",
      },
      {
        label: "Transformers.js (embeddings in the browser)",
        url: "https://huggingface.co/docs/transformers.js",
      },
    ],
  },
  {
    kind: "lesson",
    id: "rag",
    world: "w7",
    title: "Retrieval (RAG)",
    demo: "rag",
    blurb: "Give the model the right pages before it answers.",
    body: [
      "Models don't know your private or recent data. <b>Retrieval-Augmented Generation</b> fixes that: find the most relevant pieces of your documents and put them in the prompt, then ask the model to answer <b>from those pieces</b>, with citations.",
      "The pipeline: <b>chunk</b> documents into passages, <b>embed</b> and store them, then at question time <b>retrieve</b> the top matches, <b>augment</b> the prompt with them, and <b>generate</b>. Most RAG quality problems are retrieval problems: bad chunks or the wrong top results.",
    ],
    keyPoints: [
      "Chunk → embed → store → retrieve → augment → generate.",
      "Ask for answers grounded in the sources, with citations.",
      "Debug retrieval first.",
    ],
    hint: "Step through the pipeline for one question about a café's handbook.",
    quiz: [
      {
        question: "A RAG bot gives a wrong answer. The source text exists. Check first…",
        options: ["The model's temperature", "Whether retrieval returned the right chunks", "The font"],
        answer: 1,
        why: "If the right chunk never reached the prompt, the model can't use it.",
      },
      {
        question: "Why cite sources in the answer?",
        options: [
          "It looks academic",
          "Users can verify and you can spot mistakes",
          "It's required by the API",
        ],
        answer: 1,
        why: "Citations build trust and make debugging easier.",
      },
    ],
    mission: {
      title: "Docs chatbot",
      steps: [
        "Chunk a documentation site or your notes into ~300 word passages",
        "Build retrieval with embeddings and answer with citations",
        "Write 10 test questions and check retrieval for each",
      ],
    },
    links: [
      {
        label: "Anthropic: Contextual retrieval",
        url: "https://www.anthropic.com/news/contextual-retrieval",
      },
    ],
  },
  {
    kind: "lesson",
    id: "agents",
    world: "w7",
    title: "Tools & Agents",
    demo: "agent",
    blurb: "Let the model call your functions in a loop.",
    body: [
      "With <b>tool use</b>, you describe functions (name, description, JSON schema for inputs). The model can answer with a request to call one. <b>Your code</b> runs it and sends back the result, and the model continues.",
      "An <b>agent</b> is that loop repeated: the model decides the next step, calls tools, reads results, and stops when the goal is met. Good agents have clear tool descriptions, limits on steps and cost, and a human check before anything risky like spending money or deleting data.",
    ],
    keyPoints: [
      "Tools = functions described with JSON schema.",
      "Your code executes tools; the model only requests them.",
      "Agent = model + tools + loop + stop conditions.",
    ],
    hint: "Step through the loop. Each tool call goes out to your code and comes back as a result.",
    quiz: [
      {
        question: "Who actually runs the tool function?",
        options: [
          "The model, on the provider's servers",
          "Your application code",
          "The browser automatically",
        ],
        answer: 1,
        why: "The model only asks; you run it and return the result.",
      },
      {
        question: "A good safety guard for an agent that can send emails?",
        options: [
          "Higher temperature",
          "Ask a human to confirm before sending",
          "Remove the tool description",
        ],
        answer: 1,
        why: "Keep a human in the loop for actions that are hard to undo.",
      },
    ],
    mission: {
      title: "Creative agent",
      steps: [
        "Define 2 tools: get_palette(mood) and render_poster(title, colors)",
        "Run the tool-use loop with the Claude API",
        "Show each step of the loop in your UI",
      ],
    },
    links: [
      {
        label: "Anthropic docs: Tool use",
        url: "https://docs.anthropic.com/en/docs/build-with-claude/tool-use/overview",
      },
      {
        label: "Anthropic: Building effective agents",
        url: "https://www.anthropic.com/engineering/building-effective-agents",
      },
    ],
  },
  {
    kind: "lesson",
    id: "evals",
    world: "w7",
    title: "Evals",
    demo: "evals",
    blurb: "Prove your AI feature works, with tests.",
    body: [
      "AI output varies, so 'it looked fine when I tried it' isn't enough. An <b>eval</b> is a test suite for an AI feature: a set of inputs, plus checks that grade each output.",
      "Checks can be <b>code</b> (valid JSON? under 280 characters? includes the price?) or a <b>model grader</b> that scores qualities like tone against a rubric. Run evals on every prompt or model change and track the pass rate, the same way you'd run unit tests.",
    ],
    keyPoints: [
      "Evals = test cases + graders + a score.",
      "Use code checks where you can, model graders where you must.",
      "Re-run on every prompt or model change.",
    ],
    hint: "Run the eval suite on prompt v1, then on v2, and compare the scores.",
    quiz: [
      {
        question: "Which check is best done with code, not a model grader?",
        options: ["Is the output valid JSON?", "Is the tone friendly?", "Is it funny?"],
        answer: 0,
        why: "Deterministic checks are cheaper and exact.",
      },
      {
        question: "When should you run your evals?",
        options: [
          "Once at launch",
          "Whenever the prompt, model or retrieval changes",
          "Only when users complain",
        ],
        answer: 1,
        why: "Treat them like a regression test suite.",
      },
    ],
    mission: {
      title: "Eval harness",
      steps: [
        "Write 15 test cases for one of your prompts",
        "Add 2 code checks and 1 model-graded check",
        "Improve the prompt until the pass rate is above 90%",
      ],
    },
    links: [
      {
        label: "Anthropic docs: Create strong empirical evaluations",
        url: "https://docs.anthropic.com/en/docs/test-and-evaluate/develop-tests",
      },
      {
        label: "Hamel Husain: Your AI product needs evals",
        url: "https://hamel.dev/blog/posts/evals/",
      },
    ],
  },
];

export default stops;
