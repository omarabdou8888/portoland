# Portoland Revamp Plan

Source of truth for the vocabulary expansion and conversation-language revamp.

**Status:** A1, A2 and B1 complete — 2,000/2,000 cumulative rows mapped (A1 50 lessons; A2 55 lessons; B1 78 lessons). B2 is next.  
**Last updated:** 2026-12-30

---

## 1. Goal

Revamp the A1–B2 course so that it:

1. Utilizes all 5,000 entries in `5000_most_common_Portuguese_words.csv` (derived from `5000_most_common_Portuguese_words.apkg`).
2. Reaches these cumulative vocabulary targets:
   - **A1:** 500 entries
   - **A2:** 1,000 entries
   - **B1:** 2,000 entries
   - **B2:** 5,000 entries
3. Adds conversation vocabulary and functional language:
   - Everyday expressions: `Pois é`, `Pode deixar`, `Que legal!`
   - Verb constructions: `dar certo`, `ficar sabendo`, `ter vontade de`
   - Collocations: `tomar banho`, `prestar atenção`, `perder tempo`
   - Fillers: `tipo`, `então`, `assim`, `na verdade`
   - Reactions: `Sério?`, `Nem acredito!`, `Que absurdo!`
   - Informal expressions and Brazilian slang
   - Common idiomatic expressions and proverbs
   - Conversation functions:
     - Opinions: `Na minha opinião`, `acho que...`
     - Agreement: `Concordo, exatamente!`
     - Disagreement: `Não concordo muito...`
     - Uncertainty: `Não tenho certeza, talvez...`
     - Clarification: `O que você quer dizer?`
     - Explanation: `Ou seja`, `quer dizer que...`
     - Comparison: `Por outro lado`, `enquanto isso...`
     - Cause and effect: `Por isso`, `portanto`, `devido a...`
     - Storytelling: `De repente`, `depois disso`, `no final...`
     - Hypotheticals: `E se...`, `caso...`, `imagine que...`
4. Keeps existing grammar lessons, topics, and learner progress intact.

---

## 2. Planning assumptions

- The targets are **cumulative**, because the deck contains only 5,000 entries:
  - A1 owns ranks 1–500.
  - A2 owns ranks 501–1,000.
  - B1 owns ranks 1,001–2,000.
  - B2 owns ranks 2,001–5,000.
- "Coverage" is counted in **CSV entries (rows)**, not unique Portuguese strings. `o peixe` is one entry.
- Every CSV row must be mapped to at least one lesson and vocabulary card by the end of its owning level.
- Existing vocabulary outside the deck remains as valuable conversation vocabulary and is not removed.
- Previews in earlier levels and recycling in later levels do not replace owning-level coverage unless explicitly recorded in the coverage manifest.
- Conversation expressions, collocations, slang, proverbs, and functional language are **additional** material. They do not count toward the 5,000 deck rows.
- Existing unit and lesson IDs stay stable. New units are added without renumbering old lessons.

### Decisions still open before implementation

- Confirm cumulative targets rather than "new words per level" (which would require 8,500 distinct entries and is not possible from a 5,000-entry deck without heavy repetition).
- Confirm the separate vocabulary-track approach and lesson batch sizes:
  - A1/A2: 20 entries per compact vocabulary lesson.
  - B1/B2: 25 entries per compact vocabulary lesson.
- Confirm the B2 workload: about 120 compact vocabulary lessons for ranks 2,001–5,000.
- Confirm CSV cleanup policy: correct typos and European Portuguese forms, and merge cards only when duplicate rows have the exact same meaning while still mapping both rows.
- Confirm audio budget: headword audio for every new entry, with example/dialogue audio limited to exercises and conversations. Estimated growth is roughly 60 MB, not counting extra example audio.

---

## 3. Current audit (before revamp)

### Lesson vocabulary in use

| Level | Current vocabulary items |
|---|---:|
| A1 | 122 |
| A2 | 144 |
| B1 | 160 |
| B2 | 136 |
| **Total** | **562** |

Most existing items are custom conversational phrases. They are not all entries from the 5,000-word deck.

### Deck utilization

| Level | Target (cumulative) | Entries in owned band | Currently covered in that band | New deck rows needed |
|---|---:|---:|---:|---:|
| A1 | 500 | 500 | ~61 | ~439 |
| A2 | 1,000 | 500 | ~29 | ~471 |
| B1 | 2,000 | 1,000 | ~18 | ~982 |
| B2 | 5,000 | 3,000 | ~15 | ~2,985 |
| **Total** | **5,000** | **5,000** | **~123** | **~4,877** |

Cumulative current coverage: approximately **61/500**, **90/1,000**, **108/2,000**, and **123/5,000**.

### Deck and CSV characteristics

- Source `.apkg`: 5,182 notes and 10,363 cards.
- Media: 7,396 files, including about 5,171 MP3s and image assets.
- Fields in source notes: `Portuguese`, `English`, `Audio`, `Ranking`.
- About 5,177 notes contain `[sound:...]` tags.
- About 2,239 notes contain HTML; most are `<br>` tags and image links.
- The APKG `Ranking` field is incomplete and unreliable; the CSV uses note order as rank.
- Clean CSV: **5,000 rows**, columns `rank,portuguese,english`.
- Unique Portuguese strings: **4,905**.
- Duplicate-form entries: about **95**; many represent different senses (`o porco` = the pig / pork).
- In ranks 1–500, about 246 entries are noun phrases with articles (`o peixe`, `a casa`); in ranks 501–1,000, about 117. Teach these as gender-bearing nouns, not as accidental multiword phrases.
- The CSV and deck contain typos, inconsistent part-of-speech tags, and European Portuguese forms that need cleanup for a Brazilian Portuguese course.

---

## 4. Cross-cutting architecture

### 4.1 Keep existing grammar content

- Keep all 70 grammar topics and 87 existing lessons.
- Keep existing grammar unit structure:
  - A1: 4 units, 15 core lessons + 4 reviews, 19 lessons.
  - A2: 4 units, 18 core lessons + 4 reviews, 22 lessons.
  - B1: 5 units, 20 core lessons + 5 reviews, 25 lessons.
  - B2: 4 units, 17 core lessons + 4 reviews, 21 lessons.
- Existing vocabulary steps remain. Any existing item that matches a deck row gets tagged in the manifest so it counts as covered.
- Review lessons keep their `kind: "review"` behavior and continue to introduce no new cards. They should recycle vocabulary from both the grammar and vocabulary tracks.

### 4.2 New `vocab` lesson kind

Add a new lesson kind, `vocab`, labeled **"Vocabulário em uso"** in the UI. It is separate from `core` and `review`.

Each vocabulary lesson contains:

1. A short context dialogue or paragraph using several target entries.
2. Compact word batches (about 5 entries per screen) with:
   - Portuguese entry with article/gender where relevant.
   - English meaning.
   - Part of speech as a structured field, not visible clutter.
   - Audio button for the headword.
3. Three to four quick practice sets (listen, match, fill/choice, type).
4. Three to five recycled entries from earlier lessons.
5. A short "use it" dialogue or production prompt.

To avoid 20–25 repetitive card screens per lesson, add a compact vocabulary batch step while keeping the existing single `vocab` step for grammar lessons. The batch step must feed the same `vocabCards` collection, audio collection, practice logic, and spaced review.

### 4.3 Vocabulary track structure

- A1: 4 vocabulary units, 22 lessons, 4 checkpoints.
- A2: 4 vocabulary units, 24 lessons, 4 checkpoints.
- B1: 8 vocabulary units, 40 lessons, 8 checkpoints.
- B2: 20 vocabulary units, 120 lessons, 20 checkpoints.

Each vocabulary unit ends with a **vocabulary checkpoint review** lesson. Checkpoints recycle the unit's words through listening, matching, fill/choice, and short dialogue tasks.

### 4.4 Conversation vocabulary and functional language

Add one **`Conversa natural`** unit per level: 4 teaching lessons + 1 review lesson. This is the home for non-deck extras and functional language.

Teaching approach for each function or expression set:

- 2–3 core chunks.
- Register note (formal / neutral / informal; Brazil-specific usage).
- Short dialogue showing the chunk in context.
- Quick choice/fill practice.
- Recycling in conversation reviews and later levels.

The functional language is a spiral: first introduced at A1/A2 in simple form, then expanded and refined at B1/B2.

### 4.5 Coverage manifest and validation

Create a generated manifest (for example `data/vocabulary/deck.json` or similar) with one record per CSV row:

- `rank` (1–5000)
- `portuguese` (cleaned)
- `english` (cleaned)
- `partOfSpeech` (structured)
- `owningLevel` (`A1`, `A2`, `B1`, or `B2`)
- `theme` / vocabulary unit
- `lessonId`
- `cardId` (or shared card ID when same-sense duplicates are merged)
- optional notes for corrections, sense distinctions, or duplicate mapping

Extend `scripts/validate-content.mjs` (or add a companion validator) to fail when:

- Any row 1–5000 is unmapped.
- A1 covers fewer than 500 entries, A2 fewer than 1,000 cumulative, B1 fewer than 2,000 cumulative, or B2 fewer than 5,000 cumulative.
- An entry is assigned to the wrong owning level.
- Displayed words still contain HTML, `[sound:...]`, or raw part-of-speech noise.
- Required fields or audio manifest entries are missing for required spoken phrases.
- A vocabulary lesson has no practice or recycling.

Also produce a per-level coverage report showing covered rows, missing rows, and duplicates.

### 4.6 CSV cleanup policy

Before importing into lessons:

- Fix obvious typos, preserving rank and sense. Examples:
  - `o bol` → `o boi`
  - `o oiho` → `o olho`
  - `o qeuijo` → `o queijo`
  - `a idela` → `a ideia`
  - `o pesoço` → `o pescoço`
  - `o figado` → `o fígado`
  - `o tuburão` → `o tubarão`
  - `availação` → `avaliação`
- Normalize European Portuguese spellings/vocabulary to Brazilian Portuguese where appropriate:
  - `direcção` → `direção`
  - `projecto` → `projeto`
  - `actividade` → `atividade`
  - `insecto` → `inseto`
- Move parenthesized markers (`(m)`, `(f)`, `(adj)`, `(v)`, etc.) into structured fields and display gender/articles cleanly.
- Keep all 5,000 rows.
- For duplicate Portuguese forms:
  - Different meanings: keep separate sense cards (for example `o porco` = the pig vs pork).
  - Same meaning repeated: merge into one card if pedagogically redundant, but map both CSV rows to that card so both count as covered.
- Record every cleanup change so it can be reviewed.
- Do not silently teach an incorrect form just because it is in the deck.

### 4.7 Audio

- Existing course: 1,206 spoken phrases, about 15.4 MB.
- Generate headword audio for every new vocabulary entry.
- Limit example/dialogue audio to items used in exercises and conversation lessons to control repository size.
- Estimated new headword audio: roughly 60 MB for about 4,877 clips, based on current clip sizes.
- Update `scripts/collect-phrases.mjs`, `lib/audio-manifest.json`, and the audio generation pipeline so batch vocabulary steps are included.
- Audio generation requires network access through the existing Edge TTS setup.

### 4.8 Progress and UI compatibility

- Existing lesson IDs and progress stay valid.
- Add new vocabulary units after existing units within each level; do not renumber existing lessons.
- Add a clear separate "Vocabulário" section/track on level pages, or clearly grouped units, so the grammar path remains readable.
- Show vocabulary coverage progress per level if practical (for example, "342 / 500 palavras").
- Verify lesson unlocking, next-lesson links, review scheduling, end screens, and level totals with the new lesson kind.

---

## 5. Level-by-level plan

### Summary

| Level | Target (cumulative) | New deck rows | Vocabulary track | Checkpoints | Conversation unit | Estimated level total |
|---|---:|---:|---|---:|---:|---:|
| A1 | 500 | ~439 | 4 units, 22 lessons @ 20 entries | 4 | 5 lessons | ~50 lessons |
| A2 | 1,000 | ~471 | 4 units, 24 lessons @ 20 entries | 4 | 5 lessons | ~55 lessons |
| B1 | 2,000 | ~982 | 8 units, 40 lessons @ 25 entries | 8 | 5 lessons | ~78 lessons |
| B2 | 5,000 | ~2,985 | 20 units, 120 lessons @ 25 entries | 20 | 5 lessons | ~166 lessons |
| **Total** | **5,000** | **~4,877** | **206 lessons** | **36** | **20 lessons** | **~349 lessons** |

Of these, about 262 lessons are new on top of the 87 existing lessons.

### A1 — cover 500 cumulative entries

**Gap:** about 439 new deck entries.

**Grammar path:** unchanged — 4 units, 15 topics, 15 core lessons + 4 reviews (19 lessons).

**Vocabulary track:** 4 units, 22 lessons, 4 checkpoints.

| Unit | Theme | Focus |
|---|---|---|
| A1-V1 | Pessoas e corpo | People, family, body, basic descriptions |
| A1-V2 | Bichos, comida e casa | Animals, food and drink, kitchen/table, home |
| A1-V3 | Rotina, cidade e lugares | Everyday verbs, time/frequency, places, transport, shopping, quantities |
| A1-V4 | Palavras que ligam | Articles, prepositions, pronouns, question words, connectors, basic adverbs |

Lesson load: 20 entries per lesson. A1-V4 covers 86 entries across its 4 lessons: the 80 thematic entries plus the six A1-owned connector/adverb ranks (`51 depois`, `57 mas`, `65 muito`, `90 porque`, `94 então`, `105 agora`), absorbed into A1-V4 by decision on 2026-12-30 rather than adding another lesson. Vocabulary units align with existing A1 grammar units and recycle their grammar in examples.

**Conversation unit — `Conversa natural A1`:**

- Everyday expressions: `Pois é`, `Pode deixar`, `Que legal!`
- Reactions: `Sério?`, `Que absurdo!`
- Fillers in simple use: `tipo`, `então`, `assim`
- Opinions: `Na minha opinião...`, `Acho que...`
- Agreement: `Concordo, exatamente!`
- Uncertainty: `Não tenho certeza, talvez...`
- Clarification: `O que você quer dizer?`
- Cause/effect: `Por isso`
- Storytelling: `De repente`, `Depois`, `No final...`
- Simple hypothetical exposure: `E se...?`

**Exit criteria:**

- 500/500 cumulative entries mapped.
- Every new entry has audio and at least one practice exposure.
- Conversation unit introduces no untaught grammar beyond A1-level structures.

### A2 — cover 1,000 cumulative entries

> **Implemented 2026-12-30:** see `A2-plan.md` and `data/vocabulary/a2-plan.json`. Final shape: 6/7/4/7 teaching lessons (124/145/84/143 rows), a seventh A2-V2 lesson “Cultura, mídia e lazer”, A2-V3 refocused as “Compras, comida e quantidades”, and 4 existing A2 grammar cards tagged (496 new rows).

**Gap:** about 471 new deck entries.

**Grammar path:** unchanged — 4 units, 18 topics, 18 core lessons + 4 reviews (22 lessons).

**Vocabulary track:** 4 units, 24 lessons, 4 checkpoints.

| Unit | Theme | Focus |
|---|---|---|
| A2-V1 | Trabalho, estudo e profissões | Jobs, study, workplace basics |
| A2-V2 | Casa, cidade e serviços | Home, city, services, directions |
| A2-V3 | Compras, comida e restaurante | Shopping, food, restaurant, payment |
| A2-V4 | Saúde, viagem e relações | Health/body, travel/transport, emotions, family and relationships |

Lesson load: 20 entries per lesson.

**Conversation unit — `Conversa natural A2`:**

- Verb constructions: `dar certo`, `ficar sabendo`, `ter vontade de`
- Collocations: `tomar banho`, `prestar atenção`, `perder tempo`
- Reactions: `Nem acredito!`
- Fillers: `na verdade`; recycle `tipo`, `então`, `assim`
- Informal expressions and introduction to Brazilian slang with register notes
- Disagreement: `Não concordo muito...`
- Clarification and explanation: `O que você quer dizer?`, `Ou seja`, `quer dizer que...`
- Comparison: `Por outro lado`, `enquanto isso...`
- Cause and effect: `Por isso`, `portanto`, `devido a...`
- Storytelling: `De repente`, `depois disso`, `no final...`
- Hypotheticals: `E se...?`

**Exit criteria:**

- 1,000/1,000 cumulative entries mapped.
- All A2-band entries introduced in A2 lessons.

### B1 — cover 2,000 cumulative entries

> **Implemented 2026-12-30:** see `B1-plan.md` and `data/vocabulary/b1-plan.json`. Final shape: 40 teaching lessons across 8 units (5/5/5/6/5/5/5/4 split; 130/125/134/135/125/125/112/114 rows), 8 checkpoints, 0 existing grammar cards matched, all 1,000 rows new, plus `Conversa natural B1` (4 teaching + 1 review). Unit adjustments: V2 adds esporte, V3 adds materiais, V4 gains two time lessons, V8 has four teaching lessons.

**Gap:** about 982 new deck entries.

**Grammar path:** unchanged — 5 units, 20 topics, 20 core lessons + 5 reviews (25 lessons).

**Vocabulary track:** 8 units, 40 lessons, 8 checkpoints (5 lessons per unit).

| Unit | Theme | Focus |
|---|---|---|
| B1-V1 | Trabalho, dinheiro e sociedade | Work, money, institutions, social life |
| B1-V2 | Educação, cultura e mídia | Education, arts, media, communication |
| B1-V3 | Saúde, ciência e tecnologia | Health, science, technology |
| B1-V4 | Cidade, viagem e meio ambiente | City life, travel, nature, environment |
| B1-V5 | Relações, emoções e caráter | Relationships, feelings, personality |
| B1-V6 | Verbos de ação, mudança e avaliação | High-frequency verbs of action, change, evaluation |
| B1-V7 | Adjetivos e advérbios de nuance | Abstract adjectives, adverbs, degree, stance |
| B1-V8 | Conectores, opinião e discurso | Connectors, opinion, argument, discourse |

Lesson load: 25 entries per lesson.

**Conversation unit — `Conversa natural B1`:**

- Common idiomatic expressions and proverbs
- Brazilian slang with clear register and context labels
- Expanded verb constructions and collocations
- Extended functional language:
  - Hypotheticals: `caso...`, `imagine que...`
  - Detailed storytelling: `de repente`, `depois disso`, `no final...`
  - Explanation: `ou seja`, `quer dizer que...`
  - Comparison: `por outro lado`, `enquanto isso...`
  - Cause/effect: `por isso`, `portanto`, `devido a...`
  - Softened disagreement and qualified opinions
  - Clarification and checking understanding
- Recycles A1/A2 conversation units.

**Exit criteria:**

- 2,000/2,000 cumulative entries mapped.
- B1 vocabulary recycles B1 grammar (subjunctive, conditionals, connectors, reported speech) in examples and practice.

### B2 — cover all 5,000 cumulative entries

**Gap:** about 2,985 new deck entries — the largest lift by far.

**Grammar path:** unchanged — 4 units, 17 topics, 17 core lessons + 4 reviews (21 lessons).

**Vocabulary track:** 20 units, 120 lessons, 20 checkpoints, split into two sub-tracks:

- **B2 Vocabulário I — ranks 2,001–3,500:** 10 units × 6 lessons = 60 lessons.
- **B2 Vocabulário II — ranks 3,501–5,000:** 10 units × 6 lessons = 60 lessons.

Lesson load: 25 entries per lesson.

**Theme map (20 units):**

| # | Unit theme | # | Unit theme |
|---|---|---|---|
| 1 | Trabalho e economia | 11 | Relações, emoções e caráter |
| 2 | Negócios, comércio e finanças | 12 | Verbos avançados de mudança e ação |
| 3 | Política, direito e cidadania | 13 | Verbos de comunicação e influência |
| 4 | Administração, justiça e direitos | 14 | Adjetivos avaliativos e nuances |
| 5 | Ciência e tecnologia | 15 | Advérbios, grau e intensidade |
| 6 | Saúde e medicina | 16 | Palavras abstratas e argumentação |
| 7 | Cultura, artes e literatura | 17 | Língua formal, acadêmica e profissional |
| 8 | História, religião e sociedade | 18 | Expressões idiomáticas e registro |
| 9 | Educação, pesquisa e conhecimento | 19 | Cotidiano, objetos e situações específicas |
| 10 | Cidade, ambiente e geografia | 20 | Sociedade, meio ambiente e atualidades |

Themes are indicative and may be adjusted to fit the actual cleaned ranks while preserving one owning unit per row.

**Conversation unit — `Conversa natural B2`:**

- Wider range of idioms and proverbs, including when they sound natural vs overly literary
- Brazilian slang and informal speech with register-switching practice
- Advanced verb–preposition and adjective–preposition collocations
- Functional language at nuance level:
  - Debate and qualified opinions
  - Disagreement and polite pushback
  - Hypotheticals, including past counterfactuals
  - Extended storytelling and retelling
  - Hedging, softening, persuasion
  - Cause/effect, comparison, and discourse organisation
  - Checking and repairing understanding in conversation
- Produces longer connected speech and recycles the whole A1–B2 conversation thread.

**Exit criteria:**

- All 5,000/5,000 CSV rows mapped and validated.
- Every new entry has audio and enters spaced review.
- A final mixed review samples all rank bands and conversation functions.

---

## 6. Implementation workflow

Work level by level; do not start the next level until the current one is approved.

### Phase 0 — Foundation (before A1 content)

- [x] Finalize cleaned 5,000-row dataset and correction log. (`data/vocabulary/deck.json`, `cleanup-log.json`, `scripts/build-deck.mjs`)
- [x] Build coverage manifest skeleton with 5,000 rows and owning levels. (`scripts/sync-coverage.mjs` → `coverage.json`, `coverage-report.md`, `status.json`)
- [x] Add `kind: "vocab"` support to `LessonMeta` and UI. (plus `kind: "checkpoint"` and `track`-aware level/unit/lesson cards)
- [x] Design and implement compact vocabulary batch step (or approve fallback single-step design). (`vocabBatch` step + `VocabBatchView`)
- [x] Update `vocab.ts`, audio collection, review scheduling, unlock/next-lesson logic if needed. (plus silent `context` step for vocabulary lesson openings)
- [x] Extend content validator with coverage checks. (deck contract, ownership, rank matching, cumulative targets for completed levels)
- [x] Add A1 first vocabulary unit as a pilot and review before scaling. (A1-V1 "Pessoas e corpo" reviewed; A1-V1–V4 and Conversa natural A1 are now complete)

### Per-level loop

For each level (A1 → A2 → B1 → B2):

1. Assign every deck row in the level's band to a theme, lesson, and card.
2. Author vocabulary lessons, checkpoints, and conversation unit.
3. Generate or apply cleaned examples/translations and audio.
4. Add vocabulary tags/manifest links for existing grammar-lesson words that match deck rows.
5. Run content validation and coverage report.
6. Run `npm run validate`, `npm run typecheck`, `npm run lint`, and `npm run build`.
7. Review counts, audio links, and UI manually.
8. Update README/counts and regenerate any docs.
9. Commit and push the level to `origin main`.
10. Record completion in the progress log below.

### Definition of done for a level

- Cumulative coverage target met and validator passes.
- No unmapped or orphaned deck rows.
- No HTML, audio tags, or raw POS tags in learner-facing fields.
- Audio available for every new headword and required spoken exercise.
- Vocabulary checkpoints and conversation review present.
- Existing lessons and progress remain intact.
- Typecheck, lint, validation, and production build pass.
- Changes committed and pushed.

---

## 7. Progress log

| Date | Level / phase | Status | Notes |
|---|---|---|---|
| 2026-12-30 | Plan | Complete | `Project-revamp.md` created; awaiting approval to start Phase 0 / A1 |
| 2026-12-30 | Phase 0 — Foundation | Complete | Cleaned 5,000-row deck + cleanup log; vocabulary/checkpoint kinds + track-aware UI; `context` and `vocabBatch` steps; coverage validator + report; 54 existing A1 vocab cards mapped to deck ranks |
| 2026-12-30 | A1 revamp | Complete | 50 lessons across 9 units: 19 grammar (15 core + 4 reviews), 26 vocabulary (22 lessons + 4 checkpoints), 5 Conversa natural (4 teaching + 1 review). A1 band 500/500 mapped: A1-V1 120, A1-V2 120, A1-V3 120, A1-V4 86 (including the six absorbed connector ranks), plus 54 existing A1 grammar vocab cards. Audio, validation, typecheck, lint, build, and browser QA pass. |
| 2026-12-30 | A2 planning | Draft ready | `A2-plan.md` + `data/vocabulary/a2-plan.json`: 500 A2 rows assigned (496 new vocabulary rows across 24 teaching lessons + 4 checkpoints, plus 4 existing grammar cards); 6/7/4/7 lesson split; cleanup list, conversation unit, audio estimate, and open decisions documented. Awaiting approval. |
| 2026-12-30 | A2 revamp | Complete | 55 lessons across 9 units: 22 grammar (18 core + 4 reviews), 28 vocabulary (24 lessons + 4 checkpoints), 5 Conversa natural (4 teaching + 1 review). A2 band 500/500 mapped: A2-V1 124, A2-V2 145, A2-V3 84, A2-V4 143 (496 new vocabulary rows), plus 4 existing A2 grammar vocab cards. Audio (558 new clips), validation, typecheck, lint, build, and page QA pass. |
| 2026-12-30 | B1 planning | Draft ready | `B1-plan.md` + `data/vocabulary/b1-plan.json`: 1,000 B1 rows assigned exactly once across 8 units, 40 teaching lessons, 8 checkpoints (no existing grammar cards; all rows new); 5/5/5/6/5/5/5/4 lesson split; cleanup table, conversation unit, audio estimate, and open decisions documented. Awaiting approval. |
| 2026-12-30 | B1 revamp | Complete | 78 lessons across 14 units: 25 grammar (20 core + 5 reviews), 48 vocabulary (40 lessons + 8 checkpoints), 5 Conversa natural (4 teaching + 1 review). B1 band 1000/1000 mapped: B1-V1 130, B1-V2 125, B1-V3 134, B1-V4 135, B1-V5 125, B1-V6 125, B1-V7 112, B1-V8 114 (1,000 new vocabulary rows; `a ocasião` 1301+1346 shared card). Audio (1,059 new clips), validation, typecheck, lint, build, and page QA pass; 105 B1 cleanup overrides applied. |
| | B2 revamp | Not started | |

### A1 full-level verification (2026-12-30)

- `npm run validate` passes: 118 lessons, 1,902 steps, 1,688 spoken phrases (manifest 1,688); deck coverage mapped 500/5000 (A1 500/500). Validator now also enforces conversation-unit shape (4 teaching + 1 review, at least 3 practice steps, no deck cards).
- `npm run coverage`: A1 band 500/500 and cumulative 500/500, marked complete via `data/vocabulary/status.json` (`"completedLevels": ["A1"]`).
- `npm run typecheck`, `npm run lint`, and `npm run build` pass.
- Audio: 235 new clips generated for A1-V3, A1-V4, and Conversa natural A1; all 1,688 spoken phrases have manifest entries and MP3 files.
- Manual browser check: A1 level page shows three tracks (Gramática em conversa, Vocabulário em uso with all four units, Conversa natural with Conversa natural A1); V3, V4, and Conversa natural unit pages list all lessons; A1-V4 lesson 1, A1-V4 checkpoint, and Conversa natural lesson 1 (context → vocab chunk with two audio buttons) load without console errors.
- A1-V3 "Rotina, cidade e lugares": 6 vocabulary lessons + checkpoint (120 rows). A1-V4 "Palavras que ligam": 4 vocabulary lessons + checkpoint (86 rows; `a causa` ranks 343 and 349 merged onto one card, all other rows one card each). Conversa natural A1: 5 lessons (4 teaching + 1 review).
- Duplicate-form handling retained from earlier A1-V2: `o porco` (pig, rank 16) vs. `o porco` (pork, rank 425) and `a galinha` (hen, rank 23) vs. `a galinha` (chicken meat, rank 433) are separate sense cards.

### A2 full-level verification (2026-12-30)

- `npm run validate` passes: 151 lessons, 2,230 steps, 2,246 spoken phrases (manifest 2,246); deck coverage mapped 1000/5000 (A1 500/500, A2 500/500). Eight duplicate-vocabulary warnings are intentional spiral recycling in the conversation track (A1/A2 chunks that return in B1 grammar).
- `npm run coverage`: A2 band 500/500 and cumulative 1000/1000, marked complete via `data/vocabulary/status.json` (`"completedLevels": ["A1", "A2"]`).
- `npm run typecheck`, `npm run lint`, and `npm run build` pass.
- Audio: 558 new clips generated; 2,246 total MP3s, 27.28 MB (+6.29 MB).
- Page QA: `/a2`, A2 vocabulary unit pages, `a2-conversa-natural`, and sample A2 vocabulary/conversation lessons return 200; the A2 level page shows the grammar track, `Vocabulário em uso` A2-V1–V4, and `Conversa natural A2`.
- A2-V1 “Trabalho, estudo e profissões”: 6 vocabulary lessons + checkpoint (124 rows).
- A2-V2 “Casa, cidade e serviços”: 7 vocabulary lessons + checkpoint (145 rows; includes “Cultura, mídia e lazer”).
- A2-V3 “Compras, comida e quantidades”: 4 vocabulary lessons + checkpoint (84 rows).
- A2-V4 “Saúde, viagem e relações”: 7 vocabulary lessons + checkpoint (143 rows).
- Cleanup applied in `scripts/build-deck.mjs`: A2 typo, gender, article, meaning, and POS fixes recorded in `data/vocabulary/cleanup-log.json` (e.g. `a resposta`, `o princípio`, `o espírito`, `a televisão`, `as calças`, `no entanto`, `cerca de`, `em torno de`, `vento` = wind, `filho` = son).
- Existing A2 grammar cards tagged: `menor` (564) in `na-rua-compras-3-2`; `ninguém` (648), `algo` (661), and `alguém` (675) in `necessidades-opinioes-4-2`.

---

### B1 full-level verification (2026-12-30)

- `npm run validate` passes: 204 lessons, 2,819 steps, 3,305 spoken phrases (manifest 3,305); deck coverage mapped 2000/5000 (A1 500/500, A2 500/500, B1 1000/1000). Ten duplicate-vocabulary warnings are intentional spiral recycling in the conversation/grammar tracks (the eight previous A1/A2→B1 grammar warnings plus `mesmo assim` and `deixa pra lá` returning in B2 grammar/conversation).
- `npm run coverage`: B1 band 1000/1000 cumulative 2000/2000, marked complete via `data/vocabulary/status.json` (`"currentLevel": "B1"`, `"completedLevels": ["A1", "A2", "B1"]`).
- `npm run typecheck`, `npm run lint`, and `npm run build` pass.
- Audio: 1,059 new clips generated (2,246 → 3,305 MP3s); 39.08 MB total (+11.80 MB).
- Page QA: `/b1`, B1 vocabulary unit pages, `b1-conversa-natural`, and sample B1 vocabulary/checkpoint/conversation lesson routes return 200; `/b1` shows the grammar track, `Vocabulário em uso` B1-V1–V8, and `Conversa natural B1`.
- B1 vocabulary track: V1 130 rows (5 lessons), V2 125 (5), V3 134 (5), V4 135 (6), V5 125 (5), V6 125 (5), V7 112 (5), V8 114 (4), plus 8 checkpoints. `b1-v3-5-materiais-medidas-e-objetos` includes `plástico` (1701, adjective) as a separate POS card from 1169 (noun); `a ocasião` (1301 + 1346) is one shared card in `b1-v5-4-convivencia-e-relacoes-sociais`. Conversa natural B1: 5 lessons (4 teaching + review).
- Cleanup applied in `scripts/build-deck.mjs`: 105 B1-band `RANK_OVERRIDES` covering typos, Brazilian forms, gender/gloss fixes, and POS completion for all 85 previously empty B1 rows (e.g. `científico`, `específico`, `a exceção`, `a equipe`, `o esporte`, `o gol`, `cotidiano`, `as férias`, `o diário`, `o/a policial`, `janeiro`–`dezembro` lowercase). The optional bulk article normalization for all B1 nouns was not applied; cleaned card forms follow the plan table and deck.
- Existing B1 grammar cards tagged: none (0 B1-band rows matched); the five B1 grammar units remain untouched.

---

## 8. Open questions / decisions to confirm

1. **Cumulative targets:** A1 500 → A2 1,000 → B1 2,000 → B2 5,000 cumulative. Confirm.
2. **Track layout:** separate `Vocabulário em uso` track with 4/4/8/20 units, plus one `Conversa natural` unit per level. Confirm.
3. **Batch sizes:** 20 entries per A1/A2 vocabulary lesson and 25 per B1/B2 lesson. Confirm, or choose a different load (for example 25 everywhere or 30 for B2).
4. **B2 pace:** about 120 compact vocabulary lessons plus 20 checkpoints for ranks 2,001–5,000. Confirm this is the desired depth.
5. **CSV cleanup:** permission to correct typos and European Portuguese forms, and merge only exact same-sense duplicate rows while still mapping all 5,000 rows.
6. **Audio scope:** headword audio for all new entries, with example audio limited to exercises and conversations. Confirm the roughly 60 MB estimated growth is acceptable.
