import { useLanguage } from "./LanguageProvider";
import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import type { ReactNode } from "react";
import type { User } from "@supabase/supabase-js";
import type { Attempt, Profile } from "../../types";
import { useLocalStorage } from "../../hooks/useLocalStorage";
import { getJourneyProgress } from "../../data/mock/expeditions";
import {
  applyAdventureAction,
  initialAdventure,
} from "../../features/adventure/engine";
import type { AdventureAction } from "../../features/adventure/engine";
import type { AdventureState } from "../../types/adventure";
import { useAttemptSync } from "../../hooks/useAttemptSync";
import {
  loadLearningData,
  saveBookmark,
  saveProfile,
  syncLocalBookmarks,
} from "../../services/learningData";
import { supabase } from "../../services/supabase";
import { Button, ErrorState, Loading } from "../../components/ui";
import { activeTheme } from "../../features/themes/selection";
import { themeArtwork } from "../../features/themes/artwork";
import ThemeArtworkCredit from "../../features/themes/ThemeArtworkCredit";

type LearningData = Awaited<ReturnType<typeof loadLearningData>>;

function useAppState(user?: User, loaded?: LearningData) {
  const { t } = useLanguage();
  const [guestBookmarks, setGuestBookmarks] = useLocalStorage<string[]>(
    "listenup.bookmarks",
    [],
  );
  const [legacyAttempts] = useLocalStorage<Attempt[]>("listenup.attempts", []);
  const [importedBookmarks, setImportedBookmarks] = useLocalStorage<string[]>(
    user ? `listenup.ipa.bookmarks.${user.id}` : "listenup.ipa.bookmarks",
    [],
  );
  const [adventure, setAdventure] = useLocalStorage<AdventureState>(
    user ? `listenup.adventure.v1.${user.id}` : "listenup.adventure.v1",
    initialAdventure,
  );
  const localAttempts = useMemo(
    () =>
      user ? adventure.attempts : [...legacyAttempts, ...adventure.attempts],
    [user, legacyAttempts, adventure.attempts],
  );
  const sync = useAttemptSync(user?.id, localAttempts, loaded?.attempts ?? []);
  const earlierAttempts = user ? sync.confirmed : legacyAttempts;
  const journey = getJourneyProgress(adventure, earlierAttempts);
  const act = (action: AdventureAction) => {
    const now = Date.now();
    setAdventure((previous) => {
      if (action.type === "start") {
        const progress = getJourneyProgress(previous, earlierAttempts);
        if (
          progress.lockedCampaigns.has(action.expedition.id) ||
          (action.expedition.kind === "lesson" &&
            progress.lockedLessons.has(action.expedition.id))
        ) {
          return previous;
        }
      }
      return applyAdventureAction(previous, action, now);
    });
  };
  const [guestProfile, setGuestProfile] = useLocalStorage<Profile>(
    "listenup.profile",
    {
      name: "Bạn",
      email: "",
      goal: 15,
    },
  );
  const [preferences, setPreferences] = useLocalStorage(
    "listenup.preferences",
    { speed: 1, volume: 0.8, largeTranscript: false },
  );
  const [toast, setToast] = useState("");
  const notify = (message: string) => setToast(message);
  const [cloudProfile, setCloudProfile] = useState(loaded?.profile);
  const [cloudBookmarks, setCloudBookmarks] = useState(loaded?.bookmarks ?? []);
  const bookmarkLock = useRef(false);
  const profileLock = useRef(false);
  const [savingBookmark, setSavingBookmark] = useState(false);
  const [savingProfile, setSavingProfile] = useState(false);
  const [migratingBookmarks, setMigratingBookmarks] = useState(
    Boolean(user && importedBookmarks.length),
  );
  const [bookmarkSyncFailed, setBookmarkSyncFailed] = useState(false);
  const [bookmarkSyncRevision, setBookmarkSyncRevision] = useState(0);
  const userId = user?.id;
  useEffect(() => {
    if (!userId || importedBookmarks.length === 0) return;
    const controller = new AbortController();
    setMigratingBookmarks(true);
    setBookmarkSyncFailed(false);
    void syncLocalBookmarks(userId, importedBookmarks, controller.signal).then(
      () => {
        if (controller.signal.aborted) return;
        setCloudBookmarks((previous) => [
          ...new Set([...previous, ...importedBookmarks]),
        ]);
        setImportedBookmarks([]);
        setMigratingBookmarks(false);
      },
      () => {
        if (controller.signal.aborted) return;
        setBookmarkSyncFailed(true);
        setMigratingBookmarks(false);
      },
    );
    return () => controller.abort();
  }, [userId, importedBookmarks, setImportedBookmarks, bookmarkSyncRevision]);
  const bookmarks = [
    ...new Set([
      ...(user ? cloudBookmarks : guestBookmarks),
      ...importedBookmarks,
    ]),
  ];
  const profile = cloudProfile ?? guestProfile;
  const toggleBookmark = async (id: string) => {
    const saved = !bookmarks.includes(id);
    const update = (previous: string[]) =>
      saved ? [...previous, id] : previous.filter((item) => item !== id);
    if (!user) {
      setGuestBookmarks(update);
      if (!saved && importedBookmarks.includes(id))
        setImportedBookmarks(update);
      return;
    }
    if (bookmarkLock.current || migratingBookmarks) return;
    bookmarkLock.current = true;
    setSavingBookmark(true);
    try {
      await saveBookmark(user.id, id, saved);
      setCloudBookmarks(update);
      if (!saved && importedBookmarks.includes(id)) {
        setImportedBookmarks(update);
        if (importedBookmarks.length === 1) setBookmarkSyncFailed(false);
      }
      notify(
        saved
          ? t("Đã lưu bài học.", "Challenge saved.")
          : t("Đã bỏ lưu bài học.", "Challenge removed from bookmarks."),
      );
    } catch {
      notify(
        t(
          "Không lưu được thay đổi. Vui lòng thử lại.",
          "Could not save changes. Try again.",
        ),
      );
    } finally {
      bookmarkLock.current = false;
      setSavingBookmark(false);
    }
  };
  const setProfile = async (next: Profile) => {
    if (!user) {
      setGuestProfile(next);
      return true;
    }
    if (profileLock.current) return false;
    profileLock.current = true;
    setSavingProfile(true);
    try {
      await saveProfile(user.id, next);
      setCloudProfile(next);
      return true;
    } catch {
      notify(
        t(
          "Không lưu được hồ sơ. Vui lòng thử lại.",
          "Could not save your profile. Try again.",
        ),
      );
      return false;
    } finally {
      profileLock.current = false;
      setSavingProfile(false);
    }
  };
  return {
    bookmarks,
    toggleBookmark,
    savingBookmark: savingBookmark || migratingBookmarks,
    attempts: sync.attempts,
    adventure,
    journey,
    act,
    profile,
    setProfile,
    savingProfile,
    user,
    preferences,
    setPreferences,
    toast,
    setToast,
    notify,
    syncError: sync.failed || bookmarkSyncFailed,
    retrySync: () => {
      sync.retry();
      setBookmarkSyncRevision((value) => value + 1);
    },
  };
}
type AppState = ReturnType<typeof useAppState>;
const AppContext = createContext<AppState | null>(null);
function LearningProvider({
  children,
  user,
  data,
}: {
  children: ReactNode;
  user?: User;
  data?: LearningData;
}) {
  const state = useAppState(user, data);
  const theme = activeTheme(state.adventure);
  const artwork = themeArtwork(theme);
  return (
    <AppContext.Provider value={state}>
      <div className="app-theme" data-theme={theme} style={artwork}>
        {children}
        {artwork && (
          <div className="container theme-background-credit">
            <ThemeArtworkCredit />
          </div>
        )}
      </div>
    </AppContext.Provider>
  );
}

function AccountData({ user, children }: { user: User; children: ReactNode }) {
  const { t } = useLanguage();
  const [data, setData] = useState<LearningData>();
  const [failed, setFailed] = useState(false);
  const [signOutFailed, setSignOutFailed] = useState(false);
  const [revision, setRevision] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    void loadLearningData(user, controller.signal).then(
      (loaded) => {
        if (!controller.signal.aborted) setData(loaded);
      },
      () => {
        if (!controller.signal.aborted) setFailed(true);
      },
    );
    return () => controller.abort();
  }, [user, revision]);

  if (data)
    return (
      <LearningProvider user={user} data={data}>
        {children}
      </LearningProvider>
    );
  return (
    <main className="container">
      {failed ? (
        <>
          <ErrorState
            message={t(
              "Không tải được dữ liệu tài khoản. Kiểm tra kết nối và thử lại.",
              "Could not load your account data. Check your connection and try again.",
            )}
            retry={() => {
              setFailed(false);
              setRevision((value) => value + 1);
            }}
          />
          <Button
            variant="secondary"
            onClick={async () => {
              const result = await supabase?.auth.signOut({ scope: "local" });
              if (result?.error) setSignOutFailed(true);
            }}
          >
            {t("Đăng xuất", "Sign out")}
          </Button>
          {signOutFailed && (
            <ErrorState
              message={t(
                "Không đăng xuất được. Vui lòng thử lại.",
                "Could not sign out. Try again.",
              )}
            />
          )}
        </>
      ) : (
        <Loading />
      )}
    </main>
  );
}

export function AppProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null | undefined>(
    supabase ? undefined : null,
  );
  useEffect(() => {
    if (!supabase) return;
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser((previous) => {
        const next = session?.user ?? null;
        return previous?.id === next?.id &&
          previous?.email === next?.email &&
          previous !== undefined
          ? previous
          : next;
      });
    });
    return () => subscription.unsubscribe();
  }, []);

  if (user === undefined)
    return (
      <main className="container">
        <Loading />
      </main>
    );
  if (user)
    return (
      <AccountData key={user.id} user={user}>
        {children}
      </AccountData>
    );
  return <LearningProvider>{children}</LearningProvider>;
}
export function useApp() {
  const context = useContext(AppContext);
  if (!context) throw new Error("AppProvider is required");
  return context;
}
