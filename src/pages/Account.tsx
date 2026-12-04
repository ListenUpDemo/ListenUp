import { useLanguage } from "../app/providers/LanguageProvider";
import { useState } from "react";
import type { FormEvent } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { ArrowLeft, ArrowRight, Info, Save, Volume2 } from "lucide-react";
import { useApp } from "../app/providers/AppProvider";
import { Button, Input, Card, ErrorState } from "../components/ui";
import { supabase } from "../services/supabase";
import ThemeSettings from "../features/themes/ThemeSettings";

export function AuthPage({ register = false }: { register?: boolean }) {
  const { t } = useLanguage();
  const { profile, setProfile, notify, user } = useApp();
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");
  const [confirmation, setConfirmation] = useState("");
  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (pending) return;
    if (!supabase) {
      await setProfile({
        ...profile,
        name: register ? name.trim() : email.split("@")[0],
        email,
      });
      notify(
        t(
          "Đã mở trải nghiệm demo. Thông tin chỉ lưu trên trình duyệt này.",
          "Demo started. Your information stays in this browser.",
        ),
      );
      navigate("/dashboard");
      return;
    }

    setPending(true);
    setError("");
    setConfirmation("");
    const password = new FormData(e.currentTarget).get("password");
    if (typeof password !== "string") {
      setPending(false);
      return;
    }
    try {
      const credentials = { email: email.trim(), password };
      const { data, error } = register
        ? await supabase.auth.signUp({
            ...credentials,
            options: {
              data: { display_name: name.trim() },
              emailRedirectTo: new URL(
                import.meta.env.BASE_URL,
                window.location.origin,
              ).href,
            },
          })
        : await supabase.auth.signInWithPassword(credentials);
      if (error) {
        setError(
          error.code === "email_not_confirmed"
            ? t(
                "Hãy xác nhận email trước khi đăng nhập.",
                "Confirm your email before signing in.",
              )
            : error.code === "invalid_credentials"
              ? t(
                  "Email hoặc mật khẩu chưa đúng.",
                  "Your email or password is incorrect.",
                )
              : register
                ? t(
                    "Không đăng ký được. Hãy kiểm tra thông tin và thử lại.",
                    "Registration failed. Check your details and try again.",
                  )
                : t(
                    "Không đăng nhập được. Vui lòng thử lại.",
                    "Sign-in failed. Try again.",
                  ),
        );
      } else if (data.session) {
        navigate("/dashboard", { replace: true });
      } else if (register) {
        setConfirmation(
          t(
            "Hãy kiểm tra hộp thư để xác nhận email, rồi đăng nhập.",
            "Check your inbox to confirm your email, then sign in.",
          ),
        );
      }
    } catch {
      setError(
        t(
          "Không kết nối được với máy chủ. Vui lòng thử lại.",
          "Could not connect to the server. Try again.",
        ),
      );
    } finally {
      setPending(false);
    }
  };
  if (user) return <Navigate to="/dashboard" replace />;
  return (
    <div className="auth-form">
      <Link className="back-link" to="/">
        <ArrowLeft size={16} />
        {t(" Về trang chủ", " Back to the map")}
      </Link>
      <span className="eyebrow">WELCOME TO LISTENUP</span>
      <h1>
        {register
          ? t("Bắt đầu hành trình mới", "Start a new trip")
          : t("Chào mừng bạn trở lại", "Welcome back")}
      </h1>
      <p>
        {register
          ? t(
              "Mỗi ngày một bài nghe, mỗi ngày thêm tự tin.",
              "Build confidence with a listening challenge each day.",
            )
          : t(
              "Một bài nghe thú vị đang chờ bạn.",
              "Your next listening challenge is waiting.",
            )}
      </p>
      {!supabase && (
        <div className="demo-notice">
          <Info size={19} />
          <span>
            {t(
              "Đây là giao diện demo. Chưa kết nối xác thực tài khoản; mật khẩu không được lưu hoặc gửi đi.",
              "This is a local demo. The password is neither saved nor sent.",
            )}
          </span>
        </div>
      )}
      <form onSubmit={submit}>
        {register && (
          <label>
            {t("Họ và tên", "Full name")}
            <Input
              required
              maxLength={60}
              value={name}
              onChange={(e) => setName(e.target.value)}
              autoComplete="name"
              placeholder={t("Bạn tên là gì?", "What’s your name?")}
              pattern=".*\S.*"
            />
          </label>
        )}
        <label>
          Email
          <Input
            required
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            autoComplete="email"
            placeholder="ban@example.com"
          />
        </label>
        <label>
          {t("Mật khẩu", "Password")}
          <Input
            required
            type="password"
            name="password"
            minLength={8}
            autoComplete={register ? "new-password" : "current-password"}
            placeholder={t("Ít nhất 8 ký tự", "At least 8 characters")}
          />
        </label>
        {error && <ErrorState message={error} />}
        {confirmation && <p role="status">{confirmation}</p>}
        <Button type="submit" disabled={pending}>
          {pending
            ? t("Đang xử lý…", "Working…")
            : supabase
              ? register
                ? t("Đăng ký", "Sign up")
                : t("Đăng nhập", "Sign in")
              : register
                ? t("Tạo hồ sơ demo", "Create a demo profile")
                : t("Vào trải nghiệm demo", "Enter the demo")}{" "}
          <ArrowRight size={17} />
        </Button>
      </form>
      <p className="auth-switch">
        {register
          ? t("Đã có tài khoản?", "Already have an account?")
          : t("Chưa có tài khoản?", "Need an account?")}{" "}
        <Link to={register ? "/login" : "/register"}>
          {register ? t("Đăng nhập", "Sign in") : t("Đăng ký", "Sign up")}
        </Link>
      </p>
      <p className="auth-footnote">
        {t("Bạn cũng có thể ", "You can also ")}
        <Link to="/lessons">{t("luyện nghe ngay", "start listening")}</Link>
        {t(" mà không cần điền biểu mẫu.", " without filling out this form.")}
      </p>
    </div>
  );
}
export function ProfilePage() {
  const { t } = useLanguage();
  const { profile, setProfile, notify, savingProfile, user } = useApp();
  const navigate = useNavigate();
  const [name, setName] = useState(profile.name);
  const [email, setEmail] = useState(profile.email);
  const [signingOut, setSigningOut] = useState(false);
  return (
    <>
      <div className="page-heading">
        <span className="eyebrow">{t("GÓC NHỎ CỦA BẠN", "YOUR SPACE")}</span>
        <h1>{t("Hồ sơ cá nhân", "Profile")}</h1>
        <p>
          {t(
            "Lưu thông tin để cá nhân hóa trải nghiệm học tập.",
            "Save your details to personalize your learning experience.",
          )}
        </p>
      </div>
      <Card className="form-card">
        <div className="profile-intro">
          <span className="avatar large">
            {profile.name.charAt(0).toUpperCase()}
          </span>
          <div>
            <h2>{profile.name}</h2>
            <span className="badge neutral">
              {user
                ? t("Tài khoản ListenUp", "ListenUp account")
                : t("Hồ sơ cục bộ", "Local profile")}
            </span>
          </div>
        </div>
        <form
          onSubmit={async (e) => {
            e.preventDefault();
            if (await setProfile({ ...profile, name: name.trim(), email })) {
              notify(
                user
                  ? t("Đã lưu hồ sơ.", "Profile saved.")
                  : t(
                      "Đã lưu hồ sơ trên trình duyệt này.",
                      "Profile saved in this browser.",
                    ),
              );
            }
          }}
        >
          <label>
            {t("Họ và tên", "Full name")}
            <Input
              required
              value={name}
              maxLength={60}
              pattern=".*\S.*"
              onChange={(e) => setName(e.target.value)}
            />
          </label>
          <label>
            Email
            <Input
              type="email"
              value={user ? profile.email : email}
              readOnly={Boolean(user)}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="ban@example.com"
            />
          </label>
          <p className="muted">
            {user
              ? t("Email dùng để đăng nhập.", "Use this email to sign in.")
              : t(
                  "Hồ sơ được lưu trên trình duyệt này.",
                  "Your profile is saved in this browser.",
                )}
          </p>
          <Button type="submit" disabled={savingProfile || signingOut}>
            <Save size={17} />
            {t(" Lưu thay đổi", " Save changes")}
          </Button>
        </form>
        {user && (
          <Button
            variant="secondary"
            disabled={signingOut || savingProfile}
            onClick={async () => {
              setSigningOut(true);
              try {
                const result = await supabase?.auth.signOut({ scope: "local" });
                if (result?.error) throw result.error;
                navigate("/login", { replace: true });
              } catch {
                notify(
                  t(
                    "Không đăng xuất được. Vui lòng thử lại.",
                    "Could not sign out. Try again.",
                  ),
                );
              } finally {
                setSigningOut(false);
              }
            }}
          >
            {signingOut
              ? t("Đang đăng xuất…", "Signing out…")
              : t("Đăng xuất", "Sign out")}
          </Button>
        )}
      </Card>
    </>
  );
}
export function SettingsPage() {
  const { t } = useLanguage();
  const {
    preferences,
    setPreferences,
    profile,
    setProfile,
    notify,
    savingProfile,
    user,
  } = useApp();
  return (
    <>
      <div className="page-heading">
        <span className="eyebrow">
          {t("HỌC THEO CÁCH CỦA BẠN", "LEARN YOUR WAY")}
        </span>
        <h1>{t("Cài đặt", "Settings")}</h1>
        <p>
          {t(
            "Điều chỉnh trải nghiệm cho những buổi nghe thoải mái hơn.",
            "Customize your listening sessions.",
          )}
        </p>
      </div>
      <ThemeSettings />
      <Card className="form-card">
        <h2>{t("Trình phát & transcript", "Player and transcript")}</h2>
        <div className="setting-row">
          <label htmlFor="default-speed">
            <strong>{t("Tốc độ phát", "Playback speed")}</strong>
            <small>
              {t(
                "Tốc độ mặc định cho các bài nghe.",
                "Default speed for listening challenges.",
              )}
            </small>
          </label>
          <select
            id="default-speed"
            className="input"
            value={preferences.speed}
            onChange={(e) => {
              setPreferences({ ...preferences, speed: Number(e.target.value) });
              notify(t("Đã lưu tốc độ phát.", "Playback speed saved."));
            }}
          >
            {[0.5, 0.75, 1, 1.25, 1.5, 2].map((v) => (
              <option value={v} key={v}>
                {v}×
              </option>
            ))}
          </select>
        </div>
        <div className="setting-row">
          <label htmlFor="default-volume">
            <strong>{t("Âm lượng", "Volume")}</strong>
            <small>{Math.round(preferences.volume * 100)}%</small>
          </label>
          <div className="volume-setting">
            <Volume2 size={18} />
            <input
              id="default-volume"
              aria-label={t("Âm lượng mặc định", "Default volume")}
              type="range"
              min="0"
              max="1"
              step="0.01"
              value={preferences.volume}
              onChange={(e) =>
                setPreferences({
                  ...preferences,
                  volume: Number(e.target.value),
                })
              }
            />
          </div>
        </div>
        <div className="setting-row">
          <label htmlFor="large-transcript">
            <strong>{t("Transcript chữ lớn", "Large transcript text")}</strong>
            <small>
              {t(
                "Dễ đọc hơn khi theo dõi hội thoại.",
                "Make the conversation easier to read.",
              )}
            </small>
          </label>
          <input
            id="large-transcript"
            type="checkbox"
            className="switch"
            checked={preferences.largeTranscript}
            onChange={(e) =>
              setPreferences({
                ...preferences,
                largeTranscript: e.target.checked,
              })
            }
          />
        </div>
      </Card>
      <Card className="form-card">
        <h2>{t("Mục tiêu mỗi ngày", "Daily goal")}</h2>
        <div className="setting-row">
          <label htmlFor="daily-goal">
            <strong>{t("Thời gian luyện tập", "Practice time")}</strong>
            <small>
              {t(
                "Mục tiêu cá nhân, chưa có thông báo nhắc học.",
                "Set a personal goal without reminders.",
              )}
            </small>
          </label>
          <select
            id="daily-goal"
            className="input"
            value={profile.goal}
            disabled={savingProfile}
            onChange={async (e) => {
              if (
                await setProfile({ ...profile, goal: Number(e.target.value) })
              ) {
                notify(t("Đã lưu mục tiêu học tập.", "Practice goal saved."));
              }
            }}
          >
            {[5, 10, 15, 20, 30].map((n) => (
              <option key={n} value={n}>
                {n}
                {t(" phút", " min")}
              </option>
            ))}
          </select>
        </div>
        <p className="muted">
          {user
            ? t(
                "Mục tiêu được lưu theo tài khoản. Tùy chọn trình phát được lưu trên trình duyệt này.",
                "Your goal is saved to your account. Player preferences are saved in this browser.",
              )
            : t(
                "Các tùy chọn được lưu tự động trên trình duyệt này.",
                "Your preferences are saved automatically in this browser.",
              )}
        </p>
      </Card>
    </>
  );
}
