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
  name?: string | null;
  role?: string | null;
  avatar?: { url?: string | null } | null;
};

type HygraphPost = {
  slug?: string | null;
  title?: string | null;
  seoTitle?: string | null;
  excerpt?: string | null;
  metaDescription?: string | null;
  readingMinutes?: number | null;
  body?: { raw?: RichTextNode | null } | null;
  cover?: { url?: string | null } | null;
  published_date?: string | null;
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
  english: HygraphPost["body"],
  persian: HygraphPost["body"],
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

function normalizePost(english: HygraphPost | undefined, persian: HygraphPost | undefined): Post | null {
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
  const metaDescription = localized(english?.metaDescription, persian?.metaDescription);

  return {
    slug,
    author,
    publishedAt: english?.published_date || persian?.published_date || new Date(0).toISOString(),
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
    readingMinutes: typeof english?.readingMinutes === "number" && english.readingMinutes > 0
      ? english.readingMinutes
      : typeof persian?.readingMinutes === "number" && persian.readingMinutes > 0
        ? persian.readingMinutes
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
    const configuredToken = env?.HYGRAPH_POSTS_TOKEN?.trim();
    const token = configuredToken?.replace(/^Bearer\s+/i, "");
    const endpoint = env?.HYGRAPH_ENDPOINT?.trim() || fallbackEndpoint;

    if (!token) {
      console.error("Blog API is missing HYGRAPH_POSTS_TOKEN.");
      return json({ error: "Blog content is not configured." }, 503);
    }

    const query = `
      query BlogPosts {
        posts(stage: PUBLISHED, first: 100, orderBy: published_date_DESC) {
          slug
          title
          seoTitle
          excerpt
          metaDescription
          readingMinutes
          body { raw }
          cover { url }
          published_date
          tag
          author {
            slug
            name
            role
            avatar { url }
          }
        }
      }
    `;

    try {
      const loadLocale = async (locale: "en" | "fa_IR") => {
        const response = await fetch(endpoint, {
          method: "POST",
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
            "gcms-locales": locale,
          },
          body: JSON.stringify({ query }),
        });
        const bodyText = await response.text();

        try {
          return {
            status: response.status,
            bodyText,
            result: JSON.parse(bodyText) as GraphQLResponse,
          };
        } catch {
          return { status: response.status, bodyText };
        }
      };

      const [englishResult, persianResult] = await Promise.all([
        loadLocale("en"),
        loadLocale("fa_IR"),
      ]);
      const localeResults = [englishResult, persianResult];
      const failures = localeResults.filter(
        ({ status, result }) =>
          status < 200 || status >= 300 || !result?.data?.posts || Boolean(result.errors?.length),
      );

      if (failures.length > 0) {
        console.error("Hygraph blog query failed.", {
          responses: failures.map(({ status, bodyText, result }) => ({
            status,
            response: bodyText.slice(0, 2000),
            errors: result?.errors?.map(({ message, extensions }) => ({
              message,
              code: extensions?.code,
            })),
          })),
        });
        return json({ error: "Blog content could not be loaded." }, 502);
      }

      const englishPosts = englishResult.result?.data?.posts ?? [];
      const persianPosts = persianResult.result?.data?.posts ?? [];
      const englishBySlug = new Map(
        englishPosts.filter((post) => post.slug).map((post) => [post.slug!, post]),
      );
      const persianBySlug = new Map(
        persianPosts.filter((post) => post.slug).map((post) => [post.slug!, post]),
      );
      const slugs = new Set([...englishBySlug.keys(), ...persianBySlug.keys()]);
      const posts = [...slugs]
        .map((slug) => normalizePost(englishBySlug.get(slug), persianBySlug.get(slug)))
        .filter((post): post is Post => post !== null);

      return json({ posts }, 200);
    } catch (error) {
      console.error("Blog API could not reach Hygraph.", error);
      return json({ error: "Blog content could not be loaded." }, 502);
    }
  },
};
