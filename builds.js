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
