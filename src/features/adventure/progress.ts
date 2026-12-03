import type { Attempt } from "../../types";
import type { AdventureState, Expedition } from "../../types/adventure";

export function getCompletionProgress(
  campaigns: readonly Expedition[],
  state: Pick<AdventureState, "attempts" | "clearedCampaigns">,
  earlierAttempts: readonly Attempt[],
) {
  const attempted = new Set(
    [...earlierAttempts, ...state.attempts].map(({ lessonId }) => lessonId),
  );
  const cleared = new Set(state.clearedCampaigns);
  const completedLessons = new Set<string>();
  for (const { id, stages } of campaigns) {
    const campaignCleared = cleared.has(id);
    for (const { lesson } of stages) {
      if (campaignCleared || attempted.has(lesson.id))
        completedLessons.add(lesson.id);
    }
  }

  const completedCampaigns = new Set(
    campaigns
      .filter(({ stages }) =>
        stages.every(({ lesson }) => completedLessons.has(lesson.id)),
      )
      .map(({ id }) => id),
  );
  return { completedCampaigns, completedLessons };
}
