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

// textutil sometimes emits Unicode line/paragraph separator control characters
// instead of a plain "\n" for paragraphs that originally contained embedded
// equation objects. Those characters can't appear literally inside a regex
// literal (they're JS LineTerminators), so normalize via char codes instead.
const LINE_SEPARATOR = String.fromCharCode(0x2028);
const PARAGRAPH_SEPARATOR = String.fromCharCode(0x2029);

export function parseSolutions(rawText) {
  const text = rawText.split(LINE_SEPARATOR).join("\n").split(PARAGRAPH_SEPARATOR).join("\n");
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
  { topicId: "standard-1-professionalism", phrases: ["Knowledge of the Law", "Independence and Objectivity", "Misrepresentation", "Misconduct", "Standard I(A)", "Standard I(B)", "Standard I(C)", "Standard I(D)", "gift, benefit, or consideration from a client"] },
  { topicId: "standard-2-integrity-markets", phrases: ["Material Nonpublic Information", "Nonpublic Material Information", "Market Manipulation", "artificially inflate", "distort prices", "Standard II(A)", "Standard II(B)"] },
  { topicId: "standard-3-duties-clients", phrases: ["Loyalty, Prudence, and Care", "Loyalty, Prudence and Care", "Fair Dealing", "Suitability", "Performance Presentation", "Preservation of Confidentiality", "Standard III(A)", "Standard III(B)", "Standard III(C)", "Standard III(D)", "Standard III(E)"] },
  { topicId: "standard-4-duties-employers", phrases: ["Additional Compensation Arrangements", "Responsibilities of Supervisors", "Standard IV(A)", "Standard IV(B)", "Standard IV(C)", "Loyalty"] },
  { topicId: "standard-5-investment-analysis", phrases: ["Diligence and Reasonable Basis", "Communication with Clients", "Record Retention", "Standard V(A)", "Standard V(B)", "Standard V(C)"] },
  { topicId: "standard-6-conflicts-interest", phrases: ["Disclosure of Conflicts", "Priority of Transactions", "Referral Fees", "precedence over", "Standard VI(A)", "Standard VI(B)", "Standard VI(C)", "Conflicts of Interest"] },
  { topicId: "standard-7-responsibilities", phrases: ["Conduct as Participants in CFA Institute Programs", "Reference to CFA Institute", "CFA Program", "Chartered Financial Analyst Designation", "Standard VII(A)", "Standard VII(B)"] },
  { topicId: "gips", phrases: ["GIPS", "G!PS", "Global Investment Performance", "composite", "verification", "verified"] },
];

const LOS_KEYWORD_RULES = [
  { topicId: "code-standards-intro", keywords: ["six components", "seven standards", "role of a code of ethics", "professional conduct program", "professional conduct statement", "sub-sections of each"] },
  { topicId: "ethics-trust", keywords: ["explain ethics", "describe the ethical", "define a profession"] },
  { topicId: "gips", keywords: ["gips standards were created", "claim compliance", "benefits from compliance"] },
];

export function classifyEthics(explanationText, los) {
  // Collapse both whitespace runs and the space some conversions insert
  // between a Standard's roman numeral and its lettered sub-part, e.g.
  // "Standard II (A)" -> "Standard II(A)", so both spacings match the
  // same phrase list entry.
  const normalizedBody = (explanationText || "")
    .replace(/\s+/g, " ")
    .replace(/(Standard\s+[IVX]+)\s+(\([A-D]\))/gi, "$1$2");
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
