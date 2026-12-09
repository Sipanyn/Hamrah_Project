import GlassButton from "@/components/button/glass-button";
import BlogCard from "@/components/blog/blog-card";
import JournalGallerySkeleton from "./journal-gallery-skeleton";
import { usePreferences } from "@/preferences/use-preferences";
import { getLatestPosts } from "@/data/posts";
import { useBlogData } from "@/data/use-blog-data";
import styles from "./journal-gallery.module.css";

import { copy } from "./journal-gallery.copy";

const JournalGallery = (): React.ReactElement => {
  const { locale, direction } = usePreferences();
  const { posts: allPosts, status } = useBlogData();
  const sectionRef = useRef<HTMLElement>(null);
  const [hasEntered, setHasEntered] = useState(false);
  const t = copy[locale];
  const posts = status === "ready" ? getLatestPosts(allPosts, 3) : [];

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || hasEntered) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry?.isIntersecting) {
        setHasEntered(true);
        observer.disconnect();
      }
    }, { threshold: 0.01 });
    observer.observe(section);
    return () => observer.disconnect();
  }, [hasEntered]);

  return (
    <section
      ref={sectionRef}
      id="journal"
      dir={direction}
      aria-labelledby="journal-heading"
      className={`${styles.journal} ${hasEntered ? styles.visible : ""}`}
    >
      <div className={styles.inner}>
        <div className={styles.intro}>
          <p
            className={`${styles.eyebrow} ${locale === "en" ? "latin-metadata" : ""}`}
          >
            <span className={styles.index}>{t.index}</span>
            <span className={styles.dash} aria-hidden="true">
              —
            </span>
            {t.eyebrow}
          </p>
          <h2 id="journal-heading" className={styles.heading}>
            {t.headingFirst}
            <br />
            {t.headingSecond}
          </h2>
          <p className={styles.description}>{t.description}</p>
          <div className={styles.actions}>
            <GlassButton to="/blog" size="md" className="no-underline">
              {t.cta}
            </GlassButton>
          </div>
        </div>

        {status === "loading" ? (
          <JournalGallerySkeleton label={t.loading} />
        ) : (
          <div className={styles.cards}>
            {posts.map((post, index) => (
              <BlogCard key={post.slug} post={post} variant="compact"
                className={styles.cardReveal ?? ""}
                style={{ "--card-delay": `${650 + index * 180}ms` } as CSSProperties} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default JournalGallery;
import { useEffect, useRef, useState, type CSSProperties } from "react";
