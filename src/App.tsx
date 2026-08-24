import { useEffect, useMemo, useRef, useState } from 'react'
import { PlayerHeader } from '@/components/player-header'
import { TimelineFilters } from '@/components/timeline-filters'
import { Timeline } from '@/components/timeline'
import { ComposeEntry } from '@/components/compose-entry'
import { useEntries } from '@/hooks/use-entries'
import { PLAYER } from '@/data/player'
import {
  DEFAULT_FILTERS,
  autoOpenGroups,
  buildSections,
  careerStats,
  filterEntries,
  groupKey,
  playedNflSeasons,
  type Filters,
} from '@/lib/grouping'

export default function App() {
  const { entries, addEntry, removeEntry } = useEntries()
  const [filters, setFilters] = useState<Filters>(DEFAULT_FILTERS)
  const [openGroups, setOpenGroups] = useState<string[]>([])

  const stats = useMemo(() => careerStats(entries), [entries])
  const seasons = useMemo(() => playedNflSeasons(entries), [entries])

  const sections = useMemo(
    () => buildSections(filterEntries(entries, filters)),
    [entries, filters],
  )

  // Open the most recent chapter of each era on first paint. After that the
  // user's own open/closed choices are left alone.
  const seeded = useRef(false)
  useEffect(() => {
    if (seeded.current || !sections.length) return
    seeded.current = true
    setOpenGroups(autoOpenGroups(sections))
  }, [sections])

  function handleSave(draft: Parameters<typeof addEntry>[0]) {
    addEntry(draft)
    // Reveal what was just written rather than leaving it collapsed.
    const key = groupKey(draft.group)
    setOpenGroups((prev) => (prev.includes(key) ? prev : [...prev, key]))
  }

  return (
    <div className="min-h-svh">
      <div className="mx-auto max-w-2xl">
        <PlayerHeader player={PLAYER} stats={stats} />
      </div>

      <TimelineFilters
        filters={filters}
        onChange={setFilters}
        availableSeasons={seasons}
      />

      <main className="mx-auto max-w-2xl px-4">
        <Timeline
          sections={sections}
          openGroups={openGroups}
          onOpenGroupsChange={setOpenGroups}
          onDelete={removeEntry}
        />
      </main>

      <ComposeEntry onSave={handleSave} />
    </div>
  )
}
