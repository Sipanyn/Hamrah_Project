import { Link, useParams } from "react-router";
import Avatar from "../../components/avatar/avatar";
import PostCover from "../../components/blog/post-cover";
import RelatedPostItem from "../../components/blog/related-post-item";
import TagPill from "../../components/blog/tag-pill";
import { usePreferences } from "../../preferences/preferences-context";
import {
  authors,
  formatDate,
  getPost,
  getReadingMinutes,
  getRelatedPosts,
} from "../../data/posts";
import styles from "./blog-post-details.module.css";
import NotFound from "../not-found/not-found";

const copy = {
  en: {
    back: "Back to Journal",
    minutes: (n: number) => `${n} min read`,
    related: "Related Posts"
    },
  fa: {
    back: "بازگشت به ژورنال",
    minutes: (n: number) => `${n.toLocaleString("fa-IR")} دقیقه مطالعه`,
    related: "یادداشت‌های مرتبط",
    notFoundTitle: "یادداشت پیدا نشد",
    notFoundText: "این یادداشت وجود ندارد یا جابه‌جا شده است.",
  },
};

const BlogPostDetails = (): React.ReactElement => {
  const { slug } = useParams();
  const { locale } = usePreferences();
  const t = copy[locale];
  const post = getPost(slug);

if (!post) {
  return <NotFound />;
}

  const author = authors[post.authorSlug];
  const related = getRelatedPosts(post.slug, 3);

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
            <Avatar
              image={author.avatar}
              name={author.name[locale]}
              role={author.role[locale]}
            />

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