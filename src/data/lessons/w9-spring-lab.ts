/* Moved from the reference app by scripts/extract-content.mjs. Edit freely: this file is now the source. */
import type { Stop } from "../types.ts";

/** Spring Lab: Pro animation: GSAP, springs, Rive */
const stops: Stop[] = [
  {
    kind: "lesson",
    id: "gsap-timeline",
    world: "w9",
    title: "Timelines & Stagger",
    demo: "timeline",
    blurb: "Choreograph many animations as one sequence.",
    body: [
      "Real motion design is choreography: a heading slides in, then cards follow one after another, then a button pops. Chaining separate animations with delays is fragile. A <b>timeline</b> holds them all on one clock, so you can play, reverse, scrub or speed up the whole sequence.",
      "<b>GSAP</b> is the industry tool: <code>gsap.timeline()</code> with <code>.to()</code> and <code>.from()</code> calls, a <b>position parameter</b> (<code>\"-=0.2\"</code> overlaps with the previous step, <code>\"&lt;\"</code> starts with it) and <code>stagger</code> to offset a group. Motion (formerly Framer Motion) offers <code>animate()</code> sequences and stagger for React.",
    ],
    keyPoints: [
      "A timeline puts many tweens on one controllable clock.",
      "Position parameters overlap steps for a natural flow.",
      "Stagger offsets a group so it reads as a wave.",
    ],
    hint: "Play, scrub and reverse the sequence. Change the stagger and overlap to feel the difference.",
    quiz: [
      {
        question: "In GSAP, what does the position parameter \"-=0.3\" do?",
        options: [
          "Delays the step by 0.3s",
          "Starts the step 0.3s before the previous one ends",
          "Shortens the step by 0.3s",
        ],
        answer: 1,
        why: "Overlaps make sequences feel fluid instead of robotic.",
      },
      {
        question: "Why use a timeline instead of separate delays?",
        options: [
          "Timelines are always faster",
          "You can control the whole sequence: pause, reverse, scrub, change speed",
          "Delays don't work in JavaScript",
        ],
        answer: 1,
        why: "One clock is easy to control and edit.",
      },
    ],
    mission: {
      title: "Hero choreography",
      steps: [
        "Animate a hero: heading, subtitle, 3 cards and a button with one GSAP timeline",
        "Use stagger and at least two position parameters",
        "Wire a scrubber input to timeline.progress()",
      ],
    },
    links: [
      {
        label: "GSAP: Timelines",
        url: "https://gsap.com/docs/v3/GSAP/Timeline/",
      },
      {
        label: "Motion for React",
        url: "https://motion.dev/",
      },
    ],
  },
  {
    kind: "lesson",
    id: "spring-physics",
    world: "w9",
    title: "Spring Physics",
    demo: "spring",
    blurb: "Motion that responds like a real object.",
    body: [
      "Easing curves have a fixed duration. <b>Springs</b> don't: they simulate a weight on a spring, described by <b>stiffness</b> (how strongly it pulls to the target), <b>damping</b> (how quickly it calms down) and <b>mass</b>.",
      "Springs shine for interaction. When you throw a card and let go, a spring starts from the card's current <b>velocity</b>, so the motion continues naturally instead of restarting. That's why iOS, Motion and react-spring all lean on springs for gestures.",
    ],
    keyPoints: [
      "Stiffness pulls, damping calms, mass adds weight.",
      "Springs keep velocity across interruptions.",
      "Use springs for gestures, easing for simple UI fades.",
    ],
    hint: "Drag the ball and throw it. Change stiffness and damping and watch the graph.",
    quiz: [
      {
        question: "Low damping makes a spring…",
        options: ["Stop instantly", "Bounce and wobble longer", "Move in a straight line"],
        answer: 1,
        why: "Less damping means less energy lost each oscillation.",
      },
      {
        question: "Why are springs good for drag-and-release gestures?",
        options: [
          "They are cheaper to compute",
          "They start from the object's current velocity, so the motion feels continuous",
          "They always take 300ms",
        ],
        answer: 1,
        why: "Easing restarts from zero speed; springs don't.",
      },
    ],
    mission: {
      title: "Throwable cards",
      steps: [
        "Build a stack of cards you can drag and throw",
        "Animate the release with a spring (Motion or your own integrator)",
        "Tune 3 spring presets: gentle, snappy, bouncy",
      ],
    },
    links: [
      {
        label: "Josh Comeau: A friendly introduction to spring physics",
        url: "https://www.joshwcomeau.com/animation/a-friendly-introduction-to-spring-physics/",
      },
      {
        label: "Motion: spring transitions",
        url: "https://motion.dev/docs/spring",
      },
    ],
  },
  {
    kind: "lesson",
    id: "rive-lottie",
    world: "w9",
    title: "Interactive Characters",
    demo: "statemachine",
    blurb: "Rive state machines and Lottie files for designed animation.",
    body: [
      "Some animation is better drawn by a designer than coded by hand. <b>Lottie</b> plays animations exported from After Effects as JSON: great for icons and illustrations that just play.",
      "<b>Rive</b> goes further with <b>state machines</b>: the designer builds states (idle, hover, pressed, success) and transitions between them, and your code only sets <b>inputs</b> (a boolean, a number, a trigger). The character decides how to animate. This splits the work cleanly between designer and developer.",
    ],
    keyPoints: [
      "Lottie: play designed animation from JSON.",
      "Rive: interactive state machines driven by inputs.",
      "Code sets inputs; the file decides the motion.",
    ],
    hint: "Hover, press and trigger the inputs. Watch the state machine route the character.",
    quiz: [
      {
        question: "In a Rive state machine, what does your code usually change?",
        options: ["Every keyframe", "Inputs such as booleans, numbers and triggers", "The SVG paths"],
        answer: 1,
        why: "The designed transitions react to those inputs.",
      },
      {
        question: "A designer hands you an After Effects icon animation. The quickest way to ship it?",
        options: ["Rebuild it in CSS", "Export it as Lottie JSON and play it", "Record it as a GIF"],
        answer: 1,
        why: "Lottie keeps it vector, small and sharp.",
      },
    ],
    mission: {
      title: "Animated mascot",
      steps: [
        "Remix a community Rive file with a state machine",
        "Drive its inputs from hover, click and form validation",
        "Add a Lottie success animation to a form",
      ],
    },
    links: [
      {
        label: "Rive docs: State machine",
        url: "https://rive.app/docs/editor/state-machine/state-machine",
      },
      {
        label: "LottieFiles",
        url: "https://lottiefiles.com/",
      },
    ],
  },
];

export default stops;
