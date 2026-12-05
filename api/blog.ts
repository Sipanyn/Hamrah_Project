import type { Author, Localized, Post, PostSection, TagKey } from "../src/data/blog-types";

const fallbackEndpoint =
  "https://ap-south-1.cdn.hygraph.com/content/cmwrwkw8l1m4z06wdyzhoz7uj/master";

type RichTextNode = {
  type?: string;
  text?: string;
  children?: RichTextNode[];
};

type HygraphAuthor = {
  slug?: string | null;
  nameEn?: string | null;
  nameFa?: string | null;
  roleEn?: string | null;
  roleFa?: string | null;
  avatar?: { url?: string | null } | null;
};

type HygraphPost = {
  slug?: string | null;
  titleEn?: string | null;
  titleFa?: string | null;
  seoTitleEn?: string | null;
  seoTitleFa?: string | null;
  excerptEn?: string | null;
  excerptFa?: string | null;
  metaDescriptionEn?: string | null;
  metaDescriptionFa?: string | null;
  readingMinutes?: number | null;
  bodyEn?: { raw?: RichTextNode | null } | null;
  bodyFa?: { raw?: RichTextNode | null } | null;
  cover?: { url?: string | null } | null;
  publishedEn?: string | null;
  publishedFa?: string | null;
  tag?: string | null;
  author?: HygraphAuthor | null;
};

type GraphQLResponse = {
  data?: { posts?: HygraphPost[] | null };
  errors?: Array<{ message?: string; extensions?: { code?: string } }>;
};

function json(body: Record<string, unknown>, status: number): Response {
  return Response.json(body, { status });
}

function localized(en: string | null | undefined, fa: string | null | undefined): Localized<string> {
  const english = en?.trim() || fa?.trim() || "";
  const persian = fa?.trim() || en?.trim() || "";
  return { en: english, fa: persian };
}

function richTextToString(node: RichTextNode | undefined): string {
  if (!node) return "";
  return [node.text ?? "", ...(node.children ?? []).map(richTextToString)]
    .join("")
    .trim();
}

function richTextToContent(raw: RichTextNode | null | undefined): {
  intro: string[];
  sections: PostSection[];
} {
  const intro: string[] = [];
  const sections: PostSection[] = [];

  for (const node of raw?.children ?? []) {
    const text = richTextToString(node);
    if (!text) continue;

    if (node.type?.startsWith("heading")) {
      sections.push({ heading: text, paragraphs: [] });
    } else if (sections.length > 0) {
      sections[sections.length - 1]?.paragraphs.push(text);
    } else {
      intro.push(text);
    }
  }

  return { intro, sections };
}

function localizedContent(
  english: HygraphPost["bodyEn"],
  persian: HygraphPost["bodyFa"],
): { intro: Localized<string[]>; sections: Localized<PostSection[]> } {
  const en = richTextToContent(english?.raw);
  const fa = richTextToContent(persian?.raw);
  return {
    intro: { en: en.intro.length ? en.intro : fa.intro, fa: fa.intro.length ? fa.intro : en.intro },
    sections: {
      en: en.sections.length ? en.sections : fa.sections,
      fa: fa.sections.length ? fa.sections : en.sections,
    },
  };
}

function normalizeTag(tag: string | null | undefined): TagKey {
  const value = tag?.toUpperCase().replace(/[^A-Z0-9]+/g, "_").replace(/^_|_$/g, "");
  if (value === "DECISION" || value === "BUGFIX" || value === "TEAMWORK" || value === "DESIGN") {
    return value.toLowerCase() as TagKey;
  }
  if (value === "TECHNOLOGY_WEB_DEVELOPMENT" || value === "TECHNOLOGY_AND_WEB_DEVELOPMENT") {
    return "technology_web_development";
  }
  return "design";
}

function normalizePost(post: HygraphPost): Post | null {
  const slug = post.slug?.trim();
  if (!slug) return null;

  const content = localizedContent(post.bodyEn, post.bodyFa);
  const authorData = post.author;
  const author: Author = {
    slug: authorData?.slug?.trim() || "nova-team",
    name: localized(authorData?.nameEn, authorData?.nameFa),
    role: localized(authorData?.roleEn, authorData?.roleFa),
    avatar: authorData?.avatar?.url || "",
  };
  const title = localized(post.titleEn, post.titleFa);
  const seoTitle = localized(post.seoTitleEn, post.seoTitleFa);
  const excerpt = localized(post.excerptEn, post.excerptFa);
  const metaDescription = localized(post.metaDescriptionEn, post.metaDescriptionFa);

  return {
    slug,
    author,
    publishedAt: post.publishedEn || post.publishedFa || new Date(0).toISOString(),
    tag: normalizeTag(post.tag),
    cover: post.cover?.url || "",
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
    readingMinutes: typeof post.readingMinutes === "number" && post.readingMinutes > 0
      ? post.readingMinutes
      : null,
    intro: content.intro,
    sections: content.sections,
  };
}

export default {
  async fetch(request: Request): Promise<Response> {
    if (request.method !== "GET") {
      return json({ error: "Method not allowed." }, 405);
    }

    const env = (globalThis as typeof globalThis & {
      process?: { env?: Record<string, string | undefined> };
    }).process?.env;
    const configuredToken = env?.HYGRAPH_CONTENT_TOKEN?.trim();
    const token = configuredToken?.replace(/^Bearer\s+/i, "");
    const endpoint = env?.HYGRAPH_ENDPOINT?.trim() || fallbackEndpoint;

    if (!token) {
      console.error("Blog API is missing HYGRAPH_CONTENT_TOKEN.");
      return json({ error: "Blog content is not configured." }, 503);
    }

    const query = `
      query BlogPosts {
        posts(stage: PUBLISHED, first: 100, orderBy: published_date_DESC) {
          slug
          titleEn: title(locales: [en])
          titleFa: title(locales: [fa_IR])
          seoTitleEn: seoTitle(locales: [en])
          seoTitleFa: seoTitle(locales: [fa_IR])
          excerptEn: excerpt(locales: [en])
          excerptFa: excerpt(locales: [fa_IR])
          metaDescriptionEn: metaDescription(locales: [en])
          metaDescriptionFa: metaDescription(locales: [fa_IR])
          readingMinutes
          bodyEn: body(locales: [en]) { raw }
          bodyFa: body(locales: [fa_IR]) { raw }
          cover { url }
          publishedEn: published_date(locales: [en])
          publishedFa: published_date(locales: [fa_IR])
          tag
          author {
            slug
            nameEn: name(locales: [en])
            nameFa: name(locales: [fa_IR])
            roleEn: role(locales: [en])
            roleFa: role(locales: [fa_IR])
            avatar { url }
          }
        }
      }
    `;

    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ query }),
      });
      const bodyText = await response.text();

      let result: GraphQLResponse;
      try {
        result = JSON.parse(bodyText) as GraphQLResponse;
      } catch {
        console.error("Hygraph blog query returned a non-JSON response.", {
          status: response.status,
          response: bodyText.slice(0, 2000),
        });
        return json({ error: "Blog content could not be loaded." }, 502);
      }

      if (!response.ok || result.errors?.length || !result.data?.posts) {
        console.error("Hygraph blog query failed.", {
          status: response.status,
          errors: result.errors?.map(({ message, extensions }) => ({
            message,
            code: extensions?.code,
          })),
        });
        return json({ error: "Blog content could not be loaded." }, 502);
      }

      return json({ posts: result.data.posts.map(normalizePost).filter(Boolean) }, 200);
    } catch (error) {
      console.error("Blog API could not reach Hygraph.", error);
      return json({ error: "Blog content could not be loaded." }, 502);
    }
  },
};
