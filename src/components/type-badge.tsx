import {
  CalendarDays,
  ClipboardList,
  Flag,
  Swords,
  Trophy,
  User,
  type LucideIcon,
} from 'lucide-react'
import type { EntryType } from '@/types/entry'
import { cn } from '@/lib/utils'

/*
  Entry type is signalled by icon + label, never by hue. The palette stays
  monochrome so gold keeps its meaning (see index.css).
*/
const ICONS: Record<EntryType, LucideIcon> = {
  Game: Swords,
  Season: CalendarDays,
  Award: Trophy,
  Milestone: Flag,
  Personal: User,
  Draft: ClipboardList,
}

export function TypeIcon({
  type,
  className,
}: {
  type: EntryType
  className?: string
}) {
  const Icon = ICONS[type]
  return <Icon className={cn('size-3.5', className)} aria-hidden />
}

export function TypeBadge({ type, className }: { type: EntryType; className?: string }) {
  const isAward = type === 'Award'
  return (
    <span
      className={cn(
        'inline-flex shrink-0 items-center gap-1.5 rounded-full border px-2 py-0.5',
        'text-[10px] font-semibold uppercase tracking-[0.1em]',
        isAward
          ? 'border-gold/35 bg-gold-wash text-gold'
          : 'border-border bg-secondary/60 text-muted-foreground',
        className,
      )}
    >
      <TypeIcon type={type} className="size-3" />
      {type}
    </span>
  )
}
