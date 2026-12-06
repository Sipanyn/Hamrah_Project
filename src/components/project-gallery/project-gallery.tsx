import { usePreferences } from "@/preferences/preferences-context";
import { labels } from "./project-gallery.data";
import { ArrowIcon } from "./arrow-icon";
import ProjectSlider from "./project-slider/project-slider";
import GlassButton from "@/components/button/glass-button";
import styles from "./project-gallery.module.css";

export default function ProjectGallery(): React.ReactElement {
  const { locale, direction } = usePreferences();
  const t = labels[locale];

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
        projects={t.projects}
        direction={direction}
        previousLabel={t.previous}
        nextLabel={t.next}
      />
    </section>
  );
}
