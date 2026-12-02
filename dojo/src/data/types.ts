/**
 * FX Dojo content model.
 *
 * A challenge is one creative effect, distilled from the kind of work you see on
 * Codrops and Awwwards. You get a starter, a brief and a live target. Automated
 * checks prove the technique is there; your own eyes judge the feel.
 */

export type BeltId = 'white' | 'yellow' | 'orange' | 'green' | 'blue' | 'purple' | 'black'

export type Track = 'css' | 'svg' | 'js' | 'canvas' | 'webgl' | 'combo'

export interface Files {
  html: string
  css: string
  js: string
}

export type FileKey = keyof Files

/** What a check returns. `skip` means the browser can't run this check, so it doesn't block you. */
export type CheckOutcome = boolean | 'skip'

export interface PointerOptions {
  /** Mouse buttons held during a move: 1 while dragging. */
  buttons?: number
}

/** Everything a check can use. It runs in the app, reaching into the preview iframe. */
export interface CheckCtx {
  win: Window & typeof globalThis
  doc: Document
  /** Source files with comments stripped, so a TODO comment never passes a check. */
  html: string
  css: string
  js: string
  $(selector: string): HTMLElement | null
  $$(selector: string): HTMLElement[]
  /** Computed style value, optionally of a pseudo-element such as '::before'. */
  cs(el: Element | null, prop: string, pseudo?: string): string
  /** Every style rule in the page, including those inside @media, @supports, @layer and nesting. */
  rules(): CSSStyleRule[]
  /** True when some rule's selector matches `selector` and (if given) sets `prop`. */
  hasRule(selector: RegExp, prop?: string): boolean
  wait(ms: number): Promise<void>
  frames(n?: number): Promise<void>
  /** Virtual pointer: dispatches pointer + mouse events, including enter/leave, at viewport coordinates. */
  move(x: number, y: number, opts?: PointerOptions): void
  down(x: number, y: number): void
  up(x: number, y: number): void
  /** Moves the virtual pointer outside the page so hover effects end. */
  leave(): void
  /** Center of an element in viewport coordinates. */
  center(el: Element): { x: number; y: number }
  click(el: Element): void
  /** Instrumentation recorded inside the preview. */
  probe(): Probe
  /** Pixels of a canvas as a cheap fingerprint, for "did it change?" checks. */
  canvasPrint(canvas: HTMLCanvasElement | null, region?: { x: number; y: number; w: number; h: number }): number[]
  /** Parses a computed transform into translate, scale and skew numbers. */
  matrix(el: Element | null): { x: number; y: number; scaleX: number; scaleY: number; skew: boolean; is3d: boolean }
}

export interface Probe {
  raf: number
  animate: number
  viewTransitions: number
  observers: number
  contexts: Record<string, number>
  shadersCompiled: number
  shaderErrors: string[]
  uniformCalls: number
  textures: number
  errors: string[]
}

export interface Check {
  label: string
  run: (ctx: CheckCtx) => CheckOutcome | Promise<CheckOutcome>
}

export interface Link {
  label: string
  url: string
}

export interface Challenge {
  id: string
  belt: BeltId
  title: string
  /** One line, shown on the map tile. */
  tagline: string
  tracks: Track[]
  /** Rough time for a first attempt. */
  minutes: number
  /** Where this effect shows up in the wild. Plain text. */
  seenOn: string
  /** Paragraphs. Wrap code in `backticks`. */
  brief: string[]
  concepts: string[]
  starter: Files
  solution: Files
  /** Automated checks. All must pass to clear the challenge. */
  checks: Check[]
  /** Look-and-feel criteria you judge yourself against the target. */
  feel: string[]
  /** Progressive hints, gentlest first. */
  hints: string[]
  /** Optional extras for bonus XP. */
  stretch: string[]
  learn: Link[]
}

export interface Belt {
  id: BeltId
  name: string
  /** The theme of this belt's challenges. */
  theme: string
  blurb: string
  color: string
  /** XP for a three-star clear. */
  xp: number
}
