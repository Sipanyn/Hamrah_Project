import type { HTMLAttributes } from "react";
import "./skeleton.css";

type TeamMemberSkeletonProps = HTMLAttributes<HTMLDivElement> & {
  className?: string;
  width?: string | number;
  height?: string | number;
};

export default function TeamMemberSkeleton({
  className = "",
  width = "100%",
  height = "3.5rem",
  ...props
}: TeamMemberSkeletonProps) {
  return (
    <div
      {...props}
      className={[
        "team-member-skeleton",
        "animate-pulse",
        `w-${typeof width === "number" ? width : width}`,
        `h-${typeof height === "number" ? height : height}`,
        className,
      ].join(" ")}
    />
  );
}