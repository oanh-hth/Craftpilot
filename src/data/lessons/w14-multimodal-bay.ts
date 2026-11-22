/* Moved from the reference app by scripts/extract-content.mjs. Edit freely: this file is now the source. */
import type { Stop } from "../types.ts";

/** Multimodal Bay: Vision, image generation, speech, browser AI */
const stops: Stop[] = [
  {
    kind: "lesson",
    id: "vision",
    world: "w14",
    title: "Vision Models",
    demo: "vision",
    blurb: "Models that read images, screenshots and sketches.",
    body: [
      "Vision-capable models take images alongside text. Internally the image is cut into <b>patches</b>, each turned into tokens, so a larger image costs more tokens. Resize images to what the task needs before sending them.",
      "For creative developers this unlocks a lot: turn a napkin sketch into HTML, describe artwork for alt text, critique a layout screenshot, read a whiteboard. Ask specific questions and request structured output for anything your code will use.",
    ],
    keyPoints: [
      "Images become patches, then tokens.",
      "Bigger image = more tokens; resize first.",
      "Great for sketch-to-code, alt text and UI review.",
    ],
    hint: "See how an image is cut into patches. If Claude is available, add your own image and ask about it.",
    quiz: [
      {
        question: "How can you cut the cost of an image request?",
        options: [
          "Send it twice",
          "Resize it to the smallest size that keeps needed detail",
          "Convert it to grayscale only",
        ],
        answer: 1,
        why: "Fewer pixels, fewer patches, fewer tokens.",
      },
      {
        question: "A good use of vision for accessibility?",
        options: ["Generating alt text drafts for images", "Removing images", "Making images load faster"],
        answer: 0,
        why: "Have a person review the drafts.",
      },
    ],
    mission: {
      title: "Sketch to UI",
      steps: [
        "Photograph a hand-drawn wireframe",
        "Send it to a vision model asking for semantic HTML + CSS",
        "Compare the result with the sketch and refine the prompt",
      ],
    },
    links: [
      {
        label: "Anthropic docs: Vision",
        url: "https://docs.anthropic.com/en/docs/build-with-claude/vision",
      },
    ],
  },
  {
    kind: "lesson",
    id: "diffusion",
    world: "w14",
    title: "Image Generation",
    demo: "diffusion",
    blurb: "From pure noise to a picture, one step at a time.",
    body: [
      "Most image generators are <b>diffusion models</b>. In training, they learn to remove a little noise from noisy images. To generate, you start from <b>pure random noise</b> and denoise step by step, steered by your text prompt, until an image appears.",
      "Settings you'll meet: <b>steps</b> (more is slower and often cleaner), <b>guidance</b> (how strictly to follow the prompt), and the <b>seed</b> (same seed + same settings = same image). For a product, treat images like any AI output: moderate them, label them, and respect artists and licences.",
    ],
    keyPoints: [
      "Generation = start from noise, denoise step by step.",
      "Steps, guidance and seed control the result.",
      "Moderate, label and respect licences.",
    ],
    hint: "Scrub through the denoising steps, change the seed, and run the full process.",
    quiz: [
      {
        question: "A diffusion model starts generating from…",
        options: ["A blank white canvas", "Random noise", "A stock photo"],
        answer: 1,
        why: "It denoises toward an image that matches the prompt.",
      },
      {
        question: "You want to recreate exactly the same image later. Save…",
        options: ["Only the prompt", "The prompt, settings and seed", "The file name"],
        answer: 1,
        why: "The seed fixes the starting noise.",
      },
    ],
    mission: {
      title: "Generative moodboard",
      steps: [
        "Generate 6 images for one theme using an image API",
        "Vary only the seed, then only guidance; note the effect",
        "Combine them in a CSS grid moodboard with credits and labels",
      ],
    },
    links: [
      {
        label: "Hugging Face diffusion course",
        url: "https://huggingface.co/learn/diffusion-course/unit0/1",
      },
      {
        label: "Jay Alammar: The illustrated Stable Diffusion",
        url: "https://jalammar.github.io/illustrated-stable-diffusion/",
      },
    ],
  },
  {
    kind: "lesson",
    id: "voice-ai",
    world: "w14",
    title: "Speech & Voice",
    demo: "voice",
    blurb: "Listen, think, speak, fast enough to feel like a conversation.",
    body: [
      "A voice assistant chains three stages: <b>speech-to-text</b> (STT), a <b>language model</b>, and <b>text-to-speech</b> (TTS). People notice delays above about one second, so every stage must <b>stream</b>: transcribe while the user speaks, start the model as soon as they stop, and speak the first sentence while the rest is still generating.",
      "Voice UX has its own rules: let users interrupt (barge-in), keep answers short, confirm actions out loud, and always show the text too, for accessibility.",
    ],
    keyPoints: [
      "STT → LLM → TTS, all streaming.",
      "Aim for under ~1 second to the first spoken word.",
      "Support interruption and always show the text.",
    ],
    hint: "Compare the response time of a pipeline that waits at each stage with one that streams.",
    quiz: [
      {
        question: "Biggest win for voice latency?",
        options: ["A louder voice", "Streaming between every stage", "Longer answers"],
        answer: 1,
        why: "Each stage starts before the previous finishes.",
      },
      {
        question: "'Barge-in' means…",
        options: ["The user can interrupt while the assistant speaks", "Automatic volume", "A wake word"],
        answer: 0,
        why: "Stop speaking as soon as the user starts.",
      },
    ],
    mission: {
      title: "Voice notes",
      steps: [
        "Transcribe a voice note with a speech-to-text API",
        "Summarise it with an LLM into a title and 3 bullets",
        "Read the summary back with a TTS voice and show the text",
      ],
    },
    links: [
      {
        label: "MDN: Web Speech API",
        url: "https://developer.mozilla.org/en-US/docs/Web/API/Web_Speech_API",
      },
    ],
  },
  {
    kind: "lesson",
    id: "browser-ai",
    world: "w14",
    title: "AI in the Browser",
    demo: "quantize",
    blurb: "Small models that run on the user's own device.",
    body: [
      "With <b>Transformers.js</b>, ONNX Runtime Web and WebGPU, smaller models (embeddings, classification, speech recognition, even small chat models) run <b>inside the browser</b>. Benefits: privacy (data never leaves the device), offline use, zero server cost and no network latency.",
      "The catch is size. <b>Quantization</b> stores weights in fewer bits (from 32-bit floats to 8 or 4 bits), shrinking downloads 4–8× with a small quality loss. Cache the model, show download progress, and run it in a Web Worker so the UI stays smooth.",
    ],
    keyPoints: [
      "Run small models locally: private, offline, free to serve.",
      "Quantize: fewer bits per weight, much smaller files.",
      "Cache, show progress, use a Web Worker.",
    ],
    hint: "Pick a model size and precision to see the download size and how long it takes on different connections.",
    quiz: [
      {
        question: "A 100M-parameter model in 32-bit floats is about…",
        options: ["40MB", "400MB", "4GB"],
        answer: 1,
        why: "100M × 4 bytes = 400MB.",
      },
      {
        question: "Why run the model in a Web Worker?",
        options: [
          "Workers are on the GPU",
          "Heavy computation would block the main thread and freeze the UI",
          "It's required by Transformers.js",
        ],
        answer: 1,
        why: "Same reason as long tasks in the event loop lesson.",
      },
    ],
    mission: {
      title: "Private semantic search",
      steps: [
        "Run a small embedding model with Transformers.js in a Web Worker",
        "Embed your notes locally and search them by meaning",
        "Compare q8 and fp32 versions for size and quality",
      ],
    },
    links: [
      {
        label: "Transformers.js",
        url: "https://huggingface.co/docs/transformers.js",
      },
      {
        label: "web.dev: AI on the web",
        url: "https://web.dev/explore/ai",
      },
    ],
  },
];

export default stops;
