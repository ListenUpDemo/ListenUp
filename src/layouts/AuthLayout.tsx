import LanguageSwitch from "../components/layout/LanguageSwitch";
import { useLanguage } from "../app/providers/LanguageProvider";
import { Outlet } from "react-router-dom";
import { Brand } from "../components/layout/Navigation";
import { Headphones, Sparkles } from "lucide-react";
export default function AuthLayout() {
  const { t } = useLanguage();
  return (
    <main id="main" className="auth-shell">
      <div className="auth-story">
        <header className="auth-toolbar">
          <Brand />
          <LanguageSwitch />
        </header>
        <div>
          <span className="eyebrow">
            <Sparkles size={16} />
            {t(
              " MỘT THÓI QUEN NHỎ, MỘT THẾ GIỚI MỚI",
              " A SMALL HABIT, A WHOLE NEW WORLD",
            )}
          </span>
          <h1>
            {t("Lắng nghe hôm nay.", "Listen today.")}
            <br />
            {t("Tự tin ngày mai.", "Speak with confidence tomorrow.")}
          </h1>
          <p>
            {t(
              "Tiếng Anh gần gũi hơn qua từng cuộc hội thoại.",
              "Make English feel familiar, one conversation at a time.",
            )}
          </p>
          <Headphones size={140} strokeWidth={1} />
        </div>
        <span>Listen a little. Grow a lot.</span>
      </div>
      <div className="auth-form-wrap">
        <Outlet />
      </div>
    </main>
  );
}
