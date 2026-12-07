import type { Localized } from "../src/data/blog-types";
import type { TeamExperience, TeamMember } from "../src/data/team-types";

const fallbackEndpoint =
  "https://ap-south-1.cdn.hygraph.com/content/cmwrwkw8l1m4z06wdyzhoz7uj/master";

type HygraphExperience = {
  id?: string | null;
  period?: string | null;
  company?: string | null;
  role?: string | null;
  sortOrder?: number | null;
};

type HygraphAuthor = {
  slug?: string | null;
  name?: string | null;
  role?: string | null;
  avatar?: { url?: string | null } | null;
  bio?: string | null;
  skills?: string | null;
  githubUrl?: string | null;
  linkedinUrl?: string | null;
  xUrl?: string | null;
  websiteUrl?: string | null;
  available?: boolean | null;
  sortOrder?: number | null;
  experiences?: HygraphExperience[] | null;
};

type GraphQLResponse = {
  data?: { authors?: HygraphAuthor[] | null };
  errors?: Array<{ message?: string; extensions?: { code?: string } }>;
};

function json(body: Record<string, unknown>, status: number): Response {
  return Response.json(body, { status });
}

function localized(en: string | null | undefined, fa: string | null | undefined): Localized<string> {
  return { en: en?.trim() || fa?.trim() || "", fa: fa?.trim() || en?.trim() || "" };
}

function memberSlug(value: string): string {
  return value.trim().replace(/^\/?team\//i, "").replace(/^\//, "");
}

function splitSkills(value: string | null | undefined): string[] {
  return value?.split(/(?:\r?\n|,)+/).map((skill) => skill.trim()).filter(Boolean) ?? [];
}

function localizedSkills(en: string | null | undefined, fa: string | null | undefined): Localized<string[]> {
  const english = splitSkills(en);
  const persian = splitSkills(fa);
  return { en: english.length ? english : persian, fa: persian.length ? persian : english };
}

function mergeExperiences(
  english: HygraphExperience[] = [],
  persian: HygraphExperience[] = [],
): TeamExperience[] {
  const englishById = new Map(english.filter((item) => item.id).map((item) => [item.id!, item]));
  const persianById = new Map(persian.filter((item) => item.id).map((item) => [item.id!, item]));
  const ids = new Set([...englishById.keys(), ...persianById.keys()]);

  return [...ids].map((id) => {
    const en = englishById.get(id);
    const fa = persianById.get(id);
    return {
      id,
      period: localized(en?.period, fa?.period),
      company: localized(en?.company, fa?.company),
      role: localized(en?.role, fa?.role),
      sortOrder: en?.sortOrder ?? fa?.sortOrder ?? 0,
    };
  }).sort((a, b) => a.sortOrder - b.sortOrder);
}

function normalizeAuthor(en: HygraphAuthor | undefined, fa: HygraphAuthor | undefined): TeamMember | null {
  const source = en ?? fa;
  const slug = source?.slug ? memberSlug(source.slug) : "";
  if (!slug) return null;

  return {
    slug,
    name: localized(en?.name, fa?.name),
    role: localized(en?.role, fa?.role),
    avatar: en?.avatar?.url || fa?.avatar?.url || "",
    bio: localized(en?.bio, fa?.bio),
    skills: localizedSkills(en?.skills, fa?.skills),
    socialLinks: {
      githubUrl: en?.githubUrl?.trim() || fa?.githubUrl?.trim() || "",
      linkedinUrl: en?.linkedinUrl?.trim() || fa?.linkedinUrl?.trim() || "",
      xUrl: en?.xUrl?.trim() || fa?.xUrl?.trim() || "",
      websiteUrl: en?.websiteUrl?.trim() || fa?.websiteUrl?.trim() || "",
    },
    available: en?.available ?? fa?.available ?? false,
    experiences: mergeExperiences(en?.experiences ?? [], fa?.experiences ?? []),
    sortOrder: en?.sortOrder ?? fa?.sortOrder ?? 0,
  };
}

export default {
  async fetch(request: Request): Promise<Response> {
    if (request.method !== "GET") return json({ error: "Method not allowed." }, 405);

    const env = (globalThis as typeof globalThis & {
      process?: { env?: Record<string, string | undefined> };
    }).process?.env;
    const configuredToken = env?.HYGRAPH_POSTS_TOKEN?.trim();
    const token = configuredToken?.replace(/^Bearer\s+/i, "");
    const endpoint = env?.HYGRAPH_ENDPOINT?.trim() || fallbackEndpoint;

    if (!token) {
      console.error("Team API is missing HYGRAPH_POSTS_TOKEN.");
      return json({ error: "Team content is not configured." }, 503);
    }

    const query = `
      query TeamAuthors {
        authors(stage: PUBLISHED, first: 100, orderBy: sortOrder_ASC) {
          slug
          name
          role
          avatar { url }
          bio
          skills
          githubUrl
          linkedinUrl
          xUrl
          websiteUrl
          available
          sortOrder
          experiences(orderBy: sortOrder_ASC) {
            id
            period
            company
            role
            sortOrder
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
          return { status: response.status, bodyText, result: JSON.parse(bodyText) as GraphQLResponse };
        } catch {
          return { status: response.status, bodyText };
        }
      };

      const [english, persian] = await Promise.all([loadLocale("en"), loadLocale("fa_IR")]);
      const failures = [english, persian].filter(
        ({ status, result }) => status < 200 || status >= 300 || !result?.data?.authors || Boolean(result.errors?.length),
      );

      if (failures.length) {
        console.error("Hygraph team query failed.", failures.map(({ status, bodyText }) => ({ status, response: bodyText.slice(0, 2000) })));
        return json({ error: "Team content could not be loaded." }, 502);
      }

      const enAuthors = english.result?.data?.authors ?? [];
      const faAuthors = persian.result?.data?.authors ?? [];
      const bySlug = (items: HygraphAuthor[]) => new Map(items.filter((item) => item.slug).map((item) => [item.slug!, item]));
      const enBySlug = bySlug(enAuthors);
      const faBySlug = bySlug(faAuthors);
      const slugs = new Set([...enBySlug.keys(), ...faBySlug.keys()]);
      const members = [...slugs]
        .map((slug) => normalizeAuthor(enBySlug.get(slug), faBySlug.get(slug)))
        .filter((member): member is TeamMember => member !== null)
        .sort((a, b) => a.sortOrder - b.sortOrder);

      return json({ members }, 200);
    } catch (error) {
      console.error("Team API could not reach Hygraph.", error);
      return json({ error: "Team content could not be loaded." }, 502);
    }
  },
};
