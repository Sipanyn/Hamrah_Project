
import { GROUP_COPY, GROUP_ORDER, ICON_PATHS } from "./command-palette.constants";
import type { CommandItem } from "./command-palette.types";
import { copy } from "./command-palette.copy";
import styles from "./command-palette.module.css";

type Props = {
  results: CommandItem[];
  activeIndex: number;
  flatIndexById: Map<string, number>;
  setActiveIndex: (index: number) => void;
  activate: (item: CommandItem) => void;
  locale: keyof typeof copy;
};

export default function CommandPaletteList({
  results, activeIndex, flatIndexById,
  setActiveIndex, activate, locale,
}: Props) {
  const t = copy[locale];
  const groups = GROUP_ORDER.map((group) => ({
    group,
    items: results.filter((item) => item.group === group),
  })).filter(({ items }) => items.length > 0);

  return (
    <div id="command-palette-listbox" role="listbox"
      aria-label={t.inputLabel} className={styles.list}>
      {groups.map(({ group, items }) => (
        <div key={group} role="group"
          aria-label={t[GROUP_COPY[group]]} className={styles.group}>
          <p className={styles.groupTitle}>{t[GROUP_COPY[group]]}</p>
          {items.map((item) => {
            const index = flatIndexById.get(item.id) ?? 0;
            const active = index === activeIndex;
            return (
              <button key={item.id} type="button"
                id={`command-palette-option-${item.id}`}
                role="option" aria-selected={active} tabIndex={-1}
                onMouseEnter={() => setActiveIndex(index)}
                onClick={() => activate(item)}
                className={`${styles.option} ${active ? styles.optionActive : ""}`}>
                <svg className={styles.icon} viewBox="0 0 24 24"
                  fill="none" stroke="currentColor" strokeWidth="1.7"
                  strokeLinecap="round" strokeLinejoin="round"
                  aria-hidden="true">
                  <path d={ICON_PATHS[item.icon]} />
                </svg>
                <span className={styles.optionLabel}>{item.label}</span>
                {item.hint && (
                  <span className={styles.optionHint}>{item.hint}</span>
                )}
              </button>
            );
          })}
        </div>
      ))}
      {results.length === 0 && (
        <p className={styles.empty} role="status">{t.empty}</p>
      )}
    </div>
  );
}
