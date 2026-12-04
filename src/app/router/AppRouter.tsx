import { useLanguage } from "../providers/LanguageProvider";
import { useEffect } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import PublicLayout from "../../layouts/PublicLayout";
import DashboardLayout from "../../layouts/DashboardLayout";
import LearningLayout from "../../layouts/LearningLayout";
import AuthLayout from "../../layouts/AuthLayout";
import Home from "../../pages/Home";
import Lessons from "../../pages/Lessons";
import Topics from "../../pages/Topics";
import Shop from "../../pages/Shop";
import LessonDetail from "../../pages/LessonDetail";
import Practice from "../../pages/Practice";
import Result from "../../pages/Result";
import Dashboard from "../../pages/Dashboard";
import Bookmarks from "../../pages/Bookmarks";
import { AuthPage, ProfilePage, SettingsPage } from "../../pages/Account";
import NotFound from "../../pages/NotFound";
import { Toast } from "../../components/layout/Navigation";
import { useApp } from "../providers/AppProvider";
import { ErrorState } from "../../components/ui";
export default function AppRouter() {
  const { t } = useLanguage();
  const location = useLocation();
  const { syncError, retrySync } = useApp();
  useEffect(() => {
    const section =
      location.pathname === "/" &&
      ["#campaigns", "#instructions"].includes(location.hash)
        ? document.getElementById(location.hash.slice(1))
        : null;
    if (section) section.scrollIntoView();
    else window.scrollTo(0, 0);
  }, [location.pathname, location.hash]);
  useEffect(() => {
    const names: Record<string, string> = {
      "/": t("Bản đồ", "Travel map"),
      "/shop": t("Cửa hàng", "Shop"),
      "/adventure/daily": t("Luyện tập hằng ngày", "Daily challenge"),
      "/lessons": t("Thư viện bài nghe", "Challenge library"),
      "/topics": t("Khám phá chủ đề", "Explore topics"),
      "/dashboard": t("Nhật ký hành trình", "Travel log"),
      "/progress": t("Tiến độ học tập", "Progress"),
      "/bookmarks": t("Bài học đã lưu", "Saved challenges"),
      "/login": t("Đăng nhập", "Sign in"),
      "/register": t("Đăng ký", "Sign up"),
      "/profile": t("Hồ sơ cá nhân", "Profile"),
      "/settings": t("Cài đặt", "Settings"),
    };
    const fallback = location.pathname.startsWith("/adventure/")
      ? t("Chủ đề đời thường", "Everyday situations")
      : location.pathname.startsWith("/practice/")
        ? t("Luyện nghe", "Listening challenge")
        : t("Bài học", "Challenges");
    document.title = `${names[location.pathname] ?? fallback} | ListenUp`;
  }, [location.pathname, t]);
  return (
    <>
      <a className="skip-link" href="#main">
        {t("Bỏ qua đến nội dung chính", "Skip to main content")}
      </a>
      {syncError && (
        <div className="container">
          <ErrorState
            message={t(
              "Chưa đồng bộ hết dữ liệu học tập. Dấu trang và lượt làm chờ gửi vẫn được lưu trên thiết bị này.",
              "Sync is incomplete. Pending bookmarks and attempts are saved on this device.",
            )}
            retry={retrySync}
          />
        </div>
      )}
      <Routes>
        <Route element={<PublicLayout />}>
          <Route index element={<Home />} />
          <Route path="lessons" element={<Lessons />} />
          <Route path="lessons/:slug" element={<LessonDetail />} />
          <Route path="topics" element={<Topics />} />
          <Route path="topics/:slug" element={<Lessons />} />
          <Route path="shop" element={<Shop />} />
          <Route path="*" element={<NotFound />} />
        </Route>
        <Route element={<LearningLayout />}>
          <Route path="practice/:lessonId" element={<Practice />} />
          <Route path="practice/:lessonId/result" element={<Result />} />
          <Route
            path="adventure/campaign/:campaignId"
            element={<Practice kind="campaign" />}
          />
          <Route path="adventure/daily" element={<Practice kind="daily" />} />
        </Route>
        <Route element={<DashboardLayout />}>
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="progress" element={<Dashboard />} />
          <Route path="bookmarks" element={<Bookmarks />} />
          <Route path="profile" element={<ProfilePage />} />
          <Route path="settings" element={<SettingsPage />} />
        </Route>
        <Route element={<AuthLayout />}>
          <Route path="login" element={<AuthPage key="login" />} />
          <Route
            path="register"
            element={<AuthPage key="register" register />}
          />
        </Route>
      </Routes>
      <Toast />
    </>
  );
}
