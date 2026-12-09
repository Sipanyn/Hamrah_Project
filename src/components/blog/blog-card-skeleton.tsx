import GlassSurface from "@/components/surface/glass-surface";
import Skeleton from "@/components/skeleton/skeleton";
import styles from "./blog-card-skeleton.module.css";

type BlogCardSkeletonProps = {
  variant?: "default" | "compact";
  className?: string | undefined;
};

export default function BlogCardSkeleton({
  variant = "default",
  className = "",
}: BlogCardSkeletonProps) {
  const compact = variant === "compact";

  return (
    <div aria-hidden="true" className={`h-full rounded-card ${className}`}>
      <GlassSurface className="flex h-full flex-col overflow-hidden rounded-card">
        <div className={`${styles.cover} ${compact ? styles.coverSquare : styles.coverWide}`} />
        <div className={`flex flex-1 flex-col gap-3 ${compact ? "p-4" : "p-5"}`}>
          {!compact && <Skeleton className="h-5 w-16 rounded-full" />}
          <div className="flex flex-col gap-2 pt-1">
            <Skeleton className={`${compact ? "h-4" : "h-5"} w-[92%]`} />
            <Skeleton className={`${compact ? "h-4" : "h-5"} w-[64%]`} />
          </div>
          {!compact && (
            <div className="flex flex-col gap-2 pt-1">
              <Skeleton className="h-3 w-full" />
              <Skeleton className="h-3 w-[78%]" />
            </div>
          )}
          <div className="mt-auto flex items-center gap-3 pt-3">
            <Skeleton className="size-9 shrink-0 rounded-full" />
            <div className="min-w-0 flex-1">
              {!compact && (
                <>
                  <Skeleton className="h-3 w-24" />
                  <Skeleton className="mt-1.5 h-2.5 w-16" />
                </>
              )}
            </div>
            <Skeleton className="h-2.5 w-12 shrink-0" />
          </div>
        </div>
      </GlassSurface>
    </div>
  );
}
