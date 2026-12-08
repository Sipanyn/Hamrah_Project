import { fetchLocale } from "./_lib/fetch-locale";
import type { BlogGraphQLResponse } from "./_lib/blog-types";
import { blogQuery } from "./_lib/blog-query";
import { mergePosts } from "./_lib/blog-merge";

const fallbackEndpoint = "https://ap-south-1.cdn.hygraph.com/content/cmwrwkw8l1m4z06wdyzhoz7uj/master";
const json = (body: Record<string, unknown>, status: number) => Response.json(body, { status });

export default {
  async fetch(request: Request): Promise<Response> {
    if (request.method !== "GET") return json({ error: "Method not allowed." }, 405);
    const env = (globalThis as typeof globalThis & { process?: { env?: Record<string, string | undefined> } }).process?.env;
    const token = env?.HYGRAPH_POSTS_TOKEN?.trim().replace(/^Bearer\s+/i, "") || null;
    const endpoint = env?.HYGRAPH_ENDPOINT?.trim() || fallbackEndpoint;
    if (!token) console.warn("HYGRAPH_POSTS_TOKEN is not set; falling back to the public Hygraph endpoint.");

    try {
      const [en, fa] = await Promise.all([
        fetchLocale<BlogGraphQLResponse>(endpoint, token, "en", blogQuery),
        fetchLocale<BlogGraphQLResponse>(endpoint, token, "fa_IR", blogQuery),
      ]);
      const failed = [en, fa].some(({ status, result }) => status < 200 || status >= 300 || !result?.data?.posts);
      if (failed) return json({ error: "Blog content could not be loaded." }, 502);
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
