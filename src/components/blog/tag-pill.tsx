import { usePreferences } from "../../preferences/preferences-context";
import { tagLabels, type TagKey } from "../../data/posts";

type TagPillProps = {
  tag: TagKey;
  className?: string;
};

export default function TagPill({ tag, className = "" }: TagPillProps) {
  const { locale } = usePreferences();

  return (
    <span
      className={`inline-flex w-fit items-center rounded-full border border-border bg-surface-elevated px-2.5 py-0.5 text-meta text-text-secondary ${className}`}
    >
      {tagLabels[tag][locale]}
    </span>
  );
}
