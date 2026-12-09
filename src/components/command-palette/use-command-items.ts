
import { useMemo } from "react";
import { useNavigate } from "react-router";
import { usePreferences } from "@/preferences/use-preferences";
import { useTeamData } from "@/data/use-team-data";
import { useProjectsData } from "@/data/use-projects-data";
import { useBlogData } from "@/data/use-blog-data";
import { normalize } from "@/components/search/search-utils";
import { copy } from "./command-palette.copy";
import type { CommandItem } from "./command-palette.types";

export function useCommandItems(query: string) {
  const { locale, theme, toggleLocale, toggleTheme } = usePreferences();
  const navigate = useNavigate();
  const { members, status: teamStatus } = useTeamData();
  const { projects, status: projectsStatus } = useProjectsData();
  const { posts, status: blogStatus } = useBlogData();
  const t = copy[locale];

  const items = useMemo<CommandItem[]>(() => {
    const list: CommandItem[] = [
      ...(["home", "team", "projects", "blog", "contact"] as const).map((page) => ({
        id: `page-${page}`,
        group: "pages" as const,
        label: t.pageNames[page],
        icon: "page" as const,
        run: () => navigate(page === "home" ? "/" : `/${page}`),
      })),
      {
        id: "action-theme",
        group: "actions",
        // The icon shows the mode you will switch to: sun in dark, moon in light.
        icon: theme === "dark" ? "sun" : "theme",
        label: t.toggleTheme(theme === "dark" ? t.light : t.dark),
        keywords: locale === "fa" ? "theme پوسته تاریک روشن" : "theme dark light",
        run: toggleTheme,
      },
      {
        id: "action-language",
        group: "actions",
        icon: "language",
        label: t.toggleLanguage(locale === "fa" ? t.english : t.persian),
        keywords: locale === "fa" ? "language زبان" : "language locale",
        run: toggleLocale,
      },
    ];

    if (teamStatus === "ready") {
      members.forEach((member) => list.push({
        id: `member-${member.slug}`,
        group: "team",
        icon: "member",
        label: member.name[locale],
        hint: member.role[locale],
        run: () => navigate(`/team/${member.slug}`),
      }));
    }

    if (projectsStatus === "ready") {
      projects.forEach((project) => list.push({
        id: `project-${project.slug}`,
        group: "projects",
        icon: "project",
        label: project.title[locale],
        hint: project.category[locale],
        keywords: project.tech.join(" "),
        run: () => navigate(`/projects/${project.slug}`),
      }));
    }

    if (blogStatus === "ready") {
      posts.forEach((post) => list.push({
        id: `post-${post.slug}`,
        group: "posts",
        icon: "post",
        label: post.title[locale],
        hint: post.author.name[locale],
        run: () => navigate(`/blog/${post.slug}`),
      }));
    }

    return list;
  }, [blogStatus, locale, members, navigate, posts, projects, projectsStatus, t, teamStatus, theme, toggleLocale, toggleTheme]);

  const results = useMemo(() => {
    const needle = normalize(query);
    return needle
      ? items.filter((item) =>
          normalize(`${item.label} ${item.hint ?? ""} ${item.keywords ?? ""}`).includes(needle))
      : items;
  }, [items, query]);

  const flatIndexById = useMemo(
    () => new Map(results.map((item, index) => [item.id, index])),
    [results],
  );

  return { results, flatIndexById, t };
}
