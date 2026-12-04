import { useLanguage } from "../../app/providers/LanguageProvider";
import {
  ArrowRight,
  BookOpen,
  Coffee,
  Plane,
  BriefcaseBusiness,
  Sun,
  Laptop,
  Bookmark,
  Headphones,
  SearchX,
  AlertCircle,
  LockKeyhole,
  Phone,
  ShoppingBag,
} from "lucide-react";
import type {
  ButtonHTMLAttributes,
  InputHTMLAttributes,
  ReactNode,
} from "react";
import { Link } from "react-router-dom";
import type { Lesson, Level } from "../../types";
import { useApp } from "../../app/providers/AppProvider";
import { allTopics, levelLabels, levelLabelsEn } from "../../data/mock/lessons";
export function Button({
  children,
  variant = "primary",
  className = "",
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary" | "ghost";
}) {
  return (
    <button className={`btn btn-${variant} ${className}`} {...props}>
      {children}
    </button>
  );
}
export function Input(props: InputHTMLAttributes<HTMLInputElement>) {
  return <input {...props} className={`input ${props.className || ""}`} />;
}
export function Card({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return <div className={`card ${className}`}>{children}</div>;
}
export function Badge({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return <span className={`badge ${className}`}>{children}</span>;
}
export function LevelBadge({ level }: { level: Level }) {
  const { t } = useLanguage();
  return (
    <Badge className={`level-${level}`}>
      {level} · {t(levelLabels[level], levelLabelsEn[level])}
    </Badge>
  );
}
export function TopicIcon({
  name,
  size = 24,
}: {
  name: string;
  size?: number;
}) {
  const Icon =
    (
      {
        coffee: Coffee,
        plane: Plane,
        briefcase: BriefcaseBusiness,
        sun: Sun,
        book: BookOpen,
        laptop: Laptop,
        phone: Phone,
        bag: ShoppingBag,
      } as Record<string, typeof Coffee>
    )[name] || Headphones;
  return <Icon size={size} strokeWidth={1.7} />;
}
export function LessonArt({
  lesson,
  big = false,
}: {
  lesson: Lesson;
  big?: boolean;
}) {
  return (
    <div
      className={`lesson-art ${lesson.color} ${big ? "big" : ""}`}
      aria-hidden="true"
    >
      <span className="art-circle circle-one" />
      <span className="art-circle circle-two" />
      <div className="art-object">
        <TopicIcon name={lesson.icon} size={big ? 100 : 66} />
      </div>
      <span className="art-spark">✦</span>
      <div className="art-waves">
        <i />
        <i />
        <i />
        <i />
        <i />
      </div>
    </div>
  );
}
export function LessonCard({ lesson }: { lesson: Lesson }) {
  const { t } = useLanguage();
  const { bookmarks, toggleBookmark, journey } = useApp();
  const topic = allTopics.find(({ slug }) => slug === lesson.topic);
  const saved = bookmarks.includes(lesson.id);
  return (
    <article className="lesson-card card">
      <Link
        to={`/lessons/${lesson.slug}`}
        aria-label={t(`Xem bài ${lesson.title}`, `View ${lesson.title}`)}
      >
        <LessonArt lesson={lesson} />
      </Link>
      <div className="lesson-content">
        <div className="flex-between">
          <LevelBadge level={lesson.level} />
          <button
            className={`icon-btn bookmark ${saved ? "saved" : ""}`}
            onClick={() => toggleBookmark(lesson.id)}
            aria-pressed={saved}
            aria-label={t(
              `${saved ? "Bỏ lưu" : "Lưu"} ${lesson.title}`,
              `${saved ? "Remove bookmark for" : "Save"} ${lesson.title}`,
            )}
          >
            <Bookmark size={19} fill={saved ? "currentColor" : "none"} />
          </button>
        </div>
        <Link className="lesson-title" to={`/lessons/${lesson.slug}`}>
          {lesson.title}
        </Link>
        <p className="lesson-description">
          {t(lesson.description, lesson.descriptionEn)}
        </p>
        <div className="lesson-meta">
          <span>{topic && t(topic.name, topic.nameEn)}</span>
          <span>·</span>
          <span>
            {Math.ceil(lesson.duration / 60)}
            {t(" phút", " min")}
          </span>
        </div>
        {journey.lockedLessons.has(lesson.id) ? (
          <Link className="lesson-start" to="/topics">
            {t("Chưa mở khóa ", "Locked ")}
            <LockKeyhole size={16} />
          </Link>
        ) : (
          <Link className="lesson-start" to={`/practice/${lesson.id}`}>
            {t("Bắt đầu nghe ", "Start listening ")}
            <ArrowRight size={16} />
          </Link>
        )}
      </div>
    </article>
  );
}
export function EmptyState({
  title,
  description,
  action,
}: {
  title?: string;
  description: string;
  action?: ReactNode;
}) {
  const { t } = useLanguage();
  return (
    <div className="empty-state">
      <SearchX size={38} />
      <h2>{title ?? t("Chưa có nội dung", "Nothing here yet")}</h2>
      <p>{description}</p>
      {action}
    </div>
  );
}
export function Loading() {
  const { t } = useLanguage();
  return (
    <div className="empty-state" role="status">
      <div className="spinner" />
      {t("Đang tải nội dung…", "Loading…")}
    </div>
  );
}
export function ErrorState({
  message,
  retry,
}: {
  message: string;
  retry?: () => void;
}) {
  const { t } = useLanguage();
  return (
    <div className="error-state" role="alert">
      <AlertCircle size={20} />
      <span>{message}</span>
      {retry && (
        <Button variant="secondary" onClick={retry}>
          {t("Thử lại", "Try again")}
        </Button>
      )}
    </div>
  );
}
export function StatCard({
  icon,
  label,
  value,
  note,
}: {
  icon: ReactNode;
  label: string;
  value: string | number;
  note: string;
}) {
  return (
    <Card className="stat-card">
      <div className="stat-icon">{icon}</div>
      <span>{label}</span>
      <strong>{value}</strong>
      <small>{note}</small>
    </Card>
  );
}
