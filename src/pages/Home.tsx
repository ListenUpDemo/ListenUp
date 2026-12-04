import { Link } from "react-router-dom";
import {
  ArrowDown,
  ArrowRight,
  CalendarDays,
  Compass,
  BookOpen,
} from "lucide-react";
import { useApp } from "../app/providers/AppProvider";
import { dailyExpedition, runKey } from "../data/mock/expeditions";
import {
  AdventureHud,
  Sprite,
  useAdventureClock,
} from "../features/adventure/AdventureVisuals";
import { CharacterPortrait } from "../features/adventure/Character";
import TopicJourney from "../features/adventure/TopicJourney";
import TravelGuide from "../features/adventure/TravelGuide";
import { useLanguage } from "../app/providers/LanguageProvider";

export default function Home() {
  const { t } = useLanguage();
  const { adventure, journey } = useApp();
  const daily = dailyExpedition(
    useAdventureClock(),
    journey.lockedLessons,
    adventure.runs,
  );
  const dailyRun = adventure.runs[runKey(daily)];
  const pet = adventure.loadout.pet;

  return (
    <div className="container adventure-home">
      <div className="adventure-bar">
        <span>
          <Compass size={18} />
          {t(" Hành trình luyện nghe", " Listening adventure")}
        </span>
        <AdventureHud />
      </div>
      <section className="adventure-hero">
        <div className="adventure-hero-copy">
          <h1>{t("Hành trình qua nước Mỹ", "Across the United States")}</h1>
          <p>
            {t(
              "Bạn vừa đặt chân đến Mỹ. Từ tìm đường đến bắt xe, mỗi điểm dừng đều có một trở ngại cần vượt qua bằng tiếng Anh. Giữ đủ năng lượng, kiếm vàng mua đồ tiếp tế và hoàn thành mọi thử thách để về đích với vốn tiếng Anh đủ tự tin cho chuyến đi.",
              "You’ve just landed in the United States. From asking for directions to catching a bus, each stop brings an obstacle to tackle in English. Keep your energy up, earn gold for supplies, and clear every challenge to finish your trip with the confidence to get around in English.",
            )}
          </p>
          <div className="adventure-actions">
            <Link className="btn btn-adventure" to="/#campaigns">
              {t("Xem thử thách", "View challenges")} <ArrowDown size={16} />
            </Link>
            <Link className="btn btn-adventure-outline" to="/#instructions">
              <BookOpen size={17} /> {t("Hướng dẫn", "Instructions")}
            </Link>
          </div>
        </div>
        <div className="journey-portrait">
          <div className="city-skyline" aria-hidden="true" />
          <CharacterPortrait />
          <span className="journey-name">
            <strong>{t("Bạn học", "Travel companion")}</strong>
          </span>
          {pet && (
            <span className="journey-pet">
              <Sprite id={pet} />
            </span>
          )}
        </div>
      </section>
      <TravelGuide />
      <section className="daily-banner card" aria-labelledby="daily-heading">
        <div className="daily-icon">
          <CalendarDays size={25} />
        </div>
        <div>
          <h2 id="daily-heading">
            {t("Luyện tập hằng ngày", "Daily challenge")}
          </h2>
          <p>
            {dailyRun?.finished
              ? t(
                  "Bạn đã hoàn thành. Bài luyện mới mở vào ngày mai.",
                  "Completed. The next daily challenge opens tomorrow.",
                )
              : dailyRun?.failed
                ? t(
                    "Lượt trước thất bại. Bạn có thể thử lại hôm nay.",
                    "Your last run ended. You can try again today.",
                  )
                : t(
                    `${daily.stages.length} câu ôn tập từ các bài đã mở`,
                    `${daily.stages.length} review questions from unlocked challenges`,
                  )}
          </p>
        </div>
        <Link className="btn btn-primary" to="/adventure/daily">
          {dailyRun?.finished
            ? t("Xem kết quả", "See results")
            : dailyRun?.failed
              ? t("Thử lại", "Try again")
              : dailyRun
                ? t("Tiếp tục", "Continue")
                : t("Luyện ngay", "Play now")}{" "}
          <ArrowRight size={17} />
        </Link>
      </section>
      <section
        id="campaigns"
        className="campaign-section"
        aria-labelledby="campaign-heading"
      >
        <div className="campaign-heading">
          <h2 id="campaign-heading">
            {t("Lộ trình bài luyện", "Challenge route")}
          </h2>
          <p>
            {journey.next
              ? t(
                  "Mỗi điểm dừng là một thử thách. Hoàn thành bài đang mở để đi tiếp.",
                  "Each stop is a challenge. Complete it to unlock the next stop.",
                )
              : t(
                  "Bạn đã về đích và hoàn thành mọi thử thách trên bản đồ!",
                  "You reached the finish and cleared every challenge on the map!",
                )}
          </p>
        </div>
        <TopicJourney />
      </section>
    </div>
  );
}
