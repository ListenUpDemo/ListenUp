import type { User } from "@supabase/supabase-js";
import type { Attempt, Profile } from "../types";
import { supabase } from "./supabase";

type ProfileRow = Pick<Profile, "name" | "goal">;
type AttemptRow = Omit<Attempt, "lessonId" | "completedAt"> & {
  lesson_id: string;
  completed_at: string;
};

function toAttempt({
  lesson_id,
  completed_at,
  id,
  answers,
  score,
  total,
  seconds,
}: AttemptRow): Attempt {
  return {
    id,
    lessonId: lesson_id,
    completedAt: completed_at,
    answers,
    score,
    total,
    seconds,
  };
}

function database() {
  if (!supabase) throw new Error("Supabase is not configured");
  return supabase;
}

async function readAttempts(userId: string, signal: AbortSignal) {
  const attempts: Attempt[] = [];
  const pageSize = 100;
  for (let offset = 0; ; offset += pageSize) {
    const { data, error } = await database()
      .from("attempts")
      .select("id, lesson_id, answers, score, total, completed_at, seconds")
      .eq("user_id", userId)
      .order("completed_at")
      .order("id")
      .range(offset, offset + pageSize - 1)
      .abortSignal(signal)
      .returns<AttemptRow[]>();
    if (error) throw error;
    attempts.push(...data.map(toAttempt));
    if (data.length < pageSize) return attempts;
  }
}

export async function loadLearningData(user: User, signal: AbortSignal) {
  const client = database();
  const [profile, bookmarks, attempts] = await Promise.all([
    client
      .from("profiles")
      .select("name, goal")
      .eq("user_id", user.id)
      .abortSignal(signal)
      .returns<ProfileRow[]>()
      .maybeSingle(),
    client
      .from("bookmarks")
      .select("lesson_id")
      .eq("user_id", user.id)
      .abortSignal(signal)
      .returns<{ lesson_id: string }[]>(),
    readAttempts(user.id, signal),
  ]);
  if (profile.error) throw profile.error;
  if (bookmarks.error) throw bookmarks.error;
  const fallbackName: unknown = user.user_metadata.display_name;
  return {
    profile: {
      name:
        profile.data?.name ??
        (typeof fallbackName === "string" && fallbackName.trim().length
          ? fallbackName.trim().slice(0, 60)
          : "Bạn"),
      goal: profile.data?.goal ?? 15,
      email: user.email ?? "",
    },
    bookmarks: bookmarks.data.map(({ lesson_id }) => lesson_id),
    attempts,
  };
}

export async function saveProfile(userId: string, { name, goal }: Profile) {
  const { error } = await database()
    .from("profiles")
    .upsert({ user_id: userId, name, goal });
  if (error) throw error;
}

export async function saveBookmark(
  userId: string,
  lessonId: string,
  saved: boolean,
) {
  const table = database().from("bookmarks");
  const { error } = saved
    ? await table.upsert(
        { user_id: userId, lesson_id: lessonId },
        { ignoreDuplicates: true },
      )
    : await table.delete().eq("user_id", userId).eq("lesson_id", lessonId);
  if (error) throw error;
}

export async function syncLocalBookmarks(
  userId: string,
  lessonIds: string[],
  signal: AbortSignal,
) {
  const { error } = await database()
    .from("bookmarks")
    .upsert(
      [...new Set(lessonIds)].map((lessonId) => ({
        user_id: userId,
        lesson_id: lessonId,
      })),
      { ignoreDuplicates: true },
    )
    .abortSignal(signal);
  if (error) throw error;
}

export async function submitAttempt(
  userId: string,
  attempt: Attempt,
  signal: AbortSignal,
) {
  const { data, error } = await database()
    .rpc("submit_listenup_attempt", {
      learner: userId,
      attempt_id: attempt.id,
      lesson: attempt.lessonId,
      selected_answers: attempt.answers,
      finished_at: attempt.completedAt,
      elapsed_seconds: attempt.seconds,
    })
    .abortSignal(signal)
    .returns<AttemptRow[]>()
    .single();
  if (error) throw error;
  return toAttempt(data);
}
