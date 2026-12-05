export type Locale = "en" | "fa";
export type Localized<T> = Record<Locale, T>;
export type TagKey =
  | "decision"
  | "bugfix"
  | "teamwork"
  | "design"
  | "technology_web_development";

export type Author = {
  slug: string;
  name: Localized<string>;
  role: Localized<string>;
  avatar: string;
};

export type PostSection = {
  heading: string;
  paragraphs: string[];
};

export type Post = {
  slug: string;
  author: Author;
  publishedAt: string;
  tag: TagKey;
  cover: string;
  title: Localized<string>;
  seoTitle: Localized<string>;
  excerpt: Localized<string>;
  metaDescription: Localized<string>;
  readingMinutes: number | null;
  intro: Localized<string[]>;
  sections: Localized<PostSection[]>;
};
