import { usePreferences } from "@/preferences/use-preferences";
import { labels } from "./project-gallery.data";
import ProjectSlider from "./project-slider/project-slider";
import ProjectSliderSkeleton from "./project-slider/project-slider-skeleton";
import StatusMessage from "@/components/search/status-message";
import GlassButton from "@/components/button/glass-button";
import styles from "./project-gallery.module.css";
import { useProjectsData } from "@/data/use-projects-data";
import { useTeamData } from "@/data/use-team-data";

export default function ProjectGallery(): React.ReactElement {
  const { locale, direction } = usePreferences();
  const { projects, status } = useProjectsData();
  const { members } = useTeamData();
  const t = labels[locale];
  const sliderProjects = projects.map((project) => ({
    mission: project.mission[locale],
    title: project.title[locale],
    owner: project.authors
      .map((slug) => members.find((member) => member.slug === slug)?.name[locale])
      .filter((name): name is string => Boolean(name))
      .join(", ") || (locale === "fa" ? "تیم نوا" : "Nova Team"),
    to: `/projects/${project.slug}`,
    ...(project.cover ? { image: project.cover } : {}),
  }));

  return (
    <section className={styles.gallery} dir={direction}>
      <div className={styles.intro}>
        <span className={`${styles.eyebrow} ${locale === "en" ? "latin-metadata" : ""}`}>
          <span className={styles.eyebrowIndex}>{t.eyebrowIndex}</span> —{" "}
          {t.eyebrow}
        </span>
        <h2 className={styles.heading}>
          {t.title}
          <br />
          {t.subtitle}
        </h2>
        <p className={styles.description}>{t.description}</p>
        <div className={styles.actions}>
          <GlassButton to="/projects" size="md">
            {t.viewAll}
          </GlassButton>
        </div>
      </div>

      {status === "loading" ? (
        <>
          <p className="sr-only" role="status">{t.loading}</p>
          <ProjectSliderSkeleton />
        </>
      ) : status === "error" ? (
        <StatusMessage text={t.error} tone="alert" />
      ) : (
        <ProjectSlider
          projects={sliderProjects}
          direction={direction}
          previousLabel={t.previous}
          nextLabel={t.next}
        />
      )}
    </section>
  );
}
