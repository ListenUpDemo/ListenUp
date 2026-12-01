export function gradeAnswers(questions, answers) {
  return questions.reduce(
    (score, question) =>
      score + Number(answers[question.id] === question.answer),
    0,
  );
}
export function normalizeSearch(value) {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d")
    .replace(/Đ/g, "D")
    .toLowerCase()
    .trim();
}
const LEVEL_ORDER = { A1: 0, A2: 1, B1: 2, B2: 3 };
export function compareLevels(a, b) {
  return (
    (LEVEL_ORDER[a] ?? Number.MAX_SAFE_INTEGER) -
    (LEVEL_ORDER[b] ?? Number.MAX_SAFE_INTEGER)
  );
}
export function sortByLevel(items, getLevel = (item) => item.level) {
  return [...items].sort((a, b) => compareLevels(getLevel(a), getLevel(b)));
}
