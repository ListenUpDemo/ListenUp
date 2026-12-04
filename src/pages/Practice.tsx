import { useLanguage } from "../app/providers/LanguageProvider";
import { useEffect, useRef, useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Coins,
  Flag,
  Gift,
  BookOpen,
  Store,
  Trophy,
  RotateCcw,
  XCircle,
} from "lucide-react";
import { useApp } from "../app/providers/AppProvider";
import AudioPlayer from "../components/audio/AudioPlayer";
import type { AudioControls } from "../components/audio/AudioPlayer";
import QuestionCard from "../components/exercises/QuestionCard";
import { Button, EmptyState } from "../components/ui";
import {
  findItem,
  slots,
  slotLabels,
  slotLabelsEn,
} from "../data/mock/adventureItems";
import {
  campaigns,
  dailyExpedition,
  lessonExpeditions,
  runKey,
} from "../data/mock/expeditions";
import type { Expedition, ExpeditionRun, Loadout } from "../types/adventure";
import {
  AdventureHud,
  EnergyIcon,
  slotIcons,
  Sprite,
  StageMap,
  useAdventureClock,
} from "../features/adventure/AdventureVisuals";
import { CharacterReaction } from "../features/adventure/Character";
import { allTopics } from "../data/mock/lessons";
import TopicJourney from "../features/adventure/TopicJourney";
import {
  STAGE_COINS,
  resolvedStage,
  settleHealth,
} from "../features/adventure/engine";
import TranscriptPanel from "../features/listening/TranscriptPanel";
import { questionClip } from "../data/mock/questionClips";

export default function Practice({
  kind = "lesson",
}: {
  kind?: Expedition["kind"];
}) {
  const { t } = useLanguage();
  const { lessonId, campaignId } = useParams();
  const { adventure, journey } = useApp();
  const now = useAdventureClock();
  const expedition =
    kind === "daily"
      ? dailyExpedition(now, journey.lockedLessons, adventure.runs)
      : kind === "campaign"
        ? campaigns.find(({ id }) => id === campaignId)
        : lessonExpeditions.find(({ id }) => id === lessonId);
  if (
    (campaignId && journey.lockedCampaigns.has(campaignId)) ||
    (lessonId && journey.lockedLessons.has(lessonId))
  ) {
    return (
      <EmptyState
        title={t("Bài này chưa mở khóa", "This challenge is locked")}
        description={t(
          "Hoàn thành bài đang mở trên lộ trình để học tiếp.",
          "Complete the current stop to unlock the next one.",
        )}
        action={
          <Link className="btn btn-primary" to="/topics">
            {t("Xem lộ trình", "View the route")}
          </Link>
        }
      />
    );
  }
  return expedition?.stages.length ? (
    <ExpeditionPage
      key={runKey(expedition)}
      expedition={expedition}
      now={now}
    />
  ) : (
    <EmptyState
      title={t("Không tìm thấy bài luyện", "Challenge unavailable")}
      description={
        expedition?.kind === "daily"
          ? t(
              "Tài nguyên của lượt luyện hôm nay không có trên thiết bị này.",
              "Today’s challenge needs content that is unavailable on this device.",
            )
          : t(
              "Hãy chọn một chủ đề hoặc một bài trong thư viện.",
              "Choose a topic or a challenge from the library.",
            )
      }
      action={
        <Link className="btn btn-primary" to="/">
          {t("Về hành trình", "Back to the map")}
        </Link>
      }
    />
  );
}

function Equipment({ loadout }: { loadout: Loadout }) {
  const { t } = useLanguage();
  const { adventure } = useApp();
  return (
    <ul
      className="loadout-list"
      aria-label={t("Vật phẩm mang theo", "Packed items")}
    >
      {slots.map((slot) => {
        const Icon = slotIcons[slot];
        const item = findItem(loadout[slot]);
        const value = item ? (adventure.inventory[item.id] ?? 0) : 0;
        const stock = item?.durability
          ? t(
              ` · ${value}/${item.durability} lượt`,
              ` · ${value}/${item.durability} uses`,
            )
          : item?.slot === "potion"
            ? ` ×${value}`
            : "";
        return (
          <li key={slot}>
            <Icon size={18} />
            <span>
              <small>{t(slotLabels[slot], slotLabelsEn[slot])}</small>
              <strong>
                {item
                  ? t(item.name, item.nameEn) + stock
                  : t("Chưa trang bị", "Nothing equipped")}
              </strong>
            </span>
          </li>
        );
      })}
    </ul>
  );
}

function ExpeditionPage({
  expedition,
  now,
}: {
  expedition: Expedition;
  now: number;
}) {
  const { t } = useLanguage();
  const { adventure, act, journey } = useApp();
  const key = runKey(expedition);
  const run = adventure.runs[key];
  const finished = Boolean(run?.finished);
  const wasFinished = useRef(finished);
  const completionHeading = useRef<HTMLHeadingElement>(null);
  const unlockFrom = useRef<string | undefined>(undefined);
  const next = journey.next;
  const justUnlocked = Boolean(
    unlockFrom.current && next && next.id !== unlockFrom.current,
  );
  useEffect(() => {
    if (finished && !wasFinished.current) completionHeading.current?.focus();
    wasFinished.current = finished;
  }, [finished]);
  const { health } = settleHealth(adventure, now);
  const canStart = health > 0;
  const start = () =>
    act({ type: "start", key, expedition, version: crypto.randomUUID() });
  const back =
    expedition.kind === "lesson"
      ? `/lessons/${expedition.stages[0].lesson.slug}`
      : "/#campaigns";
  const label =
    expedition.kind === "daily"
      ? t("Luyện tập hằng ngày", "Daily challenge")
      : expedition.kind === "campaign"
        ? t("Chủ đề đời thường", "Everyday situations")
        : t("Luyện nghe và phát âm", "Listening and pronunciation");

  const topic = allTopics.find(({ slug }) => slug === expedition.topic);
  const title =
    expedition.kind === "daily"
      ? t("Luyện tập hằng ngày", "Daily challenge")
      : topic && expedition.title.startsWith(topic.name + " · ")
        ? t(
            expedition.title,
            expedition.title.replace(topic.name, topic.nameEn),
          )
        : expedition.title;
  return (
    <div className="expedition-page">
      <div className="expedition-topline">
        <Link className="back-link" to={back}>
          <ArrowLeft size={17} />{" "}
          {expedition.kind === "lesson"
            ? t("Về bài học", "Back to challenge details")
            : t("Về chủ đề", "Back to the map")}
        </Link>
        <AdventureHud />
      </div>
      <header className="expedition-heading">
        <p>
          <Flag size={16} /> {label}
        </p>
        <h1>{title}</h1>
      </header>
      <StageMap run={run} count={expedition.stages.length} />
      {!run ? (
        <section className="card expedition-panel">
          <h2>{t("Chuẩn bị luyện tập", "Get ready")}</h2>
          <CharacterReaction>
            {expedition.stages[0].lesson.pronunciation
              ? t(
                  "Cùng mình nghe hội thoại, nghe mẫu phát âm rồi nhắc lại thành tiếng.",
                  "Listen to the conversation and the pronunciation sample, then repeat the sample aloud.",
                )
              : t(
                  "Nghe hội thoại rồi chọn đáp án. Bạn có thể tua lại những đoạn cần nghe thêm.",
                  "Listen to the conversation and choose your answer. You can replay sections as needed.",
                )}
          </CharacterReaction>
          <p>
            {expedition.stages.length}
            {t(" câu hỏi · ", " questions · ")}
            {STAGE_COINS}
            {t(
              " vàng mỗi câu · Quà giữa và cuối bài",
              " gold per cleared question · Gifts along the way",
            )}
          </p>
          <Equipment loadout={adventure.loadout} />
          {!canStart && (
            <p role="status">
              {t(
                "Bạn đã hết năng lượng. Hãy đợi hồi hoặc dùng đồ ăn ở cửa hàng.",
                "You’re out of energy. Wait for it to recover or use food from the shop.",
              )}
            </p>
          )}
          <div className="adventure-actions">
            <Button onClick={start} disabled={!canStart}>
              {t("Bắt đầu thử thách ", "Start challenge ")}
              <ArrowRight size={17} />
            </Button>
            <Link className="btn btn-secondary" to="/shop">
              <Store size={17} />
              {t(" Cửa hàng & trang bị", " Shop and gear")}
            </Link>
          </div>
        </section>
      ) : run.finished ? (
        <section className="card expedition-panel">
          <h2 ref={completionHeading} tabIndex={-1}>
            <Trophy size={25} />
            {t(" Hoàn thành bài luyện", " Finish challenge")}
          </h2>
          {justUnlocked && unlockFrom.current && next && (
            <div className="expedition-unlock">
              <h3>
                {t("Đã mở khóa bài tiếp theo", "Next challenge unlocked")}
              </h3>
              <TopicJourney
                key={`${unlockFrom.current}:${next.id}`}
                unlock={{ from: unlockFrom.current, to: next.id }}
              />
            </div>
          )}
          <CharacterReaction mood="complete">
            {t(
              "Mình luyện xong buổi này rồi! Cùng xem lại câu trả lời và nhắc lại mẫu phát âm nhé.",
              "You made it! Review your answers and try saying the sample aloud.",
            )}
          </CharacterReaction>
          <p>
            {run.outcomes.filter((stage) => stage.correct).length}/
            {run.outcomes.length}
            {t(" câu đúng ·", " correct ·")}{" "}
            {run.outcomes.reduce((total, stage) => total + stage.coins, 0)}
            {t(" vàng đã nhận", " gold earned")}
          </p>
          <ul className="expedition-results">
            {run.attempts.map((attempt) => (
              <li key={attempt.id}>
                <Link
                  className="text-link"
                  to={`/practice/${attempt.lessonId}/result?attempt=${attempt.id}`}
                >
                  {
                    expedition.stages.find(
                      (stage) => stage.lesson.id === attempt.lessonId,
                    )?.lesson.title
                  }{" "}
                  · {attempt.score}/{attempt.total}
                  {t(" đúng", " correct")} <ArrowRight size={16} />
                </Link>
              </li>
            ))}
          </ul>
          {expedition.kind !== "daily" && (
            <Button disabled={!canStart} onClick={start}>
              {t("Luyện lại", "Play again")}
            </Button>
          )}
          {expedition.kind === "daily" && (
            <p>
              {t(
                "Bài luyện mới mở vào ngày mai.",
                "The next daily challenge opens tomorrow.",
              )}
            </p>
          )}
        </section>
      ) : (
        <ExpeditionStage
          key={run.version}
          expedition={expedition}
          run={run}
          health={health}
          onRestart={start}
          onBeforeFinish={() => {
            unlockFrom.current = next?.id;
          }}
        />
      )}
    </div>
  );
}

function ExpeditionStage({
  expedition,
  run,
  health,
  onRestart,
  onBeforeFinish,
}: {
  expedition: Expedition;
  run: ExpeditionRun;
  health: number;
  onRestart: () => void;
  onBeforeFinish: () => void;
}) {
  const { t } = useLanguage();
  const { act, adventure, journey } = useApp();
  const [playback, setPlayback] = useState({ lessonId: "", time: 0 });
  const controlsRef = useRef<AudioControls>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const { lesson, question } = expedition.stages[run.index];
  const clip = questionClip(lesson, question.id);
  const time = playback.lessonId === lesson.id ? playback.time : 0;
  const finalStage = run.index === expedition.stages.length - 1;
  const outcome = resolvedStage(expedition, run);
  const reactionRef = useRef<HTMLElement>(null);
  const chest = outcome?.chest;
  const loot = findItem(chest?.itemId);
  const selected = run.selected;
  const potion = findItem(run.loadout.potion);
  const pet = run.loadout.pet;
  const feedback = run.feedback ?? (run.finalMisses ? "damage" : undefined);
  const previousReaction = useRef({ outcome, feedback });
  const runAction = {
    expedition,
    key: runKey(expedition),
    version: run.version,
    index: run.index,
  };

  useEffect(() => {
    if (run.index > 0) headingRef.current?.focus({ preventScroll: true });
  }, [run.index]);
  useEffect(() => {
    const previous = previousReaction.current;
    if (
      (outcome && !previous.outcome) ||
      (feedback && feedback !== previous.feedback)
    ) {
      reactionRef.current?.focus();
    }
    previousReaction.current = { outcome, feedback };
  }, [outcome, feedback]);

  return (
    <>
      <details className="card equipped-panel">
        <summary>{t("Trang bị của lượt này", "Gear for this run")}</summary>
        <Equipment loadout={run.loadout} />
      </details>
      <div className="active-stage-heading">
        <div>
          <p>
            {t("Câu ", "Question ")}
            {run.index + 1}/{expedition.stages.length}
            {finalStage && t("· Câu cuối", "· Final question")}
          </p>
          <h2 ref={headingRef} tabIndex={-1}>
            <span lang="en-US">{lesson.title}</span>
          </h2>
        </div>
      </div>
      {lesson.culture && (
        <details className="card culture-note">
          <summary>{t("Ghi chú văn hóa", "Culture note")}</summary>
          <p>{t(lesson.culture, lesson.cultureEn ?? lesson.culture)}</p>
        </details>
      )}
      <AudioPlayer
        src={lesson.audioUrl}
        pronunciation={lesson.pronunciation}
        renderProgressMarker={
          pet ? (playing) => <Sprite id={pet} walking={playing} /> : undefined
        }
        controlsRef={controlsRef}
        clipScope={question.id}
        onTimeChange={(value) =>
          setPlayback({ lessonId: lesson.id, time: value })
        }
      />
      {health === 0 && !outcome && !run.failed && (
        <p className="stage-alert" role="status">
          <EnergyIcon size={18} />
          <span>
            {t(
              "Hết năng lượng. Đợi hồi hoặc",
              "Out of energy. Wait for it to recover or",
            )}{" "}
            <Link className="text-link" to="/shop">
              {t("đến cửa hàng dùng đồ ăn", "use food from the shop")}
            </Link>
            .
          </span>
        </p>
      )}
      {run.usedPotion && potion && (
        <p className="stage-alert" role="status">
          <EnergyIcon size={18} />{" "}
          {t(
            `Đã tự dùng ${potion.name} khi năng lượng về 0. Lượt luyện sẽ kết thúc nếu lại hết năng lượng.`,
            `You used ${potion.nameEn} when your energy reached zero. If you run out again, this run ends.`,
          )}
        </p>
      )}
      {!outcome && (feedback || finalStage) && (
        <p className="stage-alert" role="status">
          {feedback === "shield" ? (
            <>
              <BookOpen size={18} />
              {t(
                " Đã dùng một lượt từ điển để giữ năng lượng. Hãy thử lại câu cuối.",
                " Your dictionary protected your energy. Try the final question again.",
              )}
            </>
          ) : feedback === "damage" ? (
            <>
              <XCircle size={18} />
              {t(
                " Chưa đúng. Bạn mất 1 năng lượng. Hãy chọn lại.",
                " Incorrect. You lost 1 energy. Choose again.",
              )}
            </>
          ) : (
            <>
              <Flag size={18} />
              {t(
                " Hãy trả lời đúng câu cuối để hoàn thành bài luyện.",
                " Answer the final question correctly to finish the challenge.",
              )}
            </>
          )}
        </p>
      )}
      <div className="stage-question-layout">
        <QuestionCard
          question={question}
          index={run.index}
          value={outcome?.answer ?? selected}
          checked={!finalStage && Boolean(outcome)}
          inactive={run.failed || health === 0 || Boolean(outcome)}
          onChange={(value) =>
            act({ ...runAction, type: "select", answer: value })
          }
        />
        <CharacterReaction
          reactionRef={reactionRef}
          mood={
            outcome?.correct
              ? "correct"
              : outcome?.skipped || feedback === "shield"
                ? "dictionary"
                : feedback
                  ? "retry"
                  : "ready"
          }
        >
          {outcome?.correct
            ? t(
                "Bạn nghe đúng rồi! Thử nhắc lại câu mẫu cùng mình nhé.",
                "You heard it right! Try repeating that line aloud.",
              )
            : outcome?.skipped
              ? t(
                  "Cùng xem đáp án rồi chuyển sang câu tiếp theo nhé.",
                  "Review the answer, then move on to the next question.",
                )
              : feedback
                ? t(
                    "Nghe thêm một lần và để ý âm hoặc cụm từ trong câu hỏi.",
                    "Listen again for the sound or phrase in the question.",
                  )
                : t(
                    "Mình nghe đoạn hội thoại rồi chọn đáp án nhé.",
                    "Listen to the conversation and choose an answer.",
                  )}
        </CharacterReaction>
        {(outcome || feedback) && (
          <div className="card stage-replay">
            <strong className={outcome?.correct ? "text-green" : "text-red"}>
              {outcome?.correct ? (
                <CheckCircle2 size={19} />
              ) : (
                <XCircle size={19} />
              )}
              {outcome?.correct
                ? t("Chính xác!", "Correct!")
                : t("Chưa đúng.", "Incorrect.")}
            </strong>
            {clip && (
              <Button
                variant="secondary"
                onClick={() => controlsRef.current?.playClip(clip)}
              >
                <RotateCcw size={17} />
                {t(" Nghe lại", " Listen again")}
              </Button>
            )}
          </div>
        )}
        {outcome ? (
          <div className="card stage-reward">
            {finalStage && (
              <p role="status">
                <CheckCircle2 size={18} />
                {t(
                  " Đã trả lời đúng câu cuối.",
                  " You answered the final question correctly.",
                )}
              </p>
            )}
            <p>
              <Coins size={19} />{" "}
              <strong>
                +{outcome.coins}
                {t(" vàng", " gold")}
              </strong>
              {outcome.bonus > 0 && (
                <span>
                  {t(
                    `Gồm +${outcome.bonus} từ sổ tay`,
                    `Includes +${outcome.bonus} from your notebook`,
                  )}
                </span>
              )}
            </p>
            {question.pronunciationTarget &&
              adventure.notebookLessonIds?.includes(lesson.id) && (
                <p>
                  <BookOpen size={18} aria-hidden="true" />
                  <Link className="text-link" to="/shop?category=sword">
                    {t("Đã lưu vào sổ tay", "Saved to your notebook")}
                  </Link>
                </p>
              )}
            {!outcome.correct && !outcome.skipped && (
              <p>
                <EnergyIcon size={17} />
                {t(" −1 năng lượng", " −1 energy")}
              </p>
            )}
            {chest &&
              loot &&
              (chest.opened ? (
                <p role="status">
                  <CheckCircle2 size={18} /> {t(loot.name, loot.nameEn)}{" "}
                  {loot.durability
                    ? t("· Đã nạp đầy lượt dùng", "· Fully refilled")
                    : t("· Đã thêm vào túi", "· Added to your bag")}
                </p>
              ) : (
                <Button
                  variant="secondary"
                  onClick={() => act({ ...runAction, type: "open" })}
                >
                  <Gift size={18} />
                  {t(" Mở quà", " Open gift")}{" "}
                  {chest.kind === "potion"
                    ? t("đồ ăn", "food")
                    : t("dụng cụ", "tool")}
                </Button>
              ))}
            <Button
              disabled={Boolean(chest && !chest.opened)}
              onClick={() => {
                if (finalStage) onBeforeFinish();
                act({ ...runAction, type: "advance" });
              }}
            >
              {run.index + 1 === expedition.stages.length
                ? t("Hoàn thành bài luyện", "Finish challenge")
                : t("Câu tiếp theo", "Next question")}{" "}
              <ArrowRight size={17} />
            </Button>
          </div>
        ) : run.failed ? (
          <div className="card stage-reward">
            <p role="status">
              <EnergyIcon size={18} />
              {t(
                " Hồi năng lượng để bắt đầu lượt mới.",
                " Recover energy to start a new run.",
              )}
            </p>
            <Button disabled={health === 0} onClick={onRestart}>
              {t("Thử lại ", "Try again ")}
              <ArrowRight size={17} />
            </Button>
            <Link className="btn btn-secondary" to="/shop">
              <Store size={17} />
              {t(" Đến cửa hàng", " Visit the shop")}
            </Link>
          </div>
        ) : (
          <div className="stage-submit">
            <Button
              disabled={selected === undefined || health === 0}
              onClick={() =>
                act({
                  ...runAction,
                  type: "answer",
                  unlocked: journey.completedLessonCount,
                  random: Math.random(),
                })
              }
            >
              {t("Kiểm tra đáp án ", "Check answer ")}
              <ArrowRight size={17} />
            </Button>
          </div>
        )}
      </div>
      <TranscriptPanel
        url={lesson.transcriptUrl}
        currentTime={time}
        onSeek={(value) => controlsRef.current?.seek(value)}
      />
    </>
  );
}
