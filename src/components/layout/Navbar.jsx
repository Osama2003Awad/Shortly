import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { useTheme } from "../../theme/ThemeContext";

export default function Navbar({ onToggleSidebar }) {
  const navigate = useNavigate();
  const { t, i18n } = useTranslation();
  const { isDark, toggleTheme } = useTheme();

  const toggleLanguage = () => {
    const next = i18n.language === "ar" ? "en" : "ar";
    i18n.changeLanguage(next);
  };

  const goHome = () => {
    navigate("/home");
  };

  return (
    <nav className="fixed top-0 left-0 right-0 h-16 bg-white dark:bg-[#020617]
      border-b border-gray-200 dark:border-slate-800 z-[9999] text-slate-900 dark:text-slate-100">
      
      <span onClick={goHome}
        className="hidden lg:block absolute left-20 top-1/2 -translate-y-1/2 text-2xl font-extrabold tracking-tight cursor-pointer
        text-slate-900 dark:text-white">
        Shortly
      </span>

   
      <span onClick={goHome}
        className="md:hidden absolute left-6 top-1/2 -translate-y-1/2 text-xl font-extrabold tracking-tight cursor-pointer
        text-slate-900 dark:text-white">
        Shortly
      </span>

      <button onClick={onToggleSidebar}
        className="md:hidden absolute right-6 top-1/2 -translate-y-1/2
        text-gray-700 dark:text-slate-300 text-2xl"
        aria-label={t("nav.openSidebar")}>
        ▤
      </button>

  
      <div className="hidden md:flex lg:hidden h-full px-6 items-center justify-between">
        <span onClick={goHome}
          className="text-xl font-extrabold tracking-tight cursor-pointer
          text-slate-900 dark:text-white">
          Shortly
        </span>

        <button onClick={onToggleSidebar}
          className="text-gray-600 dark:text-slate-400 text-2xl"
          aria-label={t("nav.openMenu")}>
          ☰
        </button>
      </div>

      <div className="hidden lg:flex h-full max-w-7xl mx-auto px-6 items-center justify-between pl-24">
        <button onClick={onToggleSidebar}
          className="text-gray-600 dark:text-slate-400
          hover:text-black dark:hover:text-white
          text-xl transition"
          aria-label={t("nav.openMenu")}>
          ☰
        </button>

        <div className="ml-auto flex items-center gap-2">
          <button onClick={toggleLanguage}
            className="border border-gray-300 dark:border-slate-700 px-3 py-1 rounded-full text-sm font-medium
            text-gray-700 dark:text-slate-200 hover:border-black dark:hover:border-slate-500
            hover:text-black dark:hover:text-white transition">
            {i18n.language === "ar" ? "EN" : "AR"}
          </button>

          <button onClick={toggleTheme}
            className="border border-gray-300 dark:border-slate-700 px-3 py-1 rounded-full text-sm font-medium
            text-gray-700 dark:text-slate-200 hover:border-black dark:hover:border-slate-500
            hover:text-black dark:hover:text-white transition"
            aria-label="Toggle theme">
            {isDark ? "☀️" : "🌙"}
          </button>
        </div>
      </div>
    </nav>
  );
}