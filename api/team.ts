import { fetchLocale } from "./_lib/fetch-locale";
import { normalizeAuthor } from "./_lib/team-normalize";
import type { HygraphAuthor, TeamGraphQLResponse, TeamMember } from "./_lib/team-types";
import { teamQuery } from "./_lib/team-query";

const fallbackEndpoint =
  "https://ap-south-1.cdn.hygraph.com/content/cmwrwkw8l1m4z06wdyzhoz7uj/master";

const json = (body: Record<string, unknown>, status: number): Response =>
  Response.json(body, { status });

export default {
  async fetch(request: Request): Promise<Response> {
    if (request.method !== "GET") {
      return json({ error: "Method not allowed." }, 405);
    }

    const env = (
      globalThis as typeof globalThis & {
        process?: { env?: Record<string, string | undefined> };
      }
    ).process?.env;

    const token =
      env?.HYGRAPH_POSTS_TOKEN?.trim().replace(/^Bearer\s+/i, "") || null;
    const endpoint = env?.HYGRAPH_ENDPOINT?.trim() || fallbackEndpoint;

    if (!token) {
      console.warn(
        "HYGRAPH_POSTS_TOKEN is not set; using public Hygraph access if available.",
      );
    }

    try {
      const [en, fa] = await Promise.all([
        fetchLocale<TeamGraphQLResponse>(endpoint, token, "en", teamQuery),
        fetchLocale<TeamGraphQLResponse>(endpoint, token, "fa_IR", teamQuery),
      ]);

      const failed = [en, fa].some(
        ({ status, result }) =>
          status < 200 || status >= 300 || !result?.data?.authors,
      );

      if (failed) {
        console.error("Team API request failed.", {
          englishStatus: en.status,
          persianStatus: fa.status,
        });
        return json({ error: "Team content could not be loaded." }, 502);
      }

      const partialErrors = [en, fa].flatMap(
        ({ result }) => result?.errors ?? [],
      );

      if (partialErrors.length) {
        console.warn(
          "Team query returned partial data; some fields may be unavailable.",
          partialErrors,
        );
      }

      const index = (items: HygraphAuthor[]) =>
        new Map(
          items
            .filter((item) => item.slug)
            .map((item) => [item.slug!, item]),
        );

      const english = index(en.result?.data?.authors ?? []);
      const persian = index(fa.result?.data?.authors ?? []);
      const slugs = new Set([...english.keys(), ...persian.keys()]);

      const members = [...slugs]
        .map((slug) =>
          normalizeAuthor(english.get(slug), persian.get(slug)),
        )
        .filter((member): member is TeamMember => member !== null)
        .sort((a, b) => a.sortOrder - b.sortOrder);

      return json({ members }, 200);
    } catch (error) {
      console.error("Team API could not reach Hygraph.", error);
      return json({ error: "Team content could not be loaded." }, 502);
    }
  },
};
