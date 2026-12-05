import { useEffect } from "react";
import { Link, useParams } from "react-router";
import Avatar from "../../components/avatar/avatar";
import PostCover from "../../components/blog/post-cover";
import RelatedPostItem from "../../components/blog/related-post-item";
import TagPill from "../../components/blog/tag-pill";
import { usePreferences } from "../../preferences/preferences-context";
import {
  formatDate,
  getPost,
  getReadingMinutes,
  getRelatedPosts,
} from "../../data/posts";
import { useBlogData } from "../../data/blog-context";
import styles from "./blog-post-details.module.css";
import NotFound from "../not-found/not-found";

const copy = {
  en: {
    back: "Back to Journal",
    minutes: (n: number) => `${n} min read`,
    related: "Related Posts",
    loading: "Loading article...",
    error: "The article could not be loaded. Please try again later.",
    notFoundTitle: "Article not found",
    notFoundText: "This article does not exist or may have moved.",
    },
  fa: {
    back: "بازگشت به ژورنال",
    minutes: (n: number) => `${n.toLocaleString("fa-IR")} دقیقه مطالعه`,
    related: "یادداشت‌های مرتبط",
    notFoundTitle: "یادداشت پیدا نشد",
    notFoundText: "این یادداشت وجود ندارد یا جابه‌جا شده است.",
    loading: "در حال بارگذاری یادداشت...",
    error: "بارگذاری یادداشت ممکن نشد. لطفاً بعداً دوباره تلاش کن.",
  },
};

const BlogPostDetails = (): React.ReactElement => {
  const { slug } = useParams();
  const { locale } = usePreferences();
  const { posts, status } = useBlogData();
  const t = copy[locale];
  const post = getPost(posts, slug);

  useEffect(() => {
    if (status !== "ready" || !post) return;

    const previousTitle = document.title;
    const descriptionTag = document.head.querySelector<HTMLMetaElement>(
      'meta[name="description"]',
    );
    const previousDescription = descriptionTag?.content;
    const metaDescription = descriptionTag ?? document.createElement("meta");

    if (!descriptionTag) {
      metaDescription.name = "description";
      document.head.append(metaDescription);
    }

    document.title = post.seoTitle[locale] || post.title[locale];
    metaDescription.content = post.metaDescription[locale] || post.excerpt[locale];

    return () => {
      document.title = previousTitle;
      if (previousDescription === undefined) metaDescription.remove();
      else metaDescription.content = previousDescription;
    };
  }, [locale, post, status]);

  if (status === "loading") {
    return <p className={styles.container} role="status">{t.loading}</p>;
  }

  if (status === "error") {
    return <p className={styles.container} role="alert">{t.error}</p>;
  }

  if (!post) return <NotFound />;

  const author = post.author;
  const related = getRelatedPosts(posts, post.slug, 3);

  return (
    <article className={styles.page}>
      {/* کاور تمام‌عرض؛ پایینش در رنگ پس‌زمینه محو می‌شود */}
      <div className={styles.hero}>
        <PostCover src={post.cover} className={styles.heroCover} />
        <div aria-hidden="true" className={styles.heroFade} />

        <Link to="/blog" className={styles.backLink}>
          <span className={styles.backArrow} aria-hidden="true">
            ←
          </span>
          {t.back}
        </Link>
      </div>

      <div className={styles.container}>
        <header className={styles.header}>
          <div className={styles.meta}>
            <TagPill tag={post.tag} />
            <span aria-hidden="true">•</span>
            <time dateTime={post.publishedAt}>
              {formatDate(post.publishedAt, locale)}
            </time>
            <span aria-hidden="true">•</span>
            <span>{t.minutes(getReadingMinutes(post, locale))}</span>
          </div>
          <h1 className={styles.title}>{post.title[locale]}</h1>
        </header>

        <div className={styles.layout}>
          <div className={styles.main}>
            {author.avatar && (
              <Avatar
                image={author.avatar}
                name={author.name[locale]}
                role={author.role[locale]}
              />
            )}

            <div className={styles.body}>
              {post.intro[locale].map((paragraph) => (
                <p key={paragraph} className={styles.intro}>
                  {paragraph}
                </p>
              ))}
              {post.sections[locale].map((section) => (
                <section key={section.heading}>
                  <h2 className={styles.sectionHeading}>{section.heading}</h2>
                  {section.paragraphs.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </section>
              ))}
            </div>
          </div>

          {related.length > 0 && (
            <aside className={styles.related} aria-labelledby="related-title">
              <h2 id="related-title" className={styles.relatedTitle}>
                {t.related}
              </h2>
              <ul className={styles.relatedList}>
                {related.map((item) => (
                  <li key={item.slug} className={styles.relatedItem}>
                    <RelatedPostItem post={item} />
                  </li>
                ))}
              </ul>
            </aside>
          )}
        </div>
      </div>
    </article>
  );
};

export default BlogPostDetails;
