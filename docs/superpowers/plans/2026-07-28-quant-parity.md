# CFA Ethics Site — Quant-Parity Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development to
> implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking. Task 1-4 are
> code ports with an exact, working reference implementation in `/Users/liushiming/cfa-quant-site`
> — read the referenced quant file before writing the ethics one, adapt names/copy only (no
> redesign). Task 5 is a content-writing task, independent per topic — safe to parallelize across
> 10 sub-agents, one per topic.

**Goal:** see `docs/superpowers/specs/2026-07-28-quant-parity-design.md` for the full gap inventory
and rationale. This plan sequences the port.

**Global constraints**
- Zero new dependencies, no build step, no TVM/KaTeX-style additions (out of scope for Ethics).
- `js/progress.js` changes must be additive/backward-compatible with existing saved
  `cfa-ethics-progress` localStorage data.
- Do not touch `scripts/import-ethics-questions.js` or re-run the docx import.
- Do not modify `stem_en` / `choices_en` / `answer` / `explanation_en` / `los` on any question —
  only add/fill `explanation_zh`.

---

### Task 1: Port scheduling + stats functions into `js/progress.js`

**Reference:** `/Users/liushiming/cfa-quant-site/js/progress.js` (full file — everything below
`isFlashcardMastered` plus `getIncorrectCount`/`getAttemptCount`/`isCurrentlyWrong` after
`recordAttempt`/`computeAccuracy`).

**Files:** Modify `js/progress.js`; test `tests/progress.test.js`.

- [ ] Add verbatim: `EBBINGHAUS_INTERVALS_DAYS`, `getFlashcardSchedule`, `isFlashcardDue`,
      `reviewFlashcard` (uses the `DAY_MS` constant, insert after `isFlashcardMastered`).
- [ ] Add verbatim: `getIncorrectCount`, `getAttemptCount`, `isCurrentlyWrong` (insert after
      `computeAccuracy`; ethics's `computeAccuracy` is otherwise identical to quant's).
- [ ] Port quant's `tests/progress.test.js` Ebbinghaus/stats test cases (swap any `tvm-fc-0`-style
      fixture ids for an ethics-flavored id, e.g. `ethics-trust-fc-0` — the id string is opaque to
      the functions under test, so this is cosmetic).
- [ ] `node --test tests/progress.test.js` green.

### Task 2: `js/topic-loader.js` and `js/knowledge-points.js` (new, generic, verbatim)

**Reference:** `/Users/liushiming/cfa-quant-site/js/topic-loader.js`,
`/Users/liushiming/cfa-quant-site/js/knowledge-points.js`,
`/Users/liushiming/cfa-quant-site/tests/knowledge-points.test.js`.

**Files:** New `js/topic-loader.js`, new `js/knowledge-points.js`, new
`tests/knowledge-points.test.js`.

- [ ] Copy both modules verbatim — neither references quant-specific content, both are pure/topic-
      agnostic.
- [ ] Copy the test file verbatim.
- [ ] `node --test tests/knowledge-points.test.js` green.

### Task 3: Wrong-book and Ebbinghaus review pages

**Reference:** `/Users/liushiming/cfa-quant-site/js/wrong-book.js`,
`/Users/liushiming/cfa-quant-site/wrong-book.html`, `/Users/liushiming/cfa-quant-site/js/review.js`,
`/Users/liushiming/cfa-quant-site/review.html`.

**Files:** New `js/wrong-book.js`, `wrong-book.html`, `js/review.js`, `review.html`. Modify
`index.html` to add nav links (`错题本`, `今日复习` — no TVM-calculator link since Ethics has none).

- [ ] Port `wrong-book.js`/`.html` verbatim except the header title/back-link text
      (`CFA L1 数量方法` → `CFA L1 职业道德`).
- [ ] Port `review.js`/`.html` the same way. `review.js` reads `meta.flashcards` via
      `loadTopicModule` — confirm each ethics topic's `meta.js` already exposes `flashcards[]` with
      `front_en`/`back_zh` (it does, from the v1 scaffold).
- [ ] Update `index.html`'s inline nav script to add
      `<p><a href="wrong-book.html">错题本</a> · <a href="review.html">今日复习</a></p>`.
- [ ] Manual check: serve the site, open `wrong-book.html` and `review.html` with empty progress
      (should show the "no wrong questions yet" / "nothing due" empty states), answer a question
      wrong on a topic page, confirm it now appears in the wrong-book.

### Task 4: `quiz.js` badges/filter and `topic-page.js` collapsible/badges/analogies/connections

**Reference:** `/Users/liushiming/cfa-quant-site/js/quiz.js`,
`/Users/liushiming/cfa-quant-site/js/topic-page.js`,
`/Users/liushiming/cfa-quant-site/css/style.css`.

**Files:** Modify `js/quiz.js`, `js/topic-page.js`; overwrite `css/style.css` with quant's version
(confirmed strict superset of ethics's current stylesheet by diff — includes unused
`.calculator-form` rules, harmless to carry over unused).

- [ ] `quiz.js`: add the "只看错题" filter checkbox, the `已错 N 次` badge (`getIncorrectCount`) and
      `已做 N 次` badge (`getAttemptCount`) per question, matching quant's `renderQuestion`/`render`
      structure. Ethics's `quiz.js` has no `topicId`-based `idFor` differences from quant's — port
      directly.
- [ ] `topic-page.js`: rewrite to match quant's structure — `makeCollapsibleCard` (`<details
      class="card">`, only `本质` open by default), `renderConcepts`/`renderVocabulary` wired to
      `countQuestionsForTerm` from `knowledge-points.js` for the "N 道题" badge, `renderAnalogies`
      (reads `meta.analogies_zh`), `renderConnections` (reads `meta.connections`, links to
      `TOPICS` from `nav-data.js`), `renderJumpNav`, `renderTopicSwitcher` (prev/next from
      `nav-data.js` order). Ethics has no `formula`/KaTeX branch in `renderConcepts` — omit it.
- [ ] `css/style.css`: replace with quant's file.
- [ ] Manual check: open a topic page, confirm sections are collapsed/expanded as expected, jump-
      nav opens the right `<details>`, prev/next switcher works at both ends of the topic list.

### Task 5: Per-topic content — `explanation_zh`, `analogies_zh`, `connections` (10 parallel sub-agents)

**Files:** For each of the 10 topics in `js/nav-data.js` (`ethics-trust`, `code-standards-intro`,
`standard-1-professionalism`, `standard-2-integrity-markets`, `standard-3-duties-clients`,
`standard-4-duties-employers`, `standard-5-investment-analysis`, `standard-6-conflicts-interest`,
`standard-7-responsibilities`, `gips`): modify `topics/<id>/questions.js` and `topics/<id>/meta.js`.

**Do not run this task until Tasks 1-4 are merged** — Task 4's `topic-page.js` is what actually
renders `analogies_zh`/`connections`/the count badges, so content written before the renderer
exists can't be checked by loading the page (only by reading the raw file).

For each topic, one sub-agent:

- [ ] For every question in `topics/<id>/questions.js`, fill `explanation_zh` as:
      `【知识点】<term(s), 、-separated>。<Chinese explanation>` — the tagged term(s) must
      word-boundary-match an existing `term_en` in that topic's own `meta.js`
      `concepts`/`vocabulary` arrays (case/whitespace-insensitive; see
      `js/knowledge-points.js`'s `containsWholeTerm`/`normalize` for the exact matching rule this
      must satisfy). If the tested concept has no matching entry yet, add a minimal
      `concepts`/`vocabulary` entry for it first (same rule the quant-site
      knowledge-point-completeness pass used).
      Ground the Chinese explanation in the question's own `explanation_en` and `stem_en` — this is
      a translate-and-deepen task (the graded reasoning already exists in English), not a
      from-scratch derivation. Where `explanation_en` explains why a choice is right but not why
      the others are wrong, add that reasoning if it's unambiguous from the Standard being tested;
      do not invent facts not supported by the CFA Ethics curriculum.
- [ ] Add `analogies_zh: [{title_zh, content_zh}]` to `meta.js` only where a genuine, non-forced
      everyday analogy aids recall — an empty array is fine and expected for some topics.
- [ ] Add `connections: [{topic_id, note_zh}]` to `meta.js` linking to other real topic ids (from
      the list above) with a one-sentence note on the actual conceptual relationship — no
      connection is better than a forced one.
- [ ] Self-check before returning: every question's `explanation_zh` is non-empty and starts with
      `【知识点】`; every `connections[].topic_id` is a valid id from the list above; no
      `stem_en`/`choices_en`/`answer`/`explanation_en`/`los` field was changed.

### Task 6: Full test suite + manual pass

- [ ] `node --test` (whole `tests/` dir) green.
- [ ] Spot-check 2-3 topics in a browser via `scripts/serve.js`-equivalent static server: badges
      show correct counts, wrong-book/review reflect real answered questions, collapsible sections
      and jump-nav work.
- [ ] Merge worktree to local `main`. Confirm with the user before pushing to `origin/main` (no
      standing "just push" precedent yet on this repo, unlike quant-site).
