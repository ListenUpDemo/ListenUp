import { useLanguage } from "../../app/providers/LanguageProvider";
import type { Attempt } from "../../types";
export default function ProgressChart({ attempts }: { attempts: Attempt[] }) {
  const { t, language } = useLanguage();
  const days = Array.from({ length: 7 }, (_, i) => {
    const date = new Date();
    date.setDate(date.getDate() - 6 + i);
    const count = attempts.filter(
      (a) => new Date(a.completedAt).toDateString() === date.toDateString(),
    ).length;
    return {
      label: date.toLocaleDateString(language, { weekday: "short" }),
      date: date.toLocaleDateString(language),
      count,
    };
  });
  const max = Math.max(3, ...days.map((d) => d.count));
  return (
    <div className="card chart-card">
      <div className="flex-between">
        <h2>{t("Nhịp học của bạn", "Practice activity")}</h2>
        <span className="badge neutral">
          {t("7 ngày gần nhất", "Last 7 days")}
        </span>
      </div>
      <p className="muted">
        {t(
          "Số lượt hoàn thành bài nghe mỗi ngày",
          "Listening challenges completed per day",
        )}
      </p>
      <div
        className="chart"
        role="img"
        aria-label={days
          .map((d) =>
            t(`${d.date}: ${d.count} lượt`, `${d.date}: ${d.count} attempts`),
          )
          .join("; ")}
      >
        {days.map((d, i) => (
          <div key={d.date} className="chart-column">
            <span>{d.count}</span>
            <div className="chart-track">
              <div
                className={i === 6 ? "today" : ""}
                style={{ height: `${(d.count / max) * 100}%` }}
              />
            </div>
            <small>{d.label}</small>
          </div>
        ))}
      </div>
      {!attempts.length && (
        <p className="chart-note">
          {t(
            "Hoàn thành bài nghe đầu tiên để bắt đầu biểu đồ của bạn.",
            "Complete a challenge to start your chart.",
          )}
        </p>
      )}
    </div>
  );
}
