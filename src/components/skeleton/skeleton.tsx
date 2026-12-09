import styles from "./skeleton.module.css";

type SkeletonProps = {
  className?: string | undefined;
};

export default function Skeleton({ className = "" }: SkeletonProps) {
  return <span aria-hidden="true" className={`${styles.skeleton} ${className}`} />;
}
