import { useLanguage } from "../../app/providers/LanguageProvider";

export default function LanguageSwitch() {
  const { language, setLanguage, t } = useLanguage();
  return (
    <button
      type="button"
      className="btn btn-secondary btn-small language-switch"
      onClick={() => setLanguage(language === "vi" ? "en" : "vi")}
      aria-label={t("Chuyển sang tiếng Anh", "Switch to Vietnamese")}
    >
      <span lang={language === "vi" ? "en" : "vi"}>
        {language === "vi" ? "EN" : "VI"}
      </span>
    </button>
  );
}
