import { fetchLocale } from "./_lib/fetch-locale.js";
import { getHygraphConfig } from "./_lib/hygraph-config.js";
import { loadSnapshot } from "./_lib/snapshot.js";
import { normalizeAuthor } from "./_lib/team-normalize.js";
import type { HygraphAuthor, TeamGraphQLResponse, TeamMember } from "./_lib/team-types.js";
import { teamQuery } from "./_lib/team-query.js";

const json = (body: Record<string, unknown>, status: number): Response =>
  Response.json(body, { status });

export default {
  async fetch(request: Request): Promise<Response> {
    if (request.method !== "GET") {
      return json({ error: "Method not allowed." }, 405);
    }

    const { endpoint, postsToken: token } = getHygraphConfig();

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
        const snapshot = loadSnapshot("team");
        if (snapshot) {
          console.warn("Hygraph unreachable; serving cached team snapshot.", {
            englishStatus: en.status,
            persianStatus: fa.status,
          });
          return json(snapshot, 200);
        }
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
