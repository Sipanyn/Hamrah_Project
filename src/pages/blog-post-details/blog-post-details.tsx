import { useEffect } from "react";
import { Link, useParams } from "react-router";
import PostCover from "@/components/blog/post-cover";
import { usePreferences } from "@/preferences/use-preferences";
import { getPost, getRelatedPosts } from "@/data/posts";
import { useBlogData } from "@/data/use-blog-data";
import BlogPostContent from "./blog-post-content";
import BlogPostMeta from "./blog-post-meta";
import { copy } from "./blog-post-details.copy";
import styles from "./blog-post-details.module.css";
import NotFound from "@/pages/not-found/not-found";

export default function BlogPostDetails(): React.ReactElement {
  const { slug } = useParams();
  const { locale } = usePreferences();
  const { posts, status } = useBlogData();
  const t = copy[locale];
  const post = getPost(posts, slug);

  useEffect(() => {
    if (status !== "ready" || !post) return;
    const oldTitle = document.title;
    const meta = document.head.querySelector<HTMLMetaElement>('meta[name="description"]');
    const oldDescription = meta?.content;
    const description = meta ?? document.createElement("meta");
    if (!meta) { description.name = "description"; document.head.append(description); }
    document.title = post.seoTitle[locale] || post.title[locale];
    description.content = post.metaDescription[locale] || post.excerpt[locale];
    return () => {
      document.title = oldTitle;
      if (oldDescription === undefined) description.remove(); else description.content = oldDescription;
    };
  }, [locale, post, status]);

  if (status === "loading") return <p className={styles.container} role="status">{t.loading}</p>;
  if (status === "error") return <p className={styles.container} role="alert">{t.error}</p>;
  if (!post) return <NotFound />;
  const related = getRelatedPosts(posts, post.slug, 3);

  return <article className={styles.page}>
    <div className={styles.hero}>
      <PostCover src={post.cover} className={styles.heroCover} />
      <div aria-hidden="true" className={styles.heroFade} />
      <Link to="/blog" className={styles.backLink}>{t.back}</Link>
    </div>
    <div className={styles.container}>
      <BlogPostMeta post={post} locale={locale} minutes={t.minutes} />
      <BlogPostContent post={post} related={related} locale={locale} relatedLabel={t.related} viewResumeLabel={t.viewResume} />
    </div>
  </article>;
}
