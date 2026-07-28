# Design: Bring cfa-ethics-site to feature parity with cfa-quant-site

## Background

`cfa-ethics-site` shipped its v1 scaffold (2026-07-25) before `cfa-quant-site` grew a series of
enhancements (2026-07-26/27): detailed Chinese question explanations, a cross-topic wrong-book,
Ebbinghaus spaced-repetition flashcard review, knowledge-point question-count badges, collapsible
topic-page sections, and richer per-topic content (analogies, cross-topic connections). This spec
ports all of those to the Ethics site so both sites offer the same study experience.

User confirmed full parity is in scope (not a subset).

## Gap inventory (source of truth: `/Users/liushiming/cfa-quant-site` as of its `main`)

1. **`explanation_zh` is empty for all 148 imported questions.** Quant site's `explanation_zh`
   fields start with a `【知识点】<term list>。` tag (used later by knowledge-points.js) followed by
   a worked Chinese explanation, often noting why distractor choices are wrong. Ethics's
   `explanation_en` (from the source docx Solution blocks) already contains the graded reasoning —
   this is a translate-and-deepen task, not a from-scratch derivation.
2. **No wrong-book** (`wrong-book.html` / `js/wrong-book.js`) — cross-topic view of currently-wrong
   questions, sorted by miss count, reusing `renderQuiz`.
3. **No Ebbinghaus review** (`review.html` / `js/review.js` + scheduling functions in `progress.js`)
   — spaced-repetition due-queue for flashcards across all topics, fixed interval schedule
   `[1, 2, 4, 7, 15, 30]` days, 7 successful reviews to graduate (`mastered: true`).
4. **No `js/topic-loader.js`** — the shared `fetch` + `new Function` module loader that
   wrong-book/review use to read each topic's plain-`window`-global `meta.js`/`questions.js` files
   without a bundler.
5. **No knowledge-point badges** — `js/knowledge-points.js` (pure, generic — parses the
   `【知识点】` tag and word-boundary-matches it against a topic's concept/vocabulary term) plus the
   `topic-page.js` wiring that renders "N 道题" next to each concept/vocabulary term, and "已做 N
   次" / "已错 N 次" badges plus a "只看错题" filter on each quiz question.
6. **No collapsible topic-page sections / jump-nav / prev-next topic switcher.** Quant's
   `topic-page.js` wraps each section in a `<details class="card">` (all closed by default except
   "本质"), adds a top jump-nav that opens the target section, and a prev/next topic switcher.
   Ethics's `topic-page.js` renders plain always-open `<div class="card">` blocks with no jump-nav
   or switcher.
7. **No `analogies_zh[]` / `connections[]` content.** Quant's `meta.js` files (for topics where it
   adds value) include a "理解捷径" (analogy) block and a "知识点联系" (cross-topic connection)
   block; `topic-page.js` renders both when present. Ethics's `meta.js` files have neither field.
8. **`css/style.css` is missing the rules** `topic-page.js`'s new markup depends on: `.count-badge`,
   `<details>/<summary>` collapsible styling, `.jump-nav`, `.connection-item`, `.topic-switcher`,
   `.quiz-wrong-badge`, `.quiz-filter-toggle`, `.flashcard-hint`. (Quant's stylesheet is a strict
   superset of Ethics's today — confirmed by diff — so these can be copied over verbatim.)

## Non-goals

- No TVM-style calculators (doesn't apply to Ethics).
- No KaTeX / formula rendering (Ethics has no formulas).
- Not touching the one-time import script (`scripts/import-ethics-questions.js`) or re-running the
  docx import — the 148 questions' `stem_en` / `choices_en` / `answer` / `explanation_en` / `los`
  fields are already correct and untouched by this work.

## Architecture

Same zero-dependency static HTML/CSS/JS architecture as both sites already share. No new
dependencies. `js/progress.js` gains additive, backward-compatible fields (`stage`/`dueAt` on a
flashcard's saved record) — old saved progress with only `{mastered}` continues to parse (mirrors
how the Quant site's Ebbinghaus feature was added without a migration).

## Content plan for items 1 and 7 (the two content-writing gaps)

Per topic (10 topics, 148 questions total):

- For every question in that topic's `questions.js`, write `explanation_zh` as
  `【知识点】<comma-or-顿号-separated term(s) from that topic's own concepts[]/vocabulary[] list>。
  <Chinese explanation grounded in explanation_en, stem, and the correct answer, briefly noting why
  the wrong choices are wrong when explanation_en supports it>`. The tagged term(s) must be
  substrings that word-boundary-match an existing `term_en` in that topic's `concepts`/`vocabulary`
  arrays (this is what makes the future "N 道题" badge line up) — if a question's tested concept
  isn't yet in that topic's `concepts`/`vocabulary` list, add a minimal entry for it (same rule
  quant-site's knowledge-point-completeness pass followed).
- Add `analogies_zh: [{title_zh, content_zh}]` to `meta.js` where a everyday-life analogy
  meaningfully aids recall (Ethics concepts are rule-based, so this list may legitimately be short
  or empty for some topics — no filler).
- Add `connections: [{topic_id, note_zh}]` to `meta.js` linking to other Ethics/GIPS topics where a
  real conceptual relationship exists (e.g., Standard III duties-to-clients ↔ Standard V investment
  analysis; GIPS ↔ Standard III fair dealing). `topic_id` must be a real id from `js/nav-data.js`.

## Testing

- `tests/knowledge-points.test.js` — port verbatim from quant-site (module is topic-agnostic).
- `tests/progress.test.js` — add cases for `getFlashcardSchedule`, `isFlashcardDue`,
  `reviewFlashcard` (graduation after 7 successes), `getIncorrectCount`, `getAttemptCount`,
  `isCurrentlyWrong`, mirroring quant-site's coverage.
- Manual check: open `index.html`, a topic page, `wrong-book.html`, `review.html` in a static
  server and click through once each.

## Execution approach

Same as every prior feature on both sites: a disposable git worktree, subagent-driven-development,
merge to local `main` only after `node --test` is green, push to `origin/main` confirmed with the
user (this repo has not yet established the quant-site's standing "just push" precedent).
