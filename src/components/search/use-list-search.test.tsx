import { describe, expect, it } from "vitest";
import { renderHook, act } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { useListSearch } from "./use-list-search";

type Item = { id: string; title: string; tags: string[] };

const items: Item[] = [
  { id: "1", title: "Team Site", tags: ["react"] },
  { id: "2", title: "Shop Project", tags: ["docker"] },
  { id: "3", title: "Router Notes", tags: ["react", "router"] },
];

function renderSearch(initial = "") {
  return renderHook(() => useListSearch<Item>({
    items,
    getSearchText: (item) => item.title,
    getFilterValues: (item) => item.tags,
    searchKey: "q",
    filterKey: "tag",
  }), {
    wrapper: ({ children }) => (
      <MemoryRouter initialEntries={[initial ? `/?${initial}` : "/"]}>
        {children}
      </MemoryRouter>
    ),
  });
}

describe("useListSearch", () => {
  it("returns all items without query or filter", () => {
    const { result } = renderSearch();
    expect(result.current.results).toHaveLength(3);
    expect(result.current.query).toBe("");
    expect(result.current.filter).toBe("all");
  });

  it("filters by the URL search key case-insensitively", () => {
    const { result } = renderSearch("q=SHOP");
    expect(result.current.results.map((item) => item.id)).toEqual(["2"]);
  });

  it("combines query and tag filter", () => {
    const { result } = renderSearch("q=router&tag=react");
    expect(result.current.results.map((item) => item.id)).toEqual(["3"]);
  });

  it("setQuery writes the param and reset clears both", () => {
    const { result } = renderSearch();
    act(() => result.current.setQuery("team"));
    expect(result.current.query).toBe("team");
    expect(result.current.results.map((item) => item.id)).toEqual(["1"]);

    act(() => result.current.setFilter("react"));
    expect(result.current.results.map((item) => item.id)).toEqual(["1"]);

    act(() => result.current.reset());
    expect(result.current.query).toBe("");
    expect(result.current.results).toHaveLength(3);
  });
});
