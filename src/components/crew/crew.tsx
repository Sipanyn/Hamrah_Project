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
  },
  fa: {
    index: "۰۱",
    eyebrow: "تیم ما",
    headingFirst: "تیمی از رویاپردازان",
    headingSecond: "در کهکشانی واحد.",
    description: "چهار ذهن، مسیرهای متفاوت، یک چشمانداز مشترک.",
    cta: "با تیم آشنا شوید",
  },
} as const;

const Crew = (): React.ReactElement => {
  const { locale, direction } = usePreferences();
  const { members, status } = useTeamData();
  const t = copy[locale];

  return (
    <section
      id="crew"
      dir={direction}
      aria-labelledby="crew-heading"
      className={styles.crew}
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
          {status === "ready" && members.map((member) => (
            <MemberCard
              key={member.slug}
              name={member.name[locale]}
              role={member.role[locale]}
              image={member.avatar}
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
