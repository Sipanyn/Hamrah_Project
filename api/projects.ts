import type { Project } from "../src/data/project-types";
import { fetchLocale } from "./_lib/fetch-locale";
import { normalizeProject, type GraphQLResponse, type HygraphProject } from "./_lib/projects-normalize";

const fallbackEndpoint = "https://ap-south-1.cdn.hygraph.com/content/cmwrwkw8l1m4z06wdyzhoz7uj/master";
const json = (body: Record<string, unknown>, status: number) => Response.json(body, { status });

export default {
  async fetch(request: Request): Promise<Response> {
    if (request.method !== "GET") return json({ error: "Method not allowed." }, 405);
    const env = (globalThis as typeof globalThis & { process?: { env?: Record<string, string | undefined> } }).process?.env;
    const token = env?.HYGRAPH_POSTS_TOKEN?.trim().replace(/^Bearer\s+/i, "") || null;
    const endpoint = env?.HYGRAPH_ENDPOINT?.trim() || fallbackEndpoint;
    if (!token) console.warn("HYGRAPH_POSTS_TOKEN is not set; the projects model must be publicly readable.");
    const query = `query Projects { projects(stage: PUBLISHED, first: 100, orderBy: sortOrder_ASC) { slug title mission category cover { url } sortOrder headline tagline tech challenge solution features demoUrl githubUrl authors { slug } } }`;
    try {
      const [en, fa] = await Promise.all([
        fetchLocale<GraphQLResponse>(endpoint, token, "en", query),
        fetchLocale<GraphQLResponse>(endpoint, token, "fa_IR", query),
      ]);
      const failures = [en, fa].filter(({ status, result }) => status < 200 || status >= 300 || !result?.data?.projects || Boolean(result.errors?.length));
      if (failures.length) {
        console.error("Hygraph projects query failed.", failures.map(({ status, bodyText }) => ({ status, response: bodyText.slice(0, 2000) })));
        const permissionDenied = failures.some(({ status, bodyText }) => status === 403 || bodyText.includes("not allowed"));
        if (permissionDenied) {
          return json({ error: "The projects model is not readable: enable public read for projects in Hygraph (Settings -> API Access) or set HYGRAPH_POSTS_TOKEN." }, 503);
        }
        return json({ error: "Project content could not be loaded." }, 502);
      }
      const enItems = en.result?.data?.projects ?? [];
      const faItems = fa.result?.data?.projects ?? [];
      const index = (items: HygraphProject[]) => new Map(items.filter((item) => item.slug).map((item) => [item.slug!, item]));
      const enMap = index(enItems); const faMap = index(faItems);
      const slugs = new Set([...enMap.keys(), ...faMap.keys()]);
      const projects = [...slugs].map((slug) => normalizeProject(enMap.get(slug), faMap.get(slug))).filter((item): item is Project => Boolean(item)).sort((a, b) => a.sortOrder - b.sortOrder);
      return json({ projects }, 200);
    } catch (error) {
      console.error("Projects API could not reach Hygraph.", error);
      return json({ error: "Project content could not be loaded." }, 502);
    }
  },
};
