/* Moved from the reference app by scripts/extract-content.mjs. Edit freely: this file is now the source. */
import type { Stop } from "../types.ts";

/** 3D & Sound Studio: Three.js depth, Web Audio, WebGPU */
const stops: Stop[] = [
  {
    kind: "lesson",
    id: "scene-graph",
    world: "w11",
    title: "Scene Graphs & R3F",
    demo: "scenegraph",
    blurb: "Children move with their parents.",
    body: [
      "Three.js organises a world as a <b>scene graph</b>: a tree of objects where every child's position, rotation and scale is relative to its parent. Rotate the sun's group and the planet orbits; rotate the planet's group and the moon orbits the planet. No orbital math needed.",
      "<b>React Three Fiber</b> (R3F) lets you write that tree as JSX: <code>&lt;group rotation&gt;&lt;mesh&gt;…&lt;/mesh&gt;&lt;/group&gt;</code>, animate it in <code>useFrame</code>, and reach for helpers from the <b>drei</b> library (OrbitControls, Text, Environment). It's the standard way to put 3D in a React site.",
    ],
    keyPoints: [
      "Transforms are relative to the parent.",
      "Nest groups to get orbits and rigs for free.",
      "R3F = Three.js as React components.",
    ],
    hint: "Change each group's rotation speed. Pause the sun and watch the planet keep orbiting.",
    quiz: [
      {
        question: "A moon is a child of a planet group. You rotate the planet group. The moon…",
        options: ["Stays still", "Moves with the planet's rotation", "Is deleted"],
        answer: 1,
        why: "Children inherit their parent's transform.",
      },
      {
        question: "In R3F, where do you update rotation every frame?",
        options: ["useEffect", "useFrame", "setInterval"],
        answer: 1,
        why: "useFrame runs inside the render loop.",
      },
    ],
    mission: {
      title: "Tiny solar system",
      steps: [
        "Build a sun, two planets and a moon in R3F with nested groups",
        "Animate them in useFrame",
        "Add OrbitControls and an Environment from drei",
      ],
    },
    links: [
      {
        label: "React Three Fiber docs",
        url: "https://r3f.docs.pmnd.rs/",
      },
      {
        label: "Three.js fundamentals: Scene graph",
        url: "https://threejs.org/manual/#en/scenegraph",
      },
    ],
  },
  {
    kind: "lesson",
    id: "light-material",
    world: "w11",
    title: "Light & Materials",
    demo: "shading",
    blurb: "How a surface catches light.",
    body: [
      "A 3D surface looks solid because of <b>shading</b>. <b>Diffuse</b> light depends on the angle between the surface and the light (the dot product of the normal and light direction). <b>Specular</b> highlights depend on where you're looking from and how smooth the surface is.",
      "Three.js's <code>MeshStandardMaterial</code> uses <b>physically based rendering</b> (PBR): set <code>color</code>, <code>roughness</code> and <code>metalness</code> and it behaves like a real material under any light. Pair it with an environment map for realistic reflections.",
    ],
    keyPoints: [
      "Diffuse = dot(normal, light direction).",
      "Rough surfaces spread highlights; smooth ones focus them.",
      "PBR: color, roughness, metalness.",
    ],
    hint: "Drag on the sphere to move the light. Change roughness and metalness.",
    quiz: [
      {
        question: "A surface faces directly away from the light. Its diffuse brightness is…",
        options: ["Maximum", "Zero", "Half"],
        answer: 1,
        why: "The dot product is negative and gets clamped to 0.",
      },
      {
        question: "Lower roughness makes the highlight…",
        options: ["Wider and dimmer", "Smaller and sharper", "Disappear"],
        answer: 1,
        why: "Smooth surfaces reflect light in a tight cone.",
      },
    ],
    mission: {
      title: "Material board",
      steps: [
        "Make a grid of 9 spheres with roughness and metalness from 0 to 1",
        "Light them with an HDR environment",
        "Recreate 3 real materials: brushed metal, plastic, ceramic",
      ],
    },
    links: [
      {
        label: "Three.js: MeshStandardMaterial",
        url: "https://threejs.org/docs/#api/en/materials/MeshStandardMaterial",
      },
      {
        label: "LearnOpenGL: Basic lighting",
        url: "https://learnopengl.com/Lighting/Basic-Lighting",
      },
    ],
  },
  {
    kind: "lesson",
    id: "web-audio",
    world: "w11",
    title: "Web Audio",
    demo: "synth",
    blurb: "Make and visualise sound in the browser.",
    body: [
      "The Web Audio API is a graph of <b>nodes</b>: sources (oscillators, audio files, the microphone) connect through effects (gain, filters, delay) to the <b>destination</b>, your speakers. Pitch is frequency: A4 is 440Hz and every octave doubles it.",
      "An <b>AnalyserNode</b> gives you the waveform and frequency spectrum every frame, which is how audio-reactive visuals work. Browsers only allow sound after a user gesture, so create or resume the <code>AudioContext</code> inside a click.",
    ],
    keyPoints: [
      "Audio graph: source → effects → destination.",
      "AnalyserNode feeds audio-reactive visuals.",
      "Start audio from a user gesture.",
    ],
    hint: "Click Start sound, then play notes with the buttons or keys A–K. Try the waveforms and filter.",
    quiz: [
      {
        question: "A4 is 440Hz. What is A5?",
        options: ["550Hz", "880Hz", "660Hz"],
        answer: 1,
        why: "One octave up doubles the frequency.",
      },
      {
        question: "Why does audio need a click first?",
        options: [
          "Speakers need warming up",
          "Browsers block autoplaying sound until the user interacts",
          "AudioContext is slow",
        ],
        answer: 1,
        why: "It's an autoplay policy.",
      },
    ],
    mission: {
      title: "Audio-reactive visual",
      steps: [
        "Load a song with an <audio> element into Web Audio",
        "Draw its frequency bars on canvas with an AnalyserNode",
        "Make a shader or particle system react to the bass",
      ],
    },
    links: [
      {
        label: "MDN: Web Audio API",
        url: "https://developer.mozilla.org/en-US/docs/Web/API/Web_Audio_API",
      },
      {
        label: "Tone.js",
        url: "https://tonejs.github.io/",
      },
    ],
  },
  {
    kind: "lesson",
    id: "webgpu",
    world: "w11",
    title: "WebGPU & Compute",
    demo: "gpu",
    blurb: "Thousands of tiny workers in parallel.",
    body: [
      "<b>WebGPU</b> is the successor to WebGL. Besides drawing, it offers <b>compute shaders</b>: programs that run the same function across thousands of GPU threads at once. That's ideal for particle simulations with millions of points, image processing, and running AI models in the browser.",
      "You write shaders in <b>WGSL</b>, group threads into <b>workgroups</b>, and pass data through <b>buffers</b>. Three.js now ships a WebGPU renderer with its node-based TSL shading language, so you can use the power without writing every buffer by hand.",
    ],
    keyPoints: [
      "Compute shaders run one function across many threads.",
      "Great for simulations, image processing and ML.",
      "WGSL, workgroups, buffers; Three.js TSL wraps them.",
    ],
    hint: "Process the same 400-pixel job on a CPU core and on GPU threads. Your browser's WebGPU support is shown too.",
    quiz: [
      {
        question: "Which job suits a GPU compute shader best?",
        options: [
          "Updating 1 million particles with the same rule",
          "Parsing one JSON file",
          "Handling a click event",
        ],
        answer: 0,
        why: "Same work on lots of independent data is parallel.",
      },
      {
        question: "WebGPU's shading language is…",
        options: ["GLSL", "WGSL", "HLSL"],
        answer: 1,
        why: "WebGL used GLSL; WebGPU uses WGSL.",
      },
    ],
    mission: {
      title: "GPU particles",
      steps: [
        "Run the official WebGPU samples and read the compute boids example",
        "Build a 100k particle system with Three.js WebGPURenderer and TSL",
        "Compare its frame rate with a canvas 2D version",
      ],
    },
    links: [
      {
        label: "WebGPU Fundamentals",
        url: "https://webgpufundamentals.org/",
      },
      {
        label: "WebGPU samples",
        url: "https://webgpu.github.io/webgpu-samples/",
      },
    ],
  },
];

export default stops;
