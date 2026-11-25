/* Build Lab samples: look at a target design, then code it. Each check gets helpers x = { d, w, q, qa, r, cs, near }. */
(function () {
  const SEM_CSS = `* { box-sizing: border-box; }
body { margin: 0; font-family: system-ui, -apple-system, "Segoe UI", sans-serif; color: #2b2b2b; background: #fdfaf6; line-height: 1.6; }
.top { display: flex; flex-wrap: wrap; gap: 12px; justify-content: space-between; align-items: center; padding: 16px 24px; background: #2f6f4f; color: #fff; }
.logo { font-weight: 700; font-size: 20px; color: #fff; text-decoration: none; }
.menu { display: flex; gap: 16px; }
.menu a, .menu div { color: #fff; text-decoration: underline; cursor: pointer; }
.layout { display: grid; grid-template-columns: 1fr 240px; gap: 24px; max-width: 900px; margin: 24px auto; padding: 0 24px; }
@media (max-width: 640px) { .layout { grid-template-columns: 1fr; } }
.post > * { margin: 0; }
.post > * + * { margin-top: 12px; }
.post-title { font-size: 32px; font-weight: 800; line-height: 1.2; }
.post .date { display: block; margin-top: 4px; color: #777; font-size: 14px; }
.side { background: #fff; border: 1px solid #e5ded3; border-radius: 12px; padding: 16px; height: fit-content; }
.side > * { margin: 0; }
.side-title { font-weight: 700; font-size: 16px; }
.bottom { text-align: center; padding: 24px; color: #777; font-size: 14px; border-top: 1px solid #e5ded3; }
`;
  const SEM_START = `<div class="top">
  <div class="logo">Mai's Studio</div>
  <div class="menu">
    <div onclick="location.href='/'">Home</div>
    <div onclick="location.href='/work'">Work</div>
    <div onclick="location.href='/blog'">Blog</div>
  </div>
</div>
<div class="layout">
  <div class="content">
    <div class="post">
      <div class="post-title">My first shader</div>
      <div class="date">Nov 2026</div>
      <div>Today I made pixels dance with a tiny GPU program. It runs once for every pixel, all at the same time.</div>
      <div>Next week I'll make it react to the mouse.</div>
    </div>
  </div>
  <div class="side">
    <div class="side-title">About me</div>
    <div>I make shaders and cute robots.</div>
  </div>
</div>
<div class="bottom">© 2026 Mai · Contact</div>
`;
  const SEM_SOLUTION = `<header class="top">
  <a class="logo" href="/">Mai's Studio</a>
  <nav class="menu" aria-label="Main">
    <a href="/">Home</a>
    <a href="/work">Work</a>
    <a href="/blog">Blog</a>
  </nav>
</header>
<div class="layout">
  <main class="content">
    <article class="post">
      <h1 class="post-title">My first shader</h1>
      <time class="date" datetime="2026-11">Nov 2026</time>
      <p>Today I made pixels dance with a tiny GPU program. It runs once for every pixel, all at the same time.</p>
      <p>Next week I'll make it react to the mouse.</p>
    </article>
  </main>
  <aside class="side">
    <h2 class="side-title">About me</h2>
    <p>I make shaders and cute robots.</p>
  </aside>
</div>
<footer class="bottom">© 2026 Mai · Contact</footer>
`;

  const RECIPE_CSS = `* { box-sizing: border-box; }
body { margin: 0; font-family: Georgia, "Times New Roman", serif; color: #3a2e22; background: #fbf7ef; line-height: 1.6; }
header { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 12px; padding: 16px 24px; border-bottom: 2px solid #3a2e22; }
header > a { font: 700 20px system-ui, sans-serif; color: #3a2e22; text-decoration: none; }
nav ul { list-style: none; display: flex; gap: 16px; margin: 0; padding: 0; font-family: system-ui, sans-serif; }
nav a { color: #5f7d2e; }
main { max-width: 760px; margin: 0 auto; padding: 24px; display: grid; grid-template-columns: 1fr 220px; gap: 24px; }
@media (max-width: 640px) { main { grid-template-columns: 1fr; } }
article h1 { font-size: 36px; line-height: 1.15; margin: 0 0 8px; }
article > p { margin: 0; font: 14px system-ui, sans-serif; color: #7a6a58; }
article h2 { font: 700 20px system-ui, sans-serif; margin: 24px 0 8px; }
figure { margin: 16px 0 0; }
.dish { height: 160px; border-radius: 16px; background: linear-gradient(135deg, #b8d68a, #6b9a3e); display: grid; place-items: center; font-size: 72px; }
figcaption { font-size: 14px; color: #7a6a58; margin-top: 6px; }
article ul, article ol { padding-left: 22px; margin: 0; }
li + li { margin-top: 4px; }
aside { background: #fff; border: 1px solid #e6dccb; border-radius: 12px; padding: 16px; height: fit-content; font-size: 15px; }
aside h2 { font: 700 16px system-ui, sans-serif; margin: 0 0 8px; }
aside p { margin: 0; }
footer { text-align: center; padding: 24px; font: 14px system-ui, sans-serif; color: #7a6a58; border-top: 1px solid #e6dccb; }
`;
  const RECIPE_START = `<!--
  The CSS is ready: it styles semantic elements (header, nav, main,
  article, h1, h2, ul, ol, figure, aside, footer). Write the right
  markup and the page will look like the target.

  All the words you need:

  Site name (a link to "/"): 🍵 Matcha Kitchen
  Menu links: Recipes (/recipes), About (/about)

  Title: Fluffy Matcha Pancakes
  Info line: Prep 10 min · Cook 15 min · Serves 2
  Picture: a box with class="dish" showing 🥞
           described as "A stack of green pancakes"
  Caption: Soft, green and not too sweet.

  Ingredients: 1 cup flour · 1 tbsp matcha powder · 1 egg ·
               3/4 cup milk · 1 tbsp honey
  Steps: 1. Whisk the flour and matcha.
         2. Beat in the egg, milk and honey.
         3. Cook spoonfuls in a warm pan, 2 minutes per side.
         4. Serve with fruit.

  Side box title: Tip
  Side box text: Sift the matcha first so there are no green lumps.

  Footer: © 2026 Matcha Kitchen
-->

`;
  const RECIPE_SOLUTION = `<header>
  <a href="/">🍵 Matcha Kitchen</a>
  <nav aria-label="Main">
    <ul>
      <li><a href="/recipes">Recipes</a></li>
      <li><a href="/about">About</a></li>
    </ul>
  </nav>
</header>
<main>
  <article>
    <h1>Fluffy Matcha Pancakes</h1>
    <p>Prep <time datetime="PT10M">10 min</time> · Cook <time datetime="PT15M">15 min</time> · Serves 2</p>
    <figure>
      <div class="dish" role="img" aria-label="A stack of green pancakes">🥞</div>
      <figcaption>Soft, green and not too sweet.</figcaption>
    </figure>
    <h2>Ingredients</h2>
    <ul>
      <li>1 cup flour</li>
      <li>1 tbsp matcha powder</li>
      <li>1 egg</li>
      <li>3/4 cup milk</li>
      <li>1 tbsp honey</li>
    </ul>
    <h2>Steps</h2>
    <ol>
      <li>Whisk the flour and matcha.</li>
      <li>Beat in the egg, milk and honey.</li>
      <li>Cook spoonfuls in a warm pan, 2 minutes per side.</li>
      <li>Serve with fruit.</li>
    </ol>
  </article>
  <aside>
    <h2>Tip</h2>
    <p>Sift the matcha first so there are no green lumps.</p>
  </aside>
</main>
<footer>© 2026 Matcha Kitchen</footer>
`;

  const PROFILE_HTML = `<section class="card">
  <h2 class="card-title">Mai Tran</h2>
  <p class="card-sub">Creative developer · Hanoi</p>
  <div class="row">
    <div class="col"><b>24</b><span>Projects</span></div>
    <div class="col"><b>1.2k</b><span>Followers</span></div>
  </div>
</section>
`;
  const PROFILE_START_CSS = `body { margin: 0; padding: 32px 16px; font-family: system-ui, sans-serif; background: #f3efe6; color: #2b2b2b; }

.card { max-width: 420px; margin: 0 auto; background: #2f6f4f; color: #fff; border-radius: 16px; }
.card-title { margin: 24px 24px 4px; font-size: 24px; }
.card-sub { margin: 0 24px 16px; opacity: .85; }

.row::after { content: ""; display: block; clear: both; }
.col { float: left; width: 50%; padding: 16px 24px; border-top: 1px solid rgba(255, 255, 255, .3); }
.col + .col { border-left: 1px solid rgba(255, 255, 255, .3); }
.col b { display: block; font-size: 22px; }
.col span { font-size: 13px; opacity: .85; }
`;
  const PROFILE_SOLUTION_CSS = `*, *::before, *::after { box-sizing: border-box; }

body { margin: 0; padding: 32px 16px; font-family: system-ui, sans-serif; background: #f3efe6; color: #2b2b2b; }

.card { max-width: 420px; margin: 0 auto; padding-top: 24px; background: #2f6f4f; color: #fff; border-radius: 16px; }
.card-title { margin: 0 24px 4px; font-size: 24px; }
.card-sub { margin: 0 24px 16px; opacity: .85; }

.row::after { content: ""; display: block; clear: both; }
.col { float: left; width: 50%; padding: 16px 24px; border-top: 1px solid rgba(255, 255, 255, .3); }
.col + .col { border-left: 1px solid rgba(255, 255, 255, .3); }
.col b { display: block; font-size: 22px; }
.col span { font-size: 13px; opacity: .85; }
`;

  const PRICE_HTML = `<div class="plan">
  <p class="plan-name">Creator</p>
  <p class="price"><b>$12</b> / month</p>
  <ul class="features">
    <li>Unlimited sketches</li>
    <li>Export to SVG and PNG</li>
    <li>AI palette ideas</li>
  </ul>
  <a class="cta" href="#buy">Start creating</a>
</div>
`;
  const PRICE_BASE = `body { margin: 0; padding: 40px 16px; font-family: system-ui, sans-serif; background: #eef3ea; color: #23301f; line-height: 1.5; }
.plan-name { margin: 0; font-size: 14px; font-weight: 700; letter-spacing: .08em; text-transform: uppercase; color: #5f8c3e; }
.price { margin: 8px 0 0; color: #5b6a55; }
.price b { font-size: 40px; line-height: 1.1; color: #23301f; }
.features li { position: relative; padding-left: 28px; }
.features li::before { content: "✓"; position: absolute; left: 0; color: #5f8c3e; font-weight: 700; }
.cta { background: #5f8c3e; color: #fff; text-align: center; font-weight: 700; text-decoration: none; }
`;
  const PRICE_START_CSS = `/* Base styles: colours and text are done */
${PRICE_BASE}
/* Your job: the box model. Use the specs panel for exact values. */
.plan {

}

.features {

}

.cta {

}
`;
  const PRICE_SOLUTION_CSS = `*, *::before, *::after { box-sizing: border-box; }

${PRICE_BASE}
.plan {
  width: 320px;
  max-width: 100%;
  margin: 0 auto;
  padding: 24px;
  background: #fff;
  border: 1px solid #cfdcc6;
  border-radius: 16px;
}

.features {
  list-style: none;
  margin: 24px 0 0;
  padding: 0;
  display: grid;
  gap: 12px;
}

.cta {
  display: block;
  margin-top: 24px;
  padding: 12px 16px;
  border-radius: 999px;
}
`;

  window.BUILDS = {
    "semantic-html": {
      samples: [
        { id: "fix-blog", level: "starter", title: "Fix Mai's blog",
          brief: "This blog page is \"div soup\": it looks fine, but browsers and screen readers can't tell what anything is. Rewrite the HTML with semantic tags. The CSS uses class names, so keep the classes and the page will still look the same.",
          specs: [["Keep", "every class name (top, logo, menu, layout, post, side, bottom…)"], ["Top area", "<header>, with the logo as a link to \"/\""], ["Menu", "<nav> with real links: Home \"/\", Work \"/work\", Blog \"/blog\""], ["Content", "one <main>, the post as an <article>"], ["Title", "the only <h1> on the page"], ["Date", "<time datetime=\"2026-11\">"], ["Text", "<p> for each paragraph"], ["About box", "<aside> with an <h2> title"], ["Bottom", "<footer>"]],
          html: SEM_START, css: SEM_CSS, solution: { html: SEM_SOLUTION, css: SEM_CSS },
          hints: ["Start from the outside: the top <div class=\"top\"> becomes <header class=\"top\">, and its closing </div> becomes </header>.", "The menu items should be links: <a href=\"/work\">Work</a>. Remove every onclick.", "<div class=\"content\"> holds the main story, so it becomes <main>. The post inside it is an <article>.", "The title is the page's <h1>. Paragraph text goes in <p>. The About box is an <aside>, its title an <h2>."],
          checks: [
            { label: "The top area is a <header>", test: (x) => x.q("header") },
            { label: "The menu is a <nav>", test: (x) => x.q("nav") },
            { label: "Menu items are real links (<a href>)", test: (x) => x.qa("nav a[href]").length >= 3 },
            { label: "No clickable <div>s left (no onclick)", test: (x) => !x.q("[onclick]") },
            { label: "Exactly one <main>", test: (x) => x.qa("main").length === 1 },
            { label: "The post is an <article> inside <main>", test: (x) => x.q("main article") },
            { label: "One <h1>, and it's the post title", test: (x) => x.qa("h1").length === 1 && /shader/i.test(x.q("h1").textContent) },
            { label: "Paragraphs are <p>", test: (x) => x.qa("article p").length >= 2 },
            { label: "The About box is an <aside>", test: (x) => x.q("aside") },
            { label: "The bottom is a <footer>", test: (x) => x.q("footer") },
            { label: "Bonus: the date uses <time datetime>", bonus: true, test: (x) => x.q("time[datetime]") }
          ] },
        { id: "recipe", level: "challenge", title: "Build a recipe page",
          brief: "Build this recipe page from scratch. The CSS is already written and styles semantic elements directly (header, nav, article, aside…), so when your markup is right, your page will match the target. All the words are in the comment at the top of the HTML.",
          specs: [["Header", "site name link + <nav> containing a <ul> of links"], ["Main", "<main> with an <article> and an <aside>"], ["Title", "one <h1>"], ["Sections", "\"Ingredients\" and \"Steps\" as <h2>"], ["Ingredients", "a bulleted list, <ul>"], ["Steps", "a numbered list, <ol>"], ["Picture", "<figure> with <figcaption>; the 🥞 box has class \"dish\", role=\"img\" and an aria-label"], ["Times", "<time datetime=\"PT10M\">10 min</time>"], ["Footer", "<footer>"]],
          html: RECIPE_START, css: RECIPE_CSS, solution: { html: RECIPE_SOLUTION, css: RECIPE_CSS },
          hints: ["Sketch the regions first: <header>, then <main> holding <article> + <aside>, then <footer>.", "The menu is a list of links: <nav><ul><li><a href=\"/recipes\">Recipes</a></li>…</ul></nav>.", "Ingredients have no order, so use <ul>. Steps happen in order, so use <ol>.", "Wrap the picture box and its caption together in <figure>. Give the box role=\"img\" and aria-label=\"A stack of green pancakes\"."],
          checks: [
            { label: "The site name is a link inside <header>", test: (x) => x.q("header a[href]") },
            { label: "The menu is a <nav> with a list of links", test: (x) => x.qa("nav ul li a[href]").length >= 2 },
            { label: "Exactly one <main>", test: (x) => x.qa("main").length === 1 },
            { label: "The recipe is an <article> inside <main>", test: (x) => x.q("main article") },
            { label: "One <h1> for the recipe title", test: (x) => x.qa("h1").length === 1 && /pancake/i.test(x.q("h1").textContent) },
            { label: "Section titles are <h2>", test: (x) => x.qa("article h2").length >= 2 },
            { label: "Ingredients are a bulleted list (<ul>, 5 items)", test: (x) => [...x.qa("article ul")].some((u) => u.querySelectorAll("li").length >= 5) },
            { label: "Steps are a numbered list (<ol>, 4 items)", test: (x) => [...x.qa("article ol")].some((u) => u.querySelectorAll("li").length >= 4) },
            { label: "The tip is in an <aside>", test: (x) => x.q("aside") && /sift/i.test(x.q("aside").textContent) },
            { label: "The page ends with a <footer>", test: (x) => x.q("footer") },
            { label: "Bonus: picture in <figure> with <figcaption>", bonus: true, test: (x) => x.q("figure figcaption") },
            { label: "Bonus: times use <time datetime>", bonus: true, test: (x) => x.qa("time[datetime]").length >= 2 }
          ] }
      ],
      own: { brief: "Design and build your own page: a portfolio home, a blog post, a shop page, anything. Write your own HTML and CSS. The checks only look at your structure, so the look is completely up to you.",
        html: "<!-- Your page here -->\n", css: "/* Your styles here */\n* { box-sizing: border-box; }\nbody { margin: 0; font-family: system-ui, sans-serif; }\n",
        checks: [
          { label: "Has a <header>", test: (x) => x.q("header") },
          { label: "Has a <nav> with real links", test: (x) => x.qa("nav a[href]").length >= 2 },
          { label: "Exactly one <main>", test: (x) => x.qa("main").length === 1 },
          { label: "Exactly one <h1>", test: (x) => x.qa("h1").length === 1 },
          { label: "Has a <footer>", test: (x) => x.q("footer") },
          { label: "No clickable <div>s (no onclick)", test: (x) => !x.q("[onclick]") },
          { label: "Every image has alt text", test: (x) => [...x.qa("img")].every((i) => i.hasAttribute("alt")) }
        ] }
    },
    "visual-hierarchy": (() => {
      const cv = document.createElement("canvas").getContext("2d", { willReadFrequently: true }); const rgb = (c) => { cv.clearRect(0, 0, 1, 1); cv.fillStyle = "#000"; cv.fillStyle = c; cv.fillRect(0, 0, 1, 1); const d = cv.getImageData(0, 0, 1, 1).data; return [d[0], d[1], d[2]]; }; const lum = (c) => { const m = rgb(c); return (0.2126 * m[0] + 0.7152 * m[1] + 0.0722 * m[2]) / 255; };
      const filled = (x, el) => { const b = x.cs(el).backgroundColor; return b !== "transparent" && !/rgba\(.*,\s*0\)$/.test(b); };
      const HERO_HTML = `<section class="hero">
  <div class="banner" aria-hidden="true"></div>
  <h1>Keep every houseplant alive</h1>
  <p class="sub">Weekly care reminders for 2,000+ plants.</p>
  <div class="actions">
    <a class="btn primary" href="/signup">Start free</a>
    <a class="btn secondary" href="/plans">See plans</a>
    <a class="btn secondary" href="/video">Watch video</a>
  </div>
</section>
`;
      const HERO_START = `* { box-sizing: border-box; }
body { margin: 0; padding: 24px; font-family: system-ui, sans-serif; color: #1f2937; background: #ffffff; }
.hero { max-width: 560px; margin: 0 auto; }
.banner { height: 120px; border-radius: 16px; background: repeating-linear-gradient(45deg, #ff6b9a 0 14px, #ffd23f 14px 28px); }
h1 { font-size: 18px; font-weight: 500; margin: 24px 0 0; }
.sub { font-size: 18px; font-weight: 500; color: #1f2937; margin: 24px 0 0; }
.actions { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 24px; }
.btn { display: inline-flex; align-items: center; padding: 12px 20px; border-radius: 999px; font-weight: 700; text-decoration: none; color: #1f2937; background: #ff8a5b; border: 2px solid #1f2937; }
`;
      const HERO_SOLUTION = `* { box-sizing: border-box; }
body { margin: 0; padding: 24px; font-family: system-ui, sans-serif; color: #1f2937; background: #ffffff; }
.hero { max-width: 560px; margin: 0 auto; }
.banner { height: 120px; border-radius: 16px; background: #e7f3ec; }
h1 { font-size: 40px; font-weight: 800; line-height: 1.1; margin: 24px 0 0; }
.sub { font-size: 18px; font-weight: 400; color: #4b5563; margin: 8px 0 0; }
.actions { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 24px; }
.btn { display: inline-flex; align-items: center; min-height: 48px; padding: 12px 20px; border-radius: 999px; font-weight: 700; text-decoration: none; color: #1f2937; border: 2px solid #1f2937; }
.primary { background: #ff8a5b; }
.secondary { background: transparent; border-color: transparent; text-decoration: underline; }
`;
      const EVENT_HTML = `<article class="event">
  <p class="when">Sat 14 Dec · 7 pm</p>
  <h2 class="title">Lo-fi coding night</h2>
  <p class="place">The Garden Café, District 1</p>
  <p class="price">150.000 ₫</p>
  <a class="buy" href="/tickets">Get tickets</a>
  <a class="share" href="/share">Share with a friend</a>
</article>
`;
      const EVENT_START = `* { box-sizing: border-box; }
body { margin: 0; padding: 24px; font-family: system-ui, sans-serif; color: #1f2937; background: #f3f9ff; }
.event { width: 320px; margin: 0 auto; padding: 24px; background: #ffffff; border: 1px solid #d5e2ef; border-radius: 16px; }
.event > * { margin: 0; }
/* Your hierarchy here: everything is plain 16px text right now. */
`;
      const EVENT_SOLUTION = `* { box-sizing: border-box; }
body { margin: 0; padding: 24px; font-family: system-ui, sans-serif; color: #1f2937; background: #f3f9ff; }
.event { width: 320px; margin: 0 auto; padding: 24px; background: #ffffff; border: 1px solid #d5e2ef; border-radius: 16px; }
.event > * { margin: 0; }
.when { font-size: 13px; font-weight: 700; text-transform: uppercase; letter-spacing: .08em; color: #566a84; }
.title { margin-top: 8px; font-size: 26px; font-weight: 800; line-height: 1.15; }
.place { margin-top: 4px; font-size: 15px; color: #566a84; }
.price { margin-top: 20px; font-size: 32px; font-weight: 800; }
.buy { display: flex; justify-content: center; align-items: center; margin-top: 16px; min-height: 48px; border-radius: 999px; background: #ff8a5b; color: #1f2937; font-weight: 800; text-decoration: none; }
.share { display: block; margin-top: 12px; text-align: center; font-size: 14px; color: #1f2937; }
`;
      return {
        samples: [
          { id: "fix-hero", level: "starter", title: "Fix the PlantPal hero",
            brief: "Everything on this hero shouts at the same volume: the headline is as small as the text, three buttons are equally bright, and a striped banner steals the show. Fix the CSS so the reading order is clear: headline first, then one main button, then everything else. Don't change the HTML.",
            specs: [["Headline", "at least twice the size of the text below it, bold (700 or more)"], ["Text below", "quieter: regular weight and a lighter grey, e.g. #4b5563", "#4b5563"], ["Grouping", "the text sits close under the headline (about 8px)"], ["Primary button", "only \"Start free\" is filled (#ff8a5b), at least 44px tall", "#ff8a5b"], ["Other buttons", "no fill: transparent background, e.g. as underlined text links"], ["Banner", "one calm colour instead of stripes, e.g. #e7f3ec", "#e7f3ec"]],
            html: HERO_HTML, css: HERO_START, solution: { html: HERO_HTML, css: HERO_SOLUTION }, lockHtml: true,
            hints: ["Squint at the preview first: what wins? The stripes. Replace the banner's background with one soft colour.", "Make the headline big and bold: h1 { font-size: 40px; font-weight: 800; }. Make .sub regular weight and grey.", "Give only .primary a background. Add .secondary { background: transparent; border-color: transparent; text-decoration: underline; }.", "Group the text with its headline: .sub { margin-top: 8px; }. Make buttons easy to tap: .btn { min-height: 48px; }."],
            checks: [
              { label: "The headline is at least twice the size of the text", test: (x) => parseFloat(x.cs(x.q("h1")).fontSize) >= 2 * parseFloat(x.cs(x.q(".sub")).fontSize) },
              { label: "The headline is bold (700 or more)", test: (x) => parseInt(x.cs(x.q("h1")).fontWeight, 10) >= 700 },
              { label: "The text below is quieter (lighter colour)", test: (x) => lum(x.cs(x.q(".sub")).color) > lum(x.cs(x.q("h1")).color) + 0.05 },
              { label: "Only one filled button, and it's Start free", test: (x) => { const f = [...x.qa(".btn")].filter((b) => filled(x, b)); return f.length === 1 && f[0].classList.contains("primary"); } },
              { label: "The primary button is easy to tap (44px or taller)", test: (x) => x.r(x.q(".primary")).height >= 44 },
              { label: "The banner is calm: one colour, no stripes", test: (x) => x.cs(x.q(".banner")).backgroundImage === "none" },
              { label: "Bonus: the text sits closer to the headline than to the buttons", bonus: true, test: (x) => (x.r(x.q(".sub")).top - x.r(x.q("h1")).bottom) < (x.r(x.q(".actions")).top - x.r(x.q(".sub")).bottom) }
            ] },
          { id: "event", level: "challenge", title: "Build an event card",
            brief: "The HTML is done and everything is plain 16px text. Write the CSS to give this event card a clear 1-2-3 order: what it is, what it costs, and how to get a ticket. Match the specs, then squint at your card to check it.",
            specs: [["Date line", "13px, bold, UPPERCASE, letter-spacing .08em, colour #566a84", "#566a84"], ["Title", "26px, weight 800, 8px above"], ["Place", "15px, colour #566a84, 4px above", "#566a84"], ["Price", "32px, weight 800, 20px above"], ["Get tickets", "full width, at least 48px tall, filled #ff8a5b, fully rounded, text centred, 16px above", "#ff8a5b"], ["Share", "a quiet text link: 14px, no background, centred, 12px above"]],
            html: EVENT_HTML, css: EVENT_START, solution: { html: EVENT_HTML, css: EVENT_SOLUTION }, lockHtml: true,
            hints: ["Start with the type sizes: .when 13px, .title 26px, .place 15px, .price 32px. Then the weights.", "The date line is an eyebrow label: text-transform: uppercase; letter-spacing: .08em; plus the grey colour.", "Links are inline, so .buy needs display: flex (or block) to become full width; then justify-content and align-items: center.", "Spacing groups things: small gaps inside a group (8px, 4px), bigger gaps between groups (20px before the price)."],
            checks: [
              { label: "The date line is a small uppercase label", test: (x) => { const s = x.cs(x.q(".when")); return x.near(parseFloat(s.fontSize), 13, 0.5) && s.textTransform === "uppercase"; } },
              { label: "The date line is quieter than the title (lighter colour)", test: (x) => lum(x.cs(x.q(".when")).color) > lum(x.cs(x.q(".title")).color) + 0.05 },
              { label: "The title is 26px and weight 800", test: (x) => { const s = x.cs(x.q(".title")); return x.near(parseFloat(s.fontSize), 26, 0.5) && parseInt(s.fontWeight, 10) >= 800; } },
              { label: "The price is 32px and weight 800, the biggest text on the card", test: (x) => { const s = x.cs(x.q(".price")); return x.near(parseFloat(s.fontSize), 32, 0.5) && parseInt(s.fontWeight, 10) >= 800; } },
              { label: "Get tickets is a full-width filled button", test: (x) => { const b = x.q(".buy"); return x.near(x.r(b).width, 270, 2) && filled(x, b); } },
              { label: "Get tickets is easy to tap (44px or taller)", test: (x) => x.r(x.q(".buy")).height >= 44 },
              { label: "Share is a quiet 14px link with no background", test: (x) => { const s = x.q(".share"); return x.near(parseFloat(x.cs(s).fontSize), 14, 0.5) && !filled(x, s); } },
              { label: "Bonus: spacing groups the content (8px above the title, 20px above the price)", bonus: true, test: (x) => x.near(x.r(x.q(".title")).top - x.r(x.q(".when")).bottom, 8, 1.5) && x.near(x.r(x.q(".price")).top - x.r(x.q(".place")).bottom, 20, 1.5) }
            ] }
        ],
        own: { brief: "Design your own screen with a clear 1-2-3 hierarchy: a hero, a product card, a sign-up box, anything. Give your main button class=\"primary\". The checks look at your hierarchy, not your look. Squint at it when you're done.",
          html: "<!-- Your design here. Mark your main button with class=\"primary\" -->\n", css: "/* Your styles here */\n* { box-sizing: border-box; }\nbody { margin: 0; padding: 24px; font-family: system-ui, sans-serif; }\n",
          checks: [
            { label: "Has exactly one <h1>", test: (x) => x.qa("h1").length === 1 },
            { label: "The <h1> is the biggest text on the page", test: (x) => { const h = x.q("h1"); if (!h) return false; const max = Math.max(...[...x.qa("body *")].filter((e) => e.textContent.trim()).map((e) => parseFloat(x.cs(e).fontSize))); return parseFloat(x.cs(h).fontSize) >= max; } },
            { label: "Exactly one main button (class=\"primary\")", test: (x) => x.qa(".primary").length === 1 },
            { label: "The main button is easy to tap (44px or taller)", test: (x) => { const p = x.q(".primary"); return p && x.r(p).height >= 44; } },
            { label: "Uses at least 3 different text sizes", test: (x) => new Set([...x.qa("body *")].filter((e) => e.textContent.trim()).map((e) => x.cs(e).fontSize)).size >= 3 }
          ] }
      };
    })(),
    "ui-contrast": (() => {
      const cv = document.createElement("canvas").getContext("2d", { willReadFrequently: true }); const rgb = (c) => { cv.clearRect(0, 0, 1, 1); cv.fillStyle = "#000"; cv.fillStyle = c; cv.fillRect(0, 0, 1, 1); const d = cv.getImageData(0, 0, 1, 1).data; return [d[0], d[1], d[2]]; };
      const lin = (v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); };
      const L = (c) => { const [r, g, b] = rgb(c); return 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b); };
      const cr = (a, b) => { const x = L(a), y = L(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); };
      const bgOf = (x, el) => { for (let e = el; e; e = e.parentElement) { const b = x.cs(e).backgroundColor; const a = (b.match(/[\d.]+/g) || []); if (b !== "transparent" && !(a.length === 4 && +a[3] === 0)) return b; } return "rgb(255, 255, 255)"; };
      const textOk = (x, el) => { const s = x.cs(el), size = parseFloat(s.fontSize), bold = parseInt(s.fontWeight, 10) >= 700; const need = size >= 24 || (bold && size >= 18.66) ? 3 : 4.5; return cr(s.color, bgOf(x, el)) >= need - 0.01; };
      const FORM_HTML = `<form class="signup">
  <h1>Join Lexigrow</h1>
  <label for="email">Email</label>
  <input id="email" type="email" placeholder="name@example.com">
  <p class="help">We'll only use this to send your weekly review.</p>
  <button type="submit" class="btn">Create account</button>
  <p class="small">Already have an account? <a href="/login">Sign in</a></p>
</form>
`;
      const FORM_START = `* { box-sizing: border-box; }
body { margin: 0; padding: 24px; font-family: system-ui, sans-serif; background: #ffffff; color: #1f2937; }
.signup { max-width: 360px; margin: 0 auto; display: grid; gap: 8px; }
h1 { margin: 0 0 8px; font-size: 28px; }
label { font-weight: 700; }
input { padding: 12px; font: inherit; font-size: 16px; border: 2px solid #e2e8f0; border-radius: 12px; }
input::placeholder { color: #cbd5e0; }
input:focus-visible { outline: 3px solid #bfdbfe; outline-offset: 2px; }
.help { margin: 0; font-size: 14px; color: #a0aec0; }
.btn { margin-top: 8px; min-height: 48px; border: 0; border-radius: 999px; font: inherit; font-weight: 800; background: #ff9f68; color: #ffffff; }
.small { margin: 8px 0 0; font-size: 14px; color: #1f2937; }
a { color: #7fb3ff; }
`;
      const FORM_SOLUTION = FORM_START.replace("#e2e8f0", "#8a94a6").replace("color: #cbd5e0", "color: #6b7280").replace("#bfdbfe", "#2563eb").replace("color: #a0aec0", "color: #4b5563").replace("color: #ffffff; }", "color: #22324a; }").replace("color: #7fb3ff", "color: #1d4ed8");
      const DARK_HTML = `<article class="card">
  <p class="eyebrow">Today</p>
  <h2>3 notes to review</h2>
  <p class="muted">New notes come back tomorrow. Keep your streak going!</p>
  <input aria-label="Quick add a phrase" placeholder="Quick add a phrase…">
  <a class="btn" href="/review">Start review</a>
  <a class="link" href="/notes">See all notes</a>
</article>
`;
      const DARK_START = `* { box-sizing: border-box; }
body { margin: 0; padding: 24px; font-family: system-ui, sans-serif; }
.card { max-width: 340px; margin: 0 auto; padding: 20px; border-radius: 18px; display: grid; gap: 10px; }
.card > * { margin: 0; }
.eyebrow { font-size: 12px; font-weight: 800; text-transform: uppercase; letter-spacing: .08em; }
h2 { font-size: 24px; }
input { padding: 12px; font: inherit; font-size: 16px; border-radius: 12px; border: 2px solid; }
.btn { display: flex; justify-content: center; align-items: center; min-height: 48px; border-radius: 999px; font-weight: 800; text-decoration: none; }
.link { text-align: center; font-size: 14px; }
/* Write the dark theme: body, card, text, muted text, input, button, link. */
`;
      const DARK_SOLUTION = DARK_START.replace("/* Write the dark theme: body, card, text, muted text, input, button, link. */", `body { background: #0f172a; color: #e2e8f0; }
.card { background: #1e293b; border: 1px solid #334155; }
.eyebrow { color: #94a3b8; }
h2 { color: #f8fafc; }
.muted { color: #94a3b8; }
input { background: #0f172a; color: #e2e8f0; border-color: #64748b; }
input::placeholder { color: #94a3b8; }
.btn { background: #ff8a5b; color: #0f172a; }
.link { color: #93c5fd; }`);
      return {
        samples: [
          { id: "fix-form", level: "starter", title: "Fix the sign-up form",
            brief: "This sign-up form looks soft and modern, but almost nothing passes contrast. Fix the colours in the CSS so every text passes 4.5:1 and every border and focus ring passes 3:1. Keep the look light and friendly: change lightness, not style. Don't change the HTML.",
            specs: [["Help text", "4.5:1 or more on white, e.g. #4b5563 (7.6:1)", "#4b5563"], ["Placeholder", "4.5:1 or more, e.g. #6b7280 (4.8:1)", "#6b7280"], ["Input border", "3:1 or more, e.g. #8a94a6 (3.1:1)", "#8a94a6"], ["Focus ring", "3:1 or more, e.g. #2563eb (5.2:1)", "#2563eb"], ["Button text", "4.5:1 on the orange, e.g. dark #22324a (6.4:1)", "#22324a"], ["Link", "4.5:1 or more, e.g. #1d4ed8 (6.7:1)", "#1d4ed8"]],
            html: FORM_HTML, css: FORM_START, solution: { html: FORM_HTML, css: FORM_SOLUTION }, lockHtml: true,
            hints: ["Open the preview in DevTools and click each colour swatch: the colour picker shows the ratio.", "Text needs 4.5:1. Help text and placeholder: pick a darker grey like #4b5563 and #6b7280.", "Borders and focus rings need only 3:1. #8a94a6 still looks soft; a focus ring can be a strong blue.", "White on light orange can't pass. Keep the orange, switch the button text to dark: color: #22324a."],
            checks: [
              { label: "Help text passes 4.5:1", test: (x) => cr(x.cs(x.q(".help")).color, bgOf(x, x.q(".help"))) >= 4.5 },
              { label: "Placeholder passes 4.5:1", test: (x) => cr(x.w.getComputedStyle(x.q("input"), "::placeholder").color, bgOf(x, x.q("input"))) >= 4.5 },
              { label: "Input border passes 3:1", test: (x) => cr(x.cs(x.q("input")).borderTopColor, bgOf(x, x.q(".signup"))) >= 3 },
              { label: "Button text passes 4.5:1 on the button", test: (x) => cr(x.cs(x.q(".btn")).color, x.cs(x.q(".btn")).backgroundColor) >= 4.5 },
              { label: "The button keeps its orange background", test: (x) => { const [r, g, b] = rgb(x.cs(x.q(".btn")).backgroundColor); return r > 200 && g > 100 && b < 150; } },
              { label: "The link passes 4.5:1", test: (x) => cr(x.cs(x.q("a")).color, bgOf(x, x.q("a"))) >= 4.5 },
              { label: "Bonus: the focus ring passes 3:1", bonus: true, test: (x) => { const i = x.q("input"); i.focus(); const ok = cr(x.cs(i).outlineColor, bgOf(x, x.q(".signup"))) >= 3; i.blur(); return ok; } }
            ] },
          { id: "dark-card", level: "challenge", title: "Build a dark-mode card",
            brief: "Write a dark theme for this review card from scratch. The layout is done; you choose every colour. Use a near-black page, a slightly lighter card, and lighter shades for text, links and borders. Every text must pass 4.5:1 and the input border 3:1.",
            specs: [["Page", "#0f172a", "#0f172a"], ["Card", "#1e293b with a #334155 border", "#1e293b"], ["Heading", "#f8fafc", "#f8fafc"], ["Body text", "#e2e8f0", "#e2e8f0"], ["Muted text and eyebrow", "#94a3b8 (5.7:1 on the card)", "#94a3b8"], ["Input", "dark background #0f172a, border #64748b (3:1 or more)", "#64748b"], ["Button", "#ff8a5b with dark text #0f172a (7.7:1)", "#ff8a5b"], ["Link", "a light blue such as #93c5fd", "#93c5fd"]],
            html: DARK_HTML, css: DARK_START, solution: { html: DARK_HTML, css: DARK_SOLUTION }, lockHtml: true,
            hints: ["Start with the surfaces: body { background: #0f172a; } and .card { background: #1e293b; }.", "Then text: headings near-white, body light grey, muted text #94a3b8. Check each in DevTools.", "Dark mode needs lighter accent shades: a link like #93c5fd, not the dark blue you'd use on white.", "The orange button keeps its orange; give it dark text, like color: #0f172a."],
            checks: [
              { label: "The page is dark", test: (x) => L(bgOf(x, x.d.body)) < 0.05 },
              { label: "The card is a dark surface, lighter than the page", test: (x) => { const c = L(bgOf(x, x.q(".card"))), b = L(bgOf(x, x.d.body)); return c < 0.1 && c > b; } },
              { label: "Heading and body text pass contrast", test: (x) => textOk(x, x.q("h2")) && textOk(x, x.q(".muted")) },
              { label: "The eyebrow label passes 4.5:1", test: (x) => textOk(x, x.q(".eyebrow")) },
              { label: "The input border passes 3:1", test: (x) => cr(x.cs(x.q("input")).borderTopColor, bgOf(x, x.q(".card"))) >= 3 },
              { label: "Button text passes 4.5:1 on the button", test: (x) => cr(x.cs(x.q(".btn")).color, x.cs(x.q(".btn")).backgroundColor) >= 4.5 },
              { label: "The link passes 4.5:1", test: (x) => textOk(x, x.q(".link")) },
              { label: "Bonus: the placeholder passes 4.5:1", bonus: true, test: (x) => cr(x.w.getComputedStyle(x.q("input"), "::placeholder").color, bgOf(x, x.q("input"))) >= 4.5 }
            ] }
        ],
        own: { brief: "Design your own screen in any colours you like, light or dark. The checks measure contrast on every piece of text, so you'll find out exactly which colours need adjusting.",
          html: "<!-- Your design here -->\n", css: "/* Your colours here */\n* { box-sizing: border-box; }\nbody { margin: 0; padding: 24px; font-family: system-ui, sans-serif; }\n",
          checks: [
            { label: "Has some text", test: (x) => x.d.body.textContent.trim().length > 20 },
            { label: "Every piece of text passes AA (4.5:1, or 3:1 for large text)", test: (x) => { const els = [...x.qa("body *")].filter((e) => [...e.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim())); return els.length > 0 && els.every((e) => textOk(x, e)); } },
            { label: "Uses at least two text colours", test: (x) => new Set([...x.qa("body *")].map((e) => x.cs(e).color)).size >= 2 }
          ] }
      };
    })(),
    "ui-type": (() => {
      const fam = (x, el) => x.cs(el).fontFamily.split(",")[0].replace(/["']/g, "").trim().toLowerCase();
      const fams = (x) => new Set([...x.qa("body *")].filter((e) => [...e.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim())).map((e) => fam(x, e)));
      const lh = (x, el) => { const s = x.cs(el), v = s.lineHeight; if (v === "normal") return 1.2; return v.endsWith("px") ? parseFloat(v) / parseFloat(s.fontSize) : parseFloat(v); };
      const fs = (x, el) => parseFloat(x.cs(el).fontSize);
      const ART_HTML = `<article class="post">
  <p class="tag">Study tips</p>
  <h1>How to remember new words for good</h1>
  <p class="meta">5 min read · 20 Nov</p>
  <p>Reading a new word once is not enough. Your brain keeps what it uses, so the trick is to meet the same word again, a little later each time, and to use it in a sentence of your own.</p>
  <p>Start small: five words a day is plenty. Write each one with a real example from something you heard or read today, then say the sentence out loud. Tomorrow, try to remember the meaning before you look.</p>
  <p>Spaced review does the timing for you. Words you know well come back less often, and hard words come back sooner, so your time goes where it helps most.</p>
</article>
`;
      const ART_START = `* { box-sizing: border-box; }
body { margin: 0; padding: 24px; background: #ffffff; color: #1f2937; }
.post > * { margin: 0 0 12px; }
.tag { font-family: Impact, sans-serif; font-size: 12px; text-transform: uppercase; color: #6b7280; }
h1 { font-family: "Courier New", monospace; font-size: 18px; line-height: 1.6; }
.meta { font-family: "Comic Sans MS", cursive; font-size: 12px; color: #6b7280; }
p { font-family: Georgia, serif; font-size: 13px; line-height: 1.1; text-align: center; }
`;
      const ART_SOLUTION = `* { box-sizing: border-box; }
body { margin: 0; padding: 24px; background: #ffffff; color: #1f2937; font-family: system-ui, -apple-system, "Segoe UI", sans-serif; }
.post { max-width: 65ch; margin: 0 auto; }
.post > * { margin: 0 0 12px; }
.post p { font-size: 1rem; line-height: 1.6; text-align: left; }
.tag { font-size: 12px; font-weight: 700; text-transform: uppercase; letter-spacing: .1em; color: #4b5563; }
h1 { font-size: 2rem; line-height: 1.15; font-weight: 800; }
.post .meta { font-size: 14px; color: #4b5563; }
`;
      const PRICE_HTML = `<section class="order">
  <p class="label">Your order</p>
  <ul class="items">
    <li><span class="name">Monstera pot, large</span><span class="price">185.000 ₫</span></li>
    <li><span class="name">Plant food</span><span class="price">49.000 ₫</span></li>
    <li><span class="name">Watering can</span><span class="price">111.000 ₫</span></li>
  </ul>
  <p class="total"><span>Total</span><span class="price">345.000 ₫</span></p>
  <label for="code">Gift code</label>
  <input id="code" placeholder="e.g. SPRING10">
</section>
`;
      const PRICE_START = `* { box-sizing: border-box; }
body { margin: 0; padding: 24px; font-family: system-ui, sans-serif; color: #1f2937; background: #f3f9ff; }
.order { max-width: 360px; margin: 0 auto; padding: 20px; background: #fff; border-radius: 16px; display: grid; gap: 10px; }
.order > * { margin: 0; }
.items { list-style: none; padding: 0; display: grid; gap: 8px; }
.items li, .total { display: flex; justify-content: space-between; gap: 12px; }
input { padding: 10px 12px; border: 2px solid #8a94a6; border-radius: 10px; font: inherit; font-size: 14px; }
/* Your typography here */
`;
      const PRICE_SOLUTION = PRICE_START.replace("/* Your typography here */", `.label { font-size: 12px; font-weight: 800; text-transform: uppercase; letter-spacing: .1em; color: #4b5563; }
.name { font-size: 1rem; }
.price { font-weight: 700; font-variant-numeric: tabular-nums; }
.total { font-size: 1.25rem; font-weight: 800; padding-top: 8px; border-top: 1px solid #d5e2ef; }
label { font-weight: 700; }
input { font-size: 16px; }`);
      return {
        samples: [
          { id: "fix-article", level: "starter", title: "Fix the study-tips article",
            brief: "This article uses four fonts, tiny tight text, centred paragraphs and lines that run across the whole screen. Fix the typography in the CSS so it's calm and easy to read. Don't change the HTML.",
            specs: [["Fonts", "one family for everything, e.g. system-ui (two at most)"], ["Body text", "16px (1rem) or more, line height 1.4–1.6"], ["Text column", "about 65 characters: max-width: 65ch, centred on the page"], ["Paragraphs", "left-aligned"], ["Headline", "at least 1.6× the body size, line height 1.1–1.25"], ["Tag label", "small caps with letter spacing about .1em"]],
            html: ART_HTML, css: ART_START, solution: { html: ART_HTML, css: ART_SOLUTION }, lockHtml: true,
            hints: ["Delete every font-family line and set one on body: font-family: system-ui, sans-serif;", "Give paragraphs room: font-size: 1rem; line-height: 1.6; text-align: left;", "Stop long lines: .post { max-width: 65ch; margin: 0 auto; }", "Big headings need tight lines: h1 { font-size: 2rem; line-height: 1.15; }. Add letter-spacing: .1em to .tag."],
            checks: [
              { label: "Uses at most 2 font families", test: (x) => fams(x).size <= 2 },
              { label: "Body text is 16px or larger", test: (x) => [...x.qa(".post p:not(.tag):not(.meta)")].every((p) => fs(x, p) >= 16) },
              { label: "Body line height is between 1.4 and 1.7", test: (x) => { const v = lh(x, x.qa(".post p:not(.tag):not(.meta)")[0]); return v >= 1.4 && v <= 1.7; } },
              { label: "Lines are about 45–75 characters long", test: (x) => { const p = x.qa(".post p:not(.tag):not(.meta)")[0], em = x.r(p).width / fs(x, p); return em >= 22 && em <= 44; } },
              { label: "Paragraphs are left-aligned", test: (x) => [...x.qa(".post p")].every((p) => ["left", "start"].includes(x.cs(p).textAlign)) },
              { label: "The headline is at least 1.6× the body size, with tight lines", test: (x) => { const h = x.q("h1"), p = x.qa(".post p:not(.tag):not(.meta)")[0]; return fs(x, h) >= 1.6 * fs(x, p) && lh(x, h) <= 1.3; } },
              { label: "Bonus: the tag label has letter spacing", bonus: true, test: (x) => parseFloat(x.cs(x.q(".tag")).letterSpacing) >= 0.05 * fs(x, x.q(".tag")) }
            ] },
          { id: "price-list", level: "challenge", title: "Set the order summary",
            brief: "The layout is done; the type isn't. Style this order summary so the label reads as a label, the prices line up, the total stands out, and the input won't make iPhones zoom.",
            specs: [["Label \"Your order\"", "12px, bold, UPPERCASE, letter-spacing .1em"], ["Item names", "16px (1rem)"], ["Prices", "bold, with tabular numbers: font-variant-numeric: tabular-nums"], ["Total row", "20px (1.25rem), weight 800"], ["Gift code input", "16px text so iPhones don't zoom"], ["Fonts", "keep one family"]],
            html: PRICE_HTML, css: PRICE_START, solution: { html: PRICE_HTML, css: PRICE_SOLUTION }, lockHtml: true,
            hints: ["The label: font-size: 12px; font-weight: 800; text-transform: uppercase; letter-spacing: .1em;", "Prices: font-variant-numeric: tabular-nums; makes every digit the same width.", "The total row is the most important line: make it bigger and bolder than the items.", "Inputs: font-size: 16px; prevents the iPhone zoom."],
            checks: [
              { label: "The label is small, uppercase and spaced", test: (x) => { const l = x.q(".label"), s = x.cs(l); return fs(x, l) <= 13 && s.textTransform === "uppercase" && parseFloat(s.letterSpacing) >= 0.05 * fs(x, l); } },
              { label: "Item names are 16px or larger", test: (x) => [...x.qa(".name")].every((n) => fs(x, n) >= 16) },
              { label: "Prices use tabular numbers", test: (x) => [...x.qa(".price")].every((p) => x.cs(p).fontVariantNumeric.includes("tabular-nums")) },
              { label: "Prices are bold", test: (x) => [...x.qa(".price")].every((p) => parseInt(x.cs(p).fontWeight, 10) >= 600) },
              { label: "The total is 20px or more, weight 800", test: (x) => { const t = x.q(".total"); return fs(x, t) >= 20 && parseInt(x.cs(t).fontWeight, 10) >= 800; } },
              { label: "The input text is 16px or more (no iPhone zoom)", test: (x) => fs(x, x.q("input")) >= 16 },
              { label: "Bonus: one font family throughout", bonus: true, test: (x) => fams(x).size === 1 }
            ] }
        ],
        own: { brief: "Set the type for your own page: an article, a settings screen, a product page. The checks look at readability, not your style.",
          html: "<!-- Your page here -->\n", css: "/* Your typography here */\n* { box-sizing: border-box; }\nbody { margin: 0; padding: 24px; }\n",
          checks: [
            { label: "Has at least two paragraphs", test: (x) => x.qa("p").length >= 2 },
            { label: "Uses at most 2 font families", test: (x) => fams(x).size <= 2 },
            { label: "Paragraph text is 16px or larger", test: (x) => x.qa("p").length > 0 && [...x.qa("p")].every((p) => fs(x, p) >= 16 || p.textContent.trim().length < 40) },
            { label: "Paragraph line height is 1.4–1.7", test: (x) => { const p = [...x.qa("p")].find((e) => e.textContent.trim().length >= 40); if (!p) return false; const v = lh(x, p); return v >= 1.4 && v <= 1.7; } },
            { label: "Lines are no longer than about 80 characters", test: (x) => { const p = [...x.qa("p")].find((e) => e.textContent.trim().length >= 40); return p && x.r(p).width / fs(x, p) <= 44; } }
          ] }
      };
    })(),
    "ui-color": (() => {
      const cv = document.createElement("canvas").getContext("2d", { willReadFrequently: true }); const rgb = (c) => { cv.clearRect(0, 0, 1, 1); cv.fillStyle = "#000"; cv.fillStyle = c; cv.fillRect(0, 0, 1, 1); const d = cv.getImageData(0, 0, 1, 1).data; return [d[0], d[1], d[2]]; };
      const lin = (v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); };
      const L = (c) => { const [r, g, b] = rgb(c); return 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b); };
      const cr = (a, b) => { const x = L(a), y = L(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); };
      const hue = (c) => { let [r, g, b] = rgb(c).map((v) => v / 255); const mx = Math.max(r, g, b), mn = Math.min(r, g, b), d = mx - mn; if (d < 0.02) return -1; let hh = mx === r ? ((g - b) / d) % 6 : mx === g ? (b - r) / d + 2 : (r - g) / d + 4; hh *= 60; return hh < 0 ? hh + 360 : hh; };
      const hueIn = (c, a, b) => { const hh = hue(c); return hh >= 0 && (a <= b ? hh >= a && hh <= b : hh >= a || hh <= b); };
      const bgOf = (x, el) => { for (let e = el; e; e = e.parentElement) { const b = x.cs(e).backgroundColor; const a = (b.match(/[\d.]+/g) || []); if (b !== "transparent" && !(a.length === 4 && +a[3] === 0)) return b; } return "rgb(255, 255, 255)"; };
      const tokens = (x) => { const out = {}; [...x.d.styleSheets].forEach((sh) => { try { [...sh.cssRules].forEach((r) => { if (r.selectorText && /:root|html/.test(r.selectorText)) for (let i = 0; i < r.style.length; i++) { const n = r.style[i]; if (n.startsWith("--color")) out[n] = r.style.getPropertyValue(n).trim(); } }); } catch (e) { /* ignore */ } }); return out; };
      const resolve = (x, name) => { const t = x.d.createElement("i"); t.style.color = `var(${name})`; x.d.body.append(t); const c = x.cs(t).color; t.remove(); return c; };
      const ALERT_HTML = `<section class="panel">
  <h2>Your plant order</h2>
  <p class="alert success"><b>✓ Paid.</b> Your order is confirmed.</p>
  <p class="alert warning"><b>⚠ Low stock.</b> Only 2 pots left.</p>
  <p class="alert danger"><b>✕ Card declined.</b> Try another card.</p>
  <button class="btn">Track my order</button>
</section>
`;
      const ALERT_START = `* { box-sizing: border-box; }
body { margin: 0; padding: 24px; font-family: system-ui, sans-serif; color: #1f2937; background: #f8fafc; }
.panel { max-width: 380px; margin: 0 auto; display: grid; gap: 10px; }
.panel > * { margin: 0; }
.alert { padding: 12px 14px; border-radius: 12px; background: #9ca3af; color: #ffffff; border: 0; }
.btn { min-height: 48px; border: 0; border-radius: 999px; font: inherit; font-weight: 800; background: #e11d48; color: #ffffff; }
`;
      const ALERT_SOLUTION = `* { box-sizing: border-box; }
body { margin: 0; padding: 24px; font-family: system-ui, sans-serif; color: #1f2937; background: #f8fafc; }
.panel { max-width: 380px; margin: 0 auto; display: grid; gap: 10px; }
.panel > * { margin: 0; }
.alert { padding: 12px 14px; border-radius: 12px; border: 1.5px solid; }
.success { background: #ecfdf3; border-color: #86efac; color: #14532d; }
.warning { background: #fffbeb; border-color: #fcd34d; color: #78350f; }
.danger { background: #fef2f2; border-color: #fca5a5; color: #7f1d1d; }
.btn { min-height: 48px; border: 0; border-radius: 999px; font: inherit; font-weight: 800; background: #2563eb; color: #ffffff; }
`;
      const CARD_HTML = `<article class="card">
  <p class="muted">Today's session</p>
  <h2>12 words to review</h2>
  <p class="muted">About 6 minutes. New notes come back tomorrow.</p>
  <a class="btn" href="/review">Start review</a>
</article>
`;
      const CARD_START = `* { box-sizing: border-box; }
body { margin: 0; padding: 24px; font-family: system-ui, sans-serif; }
.card { max-width: 340px; margin: 0 auto; padding: 20px; border-radius: 18px; border: 1px solid; display: grid; gap: 8px; }
.card > * { margin: 0; }
.btn { display: flex; justify-content: center; align-items: center; min-height: 48px; border-radius: 999px; font-weight: 800; text-decoration: none; }
/* 1. Define your palette as tokens in :root. 2. Use them below with var(--color-…). */
`;
      const CARD_SOLUTION = CARD_START.replace("/* 1. Define your palette as tokens in :root. 2. Use them below with var(--color-…). */", `:root {
  --color-bg: oklch(0.98 0.01 150);
  --color-surface: #ffffff;
  --color-border: oklch(0.6 0.03 150);
  --color-text: oklch(0.25 0.03 150);
  --color-muted: oklch(0.45 0.03 150);
  --color-primary: oklch(0.5 0.13 150);
  --color-on-primary: #ffffff;
}
body { background: var(--color-bg); color: var(--color-text); }
.card { background: var(--color-surface); border-color: var(--color-border); }
.muted { color: var(--color-muted); }
.btn { background: var(--color-primary); color: var(--color-on-primary); }`);
      const has = (x, names) => { const t = tokens(x); return names.every((n) => t[n]); };
      const need = ["--color-bg", "--color-surface", "--color-border", "--color-text", "--color-muted", "--color-primary", "--color-on-primary"];
      return {
        samples: [
          { id: "fix-alerts", level: "starter", title: "Fix the order alerts",
            brief: "All three alerts are the same grey with white text, so people can't tell good news from bad, and the text barely passes. The button is the same red people expect for errors. Give each alert its own colour family and fix the button. Don't change the HTML.",
            specs: [["Success", "light green background, darker green border, dark green text, e.g. #ecfdf3 / #86efac / #14532d", "#14532d"], ["Warning", "light amber background, amber border, dark brown text, e.g. #fffbeb / #fcd34d / #78350f", "#78350f"], ["Danger", "light red background, red border, dark red text, e.g. #fef2f2 / #fca5a5 / #7f1d1d", "#7f1d1d"], ["Every alert", "text at least 4.5:1 on its background"], ["Button", "not red (red means danger); e.g. blue #2563eb with white text", "#2563eb"]],
            html: ALERT_HTML, css: ALERT_START, solution: { html: ALERT_HTML, css: ALERT_SOLUTION }, lockHtml: true,
            hints: ["Each alert uses three shades of one colour: a 50 background, a 300 border and a 800–900 text.", "Start with .success { background: #ecfdf3; border-color: #86efac; color: #14532d; } and add a border to .alert.", "Do the same for .warning (amber) and .danger (red).", "Red buttons look like danger. Give .btn a calm brand colour like #2563eb."],
            checks: [
              { label: "Each alert has a light background", test: (x) => [...x.qa(".alert")].every((a) => L(x.cs(a).backgroundColor) > 0.7) },
              { label: "Each alert's text passes 4.5:1", test: (x) => [...x.qa(".alert")].every((a) => cr(x.cs(a).color, x.cs(a).backgroundColor) >= 4.5) },
              { label: "Success is green, warning is amber, danger is red", test: (x) => hueIn(x.cs(x.q(".success")).backgroundColor, 80, 170) && hueIn(x.cs(x.q(".warning")).backgroundColor, 30, 65) && hueIn(x.cs(x.q(".danger")).backgroundColor, 340, 20) },
              { label: "Each alert has a visible border", test: (x) => [...x.qa(".alert")].every((a) => parseFloat(x.cs(a).borderTopWidth) >= 1 && x.cs(a).borderTopColor !== x.cs(a).backgroundColor) },
              { label: "The button isn't red", test: (x) => !hueIn(x.cs(x.q(".btn")).backgroundColor, 330, 25) },
              { label: "Bonus: the button text passes 4.5:1", bonus: true, test: (x) => cr(x.cs(x.q(".btn")).color, x.cs(x.q(".btn")).backgroundColor) >= 4.5 }
            ] },
          { id: "tokens", level: "challenge", title: "Build a palette with tokens",
            brief: "Create a small colour system for this card: define role tokens in :root, then use only those tokens in the rules below. Choose any brand colour you like; the checks look at roles and contrast, not your taste.",
            specs: [["Tokens in :root", "--color-bg, --color-surface, --color-border, --color-text, --color-muted, --color-primary, --color-on-primary"], ["Page and card", "body uses --color-bg, the card uses --color-surface and --color-border"], ["Text", "--color-text for headings, --color-muted for the small lines (4.5:1 on the card)"], ["Button", "--color-primary background with --color-on-primary text (4.5:1)"], ["Tip", "build shades in OKLCH, e.g. oklch(0.5 0.13 150)"]],
            html: CARD_HTML, css: CARD_START, solution: { html: CARD_HTML, css: CARD_SOLUTION }, lockHtml: true,
            hints: ["Start with :root { --color-bg: …; --color-surface: …; } and list all seven tokens.", "Then use them: body { background: var(--color-bg); color: var(--color-text); }", "Muted text still needs 4.5:1 on the card. A mid-dark shade of your neutral works.", "Pick --color-on-primary as white or a very dark colour, whichever passes on your primary."],
            checks: [
              { label: "All 7 role tokens are defined in :root", test: (x) => { const t = tokens(x); return need.every((n) => t[n]); } },
              { label: "The page and card use the bg, surface and border tokens", test: (x) => has(x, ["--color-bg", "--color-surface", "--color-border"]) && x.cs(x.d.body).backgroundColor === resolve(x, "--color-bg") && x.cs(x.q(".card")).backgroundColor === resolve(x, "--color-surface") && x.cs(x.q(".card")).borderTopColor === resolve(x, "--color-border") },
              { label: "The heading uses --color-text and the small lines use --color-muted", test: (x) => has(x, ["--color-text", "--color-muted"]) && x.cs(x.q("h2")).color === resolve(x, "--color-text") && [...x.qa(".muted")].every((m) => x.cs(m).color === resolve(x, "--color-muted")) },
              { label: "The button uses --color-primary and --color-on-primary", test: (x) => has(x, ["--color-primary", "--color-on-primary"]) && x.cs(x.q(".btn")).backgroundColor === resolve(x, "--color-primary") && x.cs(x.q(".btn")).color === resolve(x, "--color-on-primary") },
              { label: "Muted text passes 4.5:1 on the card", test: (x) => cr(x.cs(x.q(".muted")).color, bgOf(x, x.q(".card"))) >= 4.5 },
              { label: "Button text passes 4.5:1", test: (x) => cr(x.cs(x.q(".btn")).color, x.cs(x.q(".btn")).backgroundColor) >= 4.5 },
              { label: "Bonus: the border passes 3:1 against the page", bonus: true, test: (x) => cr(x.cs(x.q(".card")).borderTopColor, bgOf(x, x.d.body)) >= 3 }
            ] }
        ],
        own: { brief: "Design your own palette for any screen. Define your colours as --color-… tokens in :root and use them. The checks look at your system and contrast, not your taste.",
          html: "<!-- Your design here -->\n", css: ":root {\n  /* --color-bg, --color-text, --color-primary… */\n}\n* { box-sizing: border-box; }\nbody { margin: 0; padding: 24px; font-family: system-ui, sans-serif; }\n",
          checks: [
            { label: "Defines at least 5 --color tokens in :root", test: (x) => Object.keys(tokens(x)).length >= 5 },
            { label: "Has some text", test: (x) => x.d.body.textContent.trim().length > 20 },
            { label: "Every piece of text passes 4.5:1 (or 3:1 when large)", test: (x) => { const els = [...x.qa("body *")].filter((e) => [...e.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim())); return els.length > 0 && els.every((e) => { const s = x.cs(e), size = parseFloat(s.fontSize), big = size >= 24 || (parseInt(s.fontWeight, 10) >= 700 && size >= 18.66); return cr(s.color, bgOf(x, e)) >= (big ? 3 : 4.5) - 0.01; }); } }
          ] }
      };
    })(),
    "box-model": {
      samples: [
        { id: "fix-profile", level: "starter", title: "Fix the profile card",
          brief: "This profile card has two classic box model bugs. The two stat columns should sit side by side, but the second one drops below. And there's an odd gap above the card while the name touches its top edge. Fix the CSS so it matches the target. Don't change the HTML.",
          specs: [["Columns", "two equal columns, side by side, inside the card"], ["Sizing", "box-sizing: border-box (for every element)"], ["Card top", "24px of green space above the name, inside the card"], ["Gap above card", "none: the card starts right where the page padding ends"]],
          html: PROFILE_HTML, css: PROFILE_START_CSS, solution: { html: PROFILE_HTML, css: PROFILE_SOLUTION_CSS }, lockHtml: true,
          hints: ["Each column is 50% wide, plus 48px of padding and 1px of border. Two of them are wider than 100%.", "Add the box-sizing reset at the top: *, *::before, *::after { box-sizing: border-box; }", "The name's margin-top leaks out of the card (margin collapsing). Move that space inside: give .card padding-top: 24px and set the name's top margin to 0."],
          checks: [
            { label: "Both columns sit side by side", test: (x) => { const c = x.qa(".col"); return c.length === 2 && x.near(x.r(c[0]).top, x.r(c[1]).top, 1); } },
            { label: "Both columns fit inside the card", test: (x) => { const c = x.qa(".col"); return c.length === 2 && x.r(c[1]).right <= x.r(x.q(".card")).right + 0.5; } },
            { label: "Elements use box-sizing: border-box", test: (x) => x.cs(x.q(".col")).boxSizing === "border-box" },
            { label: "The name sits inside the green card", test: (x) => x.r(x.q(".card-title")).top - x.r(x.q(".card")).top >= 16 },
            { label: "No leaked gap above the card", test: (x) => x.r(x.q(".card")).top <= 33 }
          ] },
        { id: "pricing", level: "challenge", title: "Build a pricing card",
          brief: "The HTML and colours are done. Your job is the box model: size the card, space its content and make the button full width, matching the specs exactly. Use the overlay comparison to check your spacing pixel by pixel.",
          specs: [["Card width", "320px total, border included (box-sizing: border-box)"], ["Card padding", "24px"], ["Card border", "1px solid #cfdcc6", "#cfdcc6"], ["Card corners", "16px radius"], ["Card background", "#ffffff", "#ffffff"], ["Card position", "centred: margin 0 auto"], ["Feature list", "no bullets, no indent: list-style none, padding 0"], ["List spacing", "24px above the list, 12px between items"], ["Button", "full width (display: block), padding 12px 16px"], ["Button shape", "fully rounded: border-radius 999px"], ["Button spacing", "24px above it"]],
          html: PRICE_HTML, css: PRICE_START_CSS, solution: { html: PRICE_HTML, css: PRICE_SOLUTION_CSS }, lockHtml: true,
          hints: ["Start with the box-sizing reset, then .plan { width: 320px; padding: 24px; … }.", "Lists come with default padding and margin. Reset them on .features, then add margin-top: 24px.", "For 12px between items, use display: grid with gap: 12px on .features.", "An <a> is inline, so padding won't make it full width. Give .cta display: block."],
          checks: [
            { label: "Card is 320px wide, border included", test: (x) => x.near(x.r(x.q(".plan")).width, 320, 1) },
            { label: "Card padding is 24px", test: (x) => { const s = x.cs(x.q(".plan")); return s.paddingTop === "24px" && s.paddingLeft === "24px"; } },
            { label: "Card border is 1px", test: (x) => x.cs(x.q(".plan")).borderTopWidth === "1px" },
            { label: "Card corners are 16px", test: (x) => x.cs(x.q(".plan")).borderTopLeftRadius === "16px" },
            { label: "Card is centred", test: (x) => { const p = x.r(x.q(".plan")); return Math.abs(p.left - (x.w.innerWidth - p.right)) <= 2; } },
            { label: "Feature list lines up with the content (no indent)", test: (x) => x.near(x.r(x.q(".features")).left, x.r(x.q(".plan")).left + 25, 1) && x.cs(x.q(".features")).listStyleType === "none" },
            { label: "12px between feature items", test: (x) => { const li = x.qa(".features li"); return li.length >= 2 && x.near(x.r(li[1]).top - x.r(li[0]).bottom, 12, 1); } },
            { label: "24px above the feature list", test: (x) => x.near(x.r(x.q(".features")).top - x.r(x.q(".price")).bottom, 24, 1) },
            { label: "Button is full width", test: (x) => x.near(x.r(x.q(".cta")).width, 270, 1) },
            { label: "Button is easy to tap (at least 44px tall)", test: (x) => x.r(x.q(".cta")).height >= 44 },
            { label: "24px above the button", test: (x) => { const li = x.qa(".features li"); return x.near(x.r(x.q(".cta")).top - x.r(li[li.length - 1]).bottom, 24, 1); } },
            { label: "Button is fully rounded", test: (x) => parseFloat(x.cs(x.q(".cta")).borderTopLeftRadius) >= 20 }
          ] }
      ],
      own: { brief: "Design your own card or small layout: a profile, a product, a quote, anything. The checks look at your box model habits, not your look.",
        html: "<!-- Your card here -->\n", css: "/* Your styles here */\nbody { margin: 0; padding: 24px; font-family: system-ui, sans-serif; }\n",
        checks: [
          { label: "Uses box-sizing: border-box", test: (x) => { const e = x.d.body.firstElementChild; return e && x.cs(e).boxSizing === "border-box"; } },
          { label: "Nothing is wider than the page", test: (x) => x.d.documentElement.scrollWidth <= x.w.innerWidth },
          { label: "At least one box has padding and a border or background", test: (x) => [...x.qa("body *")].some((e) => { const s = x.cs(e); return parseFloat(s.paddingTop) >= 8 && (parseFloat(s.borderTopWidth) > 0 || s.backgroundColor !== "rgba(0, 0, 0, 0)"); }) }
        ] }
    }
  };
})();
