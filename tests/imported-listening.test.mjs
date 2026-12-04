import assert from "node:assert/strict";
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import test from "node:test";
import lessons from "../src/data/mock/imported-exercises.json" with { type: "json" };
import clips from "../src/data/mock/question-clips.json" with { type: "json" };
import { importedTopics } from "../src/data/mock/importedTopic.ts";
import { compareLevels, sortByLevel } from "../src/utils/scoring.mjs";

const media = new URL("../src/data/imported-media/", import.meta.url);

test("the imported catalog uses each of the 11 archive topics", () => {
  const topics = new Set(importedTopics.map(({ slug }) => slug));
  assert.equal(topics.size, 11);
  assert.deepEqual(new Set(lessons.map(({ topic }) => topic)), topics);
  assert.equal(lessons.filter(({ topic }) => topic === "cafes").length, 3);
  assert.equal(
    lessons.filter(({ topic }) => topic === "transport-and-travel").length,
    8,
  );
});

test("IPA listening lessons sort in ascending A1 -> A2 -> B1 order", () => {
  const ordered = sortByLevel(
    importedTopics.flatMap(({ slug }) =>
      lessons.filter(({ topic }) => topic === slug),
    ),
  );
  assert.equal(ordered.length, 43);
  for (let i = 1; i < ordered.length; i++) {
    assert.ok(compareLevels(ordered[i - 1].level, ordered[i].level) <= 0);
  }
  assert.deepEqual(
    ordered.slice(0, 2).map(({ id, level }) => [id, level]),
    [
      ["ipa-46-how-about-a-drink", "A1"],
      ["ipa-conversation-1-talking-about-pets", "A1"],
    ],
  );
  assert.equal(ordered.filter(({ level }) => level === "A1").length, 2);
  assert.equal(ordered.filter(({ level }) => level === "A2").length, 23);
  assert.equal(ordered.filter(({ level }) => level === "B1").length, 18);
});

test("IPA listening lessons have unique IDs and valid answer choices", () => {
  assert.equal(lessons.length, 43);
  assert.equal(new Set(lessons.map(({ id }) => id)).size, lessons.length);
  for (const { id, questions } of lessons) {
    assert.match(id, /^ipa-[a-z0-9-]+$/);
    assert.equal(questions.length, 2);
    assert.equal(questions.filter((q) => q.pronunciationTarget).length, 1, id);
    assert.equal(clips[id].length, questions.length, id);
    for (const {
      prompt,
      options,
      answer,
      explanation,
      pronunciationTarget,
    } of questions) {
      assert.ok(prompt && explanation, id);
      if (pronunciationTarget)
        assert.ok(prompt.includes(`“${pronunciationTarget}”`), id);
      assert.equal(options.length, 3, id);
      assert.equal(new Set(options).size, options.length, id);
      assert.ok(Number.isInteger(answer) && options[answer], id);
    }
  }
});

test(
  "local MP3s and transcripts match the IPA lesson catalog",
  {
    skip: !existsSync(media) && "Local MP3 archive has not been imported",
  },
  () => {
    const audioFiles = readdirSync(media).filter((file) =>
      file.endsWith(".mp3"),
    );
    assert.deepEqual(
      audioFiles.sort(),
      lessons.map(({ id }) => `${id}.mp3`).sort(),
    );
    for (const { id, questions } of lessons) {
      assert.ok(statSync(new URL(`${id}.mp3`, media)).size > 0, id);
      const { duration } = JSON.parse(
        readFileSync(new URL(`${id}.meta.json`, media)),
      );
      const lines = JSON.parse(readFileSync(new URL(`${id}.json`, media)));
      assert.ok(duration > 0 && lines.length, id);
      let previousEnd = 0;
      for (const { start, end, text } of lines) {
        assert.ok(text.trim(), id);
        assert.ok(start >= previousEnd && end > start && end <= duration, id);
        previousEnd = end;
      }
      for (const [index, [start, end]] of clips[id].entries()) {
        assert.ok(start >= 0 && start < end && end <= duration, id);
        assert.ok(
          lines.some((line) => line.start === start),
          id,
        );
        assert.ok(
          lines.some((line) => line.end === end),
          id,
        );
        const { pronunciationTarget } = questions[index];
        if (pronunciationTarget) {
          const excerpt = lines
            .filter((line) => line.start >= start && line.end <= end)
            .map((line) => line.text)
            .join(" ");
          assert.ok(
            excerpt.toLowerCase().includes(pronunciationTarget.toLowerCase()),
            id,
          );
        }
      }
    }
  },
);
