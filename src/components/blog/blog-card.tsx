import { Link } from "react-router";
import type { CSSProperties } from "react";
import GlassSurface from "@/components/surface/glass-surface";
import PostCover from "./post-cover";
import TagPill from "./tag-pill";
import { usePreferences } from "@/preferences/preferences-context";
import { formatDate, type Post } from "@/data/posts";

type BlogCardProps = {
  post: Post;
  /** "compact" is the smaller card used in the home page journal section. */
  variant?: "default" | "compact";
  className?: string;
  style?: CSSProperties | undefined;
};

export default function BlogCard({
  post,
  variant = "default",
  className = "",
  style,
}: BlogCardProps) {
  const { locale } = usePreferences();
  const author = post.author;
  const compact = variant === "compact";
  const Heading = compact ? "h3" : "h2";

  return (
    <Link
      to={`/blog/${post.slug}`}
      style={style}
      className={`group block h-full rounded-card text-text no-underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-nova-orange focus-visible:outline-offset-4 ${className}`}
    >
      <GlassSurface interactive className="flex h-full flex-col rounded-card">
        <PostCover
          src={post.cover}
          className={compact ? "aspect-[16/9]" : "aspect-[16/8]"}
        />

        <div className={`flex flex-1 flex-col gap-3 ${compact ? "p-4" : "p-5"}`}>
          {!compact && <TagPill tag={post.tag} />}

          <Heading
            className={`line-clamp-2 leading-snug text-text ${compact ? "text-base" : "text-xl"}`}
          >
            {post.title[locale]}
          </Heading>
          {!compact && (
            <p className="line-clamp-2 text-sm text-text-secondary">
               {post.excerpt[locale]}
            </p>
)}

          <div className="mt-auto flex items-center gap-3 pt-3">
            {author.avatar && (
              <img
                src={author.avatar}
                alt={compact ? author.name[locale] : ""}
                className="size-9 shrink-0 rounded-full border border-border object-cover object-[center_20%]"
              />
            )}
            <div className="min-w-0 flex-1">
              {!compact && (
                <>
                  <p className="truncate text-sm font-medium text-text">
                    {author.name[locale]}
                  </p>
                  <p className="truncate text-meta text-text-secondary">
                    {author.role[locale]}
                  </p>
                </>
              )}
            </div>
            <time
              dateTime={post.publishedAt}
              className="shrink-0 border-s border-border ps-3 text-meta text-text-secondary"
            >
              {formatDate(post.publishedAt, locale)}
            </time>
            <span
              aria-hidden="true"
              className="inline-block shrink-0 text-base leading-none text-text-secondary transition-transform group-hover:-translate-y-0.5 rtl:-scale-x-100"
            >
              ↗
            </span>
          </div>
        </div>
      </GlassSurface>
    </Link>
  );
}
