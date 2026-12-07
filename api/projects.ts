import type { Localized } from "../src/data/blog-types";
import type { Project } from "../src/data/project-types";

const fallbackEndpoint = "https://ap-south-1.cdn.hygraph.com/content/cmwrwkw8l1m4z06wdyzhoz7uj/master";
type HygraphProject = {
  slug?: string | null;
  title?: string | null;
  mission?: string | null;
  category?: string | null;
  cover?: { url?: string | null } | null;
  sortOrder?: number | null;
  headline?: string | null;
  tagline?: string | null;
  tech?: string | null;
  challenge?: string | null;
  solution?: string | null;
  features?: string | null;
  demoUrl?: string | null;
  githubUrl?: string | null;
  authors?: Array<{ slug?: string | null }> | null;
};
type GraphQLResponse = { data?: { projects?: HygraphProject[] | null }; errors?: Array<{ message?: string }> };

function json(body: Record<string, unknown>, status: number): Response {
  return Response.json(body, { status });
}
function localized(en?: string | null, fa?: string | null): Localized<string> {
  return { en: en?.trim() || fa?.trim() || "", fa: fa?.trim() || en?.trim() || "" };
}
function lines(text?: string | null): string[] {
  return text?.split(/\r?\n/).map((part) => part.trim()).filter(Boolean) ?? [];
}
function memberSlug(value?: string | null): string {
  return value?.trim().replace(/^\/?team\//i, "").replace(/^\//, "") ?? "";
}
function localizedLines(en?: string | null, fa?: string | null): Localized<string[]> {
  const english = lines(en);
  const persian = lines(fa);
  return { en: english.length ? english : persian, fa: persian.length ? persian : english };
}
function normalize(en: HygraphProject | undefined, fa: HygraphProject | undefined): Project | null {
  const slug = en?.slug?.trim() || fa?.slug?.trim();
  if (!slug) return null;
  const authors = (en?.authors?.length ? en.authors : fa?.authors ?? [])
    .map((author) => memberSlug(author.slug)).filter(Boolean);
  return {
    slug,
    title: localized(en?.title, fa?.title),
    mission: localized(en?.mission, fa?.mission),
    category: localized(en?.category, fa?.category),
    cover: en?.cover?.url || fa?.cover?.url || "",
    sortOrder: en?.sortOrder ?? fa?.sortOrder ?? 0,
    headline: localized(en?.headline, fa?.headline),
    tagline: localized(en?.tagline, fa?.tagline),
    tech: lines(en?.tech || fa?.tech),
    challenge: localized(en?.challenge, fa?.challenge),
    solution: localized(en?.solution, fa?.solution),
    features: localizedLines(en?.features, fa?.features),
    demoUrl: en?.demoUrl?.trim() || fa?.demoUrl?.trim() || "",
    githubUrl: en?.githubUrl?.trim() || fa?.githubUrl?.trim() || "",
    authors,
  };
}

export default {
  async fetch(request: Request): Promise<Response> {
    if (request.method !== "GET") return json({ error: "Method not allowed." }, 405);
    const env = (globalThis as typeof globalThis & { process?: { env?: Record<string, string | undefined> } }).process?.env;
    const token = env?.HYGRAPH_POSTS_TOKEN?.trim().replace(/^Bearer\s+/i, "");
    const endpoint = env?.HYGRAPH_ENDPOINT?.trim() || fallbackEndpoint;
    if (!token) {
      console.error("Projects API is missing HYGRAPH_POSTS_TOKEN.");
      return json({ error: "Project content is not configured." }, 503);
    }
    const query = `query Projects { projects(stage: PUBLISHED, first: 100, orderBy: sortOrder_ASC) { slug title mission category cover { url } sortOrder headline tagline tech challenge solution features demoUrl githubUrl authors { slug } } }`;
    try {
      const loadLocale = async (locale: "en" | "fa_IR") => {
        const response = await fetch(endpoint, { method: "POST", headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json", "gcms-locales": locale }, body: JSON.stringify({ query }) });
        const bodyText = await response.text();
        try { return { status: response.status, bodyText, result: JSON.parse(bodyText) as GraphQLResponse }; }
        catch { return { status: response.status, bodyText }; }
      };
      const [en, fa] = await Promise.all([loadLocale("en"), loadLocale("fa_IR")]);
      const failures = [en, fa].filter(({ status, result }) => status < 200 || status >= 300 || !result?.data?.projects || Boolean(result.errors?.length));
      if (failures.length) {
        console.error("Hygraph projects query failed.", failures.map(({ status, bodyText }) => ({ status, response: bodyText.slice(0, 2000) })));
        return json({ error: "Project content could not be loaded." }, 502);
      }
      const enItems = en.result?.data?.projects ?? [];
      const faItems = fa.result?.data?.projects ?? [];
      const index = (items: HygraphProject[]) => new Map(items.filter((item) => item.slug).map((item) => [item.slug!, item]));
      const enMap = index(enItems); const faMap = index(faItems);
      const slugs = new Set([...enMap.keys(), ...faMap.keys()]);
      const projects = [...slugs].map((slug) => normalize(enMap.get(slug), faMap.get(slug))).filter((item): item is Project => Boolean(item)).sort((a, b) => a.sortOrder - b.sortOrder);
      return json({ projects }, 200);
    } catch (error) {
      console.error("Projects API could not reach Hygraph.", error);
      return json({ error: "Project content could not be loaded." }, 502);
    }
  },
};
