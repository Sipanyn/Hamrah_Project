import { useEffect, useRef, useState, type CSSProperties } from "react";
import GlassButton from "@/components/button/glass-button";
import MemberCard from "@/components/member-card/member-card";
import { ArrowIcon } from "@/components/project-gallery/arrow-icon";
import { usePreferences } from "@/preferences/preferences-context";
import { useTeamData } from "@/data/team-context";
import styles from "./crew.module.css";

const copy = {
  en: {
    index: "01",
    eyebrow: "THE CREW",
    headingFirst: "A team of dreamers",
    headingSecond: "in the same galaxy.",
    description: "Four minds, different paths, one shared vision.",
    cta: "Meet the Crew",
    loading: "Loading the crew…",
    error: "The crew could not be loaded. Please try again later.",
  },
  fa: {
    index: "۰۱",
    eyebrow: "تیم ما",
    headingFirst: "تیمی از رویاپردازان",
    headingSecond: "در کهکشانی واحد.",
    description: "چهار ذهن، مسیرهای متفاوت، یک چشمانداز مشترک.",
    cta: "با تیم آشنا شوید",
    loading: "در حال بارگذاری اعضای تیم…",
    error: "بارگذاری اعضای تیم ممکن نشد. لطفاً بعداً دوباره تلاش کنید.",
  },
} as const;

const Crew = (): React.ReactElement => {
  const { locale, direction } = usePreferences();
  const { members, status } = useTeamData();
  const t = copy[locale];
  const sectionRef = useRef<HTMLElement>(null);
  const [hasEntered, setHasEntered] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || hasEntered) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setHasEntered(true);
          observer.disconnect();
        }
      },
      { threshold: 0.01 },
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, [hasEntered]);

  return (
    <section
      ref={sectionRef}
      id="crew"
      dir={direction}
      aria-labelledby="crew-heading"
      className={`${styles.crew} ${hasEntered ? styles.visible : ""}`}
    >
      <div className={styles.inner}>
        <div className={styles.intro}>
          <p
            className={`${styles.eyebrow} ${locale === "en" ? "latin-metadata" : ""}`}
          >
            <span className={styles.index}>{t.index}</span>
            <span className={styles.dash} aria-hidden="true">
              —
            </span>
            {t.eyebrow}
          </p>
          <h2 id="crew-heading" className={styles.heading}>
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

        <div className={styles.grid}>
          {status === "loading" && <p className={styles.description} role="status">{t.loading}</p>}
          {status === "error" && <p className={styles.description} role="alert">{t.error}</p>}
          {status === "ready" && members.map((member, index) => (
            <MemberCard
              key={member.slug}
              className={styles.cardReveal}
              style={{ "--card-delay": `${650 + index * 180}ms` } as CSSProperties}
              name={member.name[locale]}
              role={member.role[locale]}
              image={member.avatar}
              available={member.available}
              locale={locale}
              to={`/team/${member.slug}`}
              compact
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Crew;
