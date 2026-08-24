import { Search, X } from 'lucide-react'
import type { Filters } from '@/lib/grouping'
import type { Era, NflPhase, NflSeason } from '@/types/entry'
import {
  ERA_LABELS,
  ERAS,
  NFL_PHASES,
  NFL_PHASE_LABELS,
  NFL_SEASON_LABELS,
} from '@/types/entry'
import { cn } from '@/lib/utils'

function Pill({
  active,
  children,
  onClick,
}: {
  active: boolean
  children: React.ReactNode
  onClick: () => void
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={cn(
        'shrink-0 rounded-full border px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.08em]',
        'transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
        active
          ? 'border-gold/40 bg-gold-wash text-gold'
          : 'border-border text-muted-foreground hover:border-border hover:bg-secondary hover:text-foreground',
      )}
    >
      {children}
    </button>
  )
}

/** Horizontally scrollable pill row — never wraps on mobile, never reflows. */
function PillRow({ children }: { children: React.ReactNode }) {
  return (
    <div className="-mx-4 flex gap-1.5 overflow-x-auto px-4 pb-0.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
      {children}
    </div>
  )
}

export function TimelineFilters({
  filters,
  onChange,
  availableSeasons,
}: {
  filters: Filters
  onChange: (next: Filters) => void
  availableSeasons: NflSeason[]
}) {
  const set = (patch: Partial<Filters>) => onChange({ ...filters, ...patch })

  // Switching era resets the NFL sub-filters so a stale season/phase cannot
  // silently hide everything when the user comes back to NFL.
  const setEra = (era: Era | 'all') =>
    set({ era, nflSeason: 'all', nflPhase: 'all' })

  const showNflFilters = filters.era === 'nfl'

  return (
    <div className="sticky top-0 z-20 border-b border-border bg-background/85 backdrop-blur-md">
      <div className="mx-auto max-w-2xl space-y-2 px-4 py-2.5">
        <div className="relative">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 size-3.5 -translate-y-1/2 text-muted-foreground"
            aria-hidden
          />
          <input
            type="search"
            value={filters.query}
            onChange={(e) => set({ query: e.target.value })}
            placeholder="Search the career…"
            aria-label="Search entries"
            className={cn(
              'h-9 w-full rounded-full border border-border bg-secondary/50 pl-9 pr-9 text-[13px]',
              'placeholder:text-muted-foreground focus-visible:border-gold/40 focus-visible:outline-none',
              'focus-visible:ring-1 focus-visible:ring-gold/30 [&::-webkit-search-cancel-button]:hidden',
            )}
          />
          {filters.query && (
            <button
              type="button"
              onClick={() => set({ query: '' })}
              aria-label="Clear search"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-full p-1 text-muted-foreground hover:text-foreground"
            >
              <X className="size-3.5" />
            </button>
          )}
        </div>

        <PillRow>
          <Pill active={filters.era === 'all'} onClick={() => setEra('all')}>
            All
          </Pill>
          {ERAS.map((era) => (
            <Pill
              key={era}
              active={filters.era === era}
              onClick={() => setEra(era)}
            >
              {ERA_LABELS[era]}
            </Pill>
          ))}
        </PillRow>

        {showNflFilters && (
          <div className="space-y-2 border-t border-border/60 pt-2">
            {availableSeasons.length > 1 && (
              <PillRow>
                <Pill
                  active={filters.nflSeason === 'all'}
                  onClick={() => set({ nflSeason: 'all' })}
                >
                  All Seasons
                </Pill>
                {availableSeasons.map((season) => (
                  <Pill
                    key={season}
                    active={filters.nflSeason === season}
                    onClick={() => set({ nflSeason: season })}
                  >
                    {NFL_SEASON_LABELS[season]}
                  </Pill>
                ))}
              </PillRow>
            )}

            <PillRow>
              <Pill
                active={filters.nflPhase === 'all'}
                onClick={() => set({ nflPhase: 'all' })}
              >
                All Phases
              </Pill>
              {NFL_PHASES.map((phase: NflPhase) => (
                <Pill
                  key={phase}
                  active={filters.nflPhase === phase}
                  onClick={() => set({ nflPhase: phase })}
                >
                  {NFL_PHASE_LABELS[phase]}
                </Pill>
              ))}
            </PillRow>
          </div>
        )}
      </div>
    </div>
  )
}
