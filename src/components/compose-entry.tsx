import { useMemo, useRef, useState } from 'react'
import { Plus, Sparkles } from 'lucide-react'
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from '@/components/ui/sheet'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { TypeIcon } from '@/components/type-badge'
import type { NewEntry } from '@/hooks/use-entries'
import type { Era, EntryType, NflPhase, NflSeason } from '@/types/entry'
import {
  ENTRY_TYPES,
  ERAS,
  ERA_LABELS,
  NFL_PHASES,
  NFL_PHASE_LABELS,
  NFL_SEASONS,
  NFL_SEASON_LABELS,
} from '@/types/entry'
import { deriveTitle, parseStats } from '@/lib/stats'
import { cn } from '@/lib/utils'

type Draft = {
  narrative: string
  title: string
  era: Era
  group: string
  date: string
  type: EntryType
  statsInput: string
  nflSeason: NflSeason
  nflPhase: NflPhase
}

const EMPTY: Draft = {
  narrative: '',
  title: '',
  era: 'nfl',
  group: '',
  date: '',
  type: 'Game',
  statsInput: '',
  nflSeason: 'rookie',
  nflPhase: 'regular',
}

function Segmented<T extends string>({
  options,
  value,
  onChange,
  label,
}: {
  options: readonly { value: T; label: string }[]
  value: T
  onChange: (v: T) => void
  label: string
}) {
  return (
    <div role="group" aria-label={label} className="flex gap-1.5 overflow-x-auto pb-0.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
      {options.map((opt) => (
        <button
          key={opt.value}
          type="button"
          onClick={() => onChange(opt.value)}
          aria-pressed={value === opt.value}
          className={cn(
            'shrink-0 rounded-full border px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.08em] transition-colors',
            'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
            value === opt.value
              ? 'border-gold/40 bg-gold-wash text-gold'
              : 'border-border text-muted-foreground hover:bg-secondary hover:text-foreground',
          )}
        >
          {opt.label}
        </button>
      ))}
    </div>
  )
}

export function ComposeEntry({ onSave }: { onSave: (entry: NewEntry) => void }) {
  const [open, setOpen] = useState(false)
  const [draft, setDraft] = useState<Draft>(EMPTY)
  const narrativeRef = useRef<HTMLTextAreaElement>(null)

  const set = <K extends keyof Draft>(key: K, value: Draft[K]) =>
    setDraft((d) => ({ ...d, [key]: value }))

  const parsedStats = useMemo(() => parseStats(draft.statsInput), [draft.statsInput])
  const canSave = draft.narrative.trim().length > 0

  function handleSave() {
    if (!canSave) return
    const narrative = draft.narrative.trim()
    const title = draft.title.trim() || deriveTitle(narrative)
    const group = draft.group.trim() || title

    const entry: NewEntry = {
      title,
      narrative,
      era: draft.era,
      group,
      date: draft.date.trim(),
      type: draft.type,
      stats: parsedStats,
      ...(draft.era === 'nfl'
        ? { nflSeason: draft.nflSeason, nflPhase: draft.nflPhase }
        : {}),
    }

    onSave(entry)
    setDraft(EMPTY)
    setOpen(false)
  }

  return (
    <>
      {/* Fixed compose bar — the couch moment. Always one tap away. */}
      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-border bg-background/90 px-4 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3 backdrop-blur-md">
        <div className="mx-auto max-w-2xl">
          <Button
            onClick={() => setOpen(true)}
            className={cn(
              'h-11 w-full rounded-full bg-gold text-[13px] font-semibold uppercase tracking-[0.1em]',
              'text-background hover:bg-gold-bright',
            )}
          >
            <Plus className="size-4" />
            Log a moment
          </Button>
        </div>
      </div>

      <Sheet open={open} onOpenChange={setOpen}>
        <SheetContent
          side="bottom"
          // Focus the first field without letting the browser scroll it under
          // the sticky header — the sheet must open at the top of the form.
          onOpenAutoFocus={(event) => {
            event.preventDefault()
            narrativeRef.current?.focus({ preventScroll: true })
          }}
          // scroll-pt clears the sticky header when a focused field is scrolled
          // into view — otherwise the mobile keyboard parks it underneath.
          className="max-h-[92svh] gap-0 scroll-pt-28 overflow-y-auto rounded-t-2xl border-border bg-background p-0 sm:mx-auto sm:max-w-2xl"
        >
          <SheetHeader className="sticky top-0 z-10 gap-1 border-b border-border bg-background/95 px-5 pt-5 pb-4 backdrop-blur-md">
            <SheetTitle className="font-display text-2xl tracking-wide text-foreground">
              Log a moment
            </SheetTitle>
            <SheetDescription className="text-[12px] text-muted-foreground">
              Describe what happened. Everything else is optional.
            </SheetDescription>
          </SheetHeader>

          <div className="space-y-5 px-5 py-5">
            <div className="space-y-2">
              <Label htmlFor="narrative" className="label-caps">
                What happened
              </Label>
              <Textarea
                id="narrative"
                ref={narrativeRef}
                value={draft.narrative}
                onChange={(e) => set('narrative', e.target.value)}
                placeholder="Won the national championship. UNT beat BYU 35-31. I was the 2 seed and it was close the whole way."
                className="min-h-28 resize-y bg-secondary/40 text-[13px] leading-relaxed"
              />
              <p className="flex items-center gap-1.5 text-[11px] text-muted-foreground">
                <Sparkles className="size-3 text-gold-dim" aria-hidden />
                Plain language is fine — this becomes the narrative.
              </p>
            </div>

            <div className="space-y-2">
              <Label className="label-caps">Era</Label>
              <Segmented
                label="Era"
                value={draft.era}
                onChange={(v) => set('era', v)}
                options={ERAS.map((e) => ({ value: e, label: ERA_LABELS[e] }))}
              />
            </div>

            {draft.era === 'nfl' && (
              <div className="grid gap-4 rounded-lg border border-border bg-card/60 p-3.5">
                <div className="space-y-2">
                  <Label className="label-caps">Season</Label>
                  <Segmented
                    label="NFL season"
                    value={draft.nflSeason}
                    onChange={(v) => set('nflSeason', v)}
                    options={NFL_SEASONS.map((s) => ({
                      value: s,
                      label: NFL_SEASON_LABELS[s],
                    }))}
                  />
                </div>
                <div className="space-y-2">
                  <Label className="label-caps">Phase</Label>
                  <Segmented
                    label="NFL phase"
                    value={draft.nflPhase}
                    onChange={(v) => set('nflPhase', v)}
                    options={NFL_PHASES.map((p) => ({
                      value: p,
                      label: NFL_PHASE_LABELS[p],
                    }))}
                  />
                </div>
              </div>
            )}

            <div className="space-y-2">
              <Label className="label-caps">Type</Label>
              <div className="flex flex-wrap gap-1.5">
                {ENTRY_TYPES.map((type) => (
                  <button
                    key={type}
                    type="button"
                    onClick={() => set('type', type)}
                    aria-pressed={draft.type === type}
                    className={cn(
                      'inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5',
                      'text-[11px] font-semibold uppercase tracking-[0.08em] transition-colors',
                      'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
                      draft.type === type
                        ? 'border-gold/40 bg-gold-wash text-gold'
                        : 'border-border text-muted-foreground hover:bg-secondary hover:text-foreground',
                    )}
                  >
                    <TypeIcon type={type} className="size-3" />
                    {type}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="group" className="label-caps">
                  Chapter
                </Label>
                <Input
                  id="group"
                  value={draft.group}
                  onChange={(e) => set('group', e.target.value)}
                  placeholder="Week 7 — at Philadelphia"
                  className="bg-secondary/40 text-[13px]"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="date" className="label-caps">
                  When
                </Label>
                <Input
                  id="date"
                  value={draft.date}
                  onChange={(e) => set('date', e.target.value)}
                  placeholder="Season 2029 · Week 7"
                  className="bg-secondary/40 text-[13px]"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="title" className="label-caps">
                Headline
              </Label>
              <Input
                id="title"
                value={draft.title}
                onChange={(e) => set('title', e.target.value)}
                placeholder={
                  draft.narrative ? deriveTitle(draft.narrative) : 'Written for you if left blank'
                }
                className="bg-secondary/40 text-[13px]"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="stats" className="label-caps">
                Stats
              </Label>
              <Input
                id="stats"
                value={draft.statsInput}
                onChange={(e) => set('statsInput', e.target.value)}
                placeholder="Pass Yds: 312, TD: 3, Rating: 128.4"
                className="bg-secondary/40 text-[13px]"
              />
              {parsedStats.length > 0 && (
                <div className="flex flex-wrap gap-x-5 gap-y-2 rounded-lg border border-border bg-card/60 px-3.5 py-2.5">
                  {parsedStats.map((stat, i) => (
                    <div key={`${stat.label}-${i}`}>
                      <div className="font-display text-base leading-none text-gold tabular-nums">
                        {stat.value}
                      </div>
                      <div className="label-caps mt-0.5 leading-none">{stat.label}</div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          <div className="sticky bottom-0 flex gap-2.5 border-t border-border bg-background/95 px-5 py-3.5 backdrop-blur-md">
            <SheetClose asChild>
              <Button variant="ghost" className="flex-1 text-muted-foreground">
                Cancel
              </Button>
            </SheetClose>
            <Button
              onClick={handleSave}
              disabled={!canSave}
              className={cn(
                'flex-[2] bg-gold font-semibold uppercase tracking-[0.1em] text-background',
                'hover:bg-gold-bright disabled:opacity-40',
              )}
            >
              Lock it in
            </Button>
          </div>
        </SheetContent>
      </Sheet>
    </>
  )
}
