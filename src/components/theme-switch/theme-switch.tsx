import { usePreferences } from "../../preferences/preferences-context";
import styles from "./theme-switch.module.css";

const labels = {
  en: { group: "Color theme", light: "Switch to light mode", dark: "Switch to dark mode" },
  fa: { group: "انتخاب پوسته", light: "رفتن به حالت روشن", dark: "رفتن به حالت تاریک" },
};

export default function ThemeSwitch() {
  const { locale, theme, toggleTheme } = usePreferences();
  const t = labels[locale];

  return (
    <div
      className={styles.switch}
      data-theme={theme}
      dir="ltr"
      role="group"
      aria-label={t.group}
    >
      <button
        type="button"
        className={`${styles.option} ${theme === "light" ? styles.active : ""}`}
        onClick={() => theme !== "light" && toggleTheme()}
        aria-label={t.light}
        aria-pressed={theme === "light"}
      >
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="3.5" />
          <path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" />
        </svg>
      </button>
      <button
        type="button"
        className={`${styles.option} ${theme === "dark" ? styles.active : ""}`}
        onClick={() => theme !== "dark" && toggleTheme()}
        aria-label={t.dark}
        aria-pressed={theme === "dark"}
      >
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M20.2 15.1A8.7 8.7 0 0 1 8.9 3.8a8.8 8.8 0 1 0 11.3 11.3Z" />
        </svg>
      </button>
    </div>
  );
}
