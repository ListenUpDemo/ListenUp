import { useEffect, useState } from "react";
import { submitAttempt } from "../services/learningData";
import type { Attempt } from "../types";

export function useAttemptSync(
  userId: string | undefined,
  localAttempts: Attempt[],
  loadedAttempts: Attempt[],
) {
  const [confirmed, setConfirmed] = useState(loadedAttempts);
  const [failed, setFailed] = useState(false);
  const [revision, setRevision] = useState(0);
  const retry = () => setRevision((value) => value + 1);

  useEffect(() => {
    if (!userId) return;
    const knownIds = new Set(confirmed.map(({ id }) => id));
    const pending = localAttempts.filter(({ id }) => !knownIds.has(id));
    if (pending.length === 0) return;

    const controller = new AbortController();
    setFailed(false);
    async function sync(id: string) {
      const saved: Attempt[] = [];
      let failed = false;
      for (const attempt of pending) {
        if (controller.signal.aborted) return;
        try {
          saved.push(await submitAttempt(id, attempt, controller.signal));
        } catch {
          failed = true;
        }
      }
      if (controller.signal.aborted) return;
      // A partial batch can succeed. Keep accepted rows while leaving the
      // remaining attempts on disk for the next retry.
      if (saved.length) setConfirmed((previous) => [...previous, ...saved]);
      setFailed(failed);
    }
    void sync(userId);
    return () => controller.abort();
  }, [userId, localAttempts, confirmed, revision]);

  const merged = new Map(localAttempts.map((attempt) => [attempt.id, attempt]));
  for (const attempt of confirmed) merged.set(attempt.id, attempt);
  const attempts = [...merged.values()].sort(
    (a, b) => Date.parse(a.completedAt) - Date.parse(b.completedAt),
  );
  return { attempts, confirmed, failed, retry };
}
