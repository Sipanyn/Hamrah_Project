import type { FormEvent } from "react";
import { Link, useSearchParams } from "react-router";
import SearchButton from "../../components/button/search-button";
import styles from "./blog-posts.module.css";

const posts = [
  {
    slug: "hello-world",
    title: "Hello World",
    excerpt:
      "Welcome to our blog. This is our first post about design and creativity.",
    date: "Nov 20, 2026",
  },
  {
    slug: "react-router-guide",
    title: "React Router v7 Guide",
    excerpt:
      "A practical guide to setting up routing in React with the LTS version of React Router.",
    date: "Nov 18, 2026",
  },
  {
    slug: "rtl-layout-tips",
    title: "RTL Layout Tips",
    excerpt:
      "Best practices for building right-to-left interfaces for Persian and Arabic languages.",
    date: "Nov 15, 2026",
  },
];

const BlogPosts = (): React.ReactElement => {
  const [searchParams, setSearchParams] = useSearchParams();
  const search = searchParams.get("search") ?? "";
  const filteredPosts = posts.filter((post) =>
    `${post.title} ${post.excerpt}`.toLocaleLowerCase().includes(search.trim().toLocaleLowerCase()),
  );

  const handleSearch = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const query = String(formData.get("search") ?? "").trim();
    setSearchParams((currentParams) => {
      const nextParams = new URLSearchParams(currentParams);
      if (query) nextParams.set("search", query);
      else nextParams.delete("search");
      return nextParams;
    });
  };

  return (
    <main className={styles.page}>
      <h1 className={styles.heading}>Blog Posts</h1>
      <form className={styles.searchForm} role="search" onSubmit={handleSearch}>
        <label className={styles.visuallyHidden} htmlFor="blog-search">Search blog posts</label>
        <input
          className={styles.searchInput}
          id="blog-search"
          name="search"
          type="search"
          placeholder="Search posts..."
          defaultValue={search}
        />
        <SearchButton label="Search posts" />
      </form>

      <div className={styles.postList}>
        {filteredPosts.map((post) => (
          <article className={styles.post} key={post.slug}>
            <h2 className={styles.postTitle}>{post.title}</h2>
            <p className={styles.excerpt}>
              {post.excerpt}
            </p>
            <p className={styles.date}>
              {post.date}
            </p>
            <Link to={`/blog/${post.slug}`} className={styles.readMore}>
              Read more →
            </Link>
          </article>
        ))}
      </div>

      {filteredPosts.length === 0 && (
        <p className={styles.emptyState} role="status">No posts found.</p>
      )}
    </main>
  );
};

export default BlogPosts;
