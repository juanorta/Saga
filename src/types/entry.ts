export const ERAS = ['college', 'draft', 'nfl'] as const
export type Era = (typeof ERAS)[number]

export const ENTRY_TYPES = [
  'Game',
  'Season',
  'Award',
  'Milestone',
  'Personal',
  'Draft',
] as const
export type EntryType = (typeof ENTRY_TYPES)[number]

export const NFL_SEASONS = ['rookie', 'yr2', 'yr3', 'yr4', 'yr5'] as const
export type NflSeason = (typeof NFL_SEASONS)[number]

export const NFL_PHASES = ['offseason', 'preseason', 'regular', 'playoffs'] as const
export type NflPhase = (typeof NFL_PHASES)[number]

export type Stat = {
  label: string
  value: string
}

export type Entry = {
  id: string
  /** Short headline. */
  title: string
  era: Era
  /** Accordion grouping label, e.g. "Week 7 — at Philadelphia Eagles". */
  group: string
  /** Display date or context label — free text, not parsed. */
  date: string
  type: EntryType
  /** The story, present tense, immersive prose. */
  narrative: string
  stats: Stat[]
  nflSeason?: NflSeason
  nflPhase?: NflPhase
}

export const ERA_LABELS: Record<Era, string> = {
  college: 'College',
  draft: 'Draft',
  nfl: 'NFL',
}

export const NFL_SEASON_LABELS: Record<NflSeason, string> = {
  rookie: 'Rookie Year',
  yr2: 'Season 2',
  yr3: 'Season 3',
  yr4: 'Season 4',
  yr5: 'Season 5',
}

export const NFL_PHASE_LABELS: Record<NflPhase, string> = {
  offseason: 'Offseason',
  preseason: 'Preseason',
  regular: 'Regular Season',
  playoffs: 'Playoffs',
}
