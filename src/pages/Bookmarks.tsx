import { useLanguage } from "../app/providers/LanguageProvider";
import { Link } from "react-router-dom";
import { useApp } from "../app/providers/AppProvider";
import { allLessons } from "../data/mock/lessons";
import { EmptyState, LessonCard } from "../components/ui";
export default function Bookmarks() {
  const { t } = useLanguage();
  const { bookmarks } = useApp();
  const saved = allLessons.filter((l) => bookmarks.includes(l.id));
  const unavailable = bookmarks.length - saved.length;
  return (
    <>
      <div className="page-heading">
        <span className="eyebrow">
          {t("DÀNH CHO LẦN NGHE TIẾP THEO", "FOR YOUR NEXT LISTEN")}
        </span>
        <h1>{t("Bài học đã lưu", "Saved challenges")}</h1>
        <p>
          {t(
            `${saved.length} bài học trong bộ sưu tập của bạn.`,
            `Saved challenges in your collection: ${saved.length}.`,
          )}
        </p>
        {unavailable > 0 && (
          <p>
            {unavailable}
            {t(
              " bài đã lưu cần bộ nội dung được cài trên thiết bị khác.",
              " saved challenges need content from another device.",
            )}
          </p>
        )}
      </div>
      {saved.length ? (
        <div className="lesson-grid dashboard-lessons">
          {saved.map((l) => (
            <LessonCard lesson={l} key={l.id} />
          ))}
        </div>
      ) : (
        <EmptyState
          title={t("Giữ lại một bài nghe hay", "Save a listening challenge")}
          description={t(
            "Nhấn biểu tượng dấu trang trên bài học để lưu và nghe vào lúc bạn muốn.",
            "Select the bookmark icon to save a challenge for later.",
          )}
          action={
            <Link className="btn btn-primary" to="/lessons">
              {t("Khám phá bài học", "Explore challenges")}
            </Link>
          }
        />
      )}
    </>
  );
}
