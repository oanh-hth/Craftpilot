import type { Belt } from './types.ts'

/** Belts run from easiest to hardest. Each one leans on a different part of the craft. */
export const BELTS: Belt[] = [
  {
    id: 'white',
    name: 'White belt',
    theme: 'Pure CSS',
    blurb: 'Transitions, keyframes, gradients and stagger. No JavaScript allowed, and none needed.',
    color: '#f4f3fb',
    xp: 60,
  },
  {
    id: 'yellow',
    name: 'Yellow belt',
    theme: 'CSS power tools',
    blurb: '@property, clip-path, blend modes, 3D transforms and SVG filters: the moves behind most hover effects.',
    color: '#ffd84d',
    xp: 90,
  },
  {
    id: 'orange',
    name: 'Orange belt',
    theme: 'Scroll & SVG',
    blurb: 'Scroll-driven timelines, sticky stacks, pinned galleries and drawn lines. The page reacts as you move through it.',
    color: '#ff8a3d',
    xp: 130,
  },
  {
    id: 'green',
    name: 'Green belt',
    theme: 'Pointer & JS motion',
    blurb: 'Cursors, magnets, tilt and scramble. You meet the animation loop and lerp, the two ideas every effect builds on.',
    color: '#3ddc97',
    xp: 170,
  },
  {
    id: 'blue',
    name: 'Blue belt',
    theme: 'JS systems',
    blurb: 'Image trails, FLIP, view transitions, infinite drag and smooth scroll. Bigger pieces with state and physics.',
    color: '#4d7cff',
    xp: 230,
  },
  {
    id: 'purple',
    name: 'Purple belt',
    theme: 'Canvas 2D',
    blurb: 'Thousands of dots, particles and pixels at 60fps. You trade the DOM for a canvas you paint every frame.',
    color: '#b26bff',
    xp: 290,
  },
  {
    id: 'black',
    name: 'Black belt',
    theme: 'Shaders & the boss',
    blurb: 'Raw WebGL fragment shaders, then a full landing page that combines everything you learned.',
    color: '#0a0a0f',
    xp: 380,
  },
]

export const BELT_BY_ID = Object.fromEntries(BELTS.map((b) => [b.id, b])) as Record<Belt['id'], Belt>
