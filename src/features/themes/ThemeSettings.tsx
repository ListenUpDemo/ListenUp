import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { useApp } from "../../app/providers/AppProvider";
import { Card } from "../../components/ui";
import { themes } from "../../data/mock/themes";
import { activeTheme, ownsTheme } from "./selection";

export default function ThemeSettings() {
  const { adventure, act } = useApp();

  return (
    <Card className="form-card">
      <h2>Giao diện</h2>
      <div className="setting-row">
        <label htmlFor="active-theme">
          <strong>Giao diện đang dùng</strong>
          <small>Chọn trong các giao diện bạn đã sở hữu.</small>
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
                {theme.name}
              </option>
            ))}
        </select>
      </div>
      <Link className="text-link theme-shop-link" to="/shop?category=theme">
        Xem giao diện trong Cửa hàng <ArrowRight size={16} />
      </Link>
    </Card>
  );
}
