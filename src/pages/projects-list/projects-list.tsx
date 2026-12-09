import ProjectFilterControls from "./project-filter-controls";
import ProjectFilterControlsSkeleton from "./project-filter-controls-skeleton";
import ProjectResults from "./project-results";
import ProjectResultsSkeleton from "./project-results-skeleton";
import SearchBar from "@/components/search/search-bar";
import EmptyState from "@/components/search/empty-state";
import StatusMessage from "@/components/search/status-message";
import { usePreferences } from "@/preferences/use-preferences";
import { useTeamData } from "@/data/use-team-data";
import { useProjectsData } from "@/data/use-projects-data";
import { useProjectFilters } from "./use-project-filters";
import { copy } from "./projects-list.copy";
import styles from "./projects-list.module.css";

export default function ProjectsList(): React.ReactElement {
  const { locale } = usePreferences();
  const { members } = useTeamData();
  const { projects, status } = useProjectsData();
  const t = copy[locale];
  const filters = useProjectFilters(projects);

  return <div className={styles.page}>
    <header className={styles.header}>
      <h1 className={styles.title}>{t.title}</h1>
      <SearchBar className={styles.search} value={filters.query} onSearch={filters.setQuery}
        placeholder={t.placeholder} label={t.searchLabel} />
      <div className={styles.filters}>
        {status === "loading" ? <ProjectFilterControlsSkeleton /> : (
          <ProjectFilterControls projects={projects} members={members} locale={locale}
            allLabel={t.all} member={filters.member} tag={filters.tag}
            setMember={filters.setMember} setTag={filters.setTag}
            memberLabel={t.memberFilterLabel} tagLabel={t.tagFilterLabel} />
        )}
      </div>
    </header>

    {status === "ready" && <p role="status" className={styles.count}>
      {t.count(filters.results.length)}
    </p>}
    {status === "loading" ? <>
      <p className="sr-only" role="status">{t.loading}</p>
      <ProjectResultsSkeleton />
    </> : null}
    {status === "error" ? <StatusMessage text={t.error} tone="alert" /> : null}
    {status === "ready" && filters.results.length > 0 &&
      <ProjectResults projects={filters.results} members={members} locale={locale} />}
    {status === "ready" && filters.results.length === 0 && <EmptyState
      title={t.emptyTitle} text={t.emptyText} actionLabel={t.clear} onAction={filters.reset} />}
  </div>;
}
