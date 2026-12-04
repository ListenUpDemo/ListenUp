import { Coins, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";
import { useLanguage } from "../../app/providers/LanguageProvider";
import { HEART_INTERVAL, MAX_HEALTH, STAGE_COINS } from "./engine";
import { EnergyIcon } from "./AdventureVisuals";

export default function TravelGuide() {
  const { t } = useLanguage();
  const recoveryMinutes = HEART_INTERVAL / 60_000;
  return (
    <section
      id="instructions"
      className="card travel-guide"
      aria-labelledby="guide-title"
    >
      <h2 id="guide-title">
        {t("Hướng dẫn hành trình", "Travel instructions")}
      </h2>
      <dl>
        <div>
          <dt>
            <Coins size={20} aria-hidden="true" /> {t("Vàng", "Gold")}
          </dt>
          <dd>
            {t(
              `Qua mỗi câu, bạn nhận ${STAGE_COINS} vàng cơ bản. Dùng vàng ở cửa hàng để mua đồ ăn, dụng cụ, bạn đồng hành hoặc giao diện và nạp lượt cho dụng cụ.`,
              `Clear a question to earn ${STAGE_COINS} base gold. Spend it at the shop on food, tools, companions, themes or tool refills.`,
            )}
          </dd>
        </div>
        <div>
          <dt>
            <Sparkles size={20} aria-hidden="true" />{" "}
            {t("Kinh nghiệm (XP)", "Experience (XP)")}
          </dt>
          <dd>
            {t(
              "Mỗi bài hoàn thành lần đầu cho 1 XP. Tích lũy XP để mở khóa vật phẩm mới trong cửa hàng, rồi dùng vàng để mua.",
              "Earn 1 XP the first time you complete a lesson. Build up XP to unlock new items, then use gold to buy them.",
            )}
          </dd>
        </div>
        <div>
          <dt>
            <EnergyIcon size={20} />{" "}
            {t("Năng lượng", "Energy")}
          </dt>
          <dd>
            {t(
              `Bạn cần năng lượng để tiếp tục vượt thử thách. Mỗi lần trả lời sai mất 1 điểm nếu không có từ điển bảo vệ. Hồi 1 điểm sau mỗi ${recoveryMinutes} phút, tối đa ${MAX_HEALTH}, hoặc dùng đồ ăn. Đồ ăn mang theo tự dùng một lần mỗi lượt khi năng lượng về 0.`,
              `You need energy to keep going. A wrong answer costs 1 energy unless a dictionary protects you. Recover 1 point every ${recoveryMinutes} minutes up to ${MAX_HEALTH}, or eat food. Packed food is used once per run when energy reaches zero.`,
            )}
          </dd>
        </div>
      </dl>
      <Link className="text-link" to="/shop">
        {t("Xem cửa hàng", "Visit the shop")}
      </Link>
    </section>
  );
}
