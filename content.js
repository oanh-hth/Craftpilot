/* Curriculum: worlds and lessons for the Creative Front-end + AI Engineer path. */
window.WORLDS = [
  { id: "w1", name: "Layout Lagoon", skill: "CSS boxes", hue: "var(--c-coral)", glyph: "box",
    intro: "Every drawing on the web starts as a box. Learn how the browser sizes and spaces boxes before you shape them into art." },
  { id: "w2", name: "Engine Room", skill: "Events & async JavaScript", hue: "var(--c-sun)", glyph: "gear",
    intro: "Make your pieces respond: how events travel through the page, and how to wait for things like 3D models and AI answers without freezing it." },
  { id: "w3", name: "Component City", skill: "React rendering", hue: "var(--c-mint)", glyph: "tree",
    intro: "Learn how React decides what to draw again. It is the base for the React Three Fiber scenes later in the creative path." },
  { id: "w4", name: "Motion Studio", skill: "Animation & interaction", hue: "var(--c-pink)", glyph: "curve",
    intro: "Motion is how an interface feels. Master timing curves, layout animation, SVG drawing and scroll storytelling." },
  { id: "w5", name: "Pixel Forest", skill: "Creative coding & graphics", hue: "var(--c-sky)", glyph: "spark",
    intro: "Paint with code. Particles, generative art, 3D projection and GPU shaders: the toolkit of creative developers." },
  { id: "w6", name: "Model Mountain", skill: "How LLMs work & how to call them", hue: "var(--c-violet)", glyph: "chip",
    intro: "Understand language models from the inside: tokens, probabilities, prompts and streaming responses." },
  { id: "w7", name: "Agent Archipelago", skill: "AI systems engineering", hue: "var(--c-leaf)", glyph: "loop",
    intro: "Turn a model into a product: semantic search, retrieval, tools, agents and the evals that prove it works." },
  { id: "w8", name: "Portfolio Peak", skill: "Capstone projects", hue: "var(--c-gold)", glyph: "flag",
    intro: "Combine everything into portfolio projects that show you are a creative front-end and AI engineer." }
];

window.LESSONS = [
/* ---------------- World 1 ---------------- */
{ id: "box-model", world: "w1", title: "The Box Model", demo: "boxmodel",
  blurb: "Every element is a box made of content, padding, border and margin.",
  body: [
    "The browser draws <b>every</b> element as a rectangle, even round buttons and text. Each box has four layers, from the inside out: <b>content</b>, <b>padding</b>, <b>border</b> and <b>margin</b>. Almost every spacing and sizing problem in CSS comes down to these four layers.",
    "<b>An everyday comparison.</b> Think of a framed photo on a wall. The <b>photo</b> is the content. The white card around the photo (the mat) is the <b>padding</b>: space <i>inside</i> the frame. The <b>frame</b> itself is the border. The empty wall between this frame and the next one is the <b>margin</b>: space <i>outside</i> that pushes neighbours away.",
    '<div class="tagtable"><table><thead><tr><th>Layer</th><th>What it is</th><th>Background colour?</th><th>Can be negative?</th></tr></thead><tbody>'
    + '<tr><td><b>content</b></td><td>The text, image or child elements</td><td>Yes</td><td>—</td></tr>'
    + '<tr><td><b>padding</b></td><td>Space between the content and the border</td><td>Yes</td><td>No</td></tr>'
    + '<tr><td><b>border</b></td><td>A line around the padding</td><td>Has its own colour</td><td>No</td></tr>'
    + '<tr><td><b>margin</b></td><td>Space outside the border, between this box and others</td><td>No, always transparent</td><td>Yes</td></tr>'
    + '</tbody></table></div>',
    "<b>The width surprise.</b> By default (<code>box-sizing: content-box</code>), <code>width</code> sets only the <b>content</b>. Padding and border are added on top. So <code>width: 200px; padding: 20px; border: 5px</code> is really <b>250px</b> wide on screen (200 + 20×2 + 5×2). That's why two \"50%\" columns with padding don't fit side by side.",
    "<b>The fix everyone uses.</b> With <code>box-sizing: border-box</code>, <code>width</code> includes padding and border, so 200px means 200px. Almost every project starts with this reset:",
    '<pre class="codeout">*, *::before, *::after {\n  box-sizing: border-box;\n}</pre>',
    "<b>Margins have special rules.</b> When two vertical margins touch (the bottom of one block and the top of the next), they <b>collapse</b> into one: the bigger one wins, they don't add up. A child's top margin can also \"leak\" out of its parent. Margins can be <b>negative</b> to pull things closer, and <code>margin: 0 auto</code> centres a block that has a width. Padding never collapses and can't be negative.",
    "<b>Inline boxes are different.</b> Inline elements like <code>&lt;span&gt;</code>, <code>&lt;a&gt;</code> and <code>&lt;strong&gt;</code> flow inside a line of text. They ignore <code>width</code> and <code>height</code>, and their vertical margin does nothing. Give them <code>display: inline-block</code> (or make the parent flex) when you need them to behave like a real box.",
    "<b>Modern spacing.</b> Use <b>padding</b> for space inside a component. For space <i>between</i> siblings, put <code>gap</code> on a flex or grid parent instead of margins on each child: no extra space after the last item, and no collapsing surprises.",
    '<div class="callout"><span>🔍</span><div><b>How to debug spacing</b><ul>'
    + '<li>In DevTools, select an element and open the <b>Computed</b> tab: the coloured box diagram shows the exact content, padding, border and margin.</li>'
    + '<li>Hovering an element in DevTools paints its margin (orange) and padding (green) on the page.</li>'
    + '<li>Quick trick: <code>* { outline: 1px solid red; }</code> shows every box. Outline doesn\'t take up space, so it won\'t move anything.</li>'
    + '</ul></div></div>'
  ],
  keys: ["Inside to outside: content, padding, border, margin.", "Padding is inside the border; margin is outside and transparent.", "Use box-sizing: border-box so width means the real width.", "Vertical margins collapse; use gap for space between siblings."],
  hint: "Drag the sliders and switch box-sizing. Watch the total width change.",
  quizIntro: "Part A has real layout bugs developers hit every week: read the code, spot the problem, pick the fix. Part B reviews the core ideas. Wrong answers explain themselves, so it's fine to guess.",
  quiz: [
    { id: "cols", part: "A · Real-world bugs", q: "Two columns are set to 50% each, but the second one drops below the first instead of sitting next to it. Best fix?",
      code: '.col {\n  float: left;   /* or inline-block */\n  width: 50%;\n  padding: 16px;\n  border: 1px solid #ccc;\n}',
      a: ["Change the width to 49%", "Add box-sizing: border-box (ideally to every element)", "Remove the padding"], c: 1,
      wrong: ["It might fit by luck at one screen size, but 50% + 34px still overflows on others. It hides the real cause.", "", "It fits, but you lose the space the design needs inside each column."],
      why: "With content-box, each column is 50% + 32px padding + 2px border, so two of them are wider than 100%. border-box makes the 50% include padding and border." },
    { id: "100vw", part: "A · Real-world bugs", q: "On desktop, your page scrolls sideways by a few pixels. The culprit is this banner. Why, and what's the fix?",
      code: '.banner {\n  width: 100vw;\n}',
      a: ["100vw includes the vertical scrollbar's width; use width: 100% (or just remove the width)", "vw units don't work on desktop; use px", "Add margin: 0 to the banner"], c: 0,
      wrong: ["", "vw works everywhere. The problem is what 100vw measures.", "Margin isn't the issue here; the box itself is too wide."],
      why: "100vw is the full window width including the scrollbar (about 15px on Windows), so the banner is wider than the page. A block element is already 100% wide by default." },
    { id: "collapse", part: "A · Real-world bugs", q: "Your heading has margin-bottom: 24px and the paragraph after it has margin-top: 16px. You expected a 40px gap, but it's only 24px. Why?",
      code: 'h2 { margin-bottom: 24px; }\np  { margin-top: 16px; }',
      a: ["It's a browser bug", "Vertical margins that touch collapse into one: the larger value wins", "The paragraph's margin is ignored because it's smaller than the font size"], c: 1,
      wrong: ["It's in the CSS specification and works the same in every browser.", "", "Font size has nothing to do with it."],
      why: "Margin collapsing: between two blocks, the vertical gap is the bigger margin, not the sum. To avoid surprises, put spacing on one side only (e.g. only margin-bottom), or use gap in a flex/grid column." },
    { id: "leak", part: "A · Real-world bugs", q: "Inside a red card, the first child has margin-top: 20px. But the space appears ABOVE the card, outside the red background. Fix?",
      code: '<div class="card" style="background: red">\n  <h3 style="margin-top: 20px">Hello</h3>\n</div>',
      a: ["Increase the margin to 40px", "Add z-index: 1 to the card", "Use padding-top on the card instead (or make the card display: flow-root / flex)"], c: 2,
      wrong: ["The extra margin also leaks out, so the gap above the card just gets bigger.", "z-index changes stacking order, not spacing.", ""],
      why: "The child's top margin collapses through the parent because nothing separates them (no padding or border). Space inside a component belongs in the parent's padding." },
    { id: "jump", part: "A · Real-world bugs", q: "When you hover a button, the whole row of buttons jumps by a few pixels. What's the clean fix?",
      code: '.btn       { border: none; }\n.btn:hover { border: 2px solid navy; }',
      a: ["Add transition: all 0.3s", "Give the button a 2px transparent border all the time, and only change the border colour on hover", "Add margin: -2px on hover"], c: 1,
      wrong: ["The jump just becomes a slow slide; the size still changes.", "", "It can work, but it's fragile and easy to get wrong. Change only the colour instead."],
      why: "Adding a border makes the box bigger, which pushes its neighbours. Keep the border's size constant and change only its colour, or use outline or box-shadow, which don't take up space." },
    { id: "inline", part: "A · Real-world bugs", q: "Your tag labels have padding: 6px 12px and margin-top: 10px. The side padding works, but the tags overlap the line above and the top margin does nothing. Fix?",
      code: '<p>Topics: <span class="tag">CSS</span> <span class="tag">Grid</span></p>\n\n.tag { padding: 6px 12px; margin-top: 10px; background: pink; }',
      a: ["display: inline-block on .tag", "Use !important on the margin", "Change the padding to 12px all around"], c: 0,
      wrong: ["", "!important doesn't change how inline boxes work; vertical margins still have no effect.", "More vertical padding just overlaps the lines even more."],
      why: "<span> is inline: its vertical padding paints but doesn't push lines apart, and vertical margins are ignored. inline-block makes it a real box that still sits in the line of text." },
    { id: "gap", part: "A · Real-world bugs", q: "Cards in a row each have margin-right: 16px. The last card leaves an ugly extra gap on the right, so the row doesn't line up with the title above. Best fix?",
      code: '.row  { display: flex; }\n.card { margin-right: 16px; }',
      a: [".card:last-child { margin-right: 0 }", "Remove the margins and put gap: 16px on .row", "Use padding-right instead of margin-right"], c: 1,
      wrong: ["It works for one row, but breaks again when cards wrap onto a new line.", "", "Padding is inside the card, so it changes the card's own size and background."],
      why: "gap adds space only between items, never at the edges, and works the same when items wrap. That's why modern layouts use gap instead of margins between siblings." },
    { id: "order", part: "B · Quick review", q: "What is the order of the box layers, from the inside out?",
      a: ["Content → padding → border → margin", "Content → margin → border → padding", "Padding → content → border → margin"], c: 0,
      wrong: ["", "Margin is always the outermost layer.", "Content is always at the centre."],
      why: "Like a framed photo: the photo, then the mat, then the frame, then the empty wall around it." },
    { id: "math", part: "B · Quick review", q: "width: 200px; padding: 20px; border: 5px; box-sizing: content-box. How wide is the box on screen (without margin)?",
      a: ["200px", "250px", "225px"], c: 1,
      wrong: ["That's only the content. Padding and border are added on top with content-box.", "", "Remember both sides: 20px of padding on the left and 20px on the right."],
      why: "200 + 20×2 + 5×2 = 250px." },
    { id: "borderbox", part: "B · Quick review", q: "width: 300px; padding: 20px; border: 2px; box-sizing: border-box. How wide is the content area?",
      a: ["300px", "256px", "344px"], c: 1,
      wrong: ["300px is the whole box. With border-box, padding and border come out of that.", "", "That's the content-box total. border-box works the other way round."],
      why: "300 − 20×2 − 2×2 = 256px. The box stays exactly 300px wide." },
    { id: "bg", part: "B · Quick review", q: "Which area does an element's background colour paint?",
      a: ["Margin", "Content and padding (and under the border)", "Only the content"], c: 1,
      wrong: ["Margin is always transparent.", "", "Padding gets the background too; that's why padding makes a button look bigger."],
      why: "Backgrounds paint under content, padding and border. Margin is always transparent." },
    { id: "negative", part: "B · Quick review", q: "Which one can have a negative value to pull an element closer to its neighbour?",
      a: ["padding", "margin", "border"], c: 1,
      wrong: ["Negative padding is invalid and ignored.", "", "Borders can't be negative."],
      why: "Negative margins are valid and sometimes useful, like overlapping a card onto a hero image. Use them sparingly." }
  ],
  mission: { title: "Spacing detective", steps: ["Add the border-box reset to a project and see what changes", "Open 3 sites you like and read their box model diagrams in DevTools (Computed tab)", "Recreate one card: padding inside, gap between cards, no margin on the last item", "Make one margin-collapse bug on purpose, then fix it with padding or gap"] },
  links: [["MDN: The box model", "https://developer.mozilla.org/en-US/docs/Learn/CSS/Building_blocks/The_box_model"], ["MDN: Mastering margin collapsing", "https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_box_model/Mastering_margin_collapsing"], ["web.dev: Box model", "https://web.dev/learn/css/box-model"]]
},
/* ---------------- World 2 ---------------- */
{ id: "dom-events", world: "w2", title: "Events & Bubbling", demo: "bubbling",
  blurb: "A click travels down the tree and back up again.",
  body: [
    "When you click a button, the event doesn't only fire on the button. It travels from the window <b>down</b> to the target (the <b>capture</b> phase) and then <b>bubbles up</b> through every ancestor.",
    "That's what makes <b>event delegation</b> work: one listener on a list can handle clicks on every item with <code>event.target.closest('li')</code>. <code>stopPropagation()</code> stops the journey, so use it sparingly."
  ],
  keys: ["Capture goes down, bubbling goes up.", "Delegate: one listener on the parent.", "event.target is where it started; currentTarget is where the listener is."],
  hint: "Click the button inside the boxes. Turn on stopPropagation and click again.",
  quiz: [
    { q: "You attach one click listener to a <ul>. Which tells you which <li> was clicked?", a: ["event.currentTarget", "event.target.closest('li')", "this.parentNode"], c: 1, why: "target is the deepest element clicked; closest finds the li it sits in." },
    { q: "In which order do bubbling listeners run when you click the button?", a: ["Window, then card, then button", "Button, then card, then window", "Random"], c: 1, why: "Bubbling goes from the target outward." }
  ],
  mission: { title: "Delegated to-do list", steps: ["Build a to-do list with one listener on the <ul>", "Support delete and toggle buttons in each item", "Add items dynamically and confirm they work without new listeners"] },
  links: [["javascript.info: Bubbling and capturing", "https://javascript.info/bubbling-and-capturing"]]
},
{ id: "async-await", world: "w2", title: "Promises & Async", demo: "async",
  blurb: "Run independent requests in parallel, not in a line.",
  body: [
    "A <b>Promise</b> is a value that arrives later. <code>await</code> pauses your async function until it settles, without blocking the thread.",
    "A common mistake is awaiting independent requests one after another. If they don't depend on each other, start them together and wait with <code>Promise.all</code>; the total time becomes the slowest request, not the sum. AI apps do this constantly: fetch the user, their documents and settings at once."
  ],
  keys: ["await pauses the function, not the page.", "Promise.all runs independent work in parallel.", "Always handle errors with try/catch or .catch."],
  hint: "Run the three requests in sequence, then with Promise.all, and compare the total time.",
  quiz: [
    { q: "Three requests take 300ms, 500ms and 200ms. How long does Promise.all take?", a: ["1000ms", "500ms", "200ms"], c: 1, why: "They run together, so you wait for the slowest one." },
    { q: "Promise.all rejects when…", a: ["All promises reject", "Any one promise rejects", "Never"], c: 1, why: "Use Promise.allSettled when you want every result, failed or not." }
  ],
  mission: { title: "Dashboard loader", steps: ["Fetch 3 public APIs (e.g. a joke, the weather, a quote) with Promise.all", "Show a skeleton while loading", "Show a friendly error when one fails, using allSettled"] },
  links: [["javascript.info: Promises, async/await", "https://javascript.info/async"]]
},
/* ---------------- World 3 ---------------- */
{ id: "react-render", world: "w3", title: "React Rendering", demo: "react",
  blurb: "State changes re-render a component and its children.",
  body: [
    "In React, UI is a function of state: <code>UI = f(state)</code>. When a component's state changes, React calls that component again, and by default <b>all of its children</b> render again too.",
    "Usually that's fast. When it isn't, keep state close to where it's used (local state re-renders less), or wrap expensive children in <code>React.memo</code> so they skip rendering when their props haven't changed. Measure with the React DevTools Profiler before you optimise."
  ],
  keys: ["A state change re-renders that component's subtree.", "Put state as low in the tree as you can.", "memo skips a child whose props are unchanged."],
  hint: "Update state in App, then in Counter. Turn on memo and compare which components flash.",
  quiz: [
    { q: "App holds count and renders <Header/> and <Counter count={count}/>. count changes. What re-renders?", a: ["Only Counter", "App, Header and Counter", "Only App"], c: 1, why: "Children re-render with their parent unless memoized." },
    { q: "Header is wrapped in React.memo and gets no props. App re-renders. Header…", a: ["re-renders", "skips rendering", "unmounts"], c: 1, why: "memo compares props; nothing changed, so it skips." }
  ],
  mission: { title: "Profile a real app", steps: ["Build a small React app with a counter and a long list", "Record a session in the React DevTools Profiler", "Fix one unnecessary render and record again"] },
  links: [["react.dev: Render and commit", "https://react.dev/learn/render-and-commit"], ["react.dev: memo", "https://react.dev/reference/react/memo"]]
},
/* ---------------- World 4 ---------------- */
{ id: "easing", world: "w4", title: "Easing Curves", demo: "easing",
  blurb: "The curve is the personality of your motion.",
  body: [
    "Nothing in the real world moves at a constant speed. <b>Easing</b> describes how speed changes over time. In CSS it's a <code>cubic-bezier(x1, y1, x2, y2)</code>: two control points that bend the curve.",
    "<b>Ease-out</b> (fast, then slow) feels responsive, so use it for things entering the screen. <b>Ease-in</b> suits things leaving. Pull a control point above 1 and you get <b>overshoot</b>, a playful bounce. Keep UI motion between 150 and 400ms."
  ],
  keys: ["Ease-out for entrances, ease-in for exits.", "y values above 1 overshoot.", "Short durations: 150–400ms for UI."],
  hint: "Drag the two handles to shape your own curve, then race it against linear.",
  quiz: [
    { q: "A dropdown opens. Which easing feels most natural?", a: ["ease-in", "ease-out", "linear"], c: 1, why: "It reacts instantly, then settles gently." },
    { q: "cubic-bezier(.34, 1.56, .64, 1) creates…", a: ["A slow start", "An overshoot past the end, then a settle", "Constant speed"], c: 1, why: "y1 = 1.56 pushes the value beyond 100% before it returns." }
  ],
  mission: { title: "Motion tokens", steps: ["Define 3 duration and 3 easing tokens for your design system", "Apply them to a modal, a toast and a dropdown", "Compare against linear easing and write one sentence on how each feels"] },
  links: [["easings.net", "https://easings.net/"], ["Emil Kowalski: Animations on the web", "https://animations.dev/"]]
},
{ id: "flip", world: "w4", title: "FLIP Layout Animation", demo: "flip",
  blurb: "Animate layout changes smoothly with First, Last, Invert, Play.",
  body: [
    "Browsers can't animate an element moving from one grid cell to another. The <b>FLIP</b> trick fakes it: record the <b>F</b>irst position, apply the change to get the <b>L</b>ast position, <b>I</b>nvert by translating it back to where it started, then <b>P</b>lay by removing the transform with a transition.",
    "Because it only animates <code>transform</code>, it runs on the GPU compositor and stays smooth. Libraries like Framer Motion's <code>layout</code> prop and GSAP's Flip plugin use this exact idea."
  ],
  keys: ["First, Last, Invert, Play.", "Animate transform and opacity only.", "The same idea powers layout animations in Motion and GSAP."],
  hint: "Shuffle, sort and filter with FLIP on and off. Watch the letters light up.",
  quiz: [
    { q: "In FLIP, what does Invert do?", a: ["Reverses the list", "Applies a transform so the element looks like it's still in its first position", "Swaps colors"], c: 1, why: "Then Play animates that transform away." },
    { q: "Why animate transform instead of top/left?", a: ["It's shorter to type", "Transform skips layout and paint, so it stays smooth", "top/left don't animate"], c: 1, why: "Layout changes on every frame are expensive." }
  ],
  mission: { title: "Filterable gallery", steps: ["Build a filterable image gallery", "Write your own FLIP function with the Web Animations API", "Rebuild it with Motion's layout prop or GSAP Flip and compare"] },
  links: [["Paul Lewis: FLIP your animations", "https://aerotwist.com/blog/flip-your-animations/"], ["GSAP Flip plugin", "https://gsap.com/docs/v3/Plugins/Flip/"]]
},
{ id: "svg-draw", world: "w4", title: "SVG Line Drawing", demo: "svgdraw",
  blurb: "Make illustrations draw themselves.",
  body: [
    "SVG is vector graphics in markup: shapes stay sharp at any size and every part can be styled and animated. A <code>&lt;path&gt;</code> draws lines from a list of commands (M move, L line, C curve).",
    "The classic draw-on effect uses two stroke properties: set <code>stroke-dasharray</code> to the path's length so the stroke is one long dash, then animate <code>stroke-dashoffset</code> from that length to 0. Get the length with <code>path.getTotalLength()</code>."
  ],
  keys: ["SVG is resolution-independent and scriptable.", "dasharray = length, animate dashoffset → 0.", "getTotalLength() measures any path."],
  hint: "Scrub the slider to draw the illustration, or press Play.",
  quiz: [
    { q: "A path is 500 units long. To show it fully hidden, set stroke-dashoffset to…", a: ["0", "500", "-1"], c: 1, why: "An offset equal to the length shifts the dash completely out of view." },
    { q: "Which tool gives you a path's length in JS?", a: ["path.length", "path.getTotalLength()", "path.getBBox().width"], c: 1, why: "getTotalLength() returns the stroke length." }
  ],
  mission: { title: "Signature intro", steps: ["Draw your signature or logo as an SVG path (Figma or Inkscape)", "Animate it drawing in on page load", "Add a reduced-motion fallback that shows it fully drawn"] },
  links: [["CSS-Tricks: How SVG line animation works", "https://css-tricks.com/svg-line-animation-works/"]]
},
{ id: "scroll-motion", world: "w4", title: "Scroll Storytelling", demo: "scroll",
  blurb: "Tie animation progress to the scroll position.",
  body: [
    "Scroll-driven animation maps scroll progress (0 to 1) onto animation progress. Layers moving at different speeds create <b>parallax</b> depth, and elements can reveal as they enter.",
    "Modern CSS does this natively with <code>animation-timeline: scroll()</code> and <code>view()</code>. In JavaScript, GSAP ScrollTrigger is the industry favourite. Either way, animate only transform and opacity, and never take away the user's control of scrolling."
  ],
  keys: ["Map scroll progress 0→1 to animation progress.", "Different speeds create parallax depth.", "CSS scroll timelines need no JavaScript."],
  hint: "Scroll inside the little window and watch every layer move at its own speed.",
  quiz: [
    { q: "Parallax works because layers…", a: ["Use different colors", "Move at different speeds for the same scroll", "Are blurred"], c: 1, why: "Far layers move slower, like scenery out of a train window." },
    { q: "Which CSS property ties an animation to scrolling?", a: ["scroll-behavior", "animation-timeline", "overflow-anchor"], c: 1, why: "animation-timeline: scroll() or view()." }
  ],
  mission: { title: "Scroll story", steps: ["Tell a 4-section story about yourself with scroll-driven animation", "Use CSS scroll timelines for one effect and GSAP ScrollTrigger for another", "Test it on a phone"] },
  links: [["Chrome: Scroll-driven animations", "https://scroll-driven-animations.style/"], ["GSAP ScrollTrigger", "https://gsap.com/docs/v3/Plugins/ScrollTrigger/"]]
},
/* ---------------- World 5 ---------------- */
{ id: "canvas-particles", world: "w5", title: "Canvas & Particles", demo: "particles",
  blurb: "Draw hundreds of things 60 times a second.",
  body: [
    "The <code>&lt;canvas&gt;</code> element is a bitmap you paint with JavaScript. Unlike the DOM, it keeps no objects. Each frame you clear it and draw everything again.",
    "The heart of every creative sketch is the <b>animation loop</b>: <code>requestAnimationFrame</code> calls you before each repaint, you <b>update</b> positions with simple physics (velocity, gravity, friction), then <b>draw</b>. A particle is just an object with x, y, vx, vy."
  ],
  keys: ["Canvas is immediate mode: redraw every frame.", "Loop: update, then draw, with requestAnimationFrame.", "Velocity changes position; forces change velocity."],
  hint: "Move your pointer over the canvas to attract particles. Play with gravity and trails.",
  quiz: [
    { q: "Why use requestAnimationFrame over setInterval for animation?", a: ["It's synced to the display refresh and pauses in hidden tabs", "It runs faster than 60fps always", "setInterval is deprecated"], c: 0, why: "rAF matches the screen and saves battery." },
    { q: "A particle has vy = 2. Gravity adds 0.1 to vy each frame. What happens?", a: ["It falls at a constant speed", "It falls faster and faster", "It floats up"], c: 1, why: "Gravity is acceleration: it changes velocity every frame." }
  ],
  mission: { title: "Interactive hero", steps: ["Build a particle hero for your portfolio", "Make particles react to the pointer", "Handle resize and devicePixelRatio for sharp output"] },
  links: [["The Nature of Code (free book)", "https://natureofcode.com/"], ["MDN: Canvas tutorial", "https://developer.mozilla.org/en-US/docs/Web/API/Canvas_API/Tutorial"]]
},
{ id: "generative-art", world: "w5", title: "Generative Art", demo: "flowfield",
  blurb: "Let rules and noise make art for you.",
  body: [
    "Generative art is designing a <b>system</b> instead of a single picture. You write rules and a source of controlled randomness, then let the system draw.",
    "<b>Noise</b> (like Perlin or simplex noise) is randomness that changes smoothly: nearby inputs give nearby outputs. Turn the noise value at each point into an angle and you get a <b>flow field</b>; particles that follow it trace organic, hair-like lines. A <b>seed</b> makes the randomness repeatable."
  ],
  keys: ["Design the system, not the picture.", "Noise is smooth randomness.", "Seeds make results reproducible."],
  hint: "Generate new seeds and change the noise scale. Small scale means wild curls; large scale means calm waves.",
  quiz: [
    { q: "How does noise differ from Math.random()?", a: ["It's faster", "Neighbouring inputs give similar outputs, so it varies smoothly", "It only returns integers"], c: 1, why: "That smoothness is what makes it look natural." },
    { q: "Why use a seed?", a: ["To make the same artwork again", "To speed up drawing", "To add color"], c: 0, why: "The same seed gives the same sequence of 'random' numbers." }
  ],
  mission: { title: "Genuary day", steps: ["Make one generative piece in p5.js or plain canvas", "Expose 3 parameters with sliders", "Export 3 outputs and post them with the seed"] },
  links: [["p5.js", "https://p5js.org/"], ["Tyler Hobbs: Flow fields", "https://www.tylerxhobbs.com/words/flow-fields"]]
},
{ id: "three-d", world: "w5", title: "3D Projection", demo: "cube",
  blurb: "How a 3D world lands on a 2D screen.",
  body: [
    "Every 3D engine, including <b>Three.js</b>, ends by projecting 3D points onto your flat screen. Rotation turns points with sine and cosine. <b>Perspective</b> divides x and y by depth: <code>x' = x · f / z</code>. Far things get smaller.",
    "Three.js wraps this in a <b>scene</b>, a <b>camera</b> and a <b>renderer</b>, plus meshes made of geometry and material. Knowing the math underneath helps you debug cameras, build custom shaders and reason about field of view."
  ],
  keys: ["Rotate with sin/cos, project by dividing by depth.", "Focal length sets the field of view.", "Three.js = scene + camera + renderer + meshes."],
  hint: "Drag the cube to rotate it. Change the focal length and switch to orthographic.",
  quiz: [
    { q: "In perspective projection, a point twice as far away appears…", a: ["Twice as big", "Half as big", "The same size"], c: 1, why: "x and y are divided by depth." },
    { q: "Orthographic projection is useful for…", a: ["Realistic games", "Technical drawings and isometric art, where size doesn't change with depth", "Fish-eye effects"], c: 1, why: "There's no perspective divide." }
  ],
  mission: { title: "First Three.js scene", steps: ["Follow the Three.js 'Creating a scene' guide", "Load a GLTF model and add orbit controls", "Add one scroll-linked camera move"] },
  links: [["Three.js manual", "https://threejs.org/manual/"], ["Three.js Journey", "https://threejs-journey.com/"]]
},
{ id: "shaders", world: "w5", title: "GPU Shaders", demo: "shader",
  blurb: "Run a tiny program for every pixel, in parallel.",
  body: [
    "A <b>fragment shader</b> is a function the GPU runs for <b>every pixel at once</b>. It gets the pixel's coordinate and returns a color. Thousands of tiny cores run it in parallel, which is why shaders can do effects that would choke JavaScript.",
    "You write shaders in <b>GLSL</b>. Inputs called <b>uniforms</b> (like time and mouse position) are the same for every pixel. Normalise coordinates to 0..1 with <code>gl_FragCoord.xy / u_res</code>, then build images out of math: <code>sin</code>, <code>length</code>, <code>smoothstep</code>, <code>mix</code>."
  ],
  keys: ["One function per pixel, run in parallel on the GPU.", "Uniforms: shared inputs like time and mouse.", "Build images from math: sin, length, smoothstep, mix."],
  hint: "Try the presets, then edit the code. Press Run (or Ctrl+Enter) to compile.",
  quiz: [
    { q: "A fragment shader outputs…", a: ["A list of vertices", "The color of one pixel", "A whole image at once"], c: 1, why: "It runs per pixel; the GPU runs millions of them." },
    { q: "Which value is a uniform?", a: ["The current time passed from JavaScript", "The pixel's own coordinate", "A local variable"], c: 0, why: "Uniforms are the same for every pixel in one draw." }
  ],
  mission: { title: "Shader sketchbook", steps: ["Work through the first 6 chapters of The Book of Shaders", "Make a shader background that reacts to the mouse", "Use it as a Three.js ShaderMaterial on a plane"] },
  links: [["The Book of Shaders", "https://thebookofshaders.com/"], ["Shadertoy", "https://www.shadertoy.com/"]]
},
/* ---------------- World 6 ---------------- */
{ id: "tokens-llm", world: "w6", title: "Tokens & Context", demo: "tokenizer",
  blurb: "Models read pieces of words, inside a limited window.",
  body: [
    "A large language model never sees letters or whole words. Text is split into <b>tokens</b>: common words are one token, rare words are several pieces. In English, one token is about 4 characters, roughly ¾ of a word.",
    "Everything the model can consider in one call (instructions, documents, chat history, its own answer) must fit in the <b>context window</b>, measured in tokens. Tokens are also how you're billed. A big part of AI engineering is choosing what goes into that window."
  ],
  keys: ["Text → tokens, about 4 characters each in English.", "The context window holds input and output.", "Cost and speed scale with tokens."],
  hint: "Type anything to see it split into tokens and fill the context window. (This demo approximates a real tokenizer.)",
  quiz: [
    { q: "About how many tokens is a 750-word English article?", a: ["About 75", "About 1,000", "About 7,500"], c: 1, why: "Roughly 4 characters or ¾ of a word per token." },
    { q: "What must fit inside the context window?", a: ["Only your question", "The prompt, any documents, history and the model's answer", "Only the system prompt"], c: 1, why: "Input and output share the window." }
  ],
  mission: { title: "Count your tokens", steps: ["Use the token counting endpoint or an online tokenizer on 3 texts", "Compare English, Vietnamese and code", "Write down which uses the most tokens per character and why"] },
  links: [["Anthropic docs: Token counting", "https://docs.anthropic.com/en/docs/build-with-claude/token-counting"], ["Andrej Karpathy: Let's build the GPT tokenizer", "https://www.youtube.com/watch?v=zduSFxRajkE"]]
},
{ id: "temperature", world: "w6", title: "Sampling & Temperature", demo: "temperature",
  blurb: "The model predicts probabilities; sampling picks one.",
  body: [
    "At each step, a model outputs a score for every possible next token. A <b>softmax</b> turns those scores into probabilities, and the system <b>samples</b> one token, appends it, and repeats. That's all text generation is: next-token prediction in a loop.",
    "<b>Temperature</b> reshapes the probabilities before sampling. Low temperature sharpens them, so the top choice almost always wins: consistent and focused. High temperature flattens them, giving surprise and variety, and more mistakes."
  ],
  keys: ["Generation = predict, sample, append, repeat.", "Low temperature: focused and repeatable.", "High temperature: varied and creative, less reliable."],
  hint: "Slide the temperature and sample many times. Watch the histogram.",
  quiz: [
    { q: "You're extracting dates from invoices into JSON. Which temperature?", a: ["Low", "High", "It doesn't matter"], c: 0, why: "You want the most likely, consistent answer." },
    { q: "What does sampling do?", a: ["Picks the next token according to the probabilities", "Trains the model", "Counts tokens"], c: 0, why: "Then the token is appended and the loop continues." }
  ],
  mission: { title: "Temperature experiment", steps: ["Send the same creative prompt 5 times at temperature 0 and 5 times at 1", "Compare variety and quality", "Decide a default temperature for a brainstorming feature"] },
  links: [["3Blue1Brown: How LLMs work (video)", "https://www.youtube.com/watch?v=wjZofJX0v4M"]]
},
{ id: "prompting", world: "w6", title: "Prompt Engineering", demo: "promptlab",
  blurb: "Clear instructions, context and format beat magic words.",
  body: [
    "A good prompt reads like a brief to a smart new colleague. Say <b>who</b> they are and who the audience is, <b>what</b> the task is, the <b>context</b> they need, the output <b>format</b> you want, and an <b>example</b> if format matters.",
    "Wrap documents and data in clear tags like <code>&lt;document&gt;</code> so instructions and data don't mix. Ask for structured output (like JSON) when code will read the answer. Treat prompts like code: version them and test them with evals."
  ],
  keys: ["Role, task, context, format, examples.", "Separate instructions from data with tags.", "Version and test prompts like code."],
  hint: "Turn prompt parts on and off and watch the prompt take shape. Run it to see the difference.",
  quiz: [
    { q: "Your app parses the answer in code. You should…", a: ["Hope the format is right", "Ask for a specific structured format such as JSON with given keys", "Use a higher temperature"], c: 1, why: "Spell out the schema; many APIs can also enforce it." },
    { q: "Why put a pasted article inside <article> tags?", a: ["Models need HTML", "To separate the data from your instructions clearly", "It reduces cost"], c: 1, why: "Clear boundaries reduce confusion and prompt injection risk." }
  ],
  mission: { title: "Prompt portfolio", steps: ["Write a prompt that turns a product description into 3 ad headlines as JSON", "Test it on 5 different products", "Improve it twice and keep each version"] },
  links: [["Anthropic: Prompt engineering overview", "https://docs.anthropic.com/en/docs/build-with-claude/prompt-engineering/overview"], ["Anthropic: Interactive prompt tutorial", "https://github.com/anthropics/prompt-eng-interactive-tutorial"]]
},
{ id: "streaming-api", world: "w6", title: "Calling Models & Streaming", demo: "streaming",
  blurb: "Keep keys on the server and stream tokens to the UI.",
  body: [
    "Your front-end must <b>never</b> hold a model API key: anyone can read it in DevTools. The browser calls <b>your</b> server, your server calls the model API with the secret key, and the answer flows back.",
    "Models generate token by token, so <b>stream</b> the response: the first words appear in a fraction of a second instead of after the whole answer. On the server, use the SDK's streaming helper; in the browser, read the response body with a <code>ReadableStream</code> reader and append text as it arrives. Always give users a Stop button."
  ],
  keys: ["API keys live on the server, never in the browser.", "Streaming cuts time-to-first-token.", "Show progress and offer a Stop button."],
  hint: "Send the same request with and without streaming and compare when the first words appear.",
  quiz: [
    { q: "Where should the model API key live?", a: ["In a .env file bundled into the front-end", "On your server, read from an environment variable", "In localStorage"], c: 1, why: "Anything bundled into front-end code is public." },
    { q: "What does streaming improve most?", a: ["Total generation time", "Time until the user sees the first words", "Answer quality"], c: 1, why: "The total is similar; perceived speed is far better." }
  ],
  mission: { title: "Streaming chat", steps: ["Build a tiny Node or Next.js route that streams from the Claude API", "Render the stream in a chat UI as it arrives", "Add a Stop button with AbortController"] },
  links: [["Anthropic docs: Streaming messages", "https://docs.anthropic.com/en/docs/build-with-claude/streaming"], ["Vercel AI SDK", "https://ai-sdk.dev/"]]
},
/* ---------------- World 7 ---------------- */
{ id: "embeddings", world: "w7", title: "Embeddings", demo: "embeddings",
  blurb: "Turn meaning into coordinates and search by similarity.",
  body: [
    "An <b>embedding model</b> turns text into a long list of numbers, a vector, where texts with similar <b>meaning</b> land close together. 'kitten' sits near 'cat', far from 'database'.",
    "To search by meaning, embed your documents once, embed the user's query, then find the closest vectors with <b>cosine similarity</b> (1 = same direction, 0 = unrelated). Real embeddings have hundreds or thousands of dimensions. This demo flattens them to 2 so you can see them."
  ],
  keys: ["Embeddings place meaning in space.", "Cosine similarity measures closeness.", "Search finds the nearest vectors, not matching words."],
  hint: "Pick a query. It finds the closest phrases by angle, even without sharing a word.",
  quiz: [
    { q: "A query 'feline nap' finds 'cat sleeping on a sofa' because…", a: ["They share keywords", "Their vectors point in a similar direction", "Alphabetical order"], c: 1, why: "Semantic search compares meaning, not words." },
    { q: "Cosine similarity close to 0 means…", a: ["Identical", "Unrelated", "Opposite meaning, always"], c: 1, why: "The vectors are roughly perpendicular." }
  ],
  mission: { title: "Semantic search", steps: ["Embed 50 short notes with an embedding API (Voyage, OpenAI or a local model)", "Store vectors in a JSON file or pgvector", "Build a search box that returns the top 5 matches"] },
  links: [["Anthropic docs: Embeddings", "https://docs.anthropic.com/en/docs/build-with-claude/embeddings"], ["Transformers.js (embeddings in the browser)", "https://huggingface.co/docs/transformers.js"]]
},
{ id: "rag", world: "w7", title: "Retrieval (RAG)", demo: "rag",
  blurb: "Give the model the right pages before it answers.",
  body: [
    "Models don't know your private or recent data. <b>Retrieval-Augmented Generation</b> fixes that: find the most relevant pieces of your documents and put them in the prompt, then ask the model to answer <b>from those pieces</b>, with citations.",
    "The pipeline: <b>chunk</b> documents into passages, <b>embed</b> and store them, then at question time <b>retrieve</b> the top matches, <b>augment</b> the prompt with them, and <b>generate</b>. Most RAG quality problems are retrieval problems: bad chunks or the wrong top results."
  ],
  keys: ["Chunk → embed → store → retrieve → augment → generate.", "Ask for answers grounded in the sources, with citations.", "Debug retrieval first."],
  hint: "Step through the pipeline for one question about a café's handbook.",
  quiz: [
    { q: "A RAG bot gives a wrong answer. The source text exists. Check first…", a: ["The model's temperature", "Whether retrieval returned the right chunks", "The font"], c: 1, why: "If the right chunk never reached the prompt, the model can't use it." },
    { q: "Why cite sources in the answer?", a: ["It looks academic", "Users can verify and you can spot mistakes", "It's required by the API"], c: 1, why: "Citations build trust and make debugging easier." }
  ],
  mission: { title: "Docs chatbot", steps: ["Chunk a documentation site or your notes into ~300 word passages", "Build retrieval with embeddings and answer with citations", "Write 10 test questions and check retrieval for each"] },
  links: [["Anthropic: Contextual retrieval", "https://www.anthropic.com/news/contextual-retrieval"]]
},
{ id: "agents", world: "w7", title: "Tools & Agents", demo: "agent",
  blurb: "Let the model call your functions in a loop.",
  body: [
    "With <b>tool use</b>, you describe functions (name, description, JSON schema for inputs). The model can answer with a request to call one. <b>Your code</b> runs it and sends back the result, and the model continues.",
    "An <b>agent</b> is that loop repeated: the model decides the next step, calls tools, reads results, and stops when the goal is met. Good agents have clear tool descriptions, limits on steps and cost, and a human check before anything risky like spending money or deleting data."
  ],
  keys: ["Tools = functions described with JSON schema.", "Your code executes tools; the model only requests them.", "Agent = model + tools + loop + stop conditions."],
  hint: "Step through the loop. Each tool call goes out to your code and comes back as a result.",
  quiz: [
    { q: "Who actually runs the tool function?", a: ["The model, on the provider's servers", "Your application code", "The browser automatically"], c: 1, why: "The model only asks; you run it and return the result." },
    { q: "A good safety guard for an agent that can send emails?", a: ["Higher temperature", "Ask a human to confirm before sending", "Remove the tool description"], c: 1, why: "Keep a human in the loop for actions that are hard to undo." }
  ],
  mission: { title: "Creative agent", steps: ["Define 2 tools: get_palette(mood) and render_poster(title, colors)", "Run the tool-use loop with the Claude API", "Show each step of the loop in your UI"] },
  links: [["Anthropic docs: Tool use", "https://docs.anthropic.com/en/docs/build-with-claude/tool-use/overview"], ["Anthropic: Building effective agents", "https://www.anthropic.com/engineering/building-effective-agents"]]
},
{ id: "evals", world: "w7", title: "Evals", demo: "evals",
  blurb: "Prove your AI feature works, with tests.",
  body: [
    "AI output varies, so 'it looked fine when I tried it' isn't enough. An <b>eval</b> is a test suite for an AI feature: a set of inputs, plus checks that grade each output.",
    "Checks can be <b>code</b> (valid JSON? under 280 characters? includes the price?) or a <b>model grader</b> that scores qualities like tone against a rubric. Run evals on every prompt or model change and track the pass rate, the same way you'd run unit tests."
  ],
  keys: ["Evals = test cases + graders + a score.", "Use code checks where you can, model graders where you must.", "Re-run on every prompt or model change."],
  hint: "Run the eval suite on prompt v1, then on v2, and compare the scores.",
  quiz: [
    { q: "Which check is best done with code, not a model grader?", a: ["Is the output valid JSON?", "Is the tone friendly?", "Is it funny?"], c: 0, why: "Deterministic checks are cheaper and exact." },
    { q: "When should you run your evals?", a: ["Once at launch", "Whenever the prompt, model or retrieval changes", "Only when users complain"], c: 1, why: "Treat them like a regression test suite." }
  ],
  mission: { title: "Eval harness", steps: ["Write 15 test cases for one of your prompts", "Add 2 code checks and 1 model-graded check", "Improve the prompt until the pass rate is above 90%"] },
  links: [["Anthropic docs: Create strong empirical evaluations", "https://docs.anthropic.com/en/docs/test-and-evaluate/develop-tests"], ["Hamel Husain: Your AI product needs evals", "https://hamel.dev/blog/posts/evals/"]]
},
/* ---------------- World 8: capstones ---------------- */
{ id: "cap-portfolio", world: "w8", title: "Living Portfolio", type: "project",
  blurb: "A portfolio site that is itself a creative coding piece.",
  body: ["Your portfolio is your best project. Make the site itself show your skills: a generative or shader hero, smooth layout transitions, scroll storytelling, and a perfect accessibility and performance score."],
  uses: ["The box model", "Colour & type", "Shaders or particles", "FLIP & scroll motion", "SVG line drawing"],
  steps: ["Design tokens and a tiny component set in Figma", "Build with a modern framework (Next.js, Astro or SvelteKit)", "Generative or shader hero with a reduced-motion fallback", "Project case studies with scroll storytelling", "Lighthouse: 95+ on performance and accessibility", "Deploy on Vercel or Netlify with your own domain"]
},
{ id: "cap-moodboard", world: "w8", title: "AI Moodboard Maker", type: "project",
  blurb: "Type a mood, get a palette, type pairing and a generative poster.",
  body: ["A creative AI tool: the user describes a brand or mood, a model returns structured design tokens (colors, fonts, adjectives) as JSON, and your front-end renders a live moodboard and a generative poster from them."],
  uses: ["Prompting with structured output", "Streaming", "Colour theory", "Canvas / generative art", "Setting expectations for AI"],
  steps: ["Server route that calls the Claude API and returns JSON tokens", "Validate the JSON with a TypeScript type or zod schema", "Render palette, type pairing and components from the tokens", "Generate a poster on canvas seeded by the mood", "Check every color pair for 4.5:1 contrast and fix automatically", "Export the board as PNG"]
},
{ id: "cap-docbot", world: "w8", title: "Docs Chat with Sources", type: "project",
  blurb: "A beautiful RAG chatbot over a documentation site.",
  body: ["Pick a docs site you love (or your own notes). Build a chat that answers only from those docs, cites its sources, streams answers, and has an eval suite proving it works."],
  uses: ["Embeddings", "RAG", "Streaming UI", "Evals", "React rendering"],
  steps: ["Scrape or export docs and chunk them", "Embed and store in pgvector or a vector DB", "Retrieve top chunks and stream a cited answer", "Citation chips that open the source passage", "20-question eval with retrieval and answer checks", "Polish: loading states, Stop button, empty and error states"]
},
{ id: "cap-agent", world: "w8", title: "Creative Coding Agent", type: "project",
  blurb: "An agent that writes and live-previews shader or p5 sketches.",
  body: ["The final boss. An agent with tools to write sketch code, run it in a sandboxed iframe, capture a screenshot and look at the result, then improve it, while the user watches each step of the loop."],
  uses: ["Tool use & agent loop", "Shaders / p5.js", "Event loop & async", "Evals", "Motion design for the agent UI"],
  steps: ["Tools: write_code, run_preview, capture_frame", "Sandbox previews in an iframe with strict CSP", "Visualise each step of the loop in the UI", "Step and cost limits, and a human approve button", "Gallery of generated sketches with their prompts", "Write a case study about what worked and what failed"]
}
];

window.LEVELS = ["Pixel Pusher", "Box Builder", "Layout Wrangler", "Loop Listener", "Component Crafter", "Token Keeper", "Motion Maker", "Canvas Painter", "Shader Sorcerer", "Prompt Pilot", "Vector Voyager", "Agent Architect", "Creative Engineer", "Studio Legend"];
