import type { Check, CheckCtx, CheckOutcome } from './types.ts'

/** Small builders for checks that many challenges share. */

export const noErrors: Check = {
  label: 'Runs without errors in the console',
  run: (c) => c.probe().errors.length === 0,
}

export const cssHas = (label: string, re: RegExp): Check => ({ label, run: (c) => re.test(c.css) })
export const jsHas = (label: string, re: RegExp): Check => ({ label, run: (c) => re.test(c.js) })

export const reducedMotion: Check = {
  label: 'Respects prefers-reduced-motion',
  run: (c) => /prefers-reduced-motion/.test(c.css + c.js),
}

/** Runs `fn` only when the browser supports a CSS feature; otherwise the check is skipped. */
export const ifSupports =
  (cssTest: string, fn: (c: CheckCtx) => CheckOutcome | Promise<CheckOutcome>) =>
  (c: CheckCtx) =>
    c.win.CSS.supports(cssTest) ? fn(c) : ('skip' as const)

export const running = (el: Element | null) =>
  !!el && el.getAnimations().some((a) => a.playState === 'running' || a.playState === 'finished')

/** Distance between an element's center and a point. */
export const distance = (c: CheckCtx, el: Element, x: number, y: number) => {
  const p = c.center(el)
  return Math.hypot(p.x - x, p.y - y)
}
