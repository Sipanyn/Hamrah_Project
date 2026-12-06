import { usePreferences } from "@/preferences/preferences-context";
import { labels } from "./project-gallery.data";
import { ArrowIcon } from "./arrow-icon";
import ProjectSlider from "./project-slider/project-slider";
import GlassButton from "@/components/button/glass-button";
import styles from "./project-gallery.module.css";
import { useProjectsData } from "@/data/projects-context";
import { useTeamData } from "@/data/team-context";

export default function ProjectGallery(): React.ReactElement {
  const { locale, direction } = usePreferences();
  const { projects } = useProjectsData();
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
        <span className={styles.eyebrow}>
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
          <GlassButton
            to="/projects"
            size="md"
          >
            {t.viewAll}
            <ArrowIcon pointing={direction === "rtl" ? "left" : "right"} />
          </GlassButton>
        </div>
      </div>

      <ProjectSlider
        projects={sliderProjects}
        direction={direction}
        previousLabel={t.previous}
        nextLabel={t.next}
      />
    </section>
  );
}
