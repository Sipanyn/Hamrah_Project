import { formatDate, type Post } from "@/data/posts";
import type { Locale } from "@/data/blog-types";

type Props = { post: Post; compact: boolean; locale: Locale };

export default function BlogCardMeta({ post, compact, locale }: Props) {
  const author = post.author;
  return <div className="mt-auto flex items-center gap-3 pt-3">
    {author.avatar && <img src={author.avatar} alt={compact ? author.name[locale] : ""}
      className="size-9 shrink-0 rounded-full border border-border object-cover object-[center_20%]" />}
    <div className="min-w-0 flex-1">
      {!compact && <>
        <p className="truncate text-sm font-medium text-text">{author.name[locale]}</p>
        <p className="truncate text-meta text-text-secondary">{author.role[locale]}</p>
      </>}
    </div>
    <time dateTime={post.publishedAt}
      className="shrink-0 border-s border-border ps-3 text-meta text-text-secondary">
      {formatDate(post.publishedAt, locale)}
    </time>
    <span aria-hidden="true" className="inline-block shrink-0 text-base leading-none text-text-secondary transition-transform group-hover:-translate-y-0.5 rtl:-scale-x-100">↗</span>
  </div>;
}
