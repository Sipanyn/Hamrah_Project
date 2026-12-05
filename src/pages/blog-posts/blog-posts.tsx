import type { FormEvent } from "react";
import { useSearchParams } from "react-router";
import BlogCard from "../../components/blog/blog-card";
import GlassButton from "../../components/button/glass-button";
import SearchButton from "../../components/button/search-button";
import { usePreferences, type Locale } from "../../preferences/preferences-context";
import { getLatestPosts, tagLabels, type Post } from "../../data/posts";
import { useBlogData } from "../../data/blog-context";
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

// حروف عربی (ي و ك) را فارسی می‌کند تا کیبوردهای مختلف نتیجه‌ی یکسان بدهند
function normalize(text: string): string {
  return text.trim().toLowerCase().replace(/ي/g, "ی").replace(/ك/g, "ک");
}

function matches(post: Post, query: string, locale: Locale): boolean {
  const haystack = normalize(
    [
      post.title[locale],
      post.excerpt[locale],
      tagLabels[post.tag][locale],
      post.author.name[locale],
    ].join(" "),
  );
  return haystack.includes(query);
}

const BlogPosts = (): React.ReactElement => {
  const { locale } = usePreferences();
  const { posts, status } = useBlogData();
  const t = copy[locale];

  const [searchParams, setSearchParams] = useSearchParams();
  const search = searchParams.get("search") ?? "";
  const query = normalize(search);

  const allPosts = getLatestPosts(posts);
  const visiblePosts = query
    ? allPosts.filter((post) => matches(post, query, locale))
    : allPosts;

  const updateSearch = (value: string) => {
    setSearchParams((current) => {
      const next = new URLSearchParams(current);
      if (value) next.set("search", value);
      else next.delete("search");
      return next;
    });
  };

  const handleSearch = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    updateSearch(String(formData.get("search") ?? "").trim());
  };

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <div className={styles.intro}>
          <p className={`${styles.eyebrow} ${locale === "en" ? "latin-metadata" : ""}`}>
            {t.eyebrow}
          </p>
          <h1 className={styles.title}>{t.title}</h1>
        </div>

        <form className={styles.searchForm} role="search" onSubmit={handleSearch}>
          <label className={styles.visuallyHidden} htmlFor="blog-search">
            {t.searchLabel}
          </label>
          <input
            key={search}
            className={styles.searchInput}
            id="blog-search"
            name="search"
            type="search"
            placeholder={t.placeholder}
            defaultValue={search}
          />
          <SearchButton label={t.searchLabel} />
        </form>
      </header>

      {status === "ready" && (
        <p className={styles.count} role="status">
          {t.count(visiblePosts.length)}
        </p>
      )}

      {status === "loading" ? (
        <div className={styles.empty} role="status"><p className={styles.emptyText}>{t.loading}</p></div>
      ) : status === "error" ? (
        <div className={styles.empty} role="alert"><p className={styles.emptyText}>{t.error}</p></div>
      ) : visiblePosts.length > 0 ? (
        <div className={styles.grid}>
          {visiblePosts.map((post) => (
            <BlogCard key={post.slug} post={post} />
          ))}
        </div>
      ) : (
        <div className={styles.empty}>
          <h2 className={styles.emptyTitle}>{t.emptyTitle}</h2>
          <p className={styles.emptyText}>{t.emptyText}</p>
          <GlassButton type="button" size="md" onClick={() => updateSearch("")}>
            {t.clear}
          </GlassButton>
        </div>
      )}
    </div>
  );
};

export default BlogPosts;
