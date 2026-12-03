import { Check, Coins } from "lucide-react";
import { useApp } from "../../app/providers/AppProvider";
import { Button } from "../../components/ui";
import { themes } from "../../data/mock/themes";
import { hasSeasonalArtwork, themeArtwork } from "./artwork";
import { activeTheme, ownsTheme } from "./selection";
import ThemeArtworkCredit from "./ThemeArtworkCredit";

export default function ThemeShop() {
  const { adventure, act, notify } = useApp();
  const selected = activeTheme(adventure);

  return (
    <>
      <p className="theme-shop-intro">
        Mua một lần bằng vàng kiếm được khi luyện nghe. Bạn có thể đổi giữa các
        giao diện đã sở hữu bất cứ lúc nào.
      </p>
      <div className="shop-grid">
        {themes.map((theme) => {
          const owned = ownsTheme(adventure, theme.id);
          const active = selected === theme.id;
          const missing = Math.max(0, theme.price - adventure.coins);

          return (
            <article className="card theme-card" key={theme.id}>
              <div
                className="theme-preview"
                data-theme={theme.id}
                style={themeArtwork(theme.id)}
                aria-hidden="true"
              >
                <span className="theme-swatches">
                  <span />
                  <span />
                  <span />
                </span>
              </div>
              <div className="theme-card-content">
                <h2>{theme.name}</h2>
                <p>{theme.description}</p>
                <div className="theme-card-actions">
                  <Button
                    variant={active ? "secondary" : "primary"}
                    disabled={!owned && missing > 0}
                    aria-disabled={active || undefined}
                    aria-label={
                      active
                        ? `Đang dùng giao diện ${theme.name}`
                        : owned
                          ? `Dùng giao diện ${theme.name}`
                          : `Mua giao diện ${theme.name} · ${theme.price} vàng`
                    }
                    onClick={() => {
                      if (active) return;
                      act({
                        type: owned ? "equip-theme" : "buy-theme",
                        themeId: theme.id,
                      });
                      notify(
                        owned
                          ? `Đang dùng giao diện ${theme.name}.`
                          : `Đã mua giao diện ${theme.name}.`,
                      );
                    }}
                  >
                    {active ? (
                      <>
                        <Check size={16} /> Đang dùng
                      </>
                    ) : owned ? (
                      "Dùng giao diện"
                    ) : (
                      <>
                        <Coins size={16} /> Mua · {theme.price} vàng
                      </>
                    )}
                  </Button>
                  {!owned && missing > 0 && (
                    <small>Còn thiếu {missing} vàng</small>
                  )}
                </div>
              </div>
            </article>
          );
        })}
      </div>
      {hasSeasonalArtwork && !themeArtwork(selected) && <ThemeArtworkCredit />}
    </>
  );
}
