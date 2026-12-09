import type { Project } from "../../src/data/project-types.js";

export type HygraphProject = {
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
  authors?: Array<{ slug?: string | null } | null> | null;
};

export type GraphQLResponse = {
  data?: {
    projects?: HygraphProject[] | null;
  };
  errors?: Array<{
    message?: string;
    extensions?: {
      code?: string;
    };
  }>;
};

function localized(
  en: string | null | undefined,
  fa: string | null | undefined,
) {
  return {
    en: en?.trim() || fa?.trim() || "",
    fa: fa?.trim() || en?.trim() || "",
  };
}

function lines(value: string | null | undefined): string[] {
  return value
    ?.split(/\r?\n/)
    .map((item) => item.trim())
    .filter(Boolean) ?? [];
}

function memberSlug(value: string | null | undefined): string {
  return value?.trim().replace(/^\/team\//, "") ?? "";
}

function localizedLines(
  en: string | null | undefined,
  fa: string | null | undefined,
): string[] {
  const english = lines(en);
  const persian = lines(fa);

  return english.length ? english : persian;
}

export function normalizeProject(
  english: HygraphProject | undefined,
  persian: HygraphProject | undefined,
): Project | null {
  const slug = english?.slug?.trim() || persian?.slug?.trim();

  if (!slug) return null;

  const authorsSource = english?.authors?.length
    ? english.authors
    : persian?.authors ?? [];

  return {
    slug,
    title: localized(english?.title, persian?.title),
    mission: localized(english?.mission, persian?.mission),
    category: localized(english?.category, persian?.category),
    cover: english?.cover?.url || persian?.cover?.url || "",
    sortOrder: english?.sortOrder ?? persian?.sortOrder ?? 0,
    headline: localized(english?.headline, persian?.headline),
    tagline: localized(english?.tagline, persian?.tagline),
    tech: lines(english?.tech || persian?.tech),
    challenge: localized(english?.challenge, persian?.challenge),
    solution: localized(english?.solution, persian?.solution),
    features: {
      en: localizedLines(english?.features, persian?.features),
      fa: localizedLines(persian?.features, english?.features),
    },
    demoUrl: english?.demoUrl?.trim() || persian?.demoUrl?.trim() || "",
    githubUrl: english?.githubUrl?.trim() || persian?.githubUrl?.trim() || "",
    authors: authorsSource
      .map((author) => memberSlug(author?.slug))
      .filter(Boolean),
  };
}
