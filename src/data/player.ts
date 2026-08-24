export type Player = {
  name: string
  position: string
  hometown: string
  /** School / team path, in order. Rendered as a breadcrumb of the career. */
  path: string[]
  /** What people said they could not do. Referenced forever. */
  chip: string
  /** Short honors line under the name. */
  tagline: string
}

export const PLAYER: Player = {
  name: 'Juan Orta',
  position: 'QB',
  hometown: 'Harker Heights, TX',
  path: ['North Texas', 'Texas', 'Dallas Cowboys'],
  chip: 'Too short to play quarterback.',
  tagline: 'Pick #30 · Heisman · 2× National Champion',
}
