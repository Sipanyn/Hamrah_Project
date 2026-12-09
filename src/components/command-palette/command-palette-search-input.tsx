
import type {
  RefObject,
  KeyboardEventHandler,
} from "react";
import styles from "./command-palette.module.css";

type Props = {
  inputRef: RefObject<HTMLInputElement | null>;
  query: string;
  setQuery: (value: string) => void;
  onKeyDown: KeyboardEventHandler<HTMLInputElement>;
  label: string;
  placeholder: string;
  activeId?: string | undefined;
};

export default function CommandPaletteSearchInput({
  inputRef,
  query,
  setQuery,
  onKeyDown,
  label,
  placeholder,
  activeId,
}: Props) {
  return (
    <div className={styles.search}>
      <label className={styles.srOnly} htmlFor="command-palette-input">
        {label}
      </label>

      <svg
        className={styles.searchIcon}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <circle cx="11" cy="11" r="6.5" />
        <path d="m16 16 4.5 4.5" />
      </svg>

      <input
        ref={inputRef}
        id="command-palette-input"
        type="text"
        role="combobox"
        aria-label={label}
        aria-expanded="true"
        aria-controls="command-palette-listbox"
        aria-activedescendant={activeId}
        aria-autocomplete="list"
        autoComplete="off"
        spellCheck={false}
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        onKeyDown={onKeyDown}
        placeholder={placeholder}
        className={styles.input}
      />
    </div>
  );
}
