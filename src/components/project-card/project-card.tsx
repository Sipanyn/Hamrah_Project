
import { Link } from "react-router";
import GlassSurface from "../surface/glass-surface";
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
  const accessibleName = [mission, title, owner].filter(Boolean).join(": ");

  return (
    <Link
      to={to}
      aria-label={accessibleName}
      className={`${styles.link} ${className}`}
    >
      <GlassSurface
        interactive
        className={`${styles.card} rounded-card`}
      >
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
          <svg
            className={styles.icon}
            aria-hidden="true"
            width="32"
            height="32"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M3 3h2l2.4 12.2a2 2 0 0 0 2 1.6h8.8a2 2 0 0 0 2-1.6L22 7H6" />
            <circle cx="10" cy="21" r="1" />
            <circle cx="19" cy="21" r="1" />
          </svg>

          <p className={styles.mission}>
            {mission}
          </p>
          <h2 className={styles.title}>
            {title}
          </h2>
          {owner && <p className={styles.owner}>{owner}</p>}
        </div>
      </GlassSurface>
    </Link>
  );
}
