import { useEffect, useId, useState, type ChangeEvent, type FormEvent } from "react";
import SearchButton from "@/components/button/search-button";
import { usePreferences } from "@/preferences/preferences-context";
import type { FilterOption } from "./use-list-search";
import FilterChips from "./filter-chips";
import styles from "./search-bar.module.css";

const copy = {
  en: { search: "Search", placeholder: "Search..." },
  fa: { search: "جستجو", placeholder: "جستجو..." },
};

export type SearchFilter = {
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: readonly FilterOption[];
};

type Props = {
  value: string;
  onSearch: (value: string) => void;
  placeholder?: string | undefined;
  label?: string | undefined;
  filter?: SearchFilter | undefined;
  className?: string | undefined;
};

export default function SearchBar({
  value,
  onSearch,
  placeholder,
  label,
  filter,
  className,
}: Props) {
  const { locale } = usePreferences();
  const t = copy[locale];
  const id = useId();
  const accessibleLabel = label ?? t.search;

  const [draft, setDraft] = useState(value);
  useEffect(() => {
    setDraft(value);
  }, [value]);

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    const next = event.target.value;
    setDraft(next);
    if (next.trim() === "" && value !== "") onSearch("");
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    onSearch(draft.trim());
  };

  return (
    <div className={`${styles.root} ${className ?? ""}`}>
      <form className={styles.form} role="search" onSubmit={handleSubmit}>
        <label className={styles.visuallyHidden} htmlFor={id}>
          {accessibleLabel}
        </label>
        <input
          id={id}
          className={styles.input}
          name="search"
          type="search"
          placeholder={placeholder ?? t.placeholder}
          value={draft}
          onChange={handleChange}
        />
        <SearchButton label={accessibleLabel} />
      </form>

      {filter && <FilterChips {...filter} />}
    </div>
  );
}