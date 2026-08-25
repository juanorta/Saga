# Saga

Career legacy tracker for sports gaming. See [CLAUDE.md](./CLAUDE.md) for the full
product brief.

## Running it

```bash
npm install
npm run dev      # http://localhost:5173/Saga/  ( / redirects there )
npm run build    # typecheck + production build to dist/
npm run preview  # http://localhost:4173/Saga/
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

## POC previews

Design directions live on `poc-*` branches and are previewed side by side, so
they can be compared on a phone before anything is promoted to `main`.

| URL | What |
| --- | --- |
| https://juanorta.github.io/Saga/ | Gallery of every POC |
| https://juanorta.github.io/Saga/poc-1/ | A single POC |

Start a new direction with `git checkout -b poc-2`; push it and it appears in the
gallery automatically.

### How it works

Pages hosts a *single* site, so deploying one branch at a time would let each POC
clobber the last. `.github/workflows/deploy.yml` therefore rebuilds **every**
`poc-*` branch on every push, each into its own subpath, and publishes them as
one artifact. Previews stay comparable and the site never holds a stale mix.

Each branch is built with `VITE_BASE=/Saga/<branch>/`, which `vite.config.ts`
reads. Keep that base unconditional — do *not* scope it to `command === 'build'`:
`vite preview` runs as `serve`, so a build-only base makes preview host a
prefixed bundle at the root and 404 every asset.

### One-time repo setup

1. **Settings → Pages → Source: `GitHub Actions`**
2. **Settings → Environments → `github-pages` → Deployment branches and tags** —
   add a rule for `poc-*`. By default this environment only accepts the default
   branch, and deploys from POC branches are rejected after a successful build.
