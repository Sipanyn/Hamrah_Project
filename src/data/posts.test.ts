import { describe, expect, it } from "vitest";
import type { Post } from "./blog-types";
import { formatDate, getLatestPosts, getPost, getReadingMinutes, getRelatedPosts } from "./posts";

function makePost(slug: string, publishedAt: string, words = 10): Post {
  const words_fa = Array.from({ length: words }, (_, index) => `کلمه${index}`);
  const words_en = Array.from({ length: words }, (_, index) => `word${index}`);
  return {
    slug,
    author: { slug: "sipan-younan", name: { en: "Sipan", fa: "سیپان" }, role: { en: "Dev", fa: "دِو" }, avatar: "" },
    publishedAt,
    tag: "decision",
    cover: "",
    title: { en: slug, fa: slug },
    seoTitle: { en: slug, fa: slug },
    excerpt: { en: "excerpt", fa: "خلاصه" },
    metaDescription: { en: "meta", fa: "متا" },
    readingMinutes: null,
    intro: { en: words_en, fa: words_fa },
    sections: {
      en: [{ heading: "H", paragraphs: words_en }],
      fa: [{ heading: "عنوان", paragraphs: words_fa }],
    },
  };
}

const posts = [
  makePost("old", "2026-11-01T00:00:00+00:00"),
  makePost("new", "2026-12-07T00:00:00+00:00"),
  makePost("mid", "2026-12-01T00:00:00+00:00"),
];

describe("getPost", () => {
  it("finds a post by slug and returns undefined for unknown slugs", () => {
    expect(getPost(posts, "mid")?.slug).toBe("mid");
    expect(getPost(posts, "missing")).toBeUndefined();
    expect(getPost(posts, undefined)).toBeUndefined();
  });
});

describe("getLatestPosts", () => {
  it("sorts newest first and honours the limit", () => {
    expect(getLatestPosts(posts).map((post) => post.slug)).toEqual(["new", "mid", "old"]);
    expect(getLatestPosts(posts, 2).map((post) => post.slug)).toEqual(["new", "mid"]);
  });
});

describe("getRelatedPosts", () => {
  it("excludes the current post and limits the count", () => {
    expect(getRelatedPosts(posts, "new", 1).map((post) => post.slug)).toEqual(["mid"]);
    expect(getRelatedPosts(posts, "old", 5).map((post) => post.slug)).toEqual(["new", "mid"]);
  });
});

describe("formatDate", () => {
  it("formats an ISO date in Gregorian for en and Persian calendar for fa", () => {
    expect(formatDate("2026-12-07T00:00:00+00:00", "en")).toMatch(/Dec.*2026/);
    expect(formatDate("2026-12-07T00:00:00+00:00", "fa")).toMatch(/۱۴۰۵/);
  });
});

describe("getReadingMinutes", () => {
  it("prefers the explicit readingMinutes value", () => {
    const post = { ...makePost("x", "2026-12-01T00:00:00+00:00"), readingMinutes: 7 };
    expect(getReadingMinutes(post, "en")).toBe(7);
  });

  it("computes minutes from the word count when missing", () => {
    const post = makePost("long", "2026-12-01T00:00:00+00:00", 400);
    expect(getReadingMinutes(post, "en")).toBe(4);
    const short = makePost("short", "2026-12-01T00:00:00+00:00", 5);
    expect(getReadingMinutes(short, "en")).toBe(1);
  });
});
