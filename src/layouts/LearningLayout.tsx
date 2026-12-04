import LanguageSwitch from "../components/layout/LanguageSwitch";
import { useLanguage } from "../app/providers/LanguageProvider";
import { Link, Outlet } from "react-router-dom";
import { ArrowLeft, Compass } from "lucide-react";
import { Brand } from "../components/layout/Navigation";
export default function LearningLayout() {
  const { t } = useLanguage();
  return (
    <>
      <header className="learning-header container">
        <Brand />
        <span>
          <Compass size={16} />
          {t(" Hành trình luyện nghe", " Listening adventure")}
        </span>
        <LanguageSwitch />
        <Link to="/lessons">
          <ArrowLeft size={17} />
          {t(" Thư viện bài học", " Challenge library")}
        </Link>
      </header>
      <main id="main" className="learning-main">
        <Outlet />
      </main>
    </>
  );
}
