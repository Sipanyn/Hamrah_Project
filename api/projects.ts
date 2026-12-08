import type { Project } from "../src/data/project-types.js";
import { fetchLocale } from "./_lib/fetch-locale.js";
import { getHygraphConfig } from "./_lib/hygraph-config.js";
import { loadSnapshot } from "./_lib/snapshot.js";
import { normalizeProject, type GraphQLResponse, type HygraphProject } from "./_lib/projects-normalize.js";

const json = (body: Record<string, unknown>, status: number) => Response.json(body, { status });

export default {
  async fetch(request: Request): Promise<Response> {
    if (request.method !== "GET") return json({ error: "Method not allowed." }, 405);
    const { endpoint, postsToken: token } = getHygraphConfig();
    const query = `query Projects { projects(stage: PUBLISHED, first: 100, orderBy: sortOrder_ASC) { slug title mission category cover { url } sortOrder headline tagline tech challenge solution features demoUrl githubUrl authors { slug } } }`;
    try {
      const [en, fa] = await Promise.all([
        fetchLocale<GraphQLResponse>(endpoint, token, "en", query),
        fetchLocale<GraphQLResponse>(endpoint, token, "fa_IR", query),
      ]);
      const failures = [en, fa].filter(({ status, result }) => status < 200 || status >= 300 || !result?.data?.projects || Boolean(result.errors?.length));
      if (failures.length) {
        const snapshot = loadSnapshot("projects");
        if (snapshot) {
          console.warn("Hygraph unreachable; serving cached projects snapshot.", failures.map(({ status }) => ({ status })));
          return json(snapshot, 200);
        }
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
