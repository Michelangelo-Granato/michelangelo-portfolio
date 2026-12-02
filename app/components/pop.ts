import type { CSSProperties } from 'react'

/** The candy fills, in the order cards cycle through them. */
export const POPS = [
  'var(--pop-tomato)',
  'var(--pop-sky)',
  'var(--pop-sun)',
  'var(--pop-mint)',
  'var(--pop-bubblegum)',
  'var(--pop-lilac)',
] as const

export function pop(index: number): string {
  return POPS[((index % POPS.length) + POPS.length) % POPS.length]
}

/** Inline style that sets a card's fill and a small, deterministic tilt. */
export function popStyle(index: number, extra?: CSSProperties): CSSProperties {
  const tilts = ['-0.8deg', '0.7deg', '-0.4deg', '1deg', '-1deg', '0.5deg']
  return {
    '--pop': pop(index),
    '--tilt': tilts[index % tilts.length],
    ...extra,
  } as CSSProperties
}
