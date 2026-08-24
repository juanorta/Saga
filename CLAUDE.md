# Saga — Career Legacy Tracker
### Product Brief & Engineering Reference

---

## The Idea

Sports games like EA College Football 27 (Road to Glory) and Madden 27 (Superstar Mode) let you build a career from scratch — but they give you no way to look back at it. There's no journal, no narrative, no memory. You win a national championship and the next day it's just another game. The moment is gone.

Saga fixes that. It's a personal career journal for your player — a living, growing document that captures every milestone, every award, every big game, every media moment, and every record broken. It tells the story of your player the way a real sports biography would: with context, narrative, emotion, and stakes.

The goal is simple: when your career is over, you should be able to open this app and read the full story of who your player was, what they accomplished, and what it meant.

---

## Core Concept

A player has a career arc with distinct chapters:

- **College** — recruiting, school choices, seasons, bowl games, awards, records, national championships
- **NFL Draft** — combine, draft position, team landing, pre-career media narrative
- **NFL** — seasons broken into offseason / preseason / regular season / playoffs, game-by-game milestones, media reactions, fan sentiment, records

Each chapter contains **entries** — individual logged moments. An entry can be a game result, a season stat line, an award, a personal narrative moment, a media reaction, a record broken, or a fan base sentiment check. Entries are grouped and displayed as an accordion timeline so the user can navigate their career without drowning in scroll.

---

## What Makes This Different

Most career trackers are stat sheets. This is not a stat sheet.

The differentiator is **narrative**. Every entry has a story written around it — not just numbers, but what it meant. The context. The stakes. The doubters. The crowd. The moment right before everything changed. Stats are a supporting layer; the story is the product.

The second differentiator is **the media layer**. Real sports careers are defined not just by what happens on the field but by how the world reacts to it. This app tracks that reaction — the analysts, the fan base factions, the hot takes, the reversals. It makes the player feel like a real public figure with a real public narrative, not just a character in a video game.

The third differentiator is **the social simulation layer**. After each game, a simulated social feed generates reactions from fans, critics, analysts, and media accounts — mimicking real sports Twitter/X. The user can reply to critics in character as their player. Follower count grows or shrinks over time based on performance and how they handle the media moment.

---

## The User

A sports gamer who plays career modes deeply — someone who names their player, makes real decisions about school choices and draft positioning, and genuinely cares about the story they're building. They've always wanted a way to document it. This is that way.

**Key behavioral insight:** The user is on the couch on their phone right after finishing a game. Controller still in hand. They want to log the game while it's fresh. The app must meet them in that moment — fast, mobile-first, minimal friction.

Secondary user: anyone who wants to track a fictional or real athlete career narrative — a fantasy sports character, a created player in any sports game, or even a real athlete they follow obsessively.

---

## Key Features

### Timeline
- Chronological display of all career entries
- Grouped by era (College / Draft / NFL) and sub-grouped by chapter (season, phase)
- Accordion display — collapsed by default, newest groups auto-open
- Newest entries surface to the top within each section
- No color coding by era — black and white base only for now

### Entry Types
- **Game** — individual game results and narratives
- **Season** — full season stat lines with context
- **Award** — trophies, honors, recognition
- **Milestone** — records broken, historic firsts, personal achievements
- **Personal** — decisions, transfers, commitments, character moments
- **Draft** — combine, draft day, team selection

### NFL Season Structure
- Sub-filtered by season (Rookie Year, Season 2, Season 3, etc.)
- Sub-filtered by phase (Offseason, Preseason, Regular Season, Playoffs)
- Each game week gets its own accordion group with all related entries inside it

### Player Profile
- Player name and tagline displayed at the top
- Running stats bar: total entries, college entries, NFL entries, awards
- Player identity: name, hometown, position, school path, "the chip" (what doubters said they couldn't do — referenced forever)

### Social Simulation Layer
- After each game entry, a simulated social feed is generated
- Feed includes a realistic mix of reactions:
  - The day-one fan riding for them
  - The skeptic who's not fully sold
  - The hater blaming context (bad defense, easy schedule)
  - The national media account building the narrative
  - The fantasy football guy
- User can reply to critics in character as their player
- Replies affect public perception and narrative tone going forward
- Follower count grows or shrinks based on performance and media handling
- Shareable — screenshots of the feed are organic marketing

### Media Narrative Layer
- Named analyst characters with consistent personalities and documented track records
- Fan base sentiment entries tracking how different fan factions feel at different moments
- Analysts are characters in the story — their takes, reversals, and growth arcs are part of the product

### Record Tracking
- Any entry can be logged as a record-breaking moment
- Records compared against real historical benchmarks (school records, conference records, FBS records, NFL records)
- Context provided: who held it before, by how much it was broken, what it means historically

### Catchup / Bulk Import
- Users who already have 1-4 seasons played can enter a season summary instead of game-by-game
- Season-level entry generates a retrospective documentary narrative for the whole season
- Removes the barrier for deeply invested existing players

### Stat Screenshot Parsing (Roadmap)
- User uploads a photo of their end-of-game stats screen
- Vision AI parses the numbers automatically
- Removes manual typing entirely — point phone camera at TV, tap upload, done
- Built on Claude's vision capabilities

---

## AI-Assisted Logging

The core user experience is conversational. The user doesn't fill out forms — they describe what happened in plain language and the AI writes the narrative entry for them.

**Example input:**
> "Won the national championship. UNT beat BYU 35-31. I was the 2 seed. It was close the whole game."

**The AI produces:**
- A fully written narrative entry in cinematic present tense
- Stats pre-filled from context
- Correct era and type tagged
- Historical context added if relevant (record? a first? historically notable?)
- A simulated social feed reacting to the moment

This is the biggest differentiator from a manual tracker. The user is the storyteller. The AI is the biographer.

---

## Tone and Voice

The writing voice for all AI-generated narratives is:
- Present tense, immersive, cinematic
- Written as if describing a real athlete's career in a biography or long-form sports piece
- Documentary mode — "he overcame this. people doubted him. the kid from [hometown] did it again."
- Stakes-aware — understands what moments matter and why
- Character-consistent — the player has a documented backstory (hometown, recruitment, the chip on their shoulder) that the AI weaves into every entry
- Not hyperbolic by default — lets the moments speak, earns the big language
- Reactions are always mixed — never universally positive, mirrors real sports media

---

## Player Identity

Each tracker is built around a specific player with a documented identity:

- **Name** — set at creation
- **Hometown** — informs the narrative throughout
- **Position** — affects what stats and records are relevant
- **School path** — every transfer and commitment is a chapter
- **The chip** — what did people say they couldn't do? This follows the player forever and gets referenced whenever they prove someone wrong

---

## Data Model

Each **entry** has:
- `id` — unique identifier
- `title` — short headline
- `era` — college / draft / nfl
- `group` — the accordion grouping label (e.g. "Week 7 — at Philadelphia Eagles — Lincoln Financial Field")
- `date` — display date or context label
- `type` — Game / Season / Award / Milestone / Personal / Draft
- `narrative` — the story, written in present tense, immersive prose
- `stats` — array of key-value stat pairs displayed as a stat row
- `nflSeason` — rookie / yr2 / yr3 etc. (NFL entries only)
- `nflPhase` — offseason / preseason / regular / playoffs (NFL entries only)
- `socialFeed` — array of generated social reactions tied to this entry
- `userReplies` — array of the user's in-character replies
- `followerDelta` — follower count change triggered by this entry

---

## Potential Screens / Views

1. **Full Timeline** — all eras, all entries, accordion grouped
2. **College View** — filtered to college era only, grouped by season
3. **Draft View** — combine, draft day, pre-NFL context
4. **NFL View** — filtered by season and phase with sub-filters
5. **Trophy Room** — all Award entries in a visual display
6. **Records Wall** — all Milestone entries involving records broken
7. **Media Wall** — all media reaction entries in one feed
8. **Social Feed** — the simulated Twitter/X layer, post-game reactions
9. **Player Profile** — identity, follower count, public persona arc
10. **Season Summary** — stat lines and key moments for a selected season

---

## Hard Requirements

### Platform
- Web app first, mobile-first design
- PWA enabled — installable on home screen from mobile browser
- Designed for the couch moment — user is on their phone right after a game
- No native app until web is profitable

### Performance
- Interactions feel instant
- AI generation is the only acceptable loading moment
- Optimistic UI updates where possible — don't make the user wait for the database
- Filters never require a page reload

### Component Library & Design
- shadcn/ui exclusively for components
- Tailwind for all custom styling
- No other UI libraries
- Black and white base, minimal
- Twitter/X spatial feel — clean cards, clear hierarchy, familiar interaction patterns
- Cinematic accent layer on top of the minimal base
- Mobile screen designed first, desktop second
- UX is the moat — the experience must be polished enough that it's hard to replicate casually

### Input Philosophy
- Minimum fields to create an entry
- AI does the heavy lifting — user describes in plain language, app writes the narrative
- No long forms ever
- 30 seconds from opening the app to a logged game

### Current Phase: Ideation / Spike / POC

This is a proof of concept. The intention is to use real-world backend and deployment techniques in production (Supabase, Vercel, Stripe, proper auth), but we are not there yet. Do not over-engineer. Do not add infrastructure that isn't needed to prove the concept. Keep it simple and fast to iterate.

### Stack (POC Phase)
- **Frontend:** React
- **UI:** shadcn/ui + Tailwind
- **Storage:** JSON (local, no backend for now)
- **AI:** Anthropic API — model: `claude-opus-4-8`
- **Payments:** Stripe (future — not in POC)
- **Hosting:** GitHub Pages

### AI Integration
- All narrative generation via Anthropic API — model: `claude-opus-4-8`
- Player identity and "the chip" injected into every prompt as persistent context
- Social feed generated as part of the same API call as the narrative when possible
- Prompts are the core IP — treat them as such
- All data stored locally as JSON — no backend, no auth for now

### Pricing
- No free tier
- Paid only: ~$4-6/month (TBD)
- Alternative: one-time purchase ~$15-20 lifetime
- Goal: 100 paying users = $500/month

### Business Rules
- Build in stealth until $50 in revenue
- No public launch, no social posting, no sharing until first dollar hits Stripe
- Coach mode (managing multiple players) is a future version — do not build now
- Data visualization layer (career charts, performance trends) is a future version — do not build now
- Export / shareable link is a future feature

---

## What NOT to Build Yet

- Coach / franchise mode (multiple player management)
- Native iOS / Android app
- Data visualization / career charts
- Export to PDF
- Shareable public profile links
- Screenshot stat parsing (roadmap, not v1)

---

## The Long Game

A player's career in Road to Glory or Superstar Mode can span 10-15 years of in-game time. The tracker should feel richer and more meaningful the longer you use it. By the end of a career, the user should have something that reads like a real sports biography — a document they'd want to save, share, and remember.

That's the product. Not a stat sheet. A legacy.
