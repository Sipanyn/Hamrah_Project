import type { Localized } from "../../src/data/blog-types.js";
import type { TeamExperience, TeamMember } from "../../src/data/team-types.js";
import type { HygraphAuthor, HygraphExperience } from "./team-types.js";

function localized(
  en: string | null | undefined,
  fa: string | null | undefined,
): Localized<string> {
  return {
    en: en?.trim() || fa?.trim() || "",
    fa: fa?.trim() || en?.trim() || "",
  };
}

function memberSlug(value: string): string {
  return value.trim().replace(/^\/?team\//i, "").replace(/^\//, "");
}

function splitSkills(value: string | null | undefined): string[] {
  return value?.split(/(?:\r?\n|,)+/).map((skill) => skill.trim()).filter(Boolean) ?? [];
}

function localizedSkills(
  en: string | null | undefined,
  fa: string | null | undefined,
): Localized<string[]> {
  const english = splitSkills(en);
  const persian = splitSkills(fa);
  return {
    en: english.length ? english : persian,
    fa: persian.length ? persian : english,
  };
}

function mergeExperiences(
  english: HygraphExperience[] = [],
  persian: HygraphExperience[] = [],
): TeamExperience[] {
  const englishById = new Map(
    english.filter((item) => item.id).map((item) => [item.id!, item]),
  );
  const persianById = new Map(
    persian.filter((item) => item.id).map((item) => [item.id!, item]),
  );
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

export function normalizeAuthor(
  en: HygraphAuthor | undefined,
  fa: HygraphAuthor | undefined,
): TeamMember | null {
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
      githubUrl: "",
      linkedinUrl: "",
      xUrl: "",
      websiteUrl: "",
    },
    available: en?.available ?? fa?.available ?? false,
    experiences: mergeExperiences(en?.experiences ?? [], fa?.experiences ?? []),
    sortOrder: en?.sortOrder ?? fa?.sortOrder ?? 0,
  };
}
