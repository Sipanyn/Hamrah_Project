import { useMemo } from "react";
import BlogCard from "@/components/blog/blog-card";
import SearchBar from "@/components/search/search-bar";
import EmptyState from "@/components/search/empty-state";
import StatusMessage from "@/components/search/status-message";
import { useListSearch } from "@/components/search/use-list-search";
import { usePreferences } from "@/preferences/use-preferences";
import { getLatestPosts } from "@/data/posts";
import { copy, getPostSearchText } from "./blog-posts.copy";
import { useBlogData } from "@/data/use-blog-data";
import styles from "./blog-posts.module.css";
const BlogPosts = (): React.ReactElement => {
  const { locale } = usePreferences();
  const { posts, status } = useBlogData();
  const t = copy[locale];
  const allPosts = useMemo(() => getLatestPosts(posts), [posts]);
  const { query, setQuery, results, reset } = useListSearch({
    items: allPosts,
    getSearchText: getPostSearchText,
  });
  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <div className={styles.intro}>
          <p className={`${styles.eyebrow} ${locale === "en" ? "latin-metadata" : ""}`}>
            {t.eyebrow}
          </p>
          <h1 className={styles.title}>{t.title}</h1>
        </div>
        <SearchBar
          className={styles.search}
          value={query}
          onSearch={setQuery}
          placeholder={t.placeholder}
          label={t.searchLabel}
        />
      </header>
      {status === "ready" && (
        <p className={styles.count} role="status">
          {t.count(results.length)}
        </p>
      )}
      {status === "loading" ? (
        <StatusMessage text={t.loading} />
      ) : status === "error" ? (
        <StatusMessage text={t.error} tone="alert" />
      ) : results.length > 0 ? (
        <div className={styles.grid}>
          {results.map((post) => (
            <BlogCard key={post.slug} post={post} />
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
export default BlogPosts;
