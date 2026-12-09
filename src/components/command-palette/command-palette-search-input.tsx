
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
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        onKeyDown={onKeyDown}
        placeholder={placeholder}
        className={styles.input}
      />
    </div>
  );
}
