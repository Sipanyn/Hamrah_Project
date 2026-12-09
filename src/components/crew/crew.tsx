import GlassButton from "@/components/button/glass-button";
import MemberCard from "@/components/member-card/member-card";
import MemberCardSkeleton from "@/components/member-card/member-card-skeleton";
import { ArrowIcon } from "@/components/project-gallery/arrow-icon";
import { usePreferences } from "@/preferences/use-preferences";
import { useTeamData } from "@/data/use-team-data";
import styles from "./crew.module.css";
import { copy } from "./crew.copy";

const SKELETON_COUNT = 4;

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
          {status === "loading" && (
            <>
              <p className="sr-only" role="status">{t.loading}</p>
              {Array.from({ length: SKELETON_COUNT }).map((_, index) => (
                <MemberCardSkeleton key={index} compact />
              ))}
            </>
          )}
          {status === "error" && <p className={styles.description} role="alert">{t.error}</p>}
          {status === "ready" && members.map((member) => (
            <MemberCard
              key={member.slug}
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
