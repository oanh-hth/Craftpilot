/* Moved from the reference app by scripts/extract-content.mjs. Edit freely: this file is now the source. */
import type { Stop } from "../types.ts";

/** Retrieval Reef: Advanced RAG & MCP */
const stops: Stop[] = [
  {
    kind: "lesson",
    id: "chunking",
    world: "w13",
    title: "Chunking Strategies",
    demo: "chunker",
    blurb: "How you cut documents decides what search can find.",
    body: [
      "Chunks that are too big bury the answer in noise; chunks that are too small lose context. Typical starting points are 200–800 tokens with a 10–20% <b>overlap</b>, so a sentence split across two chunks still appears whole in one of them.",
      "Better still, chunk along <b>structure</b>: headings, paragraphs, functions in code. Add context to each chunk (the document title and section heading) so a chunk like 'it costs $20' still says <i>what</i> costs $20. Anthropic calls this <b>contextual retrieval</b>.",
    ],
    keyPoints: [
      "Balance size: enough context, not too much noise.",
      "Overlap keeps split sentences whole.",
      "Chunk by structure and prepend context.",
    ],
    hint: "Change the chunk size, overlap and strategy, and watch how the text is cut.",
    quiz: [
      {
        question: "Why add overlap between chunks?",
        options: [
          "It saves storage",
          "Sentences split at a boundary still appear complete in one chunk",
          "Embedding models require it",
        ],
        answer: 1,
        why: "It protects ideas that cross a boundary.",
      },
      {
        question: "A chunk says only 'Refunds take 5 days.' What improves retrieval?",
        options: [
          "Making it shorter",
          "Prepending context like 'Shop handbook > Returns policy'",
          "Removing punctuation",
        ],
        answer: 1,
        why: "Context helps both embedding and keyword search.",
      },
    ],
    mission: {
      title: "Chunking experiment",
      steps: [
        "Chunk one long document 3 ways: fixed size, by paragraph and by heading",
        "Run the same 10 questions on each",
        "Record which strategy finds the right chunk most often",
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
    id: "hybrid-search",
    world: "w13",
    title: "Hybrid Search & Reranking",
    demo: "hybrid",
    blurb: "Combine keywords and meaning, then rerank.",
    body: [
      "Vector search finds meaning but can miss exact terms like product codes and names. Keyword search (<b>BM25</b>) nails exact terms but misses synonyms. <b>Hybrid search</b> runs both and merges the lists, often with <b>Reciprocal Rank Fusion</b>: each result scores 1/(k + rank) in each list, and the scores add up.",
      "Then a <b>reranker</b>, a model that reads the query and each candidate together, reorders the top results much more precisely than either search alone. Retrieve broadly (top 50), rerank, keep the best 5.",
    ],
    keyPoints: [
      "BM25 for exact terms, vectors for meaning.",
      "Reciprocal Rank Fusion merges ranked lists.",
      "Retrieve wide, rerank, keep a few.",
    ],
    hint: "Search with a code-like query and a natural one. Compare keyword, vector, fused and reranked results.",
    quiz: [
      {
        question: "A user searches for the error code 'ERR_42'. Which search is strongest?",
        options: ["Pure vector search", "Keyword search (BM25)", "Random sampling"],
        answer: 1,
        why: "Exact rare tokens are keyword search's strength.",
      },
      {
        question: "What does a reranker do?",
        options: [
          "Embeds documents faster",
          "Reads query and candidate together to reorder top results",
          "Deletes duplicates",
        ],
        answer: 1,
        why: "It's slower but far more precise, so use it on a short list.",
      },
    ],
    mission: {
      title: "Hybrid upgrade",
      steps: [
        "Add BM25 search next to your vector search",
        "Merge the lists with Reciprocal Rank Fusion",
        "Add a reranker and compare hit rate on your test questions",
      ],
    },
    links: [
      {
        label: "Pinecone: Hybrid search",
        url: "https://www.pinecone.io/learn/hybrid-search-intro/",
      },
      {
        label: "Voyage AI rerankers",
        url: "https://docs.voyageai.com/docs/reranker",
      },
    ],
  },
  {
    kind: "lesson",
    id: "mcp",
    world: "w13",
    title: "Model Context Protocol",
    demo: "mcpdemo",
    blurb: "One standard plug between AI apps and tools.",
    body: [
      "Every AI app used to write its own integration for every tool. The <b>Model Context Protocol</b> (MCP) is an open standard that fixes this: a <b>server</b> exposes <b>tools</b> (actions), <b>resources</b> (readable data) and <b>prompts</b> (templates); any MCP <b>client</b> inside a host app (Claude, an IDE, your own app) can use them.",
      "Write one MCP server for your design system, your database or your CMS, and every MCP-capable assistant can use it. Servers run locally (stdio) or remotely (HTTP). Treat them like any integration: least privilege, and confirmation for risky actions.",
    ],
    keyPoints: [
      "MCP servers expose tools, resources and prompts.",
      "Clients in host apps connect to many servers.",
      "Build once, use from any MCP-capable assistant.",
    ],
    hint: "Send a request and follow it from the host through the MCP client to the right server and back.",
    quiz: [
      {
        question: "In MCP, a 'resource' is…",
        options: [
          "An action with side effects",
          "Data the model can read, like a file or a record",
          "A billing unit",
        ],
        answer: 1,
        why: "Tools act; resources are read.",
      },
      {
        question: "Main benefit of MCP for a tool builder?",
        options: ["Faster models", "Build one server and it works with many AI apps", "Free hosting"],
        answer: 1,
        why: "It's a shared protocol, like USB for AI tools.",
      },
    ],
    mission: {
      title: "Your first MCP server",
      steps: [
        "Build an MCP server with the TypeScript or Python SDK",
        "Expose one tool (e.g. search_icons) and one resource (your design tokens)",
        "Connect it to Claude Desktop or Claude Code and use it",
      ],
    },
    links: [
      {
        label: "modelcontextprotocol.io",
        url: "https://modelcontextprotocol.io/",
      },
      {
        label: "MCP TypeScript SDK",
        url: "https://github.com/modelcontextprotocol/typescript-sdk",
      },
    ],
  },
];

export default stops;
