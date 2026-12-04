import { useLanguage } from "../app/providers/LanguageProvider";
import { Link, useLocation } from "react-router-dom";
import {
  ArrowRight,
  Headphones,
  Target,
  BookOpen,
  Clock3,
  Sparkles,
} from "lucide-react";
import { useApp } from "../app/providers/AppProvider";
import { allLessons, lessons } from "../data/mock/lessons";
import { LessonCard, StatCard } from "../components/ui";
import ProgressChart from "../features/progress/ProgressChart";
export default function Dashboard() {
  const { t, language } = useLanguage();
  const { attempts, profile, journey } = useApp();
  const isProgress = useLocation().pathname === "/progress";
  const unique = new Set(attempts.map((a) => a.lessonId)).size;
  const total = attempts.reduce((n, a) => n + a.total, 0);
  const score = attempts.reduce((n, a) => n + a.score, 0);
  const minutes = Math.floor(attempts.reduce((n, a) => n + a.seconds, 0) / 60);
  const next = journey.next?.stages[0].lesson ?? lessons[0];
  return (
    <>
      <div className="page-heading dashboard-heading">
        <span className="eyebrow">
          {t("MỖI NGÀY MỘT BƯỚC TIẾN", "YOUR TRIP SO FAR")}
        </span>
        <h1>
          {isProgress
            ? t("Tiến độ học tập", "Progress")
            : t(
                `Chào ${profile.name}, cùng nghe nhé!`,
                `Welcome to your travel log, ${profile.name}!`,
              )}
        </h1>
        <p>
          {isProgress
            ? t(
                "Nhìn lại những gì bạn đã làm được và tiếp tục hành trình.",
                "See how far you’ve traveled and pick up where you left off.",
              )
            : t(
                "Dành một chút thời gian cho tiếng Anh hôm nay.",
                "Make time for a listening challenge today.",
              )}
        </p>
      </div>
      <div className="stats-grid">
        <StatCard
          icon={<BookOpen size={21} />}
          label={t("Bài đã hoàn thành", "Challenges completed")}
          value={unique}
          note={t("Từ các lượt đã nộp", "From submitted attempts")}
        />
        <StatCard
          icon={<Target size={21} />}
          label={t("Độ chính xác", "Accuracy")}
          value={`${total ? Math.round((score / total) * 100) : 0}%`}
          note={t(
            `${score}/${total} câu trả lời đúng`,
            `${score}/${total} correct answers`,
          )}
        />
        <StatCard
          icon={<Clock3 size={21} />}
          label={t("Thời gian làm bài", "Time spent practicing")}
          value={t(`${minutes} phút`, `${minutes} min`)}
          note={t(
            "Tổng thời gian các lượt đã nộp",
            "Total time across submitted attempts",
          )}
        />
      </div>
      <ProgressChart attempts={attempts} />
      {!isProgress && (
        <div className="dashboard-banner">
          <div>
            <span className="eyebrow">
              <Sparkles size={15} />
              {t(" GỢI Ý DÀNH CHO BẠN", " YOUR NEXT STOP")}
            </span>
            <h2>{next.title}</h2>
            <p>
              {t(
                "Một cuộc hội thoại nhỏ đang chờ bạn.",
                "A new conversation is waiting for you.",
              )}
            </p>
            <Link className="btn btn-primary" to={`/practice/${next.id}`}>
              {t("Luyện nghe ngay ", "Start listening ")}
              <ArrowRight size={17} />
            </Link>
          </div>
          <Headphones size={108} strokeWidth={1} />
        </div>
      )}
      <div className="section-heading">
        <h2>
          {isProgress
            ? t("Lịch sử luyện tập", "Practice history")
            : t("Hoạt động gần đây", "Recent activity")}
        </h2>
        <span className="muted">
          {attempts.length}
          {t(" lượt hoàn thành", " completed attempts")}
        </span>
      </div>
      {attempts.length ? (
        <div className="history-list">
          {[...attempts].reverse().map((a) => {
            const lesson = allLessons.find((l) => l.id === a.lessonId);
            const details = (
              <>
                <span className="stat-icon">
                  <Headphones size={20} />
                </span>
                <div>
                  <strong>
                    {lesson?.title ??
                      t(
                        "Bài học trên thiết bị khác",
                        "Challenge from another device",
                      )}
                  </strong>
                  <small>
                    {new Date(a.completedAt).toLocaleString(language)}
                  </small>
                </div>
                <span className="badge level-A1">
                  {a.score}/{a.total}
                  {t(" đúng", " correct")}
                </span>
              </>
            );
            return lesson ? (
              <Link
                className="history-item card"
                key={a.id}
                to={`/practice/${a.lessonId}/result?attempt=${a.id}`}
              >
                {details}
                <ArrowRight size={17} />
              </Link>
            ) : (
              <div className="history-item card" key={a.id}>
                {details}
              </div>
            );
          })}
        </div>
      ) : (
        <div className="empty-history card">
          <Headphones size={30} />
          <h3>
            {t("Hành trình của bạn bắt đầu từ đây", "Your trip starts here")}
          </h3>
          <p>
            {t(
              "Chưa có bài đã hoàn thành. Chọn một bài nghe để tạo dấu mốc đầu tiên.",
              "Choose a challenge to add your first stop to the log.",
            )}
          </p>
          <Link className="text-link" to="/lessons">
            {t("Khám phá bài học ", "Explore challenges ")}
            <ArrowRight size={16} />
          </Link>
        </div>
      )}
      {!isProgress && (
        <>
          <div className="section-heading">
            <h2>{t("Thử một chủ đề mới", "Try a new topic")}</h2>
          </div>
          <div className="lesson-grid dashboard-lessons">
            {lessons.slice(0, 2).map((l) => (
              <LessonCard lesson={l} key={l.id} />
            ))}
          </div>
        </>
      )}
    </>
  );
}
