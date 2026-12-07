import type { Locale } from "./blog-types";
import type { Localized, Post, TagKey } from "./blog-types";

export type { Author, Localized, Post, PostSection, TagKey } from "./blog-types";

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
