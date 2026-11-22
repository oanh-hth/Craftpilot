/* Moved from the reference app by scripts/extract-content.mjs. Edit freely: this file is now the source. */
import type { Stop } from "../types.ts";

/** Model Mountain: How LLMs work & how to call them */
const stops: Stop[] = [
  {
    kind: "lesson",
    id: "tokens-llm",
    world: "w6",
    title: "Tokens & Context",
    demo: "tokenizer",
    blurb: "Models read pieces of words, inside a limited window.",
    body: [
      "A large language model never sees letters or whole words. Text is split into <b>tokens</b>: common words are one token, rare words are several pieces. In English, one token is about 4 characters, roughly ¾ of a word.",
      "Everything the model can consider in one call (instructions, documents, chat history, its own answer) must fit in the <b>context window</b>, measured in tokens. Tokens are also how you're billed. A big part of AI engineering is choosing what goes into that window.",
    ],
    keyPoints: [
      "Text → tokens, about 4 characters each in English.",
      "The context window holds input and output.",
      "Cost and speed scale with tokens.",
    ],
    hint: "Type anything to see it split into tokens and fill the context window. (This demo approximates a real tokenizer.)",
    quiz: [
      {
        question: "About how many tokens is a 750-word English article?",
        options: ["About 75", "About 1,000", "About 7,500"],
        answer: 1,
        why: "Roughly 4 characters or ¾ of a word per token.",
      },
      {
        question: "What must fit inside the context window?",
        options: [
          "Only your question",
          "The prompt, any documents, history and the model's answer",
          "Only the system prompt",
        ],
        answer: 1,
        why: "Input and output share the window.",
      },
    ],
    mission: {
      title: "Count your tokens",
      steps: [
        "Use the token counting endpoint or an online tokenizer on 3 texts",
        "Compare English, Vietnamese and code",
        "Write down which uses the most tokens per character and why",
      ],
    },
    links: [
      {
        label: "Anthropic docs: Token counting",
        url: "https://docs.anthropic.com/en/docs/build-with-claude/token-counting",
      },
      {
        label: "Andrej Karpathy: Let's build the GPT tokenizer",
        url: "https://www.youtube.com/watch?v=zduSFxRajkE",
      },
    ],
  },
  {
    kind: "lesson",
    id: "temperature",
    world: "w6",
    title: "Sampling & Temperature",
    demo: "temperature",
    blurb: "The model predicts probabilities; sampling picks one.",
    body: [
      "At each step, a model outputs a score for every possible next token. A <b>softmax</b> turns those scores into probabilities, and the system <b>samples</b> one token, appends it, and repeats. That's all text generation is: next-token prediction in a loop.",
      "<b>Temperature</b> reshapes the probabilities before sampling. Low temperature sharpens them, so the top choice almost always wins: consistent and focused. High temperature flattens them, giving surprise and variety, and more mistakes.",
    ],
    keyPoints: [
      "Generation = predict, sample, append, repeat.",
      "Low temperature: focused and repeatable.",
      "High temperature: varied and creative, less reliable.",
    ],
    hint: "Slide the temperature and sample many times. Watch the histogram.",
    quiz: [
      {
        question: "You're extracting dates from invoices into JSON. Which temperature?",
        options: ["Low", "High", "It doesn't matter"],
        answer: 0,
        why: "You want the most likely, consistent answer.",
      },
      {
        question: "What does sampling do?",
        options: [
          "Picks the next token according to the probabilities",
          "Trains the model",
          "Counts tokens",
        ],
        answer: 0,
        why: "Then the token is appended and the loop continues.",
      },
    ],
    mission: {
      title: "Temperature experiment",
      steps: [
        "Send the same creative prompt 5 times at temperature 0 and 5 times at 1",
        "Compare variety and quality",
        "Decide a default temperature for a brainstorming feature",
      ],
    },
    links: [
      {
        label: "3Blue1Brown: How LLMs work (video)",
        url: "https://www.youtube.com/watch?v=wjZofJX0v4M",
      },
    ],
  },
  {
    kind: "lesson",
    id: "prompting",
    world: "w6",
    title: "Prompt Engineering",
    demo: "promptlab",
    blurb: "Clear instructions, context and format beat magic words.",
    body: [
      "A good prompt reads like a brief to a smart new colleague. Say <b>who</b> they are and who the audience is, <b>what</b> the task is, the <b>context</b> they need, the output <b>format</b> you want, and an <b>example</b> if format matters.",
      "Wrap documents and data in clear tags like <code>&lt;document&gt;</code> so instructions and data don't mix. Ask for structured output (like JSON) when code will read the answer. Treat prompts like code: version them and test them with evals.",
    ],
    keyPoints: [
      "Role, task, context, format, examples.",
      "Separate instructions from data with tags.",
      "Version and test prompts like code.",
    ],
    hint: "Turn prompt parts on and off and watch the prompt take shape. Run it to see the difference.",
    quiz: [
      {
        question: "Your app parses the answer in code. You should…",
        options: [
          "Hope the format is right",
          "Ask for a specific structured format such as JSON with given keys",
          "Use a higher temperature",
        ],
        answer: 1,
        why: "Spell out the schema; many APIs can also enforce it.",
      },
      {
        question: "Why put a pasted article inside <article> tags?",
        options: [
          "Models need HTML",
          "To separate the data from your instructions clearly",
          "It reduces cost",
        ],
        answer: 1,
        why: "Clear boundaries reduce confusion and prompt injection risk.",
      },
    ],
    mission: {
      title: "Prompt portfolio",
      steps: [
        "Write a prompt that turns a product description into 3 ad headlines as JSON",
        "Test it on 5 different products",
        "Improve it twice and keep each version",
      ],
    },
    links: [
      {
        label: "Anthropic: Prompt engineering overview",
        url: "https://docs.anthropic.com/en/docs/build-with-claude/prompt-engineering/overview",
      },
      {
        label: "Anthropic: Interactive prompt tutorial",
        url: "https://github.com/anthropics/prompt-eng-interactive-tutorial",
      },
    ],
  },
  {
    kind: "lesson",
    id: "streaming-api",
    world: "w6",
    title: "Calling Models & Streaming",
    demo: "streaming",
    blurb: "Keep keys on the server and stream tokens to the UI.",
    body: [
      "Your front-end must <b>never</b> hold a model API key: anyone can read it in DevTools. The browser calls <b>your</b> server, your server calls the model API with the secret key, and the answer flows back.",
      "Models generate token by token, so <b>stream</b> the response: the first words appear in a fraction of a second instead of after the whole answer. On the server, use the SDK's streaming helper; in the browser, read the response body with a <code>ReadableStream</code> reader and append text as it arrives. Always give users a Stop button.",
    ],
    keyPoints: [
      "API keys live on the server, never in the browser.",
      "Streaming cuts time-to-first-token.",
      "Show progress and offer a Stop button.",
    ],
    hint: "Send the same request with and without streaming and compare when the first words appear.",
    quiz: [
      {
        question: "Where should the model API key live?",
        options: [
          "In a .env file bundled into the front-end",
          "On your server, read from an environment variable",
          "In localStorage",
        ],
        answer: 1,
        why: "Anything bundled into front-end code is public.",
      },
      {
        question: "What does streaming improve most?",
        options: ["Total generation time", "Time until the user sees the first words", "Answer quality"],
        answer: 1,
        why: "The total is similar; perceived speed is far better.",
      },
    ],
    mission: {
      title: "Streaming chat",
      steps: [
        "Build a tiny Node or Next.js route that streams from the Claude API",
        "Render the stream in a chat UI as it arrives",
        "Add a Stop button with AbortController",
      ],
    },
    links: [
      {
        label: "Anthropic docs: Streaming messages",
        url: "https://docs.anthropic.com/en/docs/build-with-claude/streaming",
      },
      {
        label: "Vercel AI SDK",
        url: "https://ai-sdk.dev/",
      },
    ],
  },
];

export default stops;
