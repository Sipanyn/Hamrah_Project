import { useCallback, useMemo } from "react";
import { useSearchParams } from "react-router";
import { ALL, normalize } from "./search-utils";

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

  const patch = useCallback((updates: Record<string, string | null>, replace = false) => {
    setParams((previous) => {
      const next = new URLSearchParams(previous);
      Object.entries(updates).forEach(([key, value]) => {
        if (value === null || value === "") next.delete(key);
        else next.set(key, value);
      });
      return next;
    }, { replace });
  }, [setParams]);

  const setQuery = useCallback((value: string) => patch({ [searchKey]: value }, true), [patch, searchKey]);
  const setFilter = useCallback((value: string) => patch({ [filterKey]: value === ALL ? null : value }), [patch, filterKey]);
  const reset = useCallback(() => patch({ [searchKey]: null, [filterKey]: null }), [patch, searchKey, filterKey]);

  const results = useMemo(() => {
    const normalizedQuery = normalize(query);
    return items.filter((item) => {
      if (normalizedQuery && !normalize(getSearchText(item)).includes(normalizedQuery)) return false;
      return !getFilterValues || filter === ALL || getFilterValues(item).includes(filter);
    });
  }, [items, query, filter, getSearchText, getFilterValues]);

  return { query, filter, results, setQuery, setFilter, reset };
}
