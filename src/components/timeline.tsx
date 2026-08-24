import { useCallback, useMemo } from 'react'
import { SearchX } from 'lucide-react'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'
import { EntryCard } from '@/components/entry-card'
import type { EntryGroup, EraSection } from '@/lib/grouping'
import { cn } from '@/lib/utils'

/** Era band header — a hairline rule with the era name centred on it. */
function SectionHeading({ label, count }: { label: string; count: number }) {
  return (
    <div className="mt-10 mb-4 flex items-center gap-3 first:mt-2">
      <span className="h-px flex-1 bg-gradient-to-r from-transparent to-gold/40" />
      <span className="font-display text-xs tracking-[0.2em] whitespace-nowrap text-gold">
        {label}
      </span>
      <span className="rounded-full border border-border px-1.5 text-[10px] font-semibold text-muted-foreground tabular-nums">
        {count}
      </span>
      <span className="h-px flex-1 bg-gradient-to-l from-transparent to-gold/40" />
    </div>
  )
}

/** Phase band inside an NFL season — quieter than the era rule. */
function PhaseHeading({ label }: { label: string }) {
  return (
    <div className="mt-6 mb-2.5 flex items-center gap-2.5">
      <span className="label-caps whitespace-nowrap">{label}</span>
      <span className="h-px flex-1 bg-border" />
    </div>
  )
}

function GroupItem({
  group,
  onDelete,
}: {
  group: EntryGroup
  onDelete: (id: string) => void
}) {
  return (
    <AccordionItem
      value={group.key}
      className={cn(
        'mb-1.5 overflow-hidden rounded-lg border border-border bg-card',
        'transition-colors last:border-b data-[state=open]:border-gold/25',
      )}
    >
      <AccordionTrigger
        className={cn(
          'items-center gap-3 px-3.5 py-3 hover:no-underline sm:px-4',
          'transition-colors hover:bg-secondary/50 data-[state=open]:bg-secondary/30',
        )}
      >
        <span className="flex min-w-0 flex-1 items-center gap-2.5">
          <span className="font-display truncate text-base leading-tight text-foreground">
            {group.label}
          </span>
          {group.entries.length > 1 && (
            <span className="shrink-0 rounded-full bg-gold-wash px-1.5 py-0.5 text-[10px] font-semibold text-gold-dim tabular-nums">
              {group.entries.length}
            </span>
          )}
        </span>
      </AccordionTrigger>
      <AccordionContent className="p-0 pb-0">
        <div className="border-t border-border/70">
          {group.entries.map((entry) => (
            <EntryCard key={entry.id} entry={entry} onDelete={onDelete} />
          ))}
        </div>
      </AccordionContent>
    </AccordionItem>
  )
}

/**
 * One Radix Accordion root per band. Each root only ever reports the keys it
 * owns, so its change is merged back into the page-wide open set rather than
 * replacing it — otherwise opening a Week 7 group would collapse College.
 */
function GroupAccordion({
  groups,
  openGroups,
  onOpenGroupsChange,
  onDelete,
}: {
  groups: EntryGroup[]
  openGroups: string[]
  onOpenGroupsChange: (open: string[]) => void
  onDelete: (id: string) => void
}) {
  const ownKeys = useMemo(() => new Set(groups.map((g) => g.key)), [groups])
  const value = useMemo(
    () => openGroups.filter((k) => ownKeys.has(k)),
    [openGroups, ownKeys],
  )

  const handleChange = useCallback(
    (next: string[]) => {
      const others = openGroups.filter((k) => !ownKeys.has(k))
      onOpenGroupsChange([...others, ...next])
    },
    [openGroups, ownKeys, onOpenGroupsChange],
  )

  return (
    <Accordion type="multiple" value={value} onValueChange={handleChange}>
      {groups.map((group) => (
        <GroupItem key={group.key} group={group} onDelete={onDelete} />
      ))}
    </Accordion>
  )
}

export function Timeline({
  sections,
  openGroups,
  onOpenGroupsChange,
  onDelete,
}: {
  sections: EraSection[]
  openGroups: string[]
  onOpenGroupsChange: (open: string[]) => void
  onDelete: (id: string) => void
}) {
  if (!sections.length) {
    return (
      <div className="flex flex-col items-center gap-3 px-6 py-20 text-center">
        <SearchX className="size-7 text-muted-foreground/60" />
        <p className="font-display text-lg text-foreground">Nothing here yet</p>
        <p className="max-w-xs text-[13px] leading-relaxed text-muted-foreground">
          No entries match these filters. Clear them, or log the moment that
          belongs here.
        </p>
      </div>
    )
  }

  return (
    <div className="pb-28">
      {sections.map((section) => (
        <section key={section.key}>
          <SectionHeading label={section.label} count={section.entryCount} />

          {section.groups && (
            <GroupAccordion
              groups={section.groups}
              openGroups={openGroups}
              onOpenGroupsChange={onOpenGroupsChange}
              onDelete={onDelete}
            />
          )}

          {section.phases?.map((phase) => (
            <div key={phase.key}>
              <PhaseHeading label={phase.label} />
              <GroupAccordion
                groups={phase.groups}
                openGroups={openGroups}
                onOpenGroupsChange={onOpenGroupsChange}
                onDelete={onDelete}
              />
            </div>
          ))}
        </section>
      ))}
    </div>
  )
}
