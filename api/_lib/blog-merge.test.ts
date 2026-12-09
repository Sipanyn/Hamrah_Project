import { describe, expect, it } from "vitest";
import type { HygraphPost, RichTextNode } from "./blog-types";
import { mergePosts } from "./blog-merge";

function rich(children: RichTextNode[]): { raw: RichTextNode } {
  return { raw: { children } };
}

function makePost(overrides: Partial<HygraphPost> & { slug: string }): HygraphPost {
  return {
    title: overrides.title ?? overrides.slug,
    seoTitle: null,
    excerpt: null,
    metaDescription: null,
    readingMinutes: null,
    body: rich([{ type: "paragraph", text: `Body of ${overrides.slug}` }]),
    cover: null,
    published_date: "2026-12-05T00:00:00+00:00",
    tag: "DECISION",
    author: {
      slug: "sipan-younan",
      name: "Sipan Younan",
      role: "Frontend Developer",
      avatar: { url: "https://example.com/avatar.png" },
    },
    ...overrides,
  } as HygraphPost;
}

describe("mergePosts", () => {
  it("merges English and Persian versions of the same slug", () => {
    const en = [makePost({ slug: "ci", title: "CI pipeline" })];
    const fa = [makePost({ slug: "ci", title: "خط لوله CI" })];
    const merged = mergePosts(en, fa);
    expect(merged).toHaveLength(1);
    expect(merged[0]?.title).toEqual({ en: "CI pipeline", fa: "خط لوله CI" });
  });

  it("keeps posts that exist in only one locale", () => {
    const merged = mergePosts([makePost({ slug: "en-only" })], [makePost({ slug: "fa-only" })]);
    expect(merged.map((post) => post.slug).sort()).toEqual(["en-only", "fa-only"]);
  });

  it("falls back to the other locale for empty text fields", () => {
    const en = [makePost({ slug: "mixed", title: "Only English exists" })];
    const fa = [makePost({ slug: "mixed", title: "  " })];
    const merged = mergePosts(en, fa);
    expect(merged[0]?.title.fa).toBe("Only English exists");
  });

  it("normalizes tags to the known TagKey set", () => {
    const merged = mergePosts([makePost({ slug: "a", tag: "TECHNOLOGY AND WEB DEVELOPMENT" })], []);
    expect(merged[0]?.tag).toBe("technology_web_development");
    const unknown = mergePosts([makePost({ slug: "b", tag: "SOMETHING ELSE" })], []);
    expect(unknown[0]?.tag).toBe("design");
  });

  it("drops posts without a slug and fills author fields with fallbacks", () => {
    const merged = mergePosts(
      [makePost({ slug: "with-author" })],
      [{ slug: "", title: "no slug" } as unknown as HygraphPost],
    );
    expect(merged).toHaveLength(1);
    expect(merged[0]?.author.slug).toBe("sipan-younan");
  });

  it("splits rich text into intro and sections", () => {
    const post = makePost({
      slug: "structured",
      body: rich([
        { type: "paragraph", text: "Intro paragraph." },
        { type: "heading2", text: "Section heading" },
        { type: "paragraph", text: "Section body." },
      ]),
    });
    const merged = mergePosts([post], []);
    expect(merged[0]?.intro.en).toEqual(["Intro paragraph."]);
    expect(merged[0]?.sections.en[0]?.heading).toBe("Section heading");
    expect(merged[0]?.sections.en[0]?.paragraphs).toEqual(["Section body."]);
  });
});
