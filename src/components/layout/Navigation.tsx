import LanguageSwitch from "./LanguageSwitch";
import { useLanguage } from "../../app/providers/LanguageProvider";
import { useState, useEffect } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import {
  Headphones,
  ArrowUpRight,
  Menu,
  X,
  LayoutDashboard,
  TrendingUp,
  Bookmark,
  UserRound,
  Settings,
  House,
  BookOpen,
  Shapes,
  ChevronRight,
  Compass,
  Store,
} from "lucide-react";
import { useApp } from "../../app/providers/AppProvider";
export function Brand() {
  const { t } = useLanguage();
  return (
    <Link
      className="brand"
      to="/"
      aria-label={t("ListenUp — Trang chủ", "ListenUp home")}
    >
      <span className="brand-icon">
        <Headphones size={24} />
      </span>
      Listen<span>Up</span>
      <span className="brand-dot">.</span>
    </Link>
  );
}
export function Header() {
  const { t } = useLanguage();
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const { profile, user } = useApp();
  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);
  return (
    <header className="site-header">
      <div className="container header-inner">
        <Brand />
        <nav
          className="desktop-nav"
          aria-label={t("Điều hướng chính", "Main navigation")}
        >
          <NavLink to="/" end>
            {t("Bản đồ", "Travel map")}
          </NavLink>
          <NavLink to="/lessons">{t("Thử thách", "Challenges")}</NavLink>
          <NavLink to="/shop">{t("Cửa hàng", "Shop")}</NavLink>
          <NavLink to="/dashboard">
            {t("Nhật ký hành trình", "Travel log")}
          </NavLink>
        </nav>
        <div className="header-actions">
          <LanguageSwitch />
          <Link className="login-link" to={user ? "/profile" : "/login"}>
            {user ? t("Tài khoản", "Account") : t("Đăng nhập", "Sign in")}
          </Link>
          <Link
            className="btn btn-primary btn-small header-daily"
            to="/adventure/daily"
          >
            {t("Luyện hằng ngày ", "Daily challenge ")}
            <ArrowUpRight size={16} />
          </Link>
          <Link
            className="avatar"
            to="/profile"
            aria-label={t("Hồ sơ cá nhân", "Profile")}
          >
            {profile.name.charAt(0).toUpperCase()}
          </Link>
          <button
            className="icon-btn menu-toggle"
            aria-expanded={open}
            aria-label={
              open ? t("Đóng menu", "Close menu") : t("Mở menu", "Open menu")
            }
            onClick={() => setOpen(!open)}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>
      {open && (
        <nav
          className="mobile-nav"
          aria-label={t("Menu di động", "Mobile navigation")}
        >
          <NavLink to="/">{t("Bản đồ", "Travel map")}</NavLink>
          <NavLink to="/lessons">{t("Thử thách", "Challenges")}</NavLink>
          <NavLink to="/topics">{t("Chủ đề", "Topics")}</NavLink>
          <NavLink to="/shop">{t("Cửa hàng", "Shop")}</NavLink>
          <NavLink to="/adventure/daily">
            {t("Luyện hằng ngày", "Daily challenge")}
          </NavLink>
          <NavLink to="/dashboard">
            {t("Nhật ký hành trình", "Travel log")}
          </NavLink>
          <NavLink to="/bookmarks">
            {t("Bài học đã lưu", "Saved challenges")}
          </NavLink>
          <NavLink to={user ? "/profile" : "/login"}>
            {user ? t("Tài khoản", "Account") : t("Đăng nhập", "Sign in")}
          </NavLink>
        </nav>
      )}
    </header>
  );
}
export function Footer() {
  const { t } = useLanguage();
  return (
    <footer className="site-footer container">
      <div>
        <Brand />
        <p>
          {t(
            "Mỗi ngày nghe, mỗi ngày tiến bộ.",
            "Make progress with a little listening each day.",
          )}
        </p>
        <p>
          {t(
            "Minh họa nhân vật từ gói Character poses with cool outfit. Sprite mèo của Ozzbit Games.",
            "Character artwork from Character poses with cool outfit. Cat sprites by Ozzbit Games.",
          )}
        </p>
      </div>
      <div className="footer-links">
        <Link to="/lessons">{t("Khám phá bài học", "Explore challenges")}</Link>
        <Link to="/topics">{t("Chủ đề", "Topics")}</Link>
        <Link to="/settings">{t("Cài đặt", "Settings")}</Link>
        <span>© {new Date().getFullYear()} ListenUp</span>
      </div>
    </footer>
  );
}
export function Sidebar() {
  const { t } = useLanguage();
  const sidebarGroups = [
    {
      name: t("KHÁM PHÁ", "EXPLORE"),
      items: [
        { to: "/", label: t("Bản đồ", "Travel map"), icon: House },
        {
          to: "/adventure/daily",
          label: t("Luyện hằng ngày", "Daily challenge"),
          icon: Compass,
        },
        { to: "/shop", label: t("Cửa hàng", "Shop"), icon: Store },
        { to: "/lessons", label: t("Thử thách", "Challenges"), icon: BookOpen },
        { to: "/topics", label: t("Chủ đề", "Topics"), icon: Shapes },
      ],
    },
    {
      name: t("CÁ NHÂN", "PERSONAL"),
      items: [
        {
          to: "/dashboard",
          label: t("Nhật ký hành trình", "Travel log"),
          icon: LayoutDashboard,
        },
        {
          to: "/progress",
          label: t("Tiến độ học tập", "Progress"),
          icon: TrendingUp,
        },
        {
          to: "/bookmarks",
          label: t("Bài học đã lưu", "Saved challenges"),
          icon: Bookmark,
        },
        {
          to: "/profile",
          label: t("Hồ sơ cá nhân", "Profile"),
          icon: UserRound,
        },
        { to: "/settings", label: t("Cài đặt", "Settings"), icon: Settings },
      ],
    },
  ];
  return (
    <aside className="sidebar">
      <nav aria-label={t("Nhật ký hành trình", "Travel log")}>
        {sidebarGroups.map((group) => (
          <div className="sidebar-group" key={group.name}>
            <span>{group.name}</span>
            {group.items.map(({ to, label, icon: Icon }) => (
              <NavLink to={to} key={to} end>
                <Icon size={19} />
                {label}
              </NavLink>
            ))}
          </div>
        ))}
      </nav>
      <div className="sidebar-tip">
        <Headphones size={26} />
        <strong>{t("Một chút mỗi ngày", "A little every day")}</strong>
        <p>
          {t(
            "15 phút tập trung hôm nay tạo nên sự khác biệt ngày mai.",
            "A few minutes of practice today can help on your next trip.",
          )}
        </p>
        <Link to="/lessons">
          {t("Luyện nghe ngay ", "Start listening ")}
          <ChevronRight size={15} />
        </Link>
      </div>
    </aside>
  );
}
export function Toast() {
  const { t } = useLanguage();
  const { toast, setToast } = useApp();
  useEffect(() => {
    if (toast) {
      const timer = setTimeout(() => setToast(""), 3500);
      return () => clearTimeout(timer);
    }
  }, [toast, setToast]);
  return toast ? (
    <div className="toast" role="status">
      {toast}
      <button
        className="icon-btn"
        aria-label={t("Đóng thông báo", "Dismiss notification")}
        onClick={() => setToast("")}
      >
        <X size={16} />
      </button>
    </div>
  ) : null;
}
