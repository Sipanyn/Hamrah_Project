import Avatar from "@/components/avatar/avatar";
import RelatedPostItem from "@/components/blog/related-post-item";
import type { Post } from "@/data/posts";
import type { Locale } from "@/data/blog-types";
import styles from "./blog-post-details.module.css";

type Props = { post: Post; related: Post[]; locale: Locale; relatedLabel: string };

export default function BlogPostContent({ post, related, locale, relatedLabel }: Props) {
  const author = post.author;
  return <div className={styles.layout}>
    <div className={styles.main}>
      {author.avatar && <Avatar image={author.avatar} name={author.name[locale]} role={author.role[locale]} />}
      <div className={styles.body}>
        {post.intro[locale].map((paragraph) => <p key={paragraph} className={styles.intro}>{paragraph}</p>)}
        {post.sections[locale].map((section) => <section key={section.heading}>
          <h2 className={styles.sectionHeading}>{section.heading}</h2>
          {section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        </section>)}
      </div>
    </div>
    {related.length > 0 && <aside className={styles.related} aria-labelledby="related-title">
      <h2 id="related-title" className={styles.relatedTitle}>{relatedLabel}</h2>
      <ul className={styles.relatedList}>{related.map((item) => <li key={item.slug} className={styles.relatedItem}>
        <RelatedPostItem post={item} />
      </li>)}</ul>
    </aside>}
  </div>;
}
