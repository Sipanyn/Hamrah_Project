import { usePreferences } from "../../preferences/preferences-context";
import styles from "./scroll-down-indicator.module.css";

export default function ScrollDownIndicator() {
  const { locale, direction } = usePreferences();
  const label = locale === "fa" ? "برو پایین" : "SCROLL DOWN";

  return (
    <a href="#contact" dir={direction} className={styles.indicator} aria-label={label}>
      <span className={styles.circle} aria-hidden="true">
        <svg viewBox="0 0 24 24" className={styles.arrow} fill="none">
          <path d="M12 4.75v13.5m0 0 5.25-5.25M12 18.25l-5.25-5.25" />
        </svg>
      </span>
      <span className={styles.label}>{label}</span>
    </a>
  );
}
