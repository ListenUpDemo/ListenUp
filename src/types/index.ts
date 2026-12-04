export type Level = "A1" | "A2" | "B1" | "B2";
export interface AudioClip {
  start: number;
  end: number;
}
export interface TranscriptLine {
  start: number;
  end: number;
  speaker: string;
  text: string;
}
export interface Question {
  id: string;
  prompt: string;
  pronunciationTarget?: string;
  options: string[];
  answer: number;
  explanation: string;
}
export interface Lesson {
  id: string;
  slug: string;
  title: string;
  description: string;
  descriptionEn: string;
  level: Level;
  topic: string;
  duration: number;
  color: string;
  icon: string;
  audioUrl: string;
  transcriptUrl: string;
  culture?: string;
  cultureEn?: string;
  pronunciation?: {
    phrase: string;
    ipa: string;
    tip: string;
    tipEn?: string;
    start: number;
    end: number;
  };
  questions: Question[];
}
export interface Attempt {
  id: string;
  lessonId: string;
  answers: Record<string, number>;
  score: number;
  total: number;
  completedAt: string;
  seconds: number;
}
export interface Profile {
  name: string;
  email: string;
  goal: number;
}
