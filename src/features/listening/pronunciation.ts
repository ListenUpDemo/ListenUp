import type { Lesson } from "../../types";

export function getPronunciationNote(lesson: Lesson) {
  if (lesson.pronunciation) {
    return {
      phrase: lesson.pronunciation.phrase,
      focus: lesson.pronunciation.ipa,
    };
  }
  const question = lesson.questions.find(
    ({ pronunciationTarget }) => pronunciationTarget,
  );
  if (!question?.pronunciationTarget) return undefined;
  return {
    phrase: question.pronunciationTarget,
    focus: question.options[question.answer],
  };
}
