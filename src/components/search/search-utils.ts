export const ALL = "all";
export type FilterOption = { value: string; label: string };

export function normalize(value: string): string {
  return value
    .normalize("NFKD")
    .toLowerCase()
    .replace(/[\u0300-\u036f\u064B-\u065F\u0640]/g, "")
    .replace(/ي/g, "ی")
    .replace(/ك/g, "ک")
    .replace(/\u200c/g, " ")
    .replace(/[۰-۹]/g, (digit) => String(digit.charCodeAt(0) - 0x06f0))
    .replace(/[٠-٩]/g, (digit) => String(digit.charCodeAt(0) - 0x0660))
    .replace(/\s+/g, " ")
    .trim();
}

export function buildFilterOptions<T>(
  items: readonly T[],
  getValues: (item: T) => readonly string[],
  allLabel: string,
  getLabel: (value: string) => string = (value) => value,
): FilterOption[] {
  const values = [...new Set(items.flatMap(getValues))];
  return [
    { value: ALL, label: allLabel },
    ...values.map((value) => ({ value, label: getLabel(value) })),
  ];
}
