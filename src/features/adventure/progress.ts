import type { Attempt } from "../../types";
import type { AdventureState, Expedition } from "../../types/adventure";

interface RewardTopic {
  slug: string;
  name: string;
  lessonIds: readonly string[];
}

export function getCompletionProgress(
  campaigns: readonly Expedition[],
  rewardTopics: readonly RewardTopic[],
  state: Pick<AdventureState, "attempts" | "clearedCampaigns">,
  earlierAttempts: readonly Attempt[],
) {
  const completedLessons = new Set(
    [...earlierAttempts, ...state.attempts].map(({ lessonId }) => lessonId),
  );
  const cleared = new Set(state.clearedCampaigns);
  for (const { id, stages } of campaigns) {
    if (cleared.has(id)) {
      for (const { lesson } of stages) completedLessons.add(lesson.id);
    }
  }

  const completedCampaigns = new Set(
    campaigns
      .filter(({ stages }) =>
        stages.every(({ lesson }) => completedLessons.has(lesson.id)),
      )
      .map(({ id }) => id),
  );
  const topicProgress = rewardTopics.map(({ slug, name, lessonIds }) => ({
    slug,
    name,
    completed: lessonIds.filter((id) => completedLessons.has(id)).length,
    total: lessonIds.length,
  }));
  const masteredTopics = topicProgress
    .filter(({ completed, total }) => total > 0 && completed === total)
    .map(({ slug }) => slug);

  return { completedCampaigns, topicProgress, masteredTopics };
}
