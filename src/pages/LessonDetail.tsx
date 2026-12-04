import { useLanguage } from "../app/providers/LanguageProvider";
import { useParams, Link } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  Clock3,
  Headphones,
  ListChecks,
  FileText,
  Bookmark,
  Check,
  LockKeyhole,
} from "lucide-react";
import { allLessons, allTopics, lessons } from "../data/mock/lessons";
import { isImportedLesson } from "../data/mock/importedTopic";
import {
  LessonArt,
  LevelBadge,
  Button,
  EmptyState,
  LessonCard,
} from "../components/ui";
import { useApp } from "../app/providers/AppProvider";
export default function LessonDetail() {
  const { t } = useLanguage();
  const { slug } = useParams();
  const lesson = allLessons.find((l) => l.slug === slug);
  const { bookmarks, toggleBookmark, savingBookmark, attempts, journey } =
    useApp();
  if (!lesson)
    return (
      <EmptyState
        title={t("Không tìm thấy bài học", "Challenge unavailable")}
        description={t(
          "Bài học này chưa có trong thư viện.",
          "This challenge is unavailable in the library.",
        )}
        action={
          <Link className="btn btn-primary" to="/lessons">
            {t("Xem bài học", "View challenges")}
          </Link>
        }
      />
    );
  const topic = allTopics.find(({ slug }) => slug === lesson.topic);
  const completed = attempts.some((a) => a.lessonId === lesson.id);
  const locked = journey.lockedLessons.has(lesson.id);
  const imported = isImportedLesson(lesson.id);
  return (
    <div className="container page-content">
      <Link className="back-link" to="/lessons">
        <ArrowLeft size={16} />
        {t(" Thư viện bài nghe", " Challenge library")}
      </Link>
      <div className="detail-grid">
        <div>
          <div className="detail-badges">
            <LevelBadge level={lesson.level} />
            {completed && (
              <span className="badge level-A1">
                <Check size={14} />
                {t(" Đã hoàn thành", " Completed")}
              </span>
            )}
          </div>
          <h1>{lesson.title}</h1>
          <p className="detail-description">
            {t(lesson.description, lesson.descriptionEn)}
          </p>
          <div className="detail-meta">
            <span>
              <Clock3 size={18} />
              {Math.ceil(lesson.duration / 60)}
              {t(" phút", " min")}
            </span>
            <span>
              <ListChecks size={18} />
              {lesson.questions.length}
              {t(" câu hỏi", " questions")}
            </span>
            <span>
              <FileText size={18} />
              {imported
                ? t("Transcript tự động", "Auto-generated transcript")
                : t("Có transcript", "Includes transcript")}
            </span>
          </div>
          <p className="eyebrow">{topic && t(topic.name, topic.nameEn)}</p>
          <div className="detail-actions">
            {locked ? (
              <Link className="btn btn-secondary" to="/topics">
                <LockKeyhole size={18} />
                {t(" Chưa mở khóa · Xem lộ trình", " Locked · View route")}
              </Link>
            ) : (
              <Link className="btn btn-primary" to={`/practice/${lesson.id}`}>
                <Headphones size={18} />
                {t(" Bắt đầu luyện nghe", " Start listening")}{" "}
                <ArrowRight size={18} />
              </Link>
            )}
            <Button
              variant="secondary"
              disabled={savingBookmark}
              onClick={() => toggleBookmark(lesson.id)}
              aria-pressed={bookmarks.includes(lesson.id)}
            >
              <Bookmark size={18} />
              {bookmarks.includes(lesson.id)
                ? t("Đã lưu", "Saved")
                : t("Lưu bài học", "Save challenge")}
            </Button>
          </div>
          <small className="muted">
            {imported
              ? t(
                  "Audio từ bộ MP3 đã nhập · Dấu trang và kết quả lưu trên thiết bị",
                  "Audio from the imported MP3 collection",
                )
              : t(
                  "Audio giọng tổng hợp tiếng Anh · Nội dung mẫu của ListenUp",
                  "ListenUp sample · Synthetic English voice",
                )}
          </small>
        </div>
        <LessonArt lesson={lesson} big />
      </div>
      <div className="detail-overview card">
        <h2>{t("Trong bài học này", "In this challenge")}</h2>
        <div className="overview-grid">
          <div>
            <Headphones />
            <h3>{t("Lắng nghe chủ động", "Listen actively")}</h3>
            <p>
              {t(
                "Nghe hội thoại, tùy chỉnh tốc độ và tua lại những đoạn bạn cần.",
                "Listen to the conversation, adjust the speed and replay sections as needed.",
              )}
            </p>
          </div>
          <div>
            <ListChecks />
            <h3>
              {lesson.pronunciation || imported
                ? t("Nghe và nhận diện âm", "Listen for sounds")
                : t("Kiểm tra khả năng hiểu", "Check your understanding")}
            </h3>
            <p>
              {t("Trả lời ", "Answer ")}
              {lesson.questions.length}
              {t(
                " câu hỏi và xem giải thích cụ thể cho từng đáp án.",
                " questions and review the explanation for each answer.",
              )}
            </p>
          </div>
          <div>
            <FileText />
            <h3>
              {lesson.pronunciation
                ? t("Nhắc lại theo mẫu", "Listen and repeat")
                : t("Học cùng transcript", "Follow the transcript")}
            </h3>
            {lesson.pronunciation ? (
              <p>
                <span lang="en-US">{lesson.pronunciation.phrase}</span>{" "}
                {lesson.pronunciation.ipa} ·{" "}
                {t(
                  lesson.pronunciation.tip,
                  lesson.pronunciation.tipEn ?? lesson.pronunciation.tip,
                )}
              </p>
            ) : (
              <p>
                {t(
                  "Theo dõi từng câu theo thời gian phát và nhấn để nghe lại.",
                  "Follow each line as it plays and select a line to seek to it.",
                )}
              </p>
            )}
          </div>
        </div>
      </div>
      <div className="section-heading">
        <h2>{t("Tiếp tục khám phá", "Keep exploring")}</h2>
        <Link className="text-link" to="/lessons">
          {t("Tất cả bài học ", "All challenges ")}
          <ArrowRight size={16} />
        </Link>
      </div>
      <div className="lesson-grid">
        {(imported
          ? lessons.filter((item) => item.topic === lesson.topic)
          : lessons
        )
          .filter((l) => l.id !== lesson.id)
          .slice(0, 3)
          .map((l) => (
            <LessonCard lesson={l} key={l.id} />
          ))}
      </div>
    </div>
  );
}
