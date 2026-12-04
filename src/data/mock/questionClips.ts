import clips from "./question-clips.json";
import type { AudioClip, Lesson } from "../../types";

const catalog: Record<string, number[][]> = clips;

export function questionClip(
  lesson: Lesson,
  questionId: string,
): AudioClip | undefined {
  const index = lesson.questions.findIndex(({ id }) => id === questionId);
  const timing = catalog[lesson.id]?.[index];
  if (!timing) return undefined;
  const [start, end] = timing;
  return { start, end };
}
