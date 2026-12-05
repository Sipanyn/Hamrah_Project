import type { Locale } from "./blog-types";
import type { Author, Localized, Post, TagKey } from "./blog-types";
import aliAvatar from "../assets/team/ali-ahmadi.png";
import saraAvatar from "../assets/team/sara-hosseini.png";
import rezaAvatar from "../assets/team/reza-karimi.png";
import shayanAvatar from "../assets/team/shayan-mohammadi.png";

export type { Author, Localized, Post, PostSection, TagKey } from "./blog-types";
export type AuthorSlug =
  | "ali-ahmadi"
  | "sara-hosseini"
  | "reza-karimi"
  | "shayan-mohammadi";

/** Local team directory used by project contributor avatars. Blog authors come from Hygraph. */
export const authors: Record<AuthorSlug, Author> = {
  "ali-ahmadi": {
    slug: "ali-ahmadi",
    name: { en: "Elaheh Ghelichi", fa: "الهه قلیچی" },
    role: { en: "UI/UX Designer", fa: "طراح UI/UX" },
    avatar: aliAvatar,
  },
  "sara-hosseini": {
    slug: "sara-hosseini",
    name: { en: "Sipan Younan", fa: "سیپان یونان" },
    role: { en: "Frontend Developer", fa: "توسعه‌دهنده فرانت‌اند" },
    avatar: saraAvatar,
  },
  "reza-karimi": {
    slug: "reza-karimi",
    name: { en: "Yasamin Elmi", fa: "یاسمین علمی" },
    role: { en: "Product Manager", fa: "مدیر محصول" },
    avatar: rezaAvatar,
  },
  "shayan-mohammadi": {
    slug: "shayan-mohammadi",
    name: { en: "Zahra Golabi", fa: "زهرا گلابی" },
    role: { en: "Backend Developer", fa: "توسعه‌دهنده بک‌اند" },
    avatar: shayanAvatar,
  },
};

export const tagLabels: Record<TagKey, Localized<string>> = {
  decision: { en: "Technical decision", fa: "تصمیم فنی" },
  bugfix: { en: "Bug fix", fa: "حل باگ" },
  teamwork: { en: "Team", fa: "تجربه تیمی" },
  design: { en: "Design", fa: "طراحی" },
  technology_web_development: {
    en: "Technology & Web Development",
    fa: "تکنولوژی و توسعه وب",
  },
};

export function getPost(posts: Post[], slug: string | undefined): Post | undefined {
  return posts.find((post) => post.slug === slug);
}

/** Newest first. Pass `limit` to take only the latest N. */
export function getLatestPosts(posts: Post[], limit?: number): Post[] {
  const sorted = [...posts].sort(
    (a, b) => Date.parse(b.publishedAt) - Date.parse(a.publishedAt),
  );
  return limit === undefined ? sorted : sorted.slice(0, limit);
}

export function getRelatedPosts(posts: Post[], slug: string, limit = 3): Post[] {
  return getLatestPosts(posts)
    .filter((post) => post.slug !== slug)
    .slice(0, limit);
}

export function formatDate(iso: string, locale: Locale): string {
  const tag = locale === "fa" ? "fa-IR-u-ca-persian" : "en-US";
  return new Intl.DateTimeFormat(tag, {
    year: "numeric",
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  }).format(new Date(iso));
}

export function getReadingMinutes(post: Post, locale: Locale): number {
  if (post.readingMinutes && post.readingMinutes > 0) return post.readingMinutes;

  const text = [
    ...post.intro[locale],
    ...post.sections[locale].flatMap((section) => [
      section.heading,
      ...section.paragraphs,
    ]),
  ].join(" ");
  const words = text.split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 200));
}
