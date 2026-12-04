import type { Question } from "../../types";

export default function QuestionPrompt({ question }: { question: Question }) {
  const { prompt, pronunciationTarget } = question;
  if (!pronunciationTarget) return prompt;
  const quote = prompt.indexOf(`“${pronunciationTarget}`);
  if (quote < 0) return prompt;
  const start = quote + 1;
  const end = start + pronunciationTarget.length;
  return (
    <>
      {prompt.slice(0, start)}
      <mark className="pronunciation-target">{prompt.slice(start, end)}</mark>
      {prompt.slice(end)}
    </>
  );
}
