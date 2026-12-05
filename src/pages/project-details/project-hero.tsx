import { Link } from "react-router";
import SkillPill from "../../components/skill-pill/skill-pill";
import projectsPlaceholder from "../../assets/projects/projects-placeholder.webp";
import styles from "./project-details.module.css";

type ProjectHeroProps = {
  backLabel: string;
  title: string;
  tagline: string;
  tech: string[];
};

export default function ProjectHero({
  backLabel,
  title,
  tagline,
  tech,
}: ProjectHeroProps): React.ReactElement {
  return (
    <>
      <Link to="/projects" className={styles.backLink}>
        <span aria-hidden="true">←</span>
        {backLabel}
      </Link>

      {/* TODO: use the project's own banner when it is ready */}
      <img className={styles.heroImage} src={projectsPlaceholder} alt={title} />

      <header className={styles.header}>
        <h1 className={styles.title}>{title}</h1>
        <p className={styles.tagline}>{tagline}</p>
        {tech.length > 0 && (
          <div className={styles.tags} role="list">
            {tech.map((item) => (
              <SkillPill key={item} label={item} role="listitem" />
            ))}
          </div>
        )}
      </header>
    </>
  );
}