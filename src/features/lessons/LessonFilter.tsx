import { useLanguage } from "../../app/providers/LanguageProvider";
import { Search, SlidersHorizontal } from "lucide-react";
import { Input } from "../../components/ui";
import { topics, levelLabels, levelLabelsEn } from "../../data/mock/lessons";
export interface Filters {
  search: string;
  level: string;
  topic: string;
}
export default function LessonFilter({
  filters,
  onChange,
}: {
  filters: Filters;
  onChange: (filters: Filters) => void;
}) {
  const { t, language } = useLanguage();
  return (
    <div className="lesson-filters">
      <div className="search-field">
        <Search size={19} />
        <Input
          aria-label={t("Tìm bài học", "Search challenges")}
          placeholder={t(
            "Tìm một bài nghe bạn yêu thích…",
            "Find a listening challenge…",
          )}
          value={filters.search}
          onChange={(e) => onChange({ ...filters, search: e.target.value })}
        />
      </div>
      <div className="select-field">
        <SlidersHorizontal size={17} />
        <select
          aria-label={t("Lọc theo trình độ", "Filter by level")}
          value={filters.level}
          onChange={(e) => onChange({ ...filters, level: e.target.value })}
        >
          <option value="">{t("Tất cả trình độ", "All levels")}</option>
          {Object.entries(language === "en" ? levelLabelsEn : levelLabels).map(
            ([level, label]) => (
              <option key={level} value={level}>
                {level} · {label}
              </option>
            ),
          )}
        </select>
      </div>
      <select
        className="input"
        aria-label={t("Lọc theo chủ đề", "Filter by topic")}
        value={filters.topic}
        onChange={(e) => onChange({ ...filters, topic: e.target.value })}
      >
        <option value="">{t("Tất cả chủ đề", "All topics")}</option>
        {topics.map((topic) => (
          <option key={topic.slug} value={topic.slug}>
            {t(topic.name, topic.nameEn)}
          </option>
        ))}
      </select>
    </div>
  );
}
