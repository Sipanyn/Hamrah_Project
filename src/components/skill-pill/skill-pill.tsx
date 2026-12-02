import type { HTMLAttributes } from "react";
import "../surface/glass-surface.css";



export default function SkillPill({
  label,
  className = "",
  ...props
}: SkillPillProps) {
  return (
    <span
      {...props}
      className={`glass-surface inline-flex items-center justify-center rounded-pill px-4 py-2 text-sm font-medium leading-none text-text ${className}`}
    >
      {label}
    </span>
  );
}
