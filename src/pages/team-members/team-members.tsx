import MemberCard from "@/components/member-card/member-card";
import SearchBar from "@/components/search/search-bar";
import FilterChips from "@/components/search/filter-chips";
import EmptyState from "@/components/search/empty-state";
import StatusMessage from "@/components/search/status-message";
import { ALL, useListSearch } from "@/components/search/use-list-search";
import { usePreferences } from "@/preferences/preferences-context";
import { useTeamData } from "@/data/team-context";
import type { TeamMember } from "@/data/team-types";
import styles from "./team-members.module.css";

const copy = {
  en: {
    title: "Team Members",
    placeholder: "Search members...",
    searchLabel: "Search members",
    filterLabel: "Filter team members",
    all: "All",
    available: "Available for collaboration",
    emptyTitle: "No members found.",
    emptyText: "Try a different name or role, or clear the search.",
    clear: "Clear search",
    loading: "Loading team…",
    error: "The team could not be loaded. Please try again later.",
  },
  fa: {
    title: "اعضای تیم",
    placeholder: "جستجو در اعضای تیم...",
    searchLabel: "جستجو در اعضای تیم",
    filterLabel: "فیلتر اعضای تیم",
    all: "همه",
    available: "آماده‌ی همکاری",
    emptyTitle: "عضوی پیدا نشد.",
    emptyText: "نام یا نقش دیگری امتحان کن یا جستجو را پاک کن.",
    clear: "پاک کردن جستجو",
    loading: "در حال بارگذاری اعضای تیم…",
    error: "بارگذاری اعضای تیم ممکن نشد. لطفاً بعداً دوباره تلاش کن.",
  },
};

// جستجو روی هر دو زبان؛ بیرون از کامپوننت تا هر رندر دوباره ساخته نشود
const getSearchText = (m: TeamMember) =>
  `${m.name.en} ${m.name.fa} ${m.role.en} ${m.role.fa}`;
const getAvailabilityFilter = (member: TeamMember) =>
  member.available ? ["true"] : [];

const TeamMembers = (): React.ReactElement => {
  const { locale } = usePreferences();
  const { members, status } = useTeamData();
  const t = copy[locale];

  const { query, setQuery, filter, setFilter, results, reset } = useListSearch({
    items: members,
    getSearchText,
    getFilterValues: getAvailabilityFilter,
    filterKey: "available",
  });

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
            options={[
              { value: ALL, label: t.all },
              { value: "true", label: t.available },
            ]}
          />
        </div>
      </header>

      {status === "loading" ? (
        <StatusMessage text={t.loading} />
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
