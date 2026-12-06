import { useCallback, useMemo } from "react";
import { useSearchParams } from "react-router";

export const ALL = "all";

export function normalize(value: string): string {
  return value
    .normalize("NFKD")
    .toLowerCase()
    .replace(/[\u0300-\u036f\u064B-\u065F\u0640]/g, "")
    .replace(/ي/g, "ی")
    .replace(/ك/g, "ک")
    .replace(/\u200c/g, " ")
    .replace(/[۰-۹]/g, (d) => String(d.charCodeAt(0) - 0x06f0))
    .replace(/[٠-٩]/g, (d) => String(d.charCodeAt(0) - 0x0660))
    .replace(/\s+/g, " ")
    .trim();
}

export type FilterOption = { value: string; label: string };

export function buildFilterOptions<T>(
  items: readonly T[],
  getValues: (item: T) => readonly string[],
  allLabel: string,
  getLabel: (value: string) => string = (v) => v,
): FilterOption[] {
  const unique = [...new Set(items.flatMap(getValues))];
  return [
    { value: ALL, label: allLabel },
    ...unique.map((value) => ({ value, label: getLabel(value) })),
  ];
}

type Options<T> = {
  items: readonly T[];
  getSearchText: (item: T) => string;
  getFilterValues?: (item: T) => readonly string[];
  searchKey?: string;
  filterKey?: string;
};

export function useListSearch<T>({
  items,
  getSearchText,
  getFilterValues,
  searchKey = "search",
  filterKey = "filter",
}: Options<T>) {
  const [params, setParams] = useSearchParams();
  const query = params.get(searchKey) ?? "";
  const filter = params.get(filterKey) ?? ALL;

  const patch = useCallback(
    (updates: Record<string, string | null>) => {
      setParams(
        (prev) => {
          const next = new URLSearchParams(prev);
          for (const [key, value] of Object.entries(updates)) {
            if (value === null || value === "") next.delete(key);
            else next.set(key, value);
          }
          return next;
        },
        { replace: true },
      );
    },
    [setParams],
  );

  const setQuery = useCallback(
    (value: string) => patch({ [searchKey]: value }),
    [patch, searchKey],
  );
  const setFilter = useCallback(
    (value: string) => patch({ [filterKey]: value === ALL ? null : value }),
    [patch, filterKey],
  );
  const reset = useCallback(
    () => patch({ [searchKey]: null, [filterKey]: null }),
    [patch, searchKey, filterKey],
  );

  const results = useMemo(() => {
    const q = normalize(query);
    return items.filter((item) => {
      if (q && !normalize(getSearchText(item)).includes(q)) return false;
      if (getFilterValues && filter !== ALL && !getFilterValues(item).includes(filter)) {
        return false;
      }
      return true;
    });
  }, [items, query, filter, getSearchText, getFilterValues]);

  return { query, filter, results, setQuery, setFilter, reset };
}