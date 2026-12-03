import { Link } from "react-router";
import PostCover from "./post-cover";
import { usePreferences } from "../../preferences/preferences-context";
import type { Post } from "../../data/posts";

type RelatedPostItemProps = {
  post: Post;
};

/** سطر کوچک پست مرتبط: تصویر مربعی + عنوان. برای ستون کناری صفحه‌ی مقاله. */
export default function RelatedPostItem({ post }: RelatedPostItemProps) {
  const { locale } = usePreferences();

  return (
    <Link
      to={`/blog/${post.slug}`}
      className="group flex items-center gap-4 rounded-card text-text no-underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-nova-orange focus-visible:outline-offset-4"
    >
      <PostCover
        src={post.cover}
        className="size-20 shrink-0 rounded-xl border border-border sm:size-24"
      />
      <span className="line-clamp-3 min-w-0 text-sm leading-snug transition-colors group-hover:text-nova-orange sm:text-base">
        {post.title[locale]}
      </span>
    </Link>
  );
}
