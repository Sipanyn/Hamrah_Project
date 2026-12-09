import type { TeamMember } from "../../src/data/team-types.js";

export type HygraphExperience = {
  id?: string | null;
  period?: string | null;
  company?: string | null;
  role?: string | null;
  sortOrder?: number | null;
};

export type HygraphAuthor = {
  slug?: string | null;
  name?: string | null;
  role?: string | null;
  avatar?: { url?: string | null } | null;
  bio?: string | null;
  skills?: string | null;
  available?: boolean | null;
  sortOrder?: number | null;
  experiences?: HygraphExperience[] | null;
};

export type TeamGraphQLResponse = {
  data?: { authors?: HygraphAuthor[] | null };
  errors?: Array<{ message?: string; extensions?: { code?: string } }>;
};

export type { TeamMember };
