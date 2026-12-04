import { useLanguage } from "../app/providers/LanguageProvider";
import { Link, useSearchParams } from "react-router-dom";
import { allLessons } from "../data/mock/lessons";
import {
  Check,
  Coins,
  Sandwich,
  LockKeyhole,
  Palette,
  ShoppingBag,
  RotateCcw,
} from "lucide-react";
import { useApp } from "../app/providers/AppProvider";
import {
  items,
  slots,
  slotLabels,
  slotLabelsEn,
  rarityLabelsEn,
} from "../data/mock/adventureItems";
import type { Translate } from "../app/providers/LanguageProvider";
import type { AdventureItem, Slot } from "../data/mock/adventureItems";
import { Button } from "../components/ui";
import {
  AdventureHud,
  slotIcons,
  Sprite,
  useAdventureClock,
} from "../features/adventure/AdventureVisuals";
import { MAX_HEALTH, settleHealth } from "../features/adventure/engine";
import ThemeShop from "../features/themes/ThemeShop";
import { getPronunciationNote } from "../features/listening/pronunciation";

const categories = [...slots, "theme"] as const;

function describe(item: AdventureItem, t: Translate) {
  switch (item.slot) {
    case "potion":
      return t(
        `Hồi ${item.effect} năng lượng, tối đa ${MAX_HEALTH}.`,
        `Restore ${item.effect} energy, up to ${MAX_HEALTH}.`,
      );
    case "shield":
      return t(
        `${item.durability} lượt tra. Khi trả lời sai, tự dùng một lượt để giữ năng lượng. Câu thường được xem đáp án và đi tiếp. Câu cuối cần thử lại.`,
        `${item.durability} uses. Protects your energy when you answer incorrectly. Reveals the answer so you can move on, except on the final question, which you must retry.`,
      );
    case "sword":
      return t(
        `${item.durability} lượt ghi. Thêm ${item.effect}% vàng mỗi câu được tính thưởng và lưu cụm phát âm của bài vào sổ tay.`,
        `${item.durability} uses. Earn ${item.effect}% more gold per rewarded question and save the challenge’s pronunciation phrase to your notebook when available.`,
      );
    case "pet":
      return t(
        "Đồng hành cùng bạn trong các buổi luyện.",
        "Joins you during listening challenges.",
      );
  }
}

export default function Shop() {
  const { t } = useLanguage();
  const { adventure, act, journey, notify } = useApp();
  const [searchParams, setSearchParams] = useSearchParams();
  const slot =
    categories.find((id) => id === searchParams.get("category")) ?? "potion";
  const setSlot = (id: Slot | "theme") => {
    const next = new URLSearchParams(searchParams);
    if (id === "potion") next.delete("category");
    else next.set("category", id);
    setSearchParams(next, { replace: true, preventScrollReset: true });
  };
  const { completedLessonCount } = journey;
  const notebook = new Map<
    string,
    { phrase: string; focus: string; slug: string }
  >();
  for (const lesson of allLessons) {
    if (!adventure.notebookLessonIds?.includes(lesson.id)) continue;
    const note = getPronunciationNote(lesson);
    if (!note) continue;
    const key = `${note.phrase.toLowerCase()} · ${note.focus}`;
    if (!notebook.has(key)) notebook.set(key, { ...note, slug: lesson.slug });
  }
  const { health } = settleHealth(adventure, useAdventureClock());

  return (
    <div className="container page-content adventure-shop">
      <div className="adventure-bar">
        <span>
          <ShoppingBag size={18} />
          {t(" Kho tiếp tế", " Supply stop")}
        </span>
        <AdventureHud />
      </div>
      <div className="page-heading">
        <h1>{t("Cửa hàng", "Shop")}</h1>
        <p>
          {t(
            "Dùng vàng mua đồ ăn, dụng cụ học, bạn đồng hành và giao diện.",
            "Spend gold on food, study tools, companions and themes.",
          )}
        </p>
      </div>
      <div
        className="shop-tabs"
        role="group"
        aria-label={t("Loại vật phẩm", "Item category")}
      >
        {categories.map((id) => {
          const Icon = id === "theme" ? Palette : slotIcons[id];
          return (
            <Button
              key={id}
              variant={slot === id ? "primary" : "secondary"}
              aria-pressed={slot === id}
              onClick={() => setSlot(id)}
            >
              <Icon size={18} />
              {id === "theme"
                ? t("Giao diện", "Themes")
                : t(slotLabels[id], slotLabelsEn[id])}
            </Button>
          );
        })}
      </div>
      {slot === "potion" && (
        <p>
          {t(
            "Dùng đồ ăn tại đây để hồi năng lượng hoặc mang theo cho lượt sau. Đồ ăn mang theo tự dùng một lần khi năng lượng về 0.",
            "Use food here to recover energy or pack it for your next run. Packed food is used once when energy reaches zero.",
          )}
        </p>
      )}
      {slot !== "theme" && (
        <section
          className="card shop-lesson-progress"
          aria-label={t("Tiến độ mở khóa vật phẩm", "Item unlock progress")}
        >
          <p>
            <strong>{completedLessonCount} XP</strong>
          </p>
          {journey.next && (
            <Link
              className="text-link"
              to={`/adventure/campaign/${journey.next.id}`}
            >
              {t("Tiếp tục bài đang mở", "Continue to the current stop")}
            </Link>
          )}
        </section>
      )}
      {slot === "sword" && (
        <section className="card notebook-panel">
          <h2>
            {t(
              "Từ và cụm phát âm đã lưu",
              "Saved pronunciation words and phrases",
            )}
          </h2>
          {notebook.size ? (
            <ul>
              {Array.from(notebook, ([key, { slug, phrase, focus }]) => (
                <li key={key}>
                  <Link
                    className="text-link"
                    to={`/lessons/${slug}`}
                    lang="en-US"
                  >
                    <strong>{phrase}</strong> · {focus}
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <p>
              {t(
                "Trang bị sổ tay còn lượt ghi và vượt câu hỏi để tự động lưu từ hoặc cụm phát âm của bài.",
                "Equip a notebook with uses remaining and clear a question to save the lesson’s pronunciation word or phrase automatically.",
              )}
            </p>
          )}
        </section>
      )}
      {slot === "theme" ? (
        <ThemeShop />
      ) : (
        <div className="shop-grid">
          {items
            .filter((item) => item.slot === slot)
            .map((item) => {
              const value = adventure.inventory[item.id];
              const owned =
                slot === "potion" ? (value ?? 0) > 0 : value !== undefined;
              const equipped = owned && adventure.loadout[slot] === item.id;
              const locked = item.unlockedAt > completedLessonCount;
              const Icon = slotIcons[slot];
              const transact = (type: "buy" | "equip" | "repair") => {
                act({ type, itemId: item.id, unlocked: completedLessonCount });
                notify(
                  type === "buy"
                    ? t(`Đã mua ${item.name}.`, `Bought ${item.nameEn}.`)
                    : type === "repair"
                      ? t(
                          `Đã nạp lượt dùng cho ${item.name}.`,
                          `Refilled ${item.nameEn}.`,
                        )
                      : equipped
                        ? t(
                            `Đã bỏ trang bị ${item.name}.`,
                            `Unequipped ${item.nameEn}.`,
                          )
                        : t(
                            `Đã trang bị ${item.name}.`,
                            `Equipped ${item.nameEn}.`,
                          ),
                );
              };
              return (
                <article key={item.id} className="shop-item card">
                  <div className="shop-item-art">
                    {slot === "pet" ? (
                      <Sprite id={item.id} />
                    ) : (
                      <Icon size={32} />
                    )}
                  </div>
                  <div className="shop-item-details">
                    <span className="shop-rarity">
                      {t(item.rarity, rarityLabelsEn[item.rarity])}
                    </span>
                    <h2>{t(item.name, item.nameEn)}</h2>
                    <p>{describe(item, t)}</p>
                    {owned && (
                      <small>
                        {slot === "potion"
                          ? t(`Trong túi: ${value}`, `In your bag: ${value}`)
                          : item.durability
                            ? t(
                                `${value}/${item.durability} lượt còn lại`,
                                `${value}/${item.durability} uses left`,
                              )
                            : t("Đã sở hữu", "Owned")}
                      </small>
                    )}
                    {locked && !owned && (
                      <small className="item-lock">
                        <LockKeyhole size={14} />{" "}
                        {t(
                          `Cần thêm ${item.unlockedAt - completedLessonCount} XP để mở khóa`,
                          `Earn ${item.unlockedAt - completedLessonCount} more XP to unlock`,
                        )}
                      </small>
                    )}
                    {!owned && !locked && adventure.coins < item.price && (
                      <small>
                        {t("Còn thiếu ", "You need ")}
                        {item.price - adventure.coins}
                        {t(" vàng", " gold")}
                      </small>
                    )}
                  </div>
                  <div className="shop-item-actions">
                    {slot === "potion" && owned && (
                      <Button
                        disabled={health === MAX_HEALTH}
                        onClick={() => {
                          act({ type: "drink", itemId: item.id });
                          notify(
                            t(`Đã dùng ${item.name}.`, `Used ${item.nameEn}.`),
                          );
                        }}
                      >
                        <Sandwich size={16} />
                        {t(" Ăn ngay", " Eat now")}
                      </Button>
                    )}
                    {(!owned || slot === "potion") && (
                      <Button
                        variant={owned ? "secondary" : "primary"}
                        disabled={locked || adventure.coins < item.price}
                        onClick={() => transact("buy")}
                      >
                        <Coins size={16} /> Mua · {item.price}
                        {t(" vàng", " gold")}
                      </Button>
                    )}
                    {owned && (
                      <Button
                        variant={equipped ? "secondary" : "primary"}
                        aria-pressed={equipped}
                        onClick={() => transact("equip")}
                      >
                        {equipped ? (
                          <>
                            <Check size={16} />
                            {t(" Đang trang bị · Gỡ", " Equipped · Remove")}
                          </>
                        ) : (
                          t("Trang bị", "Equip")
                        )}
                      </Button>
                    )}
                    {owned &&
                      item.repair &&
                      item.durability &&
                      value < item.durability && (
                        <Button
                          variant="secondary"
                          disabled={adventure.coins < item.repair}
                          onClick={() => transact("repair")}
                        >
                          <RotateCcw size={16} />
                          {t(" Nạp lượt · ", " Refill · ")}
                          {item.repair}
                          {t(" vàng", " gold")}
                        </Button>
                      )}
                  </div>
                </article>
              );
            })}
        </div>
      )}
    </div>
  );
}
