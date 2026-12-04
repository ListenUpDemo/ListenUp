import { useLanguage } from "../app/providers/LanguageProvider";
import { Link } from "react-router-dom";
import { EmptyState } from "../components/ui";
export default function NotFound() {
  const { t } = useLanguage();
  return (
    <div className="container page-content">
      <EmptyState
        title={t(
          "Trang này chưa có trong hành trình",
          "This stop is off the map",
        )}
        description={t(
          "Đường dẫn có thể đã thay đổi. Cùng trở lại thư viện để tìm bài nghe tiếp theo nhé.",
          "Head back to the library to find your next challenge.",
        )}
        action={
          <Link className="btn btn-primary" to="/lessons">
            {t("Về thư viện bài học", "Back to the challenge library")}
          </Link>
        }
      />
    </div>
  );
}
