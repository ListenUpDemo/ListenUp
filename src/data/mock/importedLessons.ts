import type { Lesson } from "../../types";
import exercises from "./imported-exercises.json";
import { importedTopics } from "./importedTopic";

const audio = import.meta.glob<string>("../imported-media/*.mp3", {
  eager: true,
  import: "default",
  query: "?url",
});
const transcripts = import.meta.glob<string>(
  ["../imported-media/*.json", "!../imported-media/*.meta.json"],
  { eager: true, import: "default", query: "?url&no-inline" },
);
const metadata = import.meta.glob<{ duration: number }>(
  "../imported-media/*.meta.json",
  { eager: true, import: "default" },
);

export const importedLessons: Lesson[] = exercises.flatMap(
  ({
    id,
    title,
    description,
    descriptionEn,
    level,
    topic: topicSlug,
    questions,
  }) => {
    const topic = importedTopics.find(({ slug }) => slug === topicSlug);
    if (!topic) throw new Error(`Unknown imported topic: ${topicSlug}`);
    const path = `../imported-media/${id}`;
    const audioUrl = audio[`${path}.mp3`];
    const transcriptUrl = transcripts[`${path}.json`];
    const timings = metadata[`${path}.meta.json`];
    if (!audioUrl || !transcriptUrl || !timings) return [];

    return [
      {
        id,
        slug: id,
        title,
        description,
        descriptionEn,
        level: level as Lesson["level"],
        topic: topic.slug,
        color: topic.color,
        icon: topic.icon,
        duration: timings.duration,
        audioUrl,
        transcriptUrl,
        questions: questions.map((question, index) => ({
          ...question,
          id: `${id}-${index + 1}`,
        })),
      },
    ];
  },
);
