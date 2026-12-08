import { fetchLocale } from "./_lib/fetch-locale.js";
import { getHygraphConfig } from "./_lib/hygraph-config.js";
import { loadSnapshot } from "./_lib/snapshot.js";
import type { BlogGraphQLResponse } from "./_lib/blog-types.js";
import { blogQuery } from "./_lib/blog-query.js";
import { mergePosts } from "./_lib/blog-merge.js";

const json = (body: Record<string, unknown>, status: number) => Response.json(body, { status });

export default {
  async fetch(request: Request): Promise<Response> {
    if (request.method !== "GET") return json({ error: "Method not allowed." }, 405);
    const { endpoint, postsToken: token } = getHygraphConfig();

    try {
      const [en, fa] = await Promise.all([
        fetchLocale<BlogGraphQLResponse>(endpoint, token, "en", blogQuery),
        fetchLocale<BlogGraphQLResponse>(endpoint, token, "fa_IR", blogQuery),
      ]);
      const hasData = (r: typeof en) =>
        r.status >= 200 && r.status < 300 && !!r.result?.data?.posts;
      if (!hasData(en) && !hasData(fa)) {
        const snapshot = loadSnapshot("blog");
        if (snapshot) {
          console.warn("Hygraph unreachable; serving cached blog snapshot.");
          return json(snapshot, 200);
        }
        return json({ error: "Blog content could not be loaded." }, 502);
      }
      const partialErrors = [en, fa].flatMap(({ result }) => result?.errors ?? []);
      if (partialErrors.length) {
        console.warn("Blog query returned partial data; missing permissions for some fields.", partialErrors);
      }
      const posts = mergePosts(en.result?.data?.posts ?? [], fa.result?.data?.posts ?? []);
      return json({ posts }, 200);
    } catch (error) {
      console.error("Blog API could not reach Hygraph.", error);
      return json({ error: "Blog content could not be loaded." }, 502);
    }
  },
};
