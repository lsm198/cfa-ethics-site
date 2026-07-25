# CFA L1 职业道德学习小站 Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a standalone, zero-dependency static HTML/CSS/JS site for studying CFA Level 1 Ethics and Professional Standards, with 10 knowledge-point pages (full bilingual content authored upfront, flashcards, self-test quiz), localStorage progress tracking, and a one-time semi-automated import of 148 real exam questions from the user's docx files.

**Architecture:** Plain static files served via `file://` or any static server — no build step. Mirrors `/Users/liushiming/cfa-quant-site`'s architecture exactly (separate git repo, same shared-engine pattern), minus the KaTeX/calculator pieces which don't apply to Ethics. Shared browser logic lives in ES modules under `js/` (pure logic separated from DOM glue so pure parts are unit-testable with Node's built-in test runner). Each knowledge point has a hand-authored `meta.js` (concepts/vocabulary/mnemonics/essence — content is written directly into this plan's Task 4, never touched by scripts) and a machine-generated `questions.js` (written only by the one-time import script in Task 7). A Node script (`scripts/import-ethics-questions.js`) converts the user's two docx files to text via macOS `textutil`, pairs question stems with solutions by ordinal number, classifies each into one of the 10 knowledge points by matching named Standard sub-topic phrases (with LOS-keyword and literal "Standard X(Y)" fallbacks), and writes the 10 `questions.js` files.

**Tech Stack:** Vanilla HTML/CSS/JS (ES modules, no bundler), Node.js (v24 available) only for the one-time import script and `node --test` unit tests, macOS `textutil` for docx→txt conversion.

## Global Constraints

- Zero npm dependencies, zero build tooling — every browser file must work when opened directly via `file://`.
- Palette is locked, identical to `cfa-quant-site`: background `#eef1f5`, header background `#dce3ea`, header/title text `#34506b`, body text `#2c3e50`, card border `#d7dee5`, muted label text `#5b7d9a`, correct/selected background `#d7e6f0` with border `#7fa8c9` and text `#204060`, correct-answer green `#dcead9`/`#8fbf98`/`#2f5233`, incorrect-answer red `#f5dede`/`#c98f8f`/`#602020`.
- Knowledge-point content structure is fixed and must render in this order: 本质 (essence) → 详细讲解 (concepts) → 高频词汇 (vocabulary) → 记忆口诀 (mnemonics) → 考试怎么考 (exam pattern) → 翻卡片 → 练习题.
- No KaTeX, no formula rendering, no calculator — Ethics has no formulas. `concepts` entries have no `formula` field.
- The 10 knowledge point ids/order (from design spec): `ethics-trust`, `code-standards-intro`, `standard-1-professionalism`, `standard-2-integrity-markets`, `standard-3-duties-clients`, `standard-4-duties-employers`, `standard-5-investment-analysis`, `standard-6-conflicts-interest`, `standard-7-responsibilities`, `gips`.
- Question stems/choices/explanations stay in English (original CFA wording); a short `explanation_zh` is added for quick understanding (left as `""` from the import — filling it in is out of scope for this plan). Knowledge-point explanations are Chinese-first with English terms annotated, and unlike the Quant site's v1, all `meta.js` content is written now, not left empty.
- `questions.js` files are machine-generated and must never be hand-edited — the import script fully regenerates them.
- Source docx files (read-only, never modified): `/Users/liushiming/Downloads/1000题和答案_Word版/CFA L11000题.docx` and `/Users/liushiming/Downloads/1000题和答案_Word版/职业道德.docx`.
- `localStorage` key is `cfa-ethics-progress` (distinct from the Quant site's `cfa-quant-progress`, so the two sites' browser storage never collides).
- Project root: `/Users/liushiming/cfa-ethics-site` (already a git repo with the design spec committed at `docs/superpowers/specs/2026-07-25-cfa-ethics-site-design.md`).

---

### Task 1: Project scaffold — nav data, palette CSS, homepage

**Files:**
- Create: `js/nav-data.js`
- Create: `css/style.css`
- Create: `index.html`

**Interfaces:**
- Produces: `js/nav-data.js` exports `export const TOPICS = [{ id, title_zh, title_en }, ...]` (10 entries, in the fixed order from Global Constraints) — every later task that renders navigation or looks up a topic's title imports this.
- Produces: `css/style.css` class names used by later tasks: `.page`, `.site-header`, `.topic-nav`, `.card`, `.section-label`, `.flashcard`, `.flashcard-controls`, `.quiz-question`, `.quiz-choice`, `.quiz-choice.correct`, `.quiz-choice.incorrect`, `.quiz-explanation`, `.quiz-accuracy`, `.storage-banner`.

- [ ] **Step 1: Create `js/nav-data.js`**

```js
export const TOPICS = [
  { id: "ethics-trust", title_zh: "职业道德与信任", title_en: "Ethics and Trust in the Investment Profession" },
  { id: "code-standards-intro", title_zh: "道德准则与职业行为准则总览", title_en: "Code of Ethics and Standards of Professional Conduct" },
  { id: "standard-1-professionalism", title_zh: "准则I 职业操守", title_en: "Standard I: Professionalism" },
  { id: "standard-2-integrity-markets", title_zh: "准则II 市场诚信", title_en: "Standard II: Integrity of Capital Markets" },
  { id: "standard-3-duties-clients", title_zh: "准则III 对客户的责任", title_en: "Standard III: Duties to Clients" },
  { id: "standard-4-duties-employers", title_zh: "准则IV 对雇主的责任", title_en: "Standard IV: Duties to Employers" },
  { id: "standard-5-investment-analysis", title_zh: "准则V 投资分析、建议与行动", title_en: "Standard V: Investment Analysis, Recommendations, and Actions" },
  { id: "standard-6-conflicts-interest", title_zh: "准则VI 利益冲突", title_en: "Standard VI: Conflicts of Interest" },
  { id: "standard-7-responsibilities", title_zh: "准则VII 作为CFA会员/考生的责任", title_en: "Standard VII: Responsibilities as a CFA Member or Candidate" },
  { id: "gips", title_zh: "GIPS全球投资业绩标准", title_en: "Global Investment Performance Standards (GIPS)" },
];
```

- [ ] **Step 2: Create `css/style.css`**

Copy `/Users/liushiming/cfa-quant-site/css/style.css` verbatim (same palette, same class names) — the file has no Quant-specific content, it's pure shared visual styling:

```bash
cp /Users/liushiming/cfa-quant-site/css/style.css /Users/liushiming/cfa-ethics-site/css/style.css
```

- [ ] **Step 3: Create `index.html`**

```html
<!DOCTYPE html>
<html lang="zh">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>CFA L1 职业道德</title>
  <link rel="stylesheet" href="css/style.css" />
</head>
<body>
  <div class="site-header">CFA L1 · 职业道德</div>
  <div class="page">
    <p id="storage-tools"></p>
    <ul class="topic-nav" id="topic-nav"></ul>
  </div>
  <script type="module">
    import { TOPICS } from "./js/nav-data.js";
    import { renderBackupControls } from "./js/app.js";

    const nav = document.getElementById("topic-nav");
    for (const topic of TOPICS) {
      const li = document.createElement("li");
      const a = document.createElement("a");
      a.href = `topics/${topic.id}/index.html`;
      a.textContent = `${topic.title_zh} (${topic.title_en})`;
      li.appendChild(a);
      nav.appendChild(li);
    }

    renderBackupControls(document.getElementById("storage-tools"));
  </script>
</body>
</html>
```

Note: this references `./js/app.js`, which doesn't exist until Task 3 — expected, this task only needs to scaffold the nav data and CSS; Step 4 below verifies what's possible before Task 3 lands.

- [ ] **Step 4: Manually verify in a browser**

Run: `mkdir -p /Users/liushiming/cfa-ethics-site/js && open /Users/liushiming/cfa-ethics-site/index.html`
Expected: page background is light blue-gray, header bar shows "CFA L1 · 职业道德". The topic list and storage tools won't render yet (console error about missing `./js/app.js`) — expected until Task 3.

- [ ] **Step 5: Commit**

```bash
cd /Users/liushiming/cfa-ethics-site
git add js/nav-data.js css/style.css index.html
git commit -m "Scaffold homepage, nav data, and locked palette CSS"
```

---

### Task 2: `progress.js` — pure progress-tracking logic + unit tests

**Files:**
- Create: `js/progress.js`
- Test: `tests/progress.test.js`

**Interfaces:**
- Consumes: nothing (pure module, no DOM, no localStorage).
- Produces: `createEmptyProgress()`, `parseProgress(json: string|null) -> state`, `serializeProgress(state) -> string`, `setFlashcardMastered(state, flashcardId, mastered) -> state`, `isFlashcardMastered(state, flashcardId) -> boolean`, `recordAttempt(state, questionId, correct, ts) -> state`, `computeAccuracy(state, questionIds: string[]) -> number|null`. Task 3 (`app.js`) and Tasks 5/6 (`flashcard.js`/`quiz.js`) import all of these by exact name.

- [ ] **Step 1: Write the failing tests**

Create `tests/progress.test.js`:

```js
import { test } from "node:test";
import assert from "node:assert/strict";
import {
  createEmptyProgress,
  parseProgress,
  serializeProgress,
  setFlashcardMastered,
  isFlashcardMastered,
  recordAttempt,
  computeAccuracy,
} from "../js/progress.js";

test("createEmptyProgress returns empty maps", () => {
  assert.deepEqual(createEmptyProgress(), { flashcards: {}, questions: {} });
});

test("parseProgress returns empty state for null input", () => {
  assert.deepEqual(parseProgress(null), createEmptyProgress());
});

test("parseProgress round-trips through serializeProgress", () => {
  let state = createEmptyProgress();
  state = setFlashcardMastered(state, "ethics-trust-fc-0", true);
  const json = serializeProgress(state);
  assert.deepEqual(parseProgress(json), state);
});

test("setFlashcardMastered and isFlashcardMastered", () => {
  let state = createEmptyProgress();
  assert.equal(isFlashcardMastered(state, "ethics-trust-fc-0"), false);
  state = setFlashcardMastered(state, "ethics-trust-fc-0", true);
  assert.equal(isFlashcardMastered(state, "ethics-trust-fc-0"), true);
  state = setFlashcardMastered(state, "ethics-trust-fc-0", false);
  assert.equal(isFlashcardMastered(state, "ethics-trust-fc-0"), false);
});

test("recordAttempt appends attempts without losing prior ones", () => {
  let state = createEmptyProgress();
  state = recordAttempt(state, "imported-001", false, 100);
  state = recordAttempt(state, "imported-001", true, 200);
  assert.deepEqual(state.questions["imported-001"].attempts, [
    { correct: false, ts: 100 },
    { correct: true, ts: 200 },
  ]);
});

test("computeAccuracy returns null when nothing attempted", () => {
  const state = createEmptyProgress();
  assert.equal(computeAccuracy(state, ["imported-001", "imported-002"]), null);
});

test("computeAccuracy uses only the latest attempt per question", () => {
  let state = createEmptyProgress();
  state = recordAttempt(state, "imported-001", false, 100);
  state = recordAttempt(state, "imported-001", true, 200);
  state = recordAttempt(state, "imported-002", false, 100);
  assert.equal(computeAccuracy(state, ["imported-001", "imported-002"]), 50);
});

test("computeAccuracy ignores questions never attempted", () => {
  let state = createEmptyProgress();
  state = recordAttempt(state, "imported-001", true, 100);
  assert.equal(computeAccuracy(state, ["imported-001", "imported-002", "imported-003"]), 100);
});
```

- [ ] **Step 2: Run tests to verify they fail**

Run: `node --test tests/progress.test.js`
Expected: FAIL — `Cannot find module '../js/progress.js'`

- [ ] **Step 3: Write `js/progress.js`**

```js
export function createEmptyProgress() {
  return { flashcards: {}, questions: {} };
}

export function parseProgress(json) {
  if (!json) return createEmptyProgress();
  const parsed = JSON.parse(json);
  return {
    flashcards: parsed.flashcards || {},
    questions: parsed.questions || {},
  };
}

export function serializeProgress(state) {
  return JSON.stringify(state);
}

export function setFlashcardMastered(state, flashcardId, mastered) {
  return {
    ...state,
    flashcards: { ...state.flashcards, [flashcardId]: { mastered } },
  };
}

export function isFlashcardMastered(state, flashcardId) {
  return Boolean(state.flashcards[flashcardId] && state.flashcards[flashcardId].mastered);
}

export function recordAttempt(state, questionId, correct, ts) {
  const existing = (state.questions[questionId] && state.questions[questionId].attempts) || [];
  return {
    ...state,
    questions: {
      ...state.questions,
      [questionId]: { attempts: [...existing, { correct, ts }] },
    },
  };
}

export function computeAccuracy(state, questionIds) {
  let total = 0;
  let correctCount = 0;
  for (const id of questionIds) {
    const attempts = (state.questions[id] && state.questions[id].attempts) || [];
    if (attempts.length === 0) continue;
    total += 1;
    if (attempts[attempts.length - 1].correct) correctCount += 1;
  }
  if (total === 0) return null;
  return Math.round((correctCount / total) * 100);
}
```

- [ ] **Step 4: Run tests to verify they pass**

Run: `node --test tests/progress.test.js`
Expected: PASS — all 7 tests green

- [ ] **Step 5: Commit**

```bash
git add js/progress.js tests/progress.test.js
git commit -m "Add pure progress-tracking logic with unit tests"
```

---

### Task 3: `app.js` — localStorage glue, storage banner, export/import

**Files:**
- Create: `js/app.js`

**Interfaces:**
- Consumes: `createEmptyProgress`, `parseProgress`, `serializeProgress` from `js/progress.js` (Task 2).
- Produces: `isStorageAvailable()`, `loadProgress()`, `saveProgress(state) -> boolean`, `exportProgressFile(state)`, `importProgressFile(file, onLoaded)`, `renderStorageBanner()`, `renderBackupControls(container)`. Tasks 5, 6, and the homepage import these by exact name.

- [ ] **Step 1: Write `js/app.js`**

```js
import { createEmptyProgress, parseProgress, serializeProgress } from "./progress.js";

const STORAGE_KEY = "cfa-ethics-progress";

export function isStorageAvailable() {
  try {
    const testKey = "__cfa_ethics_storage_test__";
    localStorage.setItem(testKey, "1");
    localStorage.removeItem(testKey);
    return true;
  } catch {
    return false;
  }
}

export function loadProgress() {
  if (!isStorageAvailable()) return createEmptyProgress();
  return parseProgress(localStorage.getItem(STORAGE_KEY));
}

export function saveProgress(state) {
  if (!isStorageAvailable()) return false;
  localStorage.setItem(STORAGE_KEY, serializeProgress(state));
  return true;
}

export function exportProgressFile(state) {
  const blob = new Blob([serializeProgress(state)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "cfa-ethics-progress.json";
  a.click();
  URL.revokeObjectURL(url);
}

export function importProgressFile(file, onLoaded) {
  const reader = new FileReader();
  reader.onload = () => {
    const state = parseProgress(reader.result);
    saveProgress(state);
    onLoaded(state);
  };
  reader.readAsText(file);
}

export function renderStorageBanner() {
  if (isStorageAvailable()) return;
  const banner = document.createElement("div");
  banner.className = "storage-banner";
  banner.textContent = "当前浏览器不支持本地存储,练习记录不会保存。";
  document.body.prepend(banner);
}

export function renderBackupControls(container) {
  renderStorageBanner();

  const exportBtn = document.createElement("button");
  exportBtn.textContent = "导出进度 JSON";
  exportBtn.addEventListener("click", () => exportProgressFile(loadProgress()));

  const importLabel = document.createElement("label");
  importLabel.textContent = "导入进度 JSON: ";
  const importInput = document.createElement("input");
  importInput.type = "file";
  importInput.accept = "application/json";
  importInput.addEventListener("change", () => {
    const file = importInput.files[0];
    if (!file) return;
    importProgressFile(file, () => {
      alert("导入完成");
    });
  });
  importLabel.appendChild(importInput);

  container.appendChild(exportBtn);
  container.appendChild(importLabel);
}
```

- [ ] **Step 2: Manually verify in a browser**

Run: `open /Users/liushiming/cfa-ethics-site/index.html`
Expected: a "导出进度 JSON" button and a "导入进度 JSON" file picker appear above the (still-empty, until Task 4) topic list. Click "导出进度 JSON" — a `cfa-ethics-progress.json` file downloads containing `{"flashcards":{},"questions":{}}`.

- [ ] **Step 3: Commit**

```bash
git add js/app.js
git commit -m "Add localStorage progress glue and export/import controls"
```

---

### Task 4: Topic page renderer + scaffold all 10 knowledge-point folders with full content

**Files:**
- Create: `js/topic-page.js`
- Create: `scripts/scaffold-topics.mjs` (one-off generator, not part of the ongoing toolchain)
- Create: `topics/<id>/meta.js` (10 files)
- Create: `topics/<id>/questions.js` (10 files, empty array placeholder until Task 7)
- Create: `topics/<id>/index.html` (10 files)

**Interfaces:**
- Consumes: `TOPICS` from `js/nav-data.js` (Task 1).
- Produces: `renderTopicPage(container, meta, questions) -> { flashcardContainer: Element, quizContainer: Element }` — Tasks 5 and 6 call `renderFlashcards`/`renderQuiz` on the returned containers. `window.TOPIC_META` shape: `{ id, title_zh, title_en, essence_zh, exam_pattern_zh, vocabulary: [{term_en, meaning_zh}], mnemonics: [{title_zh, content_zh}], concepts: [{term_en, explain_zh}], flashcards: [{front_en, back_zh}] }` (no `formula` field — Ethics has no formulas). `window.TOPIC_QUESTIONS` shape: `[{id, stem_en, choices_en: string[], answer: "A"|"B"|"C", explanation_en, explanation_zh, los}]`.

- [ ] **Step 1: Write `js/topic-page.js`**

```js
function renderTextSection(container, label, text) {
  if (!text) return;
  const label_el = document.createElement("div");
  label_el.className = "section-label";
  label_el.textContent = label;
  const body = document.createElement("p");
  body.textContent = text;
  const card = document.createElement("div");
  card.className = "card";
  card.appendChild(label_el);
  card.appendChild(body);
  container.appendChild(card);
}

function renderConcepts(container, concepts) {
  if (!concepts || concepts.length === 0) return;
  const label_el = document.createElement("div");
  label_el.className = "section-label";
  label_el.textContent = "详细讲解";
  const card = document.createElement("div");
  card.className = "card";
  card.appendChild(label_el);
  for (const concept of concepts) {
    const block = document.createElement("div");
    const term = document.createElement("strong");
    term.textContent = concept.term_en;
    block.appendChild(term);
    if (concept.explain_zh) {
      const p = document.createElement("p");
      p.textContent = concept.explain_zh;
      block.appendChild(p);
    }
    card.appendChild(block);
  }
  container.appendChild(card);
}

function renderVocabulary(container, vocabulary) {
  if (!vocabulary || vocabulary.length === 0) return;
  const label_el = document.createElement("div");
  label_el.className = "section-label";
  label_el.textContent = "高频词汇";
  const card = document.createElement("div");
  card.className = "card";
  card.appendChild(label_el);
  const table = document.createElement("table");
  for (const item of vocabulary) {
    const row = document.createElement("tr");
    const termCell = document.createElement("td");
    termCell.textContent = item.term_en;
    const meaningCell = document.createElement("td");
    meaningCell.textContent = item.meaning_zh;
    row.appendChild(termCell);
    row.appendChild(meaningCell);
    table.appendChild(row);
  }
  card.appendChild(table);
  container.appendChild(card);
}

function renderMnemonics(container, mnemonics) {
  if (!mnemonics || mnemonics.length === 0) return;
  const label_el = document.createElement("div");
  label_el.className = "section-label";
  label_el.textContent = "记忆口诀";
  const card = document.createElement("div");
  card.className = "card";
  card.appendChild(label_el);
  for (const item of mnemonics) {
    const block = document.createElement("div");
    const title = document.createElement("strong");
    title.textContent = item.title_zh;
    const content = document.createElement("p");
    content.textContent = item.content_zh;
    block.appendChild(title);
    block.appendChild(content);
    card.appendChild(block);
  }
  container.appendChild(card);
}

export function renderTopicPage(container, meta, questions) {
  const heading = document.createElement("h1");
  heading.textContent = `${meta.title_zh} (${meta.title_en})`;
  container.appendChild(heading);

  renderTextSection(container, "本质", meta.essence_zh);
  renderConcepts(container, meta.concepts);
  renderVocabulary(container, meta.vocabulary);
  renderMnemonics(container, meta.mnemonics);
  renderTextSection(container, "考试怎么考", meta.exam_pattern_zh);

  const flashcardLabel = document.createElement("div");
  flashcardLabel.className = "section-label";
  flashcardLabel.textContent = "翻卡片";
  container.appendChild(flashcardLabel);
  const flashcardContainer = document.createElement("div");
  container.appendChild(flashcardContainer);

  const quizLabel = document.createElement("div");
  quizLabel.className = "section-label";
  quizLabel.textContent = "练习题";
  container.appendChild(quizLabel);
  const quizContainer = document.createElement("div");
  container.appendChild(quizContainer);

  return { flashcardContainer, quizContainer };
}
```

- [ ] **Step 2: Write `scripts/scaffold-topics.mjs`**

This one-off script writes each topic's fully-authored `meta.js`, a placeholder empty `questions.js` (Task 7 overwrites these with real data), and `index.html`.

```js
import { mkdirSync, writeFileSync } from "node:fs";
import { TOPICS } from "../js/nav-data.js";

const CONTENT = {
  "ethics-trust": {
    essence_zh: "伦理的本质是一套指导个人行为的道德原则,信任是投资行业存在的基础——没有信任,客户不会把钱交给别人管理,市场也无法有效运作。",
    exam_pattern_zh: "常考\"下列哪项最能体现伦理原则/职业特征\"这类概念辨析题,选项里常混入\"以自身利益优先\"\"忽视他人不当行为\"等违反伦理直觉的干扰项——正确选项通常与\"服务他人利益、维护市场诚信\"相关。",
    vocabulary: [
      { term_en: "Ethics", meaning_zh: "伦理/道德" },
      { term_en: "Ethical Principles", meaning_zh: "伦理原则" },
      { term_en: "Duplicity", meaning_zh: "欺骗,口是心非" },
      { term_en: "Profession", meaning_zh: "职业(区别于普通行业)" },
      { term_en: "Stakeholders", meaning_zh: "利益相关者" },
      { term_en: "Trust", meaning_zh: "信任" },
      { term_en: "Fiduciary", meaning_zh: "受托人,负有信义义务的人" },
    ],
    mnemonics: [
      { title_zh: "职业三要素记忆法", content_zh: "一个群体要被称为\"职业(profession)\"必须同时满足三点——有专门知识(knowledge)、服务他人(service)、共守准则(code)。三者缺一不可,这也是CFA协会强调\"is a profession\"而非单纯\"is a job\"的原因。" },
    ],
    concepts: [
      { term_en: "Ethics", explain_zh: "一套指导个人行为的道德原则和价值观,用来判断行为的对错。" },
      { term_en: "Common Ethical Principles", explain_zh: "多数社会公认的伦理原则包括:诚实(honesty)、公平/正义(fairness/justice)、勤勉(diligence)、尊重他人权利(respect for the rights of others)——与之相对、被排斥的是欺骗(duplicity)。" },
      { term_en: "Features of a Profession", explain_zh: "\"职业(profession)\"区别于普通行业需同时具备三点:(1) 专门的知识和技能(specialized knowledge and skills),(2) 服务他人(service to others),(3) 成员认同并遵守共同的道德准则(a common code of ethics)。" },
      { term_en: "Role of a Code of Ethics", explain_zh: "道德准则定义了一个群体应有的行为标准,把\"职业\"与单纯的\"生意\"区分开来,向公众/客户传递该职业群体可信赖的信号。" },
      { term_en: "Why Trust Matters in the Investment Industry", explain_zh: "信息不对称(委托人不了解代理人的真实能力/意图)加上资产的无形性(客户把钱托付给别人,自己看不见实际管理过程),使投资行业天然存在利益冲突,必须靠职业道德弥合信任缺口。" },
    ],
    flashcards: [
      { front_en: "What are the three necessary features of a \"profession\"?", back_zh: "专门知识技能 + 服务他人 + 共同遵守的道德准则" },
      { front_en: "What ethical principles do most societies recognize?", back_zh: "honesty, fairness/justice, diligence, respect for others' rights(拒绝duplicity)" },
      { front_en: "Why does the investment profession need trust more than most industries?", back_zh: "信息不对称 + 资产无形,客户无法直接监督受托人的行为" },
    ],
  },
  "code-standards-intro": {
    essence_zh: "道德准则(Code of Ethics)是6条总纲性承诺,职业行为准则(Standards of Professional Conduct)是7大类具体行为规范;职业行为项目(Professional Conduct Program, PCP)是CFA协会执行这套准则的机制。",
    exam_pattern_zh: "常考\"下列哪项属于道德准则六要素之一\"的选项辨析,干扰项经常把\"为雇主/自己谋利\"包装成正确选项,而正确答案总是指向\"客户利益、市场诚信、职业整体形象\"这类超越个人利益的表述;也考PCP的信息来源辨析(年度声明 vs 监考报告 vs 社交媒体监测,分别对应不同类型的违规)。",
    vocabulary: [
      { term_en: "Code of Ethics", meaning_zh: "道德准则" },
      { term_en: "Standards of Professional Conduct", meaning_zh: "职业行为准则" },
      { term_en: "Professional Conduct Program (PCP)", meaning_zh: "职业行为项目(CFA协会的执行/惩戒机制)" },
      { term_en: "Professional Conduct Statement", meaning_zh: "年度职业行为声明" },
      { term_en: "Integrity", meaning_zh: "诚信/正直" },
      { term_en: "Viability", meaning_zh: "(市场的)活力、可持续性" },
      { term_en: "Ultimate benefit of society", meaning_zh: "造福社会(准则强调的终极目标)" },
    ],
    mnemonics: [
      { title_zh: "六要素记忆钩子", content_zh: "利益(客户/职业利益优先)→行为(专业道德行事)→传播(践行并鼓励他人)→市场(促进市场诚信)→能力(维护提升专业能力)→判断(独立职业判断),六个要素分别对应\"利益-行为-传播-市场-能力-判断\"六个关键词。" },
    ],
    concepts: [
      { term_en: "Code of Ethics — Six Components", explain_zh: "(1) 将投资职业的诚信和客户利益置于自身利益之上;(2) 以专业和道德的方式行事(诚信、能力、勤勉、尊重);(3) 践行并鼓励他人遵守职业道德,为职业增光;(4) 促进金融市场的诚信与活力,造福社会;(5) 维护并提升自己的专业能力,并鼓励他人也这样做;(6) 使用合理的谨慎和独立的职业判断。" },
      { term_en: "Standards of Professional Conduct — Seven Categories", explain_zh: "I 职业操守(Professionalism)、II 市场诚信(Integrity of Capital Markets)、III 对客户的责任(Duties to Clients)、IV 对雇主的责任(Duties to Employers)、V 投资分析建议与行动(Investment Analysis, Recommendations, and Actions)、VI 利益冲突(Conflicts of Interest)、VII 作为CFA会员/考生的责任(Responsibilities as a CFA Member or Candidate)。" },
      { term_en: "Professional Conduct Program (PCP)", explain_zh: "CFA协会调查、审议、处罚违反准则行为的执行机制。调查线索来源包括:会员/考生年度自我披露的Professional Conduct Statement(需披露涉及的民事诉讼/刑事调查/书面投诉等)、监考人对考试违规的报告、监测社交媒体/公开渠道发现的考试机密信息泄露等——不包括对候选人日常工作行为的主动监控。" },
    ],
    flashcards: [
      { front_en: "Name 3 of the 6 components of the Code of Ethics.", back_zh: "(任选3个)客户利益优先 / 专业道德行事 / 促进市场诚信 / 维护专业能力 / 独立职业判断 / 践行并鼓励他人遵守" },
      { front_en: "What triggers a CFA Institute Professional Conduct Program inquiry?", back_zh: "年度自我披露声明、监考人报告、社交媒体监测到的考试机密信息泄露等" },
    ],
  },
  "standard-1-professionalism": {
    essence_zh: "准则I管的是从业者最基本的职业操守底线:知法守法、保持独立客观、不做不实陈述、不做有损声誉的不当行为。",
    exam_pattern_zh: "I(C)不实陈述是高频考点,典型陷阱是\"向客户保证某个具体的投资回报率\"——只要是波动性资产,就属于违规;I(B)常考\"第三方全额资助调研出差\"是否违规(是,除非披露或由自己/雇主承担)。",
    vocabulary: [
      { term_en: "Knowledge of the Law", meaning_zh: "知法守法" },
      { term_en: "Dissociate", meaning_zh: "脱离(与违规行为撇清关系)" },
      { term_en: "Independence and Objectivity", meaning_zh: "独立与客观" },
      { term_en: "Misrepresentation", meaning_zh: "不实陈述" },
      { term_en: "Guarantee", meaning_zh: "保证(收益)——违规高发词" },
      { term_en: "Plagiarism", meaning_zh: "抄袭" },
      { term_en: "Misconduct", meaning_zh: "不当行为" },
    ],
    mnemonics: [
      { title_zh: "I准则四小项记忆", content_zh: "法(知法守法)→独(独立客观)→实(不实陈述,强调\"实事求是\")→德(不当行为,强调职业道德底线),对应I(A)-(D)。" },
    ],
    concepts: [
      { term_en: "I(A) Knowledge of the Law", explain_zh: "会员/考生必须了解并遵守适用的法律法规和CFA协会的准则,当适用法律与准则冲突时遵守更严格的一方(the more strict)。发现雇主/同事有违法行为应劝阻,劝阻无效应上报或考虑脱离关系(dissociate),不要求主动举报监管机构(除非法律要求)。" },
      { term_en: "I(B) Independence and Objectivity", explain_zh: "不得接受可能损害独立判断的礼物/好处/报酬;出差/调研由第三方赞助时应自行承担合理费用或事后由本人雇主报销,而非任由第三方全额买单;卖方分析师的薪酬不应与投行业务直接挂钩。" },
      { term_en: "I(C) Misrepresentation", explain_zh: "不得对投资分析、建议、行动或其他职业活动做出虚假或误导性陈述,包括保证客户获得特定收益率(尤其是波动性资产)、抄袭他人研究成果而不注明来源。" },
      { term_en: "I(D) Misconduct", explain_zh: "不得从事涉及欺诈、欺骗或有损职业声誉的职业或个人行为——与投资无关的刑事犯罪如果反映其诚信、能力也会违反本条。" },
    ],
    flashcards: [
      { front_en: "Standard I(A) Knowledge of the Law — what to do when law and the Code conflict?", back_zh: "遵守更严格的一方(the more strict law)" },
      { front_en: "A sell-side analyst's pay is tied directly to investment banking deals — which standard?", back_zh: "I(B) Independence and Objectivity" },
      { front_en: "Guaranteeing a client a specific return on a volatile investment — which standard?", back_zh: "I(C) Misrepresentation" },
    ],
  },
  "standard-2-integrity-markets": {
    essence_zh: "准则II保护的是整个市场的公平交易环境:不利用重大非公开信息交易,不操纵市场。",
    exam_pattern_zh: "常考区分\"利用马赛克理论合法推断\" vs \"利用内幕消息交易\",关键看结论是否依赖某条具体的重大非公开信息;市场操纵题常考\"合法交易策略\"和\"操纵\"的边界——意图(intent)是否在于误导市场参与者是关键判断标准。",
    vocabulary: [
      { term_en: "Material Nonpublic Information (MNPI)", meaning_zh: "重大非公开信息" },
      { term_en: "Mosaic Theory", meaning_zh: "马赛克理论(拼图理论,合法信息拼凑结论)" },
      { term_en: "Market Manipulation", meaning_zh: "市场操纵" },
      { term_en: "Pump and dump", meaning_zh: "拉高出货(信息型操纵典型手法)" },
      { term_en: "Transaction-based manipulation", meaning_zh: "交易型操纵" },
    ],
    mnemonics: [
      { title_zh: "MNPI两要素", content_zh: "判断信息是否违规,同时看\"重大性(material,会影响价格/投资决策)\"和\"非公开性(nonpublic,未向市场披露)\",两者都满足才受II(A)约束,只满足一个不违规。" },
    ],
    concepts: [
      { term_en: "II(A) Material Nonpublic Information", explain_zh: "掌握重大非公开信息时,不得自己利用或导致他人利用该信息进行交易或建议交易。马赛克理论(mosaic theory)例外:通过合法公开信息+非重大信息拼凑出的结论不算违规。" },
      { term_en: "II(B) Market Manipulation", explain_zh: "分为信息型操纵(information-based manipulation,如散布虚假谣言拉高股价后抛售的\"pump and dump\")和交易型操纵(transaction-based manipulation,如制造虚假交易量/价格假象误导市场参与者);基于对市场无效的合理判断进行的合法交易策略不算操纵。" },
    ],
    flashcards: [
      { front_en: "What is mosaic theory, and why doesn't it violate II(A)?", back_zh: "用公开信息+非重大的非公开信息拼凑出投资结论,不依赖单一重大非公开信息,属合法分析" },
      { front_en: "Pump and dump is which kind of market manipulation?", back_zh: "Information-based manipulation(信息型操纵)" },
    ],
  },
  "standard-3-duties-clients": {
    essence_zh: "准则III的核心是客户利益优先——客户 > 雇主 > 自己,并要求公平对待每位客户、了解客户的真实需求、如实报告业绩、守住保密底线。",
    exam_pattern_zh: "III(B)公平对待常考\"分层服务是否违规\"(不违规,只要分层标准提前披露且同层内公平);III(C)适当性常考\"要不要重新评估已有客户的风险承受能力\"(是,发生重大生活变化或长期未更新都要重新评估);III(D)业绩报告常考\"只展示盈利账户/剔除亏损账户\"这类cherry-picking陷阱。",
    vocabulary: [
      { term_en: "Loyalty, Prudence, and Care", meaning_zh: "忠诚、谨慎与关爱" },
      { term_en: "Prudent person / Fiduciary duty", meaning_zh: "受托人义务" },
      { term_en: "Client brokerage / Soft dollars", meaning_zh: "客户佣金/软佣金" },
      { term_en: "Fair Dealing", meaning_zh: "公平对待" },
      { term_en: "Suitability", meaning_zh: "适当性" },
      { term_en: "IPS (Investment Policy Statement)", meaning_zh: "投资政策说明书" },
      { term_en: "Cherry-picking", meaning_zh: "挑拣(只展示对自己有利的数据)" },
      { term_en: "Confidentiality", meaning_zh: "保密义务" },
    ],
    mnemonics: [
      { title_zh: "客户优先顺序口诀", content_zh: "Client > Employer > Self(客户 > 雇主 > 自己)——III(A)的核心判断标准,遇到\"经理人利益 vs 客户利益\"的冲突题,永远选对客户有利的一边。" },
    ],
    concepts: [
      { term_en: "III(A) Loyalty, Prudence, and Care", explain_zh: "客户利益优先于雇主和自身利益(优先顺序:客户 > 雇主 > 自己)。受托人标准(prudent person)要求以合理的技能和谨慎管理客户资产;客户佣金(client brokerage)产生的资源只能用于让客户受益,不能被经理人挪作私用。" },
      { term_en: "III(B) Fair Dealing", explain_zh: "向所有客户公平地传播投资建议和采取投资行动,不能因客户等级不同而在信息发布时点/顺序上厚此薄彼——可以按客户类型分层服务,但同层内必须公平,且分层标准需提前披露。" },
      { term_en: "III(C) Suitability", explain_zh: "为客户建立投资组合前须了解客户的财务状况、投资经验、风险承受能力和投资目标(IPS投资政策说明书);为不特定公众提供的一般性模型组合建议豁免逐一核实适当性的义务,但个性化建议必须匹配客户的IPS。" },
      { term_en: "III(D) Performance Presentation", explain_zh: "展示投资业绩时必须公平、准确、完整,不能选择性披露(cherry-picking)只展示表现好的时段/账户来误导潜在客户。" },
      { term_en: "III(E) Preservation of Confidentiality", explain_zh: "对现有、前任、潜在客户因职业关系获得的信息保密,除非:(1) 信息涉及客户的非法活动,(2) 法律要求披露,(3) 客户本人许可披露。" },
    ],
    flashcards: [
      { front_en: "Priority order when client, employer, and self interests conflict?", back_zh: "Client > Employer > Self" },
      { front_en: "Does Fair Dealing allow tiered client service levels?", back_zh: "允许,但分层标准需提前披露,且同一层级内必须公平对待" },
      { front_en: "When can you disclose confidential client information under III(E)?", back_zh: "客户涉嫌非法活动、法律要求披露、客户本人同意" },
    ],
  },
  "standard-4-duties-employers": {
    essence_zh: "准则IV管的是雇员对雇主的责任:不损害雇主利益、接受第三方报酬要经雇主同意、监督者要落实合规体系。",
    exam_pattern_zh: "IV(A)常考\"离职前的合规准备行为边界\"——自己时间内注册公司/联系监管机构备案通常不违规,但联系现有客户拉业务违规;IV(C)常考\"发现合规体系不足时应该怎么做\"——正确答案通常是\"以书面形式拒绝接受监督职责直至体系完善\",而不是\"辞职\"或\"忽略\"。",
    vocabulary: [
      { term_en: "Loyalty (to employer)", meaning_zh: "对雇主的忠诚" },
      { term_en: "Additional Compensation Arrangements", meaning_zh: "附加薪酬安排" },
      { term_en: "Responsibilities of Supervisors", meaning_zh: "监督责任" },
      { term_en: "Compliance procedures", meaning_zh: "合规程序" },
      { term_en: "Adequate compliance system", meaning_zh: "充分的合规体系" },
    ],
    mnemonics: [
      { title_zh: "两个Loyalty要分清", content_zh: "III(A)的Loyalty是\"对客户\"忠诚(利益冲突时客户优先),IV(A)的Loyalty是\"对雇主\"忠诚(禁止损害雇主利益);题目里出现\"雇主 vs 客户\"的措辞是关键区分信号。" },
    ],
    concepts: [
      { term_en: "IV(A) Loyalty", explain_zh: "在受雇期间不得从事损害雇主利益的行为(如未经同意兼职竞业、带走雇主的客户名单/专有资料);但为跳槽做准备(如注册新公司、以自己的时间做筹备)只要不违反保密和不勾引客户,是允许的;离职前不得联系现有/潜在客户为新雇主拉业务。" },
      { term_en: "IV(B) Additional Compensation Arrangements", explain_zh: "接受第三方(非雇主)提供的可能与雇主利益冲突的额外报酬/好处前,必须事先取得雇主的书面同意(除非有独立的书面协议明确允许)。" },
      { term_en: "IV(C) Responsibilities of Supervisors", explain_zh: "有监督职责的会员/考生须建立合理的合规体系并保证其被执行;若无法建立充分的合规体系,应以书面形式拒绝承担监督职责,直到雇主采纳合理程序为止(不是直接辞职)。单独的道德准则手册应使用通俗易懂的语言,不应与合规细则混在一起。" },
    ],
    flashcards: [
      { front_en: "An employee registers a new company on their own time while still employed — does this violate IV(A)?", back_zh: "不一定,只要在自己的时间做、不勾引客户、不违反保密,通常不违规" },
      { front_en: "A supervisor discovers the firm's compliance system is inadequate — what should they do?", back_zh: "以书面形式拒绝承担监督职责,直到雇主采纳合理的合规程序" },
    ],
  },
  "standard-5-investment-analysis": {
    essence_zh: "准则V管的是投资建议产出的全过程:先有合理依据、再准确沟通、最后留存记录。",
    exam_pattern_zh: "常考\"没有留存工作底稿,即便结论正确是否违规\"(仍然违规,V(C)要求过程留痕,与结论对错无关);V(B)常考混淆\"事实\"与\"分析师个人观点\"未加区分披露的情形。",
    vocabulary: [
      { term_en: "Diligence and Reasonable Basis", meaning_zh: "尽职调查与合理依据" },
      { term_en: "Reasonable and adequate basis", meaning_zh: "合理且充分的依据" },
      { term_en: "Fact vs Opinion", meaning_zh: "事实与观点" },
      { term_en: "Record Retention", meaning_zh: "记录保存" },
      { term_en: "Investment process", meaning_zh: "投资流程" },
    ],
    mnemonics: [
      { title_zh: "V准则三步走", content_zh: "先有依据(V-A尽调)→再沟通(V-B告知客户事实与局限)→留痕迹(V-C记录保存),对应投资建议从产生到留证的完整链条。" },
    ],
    concepts: [
      { term_en: "V(A) Diligence and Reasonable Basis", explain_zh: "投资分析、建议、行动必须有充分的调查和合理依据支撑,不能依赖未经核实的二手研究或道听途说。" },
      { term_en: "V(B) Communication with Clients and Prospective Clients", explain_zh: "向客户披露投资过程的基本特征和局限性,区分事实(fact)与观点(opinion),及时告知影响投资组合的重大变化(如分析师覆盖变化、投资流程的实质性调整)。" },
      { term_en: "V(C) Record Retention", explain_zh: "会员/候选人应保存支撑其投资分析/建议/行动的相关记录,作为客户和雇主的共同财产;CFA协会建议至少保存7年(以当地法律法规孰严为准)。没有记录支持的建议,在事后审查中视为不合规。" },
    ],
    flashcards: [
      { front_en: "A recommendation turns out correct but has no supporting records — which standard is violated?", back_zh: "V(C) Record Retention(即使结论正确,过程无记录仍违规)" },
      { front_en: "How long does CFA Institute recommend retaining records?", back_zh: "至少7年(以当地法规更严格的规定为准)" },
    ],
  },
  "standard-6-conflicts-interest": {
    essence_zh: "准则VI管的是利益冲突:充分披露、客户交易优先于个人交易、转介费要说清楚。",
    exam_pattern_zh: "VI(B)常考\"顾问跟客户一起持有同一头寸/用轮流分配方式分配交易\"是否违规——如果分配方式导致顾问自己的成交经常优先于客户,即使不是每次都优先,也违反VI(B);VI(C)常考\"是否需要披露转介费的具体金额\"(不需要具体金额,但必须披露安排本身)。",
    vocabulary: [
      { term_en: "Disclosure of Conflicts", meaning_zh: "利益冲突披露" },
      { term_en: "Priority of Transactions", meaning_zh: "交易优先顺序(个人交易 vs 客户交易)" },
      { term_en: "Referral Fees", meaning_zh: "转介费" },
      { term_en: "Front running", meaning_zh: "抢先交易(利用客户订单信息先于客户下单,是VI(B)高发违规场景)" },
    ],
    mnemonics: [
      { title_zh: "利益冲突三部曲", content_zh: "先披露(VI-A让对方知情)→让优先(VI-B客户永远排在个人前面)→说清楚转介安排(VI-C转介费必须披露存在)。" },
    ],
    concepts: [
      { term_en: "VI(A) Disclosure of Conflicts", explain_zh: "充分、清晰地向雇主、客户、潜在客户披露可能损害独立客观性的重大利益冲突(如持有所推荐证券的头寸、与发行人的商业关系),披露要足够显著,让接收方能够评估其重要性。" },
      { term_en: "VI(B) Priority of Transactions", explain_zh: "客户交易和雇主交易应优先于会员/候选人的个人交易;个人与客户共同持有相同头寸不必然违规,但员工自己的交易不能对客户利益产生不利影响,也不能利用交易分配程序让自己的成交价格系统性优于客户。" },
      { term_en: "VI(C) Referral Fees", explain_zh: "因推荐客户或业务而从第三方获得报酬或好处,必须向雇主、客户披露该安排的存在及性质——不要求披露具体金额,但要让对方知道存在这种可能影响独立性的安排。" },
    ],
    flashcards: [
      { front_en: "Does holding the same position as your clients automatically violate VI(B)?", back_zh: "不一定,只要个人交易不损害客户利益、不享有优先权,共同持仓本身不违规" },
      { front_en: "Does VI(C) require disclosing the exact amount of a referral fee?", back_zh: "不需要具体金额,但必须披露该转介安排的存在" },
    ],
  },
  "standard-7-responsibilities": {
    essence_zh: "准则VII管两条线:考试/项目行为本身要诚实,对外提及CFA头衔时措辞要真实、不暗示优越性。",
    exam_pattern_zh: "VII(A)常考\"考后在网上讨论考题细节\"是否违规(违规,泄露机密考试内容);VII(B)常考\"某人自称candidate的方式是否恰当\"——准确陈述实际状态通常没问题,夸大通过年数或暗示\"CFA持证人业绩必然更好\"则违规。",
    vocabulary: [
      { term_en: "CFA Program", meaning_zh: "CFA项目" },
      { term_en: "CFA charterholder", meaning_zh: "CFA持证人" },
      { term_en: "CFA candidate", meaning_zh: "CFA考生" },
      { term_en: "Reference to CFA designation", meaning_zh: "对CFA头衔的引用" },
    ],
    mnemonics: [
      { title_zh: "VII准则两条线", content_zh: "一条管\"考试行为本身\"(VII-A,别作弊别泄题),一条管\"怎么对外说自己是CFA\"(VII-B,别夸大别暗示优越性)。" },
    ],
    concepts: [
      { term_en: "VII(A) Conduct as Participants in CFA Institute Programs", explain_zh: "不得从事损害CFA考试/项目诚信的行为,如泄露考试机密内容、代考、违反考场规则、诋毁考试有效性等;考后在社交媒体讨论具体题目内容也违规。" },
      { term_en: "VII(B) Reference to CFA Institute, the CFA Designation, and the CFA Program", explain_zh: "提及CFA会员资格/CFA头衔/candidate身份时,措辞必须真实、不得暗示优于其他会员或保证投资业绩更好;candidate身份的正确表述是\"CFA Level II candidate\"这类准确陈述,通过考试的年数应如实陈述而非夸大。" },
    ],
    flashcards: [
      { front_en: "Discussing specific exam questions online after the test — which standard?", back_zh: "VII(A) Conduct as Participants in CFA Institute Programs" },
      { front_en: "Implying \"as a CFA charterholder, my performance must be better\" — which standard?", back_zh: "VII(B) Reference to CFA Institute, the CFA Designation, and the CFA Program" },
    ],
  },
  "gips": {
    essence_zh: "GIPS是为了防止机构挑拣最好看的账户/时段来误导潜在客户,为投资业绩的计算和展示提供全球统一、可比、完整披露的自愿标准。",
    exam_pattern_zh: "常考\"composite必须包含哪些账户\"(所有满足该策略定义的实际、收费、全权委托账户,不含非全权委托),以及\"verification是对公司还是对某个composite/基金进行\"(对整个公司,不是针对单个composite或基金)——这两个是最容易设反向干扰项的地方。",
    vocabulary: [
      { term_en: "GIPS (Global Investment Performance Standards)", meaning_zh: "全球投资业绩标准" },
      { term_en: "Composite", meaning_zh: "(业绩)组合" },
      { term_en: "Discretionary account", meaning_zh: "全权委托账户" },
      { term_en: "Verification", meaning_zh: "(第三方)验证" },
      { term_en: "Claim of compliance", meaning_zh: "合规声明" },
    ],
    mnemonics: [
      { title_zh: "GIPS三件套", content_zh: "目的记\"防止挑数据\",组合记\"全权委托账户按策略打包、一个不能少\",验证记\"验证对象是整个公司、验证人必须是外部第三方\"。" },
    ],
    concepts: [
      { term_en: "Purpose of GIPS", explain_zh: "为投资业绩的计算和展示提供全球统一、可比、公平完整披露的行业自愿标准,防止机构挑拣最好看的账户/时段来误导潜在客户(cherry-picking的系统性解决方案)。" },
      { term_en: "Composite", explain_zh: "按相似的投资授权/目标/策略汇总而成的一组实际、收费、全权委托账户的业绩表现;要求把所有满足该策略定义的账户都纳入,不能只挑表现好的账户,也不含非全权委托账户(non-discretionary)。" },
      { term_en: "Verification", explain_zh: "针对整个公司层面进行,而非针对单个composite或基金;必须由独立的第三方机构执行,公司不能自我验证。验证证明该公司整体上是否符合GIPS的组合构建和披露要求,但不保证具体某条业绩数字的准确性。" },
    ],
    flashcards: [
      { front_en: "What accounts must a GIPS composite include?", back_zh: "所有采用相同投资授权/目标/策略的实际、收费、全权委托账户(不含非全权委托)" },
      { front_en: "At what level is GIPS verification performed?", back_zh: "整个公司层面,不是针对单个composite或基金,且必须由独立第三方执行" },
    ],
  },
};

for (const topic of TOPICS) {
  const dir = `topics/${topic.id}`;
  mkdirSync(dir, { recursive: true });

  const content = CONTENT[topic.id];
  const meta = {
    id: topic.id,
    title_zh: topic.title_zh,
    title_en: topic.title_en,
    essence_zh: content.essence_zh,
    exam_pattern_zh: content.exam_pattern_zh,
    vocabulary: content.vocabulary,
    mnemonics: content.mnemonics,
    concepts: content.concepts,
    flashcards: content.flashcards,
  };
  writeFileSync(`${dir}/meta.js`, `window.TOPIC_META = ${JSON.stringify(meta, null, 2)};\n`);
  writeFileSync(`${dir}/questions.js`, "window.TOPIC_QUESTIONS = [];\n");

  const html = `<!DOCTYPE html>
<html lang="zh">
<head>
  <meta charset="UTF-8" />
  <title>${topic.title_zh} · CFA L1 职业道德</title>
  <link rel="stylesheet" href="../../css/style.css" />
</head>
<body>
  <div class="site-header"><a href="../../index.html">&larr; CFA L1 · 职业道德</a></div>
  <div class="page" id="topic-root"></div>
  <script src="meta.js"></script>
  <script src="questions.js"></script>
  <script type="module">
    import { renderTopicPage } from "../../js/topic-page.js";
    import { renderFlashcards } from "../../js/flashcard.js";
    import { renderQuiz } from "../../js/quiz.js";

    const root = document.getElementById("topic-root");
    const { flashcardContainer, quizContainer } = renderTopicPage(root, window.TOPIC_META, window.TOPIC_QUESTIONS);
    renderFlashcards(flashcardContainer, window.TOPIC_META.flashcards, window.TOPIC_META.id);
    renderQuiz(quizContainer, window.TOPIC_QUESTIONS, window.TOPIC_META.id);
  </script>
</body>
</html>
`;
  writeFileSync(`${dir}/index.html`, html);
  console.log(`scaffolded ${dir}`);
}
```

- [ ] **Step 3: Run the scaffold script**

Run: `cd /Users/liushiming/cfa-ethics-site && node scripts/scaffold-topics.mjs`
Expected: 10 lines like `scaffolded topics/ethics-trust`, one per topic id.

Note: the generated `index.html` references `js/flashcard.js` and `js/quiz.js`, which don't exist until Tasks 5 and 6 — expected, leave failing at this checkpoint.

- [ ] **Step 4: Manually verify one topic page's content renders**

Run: `open /Users/liushiming/cfa-ethics-site/topics/standard-3-duties-clients/index.html`
Expected: heading shows "对客户的责任 (Standard III: Duties to Clients)"; 本质/详细讲解(5条 III(A)-(E))/高频词汇(8条)/记忆口诀/考试怎么考 cards all render with real Chinese content. A console error about missing `flashcard.js`/`quiz.js` is expected and fine at this point.

- [ ] **Step 5: Commit**

```bash
git add js/topic-page.js scripts/scaffold-topics.mjs topics/
git commit -m "Add topic page renderer and scaffold all 10 knowledge points with full authored content"
```

---

### Task 5: `flashcard.js` engine

**Files:**
- Create: `js/flashcard.js`
- Create: `tests/manual/flashcard-preview.html`

**Interfaces:**
- Consumes: `loadProgress`, `saveProgress` from `js/app.js` (Task 3); `setFlashcardMastered`, `isFlashcardMastered` from `js/progress.js` (Task 2).
- Produces: `renderFlashcards(container: Element, flashcards: Array<{front_en, back_zh}>, topicId: string)`. Consumed by every `topics/<id>/index.html` (Task 4).

- [ ] **Step 1: Write `js/flashcard.js`**

```js
import { loadProgress, saveProgress } from "./app.js";
import { setFlashcardMastered, isFlashcardMastered } from "./progress.js";

export function renderFlashcards(container, flashcards, topicId) {
  if (!flashcards || flashcards.length === 0) {
    const empty = document.createElement("p");
    empty.className = "section-label";
    empty.textContent = "暂无卡片";
    container.appendChild(empty);
    return;
  }

  let state = loadProgress();
  let showOnlyUnmastered = false;
  let index = 0;

  function idFor(i) {
    return `${topicId}-fc-${i}`;
  }

  function visibleIndices() {
    return flashcards
      .map((_, i) => i)
      .filter((i) => !showOnlyUnmastered || !isFlashcardMastered(state, idFor(i)));
  }

  function render() {
    const indices = visibleIndices();
    container.innerHTML = "";

    const toggleLabel = document.createElement("label");
    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = showOnlyUnmastered;
    checkbox.addEventListener("change", () => {
      showOnlyUnmastered = checkbox.checked;
      index = 0;
      render();
    });
    toggleLabel.appendChild(checkbox);
    toggleLabel.appendChild(document.createTextNode(" 只看未掌握"));
    container.appendChild(toggleLabel);

    if (indices.length === 0) {
      const done = document.createElement("p");
      done.className = "section-label";
      done.textContent = "全部已掌握";
      container.appendChild(done);
      return;
    }

    if (index >= indices.length) index = 0;
    const cardIndex = indices[index];
    const card = flashcards[cardIndex];
    const cardId = idFor(cardIndex);

    let flipped = false;
    const cardEl = document.createElement("div");
    cardEl.className = "flashcard";
    function renderFace() {
      cardEl.textContent = flipped ? card.back_zh : card.front_en;
    }
    renderFace();
    cardEl.addEventListener("click", () => {
      flipped = !flipped;
      renderFace();
    });
    container.appendChild(cardEl);

    const controls = document.createElement("div");
    controls.className = "flashcard-controls";

    const notYetBtn = document.createElement("button");
    notYetBtn.textContent = "还不熟";
    notYetBtn.addEventListener("click", () => {
      state = setFlashcardMastered(state, cardId, false);
      saveProgress(state);
      index += 1;
      render();
    });

    const masteredBtn = document.createElement("button");
    masteredBtn.textContent = "记住了";
    masteredBtn.addEventListener("click", () => {
      state = setFlashcardMastered(state, cardId, true);
      saveProgress(state);
      index += 1;
      render();
    });

    controls.appendChild(notYetBtn);
    controls.appendChild(masteredBtn);
    container.appendChild(controls);
  }

  render();
}
```

- [ ] **Step 2: Create a manual preview harness**

Create `tests/manual/flashcard-preview.html`:

```html
<!DOCTYPE html>
<html lang="zh">
<head>
  <meta charset="UTF-8" />
  <title>flashcard.js preview</title>
  <link rel="stylesheet" href="../../css/style.css" />
</head>
<body>
  <div class="page" id="root"></div>
  <script type="module">
    import { renderFlashcards } from "../../js/flashcard.js";

    const fixture = [
      { front_en: "What are the three necessary features of a \"profession\"?", back_zh: "专门知识技能 + 服务他人 + 共同遵守的道德准则" },
      { front_en: "Priority order when client, employer, and self interests conflict?", back_zh: "Client > Employer > Self" },
    ];
    renderFlashcards(document.getElementById("root"), fixture, "preview");
  </script>
</body>
</html>
```

- [ ] **Step 3: Manually verify**

Run: `open /Users/liushiming/cfa-ethics-site/tests/manual/flashcard-preview.html`
Expected: one card shows the "profession" front text; clicking it flips to show the Chinese back; clicking "记住了" advances to the next card; checking "只看未掌握" and reloading hides the card you marked mastered.

- [ ] **Step 4: Commit**

```bash
git add js/flashcard.js tests/manual/flashcard-preview.html
git commit -m "Add flashcard engine with manual preview harness"
```

---

### Task 6: `quiz.js` engine

**Files:**
- Create: `js/quiz.js`
- Create: `tests/manual/quiz-preview.html`

**Interfaces:**
- Consumes: `loadProgress`, `saveProgress` from `js/app.js` (Task 3); `recordAttempt`, `computeAccuracy` from `js/progress.js` (Task 2).
- Produces: `renderQuiz(container: Element, questions: Array<{id, stem_en, choices_en, answer, explanation_en, explanation_zh}>, topicId: string)`. Consumed by every `topics/<id>/index.html` (Task 4).

- [ ] **Step 1: Write `js/quiz.js`**

```js
import { loadProgress, saveProgress } from "./app.js";
import { recordAttempt, computeAccuracy } from "./progress.js";

export function renderQuiz(container, questions, topicId) {
  if (!questions || questions.length === 0) {
    const empty = document.createElement("p");
    empty.className = "section-label";
    empty.textContent = "暂无练习题";
    container.appendChild(empty);
    return;
  }

  let state = loadProgress();

  function idFor(i) {
    return questions[i].id || `${topicId}-q-${i}`;
  }

  function accuracyLabel() {
    const ids = questions.map((_, i) => idFor(i));
    const acc = computeAccuracy(state, ids);
    return acc === null ? "正确率: 还没做题" : `正确率: ${acc}%`;
  }

  const accuracyEl = document.createElement("p");
  accuracyEl.className = "quiz-accuracy";
  accuracyEl.textContent = accuracyLabel();
  container.appendChild(accuracyEl);

  questions.forEach((question, i) => {
    const qId = idFor(i);
    const qEl = document.createElement("div");
    qEl.className = "quiz-question";

    const stem = document.createElement("p");
    stem.textContent = question.stem_en;
    qEl.appendChild(stem);

    const choicesEl = document.createElement("div");
    choicesEl.className = "quiz-choices";

    const explanation = document.createElement("div");
    explanation.className = "quiz-explanation";
    explanation.style.display = "none";
    const enP = document.createElement("p");
    enP.textContent = question.explanation_en || "";
    explanation.appendChild(enP);
    if (question.explanation_zh) {
      const zhP = document.createElement("p");
      zhP.textContent = question.explanation_zh;
      explanation.appendChild(zhP);
    }

    question.choices_en.forEach((choiceText) => {
      const letter = choiceText.trim().charAt(0);
      const btn = document.createElement("button");
      btn.className = "quiz-choice";
      btn.textContent = choiceText;
      btn.addEventListener("click", () => {
        const correct = letter === question.answer;
        btn.classList.add(correct ? "correct" : "incorrect");
        Array.from(choicesEl.children).forEach((b) => (b.disabled = true));
        explanation.style.display = "block";
        state = recordAttempt(state, qId, correct, Date.now());
        saveProgress(state);
        accuracyEl.textContent = accuracyLabel();
      });
      choicesEl.appendChild(btn);
    });

    qEl.appendChild(choicesEl);
    qEl.appendChild(explanation);
    container.appendChild(qEl);
  });
}
```

- [ ] **Step 2: Create a manual preview harness**

Create `tests/manual/quiz-preview.html`:

```html
<!DOCTYPE html>
<html lang="zh">
<head>
  <meta charset="UTF-8" />
  <title>quiz.js preview</title>
  <link rel="stylesheet" href="../../css/style.css" />
</head>
<body>
  <div class="page" id="root"></div>
  <script type="module">
    import { renderQuiz } from "../../js/quiz.js";

    const fixture = [
      {
        id: "preview-001",
        stem_en: "Which of the following statements most likely reflects one of the six components of the CFA Code of Ethics? Candidates must:",
        choices_en: [
          "A. place the integrity of the investment profession above their own interests.",
          "B. promote the viability of the global capital markets for their employer's benefit.",
          "C. ignore unprofessional conduct displayed by others within the profession.",
        ],
        answer: "A",
        explanation_en: "Correct because CFA charterholders and candidates must place the integrity of the investment profession and the interests of clients above their own personal interests.",
        explanation_zh: "道德准则六要素之一:将投资职业的诚信和客户利益置于自身利益之上。",
      },
    ];
    renderQuiz(document.getElementById("root"), fixture, "preview");
  </script>
</body>
</html>
```

- [ ] **Step 3: Manually verify**

Run: `open /Users/liushiming/cfa-ethics-site/tests/manual/quiz-preview.html`
Expected: "正确率: 还没做题" shows above the question. Clicking choice B turns it red (incorrect). Reload the page and click choice A — it turns green, the bilingual explanation appears below, and the accuracy line updates to "正确率: 100%".

- [ ] **Step 4: Commit**

```bash
git add js/quiz.js tests/manual/quiz-preview.html
git commit -m "Add quiz engine with manual preview harness"
```

---

### Task 7: Import script — parse, pair, classify, and write the 148 real questions

**Files:**
- Create: `scripts/import-ethics-questions.js`
- Test: `tests/import-ethics-questions.test.js`

**Interfaces:**
- Produces (pure, tested): `extractSection(text, startMarker, endMarker) -> string`, `parseQuestions(sectionText) -> Array<{number, stem_en, choices_en}>`, `parseSolutions(solutionsText) -> Array<{number, explanation_en, answer, los}>`, `classifyEthics(explanationText, los) -> topicId|null`, `mergeQuestionsAndSolutions(questions, solutions) -> Array<{number, stem_en, choices_en, answer, explanation_en, los}>`, `renderQuestionsJs(questions) -> string`.
- Produces (I/O glue, verified by running against real data): writes `topics/<id>/questions.js` for each of the 10 topics.

- [ ] **Step 1: Write the failing tests**

Create `tests/import-ethics-questions.test.js`:

```js
import { test } from "node:test";
import assert from "node:assert/strict";
import {
  extractSection,
  parseQuestions,
  parseSolutions,
  classifyEthics,
  mergeQuestionsAndSolutions,
  renderQuestionsJs,
} from "../scripts/import-ethics-questions.js";

test("extractSection returns text between two markers", () => {
  const text = "before\nSTART\nmiddle content\nEND\nafter";
  assert.equal(extractSection(text, "START", "END"), "\nmiddle content\n");
});

test("parseQuestions splits on sequential numbered stems", () => {
  const section = `1  职业道德  1. Which of the following statements most likely reflects one of the six components  of the CFA Code of Ethics?  A. Place integrity first.  B. Promote employer.  C. Ignore misconduct.      2. A profession is most likely described as a group of people that:  A. First choice.  B. Second choice.  C. Third choice.`;
  const questions = parseQuestions(section);
  assert.equal(questions.length, 2);
  assert.equal(questions[0].number, 1);
  assert.match(questions[0].stem_en, /six components/);
  assert.deepEqual(questions[0].choices_en, [
    "A. Place integrity first.",
    "B. Promote employer.",
    "C. Ignore misconduct.",
  ]);
  assert.equal(questions[1].number, 2);
});

test("parseSolutions extracts answer, explanation, and LOS per Solution block", () => {
  const text = `Solution -1-
A. Incorrect because of reason A.
B. Correct because a member must place client interests above their own.
C. Incorrect because of reason C.
Ethical and Professional Standards
= identify the six components of the Code of Ethics
第 2 页
Solution -2-
A. Correct because of reason A.
B. Incorrect because of reason B.
C. Incorrect because of reason C.
Ethical and Professional Standards
= explain ethics`;
  const solutions = parseSolutions(text);
  assert.equal(solutions.length, 2);
  assert.equal(solutions[0].number, 1);
  assert.equal(solutions[0].answer, "B");
  assert.match(solutions[0].explanation_en, /place client interests/);
  assert.match(solutions[0].los, /six components/);
  assert.equal(solutions[1].number, 2);
  assert.equal(solutions[1].answer, "A");
});

test("classifyEthics matches named Standard sub-topic phrases", () => {
  assert.equal(classifyEthics("According to Standard I(A), Knowledge of the Law, members must...", ""), "standard-1-professionalism");
  assert.equal(classifyEthics("This is a violation of Material Nonpublic Information rules.", ""), "standard-2-integrity-markets");
  assert.equal(classifyEthics("Standard III(A) Loyalty, Prudence, and Care requires...", ""), "standard-3-duties-clients");
  assert.equal(classifyEthics("Standard IV(C), Responsibilities of Supervisors, states...", ""), "standard-4-duties-employers");
  assert.equal(classifyEthics("Diligence and Reasonable Basis requires members to...", ""), "standard-5-investment-analysis");
  assert.equal(classifyEthics("This is a Priority of Transactions violation.", ""), "standard-6-conflicts-interest");
  assert.equal(classifyEthics("Reference to CFA Institute must be accurate.", ""), "standard-7-responsibilities");
  assert.equal(classifyEthics("The GIPS standards require composites.", ""), "gips");
});

test("classifyEthics normalizes whitespace so phrases split across a line break still match", () => {
  assert.equal(classifyEthics("Standard IV (C), Responsibilities\nof Supervisors, states that...", ""), "standard-4-duties-employers");
});

test("classifyEthics falls back to LOS text for generic Code-overview questions", () => {
  assert.equal(classifyEthics("This is a generic explanation with no specific standard cited.", "identify the six components of the Code of Ethics"), "code-standards-intro");
  assert.equal(classifyEthics("This is a generic explanation with no specific standard cited.", "explain ethics"), "ethics-trust");
});

test("classifyEthics returns null for unrecognized text", () => {
  assert.equal(classifyEthics("this explanation matches nothing we know about", "this los matches nothing either"), null);
});

test("mergeQuestionsAndSolutions pairs by number and drops the number field", () => {
  const questions = [{ number: 1, stem_en: "Stem one", choices_en: ["A. a", "B. b", "C. c"] }];
  const solutions = [{ number: 1, answer: "B", explanation_en: "Because B.", los: "some los" }];
  const merged = mergeQuestionsAndSolutions(questions, solutions);
  assert.equal(merged.length, 1);
  assert.equal(merged[0].stem_en, "Stem one");
  assert.equal(merged[0].answer, "B");
  assert.equal(merged[0].los, "some los");
  assert.equal(merged[0].number, undefined);
});

test("renderQuestionsJs produces a loadable window.TOPIC_QUESTIONS assignment", () => {
  const js = renderQuestionsJs([{ id: "imported-001", stem_en: "x", choices_en: ["A. a"], answer: "A", explanation_en: "e", explanation_zh: "", los: "l" }]);
  assert.match(js, /^window\.TOPIC_QUESTIONS = /);
  assert.match(js, /"imported-001"/);
});
```

- [ ] **Step 2: Run tests to verify they fail**

Run: `node --test tests/import-ethics-questions.test.js`
Expected: FAIL — `Cannot find module '../scripts/import-ethics-questions.js'`

- [ ] **Step 3: Write `scripts/import-ethics-questions.js`**

```js
import { execFileSync } from "node:child_process";
import { writeFileSync } from "node:fs";
import { TOPICS } from "../js/nav-data.js";

export function extractSection(text, startMarker, endMarker) {
  const startIndex = text.indexOf(startMarker);
  if (startIndex === -1) throw new Error(`start marker not found: ${startMarker}`);
  const afterStart = startIndex + startMarker.length;
  const endIndex = text.indexOf(endMarker, afterStart);
  if (endIndex === -1) throw new Error(`end marker not found: ${endMarker}`);
  return text.slice(afterStart, endIndex);
}

export function parseQuestions(sectionText) {
  const cleaned = sectionText.replace(/第\s*\d+\s*页/g, " ");
  const markerRegex = /\s{2,}(\d{1,3})\.\s+/g;
  const markers = [...cleaned.matchAll(markerRegex)];
  const questions = [];
  for (let i = 0; i < markers.length; i += 1) {
    const marker = markers[i];
    const number = Number(marker[1]);
    const start = marker.index + marker[0].length;
    const end = i + 1 < markers.length ? markers[i + 1].index : cleaned.length;
    const body = cleaned.slice(start, end);
    const choiceMatches = [...body.matchAll(/([ABC]\.\s.+?)(?=\s[ABC]\.\s|$)/gs)];
    const firstChoiceIndex = choiceMatches.length > 0 ? body.indexOf(choiceMatches[0][1]) : body.length;
    const stem_en = body.slice(0, firstChoiceIndex).trim();
    const choices_en = choiceMatches.map((m) => m[1].trim().replace(/\n\s*\d{1,2}\s*$/, "").trim());
    questions.push({ number, stem_en, choices_en });
  }
  questions.forEach((q, i) => {
    if (q.number !== i + 1) {
      throw new Error(`expected sequential question numbering, got ${q.number} at position ${i + 1}`);
    }
  });
  return questions;
}

const SUBJECT_LABELS = ["Ethical and Professional Standards"];

export function parseSolutions(rawText) {
  const text = rawText.replace(/[  ]/g, "\n");
  const marker = "Solution -";
  const positions = [];
  for (let idx = text.indexOf(marker); idx !== -1; idx = text.indexOf(marker, idx + marker.length)) {
    positions.push(idx);
  }
  const solutions = [];
  for (let i = 0; i < positions.length; i += 1) {
    const number = i + 1;
    const start = positions[i] + marker.length;
    const end = i + 1 < positions.length ? positions[i + 1] : text.length;
    const body = text.slice(start, end);

    const subjectMatch = SUBJECT_LABELS.map((label) => ({ label, index: body.indexOf(label) }))
      .filter((m) => m.index !== -1)
      .sort((a, b) => a.index - b.index)
      .shift();
    let los = "";
    let searchLimit = body.length;
    if (subjectMatch) {
      const afterLabel = body.slice(subjectMatch.index + subjectMatch.label.length);
      const pageBreakIndex = afterLabel.search(/第\s*\d+\s*页|Solution\s*-/);
      const losRaw = pageBreakIndex === -1 ? afterLabel : afterLabel.slice(0, pageBreakIndex);
      los = losRaw.replace(/^[=»\s]+/, "").replace(/\s+/g, " ").trim();
      searchLimit = subjectMatch.index;
    }

    const explanationSection = body.slice(0, searchLimit);
    const lineAnchored = [...explanationSection.matchAll(/(?:^|\n)([ABC])\.\s(.+?)(?=\n[ABC]\.\s|$)/gs)];
    let correctMatch = lineAnchored.find((m) => /^correct\b/i.test(m[2].trim()));

    if (!correctMatch) {
      const whitespaceAnchored = [...explanationSection.matchAll(/(?:^|\s)([ABC])\.\s(.+?)(?=\s[ABC]\.\s|$)/gs)];
      correctMatch = whitespaceAnchored.find((m) => /^correct\b/i.test(m[2].trim()));
    }

    if (!correctMatch) {
      console.warn(`WARNING: no "Correct because" explanation found in Solution -${number}- — skipping this question.`);
      solutions.push({ number, answer: null, explanation_en: "", los });
      continue;
    }

    solutions.push({
      number,
      answer: correctMatch[1],
      explanation_en: correctMatch[2].trim(),
      los,
    });
  }
  return solutions;
}

// Priority-ordered: more specific phrases first so e.g. bare "Loyalty" (IV(A))
// never shadows the more specific "Loyalty, Prudence, and Care" (III(A)).
const PHRASE_RULES = [
  { topicId: "standard-1-professionalism", phrases: ["Knowledge of the Law", "Independence and Objectivity", "Misrepresentation", "Misconduct", "Standard I(A)", "Standard I(B)", "Standard I(C)", "Standard I(D)"] },
  { topicId: "standard-2-integrity-markets", phrases: ["Material Nonpublic Information", "Market Manipulation", "artificially inflate", "distort prices", "Standard II(A)", "Standard II(B)"] },
  { topicId: "standard-3-duties-clients", phrases: ["Loyalty, Prudence, and Care", "Loyalty, Prudence and Care", "Fair Dealing", "Suitability", "Performance Presentation", "Preservation of Confidentiality", "Standard III(A)", "Standard III(B)", "Standard III(C)", "Standard III(D)", "Standard III(E)"] },
  { topicId: "standard-4-duties-employers", phrases: ["Additional Compensation Arrangements", "Responsibilities of Supervisors", "Standard IV(A)", "Standard IV(B)", "Standard IV(C)", "Loyalty"] },
  { topicId: "standard-5-investment-analysis", phrases: ["Diligence and Reasonable Basis", "Communication with Clients", "Record Retention", "Standard V(A)", "Standard V(B)", "Standard V(C)"] },
  { topicId: "standard-6-conflicts-interest", phrases: ["Disclosure of Conflicts", "Priority of Transactions", "Referral Fees", "precedence over", "Standard VI(A)", "Standard VI(B)", "Standard VI(C)", "Conflicts of Interest"] },
  { topicId: "standard-7-responsibilities", phrases: ["Conduct as Participants in CFA Institute Programs", "Reference to CFA Institute", "CFA Program", "Chartered Financial Analyst Designation", "Standard VII(A)", "Standard VII(B)"] },
  { topicId: "gips", phrases: ["GIPS", "Global Investment Performance", "composite", "verification", "verified"] },
];

const LOS_KEYWORD_RULES = [
  { topicId: "code-standards-intro", keywords: ["six components", "seven standards", "role of a code of ethics", "professional conduct program", "professional conduct statement", "sub-sections of each"] },
  { topicId: "ethics-trust", keywords: ["explain ethics", "describe the ethical", "define a profession"] },
];

export function classifyEthics(explanationText, los) {
  const normalizedBody = (explanationText || "").replace(/\s+/g, " ");
  for (const rule of PHRASE_RULES) {
    for (const phrase of rule.phrases) {
      if (normalizedBody.toLowerCase().includes(phrase.toLowerCase())) {
        return rule.topicId;
      }
    }
  }
  const lowerLos = (los || "").toLowerCase();
  for (const rule of LOS_KEYWORD_RULES) {
    if (rule.keywords.some((kw) => lowerLos.includes(kw))) {
      return rule.topicId;
    }
  }
  return null;
}

export function mergeQuestionsAndSolutions(questions, solutions) {
  const solutionsByNumber = new Map(solutions.map((s) => [s.number, s]));
  const merged = [];
  for (const q of questions) {
    const solution = solutionsByNumber.get(q.number);
    if (!solution) throw new Error(`no solution found for question ${q.number}`);
    if (solution.answer === null) continue;
    merged.push({
      stem_en: q.stem_en,
      choices_en: q.choices_en,
      answer: solution.answer,
      explanation_en: solution.explanation_en,
      los: solution.los,
    });
  }
  return merged;
}

export function renderQuestionsJs(questions) {
  return `window.TOPIC_QUESTIONS = ${JSON.stringify(questions, null, 2)};\n`;
}

export function runImport({ questionsDocxPath, solutionsDocxPath, projectRoot }) {
  const fullQuestionsText = execFileSync("textutil", ["-convert", "txt", "-stdout", questionsDocxPath], {
    maxBuffer: 1024 * 1024 * 20,
  }).toString();
  const solutionsText = execFileSync("textutil", ["-convert", "txt", "-stdout", solutionsDocxPath], {
    maxBuffer: 1024 * 1024 * 20,
  }).toString();

  const ethicsSection = extractSection(fullQuestionsText, "职业道德", "组合管理");
  const questions = parseQuestions(ethicsSection);
  const solutions = parseSolutions(solutionsText);
  const merged = mergeQuestionsAndSolutions(questions, solutions);

  const byTopic = new Map(TOPICS.map((t) => [t.id, []]));
  const unclassified = [];
  merged.forEach((question, i) => {
    const topicId = classifyEthics(question.explanation_en, question.los);
    const withId = { id: `imported-${String(i + 1).padStart(3, "0")}`, ...question, explanation_zh: "" };
    if (topicId && byTopic.has(topicId)) {
      byTopic.get(topicId).push(withId);
    } else {
      unclassified.push(withId);
    }
  });

  for (const [topicId, topicQuestions] of byTopic) {
    const path = `${projectRoot}/topics/${topicId}/questions.js`;
    writeFileSync(path, renderQuestionsJs(topicQuestions));
    console.log(`wrote ${topicQuestions.length} questions to ${path}`);
  }

  if (unclassified.length > 0) {
    console.log(`\n${unclassified.length} questions could not be classified:`);
    for (const q of unclassified) {
      console.log(`  - [${q.id}] LOS: ${q.los}`);
    }
  }

  const skippedCount = questions.length - merged.length;
  return { total: merged.length, unclassifiedCount: unclassified.length, skippedCount, totalQuestionsInSection: questions.length, unclassified };
}

const isMainModule = process.argv[1] && import.meta.url === `file://${process.argv[1]}`;
if (isMainModule) {
  const result = runImport({
    questionsDocxPath: "/Users/liushiming/Downloads/1000题和答案_Word版/CFA L11000题.docx",
    solutionsDocxPath: "/Users/liushiming/Downloads/1000题和答案_Word版/职业道德.docx",
    projectRoot: "/Users/liushiming/cfa-ethics-site",
  });
  console.log(
    `\nQuestions in source section: ${result.totalQuestionsInSection}, imported: ${result.total}, ` +
      `skipped (unparseable solution): ${result.skippedCount}, unclassified: ${result.unclassifiedCount}`
  );
}
```

- [ ] **Step 4: Run tests to verify they pass**

Run: `node --test tests/import-ethics-questions.test.js`
Expected: PASS — all 9 tests green. If any regex/rule test fails, adjust against the fixture text in the test file until it passes — do not touch the real docx files during this step.

- [ ] **Step 5: Run the import against the real docx files**

Run: `node scripts/import-ethics-questions.js`
Expected: 10 lines like `wrote N questions to /Users/liushiming/cfa-ethics-site/topics/<id>/questions.js`, then a printed list of any unclassified questions with their LOS text, then a final line `Total questions imported: <N>, skipped: <N>, unclassified: <N>` where total should be at or near 148.

- [ ] **Step 6: Manually resolve any unclassified questions**

If Step 5 printed unclassified questions, read each printed LOS/id, open `scripts/import-ethics-questions.js`, and add a matching phrase to the appropriate `PHRASE_RULES` or `LOS_KEYWORD_RULES` entry based on what the question is actually about (re-run `node scripts/import-ethics-questions.js` after each change). If a handful remain genuinely ambiguous after reasonable effort, leave them unclassified and note the count in the Task 8 commit — this mirrors the Quant site's import, which also tolerated a small unclassified residual.

- [ ] **Step 7: Spot-check the generated output**

Run: `grep -c '"id"' topics/standard-3-duties-clients/questions.js topics/gips/questions.js topics/ethics-trust/questions.js`
Expected: nonzero counts for each, confirming those topics received real questions.

Run: `open /Users/liushiming/cfa-ethics-site/topics/standard-3-duties-clients/index.html`
Expected: the 练习题 section shows real CFA questions with English stems; answering one shows correct/incorrect coloring and an English explanation (`explanation_zh` is empty — expected, out of scope for this plan).

- [ ] **Step 8: Commit**

```bash
git add scripts/import-ethics-questions.js tests/import-ethics-questions.test.js topics/*/questions.js
git commit -m "Import and classify 148 real CFA Ethics questions from source docx files"
```

---

### Task 8: Final integration walkthrough

**Files:** none (verification only; fixes are follow-up commits if issues are found)

**Interfaces:** none — this task exercises everything built in Tasks 1-7 end to end.

- [ ] **Step 1: Run the full automated test suite**

Run: `node --test tests/*.test.js`
Expected: all tests from `progress.test.js` and `import-ethics-questions.test.js` pass (at least 16 tests total).

- [ ] **Step 2: Walk the homepage → topic → quiz → reload flow**

Run: `open /Users/liushiming/cfa-ethics-site/index.html`

- Confirm all 10 topics are listed in the fixed order from Global Constraints.
- Click into `topics/standard-1-professionalism/index.html`. Expected: heading, all five content sections populated with real Chinese content, real imported questions in 练习题.
- Answer 2-3 questions. Expected: immediate color feedback, bilingual explanation area (English populated, Chinese blank), 正确率 line updates after each answer.
- Reload the page. Expected: 正确率 shows the same percentage as before reload (confirms `localStorage` persistence survived a reload).

- [ ] **Step 3: Verify export/import round-trip**

On the homepage, click "导出进度 JSON" — confirm a `cfa-ethics-progress.json` downloads and contains the `standard-1-professionalism` question attempts from Step 2. Open DevTools console, run `localStorage.clear()`, reload the homepage — confirm 正确率 on `topics/standard-1-professionalism/index.html` now shows "还没做题". Use "导入进度 JSON" to re-import the exported file — confirm the original 正确率 reappears after reload.

- [ ] **Step 4: Spot-check question/answer pairing across 5 topics**

Open one topic page each for `ethics-trust`, `standard-2-integrity-markets`, `standard-4-duties-employers`, `standard-6-conflicts-interest`, and `gips`. For each, read the first question's stem, click through all three choices' explanations are visible, and confirm the marked-correct choice's explanation text starts with "Correct because" and is topically consistent with that page's Standard (e.g. a `gips` question should reference GIPS/composites, not an unrelated Standard).

- [ ] **Step 5: Record final counts**

Note in the commit message: total questions imported, unclassified count (if nonzero), and skipped count from Task 7. Filling `explanation_zh` across all imported questions is explicitly out of scope for this plan, to be done in follow-up sessions.

- [ ] **Step 6: Commit**

```bash
cd /Users/liushiming/cfa-ethics-site
git add -A
git status
git commit -m "Complete v1: verified end-to-end walkthrough" --allow-empty
```
