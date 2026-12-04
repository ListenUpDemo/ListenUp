import { useLanguage } from "../../app/providers/LanguageProvider";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { useApp } from "../../app/providers/AppProvider";
import { Card } from "../../components/ui";
import { themes } from "../../data/mock/themes";
import { activeTheme, ownsTheme } from "./selection";

export default function ThemeSettings() {
  const { t } = useLanguage();
  const { adventure, act } = useApp();

  return (
    <Card className="form-card">
      <h2>{t("Giao diện", "Themes")}</h2>
      <div className="setting-row">
        <label htmlFor="active-theme">
          <strong>{t("Giao diện đang dùng", "Active theme")}</strong>
          <small>
            {t(
              "Chọn trong các giao diện bạn đã sở hữu.",
              "Choose from the themes you own.",
            )}
          </small>
        </label>
        <select
          id="active-theme"
          className="input"
          value={activeTheme(adventure)}
          onChange={(event) =>
            act({ type: "equip-theme", themeId: event.target.value })
          }
        >
          {themes
            .filter((theme) => ownsTheme(adventure, theme.id))
            .map((theme) => (
              <option key={theme.id} value={theme.id}>
                {t(theme.name, theme.nameEn)}
              </option>
            ))}
        </select>
      </div>
      <Link className="text-link theme-shop-link" to="/shop?category=theme">
        {t("Xem giao diện trong Cửa hàng ", "Browse themes in the shop ")}
        <ArrowRight size={16} />
      </Link>
    </Card>
  );
}
