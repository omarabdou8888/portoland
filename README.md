# Portoland

Brazilian Portuguese for real conversations — an A1–B2 course built around high-frequency vocabulary, one clear grammar idea at a time, and constant recycling.

This build contains the full app shell and roadmap, plus the **entire A1 and A2 levels** ready to play:

- **A1 · Unit 1 · Primeiro contato** — greetings, ser/estar, gender and number, articles, review
- **A1 · Unit 2 · Pessoas e rotina** — adjective agreement, regular -ar verbs, possessives, demonstratives, review
- **A1 · Unit 3 · Necessidades e perguntas** — regular -er/-ir verbs, essential irregular verbs, negation and yes/no questions, question words, review
- **A1 · Unit 4 · Onde e quando** — core prepositions, contractions with articles, time and frequency words, review
- **A2 · Unit 5 · Dia a dia e planos** — estar + gerund, ir + infinitive, reflexive verbs, pronoun placement, imperative, review
- **A2 · Unit 6 · Histórias e planos** — pretérito perfeito, pretérito imperfeito, choosing between past tenses, future forms, time and duration expressions, review
- **A2 · Unit 7 · Na rua e nas compras** — object pronouns, comparatives, superlatives and intensifiers, por vs para, review
- **A2 · Unit 8 · Necessidades e opiniões** — modal verbs, indefinite pronouns, quantifiers, verb + preposition patterns, review
- 41 lessons (33 core + 8 conversation reviews), 751 steps, 615 pre-generated Brazilian Portuguese clips voiced with Microsoft Edge neural TTS (Francisca and Antônio)
- Guest progress saved locally, with account sync and spaced review ready to connect through Supabase

The rest of the A1–B2 route (9 units, 37 core lessons + 9 review lessons) is mapped in the app and clearly marked as coming soon.

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Other commands:

```bash
npm run typecheck   # TypeScript
npm run lint        # ESLint (next/core-web-vitals)
npm run validate    # lesson data + audio manifest/MP3 validation
npm run build       # production build
npm run audio       # collect spoken phrases + synthesize changed MP3s
npm run audio:force # regenerate every MP3
```

## What is in the app

- **Home** — continue card, review status, and the A1–B2 course map
- **Level pages** — units, outcomes, and progress for A1, A2, B1, B2
- **Unit pages** — lesson list with live/completed/coming-soon states
- **Lesson player** — progress bar, back/forward step navigation with answers preserved, Enter-key check/continue shortcuts, 8 data-driven step types, audio playback, answer feedback, and an end screen with confetti and stats
- **Smart review** — account-gated spaced-repetition dashboard, flashcards, grading, and session summary
- **Accounts** — sign in, sign up, forgot/reset password, account status
- **Welcome / first-visit gate** — guest or account choice on first visit

Stack: **Next.js 14 (App Router)**, **TypeScript**, **CSS Modules**, and optional **Supabase**. No Tailwind and no UI component library.

## Brand

- The supplied bird artwork is used as the header mark, app icon/favicon, guide mascot, and hero art. Source art lives in `assets/portoland-logo.png`; web-ready crops live in `public/`.
- Palette is built from Brazilian flag green, yellow, and blue, tuned for accessible contrast on warm paper surfaces.
- The unit/level structure keeps the postcard-journey idea: levels are routes, units are stops with their own stamp and theme.

## Content model

Lessons live in `lib/lessons/<unit-folder>/lesson-<nn>.ts` as typed data, not JSX:

```ts
export const lesson: Lesson = {
  id: "primeiro-contato-1-1",
  steps: [ /* vocab | grammar | choice | fill | listen | match | wordbank | type */ ],
};
```

- Lesson metadata is in `unit.ts`; units are registered in `lib/levels.ts`.
- Portuguese fields use `pt` / `en` (adapted from the reference structure).
- Spoken content is limited to `vocab.pt`, `vocab.example`, `grammar.examples[].speak`, and `listen.audio`.
- A grammar example always has `speak === pt`.
- `lib/vocab.ts` builds the vocabulary catalog from `vocab` steps, deduped globally by Portuguese spelling (accents kept, so `a` and `à` stay separate cards).

### Course roadmap

| Level | Units | Core lessons | Review lessons | Total |
|---|---:|---:|---:|---:|
| A1 | 4 | 15 | 4 | 19 |
| A2 | 4 | 18 | 4 | 22 |
| B1 | 5 | 20 | 5 | 25 |
| B2 | 4 | 17 | 4 | 21 |
| **Total** | **17** | **70** | **17** | **87** |

The 70 core lessons map one-to-one to the 70 grammar topics in `grammartopics.md`. All A1 and A2 lessons (units 1–8) have content in this build; B1–B2 unit and lesson cards show what is planned next.

## Audio pipeline

Audio is pre-generated with **Microsoft Edge neural TTS** via the `edge-tts` package — the same natural Brazilian Portuguese voices used by Edge's Read Aloud feature. The browser does not need to provide speech synthesis at runtime, and playback works identically in Chrome, Edge, and on Vercel.

1. `scripts/collect-phrases.mjs` loads every `lesson-*.ts`, extracts spoken phrases, dedupes them, and writes:
   - `scripts/audio-phrases.json`
   - `lib/audio-manifest.json`
2. `scripts/synthesize-audio.py` reads those phrases and calls `edge-tts` with the configured Edge neural voice.
3. Output MP3 files are written to `public/audio/`.

Local tools are intentionally ignored by Git. To regenerate from scratch:

```bash
# one-time setup
python -m venv tools/edge-tts-venv
tools/edge-tts-venv/Scripts/python -m pip install edge-tts

npm run audio
```

Audio generation needs an internet connection; playback of the committed files does not.

Voice configuration lives in `scripts/audio-voices.json` and the selection rules in `scripts/voice-assignment.mjs`:

- Default voice: **Francisca** (`pt-BR-FranciscaNeural`)
- Named examples with Lucas/Pedro/João etc. use **Antônio** (`pt-BR-AntonioNeural`)
- Named examples with Ana/Maria/Clara etc. stay with Francisca
- To use only one voice, set `default` and remove the extra entry from `voices` (or clear the name lists), then run `npm run audio:force`

Generated MP3s are committed under `public/audio/`; end users and Vercel do not need `edge-tts` installed to play them.

## Optional Supabase setup

The app is fully playable as a guest without Supabase. To enable accounts, progress sync, and spaced review:

1. Create a Supabase project.
2. Run `supabase/schema.sql` in the SQL editor. It creates `lesson_progress` and `vocab_reviews` with row-level security scoped to `auth.uid()`.
3. Copy `.env.example` to `.env.local` and fill in:

```bash
NEXT_PUBLIC_SUPABASE_URL=...
NEXT_PUBLIC_SUPABASE_ANON_KEY=...
```

4. Restart the dev server.

Without those values, auth/review screens show a clearly labelled preview state and the lesson flow works completely offline-style as a guest.

## Project map

```text
app/                     routes: home, levels, units, lesson, review, auth, welcome
components/
  home/                  Home, ContinueHero, LevelCard, LevelPage, UnitCard, UnitPage, LessonCard, ReviewCard
  lesson/                LessonPlayer, LessonTopBar, LessonFooter, ProgressBar, EndScreen
    steps/               StepRenderer + one view per step type
  review/                ReviewDashboard, ReviewScreen, FlashCard, GradeBar, SessionSummary
  auth/                  AuthCard, AuthForm, AccountScreen
  layout/                AppHeader, AppFooter, AppChrome, AccountMenu, Logo, SplashScreen, FirstVisitGate
  welcome/               WelcomeScreen
  ui/                    Button, OptionButton, Chip, FeedbackBanner, SpeakerButton, MascotBubble, Confetti, CountUp, icons
lib/
  types.ts               course/lesson/step types + helpers
  levels.ts              full A1–B2 roadmap and lookups
  lessons/               lesson content registry (full A1 + A2: 8 units, 41 lessons)
  unitTheme.ts           per-unit stamps and palettes
  vocab.ts               deduped vocabulary catalog
  progress.ts            localStorage progress + optional Supabase sync
  srs.ts                 spaced-repetition scheduler
  reviews.ts             review store + Supabase queue/sync
  useProgress.ts / useReviews.ts / auth.tsx / speech.ts / onboarding.ts
  audio-manifest.json    spoken text -> MP3 URL
scripts/
  collect-phrases.mjs / generate-audio.mjs / synthesize-audio.py
  validate-content.mjs   content + audio consistency checks
  audio-voices.json / audio-phrases.json / audio-voice-state.json
public/
  audio/                 generated Edge-neural MP3 files
  logo.png, logo-large.png, mascot/guide.png
assets/                  original supplied logo art
supabase/schema.sql      optional account/progress/review schema
```

## Adding the next lesson

1. Add the lesson metadata to the unit's `unit.ts` (flip `status` to `"available"`).
2. Create `lesson-02.ts` and import it in the unit's `index.ts`.
3. Keep the same step conventions (answers included in options, word-bank tokens sufficient, typed accepts normalized, grammar examples `speak === pt`).
4. Run `npm run audio` to synthesize only the new/changed phrases.
5. Run `npm run validate`, `npm run typecheck`, `npm run lint`, and `npm run build`.
