import GlassButton from "@/components/button/glass-button";
import { usePreferences } from "@/preferences/preferences-context";
import styles from "./about-nova.module.css";
import { ArrowIcon } from "@/components/project-gallery/arrow-icon";

const copy = {
  en: {
    index: "03",
    eyebrow: "ABOUT NOVA",
    headingFirst: "More than a team.",
    headingSecond: "A constellation of ideas.",
    description:
      "NOVA is a creative collective of four developers, designers and builders, united by a passion for technology and a love for the unknown.",
    cta: "Learn More",
  },
  fa: {
    index: "۰۳",
    eyebrow: "درباره نووا",
    headingFirst: "بیش از یک تیم.",
    headingSecond: "مجموعه‌ای از ایده‌ها.",
    description:
      "نوا یک گروه خلاق از چهار توسعهدهنده، طراح و سازنده است که با عشق به فناوری و علاقه به ناشناختها، دور هم گرد آمدهاند.",
    cta: "بیشتر بدانید",
  },
} as const;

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
              <ArrowIcon pointing={direction === "rtl" ? "left" : "right"} />
            </GlassButton>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutNova;
