import { describe, expect, it } from "vitest";
import { ALL, buildFilterOptions, normalize } from "./search-utils";

describe("normalize", () => {
  it("lowercases latin text and trims spaces", () => {
    expect(normalize("  React Router  ")).toBe("react router");
  });

  it("converts Persian digits to ASCII digits", () => {
    expect(normalize("۱۴۰۵")).toBe("1405");
  });

  it("converts Arabic-Indic digits to ASCII digits", () => {
    expect(normalize("٤٠٤")).toBe("404");
  });

  it("unifies Arabic Ye/Kaf with Persian forms", () => {
    expect(normalize("علي")).toBe(normalize("علی"));
    expect(normalize("مسک")).toBe(normalize("مسک"));
    expect(normalize("فارسي")).toBe("فارسی");
  });

  it("strips Arabic diacritics and tatweel", () => {
    expect(normalize("رِیَسِپ")).toBe(normalize("ریسپ"));
  });

  it("replaces zero-width non-joiner with a space", () => {
    expect(normalize("می‌شود")).toBe("می شود");
  });
});

describe("buildFilterOptions", () => {
  const items = [
    { tech: ["React", "TS"] },
    { tech: ["React"] },
    { tech: [] },
  ];

  it("starts with the ALL option and deduplicates values", () => {
    const options = buildFilterOptions(items, (item) => item.tech, "All");
    expect(options[0]).toEqual({ value: ALL, label: "All" });
    expect(options.map((option) => option.value)).toEqual([ALL, "React", "TS"]);
  });

  it("maps values through the optional label function", () => {
    const options = buildFilterOptions(
      items,
      (item) => item.tech,
      "All",
      (value) => value.toUpperCase(),
    );
    expect(options[1]?.label).toBe("REACT");
  });
});
