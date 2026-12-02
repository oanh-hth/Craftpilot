import { BELTS, BELT_BY_ID } from './belts.ts'
import { WHITE } from './challenges/white.ts'
import type { Challenge } from './types.ts'

export { BELTS, BELT_BY_ID }
export type * from './types.ts'

/** Every challenge, in belt order. */
export const CHALLENGES: Challenge[] = [...WHITE]

export const CHALLENGE_BY_ID: Record<string, Challenge> = Object.fromEntries(CHALLENGES.map((c) => [c.id, c]))

export const challengesIn = (belt: Challenge['belt']) => CHALLENGES.filter((c) => c.belt === belt)
