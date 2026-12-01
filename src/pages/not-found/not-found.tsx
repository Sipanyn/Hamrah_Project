import GlassButton from "../../components/button/glass-button";
import { usePreferences } from "../../preferences/preferences-context";
import styles from "./not-found.module.css";

const labels = {
  en: {
    code: "404",
    title: "Lost in space?",
    subtitle: "Looks like this page has drifted away....",
    button: "Go Back Home",
    arrow: "→",
  },
  fa: {
    code: "۴۰۴",
    title: "گم شدی تو فضا؟",
    subtitle: "به نظر می‌رسه این صفحه از مسیر اصلی خودش خارج شده...",
    button: "بازگشت به خانه",
    arrow: "←",
  },
};

const NotFound = (): React.ReactElement => {
  const { locale, direction } = usePreferences();
  const t = labels[locale];
  const persian = locale === "fa" ? ` ${styles.persian}` : "";

  return (
    <section className={styles.notFound} dir={direction} lang={locale}>
      <div className={styles.ambient} aria-hidden="true" />
      <div className={styles.intro}>
        <h1 className={styles.code}>{t.code}</h1>
        <h2 className={`${styles.title}${persian}`}>{t.title}</h2>
        <p className={`${styles.subtitle}${persian}`}>{t.subtitle}</p>
      </div>

      <div className={styles.space} aria-hidden="true" />

      <div className={styles.actions}>
        <GlassButton
          to="/"
          size="lg"
          className={`${styles.button}${persian} no-underline`}
        >
          {t.button}{" "}
          <span className="ms-3" aria-hidden="true">
            {t.arrow}
          </span>
        </GlassButton>
      </div>
    </section>
  );
};

export default NotFound;
