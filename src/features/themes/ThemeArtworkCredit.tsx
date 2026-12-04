import { useLanguage } from "../../app/providers/LanguageProvider";
export default function ThemeArtworkCredit() {
  const { t } = useLanguage();
  return (
    <p className="theme-art-credit">
      {t("Tranh bốn mùa ·", "Seasonal artwork ·")}{" "}
      <a className="text-link" href="https://www.magnific.com">
        designed by macrovector - Magnific.com
      </a>
    </p>
  );
}
