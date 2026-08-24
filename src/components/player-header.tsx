import { ChevronRight, Quote } from 'lucide-react'
import type { Player } from '@/data/player'
import type { CareerStats } from '@/lib/grouping'

function Stat({ value, label }: { value: number; label: string }) {
  return (
    <div className="text-center">
      <div className="font-display text-xl leading-none text-gold tabular-nums">
        {value}
      </div>
      <div className="label-caps mt-0.5">{label}</div>
    </div>
  )
}

export function PlayerHeader({
  player,
  stats,
}: {
  player: Player
  stats: CareerStats
}) {
  return (
    <header className="border-b border-border">
      {/* A faint gold bloom behind the name — the only decorative flourish. */}
      <div className="relative overflow-hidden px-5 pt-6 pb-4 text-center">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 -top-24 h-48 bg-[radial-gradient(ellipse_at_center,var(--gold-wash),transparent_70%)]"
        />
        <div className="relative">
          <h1 className="font-display text-[clamp(2.25rem,9.5vw,3.75rem)] leading-[0.9] text-gold uppercase">
            {player.name}
          </h1>

          <p className="mt-2 text-[11px] tracking-wide text-muted-foreground">
            {player.position} · {player.hometown}
          </p>

          {/* Chevrons sit before each stop after the first, so a wrapped line
              never begins with an orphaned separator. */}
          <nav
            aria-label="Career path"
            className="mt-1 flex flex-wrap items-center justify-center gap-x-1.5 gap-y-0.5 text-[11px] text-foreground/60"
          >
            {player.path.map((stop, i) => (
              <span key={stop} className="inline-flex items-center gap-1.5">
                {i > 0 && (
                  <ChevronRight
                    className="size-3 shrink-0 text-muted-foreground/50"
                    aria-hidden
                  />
                )}
                {stop}
              </span>
            ))}
          </nav>

          <p className="mt-2 text-[11px] font-medium tracking-wide text-gold-dim">
            {player.tagline}
          </p>

          {/* The chip. The thing that follows him forever. */}
          <p className="mx-auto mt-2.5 flex max-w-xs items-start justify-center gap-1.5 text-[11px] leading-relaxed text-muted-foreground italic">
            <Quote className="mt-0.5 size-3 shrink-0 text-gold-dim" aria-hidden />
            {player.chip}
          </p>
        </div>
      </div>

      <div className="flex items-center justify-center gap-7 border-t border-border py-2.5 sm:gap-10">
        <Stat value={stats.total} label="Entries" />
        <Stat value={stats.college} label="College" />
        <Stat value={stats.nfl} label="NFL" />
        <Stat value={stats.awards} label="Awards" />
      </div>
    </header>
  )
}
