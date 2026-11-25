/* Design System Studio (end of the Design path) + the Architecture path. Loaded after content-3.js. */
(function () {
  const NEW_WORLDS = [
    { id: "w20", name: "System Studio", skill: "Design systems in code", hue: "var(--c-lime)", glyph: "layers",
      intro: "Turn your design system into a real component library: clean component APIs, themes, accessible patterns, docs and versioned releases." },
    { id: "w21", name: "Rendering Ridge", skill: "Rendering strategies, RSC & bundles", hue: "var(--c-orange)", glyph: "server",
      intro: "Where and when should HTML be made? Learn client, server and static rendering, React Server Components and how to keep bundles small." },
    { id: "w22", name: "State Station", skill: "State, server cache & forms", hue: "var(--c-sky)", glyph: "loop",
      intro: "Most front-end bugs are state bugs. Learn which kind of state lives where, how to cache server data and how to build solid forms." },
    { id: "w23", name: "Structure Summit", skill: "Component patterns, folders & API layer", hue: "var(--c-violet)", glyph: "folder",
      intro: "Code that's easy to change: composition patterns, feature-based folders, a clean API layer and graceful error handling." },
    { id: "w24", name: "Quality Quarry", skill: "Testing, CI/CD, monitoring & security", hue: "var(--c-coral)", glyph: "shield",
      intro: "Ship with confidence: a smart test mix, automated pipelines, monitoring in production and the security basics every front-end needs." }
  ];
  const L = (o) => o;
  const NEW_LESSONS = [
  /* ================= System Studio ================= */
  L({ id: "ds-component-api", world: "w20", title: "Component API Design", demo: "apidesign",
    blurb: "Props that are easy to use right and hard to use wrong.",
    body: [
      "A component's <b>API</b> is its props. A good API makes the common case easy and the wrong case impossible. A classic mistake is <b>boolean soup</b>: <code>&lt;Button primary secondary large small&gt;</code> allows nonsense like a button that is both primary and secondary, large and small.",
      "Prefer <b>variant props</b> with a fixed set of values (<code>variant=\"primary\" size=\"lg\"</code>), use <b>composition</b> with <code>children</code> instead of a prop for every piece of content, and mirror the names designers use in Figma variants. Good APIs are typed with TypeScript so mistakes show up in the editor."
    ],
    keys: ["Variant props beat boolean soup.", "Use children and composition for flexible content.", "Type props so wrong usage fails in the editor."],
    hint: "Compare the two APIs. Count how many impossible combinations each one allows.",
    quiz: [
      { q: "Which Button API is easiest to use correctly?", a: ["<Button isPrimary isLarge isOutline>", "<Button variant=\"primary\" size=\"lg\">", "<Button style=\"primary-large\">"], c: 1, wrong: ["Booleans can contradict each other, like primary and outline at once.", "", "A free string has no type checking or autocomplete."], why: "Each variant prop has a fixed set of values, so impossible states can't be expressed." },
      { q: "A Card needs a title, image, body and optional footer in different layouts. Best API?", a: ["20 props: title, image, body, footerText, footerButtonLabel…", "Composition: <Card><Card.Image/><Card.Body/>…</Card>", "One giant config object prop"], c: 1, wrong: ["Prop explosion: every new layout needs new props.", "", "Hard to read and type; still rigid."], why: "Composition lets each screen arrange the parts it needs." },
      { q: "Why match prop names to Figma variant properties?", a: ["Figma requires it", "Designers and developers share one vocabulary, so handoff maps 1:1 to code", "It makes components faster"], c: 1, wrong: ["", "", ""], why: "\"variant=Secondary, size=M\" means the same thing in both tools." }
    ],
    mission: { title: "Design an API", steps: ["Write the TypeScript props type for a Button and an Alert in your design system", "Refactor one boolean-soup component you've written into variant props", "Use composition (children or sub-components) for a Card"] },
    links: [["React: Passing props to a component", "https://react.dev/learn/passing-props-to-a-component"], ["patterns.dev: Compound pattern", "https://www.patterns.dev/react/compound-pattern/"]]
  }),
  L({ id: "ds-theming", world: "w20", title: "Theming in Code", demo: "themecode",
    blurb: "Swap themes by changing tokens, never components.",
    body: [
      "In code, design tokens usually become <b>CSS custom properties</b>. Components only use <b>semantic tokens</b> (<code>var(--color-action)</code>), never raw colours. A theme is just a different set of values for those semantic tokens.",
      "That lets one component library support light, dark, high-contrast and even other brands. Switch themes with a data attribute on the root, like <code>[data-theme=\"dark\"]</code>, and respect the user's system setting with <code>prefers-color-scheme</code>."
    ],
    keys: ["Components use semantic tokens only.", "A theme = a new set of token values.", "Switch with a root attribute; respect system preferences."],
    hint: "Switch themes and notice the component CSS never changes, only the token values.",
    quiz: [
      { q: "Adding dark mode requires editing 140 component files. What went wrong?", a: ["Dark mode is always that hard", "Components used raw colour values instead of semantic tokens", "There are too many components"], c: 1, wrong: ["With semantic tokens it's one file.", "", "The count isn't the problem; the coupling is."], why: "Semantic tokens isolate components from the actual colour values." },
      { q: "Where should --color-action be defined for a dark theme?", a: ["Inside every Button's CSS", "In a theme block like [data-theme=\"dark\"] { --color-action: … }", "In each page"], c: 1, wrong: ["That duplicates the theme into every component.", "", ""], why: "One theme block redefines the tokens; everything updates." },
      { q: "A user's OS is in dark mode and they never picked a theme. What should happen?", a: ["Show light mode", "Follow prefers-color-scheme: dark", "Ask with a popup"], c: 1, wrong: ["", "", "Unnecessary friction; respect the system setting."], why: "Default to the system preference; let users override it." }
    ],
    mission: { title: "Themeable library", steps: ["Turn your Figma variables into CSS custom properties: primitive and semantic", "Make Button, Input and Card use only semantic tokens", "Add dark and high-contrast themes with a root attribute"] },
    links: [["MDN: Using CSS custom properties", "https://developer.mozilla.org/en-US/docs/Web/CSS/Using_CSS_custom_properties"], ["MDN: prefers-color-scheme", "https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-color-scheme"]]
  }),
  L({ id: "ds-a11y-components", world: "w20", title: "Accessible Components", demo: "a11ytabs",
    blurb: "Build tabs, dialogs and menus the way assistive tech expects.",
    body: [
      "Custom widgets (tabs, menus, dialogs, comboboxes) need more than looks. The <b>WAI-ARIA Authoring Practices</b> describe the expected roles, states and keyboard behaviour for each: tabs use <code>role=\"tablist\"</code>, <code>role=\"tab\"</code> and arrow keys; a dialog moves focus inside, traps it, and returns it on close.",
      "Get these right once in your design system and every product team inherits them. Many teams build on headless libraries like Radix or React Aria, which handle the hard keyboard and focus logic while you supply the styles."
    ],
    keys: ["Follow the ARIA Authoring Practices for each widget.", "Keyboard: arrows inside widgets, Tab between them, Escape closes.", "Headless libraries handle the hard parts; you style them."],
    hint: "Use the keyboard on the tabs: Tab to focus, then the arrow keys. Compare with the broken version.",
    quiz: [
      { q: "In an accessible tabs component, how do users switch tabs with the keyboard?", a: ["Tab key moves through every tab", "Arrow keys move between tabs; Tab moves into the panel", "Only with the mouse"], c: 1, wrong: ["That's the pattern for a list of buttons, not tabs.", "", ""], why: "Arrows inside the tablist, Tab to move on: the APG tabs pattern." },
      { q: "A modal opens but keyboard focus stays on the page behind it. What's missing?", a: ["A higher z-index", "Moving focus into the dialog, trapping it there, and restoring it on close", "A darker backdrop"], c: 1, wrong: ["Visual stacking doesn't move focus.", "", "Looks don't affect focus."], why: "Focus management is the core of an accessible dialog." },
      { q: "Why do many design systems use Radix or React Aria?", a: ["They're the only way to style components", "They solve keyboard, focus and ARIA behaviour so the team can focus on styling", "They make bundles smaller"], c: 1, wrong: ["", "", ""], why: "Headless primitives give you tested behaviour without imposing a look." }
    ],
    mission: { title: "Accessible tabs", steps: ["Build a Tabs component following the APG tabs pattern", "Test it with only the keyboard and with a screen reader", "Rebuild it on Radix Tabs and compare the code"] },
    links: [["WAI-ARIA Authoring Practices Guide", "https://www.w3.org/WAI/ARIA/apg/"], ["Radix Primitives", "https://www.radix-ui.com/primitives"]]
  }),
  L({ id: "ds-storybook", world: "w20", title: "Docs with Storybook", demo: "storybook",
    blurb: "A workshop where every component and state lives on its own.",
    body: [
      "<b>Storybook</b> is a workshop for components. Each <b>story</b> renders one component in one state (Primary, Disabled, Loading, Long label). <b>Controls</b> let anyone change props live, and <b>Docs</b> pages generate usage tables from your TypeScript types.",
      "Stories double as tests: <b>visual regression</b> tools take screenshots of each story and flag pixel changes, and interaction tests click through them. For a design system, Storybook is the shared source of truth for designers, developers and QA."
    ],
    keys: ["One story = one component in one state.", "Controls and auto-docs come from your props.", "Stories power visual and interaction tests."],
    hint: "Pick a story in the sidebar and change its controls, as you would in Storybook.",
    quiz: [
      { q: "What is a \"story\" in Storybook?", a: ["A user persona", "One rendered state of a component, such as Button / Disabled", "A blog post about the component"], c: 1, wrong: ["", "", ""], why: "Stories capture each important state, including edge cases." },
      { q: "A small CSS change accidentally altered 30 components. How could you have caught it?", a: ["Manual QA on every page", "Visual regression tests that compare screenshots of every story", "Code review only"], c: 1, wrong: ["Slow and easy to miss.", "", "Reviewers rarely spot visual side-effects."], why: "Screenshot diffs of every story catch unintended visual changes." },
      { q: "Which stories should a Button have?", a: ["Only the default one", "Each variant and size, plus disabled, loading and long-label edge cases", "One per page that uses it"], c: 1, wrong: ["Bugs hide in the other states.", "", ""], why: "Stories document and test the states that matter." }
    ],
    mission: { title: "Component workshop", steps: ["Add Storybook to your React project", "Write stories for every Button variant and state, including a long label", "Enable auto-docs and share the Storybook link with a friend for feedback"] },
    links: [["Storybook docs", "https://storybook.js.org/docs"], ["Storybook: Visual tests", "https://storybook.js.org/docs/writing-tests/visual-testing"]]
  }),
  L({ id: "ds-versioning", world: "w20", title: "Token Pipelines & Versioning", demo: "semver",
    blurb: "From Figma variables to a versioned package teams can trust.",
    body: [
      "Mature design systems automate the path from design to code: <b>Figma variables</b> are exported as <b>tokens JSON</b>, a build tool like <b>Style Dictionary</b> turns them into CSS variables, TypeScript constants or native formats, and the component library is published as a <b>package</b>.",
      "Consumers rely on <b>semantic versioning</b>: MAJOR.MINOR.PATCH. Breaking changes (removing or renaming a prop) bump MAJOR, new backward-compatible features bump MINOR, fixes bump PATCH. A clear <b>changelog</b> and migration notes keep teams willing to upgrade."
    ],
    keys: ["Figma variables → tokens JSON → build → CSS/TS.", "SemVer: breaking = major, feature = minor, fix = patch.", "Changelogs and migration notes earn trust."],
    hint: "Follow a token through the pipeline, then pick changes and see which version number they need.",
    quiz: [
      { q: "You rename the Button prop \"type\" to \"variant\". Current version 2.4.1. Next version?", a: ["2.4.2", "2.5.0", "3.0.0"], c: 2, wrong: ["Patch is for fixes that change no API.", "Minor is for new, backward-compatible features.", ""], why: "Renaming a prop breaks existing code: that's a major change." },
      { q: "You add a new \"ghost\" variant without changing existing ones. Version 2.4.1 becomes…", a: ["2.4.2", "2.5.0", "3.0.0"], c: 1, wrong: ["", "", "Nothing breaks, so no major bump."], why: "New feature, backward compatible: minor." },
      { q: "Why generate tokens from one JSON source instead of copying values by hand?", a: ["JSON is faster to read", "One source of truth: Figma, web and mobile stay in sync automatically", "It's required by React"], c: 1, wrong: ["", "", ""], why: "Copying by hand drifts; a pipeline keeps every platform consistent." }
    ],
    mission: { title: "Ship a release", steps: ["Export your Figma variables (or write tokens.json by hand)", "Build CSS variables from it with Style Dictionary", "Publish your component library as a package with a changelog and version 1.0.0"] },
    links: [["Style Dictionary", "https://styledictionary.com/"], ["Semantic Versioning", "https://semver.org/"]]
  }),

  /* ================= Rendering Ridge ================= */
  L({ id: "rendering-strategies", world: "w21", title: "Rendering Strategies", demo: "render",
    blurb: "Client, server, static: where your HTML gets made.",
    body: [
      "<b>Client-side rendering</b> (CSR) sends an almost empty HTML page and JavaScript builds it in the browser: simple to host, but slow first paint and weaker SEO. <b>Server-side rendering</b> (SSR) builds HTML on each request: fast to show, fresh data, but needs a server. <b>Static generation</b> (SSG) builds HTML once at deploy time: fastest, but data is only as fresh as the last build.",
      "Modern frameworks like Next.js mix them per page: a static marketing page, a server-rendered product page, a client-heavy dashboard. <b>Hydration</b> is the step where JavaScript makes server-rendered HTML interactive, and it's a common performance cost."
    ],
    keys: ["CSR: build in the browser. SSR: build per request. SSG: build at deploy.", "Choose per page, based on freshness and speed needs.", "Hydration makes server HTML interactive, at a cost."],
    hint: "Pick a strategy and watch when the content appears and when the page becomes interactive. Timings are illustrative.",
    quiz: [
      { q: "A blog with posts that change weekly, where SEO matters most. Best default?", a: ["Client-side rendering", "Static generation, rebuilt or revalidated when posts change", "Server-side rendering on every request"], c: 1, wrong: ["Slow first paint and weaker SEO.", "", "Works, but wastes server time on content that rarely changes."], why: "Static pages are fastest and crawlable; revalidation keeps them fresh enough." },
      { q: "A logged-in dashboard with live, personal data. Best fit?", a: ["Static generation", "Server rendering for the shell plus client fetching for live data", "A PDF"], c: 1, wrong: ["Personal, changing data can't be built once at deploy.", "", ""], why: "Personal and live data needs request-time or client-side work." },
      { q: "What is hydration?", a: ["Compressing images", "JavaScript attaching event handlers and state to server-rendered HTML", "Caching API data"], c: 1, wrong: ["", "", ""], why: "Until hydration finishes, the page can look ready but not respond." }
    ],
    mission: { title: "Strategy map", steps: ["List 6 pages of an app you'd build and pick CSR, SSR or SSG for each, with a reason", "Build one static and one server-rendered page in Next.js", "Compare their load in Chrome DevTools' Performance panel"] },
    links: [["web.dev: Rendering on the web", "https://web.dev/articles/rendering-on-the-web"], ["Next.js docs", "https://nextjs.org/docs"]]
  }),
  L({ id: "server-components", world: "w21", title: "Server Components", demo: "rsc",
    blurb: "Run components on the server and ship less JavaScript.",
    body: [
      "<b>React Server Components</b> (RSC) run only on the server: they can read databases or files directly, and their code is never sent to the browser. <b>Client Components</b>, marked with <code>\"use client\"</code>, run in the browser and can use state, effects and event handlers.",
      "The skill is drawing the boundary: keep most of the tree as server components, and push <code>\"use client\"</code> down to the small interactive leaves (a Like button, a carousel). Everything a client component imports joins the browser bundle, so a <code>\"use client\"</code> at the top of a page makes the whole page client-side."
    ],
    keys: ["Server components: data access, zero browser JavaScript.", "Client components: state, effects, events.", "Push \"use client\" down to the interactive leaves."],
    hint: "Toggle \"use client\" on parts of the product page and watch the JavaScript sent to the browser.",
    quiz: [
      { q: "A product page puts \"use client\" at the very top because one Like button needs state. Problem?", a: ["None", "The whole page and its imports become client JavaScript; only the Like button needed it", "Server components can't show images"], c: 1, wrong: ["It works, but ships far more JavaScript than needed.", "", ""], why: "Move \"use client\" to the Like button; keep the rest on the server." },
      { q: "Which can a Server Component do?", a: ["useState and onClick handlers", "Read from a database directly", "Access window.localStorage"], c: 1, wrong: ["Those need the browser: client components.", "", "There's no window on the server."], why: "Server components run where your data is." },
      { q: "Why do server components reduce bundle size?", a: ["They are minified more", "Their code and dependencies never ship to the browser", "They use less CSS"], c: 1, wrong: ["", "", ""], why: "Only client components (and their imports) end up in the bundle." }
    ],
    mission: { title: "Draw the boundary", steps: ["Build a Next.js page that fetches data in a server component", "Add one interactive client component (a Like button) as a leaf", "Check the bundle with the Next.js build output and compare with an all-client version"] },
    links: [["React: Server Components", "https://react.dev/reference/rsc/server-components"], ["React: 'use client'", "https://react.dev/reference/rsc/use-client"]]
  }),
  L({ id: "code-splitting", world: "w21", title: "Routing & Code Splitting", demo: "bundles",
    blurb: "Load only the code the current page needs.",
    body: [
      "If an app ships all its JavaScript at once, the first screen waits for code it doesn't need yet: the settings page, the chart library, the rich-text editor. <b>Code splitting</b> cuts the bundle into chunks that load on demand.",
      "Frameworks split by <b>route</b> automatically. You can also split heavy components with <code>React.lazy</code> and dynamic <code>import()</code>, loading them when the user opens that feature. Keep an eye on the <b>initial bundle</b>, the code needed before anything is interactive, because it hits LCP and INP directly."
    ],
    keys: ["Split by route first; frameworks often do it for you.", "Lazy-load heavy, rarely used features.", "Watch the initial bundle size: it delays interactivity."],
    hint: "Lazy-load the heavy features and watch the initial download shrink. Sizes are example numbers.",
    quiz: [
      { q: "A 400 KB chart library is used only on the Reports page, but loads on the home page. Fix?", a: ["Minify it more", "Load it only on the Reports route (route splitting or dynamic import)", "Use a CDN"], c: 1, wrong: ["Still 400 KB the home page doesn't need.", "", "Faster delivery, but still unneeded code on the home page."], why: "Code that isn't needed yet shouldn't be in the initial bundle." },
      { q: "What does React.lazy(() => import(\"./Editor\")) do?", a: ["Makes Editor render slower", "Loads the Editor's code only when it's first rendered", "Removes Editor from the app"], c: 1, wrong: ["", "", ""], why: "It creates a separate chunk fetched on demand (with a Suspense fallback)." },
      { q: "Which metric does a huge initial bundle hurt most directly?", a: ["CLS", "INP and time to interactive", "Image quality"], c: 1, wrong: ["Layout shift isn't caused by bundle size.", "", ""], why: "The main thread is busy parsing and running code before it can respond." }
    ],
    mission: { title: "Bundle diet", steps: ["Run a bundle analyser on one of your projects", "Lazy-load the two heaviest features", "Measure the initial bundle size and LCP before and after"] },
    links: [["React: lazy", "https://react.dev/reference/react/lazy"], ["MDN: Dynamic import()", "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/import"]]
  }),

  /* ================= State Station ================= */
  L({ id: "state-kinds", world: "w22", title: "Kinds of State", demo: "statesort",
    blurb: "Put each piece of state in the right home.",
    body: [
      "\"State management\" sounds like one problem, but there are several kinds of state: <b>local UI state</b> (is this dropdown open?), <b>form state</b>, <b>URL state</b> (search query, filters, current tab), <b>global client state</b> (theme, logged-in user), and <b>server state</b> (data that lives in your database and is cached in the browser).",
      "Most bugs come from storing state in the wrong place: server data copied into a global store and going stale, filters that aren't in the URL so links can't be shared, or local UI state lifted so high that the whole app re-renders. Choose the smallest home that works."
    ],
    keys: ["Local, form, URL, global client and server state are different jobs.", "Server data belongs in a server-state cache, not a global store.", "Shareable things (filters, tabs) belong in the URL."],
    hint: "Sort each piece of state into the home it belongs in.",
    quiz: [
      { q: "Search filters reset when users share a link. Where should the filters live?", a: ["useState in the page", "In the URL query string", "localStorage"], c: 1, wrong: ["Lost on reload and not shareable.", "", "Not shareable and surprising across tabs."], why: "URL state is shareable, bookmarkable and survives reloads." },
      { q: "A product list is copied from the API into a global store and often shows old prices. Better approach?", a: ["Refresh the whole page every minute", "Treat it as server state with a cache library like TanStack Query", "Store it in a cookie"], c: 1, wrong: ["Blunt and slow.", "", ""], why: "Server-state libraries handle caching, refetching and staleness for you." },
      { q: "Where should \"is this dropdown open\" live?", a: ["Global store", "Local state in the dropdown component", "The URL"], c: 1, wrong: ["Nothing else needs it; global causes unnecessary re-renders.", "", "Not worth sharing or bookmarking."], why: "Keep state as close as possible to where it's used." }
    ],
    mission: { title: "State audit", steps: ["List every piece of state in an app you've built", "Label each one: local, form, URL, global or server", "Move one misplaced piece to its proper home"] },
    links: [["React: Choosing the state structure", "https://react.dev/learn/choosing-the-state-structure"], ["TkDodo: React Query as a state manager", "https://tkdodo.eu/blog/react-query-as-a-state-manager"]]
  }),
  L({ id: "server-state", world: "w22", title: "Server State & Caching", demo: "querycache",
    blurb: "Fetch once, show instantly, refresh quietly.",
    body: [
      "Data from your API is a snapshot that can go stale. Libraries like <b>TanStack Query</b> or SWR cache each request by a <b>query key</b>, show cached data instantly, and <b>revalidate</b> in the background (stale-while-revalidate). They also dedupe duplicate requests and retry failures.",
      "Key settings: <b>staleTime</b> (how long data counts as fresh), <b>invalidation</b> after a mutation (refetch the list after adding an item), and <b>optimistic updates</b> (show the change immediately, roll back on error)."
    ],
    keys: ["Cache by query key; show cached data instantly.", "Stale-while-revalidate: show old data, refresh in the background.", "Invalidate after mutations; optimistic updates feel instant."],
    hint: "Navigate between the pages with and without a cache. Watch the network requests and loading spinners.",
    quiz: [
      { q: "Users see a spinner every time they return to the Products page, even seconds later. Fix?", a: ["A faster spinner", "Cache the query and show cached data while revalidating", "Load all products at app start"], c: 1, wrong: ["", "", "Slows the first load for data that may never be viewed."], why: "Stale-while-revalidate: instant from cache, fresh in the background." },
      { q: "After adding a new todo, the list doesn't show it. What's missing?", a: ["A page reload", "Invalidating (refetching) the todos query after the mutation", "A longer staleTime"], c: 1, wrong: ["Heavy-handed and loses state.", "", "That makes it worse: data stays \"fresh\" longer."], why: "Mutations should invalidate the queries they affect." },
      { q: "What is an optimistic update?", a: ["Hoping the server is fast", "Updating the UI immediately, then rolling back if the server request fails", "Caching forever"], c: 1, wrong: ["", "", ""], why: "It makes likes, toggles and edits feel instant." }
    ],
    mission: { title: "Cache it", steps: ["Add TanStack Query to a React app that fetches data", "Set a sensible staleTime and invalidate after one mutation", "Add an optimistic update to a toggle (like or favourite)"] },
    links: [["TanStack Query", "https://tanstack.com/query/latest"], ["web.dev: stale-while-revalidate", "https://web.dev/articles/stale-while-revalidate"]]
  }),
  L({ id: "forms-validation", world: "w22", title: "Forms & Validation", demo: "formval",
    blurb: "Validate at the right moment, with one shared schema.",
    body: [
      "Forms are where users meet your app's rules. Define those rules once in a <b>schema</b> (for example with zod) and use it both in the browser, for quick feedback, and on the server, because client validation can always be bypassed.",
      "<b>Timing</b> matters: validating on every keystroke shows errors while people are still typing; validating only on submit hides problems until the end. A good default is <b>validate on blur</b>, then re-validate on change once a field has an error. Libraries like React Hook Form keep big forms fast."
    ],
    keys: ["One schema for client and server.", "Validate on blur, then on change once there's an error.", "Client checks are for UX; the server must always check too."],
    hint: "Switch when validation runs and type in the form. Notice which timing feels kind.",
    quiz: [
      { q: "An email field shows \"Invalid email\" after the first letter is typed. Better timing?", a: ["Validate on every keystroke anyway", "Validate when the field loses focus, then live once it has an error", "Only validate on the server"], c: 1, wrong: ["It scolds users before they finish typing.", "", "Too late: users get no help while filling the form."], why: "Blur first, then live corrections, is the friendliest pattern." },
      { q: "Why validate on the server if the client already validates?", a: ["For speed", "Client checks can be bypassed; the server must protect its data", "Browsers can't validate"], c: 1, wrong: ["", "", ""], why: "Never trust the client; the shared schema makes double validation cheap." },
      { q: "Where should validation rules be defined?", a: ["Copied into every form and API route", "Once, in a shared schema used by both client and server", "Only in the database"], c: 1, wrong: ["Copies drift apart.", "", "Too late for good feedback."], why: "One source of truth keeps rules consistent." }
    ],
    mission: { title: "Solid sign-up form", steps: ["Build a sign-up form with React Hook Form and a zod schema", "Validate on blur and show errors next to each field", "Reuse the same schema in an API route"] },
    links: [["React Hook Form", "https://react-hook-form.com/"], ["zod", "https://zod.dev/"]]
  }),

  /* ================= Structure Summit ================= */
  L({ id: "component-patterns", world: "w23", title: "Component Patterns", demo: "patterns",
    blurb: "Composition, custom hooks and context, used at the right time.",
    body: [
      "As apps grow, a few patterns keep components simple. <b>Composition</b> passes components as children instead of passing data through layers. <b>Custom hooks</b> extract reusable logic (<code>useDebounce</code>, <code>useCart</code>) from components. <b>Context</b> shares values many components need, like the theme or the current user.",
      "The common smell is <b>prop drilling</b>: passing a prop through five components that don't use it. Fix it with composition first (it's simpler), and reach for context only when data is truly needed in many places. Keep components focused: one reason to change."
    ],
    keys: ["Prefer composition before context.", "Custom hooks extract reusable logic.", "Context for app-wide values; avoid drilling through layers that don't care."],
    hint: "Compare prop drilling with composition and context. Watch which components have to know about the user.",
    quiz: [
      { q: "The user object is passed through 5 components that don't use it, just to reach Avatar. Fix?", a: ["Pass it through more components", "Use composition (pass <Avatar user={user}/> as a child) or context if many places need it", "Make user a global variable"], c: 1, wrong: ["", "", "Untracked globals break re-rendering and testing."], why: "Composition removes the middlemen; context helps when many components need it." },
      { q: "Three components repeat the same 30 lines of fetch + loading + error logic. Best refactor?", a: ["Copy it into a utils.js file", "Extract a custom hook like useProducts()", "Put it all in one giant component"], c: 1, wrong: ["Logic with state needs to be a hook.", "", ""], why: "Custom hooks share stateful logic between components." },
      { q: "When is context a poor choice?", a: ["For the theme", "For a value that changes very often and that only one small subtree needs", "For the logged-in user"], c: 1, wrong: ["Theme is a classic good use.", "", "Also a classic good use."], why: "Every consumer re-renders on change; keep frequent, local state local." }
    ],
    mission: { title: "Refactor session", steps: ["Find prop drilling in a project and fix it with composition", "Extract one custom hook from duplicated logic", "Add a ThemeContext and use it in two components"] },
    links: [["React: Passing data deeply with context", "https://react.dev/learn/passing-data-deeply-with-context"], ["React: Reusing logic with custom hooks", "https://react.dev/learn/reusing-logic-with-custom-hooks"]]
  }),
  L({ id: "project-structure", world: "w23", title: "Project Structure", demo: "folders",
    blurb: "Organise by feature so changes stay in one place.",
    body: [
      "Small apps often group files by <b>type</b>: <code>components/</code>, <code>hooks/</code>, <code>services/</code>. As they grow, one feature gets scattered across many folders. <b>Feature-based</b> structure groups everything for a feature together: <code>features/cart/</code> holds its components, hooks, API calls and tests.",
      "Add simple <b>dependency rules</b>: shared UI (your design system) never imports from features; features don't reach into each other's internals, only their public <code>index.ts</code>. Rules like these keep a codebase changeable for years, and tools like ESLint can enforce them."
    ],
    keys: ["Group by feature, not by file type.", "Shared code never depends on feature code.", "Features expose a small public API (index.ts)."],
    hint: "Pick a change and see how many folders you'd touch in each structure.",
    quiz: [
      { q: "Adding a \"favourites\" feature means editing files in 6 different top-level folders. What structure would help?", a: ["Put everything in one folder", "Feature-based folders, so favourites lives in features/favourites/", "More type folders"], c: 1, wrong: ["Chaos at scale.", "", ""], why: "Feature folders keep a change in one place." },
      { q: "Your shared Button imports from features/cart. Why is that a problem?", a: ["It's not", "Shared UI now depends on a feature, creating tangled dependencies and possible cycles", "Buttons can't import anything"], c: 1, wrong: ["", "", ""], why: "Dependencies should point one way: features → shared, never back." },
      { q: "What should features/cart/index.ts do?", a: ["Contain all the cart code", "Export only what other parts of the app may use", "Nothing, it's optional"], c: 1, wrong: ["", "", ""], why: "A small public API lets you change internals freely." }
    ],
    mission: { title: "Restructure", steps: ["Draw the current folder tree of one of your projects", "Move one feature into features/<name>/ with an index.ts", "Add an ESLint import rule that stops shared code importing features"] },
    links: [["Bulletproof React", "https://github.com/alan2207/bulletproof-react"], ["Feature-Sliced Design", "https://feature-sliced.design/"]]
  }),
  L({ id: "api-errors", world: "w23", title: "API Layer & Errors", demo: "errorbound",
    blurb: "One place for API calls, and failures that don't break everything.",
    body: [
      "Scattering <code>fetch</code> calls across components makes changes painful. Put them in an <b>API layer</b>: typed functions like <code>getProducts()</code> that handle the base URL, auth headers, JSON parsing and errors in one place.",
      "Then plan for failure. Every data view needs <b>loading</b>, <b>empty</b>, <b>error</b> and <b>success</b> states. In React, an <b>error boundary</b> catches crashes in part of the tree and shows a fallback with a retry, so one broken widget doesn't blank the whole page. Report errors to monitoring so you hear about them."
    ],
    keys: ["A typed API layer: one place for URLs, auth and parsing.", "Every view handles loading, empty, error and success.", "Error boundaries contain crashes to one area."],
    hint: "Break the recommendations widget and compare the page with and without an error boundary.",
    quiz: [
      { q: "The API base URL changes and you must edit 40 components. What would have prevented this?", a: ["Using axios", "An API layer: components call typed functions, only the layer knows URLs", "Environment variables alone"], c: 1, wrong: ["A library doesn't stop scattering calls.", "", "Helps, but calls are still scattered."], why: "Centralising calls makes changes one-line edits." },
      { q: "A crash in the recommendations widget blanks the entire page. Fix?", a: ["try/catch around the whole app", "Wrap the widget in an error boundary with a fallback and retry", "Remove the widget"], c: 1, wrong: ["try/catch doesn't catch React render errors.", "", ""], why: "Error boundaries isolate failures to one part of the UI." },
      { q: "Which states should a data-driven list design and handle?", a: ["Success only", "Loading, empty, error and success", "Loading and success"], c: 1, wrong: ["", "", "Empty and error still happen in real life."], why: "Real data is slow, missing or broken sometimes." }
    ],
    mission: { title: "Resilient data", steps: ["Create an api/ module with typed functions for your app's endpoints", "Add loading, empty and error states to one list", "Wrap a risky widget in an error boundary with a retry button"] },
    links: [["React: Error boundaries", "https://react.dev/reference/react/Component#catching-rendering-errors-with-an-error-boundary"], ["react-error-boundary", "https://github.com/bvaughn/react-error-boundary"]]
  }),

  /* ================= Quality Quarry ================= */
  L({ id: "testing-strategy", world: "w24", title: "Testing Strategy", demo: "testmix",
    blurb: "Test what users do, mostly with integration tests.",
    body: [
      "Tests come in layers: <b>static</b> checks (TypeScript, ESLint) catch typos for free; <b>unit</b> tests check small pure functions; <b>integration</b> tests render components together and use them like a user would; <b>end-to-end</b> (E2E) tests drive a real browser through whole flows.",
      "The <b>testing trophy</b> suggests most of your effort in integration tests: they give the most confidence per minute of test time. Test behaviour, not implementation: <i>\"clicking Add shows the item in the cart\"</i>, not <i>\"setState was called\"</i>. Tools: Vitest, Testing Library and Playwright."
    ],
    keys: ["Static, unit, integration, E2E: each catches different bugs.", "Most effort in integration tests.", "Test behaviour users see, not internals."],
    hint: "Change the test mix and watch confidence and test-suite speed.",
    quiz: [
      { q: "Which test is most valuable for a checkout form?", a: ["A unit test that the component's state variable updates", "An integration test that fills the form, submits it and sees the confirmation", "A snapshot of the HTML"], c: 1, wrong: ["It tests internals; it breaks on refactors and misses real bugs.", "", "Snapshots break often and say little about behaviour."], why: "Test what the user does and sees." },
      { q: "Your E2E suite takes 40 minutes and is flaky. Better balance?", a: ["Add more E2E tests", "Keep a few E2E tests for critical flows, move most checks to integration tests", "Delete all tests"], c: 1, wrong: ["Slower and flakier.", "", ""], why: "E2E for the critical paths, integration for breadth." },
      { q: "Which layer catches \"called a function with the wrong argument type\" for free?", a: ["E2E tests", "Static checks with TypeScript", "Manual QA"], c: 1, wrong: ["Expensive way to find a typo.", "", ""], why: "The type checker catches it before anything runs." }
    ],
    mission: { title: "Test suite", steps: ["Add Vitest and Testing Library to a React project", "Write 3 integration tests for a real user flow", "Add one Playwright E2E test for the most critical path"] },
    links: [["Kent C. Dodds: The testing trophy", "https://kentcdodds.com/blog/the-testing-trophy-and-testing-classifications"], ["Testing Library", "https://testing-library.com/"], ["Playwright", "https://playwright.dev/"]]
  }),
  L({ id: "ci-cd", world: "w24", title: "Tooling & CI/CD", demo: "pipeline",
    blurb: "Let robots check every change before it ships.",
    body: [
      "<b>Continuous integration</b> (CI) runs checks on every pull request: install, lint, type-check, test and build. If any step fails, the change can't be merged. <b>Continuous delivery</b> (CD) then deploys automatically, often with a <b>preview deployment</b> for each pull request so reviewers can click through the change.",
      "Local tooling supports it: <b>Prettier</b> formats code, <b>ESLint</b> catches bugs and enforces rules, and pre-commit hooks run quick checks before code leaves your machine. The goal is boring, reliable releases."
    ],
    keys: ["CI on every PR: lint, type-check, test, build.", "A red pipeline blocks the merge.", "Preview deploys let reviewers try the change."],
    hint: "Run the pipeline, then inject a problem at a stage and see where it stops.",
    quiz: [
      { q: "A teammate merged code that breaks the build in production. What would have prevented it?", a: ["Code review only", "A CI pipeline that runs the build and tests and blocks merging on failure", "Deploying less often"], c: 1, wrong: ["Humans miss things; machines don't get tired.", "", "Slower releases, same risk."], why: "Required CI checks stop broken code before merge." },
      { q: "What does a preview deployment give reviewers?", a: ["Faster builds", "A live URL of the pull request's version to click through", "Automatic approval"], c: 1, wrong: ["", "", ""], why: "Reviewers can see and use the change, not just read the diff." },
      { q: "Which order makes sense for CI steps?", a: ["Deploy → test → lint", "Install → lint & type-check → test → build → deploy", "Build → deploy → lint"], c: 1, wrong: ["", "", ""], why: "Cheap, fast checks first; deploy only when everything passes." }
    ],
    mission: { title: "Your pipeline", steps: ["Add ESLint, Prettier and a type-check script to a project", "Create a GitHub Actions workflow that runs lint, type-check, test and build on pull requests", "Connect the repo to Vercel or Netlify for preview deployments"] },
    links: [["GitHub Actions docs", "https://docs.github.com/en/actions"], ["ESLint", "https://eslint.org/"], ["Prettier", "https://prettier.io/"]]
  }),
  L({ id: "monitoring-security", world: "w24", title: "Monitoring & Security", demo: "xss",
    blurb: "Know when production breaks, and don't let attackers in.",
    body: [
      "After launch, you need to know what users experience. <b>Error monitoring</b> (like Sentry) reports crashes with stack traces and context; <b>real user monitoring</b> collects Core Web Vitals from real devices. Without them, you only hear about problems when users complain.",
      "Front-end security basics: never insert user content as HTML (<code>innerHTML</code>) without sanitising it, because that allows <b>cross-site scripting</b> (XSS); use <code>textContent</code> or your framework's default escaping. Add a <b>Content Security Policy</b>, keep secrets out of front-end code, and store auth tokens in secure, HttpOnly cookies rather than localStorage."
    ],
    keys: ["Monitor errors and real-user Web Vitals in production.", "Never inject user content as raw HTML: XSS.", "CSP, no secrets in the bundle, HttpOnly cookies for auth."],
    hint: "Post a comment containing HTML and compare unsafe innerHTML with safe text rendering. Nothing actually runs: it's a simulation.",
    quiz: [
      { q: "A comment box renders comments with innerHTML. A user posts <img src=x onerror=…>. What's the risk?", a: ["A broken image", "Cross-site scripting: their code runs in other users' browsers", "Nothing in modern browsers"], c: 1, wrong: ["The broken image is just the trigger.", "", "Browsers run inline event handlers inserted as HTML."], why: "Render user content as text, or sanitise it, never raw HTML." },
      { q: "Where should a front-end store a session token?", a: ["localStorage", "A Secure, HttpOnly cookie set by the server", "A global JavaScript variable"], c: 1, wrong: ["Any injected script can read localStorage.", "", "Lost on reload, and readable by scripts."], why: "HttpOnly cookies can't be read by JavaScript, which limits XSS damage." },
      { q: "Users report \"the page is blank sometimes\" but you can't reproduce it. What helps most?", a: ["Asking for screenshots", "Error monitoring that captures the crash, browser and stack trace", "Adding more console.log"], c: 1, wrong: ["Slow and incomplete.", "", "Logs on users' machines never reach you."], why: "Monitoring tells you what broke, where and for whom." }
    ],
    mission: { title: "Production ready", steps: ["Add error monitoring (e.g. Sentry) to a deployed project", "Search your code for innerHTML and replace or sanitise each one", "Add a Content Security Policy header and check nothing breaks"] },
    links: [["OWASP: XSS prevention cheat sheet", "https://cheatsheetseries.owasp.org/cheatsheets/Cross_Site_Scripting_Prevention_Cheat_Sheet.html"], ["MDN: Content Security Policy", "https://developer.mozilla.org/en-US/docs/Web/HTTP/CSP"], ["Sentry docs", "https://docs.sentry.io/"]]
  }),

  /* ================= Capstones ================= */
  { id: "cap-design-system", world: "w8", title: "Your Design System", type: "project",
    blurb: "Ship a real, documented, themeable component library.",
    body: ["Build the design system for your own app: tokens from Figma, accessible React components with clean APIs, light and dark themes, Storybook docs and a versioned package. Then rebuild one screen of Craftpilot with it."],
    uses: ["Design tokens", "Component API design", "Theming", "Accessible components", "Storybook", "Versioning"],
    steps: ["Define tokens in Figma variables and export them to tokens.json", "Build Button, Input, Card, Tabs and Dialog with typed variant props", "Add light, dark and high-contrast themes using semantic tokens only", "Document every component and state in Storybook", "Publish version 1.0.0 with a changelog", "Rebuild one Craftpilot screen using only your library"]
  },
  { id: "cap-architecture", world: "w8", title: "Production-grade App", type: "project",
    blurb: "Rebuild Craftpilot with a real front-end architecture.",
    body: ["Apply the whole Architecture path to your flagship: the right rendering strategy per page, server state with caching, feature-based structure, a typed API layer, tests at every level, a CI pipeline and monitoring. This is the project you'll talk about most in interviews."],
    uses: ["Rendering strategies", "Server Components", "State & caching", "Project structure", "Testing", "CI/CD", "Monitoring & security"],
    steps: ["Write a one-page architecture decision record (ADR) for rendering, state and structure", "Set up Next.js with feature-based folders and a typed API layer", "Move progress data to server state with caching and optimistic updates", "Add integration tests and one Playwright E2E test for the lesson flow", "Add a CI pipeline with preview deploys", "Add error monitoring and a Content Security Policy"]
  }
  ];

  const W = window.WORLDS;
  const after = (id, list) => { const at = W.findIndex((w) => w.id === id) + 1; W.splice(at, 0, ...list); };
  after("w19", NEW_WORLDS);
  const all = window.LESSONS.concat(NEW_LESSONS);
  window.LESSONS.length = 0;
  W.forEach((w) => all.filter((l) => l.world === w.id).forEach((l) => window.LESSONS.push(l)));
})();
