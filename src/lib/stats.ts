import type { Stat } from '@/types/entry'

/**
 * Parse the shorthand stat field: "Pass Yds: 312, TD: 3, Rating: 128.4".
 * Anything without a label:value shape is dropped rather than rejected — the
 * user should never be blocked from saving by a typo in an optional field.
 */
export function parseStats(input: string): Stat[] {
  return input
    .split(',')
    .map((pair) => {
      const idx = pair.indexOf(':')
      if (idx === -1) return null
      const label = pair.slice(0, idx).trim()
      const value = pair.slice(idx + 1).trim()
      return label && value ? { label, value } : null
    })
    .filter((s): s is Stat => s !== null)
}

export function formatStats(stats: Stat[]): string {
  return stats.map((s) => `${s.label}: ${s.value}`).join(', ')
}

/**
 * Derive a headline from the narrative when the user does not write one.
 * Keeps the compose form down to a single required field.
 */
export function deriveTitle(narrative: string): string {
  const firstSentence = narrative.trim().split(/(?<=[.!?])\s+/)[0] ?? ''
  const trimmed = firstSentence.replace(/[.]+$/, '').trim()
  if (!trimmed) return 'Untitled moment'
  return trimmed.length > 60 ? `${trimmed.slice(0, 57).trimEnd()}…` : trimmed
}
