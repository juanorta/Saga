import { Trash2 } from 'lucide-react'
import type { Entry } from '@/types/entry'
import { TypeBadge } from '@/components/type-badge'
import { cn } from '@/lib/utils'

export function StatRow({ stats }: { stats: Entry['stats'] }) {
  if (!stats.length) return null
  return (
    <dl className="mt-3.5 flex flex-wrap gap-x-6 gap-y-3 border-t border-border/70 pt-3">
      {stats.map((stat, i) => (
        <div key={`${stat.label}-${i}`} className="min-w-0">
          <dd className="font-display text-lg leading-none text-gold tabular-nums">
            {stat.value}
          </dd>
          <dt className="label-caps mt-1 leading-none">{stat.label}</dt>
        </div>
      ))}
    </dl>
  )
}

export function EntryCard({
  entry,
  onDelete,
  className,
}: {
  entry: Entry
  onDelete?: (id: string) => void
  className?: string
}) {
  return (
    <article
      className={cn(
        'group/entry relative px-4 py-4 sm:px-5',
        'border-t border-border/70 first:border-t-0',
        className,
      )}
    >
      <div className="flex items-start gap-3">
        <div className="min-w-0 flex-1">
          <h4 className="font-display text-xl leading-tight text-foreground">
            {entry.title}
          </h4>
          {entry.date && (
            <p className="mt-1 text-[11px] tracking-wide text-muted-foreground">
              {entry.date}
            </p>
          )}
        </div>
        <TypeBadge type={entry.type} className="mt-0.5" />
      </div>

      {entry.narrative && (
        <p className="mt-2.5 text-[13px] leading-relaxed text-foreground/70">
          {entry.narrative}
        </p>
      )}

      <StatRow stats={entry.stats} />

      {onDelete && (
        <button
          type="button"
          onClick={() => onDelete(entry.id)}
          aria-label={`Delete entry: ${entry.title}`}
          className={cn(
            'absolute right-2 top-2 rounded-md p-1.5 text-muted-foreground',
            'opacity-0 transition hover:bg-destructive/15 hover:text-destructive',
            'focus-visible:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
            'group-hover/entry:opacity-100',
          )}
        >
          <Trash2 className="size-3.5" />
        </button>
      )}
    </article>
  )
}
