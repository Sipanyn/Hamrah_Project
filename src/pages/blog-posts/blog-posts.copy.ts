import { tagLabels, type Post } from "@/data/posts";

export const copy = {
  en: {
    eyebrow: "SPACE JOURNAL", title: "Ideas. Insights. Fresh perspectives.",
    placeholder: "Search posts...", searchLabel: "Search posts",
    count: (n: number) => `${n} ${n === 1 ? "post" : "posts"}`,
    emptyTitle: "No posts found.", emptyText: "Try a different word, or clear the search.",
    clear: "Clear search", loading: "Loading journal...",
    error: "The journal could not be loaded. Please try again later.",
  },
  fa: {
    eyebrow: "ژورنال فضایی", title: "ایده‌ها. بینش‌ها. دیدگاه‌های تازه.",
    placeholder: "جستجو در یادداشت‌ها...", searchLabel: "جستجو در یادداشت‌ها",
    count: (n: number) => `${n.toLocaleString("fa-IR")} یادداشت`,
    emptyTitle: "یادداشتی پیدا نشد.", emptyText: "کلمه‌ی دیگری امتحان کن یا جستجو را پاک کن.",
    clear: "پاک کردن جستجو", loading: "در حال بارگذاری یادداشت‌ها...",
    error: "بارگذاری یادداشت‌ها ممکن نشد. لطفاً بعداً دوباره تلاش کن.",
  },
} as const;

export const getPostSearchText = (post: Post) => [
  post.title.en, post.title.fa, post.excerpt.en, post.excerpt.fa,
  tagLabels[post.tag].en, tagLabels[post.tag].fa,
  post.author.name.en, post.author.name.fa,
].join(" ");
