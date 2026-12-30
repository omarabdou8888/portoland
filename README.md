# Portoland

Brazilian Portuguese for real conversations — an A1–B2 course built around high-frequency vocabulary, one clear grammar idea at a time, and constant recycling.

This build contains the complete **A1–B2 course** ready to play:

- **A1 · Grammar Units 1–4** — primeiro contato, pessoas e rotina, necessidades e perguntas, onde e quando
- **A1 · Vocabulário em uso A1-V1–V4** — Pessoas e corpo; Bichos, comida e casa; Rotina, cidade e lugares; Palavras que ligam: 22 compact vocabulary lessons (440 new words from the cleaned 5,000-row deck) plus 4 checkpoints
- **A1 · Conversa natural** — 4 teaching lessons + 1 review for everyday reactions, fillers, opinions, and storytelling chunks
- **A2 · Units 5–8** — dia a dia e planos, histórias e planos, na rua e nas compras, necessidades e opiniões
- **A2 · Vocabulário em uso A2-V1–V4** — Trabalho, estudo e profissões; Casa, cidade e serviços; Compras, comida e quantidades; Saúde, viagem e relações: 24 compact vocabulary lessons (496 new words from the cleaned 5,000-row deck) plus 4 checkpoints
- **A2 · Conversa natural** — 4 teaching lessons + 1 review for verb constructions, collocations, informal reactions, disagreement, clarification, and storytelling
- **B1 · Units 9–13** — planos, desejos e conselhos; hipóteses e condições; falando como brasileiro; pessoas, coisas e histórias; opinião, relato e conexão
- **B1 · Vocabulário em uso B1-V1–V8** — Trabalho, dinheiro e sociedade; Educação, cultura, mídia e esporte; Saúde, ciência, tecnologia e materiais; Cidade, viagem e meio ambiente; Relações, emoções e caráter; Verbos de ação, mudança e avaliação; Adjetivos e advérbios de nuance; Conectores, opinião e discurso: 40 compact vocabulary lessons (1,000 new words from the cleaned 5,000-row deck) plus 8 checkpoints
- **B1 · Conversa natural** — 4 teaching lessons + 1 review for idioms and proverbs, Brazilian slang with register notes, expanded collocations, and extended functional language for opinions, hypotheses, and storytelling
- **B2 · Units 14–17** — nuances do subjuntivo, hipóteses e argumentos, narrar/relatar/retomar, soar natural
- 204 lessons (82 core incl. 12 conversation teaching + 20 reviews + 86 vocabulary + 16 checkpoints), 2,819 steps, 3,305 pre-generated Brazilian Portuguese clips voiced with Microsoft Edge neural TTS (Francisca and Antônio)
- Guest progress saved locally, with account sync and spaced review ready to connect through Supabase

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
npm run validate    # lesson data, audio manifest/MP3, deck + coverage validation
npm run build       # production build
npm run deck        # rebuild data/vocabulary/deck.json from the 5,000-row CSV
npm run coverage    # regenerate coverage.json and coverage-report.md from current lessons
npm run audio       # collect spoken phrases + synthesize changed MP3s
npm run audio:force # regenerate every MP3
```

## What is in the app

- **Home** — continue card, review status, and the A1–B2 course map
- **Level pages** — units, outcomes, and progress for A1, A2, B1, B2
- **Unit pages** — lesson list with live/completed/coming-soon states
- **Lesson player** — progress bar, back/forward step navigation with answers preserved, Enter-key check/continue shortcuts, 10 data-driven step types (including silent context dialogues and compact vocabulary batches), audio playback, answer feedback, and an end screen with confetti and stats
- **Certificates** — finishing every lesson in A1, A2, B1, or B2 unlocks a personalized certificate of completion at `/certificate/<level>`, downloadable as an A4 landscape PDF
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
  steps: [ /* vocab | vocabBatch | context | grammar | choice | fill | listen | match | wordbank | type */ ],
};
```

- Lesson metadata is in `unit.ts`; units are registered in `lib/levels.ts`. Units can sit on the `grammar`, `vocab`, or `conversation` track.
- Portuguese fields use `pt` / `en` (adapted from the reference structure).
- Spoken content is limited to `vocab.pt`, `vocab.example`, `vocabBatch` headwords, `grammar.examples[].speak`, and `listen.audio`. `context` dialogues are silent by design.
- A grammar example always has `speak === pt`.
- `lib/vocab.ts` builds the vocabulary catalog from `vocab` and `vocabBatch` steps; single-word `vocab` steps stay deduped globally by Portuguese spelling (accents kept, so `a` and `à` stay separate cards), while vocabulary-batch cards are keyed by lesson and word form (or an explicit `key` for same-form senses).
- `data/vocabulary/deck.json` is the cleaned 5,000-row source of truth; `data/vocabulary/coverage.json` and `coverage-report.md` are generated from the lessons, and `scripts/validate-content.mjs` enforces deck ownership and cumulative coverage for levels marked complete in `data/vocabulary/status.json`.

### Course roadmap

| Level | Units | Core lessons | Review lessons | Vocabulary lessons | Checkpoints | Total |
|---|---:|---:|---:|---:|---:|---:|
| A1 | 9 | 19 | 5 | 22 | 4 | 50 |
| A2 | 9 | 22 | 5 | 24 | 4 | 55 |
| B1 | 14 | 24 | 6 | 40 | 8 | 78 |
| B2 | 4 | 17 | 4 | 0 | 0 | 21 |
| **Total** | **36** | **82** | **20** | **86** | **16** | **204** |

The 70 grammar core lessons map one-to-one to the 70 grammar topics in `grammartopics.md`; A1, A2, and B1 each also have 4 conversation teaching lessons. **A1, A2 and B1 are complete:** B1 has 78 lessons across 14 units, 2,000/2,000 cumulative rows mapped (1,000 new B1 vocabulary rows across B1-V1–V8, plus 500 A1 and 500 A2 rows), and `data/vocabulary/status.json` marks A1, A2 and B1 complete. The `Vocabulário em uso` and `Conversa natural` tracks are rolled out level by level; B2 is next (see `data/vocabulary/coverage-report.md`).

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
app/                     routes: home, levels, units, lesson, certificate, review, auth, welcome
  api/certificates/      POST endpoint that renders the certificate PDF with pdf-lib
components/
  home/                  Home, ContinueHero, LevelCard, LevelPage, UnitCard, UnitPage, LessonCard, ReviewCard
  certificate/           CertificatePage builder + CertificateArt preview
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
  lessons/               lesson content registry (36 units, 204 lessons; A1, A2 and B1 complete with 9/9/14 units)
  unitTheme.ts           per-unit stamps and palettes
  vocab.ts               vocabulary catalog (vocab + vocabBatch cards)
  progress.ts            localStorage progress + optional Supabase sync
  certificates.ts        certificate themes, name/date helpers, completion rules
  certificate-pdf.ts     vector PDF layout for A4 landscape certificates
  srs.ts                 spaced-repetition scheduler
  reviews.ts             review store + Supabase queue/sync
  useProgress.ts / useReviews.ts / auth.tsx / speech.ts / onboarding.ts
  audio-manifest.json    spoken text -> MP3 URL
data/vocabulary/          deck.json (5,000 cleaned rows), cleanup-log.json, status.json
                        coverage.json + coverage-report.md (generated by npm run coverage)
scripts/
  collect-phrases.mjs / generate-audio.mjs / synthesize-audio.py
  build-deck.mjs         deterministic CSV cleanup/import
  sync-coverage.mjs      coverage manifest + per-level report
  validate-content.mjs   content + audio + deck coverage consistency checks
  audio-voices.json / audio-phrases.json / audio-voice-state.json
public/
  audio/                 generated Edge-neural MP3 files
  fonts/                 Fraunces + Nunito TTFs (OFL) embedded in certificate PDFs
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
