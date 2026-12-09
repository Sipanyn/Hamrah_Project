import BlogCardSkeleton from "@/components/blog/blog-card-skeleton";
import styles from "./journal-gallery.module.css";

const SKELETON_COUNT = 3;

type JournalGallerySkeletonProps = {
  label: string;
};

export default function JournalGallerySkeleton({
  label,
}: JournalGallerySkeletonProps): React.ReactElement {
  return (
    <div className={styles.cards}>
      <p className="sr-only" role="status">
        {label}
      </p>
      {Array.from({ length: SKELETON_COUNT }).map((_, index) => (
        <BlogCardSkeleton key={index} variant="compact" />
      ))}
    </div>
  );
}
