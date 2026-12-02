import { cssHas, reducedMotion, running } from '../checks.ts'
import type { Challenge } from '../types.ts'

const MDN = 'https://developer.mozilla.org/en-US/docs/Web'

export const WHITE: Challenge[] = [
  {
    id: 'underline-sweep',
    belt: 'white',
    title: 'Underline Sweep',
    tagline: 'A nav underline that enters from the left and exits to the right.',
    tracks: ['css'],
    minutes: 15,
    seenOn: 'Studio portfolio navs and footer links. The line slides in on hover and leaves in the same direction, instead of shrinking back.',
    brief: [
      'Style the four nav links so a thin line sweeps in under the text from the left on hover, and sweeps out to the right when the pointer leaves.',
      'Remove the browser underline and draw your own. The trick is to animate the line’s size while switching which side it is anchored to.',
      'Keyboard users should see the same effect when a link has focus.',
    ],
    concepts: ['transition', 'background-size', 'background-position', ':focus-visible'],
    starter: {
      html: `<nav class="nav">
  <a href="#" class="link">Work</a>
  <a href="#" class="link">Studio</a>
  <a href="#" class="link">Journal</a>
  <a href="#" class="link">Contact</a>
</nav>`,
      css: `body {
  margin: 0;
  min-height: 100vh;
  display: grid;
  place-items: center;
  background: #f1efe8;
  color: #1b1a2e;
  font: 600 clamp(1.5rem, 4vw, 2.5rem) / 1.2 system-ui, sans-serif;
}

.nav {
  display: flex;
  flex-wrap: wrap;
  gap: 1.2em;
}

.link {
  color: inherit;
  /* TODO: remove the default underline and draw your own line */
}

/* TODO: the hover and focus state */
`,
      js: `// No JavaScript needed for this one.
`,
    },
    solution: {
      html: `<nav class="nav">
  <a href="#" class="link">Work</a>
  <a href="#" class="link">Studio</a>
  <a href="#" class="link">Journal</a>
  <a href="#" class="link">Contact</a>
</nav>`,
      css: `body {
  margin: 0;
  min-height: 100vh;
  display: grid;
  place-items: center;
  background: #f1efe8;
  color: #1b1a2e;
  font: 600 clamp(1.5rem, 4vw, 2.5rem) / 1.2 system-ui, sans-serif;
}

.nav {
  display: flex;
  flex-wrap: wrap;
  gap: 1.2em;
}

.link {
  color: inherit;
  text-decoration: none;
  padding-bottom: 0.15em;
  /* A one-colour gradient is a cheap, crisp line */
  background: linear-gradient(currentColor 0 0) no-repeat right bottom / 0% 3px;
  transition: background-size 0.5s cubic-bezier(0.7, 0, 0.2, 1);
}

.link:hover,
.link:focus-visible {
  background-size: 100% 3px;
  /* Anchoring left while growing, right while shrinking, makes it travel */
  background-position: left bottom;
}

.link:focus-visible {
  outline: none;
}
`,
      js: `// No JavaScript needed for this one.
`,
    },
    checks: [
      { label: 'The browser underline is gone', run: (c) => c.cs(c.$('.link'), 'text-decoration-line') === 'none' },
      {
        label: 'Links have a transition',
        run: (c) => c.cs(c.$('.link'), 'transition-duration').split(',').some((d) => parseFloat(d) > 0),
      },
      {
        label: 'A :hover rule changes the line’s size or scale',
        run: (c) =>
          c.hasRule(/:hover/, 'background-size') ||
          c.hasRule(/:hover/, 'transform') ||
          c.hasRule(/:hover/, 'scale'),
      },
      { label: 'Keyboard focus gets the effect too (:focus-visible)', run: (c) => c.hasRule(/:focus-visible/) },
    ],
    feel: [
      'The line grows from the left edge of the word',
      'On leave, it slides off to the right instead of shrinking back',
      'The easing feels snappy, not linear',
    ],
    hints: [
      'A gradient can be a solid line: `linear-gradient(currentColor 0 0)`. Give it `no-repeat` and a size of `0% 3px`.',
      'Transition `background-size`. On hover, set it to `100% 3px`.',
      'The direction trick: rest at `background-position: right bottom`, hover at `left bottom`. The anchor flips the moment the state changes.',
    ],
    stretch: [
      'Rebuild it with a `::after` pseudo-element, `transform: scaleX()` and a `transform-origin` swap.',
      'Add a second, thinner line that follows 80ms later in an accent colour.',
    ],
    learn: [
      { label: 'MDN: background-size', url: `${MDN}/CSS/background-size` },
      { label: 'MDN: transition-timing-function', url: `${MDN}/CSS/transition-timing-function` },
      { label: 'MDN: :focus-visible', url: `${MDN}/CSS/:focus-visible` },
    ],
  },
  {
    id: 'shimmer-type',
    belt: 'white',
    title: 'Shimmer Type',
    tagline: 'Gradient text with a band of light sweeping across it.',
    tracks: ['css'],
    minutes: 15,
    seenOn: 'Product launch heroes and “new” badges. A soft highlight glides over metallic lettering on a loop.',
    brief: [
      'Fill the headline with a gradient instead of a flat colour, then move that gradient so a bright band passes over the letters again and again.',
      'The text must stay real, selectable text. Paint the gradient into the glyphs with `background-clip`.',
    ],
    concepts: ['background-clip: text', 'linear-gradient', '@keyframes', 'background-position'],
    starter: {
      html: `<main class="stage">
  <p class="eyebrow">Introducing</p>
  <h1 class="shine">Chrome Mode</h1>
</main>`,
      css: `body {
  margin: 0;
  min-height: 100vh;
  display: grid;
  place-items: center;
  background: #0d0d14;
  font-family: system-ui, sans-serif;
}

.stage {
  text-align: center;
}

.eyebrow {
  color: #8a8fa8;
  letter-spacing: 0.3em;
  text-transform: uppercase;
  font-size: 0.8rem;
}

.shine {
  margin: 0;
  font-size: clamp(3rem, 12vw, 8rem);
  font-weight: 800;
  letter-spacing: -0.04em;
  color: #8a8fa8;
  /* TODO: gradient fill + sweep animation */
}
`,
      js: `// No JavaScript needed for this one.
`,
    },
    solution: {
      html: `<main class="stage">
  <p class="eyebrow">Introducing</p>
  <h1 class="shine">Chrome Mode</h1>
</main>`,
      css: `body {
  margin: 0;
  min-height: 100vh;
  display: grid;
  place-items: center;
  background: #0d0d14;
  font-family: system-ui, sans-serif;
}

.stage {
  text-align: center;
}

.eyebrow {
  color: #8a8fa8;
  letter-spacing: 0.3em;
  text-transform: uppercase;
  font-size: 0.8rem;
}

.shine {
  margin: 0;
  font-size: clamp(3rem, 12vw, 8rem);
  font-weight: 800;
  letter-spacing: -0.04em;
  background: linear-gradient(110deg, #6b7090 30%, #ffffff 46%, #c9f1ff 50%, #6b7090 66%) 0 0 / 250% 100%;
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  animation: sweep 3s cubic-bezier(0.6, 0, 0.4, 1) infinite;
}

@keyframes sweep {
  from { background-position: 100% 0; }
  to { background-position: -50% 0; }
}

@media (prefers-reduced-motion: reduce) {
  .shine { animation: none; }
}
`,
      js: `// No JavaScript needed for this one.
`,
    },
    checks: [
      { label: 'The headline is filled with a gradient', run: (c) => c.cs(c.$('.shine'), 'background-image').includes('gradient') },
      {
        label: 'The gradient is clipped to the text',
        run: (c) =>
          c.cs(c.$('.shine'), 'background-clip') === 'text' || c.cs(c.$('.shine'), '-webkit-background-clip') === 'text',
      },
      {
        label: 'The text colour is transparent so the gradient shows',
        run: (c) =>
          c.cs(c.$('.shine'), 'color') === 'rgba(0, 0, 0, 0)' ||
          c.cs(c.$('.shine'), '-webkit-text-fill-color') === 'rgba(0, 0, 0, 0)',
      },
      { label: 'The headline runs a keyframe animation', run: (c) => running(c.$('.shine')) },
    ],
    feel: [
      'A clear band of light travels across the letters',
      'The loop has a pause or ease, so it doesn’t feel like a conveyor belt',
      'You can still select the text',
    ],
    hints: [
      'Make the background wider than the element, for example `background-size: 250% 100%`, so there is room to slide it.',
      'Clip it to the glyphs with `background-clip: text` (add the `-webkit-` version too) and set `color: transparent`.',
      'Animate `background-position` from `100% 0` to `-50% 0` in a `@keyframes` block.',
    ],
    stretch: [
      'Make the sweep follow the pointer instead, with a CSS variable you set from JavaScript.',
      'Turn the animation off inside `@media (prefers-reduced-motion: reduce)`.',
    ],
    learn: [
      { label: 'MDN: background-clip', url: `${MDN}/CSS/background-clip` },
      { label: 'MDN: Using CSS animations', url: `${MDN}/CSS/CSS_animations/Using_CSS_animations` },
    ],
  },
  {
    id: 'letter-cascade',
    belt: 'white',
    title: 'Letter Cascade',
    tagline: 'Each letter rises out of a mask, one after another.',
    tracks: ['css'],
    minutes: 20,
    seenOn: 'Almost every Awwwards-style hero. Split text, a hidden overflow mask and a tight stagger make headlines feel alive on load.',
    brief: [
      'The headline is already split into letters. Each `.char` carries its index as a CSS variable, `--i`.',
      'Make every letter slide up from below its word’s baseline, hidden until it rises. Delay each letter by its index so they cascade.',
      'People who ask for reduced motion should simply see the text.',
    ],
    concepts: ['custom properties', 'calc()', 'animation-delay', 'overflow: clip', 'prefers-reduced-motion'],
    starter: {
      html: `<h1 class="title" aria-label="Motion matters">
  <span class="word" aria-hidden="true">
    <span class="char" style="--i:0">M</span><span class="char" style="--i:1">o</span><span class="char" style="--i:2">t</span><span class="char" style="--i:3">i</span><span class="char" style="--i:4">o</span><span class="char" style="--i:5">n</span>
  </span>
  <span class="word" aria-hidden="true">
    <span class="char" style="--i:6">m</span><span class="char" style="--i:7">a</span><span class="char" style="--i:8">t</span><span class="char" style="--i:9">t</span><span class="char" style="--i:10">e</span><span class="char" style="--i:11">r</span><span class="char" style="--i:12">s</span>
  </span>
</h1>`,
      css: `body {
  margin: 0;
  min-height: 100vh;
  display: grid;
  place-items: center;
  background: #ff5a3c;
  color: #1a0d0a;
  font-family: Georgia, 'Times New Roman', serif;
}

.title {
  margin: 0;
  font-size: clamp(3rem, 13vw, 9rem);
  line-height: 0.95;
  font-weight: 400;
  font-style: italic;
  text-align: center;
}

.word {
  display: inline-block;
  /* TODO: hide what's outside the word */
}

.char {
  display: inline-block;
  /* TODO: start below, rise, stagger with var(--i) */
}
`,
      js: `// No JavaScript needed. Press Re-run in the preview to replay.
`,
    },
    solution: {
      html: `<h1 class="title" aria-label="Motion matters">
  <span class="word" aria-hidden="true">
    <span class="char" style="--i:0">M</span><span class="char" style="--i:1">o</span><span class="char" style="--i:2">t</span><span class="char" style="--i:3">i</span><span class="char" style="--i:4">o</span><span class="char" style="--i:5">n</span>
  </span>
  <span class="word" aria-hidden="true">
    <span class="char" style="--i:6">m</span><span class="char" style="--i:7">a</span><span class="char" style="--i:8">t</span><span class="char" style="--i:9">t</span><span class="char" style="--i:10">e</span><span class="char" style="--i:11">r</span><span class="char" style="--i:12">s</span>
  </span>
</h1>`,
      css: `body {
  margin: 0;
  min-height: 100vh;
  display: grid;
  place-items: center;
  background: #ff5a3c;
  color: #1a0d0a;
  font-family: Georgia, 'Times New Roman', serif;
}

.title {
  margin: 0;
  font-size: clamp(3rem, 13vw, 9rem);
  line-height: 0.95;
  font-weight: 400;
  font-style: italic;
  text-align: center;
}

.word {
  display: inline-block;
  overflow: clip;
  /* a little room so italic tails aren't cut */
  padding: 0 0.08em 0.05em;
  vertical-align: top;
}

.char {
  display: inline-block;
  transform: translateY(110%) rotate(8deg);
  animation: rise 1s cubic-bezier(0.2, 0.9, 0.1, 1) forwards;
  animation-delay: calc(var(--i) * 45ms + 200ms);
}

@keyframes rise {
  to { transform: translateY(0) rotate(0); }
}

@media (prefers-reduced-motion: reduce) {
  .char { animation: none; transform: none; }
}
`,
      js: `// No JavaScript needed. Press Re-run in the preview to replay.
`,
    },
    checks: [
      {
        label: 'Each word clips its overflow',
        run: (c) => c.$$('.word').every((w) => /hidden|clip/.test(c.cs(w, 'overflow-y') + c.cs(w, 'overflow'))),
      },
      { label: 'Every letter is animated', run: (c) => c.$$('.char').every((ch) => ch.getAnimations().length > 0) },
      {
        label: 'Letters are staggered with different delays',
        run: (c) => new Set(c.$$('.char').map((ch) => c.cs(ch, 'animation-delay'))).size >= 6,
      },
      cssHas('The keyframes move letters with a transform', /@keyframes[\s\S]*?(transform|translate)/),
      reducedMotion,
    ],
    feel: [
      'No letter is visible before it rises',
      'The cascade reads left to right, quick but not frantic',
      'Letters settle softly at the end (an ease-out curve)',
    ],
    hints: [
      'Give `.word` `overflow: clip` (or `hidden`). Anything that moves below it disappears.',
      'Start each `.char` at `transform: translateY(110%)` and animate to `translateY(0)` with `animation-fill-mode: forwards`.',
      'Stagger with `animation-delay: calc(var(--i) * 45ms)`.',
    ],
    stretch: [
      'Add a slight rotation that straightens as each letter lands.',
      'Replay the cascade on hover using only CSS.',
    ],
    learn: [
      { label: 'MDN: Using CSS custom properties', url: `${MDN}/CSS/Using_CSS_custom_properties` },
      { label: 'MDN: prefers-reduced-motion', url: `${MDN}/CSS/@media/prefers-reduced-motion` },
    ],
  },
  {
    id: 'endless-marquee',
    belt: 'white',
    title: 'Endless Marquee',
    tagline: 'A seamless ticker that loops forever and pauses on hover.',
    tracks: ['css'],
    minutes: 20,
    seenOn: 'Client logo strips, agency footers and fashion sites. Big type scrolling sideways without a visible seam.',
    brief: [
      'The track holds the same list twice. Slide the whole track left by exactly half its width, then let the loop restart. Done right, the jump is invisible.',
      'Fade the edges so items don’t get chopped by a hard border, and pause the motion while the pointer is over the strip.',
    ],
    concepts: ['width: max-content', 'translateX(-50%)', 'mask-image', 'animation-play-state'],
    starter: {
      html: `<section class="marquee" aria-label="Clients">
  <div class="track">
    <ul class="group">
      <li>Northwind</li><li>✺</li><li>Halcyon</li><li>✺</li><li>Paper Moon</li><li>✺</li><li>Volt</li><li>✺</li>
    </ul>
    <ul class="group" aria-hidden="true">
      <li>Northwind</li><li>✺</li><li>Halcyon</li><li>✺</li><li>Paper Moon</li><li>✺</li><li>Volt</li><li>✺</li>
    </ul>
  </div>
</section>`,
      css: `body {
  margin: 0;
  min-height: 100vh;
  display: grid;
  align-content: center;
  background: #e9ff70;
  color: #151515;
  font: 800 clamp(2.5rem, 9vw, 6rem) / 1 system-ui, sans-serif;
  text-transform: uppercase;
  letter-spacing: -0.03em;
}

.marquee {
  border-block: 3px solid currentColor;
  padding-block: 0.3em;
  /* TODO: hide overflow, fade edges */
}

.track {
  display: flex;
  /* TODO: size to content and animate */
}

.group {
  display: flex;
  margin: 0;
  padding: 0;
  list-style: none;
}

.group li {
  padding-inline: 0.4em;
  white-space: nowrap;
}
`,
      js: `// No JavaScript needed for this one.
`,
    },
    solution: {
      html: `<section class="marquee" aria-label="Clients">
  <div class="track">
    <ul class="group">
      <li>Northwind</li><li>✺</li><li>Halcyon</li><li>✺</li><li>Paper Moon</li><li>✺</li><li>Volt</li><li>✺</li>
    </ul>
    <ul class="group" aria-hidden="true">
      <li>Northwind</li><li>✺</li><li>Halcyon</li><li>✺</li><li>Paper Moon</li><li>✺</li><li>Volt</li><li>✺</li>
    </ul>
  </div>
</section>`,
      css: `body {
  margin: 0;
  min-height: 100vh;
  display: grid;
  align-content: center;
  background: #e9ff70;
  color: #151515;
  font: 800 clamp(2.5rem, 9vw, 6rem) / 1 system-ui, sans-serif;
  text-transform: uppercase;
  letter-spacing: -0.03em;
}

.marquee {
  border-block: 3px solid currentColor;
  padding-block: 0.3em;
  overflow: hidden;
  mask-image: linear-gradient(90deg, transparent, #000 12%, #000 88%, transparent);
}

.track {
  display: flex;
  width: max-content;
  animation: marquee 16s linear infinite;
}

.marquee:hover .track {
  animation-play-state: paused;
}

.group {
  display: flex;
  margin: 0;
  padding: 0;
  list-style: none;
}

.group li {
  padding-inline: 0.4em;
  white-space: nowrap;
}

@keyframes marquee {
  to { transform: translateX(-50%); }
}

@media (prefers-reduced-motion: reduce) {
  .track { animation-play-state: paused; }
}
`,
      js: `// No JavaScript needed for this one.
`,
    },
    checks: [
      { label: 'The strip hides its overflow', run: (c) => /hidden|clip/.test(c.cs(c.$('.marquee'), 'overflow-x')) },
      { label: 'The track is animating', run: (c) => running(c.$('.track')) },
      cssHas('The loop moves exactly half the track (-50%)', /translateX?\(\s*-50%|translate\s*:\s*-50%/),
      { label: 'Hovering pauses it', run: (c) => c.hasRule(/:hover/, 'animation-play-state') },
      {
        label: 'The edges fade with a mask',
        run: (c) => {
          const m = c.$('.marquee')
          return c.cs(m, 'mask-image') !== 'none' && c.cs(m, 'mask-image') !== '' || (c.cs(m, '-webkit-mask-image') || 'none') !== 'none'
        },
      },
    ],
    feel: [
      'You can’t spot where the loop restarts',
      'The speed is calm enough to read the names',
      'Items fade in and out at the edges instead of being cut',
    ],
    hints: [
      'The track must be as wide as its content: `width: max-content`. Then `-50%` equals exactly one copy of the list.',
      'Use padding on the items instead of `gap` on the track. A gap between the two copies would add an extra half-gap and cause a jump.',
      'For the fade, `mask-image: linear-gradient(90deg, transparent, #000 12%, #000 88%, transparent)`.',
    ],
    stretch: [
      'Add a second row running the other way at a different speed.',
      'Skew or rotate the whole strip a few degrees for an editorial look.',
    ],
    learn: [
      { label: 'MDN: mask-image', url: `${MDN}/CSS/mask-image` },
      { label: 'MDN: animation-play-state', url: `${MDN}/CSS/animation-play-state` },
    ],
  },
  {
    id: 'aurora-grain',
    belt: 'white',
    title: 'Aurora Grain',
    tagline: 'Drifting colour blobs under a layer of film grain.',
    tracks: ['css', 'svg'],
    minutes: 25,
    seenOn: 'The soft gradient-mesh backgrounds of SaaS and crypto launches, made tactile with a noise overlay.',
    brief: [
      'Three plain circles become an aurora: blur them heavily, blend them, and let each drift on its own slow loop.',
      'Then lay a grain texture over everything. You can make noise without an image file: an SVG `feTurbulence` filter inside a data URI.',
      'The grain must not block clicks, and the headline stays crisp on top.',
    ],
    concepts: ['filter: blur()', 'mix-blend-mode', 'feTurbulence', 'data URIs', 'pointer-events'],
    starter: {
      html: `<main class="hero">
  <div class="blob b1"></div>
  <div class="blob b2"></div>
  <div class="blob b3"></div>
  <div class="grain"></div>
  <h1>Quiet noise</h1>
</main>`,
      css: `body {
  margin: 0;
  background: #0c0a1d;
}

.hero {
  position: relative;
  min-height: 100vh;
  overflow: hidden;
  display: grid;
  place-items: center;
}

h1 {
  position: relative;
  z-index: 2;
  margin: 0;
  color: #fff;
  font: 300 clamp(3rem, 10vw, 7rem) / 1 Georgia, serif;
  letter-spacing: -0.03em;
}

.blob {
  position: absolute;
  width: 45vmax;
  aspect-ratio: 1;
  border-radius: 50%;
  /* TODO: blur, blend, drift */
}

.b1 { background: #ff4fa3; top: -15%; left: -10%; }
.b2 { background: #3d5afe; bottom: -25%; right: -10%; }
.b3 { background: #ffb13d; top: 30%; left: 30%; width: 30vmax; }

.grain {
  position: absolute;
  inset: 0;
  z-index: 1;
  /* TODO: noise texture that doesn't block the pointer */
}
`,
      js: `// No JavaScript needed for this one.
`,
    },
    solution: {
      html: `<main class="hero">
  <div class="blob b1"></div>
  <div class="blob b2"></div>
  <div class="blob b3"></div>
  <div class="grain"></div>
  <h1>Quiet noise</h1>
</main>`,
      css: `body {
  margin: 0;
  background: #0c0a1d;
}

.hero {
  position: relative;
  min-height: 100vh;
  overflow: hidden;
  display: grid;
  place-items: center;
  isolation: isolate;
}

h1 {
  position: relative;
  z-index: 2;
  margin: 0;
  color: #fff;
  font: 300 clamp(3rem, 10vw, 7rem) / 1 Georgia, serif;
  letter-spacing: -0.03em;
}

.blob {
  position: absolute;
  width: 45vmax;
  aspect-ratio: 1;
  border-radius: 50%;
  filter: blur(70px);
  opacity: 0.85;
  mix-blend-mode: screen;
  animation: drift 14s ease-in-out infinite alternate;
}

.b1 { background: #ff4fa3; top: -15%; left: -10%; }
.b2 { background: #3d5afe; bottom: -25%; right: -10%; animation-duration: 18s; animation-delay: -6s; }
.b3 { background: #ffb13d; top: 30%; left: 30%; width: 30vmax; animation-duration: 11s; animation-direction: alternate-reverse; }

@keyframes drift {
  to { transform: translate(12vmax, 8vmax) scale(1.25) rotate(50deg); }
}

.grain {
  position: absolute;
  inset: -100%;
  z-index: 1;
  pointer-events: none;
  opacity: 0.22;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='220' height='220'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
  animation: grain 0.8s steps(5) infinite;
}

@keyframes grain {
  0% { transform: translate(0, 0); }
  25% { transform: translate(-5%, 3%); }
  50% { transform: translate(4%, -6%); }
  75% { transform: translate(-3%, 5%); }
  100% { transform: translate(2%, -2%); }
}

@media (prefers-reduced-motion: reduce) {
  .blob, .grain { animation: none; }
}
`,
      js: `// No JavaScript needed for this one.
`,
    },
    checks: [
      { label: 'Blobs are blurred', run: (c) => c.$$('.blob').every((b) => c.cs(b, 'filter').includes('blur')) },
      { label: 'Every blob drifts on an animation', run: (c) => c.$$('.blob').every(running) },
      {
        label: 'Blobs don’t move in lockstep (different durations or delays)',
        run: (c) =>
          new Set(c.$$('.blob').map((b) => c.cs(b, 'animation-duration') + c.cs(b, 'animation-delay') + c.cs(b, 'animation-direction')))
            .size >= 2,
      },
      { label: 'Grain is made with feTurbulence', run: (c) => /feTurbulence/i.test(c.css + c.html) },
      { label: 'Grain lets clicks pass through', run: (c) => c.cs(c.$('.grain'), 'pointer-events') === 'none' },
    ],
    feel: [
      'Colours melt into each other with no hard edges',
      'The motion is slow and ambient, never busy',
      'The grain is subtle: you notice it up close, not from across the room',
    ],
    hints: [
      'Big blur values work here: `filter: blur(70px)`. Add `mix-blend-mode: screen` so overlaps glow.',
      'Give each blob its own `animation-duration` or a negative `animation-delay` so they never sync.',
      'Noise as a data URI: an `<svg>` with `<filter><feTurbulence type="fractalNoise" baseFrequency=".8"/></filter>` and a `<rect>` that uses it. Encode `<` as `%3C`, `>` as `%3E` and `#` as `%23`.',
    ],
    stretch: [
      'Make the grain flicker with a `steps()` animation that jumps its position.',
      'Let the blobs follow the pointer slightly with a CSS variable.',
    ],
    learn: [
      { label: 'MDN: <feTurbulence>', url: `${MDN}/SVG/Element/feTurbulence` },
      { label: 'MDN: mix-blend-mode', url: `${MDN}/CSS/mix-blend-mode` },
      { label: 'MDN: pointer-events', url: `${MDN}/CSS/pointer-events` },
    ],
  },
]
