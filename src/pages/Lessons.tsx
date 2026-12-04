import { useLanguage } from "../app/providers/LanguageProvider";
import {
  useSearchParams,
  useParams,
  useNavigate,
  Link,
} from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { lessons, topics } from "../data/mock/lessons";
import { LessonCard, EmptyState, Button } from "../components/ui";
import LessonFilter from "../features/lessons/LessonFilter";
import { normalizeSearch } from "../utils/scoring.mjs";
export default function Lessons() {
  const { t } = useLanguage();
  const { slug } = useParams();
  const navigate = useNavigate();
  const topic = topics.find((t) => t.slug === slug);
  const [params, setParams] = useSearchParams();
  const selectedTopic = topics.find(({ slug }) => slug === params.get("topic"));
  const filters = {
    search: params.get("q") || "",
    level: params.get("level") || "",
    topic: topic?.slug || selectedTopic?.slug || "",
  };
  const filtered = lessons.filter(
    (l) =>
      (!filters.search ||
        normalizeSearch(
          `${l.title} ${l.description} ${l.descriptionEn}`,
        ).includes(normalizeSearch(filters.search))) &&
      (!filters.level || l.level === filters.level) &&
      (!filters.topic || l.topic === filters.topic),
  );
  if (slug && !topic)
    return (
      <div className="container section">
        <EmptyState
          title={t("Không tìm thấy chủ đề", "Topic unavailable")}
          description={t(
            "Hãy khám phá các chủ đề hiện có.",
            "Explore the available topics.",
          )}
          action={
            <Link to="/topics" className="btn btn-primary">
              {t("Xem chủ đề", "View topics")}
            </Link>
          }
        />
      </div>
    );
  return (
    <div className="container page-content">
      {topic && (
        <Link className="back-link" to="/topics">
          <ArrowLeft size={16} />
          {t(" Tất cả chủ đề", " All topics")}
        </Link>
      )}
      <div className="page-heading">
        <h1>
          {topic
            ? t(topic.name, topic.nameEn)
            : t("Thư viện bài nghe", "Challenge library")}
          <span className="heading-dot">.</span>
        </h1>
        <p>
          {topic
            ? t(topic.description, topic.descriptionEn)
            : t(
                "Luyện nghe và phát âm tiếng Anh qua các tình huống đời thường.",
                "Practice English listening and pronunciation in everyday situations.",
              )}
        </p>
      </div>
      <LessonFilter
        filters={filters}
        onChange={(next) => {
          const p = new URLSearchParams();
          if (next.search) p.set("q", next.search);
          if (next.level) p.set("level", next.level);
          if (next.topic && !topic) p.set("topic", next.topic);
          if (topic && next.topic !== topic.slug) {
            navigate(
              `/lessons?${new URLSearchParams({ topic: next.topic, level: next.level, q: next.search })}`,
            );
            return;
          }
          setParams(p, { replace: true });
        }}
      />
      <div className="results-label">
        <strong>
          {filtered.length}
          {t(" bài học", " challenges")}
        </strong>
        <span>
          {t(
            "Có audio, transcript và bài tập",
            "With audio, transcripts and exercises",
          )}
        </span>
      </div>
      {filtered.length ? (
        <div className="lesson-grid">
          {filtered.map((lesson) => (
            <LessonCard key={lesson.id} lesson={lesson} />
          ))}
        </div>
      ) : (
        <EmptyState
          title={t("Chưa tìm thấy bài phù hợp", "No matching challenges")}
          description={t(
            "Thử từ khóa khác hoặc chọn lại bộ lọc nhé.",
            "Try a different search or adjust the filters.",
          )}
          action={
            <Button variant="secondary" onClick={() => setParams({})}>
              {t("Xóa bộ lọc", "Clear filters")}
            </Button>
          }
        />
      )}
    </div>
  );
}
