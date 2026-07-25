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
