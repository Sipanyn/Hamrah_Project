import { useMemo } from "react";
import ProjectCard from "@/components/project-card/project-card";
import SearchBar from "@/components/search/search-bar";
import FilterChips from "@/components/search/filter-chips";
import EmptyState from "@/components/search/empty-state";
import StatusMessage from "@/components/search/status-message";
import {
  buildFilterOptions,
  useListSearch,
} from "@/components/search/use-list-search";
import projectsPlaceholder from "@/assets/projects/projects-placeholder.webp";
import { usePreferences } from "@/preferences/preferences-context";
import { useTeamData } from "@/data/team-context";
import { useProjectsData } from "@/data/projects-context";
import type { Project } from "@/data/project-types";
import styles from "./projects-list.module.css";

const copy = {
  en: {
    title: "Projects",
    placeholder: "Search projects...",
    searchLabel: "Search projects",
    filterLabel: "Filter projects by category",
    all: "All",
    emptyTitle: "No projects found.",
    emptyText: "Try a different word, or clear the filters.",
    clear: "Clear filters",
    loading: "Loading projects…",
    error: "Projects could not be loaded. Please try again later.",
  },
  fa: {
    title: "پروژه‌ها",
    placeholder: "جستجو در پروژه‌ها...",
    searchLabel: "جستجو در پروژه‌ها",
    filterLabel: "فیلتر پروژه‌ها بر اساس دسته‌بندی",
    all: "همه",
    emptyTitle: "پروژه‌ای پیدا نشد.",
    emptyText: "کلمهٔ دیگری امتحان کن یا فیلترها را پاک کن.",
    clear: "پاک کردن فیلترها",
    loading: "در حال بارگذاری پروژه‌ها…",
    error: "بارگذاری پروژه‌ها ممکن نشد. لطفاً بعداً دوباره تلاش کن.",
  },
};

// search on both languages
const getSearchText = (p: Project) =>
  [
    p.title.en,
    p.title.fa,
    p.headline.en,
    p.headline.fa,
    p.tagline.en,
    p.tagline.fa,
    p.category.en,
    p.category.fa,
    ...p.tech,
  ].join(" ");

// مقدار فیلتر همیشه انگلیسی است تا با عوض شدن زبان، لینک همان بماند
const getFilterValues = (p: Project) => (p.category.en ? [p.category.en] : []);

const ProjectsList = (): React.ReactElement => {
  const { locale } = usePreferences();
  const { members } = useTeamData();
  const { projects, status } = useProjectsData();
  const t = copy[locale];

  const { query, setQuery, filter, setFilter, results, reset } = useListSearch({
    items: projects,
    getSearchText,
    getFilterValues,
  });

  const options = useMemo(() => {
    const labels = new Map(projects.map((p) => [p.category.en, p.category[locale]]));
    return buildFilterOptions(projects, getFilterValues, t.all, (v) => labels.get(v) ?? v);
  }, [projects, t.all, locale]);

  const ownerNames = (project: Project) =>
    project.authors
      .map((slug) => members.find((m) => m.slug === slug)?.name[locale])
      .filter((name): name is string => Boolean(name))
      .join(", ");

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <h1 className={styles.title}>{t.title}</h1>
        <SearchBar
          className={styles.search}
          value={query}
          onSearch={setQuery}
          placeholder={t.placeholder}
          label={t.searchLabel}
        />
        <div className={styles.filters}>
          <FilterChips
            label={t.filterLabel}
            value={filter}
            onChange={setFilter}
            options={options}
          />
        </div>
      </header>

      {status === "loading" ? (
        <StatusMessage text={t.loading} />
      ) : status === "error" ? (
        <StatusMessage text={t.error} tone="alert" />
      ) : results.length > 0 ? (
        <div className={styles.grid}>
          {results.map((project) => (
            <ProjectCard
              key={project.slug}
              mission={project.mission[locale]}
              title={project.title[locale]}
              owner={ownerNames(project)}
              to={`/projects/${project.slug}`}
              image={project.cover || projectsPlaceholder}
              imageFit={project.cover ? "cover" : "contain"}
            />
          ))}
        </div>
      ) : (
        <EmptyState
          title={t.emptyTitle}
          text={t.emptyText}
          actionLabel={t.clear}
          onAction={reset}
        />
      )}
    </div>
  );
};

export default ProjectsList;
