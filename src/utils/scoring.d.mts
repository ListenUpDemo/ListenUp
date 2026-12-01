import type { Level, Question } from "../types";
export function gradeAnswers(
  questions: Question[],
  answers: Record<string, number>,
): number;
export function normalizeSearch(value: string): string;
export function compareLevels(a: Level, b: Level): number;
export function sortByLevel<T extends { level: Level }>(
  items: readonly T[],
): T[];
export function sortByLevel<T>(
  items: readonly T[],
  getLevel: (item: T) => Level,
): T[];
