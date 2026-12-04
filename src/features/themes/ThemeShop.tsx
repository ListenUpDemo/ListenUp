import { useLanguage } from "../../app/providers/LanguageProvider";
import { Check, Coins } from "lucide-react";
import { useApp } from "../../app/providers/AppProvider";
import { Button } from "../../components/ui";
import { themes } from "../../data/mock/themes";
import { hasSeasonalArtwork, themeArtwork } from "./artwork";
import { activeTheme, ownsTheme } from "./selection";
import ThemeArtworkCredit from "./ThemeArtworkCredit";

export default function ThemeShop() {
  const { t } = useLanguage();
  const { adventure, act, notify } = useApp();
  const selected = activeTheme(adventure);

  return (
    <>
      <p className="theme-shop-intro">
        {t(
          "Mua một lần bằng vàng kiếm được khi luyện nghe. Bạn có thể đổi giữa các giao diện đã sở hữu bất cứ lúc nào.",
          "Buy themes once with gold earned through listening. Switch between owned themes at any time.",
        )}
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
                <h2>{t(theme.name, theme.nameEn)}</h2>
                <p>{t(theme.description, theme.descriptionEn)}</p>
                <div className="theme-card-actions">
                  <Button
                    variant={active ? "secondary" : "primary"}
                    disabled={!owned && missing > 0}
                    aria-disabled={active || undefined}
                    aria-label={
                      active
                        ? t(
                            `Đang dùng giao diện ${theme.name}`,
                            `Using ${theme.nameEn}`,
                          )
                        : owned
                          ? t(
                              `Dùng giao diện ${theme.name}`,
                              `Use ${theme.nameEn}`,
                            )
                          : t(
                              `Mua giao diện ${theme.name} · ${theme.price} vàng`,
                              `Buy ${theme.nameEn} · ${theme.price} gold`,
                            )
                    }
                    onClick={() => {
                      if (active) return;
                      act({
                        type: owned ? "equip-theme" : "buy-theme",
                        themeId: theme.id,
                      });
                      notify(
                        owned
                          ? t(
                              `Đang dùng giao diện ${theme.name}.`,
                              `Now using ${theme.nameEn}.`,
                            )
                          : t(
                              `Đã mua giao diện ${theme.name}.`,
                              `Purchased ${theme.nameEn}.`,
                            ),
                      );
                    }}
                  >
                    {active ? (
                      <>
                        <Check size={16} />
                        {t(" Đang dùng", " Active")}
                      </>
                    ) : owned ? (
                      t("Dùng giao diện", "Use theme")
                    ) : (
                      <>
                        <Coins size={16} /> Mua · {theme.price}
                        {t(" vàng", " gold")}
                      </>
                    )}
                  </Button>
                  {!owned && missing > 0 && (
                    <small>
                      {t("Còn thiếu ", "You need ")}
                      {missing}
                      {t(" vàng", " gold")}
                    </small>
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
