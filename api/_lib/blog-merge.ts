
import type {
  Author,
  Localized,
  Post,
  PostSection,
  TagKey,
} from "../../src/data/blog-types.js";

import type { HygraphPost, RichTextNode } from "./blog-types.js";

function localized(
  en: string | null | undefined,
  fa: string | null | undefined,
): Localized<string> {
  return {
    en: en?.trim() || fa?.trim() || "",
    fa: fa?.trim() || en?.trim() || "",
  };
}

function richTextToString(node: RichTextNode | undefined): string {
  if (!node) return "";

  return [
    node.text ?? "",
    ...(node.children ?? []).map((child) => richTextToString(child)),
  ]
    .join("")
    .trim();
}

function richTextToContent(
  raw: RichTextNode | null | undefined,
): {
  intro: string[];
  sections: PostSection[];
} {
  const intro: string[] = [];
  const sections: PostSection[] = [];

  for (const node of raw?.children ?? []) {
    const content = richTextToString(node);

    if (!content) continue;

    if (node.type?.startsWith("heading")) {
      sections.push({
        heading: content,
        paragraphs: [],
      });
    } else if (sections.length > 0) {
      sections[sections.length - 1]?.paragraphs.push(content);
    } else {
      intro.push(content);
    }
  }

  return { intro, sections };
}

function localizedContent(
  english: HygraphPost["body"],
  persian: HygraphPost["body"],
): {
  intro: Localized<string[]>;
  sections: Localized<PostSection[]>;
} {
  const en = richTextToContent(english?.raw);
  const fa = richTextToContent(persian?.raw);

  return {
    intro: {
      en: en.intro.length ? en.intro : fa.intro,
      fa: fa.intro.length ? fa.intro : en.intro,
    },
    sections: {
      en: en.sections.length ? en.sections : fa.sections,
      fa: fa.sections.length ? fa.sections : en.sections,
    },
  };
}

function normalizeTag(tag: string | null | undefined): TagKey {
  const value = tag
    ?.toUpperCase()
    .replace(/[^A-Z0-9]+/g, "_")
    .replace(/^_|_$/g, "");

  if (
    value === "DECISION" ||
    value === "BUGFIX" ||
    value === "TEAMWORK" ||
    value === "DESIGN"
  ) {
    return value.toLowerCase() as TagKey;
  }

  if (
    value === "TECHNOLOGY_WEB_DEVELOPMENT" ||
    value === "TECHNOLOGY_AND_WEB_DEVELOPMENT"
  ) {
    return "technology_web_development";
  }

  return "design";
}

function normalizePost(
  english: HygraphPost | undefined,
  persian: HygraphPost | undefined,
): Post | null {
  const slug = english?.slug?.trim() || persian?.slug?.trim();

  if (!slug) return null;

  const content = localizedContent(english?.body, persian?.body);

  const authorEn = english?.author || persian?.author;
  const authorFa = persian?.author || english?.author;

  const author: Author = {
    slug: authorEn?.slug?.trim() || authorFa?.slug?.trim() || "nova-team",
    name: localized(authorEn?.name, authorFa?.name),
    role: localized(authorEn?.role, authorFa?.role),
    avatar: authorEn?.avatar?.url || authorFa?.avatar?.url || "",
  };

  const title = localized(english?.title, persian?.title);
  const seoTitle = localized(english?.seoTitle, persian?.seoTitle);
  const excerpt = localized(english?.excerpt, persian?.excerpt);
  const metaDescription = localized(
    english?.metaDescription,
    persian?.metaDescription,
  );

  return {
    slug,
    author,
    publishedAt:
      english?.published_date ||
      persian?.published_date ||
      new Date(0).toISOString(),
    tag: normalizeTag(english?.tag || persian?.tag),
    cover: english?.cover?.url || persian?.cover?.url || "",
    title,
    seoTitle: {
      en: seoTitle.en || title.en,
      fa: seoTitle.fa || title.fa,
    },
    excerpt,
    metaDescription: {
      en: metaDescription.en || excerpt.en,
      fa: metaDescription.fa || excerpt.fa,
    },
    readingMinutes:
      typeof english?.readingMinutes === "number" &&
      english.readingMinutes > 0
        ? english.readingMinutes
        : typeof persian?.readingMinutes === "number" &&
            persian.readingMinutes > 0
          ? persian.readingMinutes
          : null,
    intro: content.intro,
    sections: content.sections,
  };
}

export function mergePosts(
  english: HygraphPost[],
  persian: HygraphPost[],
): Post[] {
  const index = (items: HygraphPost[]) =>
    new Map(
      items
        .filter((post) => post.slug)
        .map((post) => [post.slug!, post]),
    );

  const enMap = index(english);
  const faMap = index(persian);

  const slugs = new Set([...enMap.keys(), ...faMap.keys()]);

  return [...slugs]
    .map((slug) => normalizePost(enMap.get(slug), faMap.get(slug)))
    .filter((post): post is Post => post !== null);
}
