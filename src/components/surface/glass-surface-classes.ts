type GlassSurfaceOptions = {
  glass?: boolean;
  interactive?: boolean;
  borderless?: boolean;
  className?: string;
};

export function glassSurfaceClassName({
  glass = true,
  interactive = false,
  borderless = false,
  className = "",
}: GlassSurfaceOptions = {}) {
  return [
    glass && "glass-surface",
    glass && interactive && "glass-surface--interactive",
    glass && borderless && "glass-surface--borderless",
    className,
  ].filter(Boolean).join(" ");
}
