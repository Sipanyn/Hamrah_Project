import Skeleton from "@/components/skeleton/skeleton";
import styles from "./project-filter-controls-skeleton.module.css";

export default function ProjectFilterControlsSkeleton(): React.ReactElement {
  return (
    <div className={styles.filters} aria-hidden="true">
      {[0, 1].map((row) => (
        <div key={row} className={styles.row}>
          <Skeleton className={styles.chip} />
          <Skeleton className={styles.chip} />
        </div>
      ))}
    </div>
  );
}
