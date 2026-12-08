import { usePreferences } from "@/preferences/use-preferences";
import GlassButton from "@/components/button/glass-button";
import styles from "./about-nova.module.css";

import { copy } from "./about-nova.copy";



const AboutNova = (): React.ReactElement => {
  const { locale, direction } = usePreferences();
  const t = copy[locale];

  return (
    <section
      id="about"
      dir={direction}
      aria-labelledby="about-heading"
      className={styles.about}
    >
      <div aria-hidden="true" className={styles.veil} />

      <div className={styles.inner}>
        <div className={styles.content}>
          <p
            className={`${styles.eyebrow} ${locale === "en" ? "latin-metadata" : ""}`}
          >
            <span className={styles.index}>{t.index}</span>
            <span className={styles.dash} aria-hidden="true">
              —
            </span>
            {t.eyebrow}
          </p>
          <h2 id="about-heading" className={styles.heading}>
            {t.headingFirst}
            <br />
            {t.headingSecond}
          </h2>
          <p className={styles.description}>{t.description}</p>
          <div className={styles.actions}>
            <GlassButton
              to="/team"
              size="md"
              className={`${styles.cta} no-underline`}
            >
              {t.cta}
            </GlassButton>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutNova;
