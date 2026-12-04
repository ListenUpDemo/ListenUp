import { useLanguage } from "../app/providers/LanguageProvider";
import TopicJourney from "../features/adventure/TopicJourney";

export default function Topics() {
  const { t } = useLanguage();
  return (
    <div className="container page-content topic-journey-page">
      <div className="page-heading">
        <h1>{t("Lộ trình bài luyện", "Challenge route")}</h1>
        <p>
          {t(
            "Mỗi điểm dừng là một bài. Hoàn thành bài đang mở để đi tiếp.",
            "Each stop is a challenge. Complete it to unlock the next stop.",
          )}
        </p>
      </div>
      <TopicJourney />
    </div>
  );
}
