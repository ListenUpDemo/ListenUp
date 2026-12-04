import { useId } from "react";
import { useLanguage } from "../../app/providers/LanguageProvider";
import { CheckCircle2, XCircle, Lightbulb } from "lucide-react";
import type { Question } from "../../types";
import QuestionPrompt from "./QuestionPrompt";
export default function QuestionCard({
  question,
  index,
  value,
  checked,
  inactive = false,
  onChange,
}: {
  question: Question;
  index: number;
  value: number | undefined;
  checked: boolean;
  inactive?: boolean;
  onChange: (value: number) => void;
}) {
  const { t } = useLanguage();
  const instructionId = useId();
  const canAnswer = !checked && !inactive;
  const letters = question.options
    .map((_, index) => String.fromCharCode(65 + index))
    .join(", ");
  return (
    <div className="question-card card">
      <span className="eyebrow">
        {t("CÂU HỎI ", "QUESTION ")}
        {index + 1}
      </span>
      <fieldset aria-describedby={canAnswer ? instructionId : undefined}>
        <legend lang="en">
          <QuestionPrompt question={question} />
        </legend>
        {canAnswer && (
          <p className="question-instruction" id={instructionId}>
            {t(
              `Nghe audio và chọn đáp án đúng nhất (${letters}), rồi bấm Kiểm tra đáp án.`,
              `Listen and choose the best answer (${letters}), then select Check answer.`,
            )}
          </p>
        )}
        <div className="answer-options">
          {question.options.map((option, i) => (
            <label
              key={option}
              className={`answer-option ${value === i ? "selected" : ""} ${checked && i === question.answer ? "correct" : ""} ${checked && value === i && i !== question.answer ? "incorrect" : ""}`}
            >
              <input
                type="radio"
                name={question.id}
                value={i}
                checked={value === i}
                disabled={!canAnswer}
                onChange={() => onChange(i)}
              />
              <span className="option-letter">
                {String.fromCharCode(65 + i)}
              </span>
              <span lang="en">{option}</span>
              {checked && i === question.answer ? (
                <CheckCircle2 size={20} />
              ) : checked && value === i ? (
                <XCircle size={20} />
              ) : null}
            </label>
          ))}
        </div>
      </fieldset>
      {checked && (
        <div
          className={`answer-feedback ${value === question.answer ? "correct-feedback" : "incorrect-feedback"}`}
          role="status"
        >
          <strong>
            {value === question.answer ? (
              <CheckCircle2 size={19} />
            ) : (
              <XCircle size={19} />
            )}{" "}
            {value === question.answer
              ? t(
                  "Chính xác! Bạn nghe tốt lắm.",
                  "Correct! You heard it right.",
                )
              : t(
                  `Chưa đúng. Đáp án đúng là ${question.options[question.answer]}.`,
                  `Incorrect. The correct answer is ${question.options[question.answer]}.`,
                )}
          </strong>
          <p lang="vi">
            <Lightbulb size={16} />
            {question.explanation}
          </p>
        </div>
      )}
    </div>
  );
}
