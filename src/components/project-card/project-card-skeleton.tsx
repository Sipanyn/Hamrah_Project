import GlassSurface from "@/components/surface/glass-surface";
import Skeleton from "@/components/skeleton/skeleton";
import styles from "./project-card-skeleton.module.css";

type ProjectCardSkeletonProps = {
  className?: string | undefined;
};

export default function ProjectCardSkeleton({
  className = "",
}: ProjectCardSkeletonProps) {
  return (
    <div className={`${styles.root} ${className}`} aria-hidden="true">
      <GlassSurface className={`${styles.card} rounded-card`}>
        <div className={styles.visual} />
        <div className={styles.content}>
          <Skeleton className={styles.icon} />
          <Skeleton className={styles.mission} />
          <Skeleton className={styles.title} />
          <Skeleton className={styles.owner} />
        </div>
      </GlassSurface>
    </div>
  );
}
