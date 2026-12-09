
import type { RefObject, KeyboardEventHandler } from "react";
import { copy } from "./command-palette.copy";
import type { CommandItem } from "./command-palette.types";
import CommandPaletteSearchInput from "./command-palette-search-input";
import CommandPaletteList from "./command-palette-list";
import { optionId } from "./command-palette.constants";
import styles from "./command-palette.module.css";

type Props = {
  locale: keyof typeof copy;
  direction: string;
  t: (typeof copy)[keyof typeof copy];
  query: string;
  setQuery: (value: string) => void;
  inputRef: RefObject<HTMLInputElement | null>;
  onInputKeyDown: KeyboardEventHandler<HTMLInputElement>;
  results: CommandItem[];
  activeIndex: number;
  flatIndexById: Map<string, number>;
  setActiveIndex: (index: number) => void;
  activate: (item: CommandItem) => void;
  close: () => void;
};

export default function CommandPaletteDialog(props: Props) {
  const {
    locale, direction, t, query, setQuery, inputRef,
    onInputKeyDown, results, activeIndex, flatIndexById,
    setActiveIndex, activate, close,
  } = props;

  const activeId = results[activeIndex]
    ? optionId(results[activeIndex].id)
    : undefined;

  return (
    <div className={styles.backdrop} onClick={close}>
      <div
        role="dialog"
        aria-modal="true"
        aria-label={t.label}
        dir={direction}
        className={styles.panel}
        onClick={(event) => event.stopPropagation()}
        onKeyDown={(event) => {
          if (event.key === "Tab") event.preventDefault();
        }}
      >
        <CommandPaletteSearchInput
          inputRef={inputRef}
          query={query}
          setQuery={setQuery}
          onKeyDown={onInputKeyDown}
          label={t.inputLabel}
          placeholder={t.placeholder}
          activeId={activeId}
        />
        <CommandPaletteList
          results={results}
          activeIndex={activeIndex}
          flatIndexById={flatIndexById}
          setActiveIndex={setActiveIndex}
          activate={activate}
          locale={locale}
        />
        <p className={styles.footer} aria-hidden="true">
          <kbd className={styles.key}>↑</kbd>
          <kbd className={styles.key}>↓</kbd>
          <span>·</span>
          <kbd className={styles.key}>Enter</kbd>
          <span>·</span>
          <kbd className={styles.key}>Esc</kbd>
          <span className={styles.shortcutHint}>{t.shortcut}</span>
        </p>
      </div>
    </div>
  );
}
