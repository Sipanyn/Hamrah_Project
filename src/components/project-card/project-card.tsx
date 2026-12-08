import { Link } from "react-router";
import GlassSurface from "@/components/surface/glass-surface";
import ProjectCardIcon from "./project-card-icon";
import styles from "./project-card.module.css";
type ProjectCardProps = {
  mission: string;
  title: string;
  owner?: string;
  to: string;
  image?: string;
  imageFit?: "cover" | "contain";
  className?: string;
};

export default function ProjectCard({
  mission,
  title,
  owner,
  to,
  image,
  imageFit = "cover",
  className = "",
}: ProjectCardProps): React.ReactElement {
  return (
    <Link
      to={to}
      className={`${styles.link} ${className}`}
    >
      <GlassSurface interactive className={`${styles.card} rounded-card`}>
        <div
          className={`${styles.visual} ${
            image ? styles.visualWithImage : ""
          }`}
          aria-hidden="true"
        >
          {image && (
            <img
              className={`${styles.image} ${
                imageFit === "contain" ? styles.imageContain : ""
              }`}
              src={image}
              alt=""
              loading="lazy"
            />
          )}
        </div>

        <div className={styles.content}>
          <ProjectCardIcon />

          <p className={styles.mission}>{mission}</p>
          <h2 className={styles.title}>{title}</h2>
          {owner && <p className={styles.owner}>{owner}</p>}
        </div>
      </GlassSurface>
    </Link>
  );
}
