import { useMemo } from "react";
import BlogCard from "@/components/blog/blog-card";
import SearchBar from "@/components/search/search-bar";
import EmptyState from "@/components/search/empty-state";
import StatusMessage from "@/components/search/status-message";
import { useListSearch } from "@/components/search/use-list-search";
import { usePreferences } from "@/preferences/preferences-context";
import { getLatestPosts, tagLabels, type Post } from "@/data/posts";
import { useBlogData } from "@/data/blog-context";
import styles from "./blog-posts.module.css";

const copy = {
  en: {
    eyebrow: "SPACE JOURNAL",
    title: "Ideas. Insights. Fresh perspectives.",
    placeholder: "Search posts...",
    searchLabel: "Search posts",
    count: (n: number) => `${n} ${n === 1 ? "post" : "posts"}`,
    emptyTitle: "No posts found.",
    emptyText: "Try a different word, or clear the search.",
    clear: "Clear search",
    loading: "Loading journal...",
    error: "The journal could not be loaded. Please try again later.",
  },
  fa: {
    eyebrow: "ژورنال فضایی",
    title: "ایده‌ها. بینش‌ها. دیدگاه‌های تازه.",
    placeholder: "جستجو در یادداشت‌ها...",
    searchLabel: "جستجو در یادداشت‌ها",
    count: (n: number) => `${n.toLocaleString("fa-IR")} یادداشت`,
    emptyTitle: "یادداشتی پیدا نشد.",
    emptyText: "کلمه‌ی دیگری امتحان کن یا جستجو را پاک کن.",
    clear: "پاک کردن جستجو",
    loading: "در حال بارگذاری یادداشت‌ها...",
    error: "بارگذاری یادداشت‌ها ممکن نشد. لطفاً بعداً دوباره تلاش کن.",
  },
};

// جستجو روی هر دو زبان
const getSearchText = (post: Post) =>
  [
    post.title.en,
    post.title.fa,
    post.excerpt.en,
    post.excerpt.fa,
    tagLabels[post.tag].en,
    tagLabels[post.tag].fa,
    post.author.name.en,
    post.author.name.fa,
  ].join(" ");

const BlogPosts = (): React.ReactElement => {
  const { locale } = usePreferences();
  const { posts, status } = useBlogData();
  const t = copy[locale];

  // getLatestPosts هر بار آرایهٔ جدید می‌سازد؛ با useMemo پایدارش می‌کنیم
  const allPosts = useMemo(() => getLatestPosts(posts), [posts]);

  const { query, setQuery, results, reset } = useListSearch({
    items: allPosts,
    getSearchText,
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