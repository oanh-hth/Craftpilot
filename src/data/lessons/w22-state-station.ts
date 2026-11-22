/* Moved from the reference app by scripts/extract-content.mjs. Edit freely: this file is now the source. */
import type { Stop } from "../types.ts";

/** State Station: State, server cache & forms */
const stops: Stop[] = [
  {
    kind: "lesson",
    id: "state-kinds",
    world: "w22",
    title: "Kinds of State",
    demo: "statesort",
    blurb: "Put each piece of state in the right home.",
    body: [
      "\"State management\" sounds like one problem, but there are several kinds of state: <b>local UI state</b> (is this dropdown open?), <b>form state</b>, <b>URL state</b> (search query, filters, current tab), <b>global client state</b> (theme, logged-in user), and <b>server state</b> (data that lives in your database and is cached in the browser).",
      "Most bugs come from storing state in the wrong place: server data copied into a global store and going stale, filters that aren't in the URL so links can't be shared, or local UI state lifted so high that the whole app re-renders. Choose the smallest home that works.",
    ],
    keyPoints: [
      "Local, form, URL, global client and server state are different jobs.",
      "Server data belongs in a server-state cache, not a global store.",
      "Shareable things (filters, tabs) belong in the URL.",
    ],
    hint: "Sort each piece of state into the home it belongs in.",
    quiz: [
      {
        question: "Search filters reset when users share a link. Where should the filters live?",
        options: ["useState in the page", "In the URL query string", "localStorage"],
        answer: 1,
        wrong: ["Lost on reload and not shareable.", "", "Not shareable and surprising across tabs."],
        why: "URL state is shareable, bookmarkable and survives reloads.",
      },
      {
        question: "A product list is copied from the API into a global store and often shows old prices. Better approach?",
        options: [
          "Refresh the whole page every minute",
          "Treat it as server state with a cache library like TanStack Query",
          "Store it in a cookie",
        ],
        answer: 1,
        wrong: ["Blunt and slow.", "", ""],
        why: "Server-state libraries handle caching, refetching and staleness for you.",
      },
      {
        question: "Where should \"is this dropdown open\" live?",
        options: ["Global store", "Local state in the dropdown component", "The URL"],
        answer: 1,
        wrong: [
          "Nothing else needs it; global causes unnecessary re-renders.",
          "",
          "Not worth sharing or bookmarking.",
        ],
        why: "Keep state as close as possible to where it's used.",
      },
    ],
    mission: {
      title: "State audit",
      steps: [
        "List every piece of state in an app you've built",
        "Label each one: local, form, URL, global or server",
        "Move one misplaced piece to its proper home",
      ],
    },
    links: [
      {
        label: "React: Choosing the state structure",
        url: "https://react.dev/learn/choosing-the-state-structure",
      },
      {
        label: "TkDodo: React Query as a state manager",
        url: "https://tkdodo.eu/blog/react-query-as-a-state-manager",
      },
    ],
  },
  {
    kind: "lesson",
    id: "server-state",
    world: "w22",
    title: "Server State & Caching",
    demo: "querycache",
    blurb: "Fetch once, show instantly, refresh quietly.",
    body: [
      "Data from your API is a snapshot that can go stale. Libraries like <b>TanStack Query</b> or SWR cache each request by a <b>query key</b>, show cached data instantly, and <b>revalidate</b> in the background (stale-while-revalidate). They also dedupe duplicate requests and retry failures.",
      "Key settings: <b>staleTime</b> (how long data counts as fresh), <b>invalidation</b> after a mutation (refetch the list after adding an item), and <b>optimistic updates</b> (show the change immediately, roll back on error).",
    ],
    keyPoints: [
      "Cache by query key; show cached data instantly.",
      "Stale-while-revalidate: show old data, refresh in the background.",
      "Invalidate after mutations; optimistic updates feel instant.",
    ],
    hint: "Navigate between the pages with and without a cache. Watch the network requests and loading spinners.",
    quiz: [
      {
        question: "Users see a spinner every time they return to the Products page, even seconds later. Fix?",
        options: [
          "A faster spinner",
          "Cache the query and show cached data while revalidating",
          "Load all products at app start",
        ],
        answer: 1,
        wrong: ["", "", "Slows the first load for data that may never be viewed."],
        why: "Stale-while-revalidate: instant from cache, fresh in the background.",
      },
      {
        question: "After adding a new todo, the list doesn't show it. What's missing?",
        options: [
          "A page reload",
          "Invalidating (refetching) the todos query after the mutation",
          "A longer staleTime",
        ],
        answer: 1,
        wrong: ["Heavy-handed and loses state.", "", "That makes it worse: data stays \"fresh\" longer."],
        why: "Mutations should invalidate the queries they affect.",
      },
      {
        question: "What is an optimistic update?",
        options: [
          "Hoping the server is fast",
          "Updating the UI immediately, then rolling back if the server request fails",
          "Caching forever",
        ],
        answer: 1,
        wrong: ["", "", ""],
        why: "It makes likes, toggles and edits feel instant.",
      },
    ],
    mission: {
      title: "Cache it",
      steps: [
        "Add TanStack Query to a React app that fetches data",
        "Set a sensible staleTime and invalidate after one mutation",
        "Add an optimistic update to a toggle (like or favourite)",
      ],
    },
    links: [
      {
        label: "TanStack Query",
        url: "https://tanstack.com/query/latest",
      },
      {
        label: "web.dev: stale-while-revalidate",
        url: "https://web.dev/articles/stale-while-revalidate",
      },
    ],
  },
  {
    kind: "lesson",
    id: "forms-validation",
    world: "w22",
    title: "Forms & Validation",
    demo: "formval",
    blurb: "Validate at the right moment, with one shared schema.",
    body: [
      "Forms are where users meet your app's rules. Define those rules once in a <b>schema</b> (for example with zod) and use it both in the browser, for quick feedback, and on the server, because client validation can always be bypassed.",
      "<b>Timing</b> matters: validating on every keystroke shows errors while people are still typing; validating only on submit hides problems until the end. A good default is <b>validate on blur</b>, then re-validate on change once a field has an error. Libraries like React Hook Form keep big forms fast.",
    ],
    keyPoints: [
      "One schema for client and server.",
      "Validate on blur, then on change once there's an error.",
      "Client checks are for UX; the server must always check too.",
    ],
    hint: "Switch when validation runs and type in the form. Notice which timing feels kind.",
    quiz: [
      {
        question: "An email field shows \"Invalid email\" after the first letter is typed. Better timing?",
        options: [
          "Validate on every keystroke anyway",
          "Validate when the field loses focus, then live once it has an error",
          "Only validate on the server",
        ],
        answer: 1,
        wrong: [
          "It scolds users before they finish typing.",
          "",
          "Too late: users get no help while filling the form.",
        ],
        why: "Blur first, then live corrections, is the friendliest pattern.",
      },
      {
        question: "Why validate on the server if the client already validates?",
        options: [
          "For speed",
          "Client checks can be bypassed; the server must protect its data",
          "Browsers can't validate",
        ],
        answer: 1,
        wrong: ["", "", ""],
        why: "Never trust the client; the shared schema makes double validation cheap.",
      },
      {
        question: "Where should validation rules be defined?",
        options: [
          "Copied into every form and API route",
          "Once, in a shared schema used by both client and server",
          "Only in the database",
        ],
        answer: 1,
        wrong: ["Copies drift apart.", "", "Too late for good feedback."],
        why: "One source of truth keeps rules consistent.",
      },
    ],
    mission: {
      title: "Solid sign-up form",
      steps: [
        "Build a sign-up form with React Hook Form and a zod schema",
        "Validate on blur and show errors next to each field",
        "Reuse the same schema in an API route",
      ],
    },
    links: [
      {
        label: "React Hook Form",
        url: "https://react-hook-form.com/",
      },
      {
        label: "zod",
        url: "https://zod.dev/",
      },
    ],
  },
];

export default stops;
