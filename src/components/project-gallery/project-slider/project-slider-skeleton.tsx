import ProjectCardSkeleton from "@/components/project-card/project-card-skeleton";
import styles from "./project-slider-skeleton.module.css";

const SKELETON_COUNT = 3;

export default function ProjectSliderSkeleton(): React.ReactElement {
  return (
    <div className={styles.wrapper}>
      <div className={styles.slider}>
        <div className={styles.track}>
          {Array.from({ length: SKELETON_COUNT }).map((_, index) => (
            <ProjectCardSkeleton key={index} className={styles.slide} />
          ))}
        </div>
      </div>
    </div>
  );
}
