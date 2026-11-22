/* Expansion: 7 more worlds for the creative and AI sides. Loaded after content.js. */
(function () {
  const NEW_WORLDS = [
    { id: "w9", name: "Spring Lab", skill: "Pro animation: GSAP, springs, Rive", hue: "var(--c-orange)", glyph: "spring",
      intro: "Go beyond CSS transitions. Choreograph timelines, make motion feel physical and build interactive animated characters." },
    { id: "w10", name: "Design Atelier", skill: "Color, type & creative input", hue: "var(--c-rose)", glyph: "palette",
      intro: "Creative developers think like designers. Build palettes with color theory, set type with a scale and turn the pointer into a brush." },
    { id: "w11", name: "3D & Sound Studio", skill: "Three.js depth, Web Audio, WebGPU", hue: "var(--c-teal)", glyph: "wave",
      intro: "Build worlds you can see and hear: scene graphs, light and materials, synthesizers and the GPU's raw compute power." },
    { id: "w12", name: "Schema Springs", skill: "Python, structured output, cost", hue: "var(--c-lime)", glyph: "code",
      intro: "The everyday craft of AI engineering: read Python, make models return data your code can trust, and keep cost and speed under control." },
    { id: "w13", name: "Retrieval Reef", skill: "Advanced RAG & MCP", hue: "var(--c-indigo)", glyph: "layers",
      intro: "Make retrieval actually good with better chunks and hybrid search, then connect models to real tools with MCP." },
    { id: "w14", name: "Multimodal Bay", skill: "Vision, image generation, speech, browser AI", hue: "var(--c-sky)", glyph: "eye",
      intro: "Models that see, draw, listen and speak, and models small enough to run inside the browser itself." },
    { id: "w15", name: "Guardrail Fortress", skill: "Safety & AI in production", hue: "var(--c-coral)", glyph: "shield",
      intro: "Ship AI responsibly: defend against prompt injection, watch your system with traces, and know when fine-tuning is worth it." }
  ];

  const NEW_LESSONS = [
  /* ---------------- Spring Lab ---------------- */
  { id: "gsap-timeline", world: "w9", title: "Timelines & Stagger", demo: "timeline",
    blurb: "Choreograph many animations as one sequence.",
    body: [
      "Real motion design is choreography: a heading slides in, then cards follow one after another, then a button pops. Chaining separate animations with delays is fragile. A <b>timeline</b> holds them all on one clock, so you can play, reverse, scrub or speed up the whole sequence.",
      "<b>GSAP</b> is the industry tool: <code>gsap.timeline()</code> with <code>.to()</code> and <code>.from()</code> calls, a <b>position parameter</b> (<code>\"-=0.2\"</code> overlaps with the previous step, <code>\"&lt;\"</code> starts with it) and <code>stagger</code> to offset a group. Motion (formerly Framer Motion) offers <code>animate()</code> sequences and stagger for React."
    ],
    keys: ["A timeline puts many tweens on one controllable clock.", "Position parameters overlap steps for a natural flow.", "Stagger offsets a group so it reads as a wave."],
    hint: "Play, scrub and reverse the sequence. Change the stagger and overlap to feel the difference.",
    quiz: [
      { q: "In GSAP, what does the position parameter \"-=0.3\" do?", a: ["Delays the step by 0.3s", "Starts the step 0.3s before the previous one ends", "Shortens the step by 0.3s"], c: 1, why: "Overlaps make sequences feel fluid instead of robotic." },
      { q: "Why use a timeline instead of separate delays?", a: ["Timelines are always faster", "You can control the whole sequence: pause, reverse, scrub, change speed", "Delays don't work in JavaScript"], c: 1, why: "One clock is easy to control and edit." }
    ],
    mission: { title: "Hero choreography", steps: ["Animate a hero: heading, subtitle, 3 cards and a button with one GSAP timeline", "Use stagger and at least two position parameters", "Wire a scrubber input to timeline.progress()"] },
    links: [["GSAP: Timelines", "https://gsap.com/docs/v3/GSAP/Timeline/"], ["Motion for React", "https://motion.dev/"]]
  },
  { id: "spring-physics", world: "w9", title: "Spring Physics", demo: "spring",
    blurb: "Motion that responds like a real object.",
    body: [
      "Easing curves have a fixed duration. <b>Springs</b> don't: they simulate a weight on a spring, described by <b>stiffness</b> (how strongly it pulls to the target), <b>damping</b> (how quickly it calms down) and <b>mass</b>.",
      "Springs shine for interaction. When you throw a card and let go, a spring starts from the card's current <b>velocity</b>, so the motion continues naturally instead of restarting. That's why iOS, Motion and react-spring all lean on springs for gestures."
    ],
    keys: ["Stiffness pulls, damping calms, mass adds weight.", "Springs keep velocity across interruptions.", "Use springs for gestures, easing for simple UI fades."],
    hint: "Drag the ball and throw it. Change stiffness and damping and watch the graph.",
    quiz: [
      { q: "Low damping makes a spring…", a: ["Stop instantly", "Bounce and wobble longer", "Move in a straight line"], c: 1, why: "Less damping means less energy lost each oscillation." },
      { q: "Why are springs good for drag-and-release gestures?", a: ["They are cheaper to compute", "They start from the object's current velocity, so the motion feels continuous", "They always take 300ms"], c: 1, why: "Easing restarts from zero speed; springs don't." }
    ],
    mission: { title: "Throwable cards", steps: ["Build a stack of cards you can drag and throw", "Animate the release with a spring (Motion or your own integrator)", "Tune 3 spring presets: gentle, snappy, bouncy"] },
    links: [["Josh Comeau: A friendly introduction to spring physics", "https://www.joshwcomeau.com/animation/a-friendly-introduction-to-spring-physics/"], ["Motion: spring transitions", "https://motion.dev/docs/spring"]]
  },
  { id: "rive-lottie", world: "w9", title: "Interactive Characters", demo: "statemachine",
    blurb: "Rive state machines and Lottie files for designed animation.",
    body: [
      "Some animation is better drawn by a designer than coded by hand. <b>Lottie</b> plays animations exported from After Effects as JSON: great for icons and illustrations that just play.",
      "<b>Rive</b> goes further with <b>state machines</b>: the designer builds states (idle, hover, pressed, success) and transitions between them, and your code only sets <b>inputs</b> (a boolean, a number, a trigger). The character decides how to animate. This splits the work cleanly between designer and developer."
    ],
    keys: ["Lottie: play designed animation from JSON.", "Rive: interactive state machines driven by inputs.", "Code sets inputs; the file decides the motion."],
    hint: "Hover, press and trigger the inputs. Watch the state machine route the character.",
    quiz: [
      { q: "In a Rive state machine, what does your code usually change?", a: ["Every keyframe", "Inputs such as booleans, numbers and triggers", "The SVG paths"], c: 1, why: "The designed transitions react to those inputs." },
      { q: "A designer hands you an After Effects icon animation. The quickest way to ship it?", a: ["Rebuild it in CSS", "Export it as Lottie JSON and play it", "Record it as a GIF"], c: 1, why: "Lottie keeps it vector, small and sharp." }
    ],
    mission: { title: "Animated mascot", steps: ["Remix a community Rive file with a state machine", "Drive its inputs from hover, click and form validation", "Add a Lottie success animation to a form"] },
    links: [["Rive docs: State machine", "https://rive.app/docs/editor/state-machine/state-machine"], ["LottieFiles", "https://lottiefiles.com/"]]
  },

  /* ---------------- Design Atelier ---------------- */
  { id: "color-theory", world: "w10", title: "Color Theory", demo: "colorwheel",
    blurb: "Build palettes from relationships on the color wheel.",
    body: [
      "Palettes that feel right usually follow a <b>harmony</b>: <b>complementary</b> colors sit opposite on the wheel (strong contrast), <b>analogous</b> ones are neighbours (calm), <b>triadic</b> ones are evenly spaced (lively).",
      "Pick colors in <b>OKLCH</b>, a modern CSS color space where L is perceived lightness, C is chroma (colorfulness) and H is hue. Unlike HSL, the same L looks equally bright across hues, so a palette built in OKLCH has even contrast. A good rule: one dominant color, one accent, the rest tinted neutrals."
    ],
    keys: ["Harmonies: complementary, analogous, triadic.", "OKLCH keeps lightness consistent across hues.", "One accent, tinted neutrals, plenty of space."],
    hint: "Drag the hue and switch harmonies. The swatches are real oklch() colors.",
    quiz: [
      { q: "Two colors opposite each other on the wheel are…", a: ["Analogous", "Complementary", "Monochrome"], c: 1, why: "Opposites give maximum hue contrast." },
      { q: "Why prefer OKLCH over HSL for palettes?", a: ["It has more colors", "Equal L values look equally light across hues", "It is older and better supported"], c: 1, why: "HSL yellow at 50% looks far lighter than HSL blue at 50%." }
    ],
    mission: { title: "Palette study", steps: ["Make 3 palettes for one brand: complementary, analogous and triadic", "Define them as oklch() custom properties", "Check every text pair for 4.5:1 contrast"] },
    links: [["Evil Martians: OKLCH in CSS", "https://evilmartians.com/chronicles/oklch-in-css-why-quit-rgb-hsl"], ["oklch.com picker", "https://oklch.com/"]]
  },
  { id: "type-scale", world: "w10", title: "Typography & Scale", demo: "typescale",
    blurb: "Pick sizes from a ratio, not from thin air.",
    body: [
      "Good typography uses a <b>type scale</b>: start from a base size and multiply by a ratio for each step up (1.25 is a major third, 1.333 a perfect fourth, 1.618 the golden ratio). Every heading then relates to every other.",
      "On the web, make the scale <b>fluid</b> with <code>clamp(min, preferred, max)</code> so headings grow with the screen without media queries. Pair a characterful display face with a calm body face, keep lines around 65 characters and give body text a line height near 1.5."
    ],
    keys: ["Sizes = base × ratio^step.", "clamp() makes type fluid between screen sizes.", "65 characters per line, 1.5 line height for body."],
    hint: "Change the base size, ratio and screen width. Copy the generated clamp() values.",
    quiz: [
      { q: "Base 16px, ratio 1.25. Size of step 2?", a: ["20px", "25px", "32px"], c: 1, why: "16 × 1.25 × 1.25 = 25px." },
      { q: "What does clamp(1.5rem, 4vw, 3rem) do?", a: ["Picks a random size", "Scales with the viewport but never below 1.5rem or above 3rem", "Always uses 4vw"], c: 1, why: "Preferred value with a floor and a ceiling." }
    ],
    mission: { title: "Type system", steps: ["Choose a font pairing on Google Fonts and justify it in one sentence", "Generate a fluid 6-step scale with clamp()", "Set an article page with it and test it on a phone and a wide screen"] },
    links: [["Utopia: fluid type scale calculator", "https://utopia.fyi/type/calculator/"], ["Butterick's Practical Typography", "https://practicaltypography.com/"]]
  },
  { id: "pointer-art", world: "w10", title: "Pointer & Gestures", demo: "brush",
    blurb: "Turn input into expression: speed, pressure and gestures.",
    body: [
      "Pointer Events unify mouse, touch and pen in one API. Besides x and y you get <code>pressure</code>, <code>pointerType</code> and tilt for pens, and with <code>getCoalescedEvents()</code> you get every in-between point for smooth strokes.",
      "Creative interaction reads <b>how</b> people move, not just where: speed can change brush size, direction can change color, a long press can switch tools. Always call <code>setPointerCapture</code> on press so drags keep working outside the element, and add <code>touch-action: none</code> so the page doesn't scroll while drawing."
    ],
    keys: ["One API for mouse, touch and pen.", "Use speed and pressure as expressive inputs.", "setPointerCapture + touch-action: none for drawing."],
    hint: "Draw on the canvas. Fast strokes get thinner; switch brushes to map speed differently.",
    quiz: [
      { q: "Which CSS stops the page from scrolling while someone draws with a finger?", a: ["overflow: hidden", "touch-action: none", "user-select: none"], c: 1, why: "It tells the browser not to treat the touch as a scroll." },
      { q: "How do you compute pointer speed?", a: ["event.speed", "Distance between two events divided by the time between them", "event.pressure × 10"], c: 1, why: "Track the last position and timestamp." }
    ],
    mission: { title: "Expressive drawing toy", steps: ["Build a canvas brush that maps speed to width and direction to hue", "Support pen pressure when available", "Add undo and export to PNG"] },
    links: [["MDN: Pointer events", "https://developer.mozilla.org/en-US/docs/Web/API/Pointer_events"]]
  },

  /* ---------------- 3D & Sound Studio ---------------- */
  { id: "scene-graph", world: "w11", title: "Scene Graphs & R3F", demo: "scenegraph",
    blurb: "Children move with their parents.",
    body: [
      "Three.js organises a world as a <b>scene graph</b>: a tree of objects where every child's position, rotation and scale is relative to its parent. Rotate the sun's group and the planet orbits; rotate the planet's group and the moon orbits the planet. No orbital math needed.",
      "<b>React Three Fiber</b> (R3F) lets you write that tree as JSX: <code>&lt;group rotation&gt;&lt;mesh&gt;…&lt;/mesh&gt;&lt;/group&gt;</code>, animate it in <code>useFrame</code>, and reach for helpers from the <b>drei</b> library (OrbitControls, Text, Environment). It's the standard way to put 3D in a React site."
    ],
    keys: ["Transforms are relative to the parent.", "Nest groups to get orbits and rigs for free.", "R3F = Three.js as React components."],
    hint: "Change each group's rotation speed. Pause the sun and watch the planet keep orbiting.",
    quiz: [
      { q: "A moon is a child of a planet group. You rotate the planet group. The moon…", a: ["Stays still", "Moves with the planet's rotation", "Is deleted"], c: 1, why: "Children inherit their parent's transform." },
      { q: "In R3F, where do you update rotation every frame?", a: ["useEffect", "useFrame", "setInterval"], c: 1, why: "useFrame runs inside the render loop." }
    ],
    mission: { title: "Tiny solar system", steps: ["Build a sun, two planets and a moon in R3F with nested groups", "Animate them in useFrame", "Add OrbitControls and an Environment from drei"] },
    links: [["React Three Fiber docs", "https://r3f.docs.pmnd.rs/"], ["Three.js fundamentals: Scene graph", "https://threejs.org/manual/#en/scenegraph"]]
  },
  { id: "light-material", world: "w11", title: "Light & Materials", demo: "shading",
    blurb: "How a surface catches light.",
    body: [
      "A 3D surface looks solid because of <b>shading</b>. <b>Diffuse</b> light depends on the angle between the surface and the light (the dot product of the normal and light direction). <b>Specular</b> highlights depend on where you're looking from and how smooth the surface is.",
      "Three.js's <code>MeshStandardMaterial</code> uses <b>physically based rendering</b> (PBR): set <code>color</code>, <code>roughness</code> and <code>metalness</code> and it behaves like a real material under any light. Pair it with an environment map for realistic reflections."
    ],
    keys: ["Diffuse = dot(normal, light direction).", "Rough surfaces spread highlights; smooth ones focus them.", "PBR: color, roughness, metalness."],
    hint: "Drag on the sphere to move the light. Change roughness and metalness.",
    quiz: [
      { q: "A surface faces directly away from the light. Its diffuse brightness is…", a: ["Maximum", "Zero", "Half"], c: 1, why: "The dot product is negative and gets clamped to 0." },
      { q: "Lower roughness makes the highlight…", a: ["Wider and dimmer", "Smaller and sharper", "Disappear"], c: 1, why: "Smooth surfaces reflect light in a tight cone." }
    ],
    mission: { title: "Material board", steps: ["Make a grid of 9 spheres with roughness and metalness from 0 to 1", "Light them with an HDR environment", "Recreate 3 real materials: brushed metal, plastic, ceramic"] },
    links: [["Three.js: MeshStandardMaterial", "https://threejs.org/docs/#api/en/materials/MeshStandardMaterial"], ["LearnOpenGL: Basic lighting", "https://learnopengl.com/Lighting/Basic-Lighting"]]
  },
  { id: "web-audio", world: "w11", title: "Web Audio", demo: "synth",
    blurb: "Make and visualise sound in the browser.",
    body: [
      "The Web Audio API is a graph of <b>nodes</b>: sources (oscillators, audio files, the microphone) connect through effects (gain, filters, delay) to the <b>destination</b>, your speakers. Pitch is frequency: A4 is 440Hz and every octave doubles it.",
      "An <b>AnalyserNode</b> gives you the waveform and frequency spectrum every frame, which is how audio-reactive visuals work. Browsers only allow sound after a user gesture, so create or resume the <code>AudioContext</code> inside a click."
    ],
    keys: ["Audio graph: source → effects → destination.", "AnalyserNode feeds audio-reactive visuals.", "Start audio from a user gesture."],
    hint: "Click Start sound, then play notes with the buttons or keys A–K. Try the waveforms and filter.",
    quiz: [
      { q: "A4 is 440Hz. What is A5?", a: ["550Hz", "880Hz", "660Hz"], c: 1, why: "One octave up doubles the frequency." },
      { q: "Why does audio need a click first?", a: ["Speakers need warming up", "Browsers block autoplaying sound until the user interacts", "AudioContext is slow"], c: 1, why: "It's an autoplay policy." }
    ],
    mission: { title: "Audio-reactive visual", steps: ["Load a song with an <audio> element into Web Audio", "Draw its frequency bars on canvas with an AnalyserNode", "Make a shader or particle system react to the bass"] },
    links: [["MDN: Web Audio API", "https://developer.mozilla.org/en-US/docs/Web/API/Web_Audio_API"], ["Tone.js", "https://tonejs.github.io/"]]
  },
  { id: "webgpu", world: "w11", title: "WebGPU & Compute", demo: "gpu",
    blurb: "Thousands of tiny workers in parallel.",
    body: [
      "<b>WebGPU</b> is the successor to WebGL. Besides drawing, it offers <b>compute shaders</b>: programs that run the same function across thousands of GPU threads at once. That's ideal for particle simulations with millions of points, image processing, and running AI models in the browser.",
      "You write shaders in <b>WGSL</b>, group threads into <b>workgroups</b>, and pass data through <b>buffers</b>. Three.js now ships a WebGPU renderer with its node-based TSL shading language, so you can use the power without writing every buffer by hand."
    ],
    keys: ["Compute shaders run one function across many threads.", "Great for simulations, image processing and ML.", "WGSL, workgroups, buffers; Three.js TSL wraps them."],
    hint: "Process the same 400-pixel job on a CPU core and on GPU threads. Your browser's WebGPU support is shown too.",
    quiz: [
      { q: "Which job suits a GPU compute shader best?", a: ["Updating 1 million particles with the same rule", "Parsing one JSON file", "Handling a click event"], c: 0, why: "Same work on lots of independent data is parallel." },
      { q: "WebGPU's shading language is…", a: ["GLSL", "WGSL", "HLSL"], c: 1, why: "WebGL used GLSL; WebGPU uses WGSL." }
    ],
    mission: { title: "GPU particles", steps: ["Run the official WebGPU samples and read the compute boids example", "Build a 100k particle system with Three.js WebGPURenderer and TSL", "Compare its frame rate with a canvas 2D version"] },
    links: [["WebGPU Fundamentals", "https://webgpufundamentals.org/"], ["WebGPU samples", "https://webgpu.github.io/webgpu-samples/"]]
  },

  /* ---------------- Schema Springs ---------------- */
  { id: "python-basics", world: "w12", title: "Python for JS Devs", demo: "pyjs",
    blurb: "Read and write the language most AI tools speak.",
    body: [
      "Most AI research, notebooks, SDK examples and data tools are in <b>Python</b>, so an AI engineer needs to read it fluently even when shipping in TypeScript. The good news: you already know the concepts.",
      "The big differences: <b>indentation</b> defines blocks instead of braces, <code>def</code> instead of <code>function</code>, <b>lists</b> and <b>dicts</b> instead of arrays and objects, and <b>list comprehensions</b> instead of <code>map</code>/<code>filter</code>. Use a virtual environment (<code>uv</code> or <code>venv</code>) per project and Jupyter notebooks for experiments."
    ],
    keys: ["Indentation is syntax.", "list/dict ≈ array/object; comprehensions ≈ map/filter.", "One virtual environment per project."],
    hint: "Flip each card between JavaScript and Python to see the same idea in both.",
    quiz: [
      { q: "Python for [x * 2 for x in nums if x > 0] in JS is…", a: ["nums.map(x => x * 2).filter(x => x > 0)", "nums.filter(x => x > 0).map(x => x * 2)", "nums.reduce(x => x * 2)"], c: 1, why: "The filter runs first, then the map." },
      { q: "What defines a block in Python?", a: ["Curly braces", "Indentation", "Semicolons"], c: 1, why: "Wrong indentation is a syntax error." }
    ],
    mission: { title: "Python warm-up", steps: ["Install uv and create a project with a virtual environment", "Call the Claude API from a Python script", "Rewrite one of your JS utilities in Python in a Jupyter notebook"] },
    links: [["Python official tutorial", "https://docs.python.org/3/tutorial/"], ["uv package manager", "https://docs.astral.sh/uv/"]]
  },
  { id: "structured-output", world: "w12", title: "Structured Output", demo: "schema",
    blurb: "Make the model return data your code can trust.",
    body: [
      "When code reads an answer, free text is fragile. Ask for <b>JSON that matches a schema</b>, then <b>validate</b> it before using it, with zod in TypeScript or Pydantic in Python.",
      "Many APIs can now enforce a schema for you (structured outputs or a forced tool call), which removes most parsing failures. You still validate the <b>meaning</b>: is the date real, is the price positive? When validation fails, retry once with the error message included, then fall back gracefully."
    ],
    keys: ["Define a schema; validate every response.", "Let the API enforce the schema when it can.", "On failure: retry with the error, then fall back."],
    hint: "Run the validator on each model reply. See which ones fail and why.",
    quiz: [
      { q: "The model returns valid JSON with \"price\": -5. What catches this?", a: ["JSON.parse", "Schema validation with a rule like price ≥ 0", "Nothing can"], c: 1, why: "Parsing checks syntax; your schema checks meaning." },
      { q: "A response fails validation. A good first step?", a: ["Crash the app", "Retry once, telling the model the exact validation error", "Show raw JSON to the user"], c: 1, why: "Models fix specific errors well." }
    ],
    mission: { title: "Recipe extractor", steps: ["Extract {title, ingredients[], minutes} from any recipe page text", "Validate with zod or Pydantic", "Add a retry-with-error loop and log failures"] },
    links: [["Anthropic docs: Structured outputs", "https://docs.anthropic.com/en/docs/build-with-claude/structured-outputs"], ["zod", "https://zod.dev/"], ["Pydantic", "https://docs.pydantic.dev/"]]
  },
  { id: "cost-latency", world: "w12", title: "Cost, Speed & Caching", demo: "costcalc",
    blurb: "Design AI features people can afford and don't wait for.",
    body: [
      "Every call costs money per <b>input</b> and <b>output</b> token (output is usually several times pricier) and takes time. The levers: pick the <b>smallest model</b> that passes your evals, keep prompts lean, cap output length, and stream.",
      "<b>Prompt caching</b> helps when many requests share a long prefix (a big system prompt, a document, tool definitions). The provider stores the processed prefix, so later calls read it at a fraction of the price and much faster. Put stable content first and the changing part last."
    ],
    keys: ["Cost = input tokens × price + output tokens × price.", "Use the smallest model that passes your evals.", "Cache long shared prefixes; put changing text last."],
    hint: "Adjust usage and the cache hit rate. Prices here are example numbers; check your provider's pricing page for real ones.",
    quiz: [
      { q: "Which prompt layout benefits most from caching?", a: ["User question first, then a long document", "Long stable document and instructions first, user question last", "Random order"], c: 1, why: "Caches match from the start of the prompt." },
      { q: "Your feature is too slow and too expensive but quality is high. First experiment?", a: ["Try a smaller, faster model and run your evals", "Raise max_tokens", "Remove streaming"], c: 0, why: "Evals tell you whether the cheaper model is good enough." }
    ],
    mission: { title: "Budget a feature", steps: ["Estimate tokens per request for one AI feature you want to build", "Compute monthly cost for 1k, 10k and 100k users", "Add prompt caching and measure the change in latency"] },
    links: [["Anthropic docs: Prompt caching", "https://docs.anthropic.com/en/docs/build-with-claude/prompt-caching"], ["Anthropic pricing", "https://www.anthropic.com/pricing"]]
  },

  /* ---------------- Retrieval Reef ---------------- */
  { id: "chunking", world: "w13", title: "Chunking Strategies", demo: "chunker",
    blurb: "How you cut documents decides what search can find.",
    body: [
      "Chunks that are too big bury the answer in noise; chunks that are too small lose context. Typical starting points are 200–800 tokens with a 10–20% <b>overlap</b>, so a sentence split across two chunks still appears whole in one of them.",
      "Better still, chunk along <b>structure</b>: headings, paragraphs, functions in code. Add context to each chunk (the document title and section heading) so a chunk like 'it costs $20' still says <i>what</i> costs $20. Anthropic calls this <b>contextual retrieval</b>."
    ],
    keys: ["Balance size: enough context, not too much noise.", "Overlap keeps split sentences whole.", "Chunk by structure and prepend context."],
    hint: "Change the chunk size, overlap and strategy, and watch how the text is cut.",
    quiz: [
      { q: "Why add overlap between chunks?", a: ["It saves storage", "Sentences split at a boundary still appear complete in one chunk", "Embedding models require it"], c: 1, why: "It protects ideas that cross a boundary." },
      { q: "A chunk says only 'Refunds take 5 days.' What improves retrieval?", a: ["Making it shorter", "Prepending context like 'Shop handbook > Returns policy'", "Removing punctuation"], c: 1, why: "Context helps both embedding and keyword search." }
    ],
    mission: { title: "Chunking experiment", steps: ["Chunk one long document 3 ways: fixed size, by paragraph and by heading", "Run the same 10 questions on each", "Record which strategy finds the right chunk most often"] },
    links: [["Anthropic: Contextual retrieval", "https://www.anthropic.com/news/contextual-retrieval"]]
  },
  { id: "hybrid-search", world: "w13", title: "Hybrid Search & Reranking", demo: "hybrid",
    blurb: "Combine keywords and meaning, then rerank.",
    body: [
      "Vector search finds meaning but can miss exact terms like product codes and names. Keyword search (<b>BM25</b>) nails exact terms but misses synonyms. <b>Hybrid search</b> runs both and merges the lists, often with <b>Reciprocal Rank Fusion</b>: each result scores 1/(k + rank) in each list, and the scores add up.",
      "Then a <b>reranker</b>, a model that reads the query and each candidate together, reorders the top results much more precisely than either search alone. Retrieve broadly (top 50), rerank, keep the best 5."
    ],
    keys: ["BM25 for exact terms, vectors for meaning.", "Reciprocal Rank Fusion merges ranked lists.", "Retrieve wide, rerank, keep a few."],
    hint: "Search with a code-like query and a natural one. Compare keyword, vector, fused and reranked results.",
    quiz: [
      { q: "A user searches for the error code 'ERR_42'. Which search is strongest?", a: ["Pure vector search", "Keyword search (BM25)", "Random sampling"], c: 1, why: "Exact rare tokens are keyword search's strength." },
      { q: "What does a reranker do?", a: ["Embeds documents faster", "Reads query and candidate together to reorder top results", "Deletes duplicates"], c: 1, why: "It's slower but far more precise, so use it on a short list." }
    ],
    mission: { title: "Hybrid upgrade", steps: ["Add BM25 search next to your vector search", "Merge the lists with Reciprocal Rank Fusion", "Add a reranker and compare hit rate on your test questions"] },
    links: [["Pinecone: Hybrid search", "https://www.pinecone.io/learn/hybrid-search-intro/"], ["Voyage AI rerankers", "https://docs.voyageai.com/docs/reranker"]]
  },
  { id: "mcp", world: "w13", title: "Model Context Protocol", demo: "mcpdemo",
    blurb: "One standard plug between AI apps and tools.",
    body: [
      "Every AI app used to write its own integration for every tool. The <b>Model Context Protocol</b> (MCP) is an open standard that fixes this: a <b>server</b> exposes <b>tools</b> (actions), <b>resources</b> (readable data) and <b>prompts</b> (templates); any MCP <b>client</b> inside a host app (Claude, an IDE, your own app) can use them.",
      "Write one MCP server for your design system, your database or your CMS, and every MCP-capable assistant can use it. Servers run locally (stdio) or remotely (HTTP). Treat them like any integration: least privilege, and confirmation for risky actions."
    ],
    keys: ["MCP servers expose tools, resources and prompts.", "Clients in host apps connect to many servers.", "Build once, use from any MCP-capable assistant."],
    hint: "Send a request and follow it from the host through the MCP client to the right server and back.",
    quiz: [
      { q: "In MCP, a 'resource' is…", a: ["An action with side effects", "Data the model can read, like a file or a record", "A billing unit"], c: 1, why: "Tools act; resources are read." },
      { q: "Main benefit of MCP for a tool builder?", a: ["Faster models", "Build one server and it works with many AI apps", "Free hosting"], c: 1, why: "It's a shared protocol, like USB for AI tools." }
    ],
    mission: { title: "Your first MCP server", steps: ["Build an MCP server with the TypeScript or Python SDK", "Expose one tool (e.g. search_icons) and one resource (your design tokens)", "Connect it to Claude Desktop or Claude Code and use it"] },
    links: [["modelcontextprotocol.io", "https://modelcontextprotocol.io/"], ["MCP TypeScript SDK", "https://github.com/modelcontextprotocol/typescript-sdk"]]
  },

  /* ---------------- Multimodal Bay ---------------- */
  { id: "vision", world: "w14", title: "Vision Models", demo: "vision",
    blurb: "Models that read images, screenshots and sketches.",
    body: [
      "Vision-capable models take images alongside text. Internally the image is cut into <b>patches</b>, each turned into tokens, so a larger image costs more tokens. Resize images to what the task needs before sending them.",
      "For creative developers this unlocks a lot: turn a napkin sketch into HTML, describe artwork for alt text, critique a layout screenshot, read a whiteboard. Ask specific questions and request structured output for anything your code will use."
    ],
    keys: ["Images become patches, then tokens.", "Bigger image = more tokens; resize first.", "Great for sketch-to-code, alt text and UI review."],
    hint: "See how an image is cut into patches. If Claude is available, add your own image and ask about it.",
    quiz: [
      { q: "How can you cut the cost of an image request?", a: ["Send it twice", "Resize it to the smallest size that keeps needed detail", "Convert it to grayscale only"], c: 1, why: "Fewer pixels, fewer patches, fewer tokens." },
      { q: "A good use of vision for accessibility?", a: ["Generating alt text drafts for images", "Removing images", "Making images load faster"], c: 0, why: "Have a person review the drafts." }
    ],
    mission: { title: "Sketch to UI", steps: ["Photograph a hand-drawn wireframe", "Send it to a vision model asking for semantic HTML + CSS", "Compare the result with the sketch and refine the prompt"] },
    links: [["Anthropic docs: Vision", "https://docs.anthropic.com/en/docs/build-with-claude/vision"]]
  },
  { id: "diffusion", world: "w14", title: "Image Generation", demo: "diffusion",
    blurb: "From pure noise to a picture, one step at a time.",
    body: [
      "Most image generators are <b>diffusion models</b>. In training, they learn to remove a little noise from noisy images. To generate, you start from <b>pure random noise</b> and denoise step by step, steered by your text prompt, until an image appears.",
      "Settings you'll meet: <b>steps</b> (more is slower and often cleaner), <b>guidance</b> (how strictly to follow the prompt), and the <b>seed</b> (same seed + same settings = same image). For a product, treat images like any AI output: moderate them, label them, and respect artists and licences."
    ],
    keys: ["Generation = start from noise, denoise step by step.", "Steps, guidance and seed control the result.", "Moderate, label and respect licences."],
    hint: "Scrub through the denoising steps, change the seed, and run the full process.",
    quiz: [
      { q: "A diffusion model starts generating from…", a: ["A blank white canvas", "Random noise", "A stock photo"], c: 1, why: "It denoises toward an image that matches the prompt." },
      { q: "You want to recreate exactly the same image later. Save…", a: ["Only the prompt", "The prompt, settings and seed", "The file name"], c: 1, why: "The seed fixes the starting noise." }
    ],
    mission: { title: "Generative moodboard", steps: ["Generate 6 images for one theme using an image API", "Vary only the seed, then only guidance; note the effect", "Combine them in a CSS grid moodboard with credits and labels"] },
    links: [["Hugging Face diffusion course", "https://huggingface.co/learn/diffusion-course/unit0/1"], ["Jay Alammar: The illustrated Stable Diffusion", "https://jalammar.github.io/illustrated-stable-diffusion/"]]
  },
  { id: "voice-ai", world: "w14", title: "Speech & Voice", demo: "voice",
    blurb: "Listen, think, speak, fast enough to feel like a conversation.",
    body: [
      "A voice assistant chains three stages: <b>speech-to-text</b> (STT), a <b>language model</b>, and <b>text-to-speech</b> (TTS). People notice delays above about one second, so every stage must <b>stream</b>: transcribe while the user speaks, start the model as soon as they stop, and speak the first sentence while the rest is still generating.",
      "Voice UX has its own rules: let users interrupt (barge-in), keep answers short, confirm actions out loud, and always show the text too, for accessibility."
    ],
    keys: ["STT → LLM → TTS, all streaming.", "Aim for under ~1 second to the first spoken word.", "Support interruption and always show the text."],
    hint: "Compare the response time of a pipeline that waits at each stage with one that streams.",
    quiz: [
      { q: "Biggest win for voice latency?", a: ["A louder voice", "Streaming between every stage", "Longer answers"], c: 1, why: "Each stage starts before the previous finishes." },
      { q: "'Barge-in' means…", a: ["The user can interrupt while the assistant speaks", "Automatic volume", "A wake word"], c: 0, why: "Stop speaking as soon as the user starts." }
    ],
    mission: { title: "Voice notes", steps: ["Transcribe a voice note with a speech-to-text API", "Summarise it with an LLM into a title and 3 bullets", "Read the summary back with a TTS voice and show the text"] },
    links: [["MDN: Web Speech API", "https://developer.mozilla.org/en-US/docs/Web/API/Web_Speech_API"]]
  },
  { id: "browser-ai", world: "w14", title: "AI in the Browser", demo: "quantize",
    blurb: "Small models that run on the user's own device.",
    body: [
      "With <b>Transformers.js</b>, ONNX Runtime Web and WebGPU, smaller models (embeddings, classification, speech recognition, even small chat models) run <b>inside the browser</b>. Benefits: privacy (data never leaves the device), offline use, zero server cost and no network latency.",
      "The catch is size. <b>Quantization</b> stores weights in fewer bits (from 32-bit floats to 8 or 4 bits), shrinking downloads 4–8× with a small quality loss. Cache the model, show download progress, and run it in a Web Worker so the UI stays smooth."
    ],
    keys: ["Run small models locally: private, offline, free to serve.", "Quantize: fewer bits per weight, much smaller files.", "Cache, show progress, use a Web Worker."],
    hint: "Pick a model size and precision to see the download size and how long it takes on different connections.",
    quiz: [
      { q: "A 100M-parameter model in 32-bit floats is about…", a: ["40MB", "400MB", "4GB"], c: 1, why: "100M × 4 bytes = 400MB." },
      { q: "Why run the model in a Web Worker?", a: ["Workers are on the GPU", "Heavy computation would block the main thread and freeze the UI", "It's required by Transformers.js"], c: 1, why: "Same reason as long tasks in the event loop lesson." }
    ],
    mission: { title: "Private semantic search", steps: ["Run a small embedding model with Transformers.js in a Web Worker", "Embed your notes locally and search them by meaning", "Compare q8 and fp32 versions for size and quality"] },
    links: [["Transformers.js", "https://huggingface.co/docs/transformers.js"], ["web.dev: AI on the web", "https://web.dev/explore/ai"]]
  },

  /* ---------------- Guardrail Fortress ---------------- */
  { id: "prompt-injection", world: "w15", title: "Prompt Injection", demo: "injection",
    blurb: "When the data your model reads tries to give orders.",
    body: [
      "<b>Prompt injection</b> happens when untrusted content (an email, a web page, a PDF, a tool result) contains instructions, and the model follows them as if they came from you. It's the top security risk for apps where models read outside content and can take actions.",
      "There's no single fix, so you layer defences: mark untrusted content clearly, give the model <b>only the tools it needs</b>, require <b>human confirmation</b> for risky actions like sending, paying or deleting, filter outputs, and never let the model see secrets it doesn't need."
    ],
    keys: ["Untrusted content can contain hidden instructions.", "Least privilege: only the tools the task needs.", "Human confirmation for actions that are hard to undo."],
    hint: "Turn defences on one at a time and run the email assistant on the malicious email.",
    quiz: [
      { q: "Which defence stops a hijacked agent from emailing your contacts?", a: ["A longer system prompt", "Requiring the user to confirm every send", "Higher temperature"], c: 1, why: "The risky action needs a human yes." },
      { q: "Where can injected instructions come from?", a: ["Only the user's chat message", "Any content the model reads: web pages, files, tool results", "Only images"], c: 1, why: "Treat all outside content as untrusted data." }
    ],
    mission: { title: "Red team yourself", steps: ["Write 5 injection attempts against one of your AI features", "Add tagging, least privilege and confirmation defences", "Turn the attempts into eval cases that must pass"] },
    links: [["OWASP Top 10 for LLM apps", "https://genai.owasp.org/llm-top-10/"], ["Simon Willison on prompt injection", "https://simonwillison.net/tags/prompt-injection/"]]
  },
  { id: "observability", world: "w15", title: "Tracing & Monitoring", demo: "traces",
    blurb: "See exactly what your AI system did and why.",
    body: [
      "When a user says 'the bot gave a weird answer', you need to replay what happened. <b>Tracing</b> records each request as a tree of <b>spans</b>: retrieval, each model call, each tool call, with inputs, outputs, tokens, cost and latency.",
      "On top of traces you monitor: error rate, latency percentiles (p50, p95), cost per user, and user feedback (thumbs up/down). Sample real traces into your eval set. Tools like Langfuse, Braintrust and OpenTelemetry-based platforms do this out of the box."
    ],
    keys: ["A trace is a tree of spans with inputs, outputs, tokens and time.", "Watch p95 latency, errors, cost and feedback.", "Turn bad traces into new eval cases."],
    hint: "Open traces and find the slow one and the failing one.",
    quiz: [
      { q: "p95 latency of 4s means…", a: ["The average is 4s", "95% of requests finish within 4s", "4% of requests fail"], c: 1, why: "Percentiles show the slow tail averages hide." },
      { q: "A user reports a bad answer. Most useful thing to have?", a: ["The final answer only", "The full trace: retrieved chunks, prompts, tool calls and outputs", "The user's browser version"], c: 1, why: "You can see which step went wrong." }
    ],
    mission: { title: "Instrument your app", steps: ["Add tracing (e.g. Langfuse) to one of your AI features", "Add a thumbs up/down button that attaches feedback to the trace", "Build a weekly view of cost, p95 latency and feedback"] },
    links: [["Langfuse docs", "https://langfuse.com/docs"], ["OpenTelemetry: GenAI conventions", "https://opentelemetry.io/docs/specs/semconv/gen-ai/"]]
  },
  { id: "fine-tuning", world: "w15", title: "Prompt, RAG or Fine-tune?", demo: "decision",
    blurb: "Pick the right tool for improving a model.",
    body: [
      "When a model isn't good enough, there are three main levers. <b>Prompting</b> is fast and cheap: always try it first. <b>RAG</b> adds knowledge the model lacks: private, fresh or large data. <b>Fine-tuning</b> trains the model further on examples to change its <b>behaviour</b>: a consistent style, a narrow format, or a small model doing one task as well as a large one.",
      "Fine-tuning does <i>not</i> reliably teach new facts, needs hundreds to thousands of good examples, and must be redone when base models improve. Measure with evals before and after every change."
    ],
    keys: ["Try prompting first, always.", "RAG for knowledge, fine-tuning for behaviour.", "Evals decide, before and after."],
    hint: "Answer the questions about your problem and follow the path to a recommendation.",
    quiz: [
      { q: "Your bot must answer from 2,000 product manuals updated weekly. Best lever?", a: ["Fine-tuning", "RAG", "Higher temperature"], c: 1, why: "Knowledge that changes belongs in retrieval." },
      { q: "When is fine-tuning a good fit?", a: ["To add last week's news", "To make a small model reliably follow one narrow format or style", "Before you've tried prompting"], c: 1, why: "It shapes behaviour, not knowledge." }
    ],
    mission: { title: "Decision memo", steps: ["Pick an AI feature idea and write which lever(s) it needs and why", "Build the prompt-only version and an eval", "Write down what result would justify RAG or fine-tuning"] },
    links: [["Anthropic: Building effective agents", "https://www.anthropic.com/engineering/building-effective-agents"], ["Hamel Husain: Fine-tuning FAQ", "https://hamel.dev/blog/posts/fine_tuning_valuable.html"]]
  }
  ];

  // Insert new worlds into a sensible learning order.
  const order = ["w1", "w2", "w3", "w10", "w4", "w9", "w5", "w11", "w6", "w12", "w7", "w13", "w14", "w15", "w8"];
  const all = window.WORLDS.concat(NEW_WORLDS);
  window.WORLDS.length = 0;
  order.forEach((id) => window.WORLDS.push(all.find((w) => w.id === id)));
  const lessons = window.LESSONS.concat(NEW_LESSONS);
  window.LESSONS.length = 0;
  order.forEach((wid) => lessons.filter((l) => l.world === wid).forEach((l) => window.LESSONS.push(l)));

  window.LEVELS = ["Pixel Pusher", "Box Builder", "Layout Wrangler", "Loop Listener", "Component Crafter", "Token Keeper", "Palette Picker", "Motion Maker", "Spring Tamer", "Canvas Painter", "Shader Sorcerer", "Sound Sculptor", "Prompt Pilot", "Schema Smith", "Vector Voyager", "Agent Architect", "Guardrail Guardian", "Multimodal Maker", "Creative Engineer", "Studio Legend"];
})();
