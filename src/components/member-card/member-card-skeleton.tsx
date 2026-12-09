import GlassSurface from "@/components/surface/glass-surface";
import styles from "./member-card-skeleton.module.css";

type MemberCardSkeletonProps = {
  compact?: boolean;
};

export default function MemberCardSkeleton({
  compact = false,
}: MemberCardSkeletonProps) {
  return (
    <div className="rounded-card" aria-hidden="true">
      <GlassSurface className="rounded-card">
        <div className={styles.portrait} />
        <div
          className={`flex items-end justify-between gap-3 ${compact ? styles.compactDetails : styles.details}`}
        >
          <div className="min-w-0 flex-1">
            <span className={`${styles.shimmer} ${styles.name}`} />
            <span className={`${styles.shimmer} ${styles.role}`} />
          </div>
          <span className={`${styles.shimmer} shrink-0 ${styles.arrow}`} />
        </div>
      </GlassSurface>
    </div>
  );
}
