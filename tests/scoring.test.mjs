import test from "node:test";
import assert from "node:assert/strict";
import {
  compareLevels,
  gradeAnswers,
  normalizeSearch,
  sortByLevel,
} from "../src/utils/scoring.mjs";
const questions = [
  { id: "q1", answer: 0 },
  { id: "q2", answer: 2 },
  { id: "q3", answer: 1 },
];
test("grading counts option zero and does not count unanswered questions", () => {
  assert.equal(gradeAnswers(questions, { q1: 0, q2: 1 }), 1);
  assert.equal(gradeAnswers(questions, {}), 0);
  assert.equal(gradeAnswers(questions, { q1: 0, q2: 2, q3: 1 }), 3);
});
test("search matches Vietnamese with or without accents and case", () => {
  assert.equal(normalizeSearch("  Đời sống & CÀ PHÊ  "), "doi song & ca phe");
  assert.ok(normalizeSearch("Gọi cà phê").includes(normalizeSearch("CA PHE")));
});
test("compareLevels and sortByLevel sort A1 to B2 stably", () => {
  assert.ok(compareLevels("A1", "A2") < 0);
  assert.ok(compareLevels("A2", "B1") < 0);
  assert.ok(compareLevels("B1", "B2") < 0);
  assert.equal(compareLevels("B1", "B1"), 0);
  const items = [
    { id: "b1-first", level: "B1" },
    { id: "a2-first", level: "A2" },
    { id: "b2-first", level: "B2" },
    { id: "a1-first", level: "A1" },
    { id: "a2-second", level: "A2" },
    { id: "b1-second", level: "B1" },
  ];
  assert.deepEqual(
    sortByLevel(items).map(({ id }) => id),
    ["a1-first", "a2-first", "a2-second", "b1-first", "b1-second", "b2-first"],
  );
  assert.deepEqual(
    sortByLevel(
      items.map((item) => ({ meta: item })),
      (entry) => entry.meta.level,
    ).map((entry) => entry.meta.id),
    ["a1-first", "a2-first", "a2-second", "b1-first", "b1-second", "b2-first"],
  );
});
