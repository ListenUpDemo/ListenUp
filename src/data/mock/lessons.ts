import type { Lesson, Level } from "../../types";
import {
  lessons as legacyLessons,
  topics as legacyTopics,
} from "./legacyLessons";
import stories from "./us-lessons.json";
import audioTimings from "./usAudioTimings.json";
import { importedLessons } from "./importedLessons";
import { importedTopics } from "./importedTopic";
import { sortByLevel } from "../../utils/scoring.mjs";

export { levelLabels, levelLabelsEn } from "./legacyLessons";

export const sampleTopics = [
  {
    slug: "arrival",
    name: "Những ngày đầu",
    description: "Đọc biển ở sân bay, hỏi tuyến xe và xác nhận điểm đến.",
    nameEn: "Arrivals",
    descriptionEn:
      "Read airport signs, ask about bus routes and confirm your destination.",
    icon: "plane",
    color: "blue",
  },
  {
    slug: "daily-life",
    name: "Sinh hoạt hằng ngày",
    description: "Gọi món, phân biệt dùng tại quán và mang đi.",
    nameEn: "Daily life",
    descriptionEn: "Order food and drinks for here or to go.",
    icon: "coffee",
    color: "peach",
  },
  {
    slug: "community",
    name: "Hàng xóm & cộng đồng",
    description: "Chào hàng xóm, tham dự potluck và làm thẻ thư viện.",
    nameEn: "Neighbors and community",
    descriptionEn: "Greet a neighbor, join a potluck and get a library card.",
    icon: "book",
    color: "green",
  },
  {
    slug: "workplace",
    name: "Ngày đầu đi làm",
    description: "Hẹn trao đổi nhanh với đồng nghiệp và xác nhận giờ họp.",
    nameEn: "First days at work",
    descriptionEn: "Check in with coworkers and confirm a meeting time.",
    icon: "briefcase",
    color: "purple",
  },
];

const assetBase = `${import.meta.env.BASE_URL}assets`;

const sampleLessons: Lesson[] = stories.map((story) => {
  const topic = sampleTopics.find(({ slug }) => slug === story.topic);
  const timing = audioTimings[story.id as keyof typeof audioTimings];
  if (!topic || !timing) throw new Error(`Missing lesson data for ${story.id}`);

  return {
    id: story.id,
    slug: story.id,
    title: story.title,
    description: story.culture,
    descriptionEn: story.cultureEn,
    level: story.level as Level,
    topic: topic.slug,
    duration: timing.duration,
    color: topic.color,
    icon: topic.icon,
    audioUrl: `${assetBase}/audio/${timing.folder}/${story.id}.wav`,
    transcriptUrl: `${assetBase}/transcripts/${story.id}.json`,
    culture: story.culture,
    cultureEn: story.cultureEn,
    pronunciation: {
      phrase: story.lines[story.sample][1],
      ipa: story.ipa,
      tip: story.tip,
      tipEn: story.tipEn,
      start: timing.start,
      end: timing.end,
    },
    questions: story.questions.map((question, index) => ({
      ...question,
      id: `${story.id}-${index + 1}`,
    })),
  };
});

const availableTopics = importedTopics.filter(({ slug }) =>
  importedLessons.some(({ topic }) => topic === slug),
);
const orderedImportedLessons = sortByLevel(
  availableTopics.flatMap(({ slug }) =>
    importedLessons.filter(({ topic }) => topic === slug),
  ),
);
const orderedSampleLessons = sortByLevel(sampleLessons);
const orderedLegacyLessons = sortByLevel(legacyLessons);

export const topics = importedLessons.length ? availableTopics : sampleTopics;
export const lessons = importedLessons.length
  ? orderedImportedLessons
  : orderedSampleLessons;
export const allLessons = sortByLevel([
  ...orderedImportedLessons,
  ...orderedSampleLessons,
  ...orderedLegacyLessons,
]);
export const allTopics = [...availableTopics, ...sampleTopics, ...legacyTopics];
