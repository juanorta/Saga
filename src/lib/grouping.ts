import type { Entry, Era, NflPhase, NflSeason } from '@/types/entry'
import { ERA_LABELS, NFL_PHASE_LABELS } from '@/types/entry'

export type Filters = {
  era: Era | 'all'
  nflSeason: NflSeason | 'all'
  nflPhase: NflPhase | 'all'
  /** Free-text search across title, narrative, group, and stat labels. */
  query: string
}

export const DEFAULT_FILTERS: Filters = {
  era: 'all',
  nflSeason: 'all',
  nflPhase: 'all',
  query: '',
}

/** One accordion group: a week, a season, a chapter. */
export type EntryGroup = {
  /** Stable key derived from the label — used for accordion open state. */
  key: string
  label: string
  entries: Entry[]
}

/** A phase band inside an NFL season (Offseason / Preseason / …). */
export type PhaseSection = {
  key: string
  label: string
  groups: EntryGroup[]
}

/** An era band: College, Draft, or a single NFL season. */
export type EraSection = {
  key: string
  label: string
  era: Era
  /** Present only for NFL sections, which sub-divide into phases. */
  phases?: PhaseSection[]
  /** Present for College/Draft, which group directly. */
  groups?: EntryGroup[]
  entryCount: number
}

export function groupKey(label: string): string {
  return label.replace(/\W+/g, '_').replace(/^_|_$/g, '').toLowerCase()
}

function matchesQuery(entry: Entry, q: string): boolean {
  if (!q) return true
  const needle = q.toLowerCase()
  return (
    entry.title.toLowerCase().includes(needle) ||
    entry.narrative.toLowerCase().includes(needle) ||
    entry.group.toLowerCase().includes(needle) ||
    entry.date.toLowerCase().includes(needle) ||
    entry.stats.some(
      (s) =>
        s.label.toLowerCase().includes(needle) ||
        s.value.toLowerCase().includes(needle),
    )
  )
}

export function filterEntries(entries: Entry[], filters: Filters): Entry[] {
  return entries.filter((e) => {
    if (filters.era !== 'all' && e.era !== filters.era) return false
    if (e.era === 'nfl') {
      if (filters.nflSeason !== 'all' && e.nflSeason !== filters.nflSeason) return false
      if (filters.nflPhase !== 'all' && e.nflPhase !== filters.nflPhase) return false
    }
    return matchesQuery(e, filters.query)
  })
}

/**
 * Collapse a flat entry list into era -> (phase) -> group sections.
 *
 * Ordering is by first appearance in `entries`, not alphabetical: the array
 * order IS the career chronology. Newly logged entries append, so they surface
 * at the bottom of their group and create new groups at the end of their era.
 */
export function buildSections(entries: Entry[]): EraSection[] {
  const sections: EraSection[] = []
  const sectionByKey = new Map<string, EraSection>()

  for (const entry of entries) {
    const sectionKey =
      entry.era === 'nfl' ? `nfl_${entry.nflSeason ?? 'rookie'}` : entry.era

    let section = sectionByKey.get(sectionKey)
    if (!section) {
      section = {
        key: sectionKey,
        label: eraSectionLabel(entry),
        era: entry.era,
        entryCount: 0,
        ...(entry.era === 'nfl' ? { phases: [] } : { groups: [] }),
      }
      sectionByKey.set(sectionKey, section)
      sections.push(section)
    }
    section.entryCount += 1

    const bucket =
      entry.era === 'nfl'
        ? phaseBucket(section, entry.nflPhase ?? 'regular')
        : (section.groups as EntryGroup[])

    pushIntoGroup(bucket, entry)
  }

  return sections
}

function eraSectionLabel(entry: Entry): string {
  if (entry.era !== 'nfl') return ERA_LABELS[entry.era]
  const season = entry.nflSeason ?? 'rookie'
  return season === 'rookie'
    ? 'NFL — Rookie Year'
    : `NFL — Season ${season.replace('yr', '')}`
}

function phaseBucket(section: EraSection, phase: NflPhase): EntryGroup[] {
  const phases = section.phases as PhaseSection[]
  let found = phases.find((p) => p.key === phase)
  if (!found) {
    found = { key: phase, label: NFL_PHASE_LABELS[phase], groups: [] }
    phases.push(found)
  }
  return found.groups
}

function pushIntoGroup(groups: EntryGroup[], entry: Entry): void {
  const key = groupKey(entry.group)
  let group = groups.find((g) => g.key === key)
  if (!group) {
    group = { key, label: entry.group, entries: [] }
    groups.push(group)
  }
  group.entries.push(entry)
}

/** Groups that start open: the most recent chapter in each era section. */
export function autoOpenGroups(sections: EraSection[]): string[] {
  const keys: string[] = []
  for (const section of sections) {
    const groups = section.groups ?? section.phases?.flatMap((p) => p.groups) ?? []
    const last = groups.at(-1)
    if (last) keys.push(last.key)
  }
  return keys
}

export type CareerStats = {
  total: number
  college: number
  nfl: number
  awards: number
}

export function careerStats(entries: Entry[]): CareerStats {
  return {
    total: entries.length,
    college: entries.filter((e) => e.era === 'college').length,
    nfl: entries.filter((e) => e.era === 'nfl').length,
    awards: entries.filter((e) => e.type === 'Award').length,
  }
}

/**
 * Which NFL seasons actually have entries — the season filter only offers
 * seasons the player has reached.
 */
export function playedNflSeasons(entries: Entry[]): NflSeason[] {
  const seen = new Set<NflSeason>()
  for (const e of entries) {
    if (e.era === 'nfl') seen.add(e.nflSeason ?? 'rookie')
  }
  return [...seen]
}
