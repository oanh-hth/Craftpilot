/**
 * The shape of Craftpilot's course content.
 *
 * Content is plain data with no design in it: no CSS, no colours, no layout.
 * The app decides how it looks. That way you can redesign Craftpilot as
 * often as you like without touching a single lesson.
 */

/* ---------- Ids ---------- */

/**
 * Every world id, written out as a union of string literals.
 * A typo like `world: "w99"` is now a compile error instead of a lesson
 * that silently never shows up on the map.
 */
export type WorldId =
  | "w1" | "w2" | "w3" | "w4" | "w5" | "w6" | "w7" | "w8" | "w9" | "w10"
  | "w11" | "w12" | "w13" | "w14" | "w15" | "w16" | "w17" | "w18" | "w19" | "w20"
  | "w21" | "w22" | "w23" | "w24" | "w25" | "w26" | "w27" | "w28" | "w29" | "w30";

export type PathId = "base" | "creative" | "ux" | "design" | "arch" | "ai" | "summit";

export type ProjectId = "room" | "lexigrow" | "p2p";

/* ---------- Design hooks ---------- */

/**
 * The name of a colour in your design system, not a colour value.
 * The old app stored `"var(--c-coral)"`; here it is just `"coral"`, and your
 * design tokens decide what coral looks like in each theme.
 */
export type ColorToken =
  | "coral" | "sun" | "mint" | "rose" | "pink" | "orange" | "sky"
  | "teal" | "lime" | "gold" | "violet" | "indigo" | "leaf";

/** The name of a world's icon. Your design draws the icons. */
export type Glyph =
  | "box" | "gear" | "tree" | "palette" | "curve" | "spring" | "spark" | "wave" | "eye"
  | "pen" | "loop" | "layers" | "server" | "folder" | "shield" | "chip" | "code" | "flag";

/**
 * A string that contains HTML, such as `"Use <code>&lt;nav&gt;</code> for menus"`.
 * Only lesson bodies use it. Every other text field is plain text and must be
 * rendered as text, never as HTML.
 *
 * Most items are one paragraph's inline HTML. A few start with a block element
 * (`<div>`, `<ul>`, `<ol>`, `<table>` or `<pre>`) and are already a full block.
 */
export type Html = string;

/* ---------- Map ---------- */

export interface World {
  id: WorldId;
  name: string;
  /** What the world teaches, in a few words. */
  skill: string;
  color: ColorToken;
  glyph: Glyph;
  intro: string;
}

/** A route on the map: a group of worlds in the order you fly them. */
export interface Path {
  id: PathId;
  name: string;
  /** Short name for tabs. Falls back to `name`. */
  label?: string;
  emoji?: string;
  /** One line under the name, for Flight School and Portfolio Peak. */
  tag?: string;
  blurb: string;
  worlds: WorldId[];
  color: ColorToken;
  /** Rank titles you earn on this path, lowest first. Only branch paths have ranks. */
  ranks?: string[];
}

/* ---------- Stops: lessons and capstones ---------- */

export interface QuizQuestion {
  /** Stable id, used to save progress. Questions without one are saved by position. */
  id?: string;
  /** Group heading, for example "A · Real-world bugs". */
  part?: string;
  question: string;
  /** Code shown under the question, as plain text. */
  code?: string;
  options: string[];
  /** Index into `options` of the right answer. */
  answer: number;
  /** Why each option is wrong, by index. The right option's entry is "". */
  wrong?: string[];
  /** Shown after a right answer. */
  why: string;
}

export interface Mission {
  title: string;
  steps: string[];
}

export interface Link {
  label: string;
  url: string;
}

/** Fields every stop on the map has. */
interface StopBase {
  id: string;
  world: WorldId;
  title: string;
  blurb: string;
  body: Html[];
}

export interface Lesson extends StopBase {
  kind: "lesson";
  /** Which playground to show. The old ones live in reference/demos-*.js. */
  demo: string;
  keyPoints: string[];
  /** Instructions shown above the playground. */
  hint: string;
  /** Intro for the quiz. Only upgraded lessons have one. */
  quizIntro?: string;
  quiz: QuizQuestion[];
  mission: Mission;
  links: Link[];
}

/** A Portfolio Peak project that combines several paths. */
export interface Capstone extends StopBase {
  kind: "capstone";
  /** Skills it proves. */
  skills: string[];
  steps: string[];
}

/**
 * A stop is either a lesson or a capstone. Check `kind` to tell them apart,
 * and TypeScript narrows the type for you:
 *
 *   if (stop.kind === "lesson") stop.quiz   // OK
 *   else stop.steps                          // OK, it's a Capstone here
 */
export type Stop = Lesson | Capstone;

/* ---------- Your projects ---------- */

export interface Project {
  id: ProjectId;
  name: string;
  emoji: string;
  color: ColorToken;
  role: string;
  /** Null until the project has a repository. */
  repo: { url: string; label: string } | null;
  blurb: string;
  /** Paths whose lessons this project practises. */
  paths: PathId[];
  milestones: string[];
}

export interface ApplyTask {
  project: ProjectId;
  task: string;
}

/**
 * One "Apply it" task per world. Portfolio Peak (w8) has none, because its
 * capstones are projects already. `Exclude` removes "w8" from the key type, so
 * forgetting any other world is a compile error.
 */
export type ApplyTasks = Record<Exclude<WorldId, "w8">, ApplyTask>;
