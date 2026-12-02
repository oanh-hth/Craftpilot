import type { Check, CheckCtx, CheckOutcome, Files, Probe } from '../data/types.ts'
import { ASSET_PATTERN } from './assets.ts'
import { PRELUDE } from './prelude.ts'

const SCRIPT_CLOSE = '</' + 'script>'

/** Removes comments so TODO notes in the starter never satisfy a check. */
export function stripCss(s: string) {
  return s.replace(/\/\*[\s\S]*?\*\//g, '')
}
export function stripJs(s: string) {
  return s.replace(/\/\*[\s\S]*?\*\//g, '').replace(/(^|[^:\\'"`])\/\/.*$/gm, '$1')
}
export function stripHtml(s: string) {
  return s.replace(/<!--[\s\S]*?-->/g, '')
}

/** The full HTML document for a preview iframe. */
export function buildDoc(files: Files, assets: Record<string, string>) {
  const swap = (s: string) => s.replace(ASSET_PATTERN, (m, n: string) => assets[n] ?? m)
  const js = swap(files.js).replaceAll(SCRIPT_CLOSE, '<\\/script>')
  return [
    '<!doctype html><html lang="en"><head><meta charset="utf-8">',
    '<meta name="viewport" content="width=device-width, initial-scale=1">',
    `<script>${PRELUDE}${SCRIPT_CLOSE}`,
    `<style>${swap(files.css)}</style></head><body>`,
    swap(files.html),
    `<script>${js}\n${SCRIPT_CLOSE}`,
    '</body></html>',
  ].join('\n')
}

export type CheckStatus = 'idle' | 'running' | 'pass' | 'fail' | 'skip'

export interface CheckResult {
  status: CheckStatus
  note?: string
}

const ENTER_LEAVE = new Set(['pointerenter', 'pointerleave', 'mouseenter', 'mouseleave'])

function chain(el: Element | null) {
  const out: Element[] = []
  for (let e = el; e; e = e.parentElement) out.push(e)
  return out
}

export function makeCtx(frame: HTMLIFrameElement, files: Files): CheckCtx {
  const win = frame.contentWindow as Window & typeof globalThis
  const doc = win.document
  let hovered: Element | null = null
  let last = { x: -1, y: -1 }

  const fire = (target: EventTarget, type: string, x: number, y: number, buttons = 0) => {
    const init = {
      bubbles: !ENTER_LEAVE.has(type),
      cancelable: true,
      composed: true,
      clientX: x,
      clientY: y,
      screenX: x,
      screenY: y,
      buttons,
      button: 0,
      view: win,
      pointerId: 1,
      pointerType: 'mouse',
      isPrimary: true,
    }
    const ev = type.startsWith('pointer') ? new win.PointerEvent(type, init) : new win.MouseEvent(type, init)
    target.dispatchEvent(ev)
  }

  const hoverTo = (next: Element | null, x: number, y: number) => {
    if (next === hovered) return
    const before = chain(hovered)
    const after = chain(next)
    if (hovered) {
      fire(hovered, 'pointerout', x, y)
      fire(hovered, 'mouseout', x, y)
      for (const el of before) if (!after.includes(el)) {
        fire(el, 'pointerleave', x, y)
        fire(el, 'mouseleave', x, y)
      }
    }
    if (next) {
      fire(next, 'pointerover', x, y)
      fire(next, 'mouseover', x, y)
      for (const el of after.toReversed()) if (!before.includes(el)) {
        fire(el, 'pointerenter', x, y)
        fire(el, 'mouseenter', x, y)
      }
    }
    hovered = next
  }

  const at = (x: number, y: number) => doc.elementFromPoint(x, y) ?? doc.body ?? doc.documentElement

  const rules = () => {
    const out: CSSStyleRule[] = []
    const walk = (list: CSSRuleList | undefined) => {
      if (!list) return
      for (const r of Array.from(list)) {
        if ('selectorText' in r) out.push(r as CSSStyleRule)
        if ('cssRules' in r) walk((r as CSSGroupingRule).cssRules)
      }
    }
    for (const sheet of Array.from(doc.styleSheets)) {
      try {
        walk(sheet.cssRules)
      } catch {
        /* cross-origin sheet */
      }
    }
    return out
  }

  const ctx: CheckCtx = {
    win,
    doc,
    html: stripHtml(files.html),
    css: stripCss(files.css),
    js: stripJs(files.js),
    $: (s) => doc.querySelector<HTMLElement>(s),
    $$: (s) => Array.from(doc.querySelectorAll<HTMLElement>(s)),
    cs: (el, prop, pseudo) => (el ? win.getComputedStyle(el, pseudo).getPropertyValue(prop).trim() : ''),
    rules,
    hasRule: (selector, prop) =>
      rules().some((r) => selector.test(r.selectorText) && (!prop || r.style.getPropertyValue(prop) !== '')),
    wait: (ms) => new Promise((r) => setTimeout(r, ms)),
    frames: (n = 2) =>
      new Promise((resolve) => {
        let left = n
        const tick = () => (--left <= 0 ? resolve() : win.requestAnimationFrame(tick))
        win.requestAnimationFrame(tick)
      }),
    move(x, y, opts) {
      const target = at(x, y)
      hoverTo(target, x, y)
      fire(target, 'pointermove', x, y, opts?.buttons ?? 0)
      fire(target, 'mousemove', x, y, opts?.buttons ?? 0)
      last = { x, y }
    },
    down(x, y) {
      ctx.move(x, y)
      const target = at(x, y)
      fire(target, 'pointerdown', x, y, 1)
      fire(target, 'mousedown', x, y, 1)
    },
    up(x, y) {
      const target = at(x, y)
      fire(target, 'pointerup', x, y, 0)
      fire(target, 'mouseup', x, y, 0)
    },
    leave() {
      const x = last.x < 0 ? 0 : last.x
      const y = last.y < 0 ? 0 : last.y
      hoverTo(null, x, y)
      fire(doc.documentElement, 'pointerout', -10, -10)
      fire(doc.documentElement, 'mouseout', -10, -10)
      fire(doc, 'pointerleave', -10, -10)
      fire(doc, 'mouseleave', -10, -10)
      fire(doc.documentElement, 'mouseleave', -10, -10)
    },
    center(el) {
      const r = el.getBoundingClientRect()
      return { x: r.left + r.width / 2, y: r.top + r.height / 2 }
    },
    click(el) {
      const { x, y } = ctx.center(el)
      ctx.move(x, y)
      fire(el, 'pointerdown', x, y, 1)
      fire(el, 'mousedown', x, y, 1)
      fire(el, 'pointerup', x, y)
      fire(el, 'mouseup', x, y)
      ;(el as HTMLElement).click()
    },
    probe: () => (win as unknown as { __dojo: Probe }).__dojo,
    canvasPrint(canvas, region) {
      if (!canvas || !canvas.width || !canvas.height) return []
      const g = doc.createElement('canvas')
      const w = 48
      const h = 48
      g.width = w
      g.height = h
      const c = g.getContext('2d')!
      const r = region ?? { x: 0, y: 0, w: canvas.width, h: canvas.height }
      try {
        c.drawImage(canvas, r.x, r.y, r.w, r.h, 0, 0, w, h)
        return Array.from(c.getImageData(0, 0, w, h).data)
      } catch {
        return []
      }
    },
    matrix(el) {
      const t = el ? win.getComputedStyle(el).transform : 'none'
      if (!t || t === 'none') return { x: 0, y: 0, scaleX: 1, scaleY: 1, skew: false, is3d: false }
      const m = new win.DOMMatrixReadOnly(t)
      return {
        x: m.m41,
        y: m.m42,
        scaleX: Math.hypot(m.a, m.b),
        scaleY: Math.hypot(m.c, m.d),
        skew: Math.abs(m.a * m.c + m.b * m.d) > 0.002,
        is3d: !m.is2D,
      }
    },
  }
  return ctx
}

/** Difference between two canvas fingerprints, 0..255 per channel on average. */
export function printDiff(a: number[], b: number[]) {
  if (!a.length || a.length !== b.length) return a.length === b.length ? 0 : 255
  let sum = 0
  for (let i = 0; i < a.length; i++) sum += Math.abs(a[i] - b[i])
  return sum / a.length
}

/** How many pixels in a fingerprint differ from the given background. */
export function inked(print: number[], threshold = 40) {
  let n = 0
  for (let i = 0; i < print.length; i += 4) {
    if (print[i + 3] > 20 && print[i] + print[i + 1] + print[i + 2] > threshold) n++
  }
  return n
}

export async function runCheck(check: Check, ctx: CheckCtx, timeout = 6000): Promise<CheckResult> {
  try {
    const outcome: CheckOutcome = await Promise.race([
      Promise.resolve().then(() => check.run(ctx)),
      new Promise<CheckOutcome>((_, reject) => setTimeout(() => reject(new Error('Check timed out')), timeout)),
    ])
    if (outcome === 'skip') return { status: 'skip', note: 'Your browser can’t run this check, so it won’t block you.' }
    return { status: outcome ? 'pass' : 'fail' }
  } catch (err) {
    return { status: 'fail', note: err instanceof Error ? err.message : String(err) }
  }
}

/** Waits until the iframe has loaded a fresh document. */
export function loadInto(frame: HTMLIFrameElement, html: string) {
  return new Promise<void>((resolve) => {
    const done = () => {
      frame.removeEventListener('load', done)
      resolve()
    }
    frame.addEventListener('load', done)
    frame.srcdoc = html
  })
}
