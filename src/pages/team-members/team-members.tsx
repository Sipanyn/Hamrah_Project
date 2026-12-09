import { useMemo } from "react";
import MemberCard from "@/components/member-card/member-card";
import MemberCardSkeleton from "@/components/member-card/member-card-skeleton";
import SearchBar from "@/components/search/search-bar";
import FilterChips from "@/components/search/filter-chips";
import EmptyState from "@/components/search/empty-state";
import StatusMessage from "@/components/search/status-message";
import { useListSearch } from "@/components/search/use-list-search";
import { ALL } from "@/components/search/search-utils";
import { usePreferences } from "@/preferences/use-preferences";
import { useTeamData } from "@/data/use-team-data";
import type { TeamMember } from "@/data/team-types";
import styles from "./team-members.module.css";
import { copy } from "./team-members.copy";

const getSearchText = (member: TeamMember) =>
  `${member.name.en} ${member.name.fa} ${member.role.en} ${member.role.fa}`;

const getFilterValues = (member: TeamMember) => [
  member.available ? "true" : "false",
];

const SKELETON_COUNT = 4;

const TeamMembers = (): React.ReactElement => {
  const { locale } = usePreferences();
  const { members, status } = useTeamData();
  const t = copy[locale];

  const {
    query,
    setQuery,
    filter,
    setFilter,
    results,
    reset,
  } = useListSearch({
    items: members,
    getSearchText,
    getFilterValues,
    filterKey: "available",
  });

  const options = useMemo(
    () => [
      { value: ALL, label: t.all },
      { value: "true", label: t.availableOnly },
    ],
    [t.all, t.availableOnly],
  );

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
          <FilterChips label={t.filterLabel} value={filter} onChange={setFilter} options={options} />
        </div>
      </header>

      {status === "loading" ? (
        <>
          <p className="sr-only" role="status">{t.loading}</p>
          <div className={styles.grid}>
            {Array.from({ length: SKELETON_COUNT }).map((_, index) => (
              <MemberCardSkeleton key={index} />
            ))}
          </div>
        </>
      ) : status === "error" ? (
        <StatusMessage text={t.error} tone="alert" />
      ) : results.length > 0 ? (
        <div className={styles.grid}>
          {results.map((member) => (
            <MemberCard
              key={member.slug}
              name={member.name[locale]}
              role={member.role[locale]}
              image={member.avatar}
              available={member.available}
              locale={locale}
              to={`/team/${member.slug}`}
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

export default TeamMembers;

