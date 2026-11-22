/* UX path: UX laws, UX writing, interaction patterns, UX metrics and UX for AI. Starts with Discovery Dunes (content-3.js). Loaded after content-5.js. */
(function () {
  const WORLDS = [
    { id: "w26", name: "Heuristic Highlands", skill: "Heuristics, UX laws & mental models", hue: "var(--c-sky)", glyph: "eye",
      intro: "Why some interfaces feel effortless and others don't. Review screens with Nielsen's heuristics, use the laws of UX (Hick, Fitts, Jakob), and design for the mental models people already have." },
    { id: "w27", name: "Microcopy Meadow", skill: "UX writing", hue: "var(--c-lime)", glyph: "pen",
      intro: "Words are interface. Write buttons and labels people understand at a glance, error messages that help people recover, and onboarding that gets people to their first success fast." },
    { id: "w28", name: "Interaction Inlet", skill: "Forms, navigation & perceived speed", hue: "var(--c-teal)", glyph: "loop",
      intro: "The patterns behind smooth apps: forms that validate at the right moment, navigation people never get lost in, and loading states that make waiting feel shorter." },
    { id: "w29", name: "Metrics Mesa", skill: "UX metrics, funnels & A/B tests", hue: "var(--c-gold)", glyph: "wave",
      intro: "Know whether a design works, with numbers. Measure usability with SUS and HEART, find where people drop off in a funnel, and run A/B tests you can trust." },
    { id: "w30", name: "Trust Tides", skill: "UX for AI features", hue: "var(--c-violet)", glyph: "spark",
      intro: "AI features fail in new ways: they are slow, sometimes wrong and hard to predict. Design for that: set expectations, stream answers, show uncertainty and sources, and keep people in control." }
  ];

  const L = [
  /* ---------- Heuristic Highlands ---------- */
  { id: "ux-heuristics", world: "w26", title: "Usability Heuristics", demo: "uxheur",
    blurb: "Ten rules of thumb that catch most usability problems before users do.",
    body: [
      "Jakob Nielsen's <b>10 usability heuristics</b> are broad rules that good interfaces follow: show <b>system status</b>, speak the user's language, give <b>control and freedom</b> (undo, cancel), stay <b>consistent</b>, <b>prevent errors</b>, prefer <b>recognition over recall</b>, support shortcuts for experts, keep designs <b>minimal</b>, help people <b>recover from errors</b>, and provide help when needed.",
      "A <b>heuristic review</b> means walking through a screen with the list and noting every violation, with how severe it is and a fix. It's fast and cheap, and it finds the obvious problems so your usability tests can find the subtle ones. It does not replace testing with real users."
    ],
    keys: ["Ten heuristics: status, real-world match, control, consistency, error prevention, recognition, efficiency, minimalism, recovery, help.", "A heuristic review = issue + heuristic + severity + fix.", "Reviews find the obvious problems; user tests find the rest."],
    hint: "Tap each numbered spot on the checkout to find the heuristic it breaks, then switch to the fixed version.",
    quiz: [
      { q: "After pressing Pay, nothing changes for 4 seconds, so people press it again and get charged twice. Which heuristic is broken first?", a: ["Aesthetic and minimalist design", "Visibility of system status", "Help and documentation"], c: 1, wrong: ["The screen may be tidy; the problem is silence.", "", "Docs won't stop the double tap."], why: "The app gave no feedback. A loading state on the button (and disabling it) fixes both the confusion and the double charge." },
      { q: "A form asks you to type your 8-digit customer ID from an email you got last month. Which heuristic does this break?", a: ["Recognition rather than recall", "Consistency and standards", "Flexibility and efficiency"], c: 0, wrong: ["", "Nothing is inconsistent here.", "This is about memory, not shortcuts."], why: "People must remember something instead of choosing it. Let them sign in or pick from a list." },
      { q: "What should every issue in a heuristic review include?", a: ["Only a screenshot", "The issue, the heuristic it breaks, how severe it is, and a suggested fix", "The designer's name"], c: 1, wrong: ["A screenshot alone doesn't say what to do.", "", "Reviews are about the design, never blame."], why: "That makes the review actionable and lets the team fix the worst problems first." }
    ],
    mission: { title: "Heuristic review", steps: ["Pick one screen of one of your apps", "Walk through all 10 heuristics and log every issue with severity (1 cosmetic to 4 critical) and a fix", "Fix the two most severe issues"] },
    links: [["Nielsen Norman Group: 10 usability heuristics", "https://www.nngroup.com/articles/ten-usability-heuristics/"], ["NN/g: How to conduct a heuristic evaluation", "https://www.nngroup.com/articles/how-to-conduct-a-heuristic-evaluation/"]]
  },
  { id: "ux-laws", world: "w26", title: "Laws of UX", demo: "uxlaws",
    blurb: "Hick, Fitts and Jakob: the science behind fast, easy interfaces.",
    body: [
      "<b>Hick's law</b>: the more choices you show, the longer people take to decide, so group options, recommend one, and hide rare ones. <b>Fitts's law</b>: a target is faster to hit when it's <b>bigger and closer</b>, so put primary buttons near where attention already is, and make touch targets at least about 44 px.",
      "<b>Jakob's law</b>: people spend most of their time on <i>other</i> apps, so they expect yours to work the same way. Use familiar patterns (a cart icon top right, a search box that looks like one) unless you have a strong reason not to. <b>Working memory</b> is small too, around four chunks, so don't make people remember things between screens."
    ],
    keys: ["Hick: fewer, grouped choices mean faster decisions.", "Fitts: bigger and closer targets are faster to hit.", "Jakob: follow conventions people already know."],
    hint: "Try Hick's law with a growing menu, then play the Fitts target game with big and small targets.",
    quiz: [
      { q: "Your settings page has 40 options in one list and people can't find anything. Which law suggests the first fix?", a: ["Fitts's law: make the options bigger", "Hick's law: group them into a few sections and show the common ones first", "Jakob's law: copy a random app"], c: 1, wrong: ["Bigger targets don't help with choosing.", "", "Conventions help, but the main issue is too many choices."], why: "Fewer, grouped choices cut decision time." },
      { q: "On mobile, your Save button is a tiny link in the top-left corner. Why is that slow?", a: ["It's far from the thumb and small, so it's hard to hit (Fitts's law)", "Links can't save data", "Top-left is reserved for the logo"], c: 0, wrong: ["", "Any element can trigger save.", "That's a convention, not the reason it's slow."], why: "Make it bigger and put it where thumbs are, for example a full-width button at the bottom." },
      { q: "A designer wants the search box at the bottom-left with a custom icon \"to be unique\". What's the risk?", a: ["None, unique is always better", "People look where search usually is and may not find it (Jakob's law)", "It's slower to load"], c: 1, wrong: ["Unique often means unfamiliar.", "", "Placement doesn't change load time."], why: "Break conventions only with a strong reason, and test it." }
    ],
    mission: { title: "Apply the laws", steps: ["Find one menu or list in your apps with too many choices and group it", "Measure your smallest touch target and make it at least 44 × 44 px", "List three conventions your app follows and one it breaks, and decide whether that's on purpose"] },
    links: [["Laws of UX", "https://lawsofux.com/"], ["Laws of UX: Fitts's law", "https://lawsofux.com/fittss-law/"]]
  },
  { id: "ux-mental-models", world: "w26", title: "Mental Models & Signifiers", demo: "uxmental",
    blurb: "Design for what people expect, and make it obvious what they can do.",
    body: [
      "A <b>mental model</b> is what someone believes about how a system works. Problems appear when your design model doesn't match theirs: if people think \"Save\" saves the whole document but it only saves one field, they lose work. Learn their model in research, then design to match it, or teach the difference clearly.",
      "An <b>affordance</b> is what an element lets you do; a <b>signifier</b> is the visible clue that tells you. Flat designs often remove signifiers: text that is secretly a link, icons with no labels, cards that may or may not be clickable. Buttons should look like buttons, links like links, and clickable cards should show it (a hover state, an arrow, a cursor change)."
    ],
    keys: ["Mental model = what people believe the system does.", "Affordance = what you can do; signifier = the clue that shows it.", "If people can't tell it's clickable, it isn't, for them."],
    hint: "Click everything you think is clickable on the flat design, check your guesses, then add signifiers.",
    quiz: [
      { q: "Users keep missing that the project titles on your dashboard are clickable. What's the fix?", a: ["Add a tooltip that says 'clickable'", "Add signifiers: link style or a card with a hover state and an arrow", "Make the text bigger"], c: 1, wrong: ["Tooltips need a hover first, so people still have to guess.", "", "Bigger text isn't a clickability clue."], why: "Signifiers show the affordance without anyone having to explore." },
      { q: "People think deleting a shared file only removes it for them, but it deletes it for everyone. What's this?", a: ["A mental model mismatch, which needs a clear message about the real effect", "A colour problem", "A performance bug"], c: 0, wrong: ["", "Colour won't explain the consequence.", "It's working as designed; the design is the problem."], why: "Say exactly what happens: 'Delete for everyone? 4 people will lose access.'" },
      { q: "Where do you learn your users' mental models?", a: ["In research: interviews, card sorting and watching people use the app", "From the database schema", "From competitor pricing"], c: 0, wrong: ["", "The schema is your model, not theirs.", "Pricing tells you little about expectations."], why: "Their words and their mistakes reveal what they expect." }
    ],
    mission: { title: "Clickability audit", steps: ["Screenshot one screen of your app and mark everything that's clickable", "Ask someone to point at what they think is clickable, and note the misses", "Add signifiers for every miss"] },
    links: [["NN/g: Mental models", "https://www.nngroup.com/articles/mental-models/"], ["NN/g: Clickable elements", "https://www.nngroup.com/articles/clickable-elements/"]]
  },

  /* ---------- Microcopy Meadow ---------- */
  { id: "ux-labels", world: "w27", title: "Buttons & Labels", demo: "uxlabels",
    blurb: "Say exactly what will happen, in the user's words.",
    body: [
      "The best button labels are <b>specific verbs</b>: \"Delete project\", \"Send invoice\", \"Save draft\", not \"OK\", \"Submit\" or \"Yes\". A dialog should make sense from its buttons alone, because many people read only the buttons.",
      "Use the <b>user's words</b>, not the system's (\"Sign in\", not \"Authenticate\"), keep labels <b>short</b> and front-load the important word, stay <b>consistent</b> (don't mix \"Delete\" and \"Remove\" for the same action), and spell out <b>consequences</b> for anything destructive."
    ],
    keys: ["Buttons are specific verbs: 'Delete project', not 'OK'.", "A dialog should make sense from its buttons alone.", "User's words, short, consistent, consequences spelled out."],
    hint: "Pick a title, a message and two buttons for the delete dialog, and watch the clarity checklist.",
    quiz: [
      { q: "Which dialog is clearest?", a: ["'Are you sure?' [OK] [Cancel]", "'Delete \"Garden notes\"? Its 42 notes will be gone for good.' [Delete project] [Keep it]", "'Warning!' [Yes] [No]"], c: 1, wrong: ["Sure about what? OK to what?", "", "Yes and No to an unstated question."], why: "It names the object, the consequence and the action." },
      { q: "Your app uses 'Remove', 'Delete' and 'Discard' for the same action on different screens. Why fix it?", a: ["Consistency: people wonder whether they're different actions", "To make the code shorter", "It's a translation problem only"], c: 0, wrong: ["", "This is about users, not code.", "It confuses people in every language."], why: "One action, one word." },
      { q: "Which is the better sign-in label?", a: ["Authenticate", "Sign in", "Initiate session"], c: 1, wrong: ["System language.", "", "Even more system language."], why: "Use the words people already use." }
    ],
    mission: { title: "Label sweep", steps: ["List every button in one of your apps", "Rewrite any 'OK', 'Submit' or 'Yes' as a specific verb", "Make one word per action across the whole app"] },
    links: [["NN/g: UX writing study guide", "https://www.nngroup.com/articles/ux-writing-study-guide/"], ["NN/g: OK and Cancel buttons", "https://www.nngroup.com/articles/ok-cancel-or-cancel-ok/"]]
  },
  { id: "ux-errors", world: "w27", title: "Error Messages & Empty States", demo: "uxerrors",
    blurb: "Help people recover, and turn blank screens into a first step.",
    body: [
      "A good <b>error message</b> says <b>what happened</b>, <b>why</b> (if it helps), and <b>how to fix it</b>, in plain words, next to the problem, without blaming the user. It <b>keeps what they typed</b>. \"Error 400\" or \"Invalid input\" helps no one; \"That email is missing an @, like name@example.com\" does.",
      "An <b>empty state</b> is the screen before there's any content: no notes yet, no results, nothing due today. Don't leave it blank. Explain what will appear here and offer the <b>first action</b> (\"Add your first note\"). For no-results states, suggest how to widen the search."
    ],
    keys: ["Errors: what happened, why, how to fix, next to the problem, no blame.", "Never wipe what the user typed.", "Empty states explain and offer the first action."],
    hint: "Build an error message part by part, then compare a blank empty state with a helpful one.",
    quiz: [
      { q: "Which error message is best?", a: ["'Invalid input.'", "'Error: VALIDATION_FAILED (400)'", "'Card number is 15 digits; it needs 16. Check the number on the front of your card.'"], c: 2, wrong: ["Which input? What's wrong?", "System language with no way forward.", ""], why: "It says what's wrong and how to fix it." },
      { q: "A signup form shows an error and clears every field. What's the problem?", a: ["Nothing, it's a fresh start", "People must retype everything, and many give up", "It's faster for the server"], c: 1, wrong: ["A fresh start is a punishment here.", "", "Users don't care about the server."], why: "Keep what they typed; only highlight what needs fixing." },
      { q: "Lexigrow's Review screen on day one shows just 'No cards.' How should it look?", a: ["Leave it; it's accurate", "'Nothing due yet. New notes come back tomorrow.' with an 'Add a note' button", "Hide the Review tab until there are cards"], c: 1, wrong: ["Accurate but unhelpful.", "", "Hiding it makes people wonder where review went."], why: "Explain what will appear and offer the next step." }
    ],
    mission: { title: "Error and empty-state audit", steps: ["Trigger every error you can find in one app and rewrite each message", "Find every empty state and add an explanation and a first action", "Check that no error clears what the user typed"] },
    links: [["NN/g: Error message guidelines", "https://www.nngroup.com/articles/error-message-guidelines/"], ["NN/g: Designing empty states", "https://www.nngroup.com/articles/empty-state-interface-design/"]]
  },
  { id: "ux-onboarding", world: "w27", title: "Onboarding & Progressive Disclosure", demo: "uxonboard",
    blurb: "Get people to their first success fast, and reveal complexity gradually.",
    body: [
      "Onboarding's job is <b>time to first value</b>: how fast a new user gets something useful done. Long product tours are mostly skipped and forgotten. Better options: start with a <b>helpful empty state</b>, show <b>sample content</b> people can play with, or teach a feature <b>at the moment it's needed</b> (a one-time tip next to the button).",
      "<b>Progressive disclosure</b> shows the essentials first and reveals advanced options only when asked (\"More options\", a second step). Beginners aren't overwhelmed and experts can still go deep. Craftpilot's \"Go deeper\" links and optional Hangar samples are examples."
    ],
    keys: ["Measure onboarding by time to first value.", "Prefer empty states, sample content and just-in-time tips over long tours.", "Progressive disclosure: essentials first, advanced on request."],
    hint: "Compare four onboarding styles for a new Lexigrow user and see the time to first value.",
    quiz: [
      { q: "Your app opens with a 7-step tour and most people skip it, then get lost. What's a better approach?", a: ["Make the tour 12 steps so it covers everything", "Drop the tour and teach each feature with a short tip when people first reach it", "Force people to finish the tour"], c: 1, wrong: ["Longer tours are skipped even more.", "", "Forcing it annoys people and they still forget."], why: "Learning at the moment of need sticks." },
      { q: "What is progressive disclosure?", a: ["Showing all options at once", "Showing the essentials first and the advanced options when someone asks", "Releasing features slowly over months"], c: 1, wrong: ["That's the opposite.", "", "That's a release plan, not a UI pattern."], why: "It keeps screens simple without removing power." },
      { q: "Which metric best tells you onboarding works?", a: ["Number of tour screens", "Time until a new user completes their first real task", "Number of features"], c: 1, wrong: ["More screens doesn't mean better.", "", "Features aren't value until people use them."], why: "Onboarding exists to get people to value fast." }
    ],
    mission: { title: "First-run redesign", steps: ["Time how long a new user takes to do the first useful thing in one of your apps", "Replace one explanation screen with an empty state or a just-in-time tip", "Hide one advanced option behind 'More options' and time it again"] },
    links: [["NN/g: Progressive disclosure", "https://www.nngroup.com/articles/progressive-disclosure/"], ["NN/g: Mobile app onboarding", "https://www.nngroup.com/articles/mobile-app-onboarding/"]]
  },

  /* ---------- Interaction Inlet ---------- */
  { id: "ux-forms", world: "w28", title: "Form UX", demo: "uxforms",
    blurb: "Labels, input types and validation that arrives at the right moment.",
    body: [
      "Every field needs a visible <b>label</b> above it; a placeholder is not a label, because it disappears when you type. Ask only for what you need, use the right <b>input type</b> (<code>type=\"email\"</code>, <code>inputmode=\"numeric\"</code>, <code>autocomplete</code>) so phones show the right keyboard and browsers can fill it in, and mark optional fields rather than required ones when most are required.",
      "<b>When</b> you validate matters. Errors while someone is still typing feel like nagging; errors only after Submit mean scrolling back up. A good default is <b>\"reward early, punish late\"</b>: check a field when the person <b>leaves it</b>, and once it shows an error, re-check <b>as they type</b> so the error clears the moment it's fixed."
    ],
    keys: ["Visible labels; placeholders are hints, not labels.", "Right input type and autocomplete for every field.", "Validate on leaving the field, then live once there's an error."],
    hint: "Type into the email field with each validation timing and feel the difference.",
    quiz: [
      { q: "A form uses only placeholders as labels. What goes wrong?", a: ["Nothing, it looks clean", "The label disappears while typing, so people forget what the field was and can't check their answers", "Placeholders are slower"], c: 1, wrong: ["Clean but costly.", "", "It's about memory, not speed."], why: "Keep a visible label above the field." },
      { q: "The email field shows 'Invalid email' after the first letter you type. What's better?", a: ["Validate only after Submit", "Validate when you leave the field; once there's an error, re-check live as you fix it", "Never validate"], c: 1, wrong: ["Then people scroll back to fix things.", "", "Then mistakes reach the server."], why: "Reward early, punish late." },
      { q: "Why add autocomplete=\"email\" and type=\"email\"?", a: ["The browser can autofill it and phones show a keyboard with @", "It makes the field bigger", "Only for SEO"], c: 0, wrong: ["", "Size is CSS.", "Nothing to do with SEO."], why: "Less typing and fewer mistakes." }
    ],
    mission: { title: "Fix a real form", steps: ["Pick the longest form in your apps", "Add visible labels, correct input types and autocomplete to every field", "Switch validation to on-blur, then live after an error"] },
    links: [["NN/g: Website forms usability", "https://www.nngroup.com/articles/web-form-design/"], ["A List Apart: Inline validation in web forms", "https://alistapart.com/article/inline-validation-in-web-forms/"]]
  },
  { id: "ux-navigation", world: "w28", title: "Navigation & Wayfinding", demo: "uxnav",
    blurb: "People should always know where they are, and how to get where they want.",
    body: [
      "Good navigation answers three questions on every screen: <b>Where am I?</b> (a highlighted tab, a page title, breadcrumbs), <b>Where can I go?</b> (visible main sections) and <b>How do I get back?</b> (a back button that behaves predictably).",
      "Pick the pattern by the number of top-level sections and the device. On phones, a <b>bottom tab bar</b> suits 3 to 5 main sections and keeps them visible; a <b>hamburger menu</b> hides navigation, so people use it less. On desktop, a <b>top bar</b> fits a few sections and a <b>sidebar</b> fits many. Keep labels short and familiar."
    ],
    keys: ["Every screen answers: where am I, where can I go, how do I get back.", "Phone: tab bar for 3 to 5 sections; hamburger hides things.", "Desktop: top bar for few sections, sidebar for many."],
    hint: "Change the number of sections and the device to see which navigation pattern fits.",
    quiz: [
      { q: "A phone app with 4 main sections hides them all in a hamburger menu. What's the usual effect?", a: ["People use those sections less, because they can't see them", "Nothing changes", "The app loads faster"], c: 0, wrong: ["", "Hidden navigation is used less.", "Navigation style barely affects load."], why: "Out of sight, out of mind. Use a bottom tab bar for 3 to 5 sections." },
      { q: "What shows people where they are?", a: ["A highlighted current tab or menu item and a clear page title", "A bigger logo", "A dark theme"], c: 0, wrong: ["", "Logos don't show location.", "Theme isn't wayfinding."], why: "The current location should always be marked." },
      { q: "Your desktop app has 12 main sections. Which pattern fits best?", a: ["A bottom tab bar", "A sidebar with grouped sections", "12 buttons in the footer"], c: 1, wrong: ["Tab bars hold about 5.", "", "Nobody looks there for main navigation."], why: "Sidebars scale to many sections and can group them." }
    ],
    mission: { title: "Wayfinding check", steps: ["Open each screen of one app and check: where am I, where can I go, how do I get back?", "Fix any screen that fails one of the three", "Check the back button never loses what the user did"] },
    links: [["NN/g: Basic patterns for mobile navigation", "https://www.nngroup.com/articles/mobile-navigation-patterns/"], ["NN/g: Breadcrumbs", "https://www.nngroup.com/articles/breadcrumbs/"]]
  },
  { id: "ux-perceived-speed", world: "w28", title: "Loading & Perceived Speed", demo: "uxspeed",
    blurb: "Make waiting feel shorter, and make actions feel instant.",
    body: [
      "Three time limits matter: under <b>0.1 s</b> feels instant, under <b>1 s</b> keeps people's flow of thought, and past <b>10 s</b> they lose attention. Under 1 s, show nothing special. From 1 to 10 s, show a <b>skeleton</b> (the page's shape, filling in) or a spinner. Past 10 s, show a <b>progress bar</b> with time left and let people do something else.",
      "<b>Optimistic UI</b> updates the screen immediately (the star turns gold) and saves in the background, rolling back with a message if the save fails. It makes common actions feel instant. Use it for small, likely-to-succeed actions, not payments."
    ],
    keys: ["0.1 s instant, 1 s keeps flow, 10 s loses attention.", "Skeletons for 1 to 10 s; progress bars past 10 s.", "Optimistic UI for small, likely-to-succeed actions."],
    hint: "Pick a wait time and a loading style, run it, and compare how long it feels.",
    quiz: [
      { q: "A list takes about 2 seconds to load. Which loading style is usually best?", a: ["A blank screen", "A skeleton that shows the shape of the list", "A progress bar with time remaining"], c: 1, wrong: ["Blank looks broken.", "", "Progress bars fit long waits; 2 s is short."], why: "Skeletons set expectations and feel faster." },
      { q: "When is optimistic UI a bad idea?", a: ["Liking a post", "Starring a note", "Confirming a bank transfer"], c: 2, wrong: ["Small and likely to succeed: good fit.", "Good fit.", ""], why: "If it fails, showing success first would mislead people about their money." },
      { q: "An export takes 40 seconds. What should the UI do?", a: ["Spin with no information", "Show progress and time left, and let people keep working while it runs", "Freeze the page"], c: 1, wrong: ["People will assume it's stuck.", "", "Never block for that long."], why: "Long waits need progress and freedom." }
    ],
    mission: { title: "Speed pass", steps: ["List every wait in one app and time it", "Give each one the right pattern: none, skeleton, or progress bar", "Make one small action optimistic, with rollback on failure"] },
    links: [["NN/g: Response times, the 3 important limits", "https://www.nngroup.com/articles/response-times-3-important-limits/"], ["NN/g: Skeleton screens", "https://www.nngroup.com/articles/skeleton-screens/"]]
  },

  /* ---------- Metrics Mesa ---------- */
  { id: "ux-metrics", world: "w29", title: "Measuring Usability", demo: "uxmetrics",
    blurb: "Turn \"it feels better\" into numbers: task success, time and SUS.",
    body: [
      "Classic usability metrics: <b>task success rate</b> (did they finish?), <b>time on task</b>, <b>errors</b>, and a satisfaction score. The <b>System Usability Scale (SUS)</b> is a 10-question survey scored from 0 to 100; the average across many products is about <b>68</b>, so above 68 is better than average and above 80 is very good.",
      "For products, Google's <b>HEART</b> framework picks metrics in five areas: <b>Happiness</b>, <b>Engagement</b>, <b>Adoption</b>, <b>Retention</b> and <b>Task success</b>. For each, set a goal, a signal you can observe, and a metric. Measure before and after a redesign, so you can show the change worked."
    ],
    keys: ["Task success, time on task, errors, satisfaction.", "SUS: 0 to 100, average about 68.", "HEART: Happiness, Engagement, Adoption, Retention, Task success."],
    hint: "Answer the 10 SUS questions as if you were rating an app, and watch the score and grade.",
    quiz: [
      { q: "Your redesign scores 74 on SUS. What does that tell you?", a: ["It's above the average of about 68", "It's a failing grade", "74% of users liked it"], c: 0, wrong: ["", "68 is average; 74 is above.", "SUS is a score, not a percentage of people."], why: "Compare it with your old design's score to show improvement." },
      { q: "Which pair best shows a checkout redesign worked?", a: ["Number of colours before and after", "Task success rate and time to complete checkout, before and after", "How many designers worked on it"], c: 1, wrong: ["Not an outcome.", "", "Effort isn't outcome."], why: "Measure the behaviour the design was meant to improve." },
      { q: "In HEART, what does Retention measure?", a: ["Whether people come back over time", "How long a page takes to load", "How many people sign up"], c: 0, wrong: ["", "That's performance.", "That's Adoption."], why: "Retention is about returning, for example the percentage still active after 7 days." }
    ],
    mission: { title: "Baseline your app", steps: ["Run 3 people through one key task and record success and time", "Have each fill in the SUS survey and compute the score", "Write one HEART goal, signal and metric for your app"] },
    links: [["MeasuringU: Measuring usability with SUS", "https://measuringu.com/sus/"], ["Google Research: The HEART framework", "https://research.google/pubs/measuring-the-user-experience-on-a-large-scale-user-centered-metrics-for-web-applications/"]]
  },
  { id: "ux-funnels", world: "w29", title: "Funnels & Analytics", demo: "uxfunnel",
    blurb: "Find the step where people give up, then find out why.",
    body: [
      "A <b>funnel</b> follows people through the steps to a goal (visit → sign up → first note → come back the next day) and shows how many make it to each step. The step with the <b>biggest drop</b> is usually your best opportunity.",
      "Analytics tell you <b>where</b> and <b>how many</b>, not <b>why</b>. Pair them with qualitative research: watch session recordings or run a quick usability test on the weak step. Track events with clear names (<code>note_created</code>), respect privacy, and avoid vanity metrics like total page views."
    ],
    keys: ["A funnel shows how many people reach each step to a goal.", "Fix the biggest drop first.", "Analytics say where; research says why."],
    hint: "Adjust each step's conversion rate and see which drop costs the most people.",
    quiz: [
      { q: "1,000 people visit, 400 sign up, 380 add a first note, 90 come back the next day. Where should you look first?", a: ["Visit to sign-up", "First note to coming back the next day", "Sign-up to first note"], c: 1, wrong: ["A big drop, but expected for visitors.", "", "95% make it here; that step works."], why: "Only about 24% of people with a first note come back. That's the weakest step." },
      { q: "Analytics show 60% leave on the payment page. What next?", a: ["Redesign the whole app", "Watch recordings or test that page with users to learn why they leave", "Add more colours"], c: 1, wrong: ["Too broad.", "", "Guessing."], why: "Numbers point to the problem; research explains it." },
      { q: "Which is a vanity metric?", a: ["Total page views", "Percentage of new users who complete a first review", "7-day retention"], c: 0, wrong: ["", "Tied to real value.", "Tied to real value."], why: "Page views grow even when the product isn't working." }
    ],
    mission: { title: "Your first funnel", steps: ["Define the 4 or 5 steps to your app's main goal", "Add one analytics event per step, with clear names", "Find the biggest drop and write one hypothesis for why"] },
    links: [["NN/g: Analytics and user experience", "https://www.nngroup.com/articles/analytics-user-experience/"], ["Google Analytics: Funnel exploration", "https://support.google.com/analytics/answer/9327974"]]
  },
  { id: "ux-ab-testing", world: "w29", title: "A/B Testing", demo: "uxab",
    blurb: "Test two versions on real traffic, and know when a result is real.",
    body: [
      "An <b>A/B test</b> shows version A to half your users and version B to the other half, then compares a metric such as sign-up rate. Start with a <b>hypothesis</b> (\"A clearer headline will raise sign-ups by 10%\"), pick <b>one main metric</b>, and decide the <b>sample size</b> before you start.",
      "Small samples are noisy: B can win by luck. A result is called <b>statistically significant</b> when it's unlikely to be luck (often p &lt; 0.05). Don't stop the test the moment B looks ahead (\"peeking\"); run it to the planned size. Small apps rarely have enough traffic, so use usability tests instead."
    ],
    keys: ["Hypothesis, one main metric, sample size decided upfront.", "Small samples are noisy; significance checks for luck.", "Don't peek and stop early; small apps should test with users instead."],
    hint: "Set the traffic and the true difference, run the test several times, and see how often luck fools you.",
    quiz: [
      { q: "After one day with 80 visitors, version B has 6 sign-ups and A has 3. What should you do?", a: ["Ship B, it doubled sign-ups", "Keep running to the planned sample size, because this could easily be luck", "Stop testing; A/B tests don't work"], c: 1, wrong: ["3 extra sign-ups is well within luck.", "", "They work with enough data."], why: "Tiny numbers swing wildly." },
      { q: "What is 'peeking'?", a: ["Checking results often and stopping as soon as one version looks ahead", "Looking at a competitor's site", "Testing on yourself"], c: 0, wrong: ["", "", ""], why: "Stopping at a lucky moment greatly raises false wins." },
      { q: "Your app has 50 users a week. Should you A/B test the onboarding?", a: ["Yes, always", "No, there isn't enough traffic; run a usability test with 5 people instead", "Only on weekends"], c: 1, wrong: ["It would take months to get a reliable answer.", "", ""], why: "Qualitative testing finds problems with very few people." }
    ],
    mission: { title: "Plan an A/B test", steps: ["Write a hypothesis for one change in your app", "Use a sample-size calculator to see how many users you'd need", "Decide: A/B test, or a usability test with 5 people?"] },
    links: [["Evan Miller: Sample size calculator", "https://www.evanmiller.org/ab-testing/sample-size.html"], ["Evan Miller: How not to run an A/B test", "https://www.evanmiller.org/how-not-to-run-an-ab-test.html"]]
  },

  /* ---------- Trust Tides ---------- */
  { id: "aiux-expectations", world: "w30", title: "Setting Expectations for AI", demo: "aiuxexpect",
    blurb: "Show what the AI can do, what it can't, and how to get good results.",
    body: [
      "An empty chat box asks people to guess what to type. Help them start: show <b>example prompts</b> for real tasks, say <b>what the AI can and can't do</b> (\"I can explain words and check your sentences; I can't see your other apps\"), and be honest that it <b>can make mistakes</b>.",
      "Explain what happens to their <b>data</b>, and make results <b>editable</b> so people stay the author. Good expectations prevent both over-trust (believing everything) and under-trust (never trying it)."
    ],
    keys: ["Example prompts beat an empty box.", "Say what it can and can't do, and that it can be wrong.", "Be clear about data, and keep results editable."],
    hint: "Add each element to the AI tutor's start screen and watch the trust meter.",
    quiz: [
      { q: "People type random things into your AI tutor and get poor results. What helps most?", a: ["A bigger model", "Example prompts for real tasks and a short line on what the tutor is good at", "A longer privacy policy"], c: 1, wrong: ["Better guesses still start from bad prompts.", "", "Important, but it doesn't help them start."], why: "Examples teach by showing." },
      { q: "Why say 'the tutor can make mistakes'?", a: ["Legal reasons only", "So people check important answers instead of over-trusting", "It makes the AI more accurate"], c: 1, wrong: ["It's mainly about calibrated trust.", "", "It doesn't change the model."], why: "Calibrated trust means people rely on AI the right amount." },
      { q: "What's 'under-trust'?", a: ["People never try a useful AI feature because they don't know what it does", "The AI refuses everything", "Users trusting each other less"], c: 0, wrong: ["", "That's a model behaviour.", ""], why: "Clear expectations fix both over-trust and under-trust." }
    ],
    mission: { title: "AI start screen", steps: ["Design the first screen of an AI feature in one of your apps", "Add 3 example prompts, one can-and-can't line, and a data note", "Ask someone to use it without help and note their first message"] },
    links: [["Google PAIR: People + AI Guidebook", "https://pair.withgoogle.com/guidebook/"], ["Microsoft: Guidelines for human-AI interaction", "https://www.microsoft.com/en-us/haxtoolkit/ai-guidelines/"]]
  },
  { id: "aiux-latency", world: "w30", title: "Streaming & Waiting for AI", demo: "aiuxlatency",
    blurb: "AI is slow. Design the wait so it feels fast and stays in the user's control.",
    body: [
      "A full AI answer can take several seconds. <b>Streaming</b> shows words as they arrive, so the first ones appear in under a second and people can start reading. Add a <b>Stop</b> button so people can cut off a wrong answer, and keep the input usable.",
      "For structured results (a list, a card, a form filled by AI), show a <b>skeleton</b> of the shape while it works, then fill it in. Show what the AI is doing for long tasks (\"Searching your notes… Writing the answer…\"), and never block the whole app while it thinks."
    ],
    keys: ["Stream text so the first words arrive fast.", "Always offer Stop; keep the app usable.", "Skeletons for structured AI results; status text for long tasks."],
    hint: "Run the same AI answer three ways and compare the time until you can start reading.",
    quiz: [
      { q: "An AI answer takes 8 seconds in total. Why stream it?", a: ["Streaming makes the model think faster", "People can start reading in under a second instead of waiting 8", "It uses less data"], c: 1, wrong: ["The total time is the same.", "", "Roughly the same data."], why: "Time to first token matters more than total time." },
      { q: "Why add a Stop button?", a: ["So people can cut off an answer that's going the wrong way", "It's required by law", "To save the model's feelings"], c: 0, wrong: ["", "", ""], why: "Control matters more when output is slow and unpredictable." },
      { q: "The AI fills in a 5-field card. What should show while it works?", a: ["A full-screen spinner", "A skeleton of the card that fills in field by field", "Nothing"], c: 1, wrong: ["Blocks everything and hides progress.", "", "Looks broken."], why: "Skeletons show the shape and progress." }
    ],
    mission: { title: "Better AI waiting", steps: ["Measure time to first word and total time for one AI call in your apps", "Add streaming and a Stop button", "Add a skeleton or status text for any structured or long AI result"] },
    links: [["NN/g: Progress indicators", "https://www.nngroup.com/articles/progress-indicators/"], ["Anthropic: Streaming messages", "https://docs.anthropic.com/en/api/messages-streaming"]]
  },
  { id: "aiux-uncertainty", world: "w30", title: "Showing Uncertainty & Sources", demo: "aiuxuncertain",
    blurb: "Help people judge when to trust an answer, and recover when it's wrong.",
    body: [
      "AI sounds equally confident when it's right and when it's wrong. Help people judge: show <b>sources</b> they can check, mark answers based on little evidence, and say so plainly when the AI <b>doesn't know</b> instead of guessing. Don't hedge everything, though: warnings on every line get ignored.",
      "Plan for <b>errors and fallbacks</b>: if the AI fails or isn't sure, offer a next step (try rephrasing, search your notes, ask a person). Let people <b>report a bad answer</b> in one tap, and use those reports in your evals."
    ],
    keys: ["Show sources people can check.", "Say 'I don't know' instead of guessing; don't hedge everything.", "Always have a fallback, and a one-tap way to report bad answers."],
    hint: "Compare an overconfident, an over-hedged and a calibrated answer to the same question.",
    quiz: [
      { q: "Your RAG tutor answers a question that isn't covered by the user's notes. What should it do?", a: ["Make up a plausible answer", "Say the notes don't cover it, and offer a general answer clearly marked as not from their notes", "Show an error code"], c: 1, wrong: ["That's a confident hallucination.", "", "Unhelpful."], why: "Honest gaps plus a clearly labelled fallback keep trust." },
      { q: "Every AI answer in your app starts with 'This may be wrong. Please verify.' What happens?", a: ["People read it every time", "People learn to ignore it, so it stops protecting them", "Accuracy improves"], c: 1, wrong: ["Repeated warnings become invisible.", "", "Warnings don't change the model."], why: "Make uncertainty specific: flag the answers that are actually weak." },
      { q: "Why add a 'Report bad answer' button?", a: ["To blame users", "It gives people control and gives you real examples for your evals", "It's decoration"], c: 1, wrong: ["", "", ""], why: "Feedback loops improve the feature over time." }
    ],
    mission: { title: "Trustworthy answers", steps: ["Show sources for one AI feature in your apps", "Add an honest 'not covered' answer with a fallback", "Add a one-tap 'bad answer' report and save the reports"] },
    links: [["Google PAIR: Explainability and trust", "https://pair.withgoogle.com/chapter/explainability-trust/"], ["Microsoft: Guidelines for human-AI interaction", "https://www.microsoft.com/en-us/haxtoolkit/ai-guidelines/"]]
  },
  { id: "aiux-control", world: "w30", title: "Keeping People in Control", demo: "aiuxcontrol",
    blurb: "Choose how much the AI may do on its own, based on what's at stake.",
    body: [
      "AI features sit on a scale of <b>autonomy</b>: the AI <b>suggests</b> and you decide; the AI acts and you can <b>undo</b>; or the AI acts <b>silently</b>. The right level depends on <b>stakes</b> (how bad is a mistake?) and <b>reversibility</b> (can it be undone?).",
      "Low stakes and easy to undo (sorting notes into categories): let it act, with a clear undo. High stakes or permanent (sending an email, deleting data, spending money): let it <b>suggest</b>, show exactly what will happen, and wait for a person to <b>approve</b>. Let people <b>edit</b> AI output before it's used, and remember their corrections."
    ],
    keys: ["Autonomy: suggest, act with undo, act silently.", "Higher stakes or no undo means the human approves first.", "Let people edit AI output and learn from corrections."],
    hint: "Set the stakes of the task, choose an autonomy level, and see the risk and effort.",
    quiz: [
      { q: "An AI agent can email your customers. What autonomy level fits?", a: ["Send silently", "Draft the email, show it, and wait for a person to approve", "Send, then offer undo"], c: 1, wrong: ["A wrong email can't be unsent.", "", "Email can't really be undone."], why: "High stakes and irreversible: a person approves first." },
      { q: "The AI sorts new room-app items into categories. What fits?", a: ["Ask the user to approve every item", "Let it sort automatically, show what it did, and make it easy to change or undo", "Hide the categories"], c: 1, wrong: ["Too much effort for a small, reversible action.", "", ""], why: "Low stakes and reversible: act, with undo." },
      { q: "Why let people edit AI output before using it?", a: ["They stay the author, and their edits show where the AI falls short", "It slows them down on purpose", "Editing is required by browsers"], c: 0, wrong: ["", "", ""], why: "Control builds trust, and corrections are useful data." }
    ],
    mission: { title: "Autonomy map", steps: ["List every AI action in your apps (or planned ones)", "Rate each for stakes and reversibility, and choose suggest, act-with-undo or silent", "Add an approval step or undo where it's missing"] },
    links: [["Google PAIR: Feedback and control", "https://pair.withgoogle.com/chapter/feedback-controls/"], ["Microsoft: Guidelines for human-AI interaction", "https://www.microsoft.com/en-us/haxtoolkit/ai-guidelines/"]]
  },
  { id: "aiux-feedback", world: "w30", title: "AI Feedback Loops", demo: "aiuxfeedback",
    blurb: "Turn thumbs-up and corrections into a feature that gets better.",
    body: [
      "Good AI features <b>learn from use</b>. Collect <b>explicit feedback</b> (thumbs up or down, a short reason, an edited version) and <b>implicit signals</b> (copied the answer, regenerated it, ignored it). Ask for feedback at the right moment, in one tap, without nagging.",
      "Close the loop: save bad answers as <b>eval cases</b>, fix the prompt or retrieval, and re-run your evals before shipping. Tell people their feedback mattered (\"Thanks, the tutor will handle this better\") only if it really does."
    ],
    keys: ["Explicit feedback: thumbs, reasons, edits. Implicit: copy, regenerate, ignore.", "One tap, at the right moment, no nagging.", "Bad answers become eval cases; re-run evals before shipping."],
    hint: "Give feedback on a few AI answers and see them turn into eval cases.",
    quiz: [
      { q: "Which is an implicit signal that an AI answer was poor?", a: ["The user pressed Regenerate right away", "The user copied the answer", "The user said thanks"], c: 0, wrong: ["", "Copying usually means it was useful.", "That's explicit and positive."], why: "Regenerating suggests the first answer missed." },
      { q: "What should happen to answers people mark as bad?", a: ["Delete them", "Save them as eval cases and check the fix against them before shipping", "Show them to other users"], c: 1, wrong: ["You'd lose your best test data.", "", "Privacy problem."], why: "Real failures make the best evals." },
      { q: "When should you ask for feedback?", a: ["A pop-up after every message", "One tap next to each answer, plus an optional reason", "Only in a yearly survey"], c: 1, wrong: ["Nagging gets ignored or annoys people.", "", "Too late and too vague."], why: "Low effort, in context." }
    ],
    mission: { title: "Close the loop", steps: ["Add thumbs up and down to one AI feature", "Save thumbs-down answers with the prompt as eval cases", "Fix one problem and re-run the cases"] },
    links: [["Google PAIR: Feedback and control", "https://pair.withgoogle.com/chapter/feedback-controls/"], ["Anthropic: Create strong empirical evaluations", "https://docs.anthropic.com/en/docs/test-and-evaluate/develop-tests"]]
  },

  /* ---------- Capstone ---------- */
  { id: "cap-ux", world: "w8", title: "UX Audit & Redesign", type: "project",
    blurb: "Audit one real flow, fix it, and prove it worked with numbers.",
    body: ["Pick one important flow in Phòng Trữ Đồ or Lexigrow, for example adding an item from a bill or a day's review session. Measure it, review it with heuristics, research why people struggle, redesign the words, forms, loading and AI parts, then measure again. Your case study shows the before and after numbers."],
    uses: ["Research & flows", "Heuristic review", "UX writing", "Form & loading UX", "SUS and task metrics", "UX for AI"],
    steps: ["Measure the flow: task success, time on task and SUS with 3 to 5 people", "Run a heuristic review and a quick usability test, and list the top 5 problems", "Redesign: labels, errors, empty states, form validation and loading", "If the flow has AI, add expectations, streaming, sources and undo", "Measure again and write the case study with before and after numbers"]
  }
  ];

  const W = window.WORLDS;
  const at = W.findIndex((w) => w.id === "w16") + 1;
  W.splice(at, 0, ...WORLDS);
  const all = window.LESSONS.concat(L);
  window.LESSONS.length = 0;
  W.forEach((w) => all.filter((l) => l.world === w.id).forEach((l) => window.LESSONS.push(l)));
})();
