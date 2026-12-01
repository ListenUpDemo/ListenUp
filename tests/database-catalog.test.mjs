import assert from "node:assert/strict";
import { readFile, readdir } from "node:fs/promises";
import { stripTypeScriptTypes } from "node:module";
import test from "node:test";
import stories from "../src/data/mock/us-lessons.json" with { type: "json" };
import imported from "../src/data/mock/imported-exercises.json" with { type: "json" };

test("SQL grading catalog matches the current and legacy lessons", async () => {
  const legacy = await readFile(
    new URL("../src/data/mock/legacyLessons.ts", import.meta.url),
    "utf8",
  );
  const source = stripTypeScriptTypes(
    legacy.replaceAll("import.meta.env.BASE_URL", '"/"'),
  );
  const { lessons: legacyLessons } = await import(
    "data:text/javascript;base64," + Buffer.from(source).toString("base64")
  );
  const migrations = new URL("../supabase/migrations/", import.meta.url);
  const ipaMigration = (await readdir(migrations)).find((name) =>
    name.endsWith("_sync_ipa_catalog.sql"),
  );
  assert.ok(ipaMigration, "The IPA catalog migration is required");
  const sql = await Promise.all(
    ["20261130104722_listenup.sql", ipaMigration].map((file) =>
      readFile(new URL(file, migrations), "utf8"),
    ),
  );
  const catalogSql = sql
    .flatMap(
      (migration) =>
        migration.match(/insert into listenup_private\.questions[^;]+;/g) ?? [],
    )
    .join("\n");
  const actual = Array.from(
    catalogSql.matchAll(/\('([\w-]+)', '([\w-]+)', (\d+), (\d+)\)/g),
    ([, lesson, question, options, answer]) => [
      lesson,
      question,
      +options,
      +answer,
    ],
  );
  const expected = [...stories, ...legacyLessons, ...imported].flatMap(
    ({ id, questions }) =>
      questions.map(({ id: question, options, answer }, index) => [
        id,
        question ?? `${id}-${index + 1}`,
        options.length,
        answer,
      ]),
  );
  assert.deepEqual(actual, expected);
  const lessonRows = sql.flatMap((migration) =>
    Array.from(
      (migration.match(/insert into listenup_private\.lessons[^;]+;/) ?? [
        "",
      ])[0].matchAll(/\('([\w-]+)'\)/g),
      ([, id]) => id,
    ),
  );
  assert.deepEqual(
    lessonRows,
    [...stories, ...legacyLessons, ...imported].map(({ id }) => id),
  );
});
