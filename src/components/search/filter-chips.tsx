import { glassSurfaceClassName } from "@/components/surface/glass-surface-classes";
import "@/components/surface/glass-surface.css";
import type { FilterOption } from "./use-list-search";
import styles from "./search-bar.module.css";

type Props = {
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: readonly FilterOption[];
};

export default function FilterChips({ label, value, onChange, options }: Props) {
  return (
    <div className={styles.chips} role="group" aria-label={label}>
      {options.map((option) => (
        <button
          key={option.value}
          type="button"
          className={glassSurfaceClassName({
            interactive: true,
            className: styles.chip ?? "",
          })}
          aria-pressed={option.value === value}
          onClick={() => onChange(option.value)}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}