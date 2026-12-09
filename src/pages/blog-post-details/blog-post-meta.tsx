import TagPill from "@/components/blog/tag-pill";
import { formatDate, getReadingMinutes, type Post } from "@/data/posts";
import type { Locale } from "@/data/blog-types";
import styles from "./blog-post-details.module.css";

type Props = { post: Post; locale: Locale; minutes: (value: number) => string };

export default function BlogPostMeta({ post, locale, minutes }: Props) {
  return <header className={styles.header}>
    <div className={styles.meta}>
      <TagPill tag={post.tag} /><span aria-hidden="true">•</span>
      <time dateTime={post.publishedAt}>{formatDate(post.publishedAt, locale)}</time>
      <span aria-hidden="true">•</span><span>{minutes(getReadingMinutes(post, locale))}</span>
    </div>
    <h1 className={styles.title}>{post.title[locale]}</h1>
  </header>;
}
