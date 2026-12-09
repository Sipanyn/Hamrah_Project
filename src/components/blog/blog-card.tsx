import { Link } from "react-router";
import type { CSSProperties } from "react";
import GlassSurface from "@/components/surface/glass-surface";
import PostCover from "./post-cover";
import TagPill from "./tag-pill";
import BlogCardMeta from "./blog-card-meta";
import { usePreferences } from "@/preferences/use-preferences";
import type { Post } from "@/data/posts";

type BlogCardProps = { post: Post; variant?: "default" | "compact"; className?: string; style?: CSSProperties | undefined };

export default function BlogCard({ post, variant = "default", className = "", style }: BlogCardProps) {
  const { locale } = usePreferences();
  const compact = variant === "compact";
  const Heading = compact ? "h3" : "h2";
  return <Link to={`/blog/${post.slug}`} style={style}
    className={`group block h-full rounded-card text-text no-underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-nova-orange focus-visible:outline-offset-4 ${className}`}>
    <GlassSurface interactive className="flex h-full flex-col rounded-card">
      <PostCover src={post.cover} className={compact ? "aspect-[16/9]" : "aspect-[16/8]"} />
      <div className={`flex flex-1 flex-col gap-3 ${compact ? "p-4" : "p-5"}`}>
        {!compact && <TagPill tag={post.tag} />}
        <Heading className={`line-clamp-2 leading-snug text-text ${compact ? "text-base" : "text-xl"}`}>
          {post.title[locale]}
        </Heading>
        {!compact && <p className="line-clamp-2 text-sm text-text-secondary">{post.excerpt[locale]}</p>}
        <BlogCardMeta post={post} compact={compact} locale={locale} />
      </div>
    </GlassSurface>
  </Link>;
}
