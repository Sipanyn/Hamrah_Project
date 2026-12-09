import ProjectCardSkeleton from "@/components/project-card/project-card-skeleton";
import styles from "./projects-list.module.css";

const SKELETON_COUNT = 3;

export default function ProjectResultsSkeleton(): React.ReactElement {
  return (
    <div className={styles.grid}>
      {Array.from({ length: SKELETON_COUNT }).map((_, index) => (
        <ProjectCardSkeleton key={index} />
      ))}
    </div>
  );
}
