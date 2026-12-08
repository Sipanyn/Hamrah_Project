import type { HTMLAttributes } from "react";
import "./skeleton.css";

type TeamMemberSkeletonProps = HTMLAttributes<HTMLDivElement> & {
  className?: string;
};


export default function TeamMemberSkeleton({
  className = "",
  ...props
}: TeamMemberSkeletonProps) {
  return (
    <div
      {...props}
      aria-hidden="true"
      className={["team-member-skeleton", className].join(" ")}
    />
  );
}
