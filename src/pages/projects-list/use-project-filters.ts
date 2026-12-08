import { useCallback, useMemo } from "react";
import { useSearchParams } from "react-router";
import type { Project } from "@/data/project-types";
import { ALL, normalize } from "@/components/search/search-utils";

export function useProjectFilters(projects: readonly Project[]) {
  const [params, setParams] = useSearchParams();
  const query = params.get("q") ?? "";
  const member = params.get("member") ?? ALL;
  const tag = params.get("tag") ?? ALL;

  const update = useCallback((key: string, value: string, replace = false) => {
    setParams((previous) => {
      const next = new URLSearchParams(previous);
      if (!value || value === ALL) next.delete(key);
      else next.set(key, value);
      return next;
    }, { replace });
  }, [setParams]);

  const setQuery = useCallback((value: string) => update("q", value, true), [update]);
  const setMember = useCallback((value: string) => update("member", value), [update]);
  const setTag = useCallback((value: string) => update("tag", value), [update]);
  const reset = useCallback(() => {
    setParams((previous) => {
      const next = new URLSearchParams(previous);
      ["q", "member", "tag"].forEach((key) => next.delete(key));
      return next;
    });
  }, [setParams]);

  const results = useMemo(() => {
    const needle = normalize(query);
    return projects.filter((project) => {
      const searchable = [project.title.en, project.title.fa, project.mission.en,
        project.mission.fa, project.headline.en, project.headline.fa, ...project.tech].join(" ");
      return (!needle || normalize(searchable).includes(needle)) &&
        (member === ALL || project.authors.includes(member)) &&
        (tag === ALL || project.tech.includes(tag));
    });
  }, [projects, query, member, tag]);

  return { query, member, tag, results, setQuery, setMember, setTag, reset };
}
