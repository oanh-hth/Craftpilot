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
      "<b>Visual hierarchy</b> is the order in which the eye moves through a design. You control it with <b>size</b>, <b>weight</b>, <b>colour and contrast</b>, <b>position</b> and <b>space</b>. If everything is bold and colourful, nothing stands out.",
      "Designers use the <b>squint test</b>: blur your eyes (or the design) and see what remains. The most important thing, usually the main message and the primary action, should still be clear. Start in <b>greyscale wireframes</b> so hierarchy works before colour is added."
    ],
    keys: ["Size, weight, contrast, position and space create hierarchy.", "One primary action per screen.", "Squint test: the important parts survive the blur."],
    hint: "Blur the screen with the squint slider, then apply each fix and squint again.",
    quiz: [
      { q: "A landing page has 4 buttons in the same bright colour. Users don't know where to click. Fix?", a: ["Make all four bigger", "Keep one primary button in the brand colour and make the others secondary", "Add arrows pointing to all of them"], c: 1, wrong: ["Equal emphasis is the problem; bigger doesn't fix it.", "", "More noise, same confusion."], why: "Hierarchy needs contrast: one clear primary action, quieter secondary ones." },
      { q: "Why start with greyscale wireframes?", a: ["Colour is expensive", "To make sure structure and hierarchy work before colour can hide problems", "Clients prefer grey"], c: 1, wrong: ["", "", ""], why: "Colour can mask a weak layout; greyscale forces hierarchy to come from size, weight and space." },
      { q: "In the squint test, the headline and the button disappear but a decorative image stays prominent. What's wrong?", a: ["Nothing", "The decoration is competing with the important content; reduce its contrast or size", "The blur is too strong"], c: 1, wrong: ["The most visible thing should be the most important thing.", "", "The test is meant to be blurry."], why: "Decoration shouldn't win the attention contest." }
    ],
    mission: { title: "Hierarchy makeover", steps: ["Screenshot a cluttered page or app screen", "Number its elements in the order your eye reads them", "Redraw it as a greyscale wireframe with one clear focal point"] },
    links: [["NN/g: Visual hierarchy", "https://www.nngroup.com/articles/visual-hierarchy-ux-definition/"], ["Refactoring UI", "https://www.refactoringui.com/"]]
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
  { id: "ui-type", world: "w18", title: "Type for Interfaces", demo: "uitype",
    blurb: "Readable, scannable text is most of what UI is.",
    body: [
      "Most of an interface is text, so typography is the biggest lever on quality. For UI, choose a highly readable sans-serif, use <b>2–3 weights</b> at most, and create hierarchy with <b>size and weight contrast</b> rather than many fonts.",
      "Body text needs a comfortable <b>line height</b> (about 1.4–1.6) and <b>line length</b> (about 45–75 characters). Secondary text should be lighter but still pass contrast. Align text to the left in most UI: centred paragraphs are hard to scan."
    ],
    keys: ["One family, 2–3 weights, clear size steps.", "Body line height ~1.5, line length 45–75 characters.", "Left-align most text; centre only short headings."],
    hint: "Adjust the type settings for the card and watch the readability checks.",
    quiz: [
      { q: "A product page uses 4 different fonts to look interesting. Users say it feels messy. Fix?", a: ["Add a fifth font for headings", "Use one family and create hierarchy with size and weight", "Make everything bold"], c: 1, wrong: ["More fonts, more mess.", "", "If everything is bold, nothing is."], why: "Consistency reads as quality; hierarchy comes from contrast." },
      { q: "Article text runs across a 1400px-wide screen. What should you do?", a: ["Use a smaller font", "Limit the text column to about 65–75 characters wide", "Justify the text"], c: 1, wrong: ["Smaller makes it worse.", "", "Justified text creates uneven gaps and still has long lines."], why: "Long lines make it hard to find the start of the next line." },
      { q: "Help text under inputs is light grey #BBB on white and hard to read. Fix?", a: ["Make it italic", "Darken it until it passes 4.5:1 contrast", "Make it smaller so it's less noticeable"], c: 1, wrong: ["Italics don't fix contrast.", "", "Less readable is the opposite of the goal."], why: "Secondary doesn't mean unreadable: it still needs to pass contrast." }
    ],
    mission: { title: "Type system for UI", steps: ["Pick one UI font family and define 6 text styles (Display, H1, H2, Body, Small, Label)", "Apply them to a settings screen", "Check every text colour against 4.5:1 contrast"] },
    links: [["Practical Typography", "https://practicaltypography.com/"], ["Material Design: Type scale", "https://m3.material.io/styles/typography/type-scale-tokens"]]
  },
  { id: "ui-color", world: "w18", title: "Colour Systems for UI", demo: "uicolor",
    blurb: "A palette that works for buttons, alerts and every state.",
    body: [
      "A UI colour system is more than a brand colour. It needs <b>neutrals</b> (backgrounds, borders, text), a <b>primary</b> colour with light-to-dark shades, and <b>semantic</b> colours: success, warning, danger and info. Each needs shades for backgrounds, borders and text.",
      "Use colour with purpose: the <b>60-30-10</b> rule (60% neutral, 30% secondary, 10% accent) keeps interfaces calm. Never use colour alone to show meaning (add an icon or text), and test every text and background pair for contrast."
    ],
    keys: ["Neutrals + primary + semantic colours, each with a range of shades.", "60-30-10: mostly neutral, accent sparingly.", "Never rely on colour alone; always check contrast."],
    hint: "Pick a brand hue and watch the whole system and the sample UI update. Contrast is checked live.",
    quiz: [
      { q: "Errors are shown only by turning the input border red. What's the problem?", a: ["Red is too bright", "Colour-blind users may miss it; add an icon and an error message", "Borders can't be red"], c: 1, wrong: ["", "", ""], why: "Never use colour alone to carry meaning." },
      { q: "Your app uses the brand colour on every heading, icon and button. The primary button doesn't stand out. Fix?", a: ["Make the brand colour brighter", "Use mostly neutrals and save the brand colour for primary actions and key highlights", "Use a gradient"], c: 1, wrong: ["Brighter everywhere is still everywhere.", "", ""], why: "Accent colours work because they're rare: 60-30-10." },
      { q: "Why does each semantic colour need several shades?", a: ["For variety", "You need a light background, a border and dark readable text for the same alert or badge", "Design tools require it"], c: 1, wrong: ["", "", ""], why: "One shade can't be both a soft background and readable text." }
    ],
    mission: { title: "Build a colour system", steps: ["Create neutral, primary and 4 semantic colour ramps (50–900)", "Design success, warning, error and info alerts with them", "Check every text/background pair for 4.5:1 contrast"] },
    links: [["Refactoring UI: Building your colour palette", "https://www.refactoringui.com/previews/building-your-color-palette"], ["Radix Colors", "https://www.radix-ui.com/colors"]]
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
