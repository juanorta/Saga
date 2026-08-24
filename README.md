# Saga

Career legacy tracker for sports gaming. See [CLAUDE.md](./CLAUDE.md) for the full
product brief.

## Running it

```bash
npm install
npm run dev      # vite dev server on http://localhost:5173
npm run build    # typecheck + production build to dist/
npm run preview  # serve the production build
npm run lint     # oxlint
```

## Stack

React 19 · TypeScript · Vite · Tailwind v4 · shadcn/ui · lucide-react

POC phase — no backend. Entries live in `localStorage` (`saga.entries.v1`) and fall
back to the seeded career in `src/data/seed.ts` when storage is empty or unreadable.

## Layout

```
src/
  types/entry.ts       Entry shape, eras, types, NFL season/phase enums
  data/seed.ts         Seeded career (82 entries) — array order is the chronology
  data/player.ts       Player identity: name, hometown, path, "the chip"
  lib/grouping.ts      Filtering + era → phase → chapter grouping
  lib/stats.ts         Stat shorthand parsing, headline derivation
  hooks/use-entries.ts localStorage-backed entry state
  components/          Timeline, header, filters, compose sheet
  components/ui/       shadcn primitives
```

## Design system

Defined as tokens in `src/index.css`. The base is monochrome (near-black to white)
with a single cinematic accent — gold. Era and entry type are **never** encoded in
hue; hierarchy comes from weight, size, and spacing, and gold is reserved for stat
values, active state, and awards. Display type is Bebas Neue, body is Inter.

## Deployment

`vite.config.ts` sets `base: '/Saga/'` for production so the build works on GitHub
Pages; dev still serves from `/`.
