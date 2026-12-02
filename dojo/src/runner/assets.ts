/**
 * Images for challenges, painted on a canvas at startup so the app needs no
 * image files. In your code, write `assets/1.jpg` to `assets/8.jpg`; the
 * preview swaps in the generated image.
 */

export const ASSET_COUNT = 8
export const ASSET_PATTERN = /assets\/([1-8])\.jpg/g

type Painter = (g: CanvasRenderingContext2D, w: number, h: number, rnd: () => number) => void

function rng(seed: number) {
  let s = seed >>> 0
  return () => {
    s = (s + 0x6d2b79f5) >>> 0
    let t = s
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

function lin(g: CanvasRenderingContext2D, x0: number, y0: number, x1: number, y1: number, stops: string[]) {
  const gr = g.createLinearGradient(x0, y0, x1, y1)
  stops.forEach((c, i) => gr.addColorStop(i / (stops.length - 1), c))
  return gr
}

function circle(g: CanvasRenderingContext2D, x: number, y: number, r: number, fill: string | CanvasGradient) {
  g.beginPath()
  g.arc(x, y, r, 0, Math.PI * 2)
  g.fillStyle = fill
  g.fill()
}

const PAINTERS: Painter[] = [
  // 1. Sun over striped sea
  (g, w, h) => {
    g.fillStyle = lin(g, 0, 0, 0, h, ['#ff3d7f', '#ff8a3d', '#ffd84d'])
    g.fillRect(0, 0, w, h)
    circle(g, w * 0.5, h * 0.46, w * 0.3, lin(g, 0, h * 0.2, 0, h * 0.7, ['#fff4c2', '#ff6a3d']))
    for (let i = 0; i < 14; i++) {
      const y = h * 0.58 + i * i * 2.4
      g.fillStyle = `rgba(40, 10, 60, ${0.25 + i * 0.05})`
      g.fillRect(0, y, w, 4 + i * 1.6)
    }
  },
  // 2. Blue dot matrix
  (g, w, h, rnd) => {
    g.fillStyle = lin(g, 0, 0, w, h, ['#0b1f6b', '#2f5bff', '#7fd4ff'])
    g.fillRect(0, 0, w, h)
    const step = 64
    for (let y = step / 2; y < h; y += step)
      for (let x = step / 2; x < w; x += step) {
        const r = 6 + 22 * Math.abs(Math.sin(x * 0.006 + y * 0.004)) * rnd()
        circle(g, x, y, r, 'rgba(255,255,255,0.85)')
      }
  },
  // 3. Teal waves
  (g, w, h) => {
    g.fillStyle = '#062b2b'
    g.fillRect(0, 0, w, h)
    const colors = ['#0f766e', '#14b8a6', '#5eead4', '#ccfbf1', '#f0fdfa']
    for (let i = 0; i < 18; i++) {
      g.beginPath()
      const base = h * 0.15 + i * (h / 20)
      g.moveTo(0, base)
      for (let x = 0; x <= w; x += 10) g.lineTo(x, base + Math.sin(x * 0.012 + i * 0.7) * 40)
      g.lineTo(w, h)
      g.lineTo(0, h)
      g.closePath()
      g.fillStyle = colors[i % colors.length]
      g.globalAlpha = 0.55
      g.fill()
    }
    g.globalAlpha = 1
  },
  // 4. Violet rings
  (g, w, h) => {
    g.fillStyle = lin(g, 0, 0, w, h, ['#1a0b3d', '#5b21b6'])
    g.fillRect(0, 0, w, h)
    for (let i = 16; i > 0; i--) {
      circle(g, w * 0.62, h * 0.4, i * 34, i % 2 ? '#c4b5fd' : '#7c3aed')
    }
    circle(g, w * 0.62, h * 0.4, 30, '#fde68a')
  },
  // 5. Yellow and black diagonals
  (g, w, h) => {
    g.fillStyle = '#ffd84d'
    g.fillRect(0, 0, w, h)
    g.fillStyle = '#111'
    for (let i = -h; i < w + h; i += 120) {
      g.beginPath()
      g.moveTo(i, 0)
      g.lineTo(i + 50, 0)
      g.lineTo(i + 50 - h, h)
      g.lineTo(i - h, h)
      g.fill()
    }
    circle(g, w * 0.3, h * 0.7, w * 0.22, '#ff3d7f')
  },
  // 6. Red arches
  (g, w, h) => {
    g.fillStyle = '#f5e6dc'
    g.fillRect(0, 0, w, h)
    const cols = ['#b91c1c', '#ef4444', '#f97316', '#7f1d1d']
    for (let i = 0; i < 4; i++) {
      const x = (i + 0.5) * (w / 4)
      g.fillStyle = cols[i]
      g.beginPath()
      g.arc(x, h * 0.55, w / 9, Math.PI, 0)
      g.lineTo(x + w / 9, h)
      g.lineTo(x - w / 9, h)
      g.fill()
    }
  },
  // 7. Mint blob
  (g, w, h, rnd) => {
    g.fillStyle = lin(g, 0, 0, w, h, ['#d1fae5', '#6ee7b7'])
    g.fillRect(0, 0, w, h)
    g.beginPath()
    const cx = w / 2
    const cy = h / 2
    for (let a = 0; a <= Math.PI * 2 + 0.01; a += 0.1) {
      const r = w * 0.32 + Math.sin(a * 3) * 40 + rnd() * 10
      g.lineTo(cx + Math.cos(a) * r, cy + Math.sin(a) * r)
    }
    g.fillStyle = '#065f46'
    g.fill()
    circle(g, cx + 60, cy - 70, 40, '#fbbf24')
  },
  // 8. Night sky
  (g, w, h, rnd) => {
    g.fillStyle = lin(g, 0, 0, 0, h, ['#020617', '#1e1b4b', '#4c1d95'])
    g.fillRect(0, 0, w, h)
    for (let i = 0; i < 260; i++) circle(g, rnd() * w, rnd() * h * 0.8, rnd() * 2.2, 'rgba(255,255,255,0.9)')
    circle(g, w * 0.72, h * 0.25, 90, '#f8fafc')
    circle(g, w * 0.76, h * 0.22, 84, '#1e1b4b')
    g.fillStyle = '#0b0a1f'
    g.beginPath()
    g.moveTo(0, h)
    for (let x = 0; x <= w; x += 40) g.lineTo(x, h * 0.78 - Math.abs(Math.sin(x * 0.01)) * 120 - rnd() * 20)
    g.lineTo(w, h)
    g.fill()
  },
]

function grain(g: CanvasRenderingContext2D, w: number, h: number, rnd: () => number) {
  const img = g.getImageData(0, 0, w, h)
  const d = img.data
  for (let i = 0; i < d.length; i += 4) {
    const n = (rnd() - 0.5) * 22
    d[i] += n
    d[i + 1] += n
    d[i + 2] += n
  }
  g.putImageData(img, 0, 0)
}

let ready: Promise<Record<string, string>> | null = null

/** Builds the images once. Resolves to a map from '1'..'8' to blob URLs. */
export function loadAssets(): Promise<Record<string, string>> {
  if (ready) return ready
  ready = Promise.all(
    PAINTERS.map(
      (paint, i) =>
        new Promise<[string, string]>((resolve) => {
          const c = document.createElement('canvas')
          c.width = 800
          c.height = 1000
          const g = c.getContext('2d', { willReadFrequently: true })!
          const rnd = rng(i * 977 + 13)
          paint(g, c.width, c.height, rnd)
          grain(g, c.width, c.height, rnd)
          c.toBlob(
            (blob) => resolve([String(i + 1), blob ? URL.createObjectURL(blob) : c.toDataURL('image/jpeg', 0.85)]),
            'image/jpeg',
            0.86,
          )
        }),
    ),
  ).then((pairs) => Object.fromEntries(pairs))
  return ready
}
