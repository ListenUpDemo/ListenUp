import { useParams, useSearchParams, Link } from "react-router-dom";
import { useRef } from "react";
import {
  Trophy,
  ArrowRight,
  RotateCcw,
  CheckCircle2,
  XCircle,
} from "lucide-react";
import { useApp } from "../app/providers/AppProvider";
import { allLessons } from "../data/mock/lessons";
import { EmptyState } from "../components/ui";
import AudioPlayer from "../components/audio/AudioPlayer";
import type { AudioControls } from "../components/audio/AudioPlayer";
import { questionClip } from "../data/mock/questionClips";
import QuestionPrompt from "../components/exercises/QuestionPrompt";
import { useLanguage } from "../app/providers/LanguageProvider";

const ignoreTime = () => {};

export default function Result() {
  const { t, language } = useLanguage();
  const controlsRef = useRef<AudioControls>(null);
  const { lessonId } = useParams();
  const [params] = useSearchParams();
  const { attempts } = useApp();
  const lesson = allLessons.find((l) => l.id === lessonId);
  const attemptId = params.get("attempt");
  const attempt = [...attempts]
    .reverse()
    .find((a) => a.lessonId === lessonId && (!attemptId || a.id === attemptId));
  if (!lesson || !attempt)
    return (
      <EmptyState
        title={t("Chưa có kết quả bài này", "No results yet")}
        description={t(
          "Hoàn thành bài luyện nghe để xem điểm và giải thích.",
          "Complete the challenge to see your score and answer explanations.",
        )}
        action={
          <Link
            className="btn btn-primary"
            to={lesson ? `/practice/${lesson.id}` : "/lessons"}
          >
            {t("Bắt đầu luyện nghe", "Start listening")}
          </Link>
        }
      />
    );
  const percent = Math.round((attempt.score / attempt.total) * 100);
  return (
    <>
      <div className="result-hero card">
        <div className="trophy-icon">
          <Trophy size={43} />
        </div>
        <span className="eyebrow">
          {t("THÊM MỘT BƯỚC TIẾN MỚI", "TRIP UPDATE")}
        </span>
        <h1>
          {percent >= 80
            ? t("Bạn đã làm rất tốt!", "Well done!")
            : t(
                "Mỗi lần nghe, một lần tiến bộ!",
                "Every listen takes you a little further.",
              )}
        </h1>
        <p>
          {t("Bạn đã hoàn thành bài ", "You completed ")}
          <strong lang="en">{lesson.title}</strong>.
        </p>
        <div
          className="score-ring"
          style={{
            background: `conic-gradient(var(--primary) ${percent}%, #e9eff8 0)`,
          }}
        >
          <div>
            <strong>{percent}%</strong>
            <span>
              {attempt.score}/{attempt.total}
              {t(" câu đúng", " correct")}
            </span>
          </div>
        </div>
        <div className="result-actions">
          <Link className="btn btn-secondary" to={`/practice/${lesson.id}`}>
            <RotateCcw size={17} />
            {t(" Luyện lại bài này", " Play this challenge again")}
          </Link>
          <Link className="btn btn-primary" to="/lessons">
            {t("Khám phá bài tiếp theo ", "Explore the next challenge ")}
            <ArrowRight size={17} />
          </Link>
        </div>
      </div>
      <div className="section-heading">
        <h2>{t("Cùng xem lại đáp án", "Review your answers")}</h2>
        <span className="muted">
          {new Date(attempt.completedAt).toLocaleString(language)}
        </span>
      </div>
      <AudioPlayer
        src={lesson.audioUrl}
        controlsRef={controlsRef}
        onTimeChange={ignoreTime}
      />
      <div className="result-review">
        {lesson.questions.map((q, i) => {
          const correct = attempt.answers[q.id] === q.answer;
          const clip = questionClip(lesson, q.id);
          return (
            <article className="card review-card" key={q.id}>
              <h3>
                {correct ? (
                  <CheckCircle2 className="text-green" size={21} />
                ) : (
                  <XCircle className="text-red" size={21} />
                )}{" "}
                <span lang="en">
                  {i + 1}. <QuestionPrompt question={q} />
                </span>
              </h3>
              <p>
                {t("Câu trả lời của bạn:", "Your answer:")}{" "}
                <strong className={correct ? "text-green" : "text-red"}>
                  {q.options[attempt.answers[q.id]] ||
                    t("Chưa trả lời", "Unanswered")}{" "}
                  ·{" "}
                  {correct ? t("Đúng", "Correct") : t("Chưa đúng", "Incorrect")}
                </strong>
              </p>
              {!correct && (
                <p>
                  {t("Đáp án đúng: ", "Correct answer: ")}
                  <strong>{q.options[q.answer]}</strong>
                </p>
              )}
              <p className="review-explanation" lang="vi">
                {q.explanation}
              </p>
              {clip && (
                <button
                  type="button"
                  className="btn btn-secondary btn-small"
                  onClick={() => controlsRef.current?.playClip(clip)}
                  aria-label={t(
                    `Nghe lại đoạn của câu ${i + 1}`,
                    `Listen again to question ${i + 1}'s clip`,
                  )}
                >
                  <RotateCcw size={16} /> {t("Nghe lại", "Listen again")}
                </button>
              )}
            </article>
          );
        })}
      </div>
      <Link className="text-link result-dashboard" to="/dashboard">
        {t("Xem tiến độ của bạn ", "View your travel log ")}
        <ArrowRight size={17} />
      </Link>
    </>
  );
}
