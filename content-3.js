/* Design path: real-work product design, from a vague request to a tested, handed-off design. Loaded after content-2.js. */
(function () {
  const NEW_WORLDS = [
    { id: "w16", name: "Discovery Dunes", skill: "Briefs, research & user flows", hue: "var(--c-teal)", glyph: "eye",
      intro: "Good design starts before pixels. Turn vague requests into clear problems, learn from real users and map the paths they take." },
    { id: "w17", name: "Wireframe Woods", skill: "Hierarchy, grids & composition", hue: "var(--c-sky)", glyph: "box",
      intro: "Structure first, style later. Arrange content so people see the right thing first, on a grid that keeps everything aligned." },
    { id: "w18", name: "Visual Valley", skill: "UI type, colour systems & states", hue: "var(--c-rose)", glyph: "palette",
      intro: "The craft layer: type that reads well in interfaces, colour systems that work in every state, and feedback for every interaction." },
    { id: "w19", name: "Handoff Harbor", skill: "Components, prototypes, testing & handoff", hue: "var(--c-indigo)", glyph: "pen",
      intro: "Ship the design: build reusable components, prototype the interactions, test with real people and hand off specs developers love." }
  ];

  const NEW_LESSONS = [
  /* ---------- Discovery Dunes ---------- */
  { id: "design-brief", world: "w16", title: "Design Briefs", demo: "brief",
    blurb: "Turn \"make it look modern\" into a problem you can solve.",
    body: [
      "Real design work rarely starts with a clear task. It starts with requests like \"make the app look modern\" or \"users don't like checkout\". Your first job is to turn that into a <b>brief</b>: who has the problem, what the problem is, what success looks like, and the constraints.",
      "A useful format is the <b>problem statement</b>: \"<i>[User]</i> needs a way to <i>[need]</i> because <i>[insight]</i>.\" Add a <b>success metric</b> (\"checkout completion rises from 61% to 70%\") and <b>constraints</b> (time, platform, brand, tech). A good brief stops endless opinion debates, because every decision can be checked against it."
    ],
    keys: ["Ask who, what problem, why it matters, and how you'll measure success.", "Write a problem statement, not a solution.", "Constraints are helpful: they narrow the options."],
    hint: "Start from a vague request, then add each part of a brief and watch it become something you can design for.",
    quiz: [
      { q: "A manager says: \"Make the dashboard look modern.\" Your best first step?", a: ["Pick a trendy colour palette", "Ask what problem users have with it now and how success will be measured", "Copy a popular dashboard design"], c: 1, wrong: ["Styling first means guessing what the real problem is.", "", "Another product's users and goals are different from yours."], why: "\"Modern\" is a solution guess. Find the underlying problem (slow to scan? hard to find data?) and a measurable goal." },
      { q: "Which is a good problem statement?", a: ["\"Add a dark mode.\"", "\"Busy freelancers need to log hours in under 10 seconds because they track time between client calls.\"", "\"Make onboarding better.\""], c: 1, wrong: ["That's a solution, not a problem.", "", "Too vague: better for whom, and how would you know?"], why: "It names the user, the need and the insight, and implies a way to measure success." },
      { q: "Why write the success metric before designing?", a: ["To impress stakeholders", "So design decisions can be judged against a shared goal instead of personal taste", "Metrics are only for developers"], c: 1, wrong: ["", "", "Designers own outcomes too."], why: "It turns \"I like blue\" debates into \"does this help completion rise?\"" }
    ],
    mission: { title: "Rewrite a vague request", steps: ["Pick an app you use and imagine the request \"make it better\"", "Write a one-page brief: user, problem statement, success metric, constraints", "List 3 questions you'd ask a stakeholder before designing"] },
    links: [["NN/g: Problem statements", "https://www.nngroup.com/articles/problem-statements/"], ["IDEO Design Kit", "https://www.designkit.org/"]]
  },
  { id: "user-research", world: "w16", title: "Research & Synthesis", demo: "affinity",
    blurb: "Talk to users, then turn messy notes into clear insights.",
    body: [
      "Design decisions are only as good as what you know about users. <b>User interviews</b> (5–8 people is usually enough to start) reveal what people actually do, not what they say they'd do. Ask about past behaviour (\"tell me about the last time you…\") and avoid leading questions (\"wouldn't it be great if…\").",
      "Afterwards, run <b>affinity mapping</b>: write each observation on a sticky note, then group similar notes into themes. Each theme becomes an <b>insight</b> and a <b>\"How might we…?\"</b> question that opens up design ideas. Personas are useful only when they come from this kind of evidence."
    ],
    keys: ["Ask about real past behaviour, not hypotheticals.", "Group observations into themes: affinity mapping.", "Turn each insight into a \"How might we…?\" question."],
    hint: "Sort the interview notes into themes, then open a theme to see its insight and \"How might we\" question.",
    quiz: [
      { q: "Which interview question gives the most reliable answer?", a: ["\"Would you use a feature that saves your cart?\"", "\"Tell me about the last time you abandoned a purchase online.\"", "\"Don't you hate long checkouts?\""], c: 1, wrong: ["People are bad at predicting their future behaviour.", "", "That's leading: it puts the answer in their mouth."], why: "Past behaviour is concrete and honest; hypotheticals and leading questions are not." },
      { q: "You've interviewed 6 users and have 80 sticky notes. Next step?", a: ["Start designing screens right away", "Group the notes into themes and write insights", "Count which words appear most"], c: 1, wrong: ["You'd lose the patterns hiding in the notes.", "", "Word counts miss meaning and context."], why: "Affinity mapping turns raw notes into patterns you can act on." },
      { q: "A good \"How might we\" question is…", a: ["\"How might we add a chatbot?\"", "\"How might we help first-time buyers feel confident about delivery costs?\"", "\"How might we make everything better?\""], c: 1, wrong: ["It jumps straight to one solution.", "", "Too broad to generate useful ideas."], why: "It's grounded in an insight and open to many solutions." }
    ],
    mission: { title: "Mini research sprint", steps: ["Interview 3 people about how they use one app (15 minutes each)", "Write every observation on a sticky note (FigJam works well)", "Group them into themes and write 3 insights with \"How might we\" questions"] },
    links: [["NN/g: User interviews", "https://www.nngroup.com/articles/user-interviews/"], ["NN/g: Affinity diagramming", "https://www.nngroup.com/articles/affinity-diagram/"]]
  },
  { id: "user-flows", world: "w16", title: "User Flows & IA", demo: "flow",
    blurb: "Map every step, then remove the ones that don't help.",
    body: [
      "A <b>user flow</b> maps the steps someone takes to reach a goal: sign up, buy, book. Drawing it shows where people might get stuck and which steps are unnecessary. Every extra step loses some users, so a shorter, clearer flow often beats a prettier one.",
      "<b>Information architecture</b> (IA) is how content is organised and labelled: navigation, categories, names. Test it with <b>card sorting</b> (users group topics the way that makes sense to them) and use the words your users use, not your company's internal names."
    ],
    keys: ["Map the flow before designing screens.", "Every step costs users; remove the ones that don't help.", "Organise and name things the way users think."],
    hint: "Toggle improvements to the checkout flow and watch the step count and estimated completion change. (The drop-off per step is an example number.)",
    quiz: [
      { q: "Checkout completion is low. A flow map shows 7 steps, including forced account creation. Best first change?", a: ["Make the buttons bigger", "Offer guest checkout and remove steps that don't help the user", "Add a progress bar only"], c: 1, wrong: ["Cosmetic changes rarely fix a structural problem.", "", "A progress bar helps, but 7 steps are still 7 steps."], why: "Forced sign-up is one of the most common reasons people abandon checkout." },
      { q: "Your menu says \"Fulfilment\". Users can't find delivery info. Fix?", a: ["Add a tooltip", "Rename it to the word users use, such as \"Delivery\"", "Move it to the footer"], c: 1, wrong: ["A tooltip patches a confusing label instead of fixing it.", "", "Hiding it makes it even harder to find."], why: "Use users' language, which card sorting and interviews reveal." },
      { q: "What does card sorting help you decide?", a: ["Colour palette", "How to group and label content and navigation", "Button sizes"], c: 1, wrong: ["", "", ""], why: "Users group topics the way they expect to find them." }
    ],
    mission: { title: "Flow clean-up", steps: ["Map the sign-up or checkout flow of an app you use, step by step", "Mark each step that adds friction and propose a shorter flow", "Run a 5-minute card sort with a friend for that app's menu"] },
    links: [["NN/g: User journeys vs. user flows", "https://www.nngroup.com/articles/user-journeys-vs-user-flows/"], ["Baymard Institute: Checkout usability", "https://baymard.com/research/checkout-usability"]]
  },

  /* ---------- Wireframe Woods ---------- */
  { id: "visual-hierarchy", world: "w17", title: "Visual Hierarchy", demo: "hierarchy",
    blurb: "Decide what people see first, second and third.",
    body: [
      "<b>Visual hierarchy</b> is the order in which the eye moves through a screen: what people notice first, second and third. People rarely read a screen word by word. They <b>scan</b> it in a second or two, looking for the thing they came for. Hierarchy decides what they find during that scan.",
      "<b>An everyday comparison.</b> Think of a newspaper front page. The big headline grabs you first, then the large photo, then the smaller stories, and the tiny print last. Nobody had to tell you the reading order: the designer showed it with size, weight and position. A screen where everything is the same size and colour is a newspaper where every story has the same headline. You have to read all of it to know what matters.",
      '<div class="tagtable"><table><thead><tr><th>Tool</th><th>How it creates hierarchy</th><th>Example</th></tr></thead><tbody>'
      + '<tr><td><b>Size</b></td><td>Bigger things are seen first. The strongest tool.</td><td>A 40px headline over 16px text</td></tr>'
      + '<tr><td><b>Weight</b></td><td>Bolder text stands out from regular text.</td><td>A bold price in a list of normal words</td></tr>'
      + '<tr><td><b>Colour and contrast</b></td><td>Strong colour or dark-on-light pulls the eye; pale grey pushes things back.</td><td>One orange button among grey ones</td></tr>'
      + '<tr><td><b>Position</b></td><td>The top and the start of a line are seen first (top-left in left-to-right languages).</td><td>The main action near the top, not below a huge picture</td></tr>'
      + '<tr><td><b>Space</b></td><td>Empty space around something isolates it and makes it feel important.</td><td>A headline with lots of room around it</td></tr>'
      + '<tr><td><b>Grouping</b></td><td>Things that sit close together are read as one unit (more in Gestalt &amp; Grouping).</td><td>A subtitle close under its headline</td></tr>'
      + '</tbody></table></div>',
      "<b>The 1-2-3 rule.</b> Before you design, decide what should be seen <b>first</b> (usually the main message), <b>second</b> (usually the main action) and <b>third</b> (everything that supports them). Then give number 1 the most size, weight and contrast, and turn everything else down step by step. Buttons follow the same idea: <b>one primary button</b> per screen (filled, brand colour), <b>secondary</b> buttons that are quieter (outlined), and <b>tertiary</b> actions as plain text links.",
      "<b>The squint test.</b> To check your hierarchy, half-close your eyes, or blur a screenshot (the squint slider below does this), until you can no longer read the words. Only big shapes and strong colours are left. Now ask: <b>what do I see first?</b> It should be the most important thing, usually the main message and the main button. If a decoration or a small link wins, turn it down.",
      "<b>Greyscale first.</b> This is also why designers start with greyscale wireframes. Without colour, hierarchy can only come from size, weight, position and space. If the layout passes the squint test in grey, colour will only make it better; if it fails, colour can hide the problem. Try the Greyscale switch in the playground.",
      "<b>How it connects to code.</b> In CSS, hierarchy becomes <code>font-size</code>, <code>font-weight</code>, <code>color</code>, <code>margin</code> and button variants (<code>.btn-primary</code>, <code>.btn-secondary</code>). Heading tags are different: <code>&lt;h1&gt;</code> to <code>&lt;h6&gt;</code> describe the <b>structure</b> of the page (you learned this in Semantic HTML), and CSS sets how big they <b>look</b>. Usually they match, but never pick a heading level just to get a certain size.",
      '<div class="callout"><span>⚠️</span><div><b>Common mistakes</b><ul>'
      + '<li><b>Everything shouts.</b> Several bright buttons, lots of bold, many colours. When everything is emphasised, nothing is.</li>'
      + '<li><b>Two primary buttons</b> side by side, so people hesitate. Pick one; make the other secondary.</li>'
      + '<li><b>Decoration wins.</b> A bright illustration or pattern is louder than the headline.</li>'
      + '<li><b>Important text in pale grey.</b> Error messages and prices need contrast. Body text should reach at least 4.5:1 contrast with its background (WCAG).</li>'
      + '<li><b>Dangerous actions look primary.</b> \"Delete account\" styled like \"Save changes\" leads to accidents.</li>'
      + '<li><b>The main action is out of sight</b> on a phone, pushed below a huge picture.</li>'
      + '</ul></div></div>'
    ],
    keys: ["Hierarchy = the order people see things in; they scan, they don't read.", "Tools: size, weight, colour and contrast, position, space and grouping.", "1-2-3 rule: one main message, one primary action, everything else quieter.", "Squint test: blur the design until you can't read it; the first thing you see should be the most important."],
    hint: "Drag the squint slider until you can't read the text. What do you see first? Apply each fix and squint again. Then switch on Greyscale.",
    quizIntro: "Part A has real design bugs that ship every day: read the situation, spot the problem, pick the fix. Part B reviews the core ideas. Wrong answers explain themselves, so it's fine to guess.",
    quiz: [
      { id: "0", part: "A · Real-world bugs", q: "A landing page has four buttons in the same bright colour: Sign up, Watch demo, See pricing, Contact. Users don't know where to click. What's the fix?", a: ["Make all four bigger", "Keep one primary button (Sign up) in the brand colour and make the others secondary or text links", "Add arrows pointing at all of them"], c: 1, wrong: ["Equal emphasis is the problem; bigger doesn't fix it.", "", "More noise, same confusion."], why: "Hierarchy needs contrast: one clear primary action, quieter secondary ones." },
      { id: "2", part: "A · Real-world bugs", q: "In the squint test, the headline and the button disappear, but a bright decorative illustration stays the most visible thing. What's wrong?", a: ["Nothing, pictures are always welcome", "The decoration is competing with the important content; reduce its size, saturation or contrast", "The blur is too strong"], c: 1, wrong: ["The most visible thing should be the most important thing.", "", "The test is meant to be blurry."], why: "Decoration shouldn't win the attention contest. Calm it down, or make the headline and button stronger." },
      { id: "price", part: "A · Real-world bugs", q: "On a pricing card, the price is the same size and weight as the feature list. People say they can't compare plans quickly. Fix?", a: ["Make the price clearly bigger and bolder than the features", "Put the price in a tooltip", "Write the features in capitals"], c: 0, wrong: ["", "Hiding the most important number makes comparing harder.", "That makes the features louder, not the price."], why: "The price is what people compare first, so it should be number 1 on the card." },
      { id: "error", part: "A · Real-world bugs", q: "A form shows its error message in small, pale grey text far below the field. People keep missing it. What's the best fix?", a: ["Show it right under the field, in a stronger colour with good contrast and an icon", "Make the whole form red", "Show the error only after the page reloads"], c: 0, wrong: ["", "Everything red means nothing stands out, and it's alarming.", "Later and further away is worse."], why: "Position (next to the problem) and contrast make the error visible. Don't rely on colour alone: add an icon or words so colour-blind people see it too." },
      { id: "bold", part: "A · Real-world bugs", q: "A blog post puts every other sentence in bold \"so the important parts stand out\". Readers say it's tiring and they can't tell what matters. Fix?", a: ["Make the bold text red as well", "Bold only a few key terms, and let headings and spacing do the rest", "Use italics instead"], c: 1, wrong: ["Even more emphasis, same problem.", "", "Swapping the style doesn't reduce the amount of emphasis."], why: "Emphasis only works when it's rare. When everything is emphasised, nothing is." },
      { id: "danger", part: "A · Real-world bugs", q: "Settings has \"Save changes\" and \"Delete account\" side by side, both as filled orange buttons. Some users delete their account by accident. Fix?", a: ["Make Save the primary button, and show Delete as a quieter danger button or link, set apart and asking for confirmation", "Swap their positions", "Make both buttons grey"], c: 0, wrong: ["", "They still look equally important, so mistakes continue.", "Now nothing looks clickable or important."], why: "Hierarchy also protects people: the safe, common action is primary; the destructive one is quieter, separated, and confirmed." },
      { id: "fold", part: "A · Real-world bugs", q: "On phones, your shop's \"Add to cart\" button sits below a full-screen product photo, so many people never see it. What helps most?", a: ["Make the photo shorter so the button appears on the first screen, or keep a sticky button at the bottom", "Make the button text longer", "Add a second Add to cart button in the footer"], c: 0, wrong: ["", "Longer text doesn't move the button into view.", "The footer is even further down."], why: "Position is a hierarchy tool. On small screens, the main action must be visible without scrolling, or always within reach." },
      { id: "h4", part: "A · Real-world bugs", q: "A developer used <h4> for a page's subtitle \"because it's the right size\". A screen reader user says the page structure is confusing. Fix?", code: '<h1>Lo-fi coding night</h1>\n<h4>Bring a laptop, we bring the music</h4>', a: ["Use <p class=\"subtitle\"> (it isn't a heading) and set its size in CSS", "Change it to <h6> so it's even smaller", "Add font-size to the <h1> instead"], c: 0, wrong: ["", "Heading levels describe structure, not size. Skipping levels confuses the outline.", "That doesn't fix the wrong heading level."], why: "Visual size comes from CSS. Heading tags describe structure (Semantic HTML). A subtitle is not a new section, so it's a paragraph." },
      { id: "1", part: "B · Core ideas", q: "Why start with greyscale wireframes?", a: ["Colour is expensive", "To make sure structure and hierarchy work before colour can hide problems", "Clients prefer grey"], c: 1, wrong: ["Colour costs nothing to add.", "", "It's about testing the layout, not taste."], why: "Colour can mask a weak layout; greyscale forces hierarchy to come from size, weight, position and space." },
      { id: "strong", part: "B · Core ideas", q: "Which change makes a page title stand out the most?", a: ["Make it clearly bigger and bolder than the text around it", "Change its font to a different one at the same size", "Underline it"], c: 0, wrong: ["", "A different font at the same size and weight barely changes the order people see things in.", "Underlines look like links, which confuses people."], why: "Size and weight are the strongest hierarchy tools." },
      { id: "space", part: "B · Core ideas", q: "You add more empty space around a headline, without changing its size. What happens?", a: ["It looks less important", "It stands out more, because space isolates it", "Nothing; only size matters"], c: 1, wrong: ["Crowded things look less important, not spacious ones.", "", "Space is one of the hierarchy tools."], why: "White space draws attention to what's inside it, like a frame around a painting." },
      { id: "squint", part: "B · Core ideas", q: "What does the squint test tell you?", a: ["Whether the text has spelling mistakes", "What people notice first when they can't read the details", "Whether the page loads fast"], c: 1, wrong: ["You can't read anything when you squint.", "", "It's a visual test, not a speed test."], why: "Blurring removes the words, so only hierarchy is left: size, weight, contrast and position." }
    ],
    mission: { title: "Hierarchy makeover", steps: ["Screenshot a cluttered page or app screen", "Number its elements in the order your eye reads them, then do the squint test", "Redraw it as a greyscale wireframe with one clear focal point and one primary button"] },
    links: [["NN/g: Visual hierarchy in UX", "https://www.nngroup.com/articles/visual-hierarchy-ux-definition/"], ["W3C: Understanding contrast (minimum)", "https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html"], ["Refactoring UI", "https://www.refactoringui.com/"]]
  },
  { id: "grids-spacing", world: "w17", title: "Grids & Spacing", demo: "grid8",
    blurb: "A spacing system makes everything feel intentional.",
    body: [
      "Random spacing (13px here, 22px there) makes a design feel messy even when people can't say why. Most teams use an <b>8-point system</b>: every space and size is a multiple of 8 (with 4 for small adjustments). It's easy to remember and scales cleanly across screens.",
      "<b>Layout grids</b> (12 columns on desktop, 4 on mobile, with consistent gutters and margins) keep elements aligned across a whole page. Use <b>less space inside</b> a group and <b>more space between</b> groups, so related things clearly belong together."
    ],
    keys: ["Use an 8-point spacing scale (4 for fine-tuning).", "Align to a column grid: 12 on desktop, 4 on mobile.", "Small space inside groups, bigger space between them."],
    hint: "Switch between random spacing and the 8-point system, and turn on the grid overlays.",
    quiz: [
      { q: "A developer asks why the card padding is 13px on one card and 18px on another. Best fix?", a: ["Pick whichever looks nicer each time", "Define a spacing scale (4, 8, 16, 24, 32…) and use only those values", "Let the developer decide"], c: 1, wrong: ["That's how inconsistency starts.", "", "Spacing is a design decision; make it a shared system."], why: "A scale makes decisions faster and the product consistent." },
      { q: "Two labels and their inputs feel disconnected in a form. What spacing helps?", a: ["Equal spacing everywhere", "Less space between each label and its input than between form groups", "More space between label and input"], c: 1, wrong: ["Equal spacing hides which things belong together.", "", "That pushes related things apart."], why: "Proximity shows relationships." },
      { q: "How many columns does a typical mobile layout grid use?", a: ["12", "4", "1"], c: 1, wrong: ["12 is typical for desktop.", "", "One column is the content, but the grid underneath usually has 4."], why: "4 columns give enough flexibility on a narrow screen." }
    ],
    mission: { title: "Spacing system", steps: ["Define a spacing scale and a 12/4-column grid in Figma", "Rebuild one screen using only values from the scale", "Write the scale as design tokens (space-1 = 4px, space-2 = 8px…)"] },
    links: [["The 8-point grid", "https://spec.fm/specifics/8-pt-grid"], ["Material Design: Layout grid", "https://m2.material.io/design/layout/responsive-layout-grid.html"]]
  },
  { id: "gestalt", world: "w17", title: "Gestalt & Grouping", demo: "gestalt",
    blurb: "How people's brains group what they see.",
    body: [
      "Gestalt principles describe how people automatically group visual elements. <b>Proximity</b>: things close together seem related. <b>Similarity</b>: things that look alike seem to belong together. <b>Common region</b>: a shared background or border creates a group. <b>Continuity</b>: the eye follows lines and alignments.",
      "These principles do the work that labels and lines would otherwise do. A well-grouped settings page needs fewer dividers; a card grid with a shared style instantly reads as a set. When grouping is wrong, people misread the interface even if every element is beautiful."
    ],
    keys: ["Proximity: close = related.", "Similarity: same look = same kind of thing.", "Common region: a shared container makes a group."],
    hint: "Pick a principle and switch between the broken and fixed versions.",
    quiz: [
      { q: "In a product card, the price sits closer to the next card than to its own product. What happens?", a: ["Nothing", "Users may think the price belongs to the next product", "The price looks bolder"], c: 1, wrong: ["Proximity grouping is automatic; people will misread it.", "", ""], why: "Proximity: elements near each other are seen as a group." },
      { q: "Links and plain text look identical in your app. Which principle fixes it?", a: ["Similarity: give all links the same distinct style", "Continuity", "Closure"], c: 0, wrong: ["", "Continuity is about following lines.", "Closure is about completing shapes."], why: "A consistent link style tells people \"these all behave the same\"." },
      { q: "A settings page has dividers between every row and still feels confusing. Better approach?", a: ["Add more dividers", "Group related settings with spacing or shared cards, and give each group a heading", "Make the text smaller"], c: 1, wrong: ["More lines, more noise.", "", ""], why: "Common region and proximity create clear groups with less clutter." }
    ],
    mission: { title: "Grouping audit", steps: ["Find a screen where grouping confused you", "Name which Gestalt principle is broken", "Redraw it using proximity and common region instead of extra lines"] },
    links: [["Laws of UX", "https://lawsofux.com/"], ["NN/g: Proximity principle", "https://www.nngroup.com/articles/gestalt-proximity/"]]
  },

  /* ---------- Visual Valley ---------- */
  { id: "ui-type", world: "w18", title: "Typography for Interfaces", demo: "uitype",
    blurb: "Choose, size and load type so every screen is easy to read.",
    body: [
      "Most of an interface is text: labels, buttons, messages, lists. That makes <b>typography</b> the biggest single lever on how good a product feels. Good UI type is mostly invisible: people just find the screen easy and calm to read.",
      "<b>An everyday comparison.</b> Picture a ransom note made of letters cut from ten different magazines. Every letter is readable, but the whole thing feels chaotic and a little scary. A page that uses four fonts, five sizes and random weights feels the same way. A well-set book uses one or two typefaces, a few sizes and lots of consistency, and you forget you're reading it.",
      "<b>Choosing a typeface.</b> For UI, pick fonts by job, not by mood:",
      '<div class="tagtable"><table><thead><tr><th>Job</th><th>Good choice</th><th>Why</th></tr></thead><tbody>'
      + '<tr><td><b>Interface and body text</b></td><td>A clear sans-serif: Inter, Nunito, or the system font (<code>system-ui</code>)</td><td>Clean shapes at small sizes, many weights</td></tr>'
      + '<tr><td><b>Headings and brand</b></td><td>A display face with character (Craftpilot uses Fredoka)</td><td>Personality, but only at large sizes</td></tr>'
      + '<tr><td><b>Long reading</b></td><td>The body sans, or a readable serif</td><td>Comfortable for many paragraphs</td></tr>'
      + '<tr><td><b>Code</b></td><td>A monospace font (JetBrains Mono)</td><td>Every character has the same width, so code lines up</td></tr>'
      + '</tbody></table></div>',
      "Before you fall in love with a font, check four things: it supports <b>your languages</b> (Vietnamese needs fonts with full diacritics; Google Fonts lets you filter by language), it has the <b>weights</b> you need, it has a generous <b>x-height</b> (tall lowercase letters read better when small), and look-alike characters such as <b>I l 1</b> and <b>O 0</b> are easy to tell apart.",
      "<b>Pairing.</b> One family is often enough: create hierarchy with size and weight. If you use two, give each a clear role, for example a display face for headings and a sans-serif for everything else, and make them clearly different. Never more than two, plus a monospace for code.",
      '<div class="tagtable"><table><thead><tr><th>Setting</th><th>Good default</th><th>In CSS</th></tr></thead><tbody>'
      + '<tr><td><b>Body size</b></td><td>16px or more; inputs at least 16px so iPhones don\'t zoom in</td><td><code>font-size: 1rem</code></td></tr>'
      + '<tr><td><b>Line height</b></td><td>Body 1.4–1.6; headings 1.1–1.25</td><td><code>line-height: 1.5</code></td></tr>'
      + '<tr><td><b>Line length</b></td><td>About 45–75 characters</td><td><code>max-width: 65ch</code></td></tr>'
      + '<tr><td><b>Weights</b></td><td>2–3, for example regular, semibold, bold</td><td><code>font-weight: 400 / 600 / 800</code></td></tr>'
      + '<tr><td><b>Size steps</b></td><td>A scale with a ratio around 1.2–1.25 for UI (see Typography &amp; Scale)</td><td><code>font-size: 1.25rem</code>, <code>1.563rem</code>…</td></tr>'
      + '<tr><td><b>Small caps labels</b></td><td>Short, small, bold, with extra letter spacing</td><td><code>letter-spacing: .08em</code></td></tr>'
      + '<tr><td><b>Numbers in lists and tables</b></td><td>Every digit the same width, so columns line up</td><td><code>font-variant-numeric: tabular-nums</code></td></tr>'
      + '</tbody></table></div>',
      "<b>In code.</b> Use <code>rem</code> for font sizes: people who raise their browser's default text size then get bigger text everywhere. Align most text to the left; centre only short headings. Newer browsers support <code>text-wrap: balance</code>, which evens out the lines of a heading.",
      "<b>Loading fonts.</b> Every weight and style is a separate file to download. Use 2–3 weights, or one <b>variable font</b> that holds every weight in a single file. Add <code>font-display: swap</code> so text shows immediately in a fallback font instead of staying invisible while the font loads. The system font costs nothing to load.",
      '<div class="callout"><span>⚠️</span><div><b>Common mistakes</b><ul>'
      + '<li><b>Too many fonts</b>, or a display font used for body text.</li>'
      + '<li><b>Small, tight body text</b>: 13px with a line height of 1.1.</li>'
      + '<li><b>Lines across the whole screen</b>, so readers lose their place.</li>'
      + '<li><b>Centred paragraphs</b>: every line starts somewhere new, so they\'re hard to scan.</li>'
      + '<li><b>Inputs under 16px</b>: iPhones zoom the page when you tap them.</li>'
      + '<li><b>A font missing your language\'s accents</b>, so some letters appear in a different fallback font.</li>'
      + '</ul></div></div>'
    ],
    keys: ["Choose fonts by job: a clear sans for UI, a display face only for big headings, monospace for code.", "Check languages, weights, x-height and look-alike characters before choosing.", "Body 16px+, line height 1.4–1.6, lines of 45–75 characters, 2–3 weights.", "Load few files: 2–3 weights or one variable font, with font-display: swap."],
    hint: "Adjust the type settings for the card and watch the readability checks turn green.",
    quizIntro: "Part A has real typography bugs that ship every day: read the situation, spot the problem, pick the fix. Part B reviews the core ideas. Wrong answers explain themselves, so it's fine to guess.",
    quiz: [
      { id: "0", part: "A · Real-world bugs", q: "A product page uses 4 different fonts to look interesting. Users say it feels messy. Fix?", a: ["Add a fifth font for headings", "Use one family and create hierarchy with size and weight", "Make everything bold"], c: 1, wrong: ["More fonts, more mess.", "", "If everything is bold, nothing is."], why: "Consistency reads as quality; hierarchy comes from contrast in size and weight." },
      { id: "1", part: "A · Real-world bugs", q: "Article text runs across a 1400px-wide screen. What should you do?", a: ["Use a smaller font", "Limit the text column to about 65 characters wide (max-width: 65ch)", "Justify the text"], c: 1, wrong: ["Smaller makes it worse.", "", "Justified text creates uneven gaps and still has long lines."], why: "Long lines make it hard to find the start of the next line." },
      { id: "2", part: "A · Real-world bugs", q: "Help text under inputs is light grey #BBB on white and hard to read. Fix?", a: ["Make it italic", "Darken it until it passes 4.5:1 contrast", "Make it smaller so it's less noticeable"], c: 1, wrong: ["Italics don't fix contrast.", "", "Less readable is the opposite of the goal."], why: "Secondary doesn't mean unreadable: it still needs to pass contrast (see the Contrast lesson)." },
      { id: "zoom", part: "A · Real-world bugs", q: "When users tap your search field on an iPhone, the whole page zooms in and they have to pinch back out. The input's font-size is 14px. Fix?", a: ["Set the input's font-size to at least 16px", "Disable zooming for the whole site", "Make the input wider"], c: 0, wrong: ["", "Blocking zoom hurts people who need to enlarge text.", "Width doesn't affect the zoom."], why: "iPhones zoom into form fields with text smaller than 16px. 16px avoids it without blocking zoom." },
      { id: "caps", part: "A · Real-world bugs", q: "Section labels like \"YOUR WEEKLY REVIEW SCHEDULE\" are in tight capitals and feel hard to read. What helps most?", a: ["Make them bigger and bolder", "Keep them short, and add a little letter spacing (about .05–.12em)", "Use a script font"], c: 1, wrong: ["Bigger capitals shout louder; they're still cramped.", "", "Script capitals are even harder to read."], why: "Capitals have no ascenders or descenders, so words lose their shape; spacing and brevity bring readability back." },
      { id: "nums", part: "A · Real-world bugs", q: "In your price list, the prices don't line up and the total \"jumps\" sideways when it updates. Fix?", a: ["Use font-variant-numeric: tabular-nums so every digit has the same width", "Use a bigger font for prices", "Add spaces between digits"], c: 0, wrong: ["", "Size doesn't make digits equal width.", "That breaks copying and screen readers."], why: "Tabular figures make columns of numbers line up and stop changing numbers from jiggling." },
      { id: "swap", part: "A · Real-world bugs", q: "On slow connections, your headings are invisible for a few seconds until the web font arrives. Fix?", a: ["Add font-display: swap to the @font-face", "Make the font file bigger", "Hide the whole page until the font loads"], c: 0, wrong: ["", "Bigger files load slower.", "That makes the wait worse."], why: "swap shows text in a fallback font right away, then switches when the web font is ready." },
      { id: "files", part: "A · Real-world bugs", q: "Your page downloads 9 font files: 8 weights of the body font plus italics. It loads slowly on phones. Fix?", a: ["Keep 2–3 weights, or use one variable font file", "Load them all at the bottom of the page", "Convert the fonts to images"], c: 0, wrong: ["", "They still all download.", "Images of text can't be selected, translated or read by screen readers."], why: "Each weight is a file. Fewer files, or one variable font, loads much faster." },
      { id: "viet", part: "A · Real-world bugs", q: "In the Vietnamese version of your app, letters like \"ữ\" and \"ặ\" appear in a different font from the rest of the word. Why?", a: ["The text is too long", "The chosen font doesn't include full Vietnamese characters, so the browser uses a fallback for them", "Vietnamese can't be shown on the web"], c: 1, wrong: ["Length has nothing to do with it.", "", "It works fine with a font that supports it."], why: "Check language support when you choose a font, or include the font's Vietnamese subset." },
      { id: "lh", part: "B · Core ideas", q: "Which line heights fit best?", a: ["Body 1.5, headings 1.15", "Body 1.1, headings 1.6", "Everything 2"], c: 0, wrong: ["", "That's reversed: tight body text is hard to read, and loose headings fall apart when they wrap.", "Double spacing wastes space and breaks up headings."], why: "Body text needs room between lines; big headings need less." },
      { id: "rem", part: "B · Core ideas", q: "Why set font sizes in rem instead of px?", a: ["rem loads faster", "Text then grows when people raise their browser's default text size", "px doesn't work on phones"], c: 1, wrong: ["Units don't change loading speed.", "", "px works everywhere; it just ignores the user's preference."], why: "1rem follows the root font size, so a user's larger default text size carries through your design." },
      { id: "pair", part: "B · Core ideas", q: "What's a good rule for pairing fonts?", a: ["Use as many as you like if they're pretty", "One family is often enough; if you use two, give them clearly different roles", "Pick two that look almost the same"], c: 1, wrong: ["Many fonts look chaotic.", "", "Near-identical fonts look like a mistake, not a choice."], why: "Clear roles (display for headings, sans for the rest) make pairing feel intentional." }
    ],
    mission: { title: "Type system for UI", steps: ["Pick one UI font family (check it supports Vietnamese) and define 6 text styles: Display, H1, H2, Body, Small, Label", "Apply them to a settings screen with rem sizes, line heights and a 65ch text column", "Check every text colour for 4.5:1 contrast and load only the weights you use"] },
    links: [["MDN: font-display", "https://developer.mozilla.org/en-US/docs/Web/CSS/@font-face/font-display"], ["MDN: Variable fonts guide", "https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_fonts/Variable_fonts_guide"], ["MDN: font-variant-numeric", "https://developer.mozilla.org/en-US/docs/Web/CSS/font-variant-numeric"], ["Practical Typography", "https://practicaltypography.com/"]]
  },
  { id: "ui-color", world: "w18", title: "Choosing a Colour Palette", demo: "uicolor",
    blurb: "Build a small colour system where every colour has a job.",
    body: [
      "A UI palette is not a set of pretty colours. It's a small <b>system</b>: a few colours, each with a <b>job</b>. Neutrals carry most of the screen, one brand colour marks what matters, and a few <b>semantic</b> colours tell people \"success\", \"careful\" or \"something went wrong\".",
      "<b>An everyday comparison.</b> Traffic lights work because everyone knows what each colour means, and because there are only three. A school uniform is mostly one calm base colour with one small badge in the school colour, so the badge stands out. A good UI palette works the same way: few colours, clear meanings, and the accent used sparingly.",
      "<b>Step by step:</b>",
      '<ol class="steps-list">'
      + '<li><b>Pick one brand colour.</b> Decide how the product should feel (calm, playful, trustworthy) and who it\'s for. Look at competitors so you don\'t blend in. One colour is enough.</li>'
      + '<li><b>Build a ramp</b> of about 10 shades, from 50 (lightest) to 900 (darkest), by changing mostly the <b>lightness</b>. Build it in OKLCH so the steps look even across hues (see Color Theory).</li>'
      + '<li><b>Make neutrals</b> for backgrounds, borders and text: greys with a tiny bit of your brand hue mixed in. Pure grey often looks cold and flat next to a warm brand.</li>'
      + '<li><b>Add semantic colours</b>: success (green), warning (amber), danger (red), info (blue), each with its own ramp. Keep them clearly different from your brand colour.</li>'
      + '<li><b>Give every colour a role</b> (a token) instead of using shades at random. See the table below.</li>'
      + '<li><b>Test it</b>: check every text pair for contrast (the Contrast lesson), make sure meaning never depends on colour alone, and make a dark-mode version with its own shades.</li>'
      + '</ol>',
      '<div class="tagtable"><table><thead><tr><th>Role (token)</th><th>Typical shade</th><th>Used for</th></tr></thead><tbody>'
      + '<tr><td><code>--color-bg</code></td><td>neutral 50 or white</td><td>The page background</td></tr>'
      + '<tr><td><code>--color-surface</code></td><td>white or neutral 100</td><td>Cards, sheets, inputs</td></tr>'
      + '<tr><td><code>--color-border</code></td><td>neutral 300–400</td><td>Dividers, input borders (3:1 for controls)</td></tr>'
      + '<tr><td><code>--color-text</code> / <code>--color-muted</code></td><td>neutral 900 / 600</td><td>Main text / secondary text (both 4.5:1)</td></tr>'
      + '<tr><td><code>--color-primary</code></td><td>brand 500–600</td><td>The main button, links, selected items</td></tr>'
      + '<tr><td><code>--color-on-primary</code></td><td>white or neutral 900</td><td>Text on the primary colour, whichever passes contrast</td></tr>'
      + '<tr><td><code>--color-danger</code> (and success, warning, info)</td><td>50 background, 300 border, 700–800 text</td><td>Alerts, badges, error messages</td></tr>'
      + '</tbody></table></div>',
      "<b>The 60-30-10 rule.</b> About 60% of the screen is neutral, 30% a supporting colour (often a lighter neutral or a soft brand shade), and only 10% the strong accent. The accent works <b>because</b> it's rare: if everything is brand-coloured, nothing stands out.",
      "<b>Colour meaning depends on context.</b> In most interfaces red means danger or error and green means success. But colours carry cultural meanings too: in Vietnam and China, red and gold mean luck and celebration, which is why Tết designs are full of red. Use colour meanings consistently inside your product, and always add an icon or words so the meaning never relies on colour alone.",
      "<b>In code.</b> Store your palette as CSS custom properties (<code>--color-primary: oklch(0.62 0.17 40);</code>) and let components use the <b>role</b> tokens, never raw hex values. Then dark mode, or a new theme, is just a new set of values for the same tokens (see Design Tokens).",
      '<div class="callout"><span>⚠️</span><div><b>Common mistakes</b><ul>'
      + '<li><b>Brand colour everywhere</b>: headings, icons, borders and buttons all in the brand colour, so the main button disappears.</li>'
      + '<li><b>Too many colours</b>: every category gets its own bright colour and nothing means anything.</li>'
      + '<li><b>Brand and danger look the same</b>, so brand elements look like errors.</li>'
      + '<li><b>Shades picked by eye or in HSL</b>, so some look much brighter than others and fail contrast.</li>'
      + '<li><b>Dark mode by inverting colours</b>, which makes brand colours glow and breaks shadows.</li>'
      + '<li><b>Random hover colours</b> instead of the next shade in the ramp.</li>'
      + '</ul></div></div>'
    ],
    keys: ["A palette is a system: neutrals, one brand colour, semantic colours, each with a ramp of shades.", "Give colours roles (tokens) like --color-primary; components use roles, never raw hex.", "60-30-10: mostly neutral, accent sparingly.", "Test every pair for contrast, never rely on colour alone, and plan dark mode."],
    hint: "Pick a brand hue and watch the whole system and the sample UI update. Notice which shades the alerts use.",
    quizIntro: "Part A has real colour problems that ship every day: read the situation, spot the problem, pick the fix. Part B reviews the core ideas. Wrong answers explain themselves, so it's fine to guess.",
    quiz: [
      { id: "0", part: "A · Real-world bugs", q: "Errors are shown only by turning the input border red. What's the problem?", a: ["Red is too bright", "Colour-blind users may miss it; add an icon and an error message", "Borders can't be red"], c: 1, wrong: ["The shade isn't the issue; relying on colour alone is.", "", "Red borders are fine, as long as they're not the only signal."], why: "Never use colour alone to carry meaning." },
      { id: "1", part: "A · Real-world bugs", q: "Your app uses the brand colour on every heading, icon and button. The primary button doesn't stand out. Fix?", a: ["Make the brand colour brighter", "Use mostly neutrals and save the brand colour for primary actions and key highlights", "Use a gradient"], c: 1, wrong: ["Brighter everywhere is still everywhere.", "", "A gradient everywhere is just as loud."], why: "Accent colours work because they're rare: 60-30-10." },
      { id: "2", part: "A · Real-world bugs", q: "Why does each semantic colour need several shades?", a: ["For variety", "You need a light background, a border and dark readable text for the same alert or badge", "Design tools require it"], c: 1, wrong: ["It's about function, not variety.", "", "It's a design need, not a tool rule."], why: "One shade can't be both a soft background and readable text." },
      { id: "grey", part: "A · Real-world bugs", q: "Your brand is a warm orange, but the backgrounds and text use pure greys (#808080 style). The app feels cold and a bit flat. Fix?", a: ["Remove all greys", "Tint the neutrals slightly with the brand hue", "Use pure black and white only"], c: 1, wrong: ["You need neutrals for most of the screen.", "", "That's even harsher."], why: "A touch of the brand hue in the greys ties the whole palette together." },
      { id: "rainbow", part: "A · Real-world bugs", q: "A dashboard gives each of its 9 categories its own bright colour. Users can't tell what's important. What helps most?", a: ["Add 3 more colours", "Use neutrals for most things, one accent for what matters, and labels instead of colour codes", "Make every colour darker"], c: 1, wrong: ["More colours, less meaning.", "", "Darker but still 9 competing colours."], why: "Colour should signal importance or meaning, not decorate every item." },
      { id: "brandred", part: "A · Real-world bugs", q: "Your brand colour is red, and error messages are red too. Testers think your promo banners are warnings. Fix?", a: ["Make errors clearly different (a distinct red shade plus an icon and words) and use the brand red sparingly", "Make errors blue", "Remove the error messages"], c: 0, wrong: ["", "People expect errors to look like danger; blue confuses that.", "People still need to know what went wrong."], why: "When brand and danger share a hue, separate them with shade, icons and words, and limit where the brand red appears." },
      { id: "hsl", part: "A · Real-world bugs", q: "You built every colour at HSL lightness 50%. The yellow looks far brighter than the blue, and yellow text fails contrast. Why?", a: ["Yellow is a broken colour", "HSL lightness doesn't match how bright colours look; build ramps in OKLCH and check each pair", "Screens can't show yellow"], c: 1, wrong: ["It's the colour model, not the colour.", "", "They can; the model is the problem."], why: "OKLCH's L matches perceived lightness, so equal L looks equally bright across hues." },
      { id: "dark", part: "A · Real-world bugs", q: "You made dark mode by inverting every colour. Brand colours glow and shadows look strange. What's better?", a: ["Define dark-mode values for each token: dark surfaces, lighter text, adjusted accents", "Invert twice", "Use the light theme at night"], c: 0, wrong: ["", "That's just the light theme again.", "People choose dark mode for a reason."], why: "Dark mode is its own palette for the same roles, not a filter." },
      { id: "hover", part: "A · Real-world bugs", q: "A designer picked a purple hover colour for an orange button \"for fun\". It looks like a different button. What's the usual rule?", a: ["Use the next shade in the same ramp (for example 600 to 700)", "Pick any colour that contrasts", "Remove hover states"], c: 0, wrong: ["", "A different hue makes it look like a different control.", "Hover feedback helps mouse users."], why: "States (hover, pressed) are shades of the same colour, so the button stays recognisable." },
      { id: "ramp", part: "B · Core ideas", q: "What is a colour ramp?", a: ["A gradient background", "A set of shades of one colour, from very light (50) to very dark (900)", "A list of brand colours"], c: 1, wrong: ["Gradients are decoration; a ramp is a set of separate shades.", "", "A ramp is many shades of one colour."], why: "Ramps give you backgrounds, borders, text and states from one colour." },
      { id: "tokens", part: "B · Core ideas", q: "Why should components use role tokens like --color-danger instead of values like --red-600?", a: ["They're shorter", "You can change the value (or switch to dark mode) without touching every component", "Browsers require it"], c: 1, wrong: ["Shorter isn't the point.", "", "It's a design system practice, not a browser rule."], why: "Roles describe the job; values can change behind them." },
      { id: "6030", part: "B · Core ideas", q: "What does the 60-30-10 rule mean?", a: ["60 colours, 30 fonts, 10 icons", "About 60% neutral, 30% supporting colour, 10% strong accent", "Use 60% brand colour"], c: 1, wrong: ["It's only about colour proportions.", "", "That's the opposite: the brand accent is the smallest part."], why: "Mostly calm, a little accent: that's what makes the accent visible." }
    ],
    mission: { title: "Build a colour system", steps: ["Pick one brand colour and build neutral, primary and 4 semantic ramps (50–900) in OKLCH", "Turn them into role tokens (--color-bg, --color-text, --color-primary…) and design success, warning, error and info alerts", "Check every text/background pair for 4.5:1 contrast, then make a dark-mode set of values"] },
    links: [["MDN: oklch()", "https://developer.mozilla.org/en-US/docs/Web/CSS/color_value/oklch"], ["MDN: Using CSS custom properties", "https://developer.mozilla.org/en-US/docs/Web/CSS/Using_CSS_custom_properties"], ["Refactoring UI: Building your colour palette", "https://www.refactoringui.com/previews/building-your-color-palette"], ["Radix Colors", "https://www.radix-ui.com/colors"]]
  },
  { id: "ui-contrast", world: "w18", title: "Contrast", demo: "uicontrast",
    blurb: "Make every word, border and icon easy to see, for everyone, everywhere.",
    body: [
      "<b>Contrast</b> is the difference in lightness between something and what's behind it: text on a background, a border around an input, an icon on a button. Low contrast makes things hard to see for <b>everyone</b>: people with low vision, older eyes, colour blindness, a cheap screen, or a phone in bright sunlight.",
      "<b>An everyday comparison.</b> Road signs use black on yellow or white on blue, so you can read them from far away, in rain, at night. Now imagine a sign in light grey on white. It's still \"there\", but you'd miss it at the speed you drive. People move through apps at that speed too: they scan, they don't study.",
      "<b>The rules.</b> Contrast is measured as a <b>ratio</b>, from <b>1:1</b> (the same colour, invisible) to <b>21:1</b> (black on white). The Web Content Accessibility Guidelines (WCAG) set the minimums most companies and many laws use. Level AA is the normal target:",
      '<div class="tagtable"><table><thead><tr><th>What</th><th>AA minimum</th><th>Examples</th></tr></thead><tbody>'
      + '<tr><td><b>Normal text</b></td><td><b>4.5:1</b></td><td>Body text, labels, help text, placeholders, links, button text</td></tr>'
      + '<tr><td><b>Large text</b>: 24px and up, or about 19px bold and up</td><td><b>3:1</b></td><td>Big headings, large numbers</td></tr>'
      + '<tr><td><b>UI parts and graphics</b> (\"non-text contrast\")</td><td><b>3:1</b> against what\'s next to them</td><td>Input borders, focus rings, checkboxes, icons that carry meaning, chart lines</td></tr>'
      + '<tr><td><b>AAA (enhanced)</b></td><td>7:1 normal, 4.5:1 large</td><td>Long reading, apps for older users</td></tr>'
      + '<tr><td><b>No requirement</b></td><td>none</td><td>Disabled controls, logos, pure decoration</td></tr>'
      + '</tbody></table></div>',
      "<b>How to check it.</b> In Chrome or Edge DevTools, inspect a text element and click the colour swatch next to <code>color</code>: the colour picker shows the <b>contrast ratio</b> with ticks for AA and AAA. Firefox's Accessibility panel can check a whole page. While designing, use a contrast checker or a Figma plugin, and the playground below.",
      "<b>How to fix a failing pair.</b> Change the <b>lightness</b>, not the hue: make the text darker or the background lighter (or the other way round in dark mode). Moving the L value in OKLCH keeps your brand's hue while fixing contrast. A bright brand colour like orange or yellow usually needs <b>dark text</b> on top, not white.",
      "<b>Tricky places.</b> <b>Text on photos</b>: add a dark overlay (a \"scrim\") or put the text on a solid panel. <b>Dark mode</b>: don't reuse your light-mode colours; a dark blue that passes on white fails on a near-black background, so pick lighter shades. Very pure white on pure black can glare, so many apps use an off-white on a very dark grey, which still passes easily. And remember: contrast is about lightness, so <b>never use colour alone</b> to show meaning; add an icon or words.",
      '<div class="callout"><span>⚠️</span><div><b>Common mistakes</b><ul>'
      + '<li><b>Pale grey help text</b>, like <code>#9CA3AF</code> on white (2.5:1). Use <code>#6B7280</code> (4.8:1) or darker.</li>'
      + '<li><b>White text on a bright button</b>: white on <code>#FF8A5B</code> is only 2.3:1. Dark text <code>#22324A</code> on it is 5.6:1.</li>'
      + '<li><b>Invisible input borders</b>: <code>#E5E7EB</code> on white is 1.2:1, so people can\'t see where to type. Borders need 3:1.</li>'
      + '<li><b>Placeholders as the only hint</b>, in very light grey. Placeholder text is still text: 4.5:1, and use a real label too.</li>'
      + '<li><b>A pale focus ring</b> that keyboard users can\'t find. Focus indicators need 3:1.</li>'
      + '<li><b>Dark mode with light-mode colours</b>: <code>#1D4ED8</code> passes on white (6.7:1) but fails on <code>#0F172A</code> (2.7:1).</li>'
      + '</ul></div></div>'
    ],
    keys: ["Contrast = difference in lightness; ratios go from 1:1 to 21:1.", "AA: normal text 4.5:1, large text 3:1, borders, icons and focus rings 3:1.", "Check in DevTools' colour picker; fix by changing lightness, not hue.", "Bright brand colours need dark text; dark mode needs its own lighter shades."],
    hint: "Pick a situation, then drag the lightness slider until it passes. Switch on Sunlight to see why contrast matters on a phone outdoors.",
    quizIntro: "Part A has real contrast bugs that ship every day: read the situation, spot the problem, pick the fix. Part B reviews the rules. Wrong answers explain themselves, so it's fine to guess.",
    quiz: [
      { id: "help", part: "A · Real-world bugs", q: "Help text under a form field is #9CA3AF on white (2.5:1). Users say it's hard to read. Fix?", a: ["Make it italic", "Darken it to at least 4.5:1, for example #6B7280 (4.8:1)", "Make it smaller so it's less distracting"], c: 1, wrong: ["Italics don't change lightness, so the contrast stays 2.5:1.", "", "Smaller and still pale makes it even harder to read."], why: "Secondary text can be lighter than body text, but it must still reach 4.5:1." },
      { id: "button", part: "A · Real-world bugs", q: "Your primary button is brand orange #FF8A5B with white text (2.3:1). What's the best fix that keeps the brand colour?", a: ["Use dark text, for example #22324A (5.6:1)", "Make the white text bold", "Add a white text shadow"], c: 0, wrong: ["", "16px bold text isn't \"large\", so it still needs 4.5:1.", "A light shadow makes light text even harder to read."], why: "Bright, light brand colours (orange, yellow, light green) need dark text on top." },
      { id: "border", part: "A · Real-world bugs", q: "Input borders are #E5E7EB on white (1.2:1). In testing, people don't notice there's a field to type in. What rule applies?", a: ["Normal text, 4.5:1", "Non-text contrast: the border needs 3:1 against the background", "No rule, borders are decoration"], c: 1, wrong: ["Borders aren't text, so a lower 3:1 minimum applies.", "", "A border that shows where to type is part of the control, not decoration."], why: "Something like #8A94A6 (3.1:1) still looks soft but shows the field clearly." },
      { id: "photo", part: "A · Real-world bugs", q: "Your hero puts white text on a photo of a bright sky. Parts of the headline disappear. Fix?", a: ["Make the text bigger", "Add a dark overlay (scrim) behind the text, or put the text on a solid panel", "Move the text to the brightest part of the photo"], c: 1, wrong: ["Bigger white text on a light sky is still white on light.", "", "That's exactly where contrast is lowest."], why: "A scrim gives the text a stable, dark background whatever the photo looks like." },
      { id: "placeholder", part: "A · Real-world bugs", q: "A login form only shows very light grey placeholders (#CBD5E0, 1.5:1) and no labels. What should change?", a: ["Nothing, placeholders are allowed to be faint", "Add real labels, and make placeholder text reach 4.5:1 if you keep it", "Remove the placeholders and the labels"], c: 1, wrong: ["Placeholder text is still text people need to read.", "", "Then people don't know what to type at all."], why: "Labels stay visible while typing; any text you keep must be readable." },
      { id: "focus", part: "A · Real-world bugs", q: "Keyboard users can't see which button is focused. The focus ring is #BFDBFE on white (1.4:1). Fix?", a: ["Remove the focus ring; mouse users don't need it", "Use a focus ring with at least 3:1 against the background, for example #2563EB (5.2:1)", "Only show focus on hover"], c: 1, wrong: ["Then keyboard users are completely lost.", "", "Keyboard users don't hover."], why: "Focus indicators are UI parts, so they need 3:1 to be found." },
      { id: "dark", part: "A · Real-world bugs", q: "In dark mode, links still use #1D4ED8 (6.7:1 on white), on a #0F172A background. People can barely see them. Why?", a: ["Links can't be blue in dark mode", "On the dark background the same blue is only 2.7:1; use a lighter shade such as #60A5FA (7.0:1)", "Dark mode doesn't need contrast"], c: 1, wrong: ["Blue is fine, but the shade must change.", "", "Contrast rules apply to every theme."], why: "Contrast depends on both colours. Dark mode needs its own, lighter text and accent shades." },
      { id: "large", part: "A · Real-world bugs", q: "A 32px bold heading uses #8A94A6 on white (3.1:1). A reviewer calls it a contrast bug. Is it?", a: ["Yes, everything needs 4.5:1", "No, it passes AA because large text needs 3:1; but the same colour would fail for body text", "No, headings are decoration"], c: 1, wrong: ["Large text has a lower minimum: 3:1.", "", "Headings are content; they just have a lower minimum when large."], why: "Know which rule applies: 24px+ (or about 19px+ bold) is large text." },
      { id: "range", part: "B · The rules", q: "What's the range of contrast ratios?", a: ["0 to 100", "1:1 (same colour) to 21:1 (black on white)", "1:1 to 10:1"], c: 1, wrong: ["Contrast ratios aren't percentages.", "", "Black on white goes all the way to 21:1."], why: "4.5:1 is the AA minimum for normal text; 7:1 is AAA." },
      { id: "largedef", part: "B · The rules", q: "What counts as \"large text\" in WCAG?", a: ["Any heading", "About 24px and up, or about 19px and up if bold", "Anything over 16px"], c: 1, wrong: ["A small heading is not large text.", "", "16–23px regular text is still normal text."], why: "WCAG defines it as 18pt, or 14pt bold, which is about 24px or 18.7px bold." },
      { id: "nontext", part: "B · The rules", q: "Which of these needs 3:1 contrast?", a: ["A decorative background blob", "A search icon that is the only label on a button", "A company logo"], c: 1, wrong: ["Pure decoration has no requirement.", "", "Logos are exempt."], why: "Icons that carry meaning, borders of controls and focus rings are non-text content that people must see." },
      { id: "fix", part: "B · The rules", q: "A brand-coloured link fails contrast. What's the best way to fix it while keeping the brand?", a: ["Switch to a completely different hue", "Keep the hue and change the lightness, for example a darker shade from the same colour ramp", "Add an underline only"], c: 1, wrong: ["You'd lose the brand for no reason.", "", "Underlines help show it's a link, but the text still needs 4.5:1."], why: "Contrast comes from lightness. Darker or lighter shades of the same hue keep the brand feel." }
    ],
    mission: { title: "Contrast audit", steps: ["Open one of your apps and check 5 text colours with the DevTools colour picker", "Check input borders, focus rings and icons for 3:1", "Fix every failing pair by changing lightness, then check dark mode too"] },
    links: [["W3C: Understanding contrast (minimum)", "https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html"], ["W3C: Understanding non-text contrast", "https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html"], ["web.dev: Color and contrast", "https://web.dev/learn/accessibility/color-contrast"], ["WebAIM: Contrast checker", "https://webaim.org/resources/contrastchecker/"]]
  },
  { id: "ui-states", world: "w18", title: "States & Feedback", demo: "states",
    blurb: "Design every state, not just the happy one.",
    body: [
      "Junior designs show the perfect screen; real products need every <b>state</b>. Interactive elements need default, hover, focus, pressed and disabled states. Screens need <b>empty</b>, <b>loading</b>, <b>error</b>, <b>partial</b> and <b>success</b> states.",
      "Missing states are the most common reason developers have to guess, and guesses create inconsistent products. Good <b>feedback</b> tells people what happened: a button shows it's working, a form explains what went wrong and how to fix it, an empty state explains what to do first."
    ],
    keys: ["Components: default, hover, focus, pressed, disabled, loading.", "Screens: empty, loading, error, partial, success.", "Every action gets visible feedback."],
    hint: "Step through the states of the sign-up form. Which ones do designs usually forget?",
    quiz: [
      { q: "A developer asks: \"What does the list look like with no items?\" Your design doesn't show it. What's missing?", a: ["A loading state", "An empty state", "A hover state"], c: 1, wrong: ["", "", ""], why: "Empty states are often forgotten, and they're a great place to guide new users." },
      { q: "A user clicks \"Pay\" and nothing seems to happen for 3 seconds, so they click again. What should the design include?", a: ["A bigger button", "A loading state that shows progress and prevents double clicks", "A success sound"], c: 1, wrong: ["", "", ""], why: "Feedback prevents duplicate actions and anxiety." },
      { q: "A good error message…", a: ["Says \"Error 422\"", "Says what went wrong and how to fix it, next to the problem", "Is a red popup that disappears after 2 seconds"], c: 1, wrong: ["Codes mean nothing to users.", "", "People might miss it, and it doesn't show where the problem is."], why: "Errors should be specific, helpful and placed where the problem is." }
    ],
    mission: { title: "State inventory", steps: ["Pick one screen you've designed or like", "Design its empty, loading, error and success states", "Design every state of its main button and input"] },
    links: [["NN/g: Error message guidelines", "https://www.nngroup.com/articles/error-message-guidelines/"], ["NN/g: Empty states", "https://www.nngroup.com/articles/empty-state-interface-design/"]]
  },

  /* ---------- Handoff Harbor ---------- */
  { id: "components-variants", world: "w19", title: "Components & Variants", demo: "variants",
    blurb: "Design once, reuse everywhere, change in one place.",
    body: [
      "In tools like Figma, a <b>component</b> is a reusable element: change the main component and every copy updates. <b>Variants</b> group versions of a component by <b>properties</b> such as size, type and state, which map directly to the props developers use in code.",
      "Be careful: every property multiplies the variants (3 sizes × 3 types × 4 states = 36). Keep properties few and meaningful, name them the way developers name props, and use <b>auto layout</b> so components resize correctly with their content."
    ],
    keys: ["Components: one source, many copies.", "Variant properties = code props (size, type, state).", "Properties multiply; keep them few and meaningful."],
    hint: "Turn component properties on and off and watch how many variants you'd need to design.",
    quiz: [
      { q: "Your button has 4 sizes, 5 types, 5 states and an icon on/off option. How many variants is that?", a: ["18", "200", "100"], c: 1, wrong: ["That's adding, not multiplying.", "", "Don't forget the icon option doubles it."], why: "4 × 5 × 5 × 2 = 200. That's why teams keep properties to what's really needed." },
      { q: "Why name variant properties like code props (size, variant, disabled)?", a: ["It looks technical", "Designers and developers can talk about the same thing, and handoff maps directly to code", "Figma requires it"], c: 1, wrong: ["", "", ""], why: "A shared vocabulary removes translation mistakes." },
      { q: "A button component breaks when its label is longer. What feature fixes this in Figma?", a: ["Auto layout", "Groups", "Masks"], c: 0, wrong: ["", "Groups don't resize with content.", "Masks hide content, they don't resize it."], why: "Auto layout makes components grow with their content, like flexbox." }
    ],
    mission: { title: "Component set", steps: ["Build a button component in Figma with size, variant and state properties", "Use auto layout so it handles long labels", "Build an input component the same way and use both in a form"] },
    links: [["Figma: Create and use variants", "https://help.figma.com/hc/en-us/articles/360056440594-Create-and-use-variants"], ["Figma: Guide to auto layout", "https://help.figma.com/hc/en-us/articles/360040451373-Guide-to-auto-layout"]]
  },
  { id: "prototyping", world: "w19", title: "Prototyping & Interaction", demo: "proto",
    blurb: "Make it clickable so people can try it before it's built.",
    body: [
      "A <b>prototype</b> links screens together so people can click through a flow. Low-fidelity prototypes test the flow; high-fidelity ones test details like motion and microcopy. Prototype only what you need to learn: a full app prototype is rarely worth it.",
      "Transitions communicate meaning: <b>slide</b> shows moving forward or back, <b>dissolve</b> shows a change in place, <b>smart animate</b> shows how one element becomes another. Keep them short (200–300ms), consistent, and respectful of reduced motion."
    ],
    keys: ["Prototype just enough to answer your question.", "Transitions should mean something: forward, back, transform.", "Keep motion short and consistent."],
    hint: "Click through the tiny prototype. Change the transition and duration and feel the difference.",
    quiz: [
      { q: "You want to test whether users understand a new 3-step booking flow. What should you build?", a: ["A full high-fidelity app prototype", "A simple clickable prototype of just those 3 steps", "Static screenshots in a slide deck"], c: 1, wrong: ["Too slow and expensive for this question.", "", "People need to click to reveal flow problems."], why: "Prototype just enough to learn what you need." },
      { q: "Going to the next step in a wizard, which transition makes most sense?", a: ["Slide from right to left", "A random spin", "No change at all"], c: 0, wrong: ["", "Motion should carry meaning, not decoration.", "Instant changes can work, but slide shows forward progress."], why: "Sliding forward matches the mental model of moving ahead." },
      { q: "A good duration for most UI transitions?", a: ["50ms", "200–300ms", "1–2 seconds"], c: 1, wrong: ["Too fast to notice.", "", "Feels slow and blocks the user."], why: "Noticeable but never in the way." }
    ],
    mission: { title: "Clickable flow", steps: ["Prototype a 3-screen flow in Figma (low fidelity first)", "Add meaningful transitions between the screens", "Ask a friend to complete the task without your help, and watch silently"] },
    links: [["Figma: Prototyping guide", "https://help.figma.com/hc/en-us/articles/360040314193-Guide-to-prototyping-in-Figma"], ["Material Design: Motion", "https://m3.material.io/styles/motion/overview"]]
  },
  { id: "usability-testing", world: "w19", title: "Usability Testing", demo: "usability",
    blurb: "Watch real people use it. They'll find what you can't.",
    body: [
      "You can't judge your own design objectively; you know too much. In a <b>usability test</b>, you give a person a realistic task (\"find the delivery cost for this order\"), stay silent, and watch where they hesitate or fail. Ask them to think aloud.",
      "Research by Nielsen Norman Group suggests that around <b>5 users</b> uncover most usability problems in a design, so test small and often. Rate problems by <b>severity</b> (how many users, how badly blocked) and fix the worst first, then test again."
    ],
    keys: ["Give real tasks, stay silent, watch behaviour.", "About 5 users find most problems; test often.", "Rate problems by severity and fix the worst first."],
    hint: "Change the number of testers to see how many problems you'd likely find, then review the test results table.",
    quiz: [
      { q: "During a test, the user is stuck. What should you do?", a: ["Show them where to click", "Stay quiet, note what's happening, and ask what they expected afterwards", "End the test"], c: 1, wrong: ["Helping hides the very problem you're there to find.", "", "Being stuck is useful data."], why: "Their struggle is the finding." },
      { q: "You have budget for 15 test sessions. Best plan?", a: ["One round with 15 users", "Three rounds of 5 users, fixing problems between rounds", "15 rounds with 1 user"], c: 1, wrong: ["Later users mostly repeat the same problems.", "", "One user can't show patterns."], why: "Small rounds with fixes in between find more distinct problems." },
      { q: "Which problem should you fix first?", a: ["A typo noticed by 1 of 5 users", "3 of 5 users couldn't complete payment", "A user disliked the colour"], c: 1, wrong: ["", "", "Preferences matter less than blocked tasks."], why: "Severity = how many people, how badly blocked." }
    ],
    mission: { title: "Run a test", steps: ["Write 3 realistic tasks for an app or your prototype", "Test with 3–5 people, staying silent while they think aloud", "List the problems with a severity rating and fix the top 2"] },
    links: [["NN/g: Why you only need to test with 5 users", "https://www.nngroup.com/articles/why-you-only-need-to-test-with-5-users/"], ["NN/g: Usability testing 101", "https://www.nngroup.com/articles/usability-testing-101/"]]
  },
  { id: "design-handoff", world: "w19", title: "Handoff & Critique", demo: "handoff",
    blurb: "Specs developers can build from, and feedback that helps.",
    body: [
      "<b>Handoff</b> is where good designs often go wrong. Developers need exact <b>specs</b> (sizes, spacing, colours as tokens, fonts), all <b>states</b>, <b>responsive behaviour</b> (what happens at phone width?) and the <b>assets</b>. Tools like Figma Dev Mode show specs, but you still need to explain behaviour and edge cases.",
      "<b>Design critique</b> keeps quality high. Give feedback tied to the goal (\"the primary action is hard to find\"), not taste (\"I don't like it\"). The \"I like / I wish / What if\" format keeps critique kind and useful. When receiving feedback, ask questions before defending."
    ],
    keys: ["Handoff: specs as tokens, every state, responsive rules, assets.", "Critique the design against the goal, not personal taste.", "\"I like / I wish / What if\" keeps feedback useful."],
    hint: "Click parts of the design to inspect their specs, as a developer would in Dev Mode.",
    quiz: [
      { q: "A developer built your card but the spacing is off everywhere. Most likely cause?", a: ["The developer is careless", "The handoff gave pixel values instead of spacing tokens and didn't explain responsive behaviour", "The design tool has a bug"], c: 1, wrong: ["Blame doesn't fix the process.", "", ""], why: "Tokens and clear behaviour notes make specs unambiguous." },
      { q: "Which is helpful critique?", a: ["\"I don't like the green.\"", "\"The goal is quick checkout, but the Pay button looks like a secondary action. What if it used the primary style?\"", "\"Make it pop.\""], c: 1, wrong: ["Personal taste with no link to the goal.", "", "Vague: what should change, and why?"], why: "Tied to the goal, specific, and suggests an option." },
      { q: "What must a handoff include besides the main screen?", a: ["Only the final colours", "States, responsive behaviour, edge cases like long text, and assets", "A mood board"], c: 1, wrong: ["", "", ""], why: "Developers build everything, not just the happy path." }
    ],
    mission: { title: "Handoff package", steps: ["Prepare a handoff for one screen: tokens, states and phone layout", "Write notes for 3 edge cases (long names, no data, slow network)", "Run a 15-minute critique with a friend using I like / I wish / What if"] },
    links: [["Figma: Guide to Dev Mode", "https://help.figma.com/hc/en-us/articles/15023124644247-Guide-to-Dev-Mode"], ["NN/g: Design critiques", "https://www.nngroup.com/articles/design-critiques/"]]
  },

  /* ---------- Capstone ---------- */
  { id: "cap-redesign", world: "w8", title: "Design Case Study", type: "project",
    blurb: "Redesign a real app screen, from research to tested handoff.",
    body: ["The design path's final project. Pick a real app screen that frustrates people, then run the full process: brief, research, flow, wireframes, visual design, prototype, usability test and handoff. Finish with a case study page that shows your thinking, not just the final pixels."],
    uses: ["Briefs & research", "User flows", "Hierarchy & grids", "UI type & colour", "States", "Components", "Prototyping", "Usability testing", "Handoff"],
    steps: ["Write the brief and interview 3–5 users", "Map the current flow and find the biggest problems", "Wireframe 2 alternative solutions in greyscale", "Design the chosen one with your type, colour and spacing system, all states included", "Prototype it and test with 5 people, then fix the top issues", "Write a case study: problem, process, decisions, results"]
  }
  ];

  // Insert the design worlds right after the creative path (after w11).
  const W = window.WORLDS;
  const at = W.findIndex((w) => w.id === "w11") + 1;
  W.splice(at, 0, ...NEW_WORLDS);
  const all = window.LESSONS.concat(NEW_LESSONS);
  window.LESSONS.length = 0;
  W.forEach((w) => all.filter((l) => l.world === w.id).forEach((l) => window.LESSONS.push(l)));
})();
