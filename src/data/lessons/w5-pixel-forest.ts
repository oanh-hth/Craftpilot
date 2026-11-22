/* Moved from the reference app by scripts/extract-content.mjs. Edit freely: this file is now the source. */
import type { Stop } from "../types.ts";

/** Pixel Forest: Creative coding & graphics */
const stops: Stop[] = [
  {
    kind: "lesson",
    id: "canvas-particles",
    world: "w5",
    title: "Canvas & Particles",
    demo: "particles",
    blurb: "Draw hundreds of things 60 times a second.",
    body: [
      "The <code>&lt;canvas&gt;</code> element is a bitmap you paint with JavaScript. Unlike the DOM, it keeps no objects. Each frame you clear it and draw everything again.",
      "The heart of every creative sketch is the <b>animation loop</b>: <code>requestAnimationFrame</code> calls you before each repaint, you <b>update</b> positions with simple physics (velocity, gravity, friction), then <b>draw</b>. A particle is just an object with x, y, vx, vy.",
    ],
    keyPoints: [
      "Canvas is immediate mode: redraw every frame.",
      "Loop: update, then draw, with requestAnimationFrame.",
      "Velocity changes position; forces change velocity.",
    ],
    hint: "Move your pointer over the canvas to attract particles. Play with gravity and trails.",
    quiz: [
      {
        question: "Why use requestAnimationFrame over setInterval for animation?",
        options: [
          "It's synced to the display refresh and pauses in hidden tabs",
          "It runs faster than 60fps always",
          "setInterval is deprecated",
        ],
        answer: 0,
        why: "rAF matches the screen and saves battery.",
      },
      {
        question: "A particle has vy = 2. Gravity adds 0.1 to vy each frame. What happens?",
        options: ["It falls at a constant speed", "It falls faster and faster", "It floats up"],
        answer: 1,
        why: "Gravity is acceleration: it changes velocity every frame.",
      },
    ],
    mission: {
      title: "Interactive hero",
      steps: [
        "Build a particle hero for your portfolio",
        "Make particles react to the pointer",
        "Handle resize and devicePixelRatio for sharp output",
      ],
    },
    links: [
      {
        label: "The Nature of Code (free book)",
        url: "https://natureofcode.com/",
      },
      {
        label: "MDN: Canvas tutorial",
        url: "https://developer.mozilla.org/en-US/docs/Web/API/Canvas_API/Tutorial",
      },
    ],
  },
  {
    kind: "lesson",
    id: "generative-art",
    world: "w5",
    title: "Generative Art",
    demo: "flowfield",
    blurb: "Let rules and noise make art for you.",
    body: [
      "Generative art is designing a <b>system</b> instead of a single picture. You write rules and a source of controlled randomness, then let the system draw.",
      "<b>Noise</b> (like Perlin or simplex noise) is randomness that changes smoothly: nearby inputs give nearby outputs. Turn the noise value at each point into an angle and you get a <b>flow field</b>; particles that follow it trace organic, hair-like lines. A <b>seed</b> makes the randomness repeatable.",
    ],
    keyPoints: [
      "Design the system, not the picture.",
      "Noise is smooth randomness.",
      "Seeds make results reproducible.",
    ],
    hint: "Generate new seeds and change the noise scale. Small scale means wild curls; large scale means calm waves.",
    quiz: [
      {
        question: "How does noise differ from Math.random()?",
        options: [
          "It's faster",
          "Neighbouring inputs give similar outputs, so it varies smoothly",
          "It only returns integers",
        ],
        answer: 1,
        why: "That smoothness is what makes it look natural.",
      },
      {
        question: "Why use a seed?",
        options: ["To make the same artwork again", "To speed up drawing", "To add color"],
        answer: 0,
        why: "The same seed gives the same sequence of 'random' numbers.",
      },
    ],
    mission: {
      title: "Genuary day",
      steps: [
        "Make one generative piece in p5.js or plain canvas",
        "Expose 3 parameters with sliders",
        "Export 3 outputs and post them with the seed",
      ],
    },
    links: [
      {
        label: "p5.js",
        url: "https://p5js.org/",
      },
      {
        label: "Tyler Hobbs: Flow fields",
        url: "https://www.tylerxhobbs.com/words/flow-fields",
      },
    ],
  },
  {
    kind: "lesson",
    id: "three-d",
    world: "w5",
    title: "3D Projection",
    demo: "cube",
    blurb: "How a 3D world lands on a 2D screen.",
    body: [
      "Every 3D engine, including <b>Three.js</b>, ends by projecting 3D points onto your flat screen. Rotation turns points with sine and cosine. <b>Perspective</b> divides x and y by depth: <code>x' = x · f / z</code>. Far things get smaller.",
      "Three.js wraps this in a <b>scene</b>, a <b>camera</b> and a <b>renderer</b>, plus meshes made of geometry and material. Knowing the math underneath helps you debug cameras, build custom shaders and reason about field of view.",
    ],
    keyPoints: [
      "Rotate with sin/cos, project by dividing by depth.",
      "Focal length sets the field of view.",
      "Three.js = scene + camera + renderer + meshes.",
    ],
    hint: "Drag the cube to rotate it. Change the focal length and switch to orthographic.",
    quiz: [
      {
        question: "In perspective projection, a point twice as far away appears…",
        options: ["Twice as big", "Half as big", "The same size"],
        answer: 1,
        why: "x and y are divided by depth.",
      },
      {
        question: "Orthographic projection is useful for…",
        options: [
          "Realistic games",
          "Technical drawings and isometric art, where size doesn't change with depth",
          "Fish-eye effects",
        ],
        answer: 1,
        why: "There's no perspective divide.",
      },
    ],
    mission: {
      title: "First Three.js scene",
      steps: [
        "Follow the Three.js 'Creating a scene' guide",
        "Load a GLTF model and add orbit controls",
        "Add one scroll-linked camera move",
      ],
    },
    links: [
      {
        label: "Three.js manual",
        url: "https://threejs.org/manual/",
      },
      {
        label: "Three.js Journey",
        url: "https://threejs-journey.com/",
      },
    ],
  },
  {
    kind: "lesson",
    id: "shaders",
    world: "w5",
    title: "GPU Shaders",
    demo: "shader",
    blurb: "Run a tiny program for every pixel, in parallel.",
    body: [
      "A <b>fragment shader</b> is a function the GPU runs for <b>every pixel at once</b>. It gets the pixel's coordinate and returns a color. Thousands of tiny cores run it in parallel, which is why shaders can do effects that would choke JavaScript.",
      "You write shaders in <b>GLSL</b>. Inputs called <b>uniforms</b> (like time and mouse position) are the same for every pixel. Normalise coordinates to 0..1 with <code>gl_FragCoord.xy / u_res</code>, then build images out of math: <code>sin</code>, <code>length</code>, <code>smoothstep</code>, <code>mix</code>.",
    ],
    keyPoints: [
      "One function per pixel, run in parallel on the GPU.",
      "Uniforms: shared inputs like time and mouse.",
      "Build images from math: sin, length, smoothstep, mix.",
    ],
    hint: "Try the presets, then edit the code. Press Run (or Ctrl+Enter) to compile.",
    quiz: [
      {
        question: "A fragment shader outputs…",
        options: ["A list of vertices", "The color of one pixel", "A whole image at once"],
        answer: 1,
        why: "It runs per pixel; the GPU runs millions of them.",
      },
      {
        question: "Which value is a uniform?",
        options: [
          "The current time passed from JavaScript",
          "The pixel's own coordinate",
          "A local variable",
        ],
        answer: 0,
        why: "Uniforms are the same for every pixel in one draw.",
      },
    ],
    mission: {
      title: "Shader sketchbook",
      steps: [
        "Work through the first 6 chapters of The Book of Shaders",
        "Make a shader background that reacts to the mouse",
        "Use it as a Three.js ShaderMaterial on a plane",
      ],
    },
    links: [
      {
        label: "The Book of Shaders",
        url: "https://thebookofshaders.com/",
      },
      {
        label: "Shadertoy",
        url: "https://www.shadertoy.com/",
      },
    ],
  },
];

export default stops;
