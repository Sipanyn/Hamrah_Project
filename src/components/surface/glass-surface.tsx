import type { HTMLAttributes } from "react";
import "../button/glass-button.css";
import "./glass-surface.css";
import { glassSurfaceClassName } from "./glass-surface-classes";

type GlassSurfaceProps = HTMLAttributes<HTMLDivElement> & {
  glass?: boolean;
  interactive?: boolean;
  borderless?: boolean;
};

export default function GlassSurface({
  glass = true,
  interactive = false,
  borderless = false,
  className = "",
  ...props
}: GlassSurfaceProps) {
  return (
    <div
      {...props}
      className={glassSurfaceClassName({ glass, interactive, borderless, className })}
    />
  );
}
