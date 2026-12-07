import type { Author, Localized } from "./blog-types";

export type TeamExperience = {
  id: string;
  period: Localized<string>;
  company: Localized<string>;
  role: Localized<string>;
  sortOrder: number;
};

/** Extended fields on the existing Hygraph Author model. */
export type TeamMember = Author & {
  available: boolean;
  bio: Localized<string>;
  skills: Localized<string[]>;
  experiences: TeamExperience[];
  socialLinks: {
    githubUrl: string;
    linkedinUrl: string;
    xUrl: string;
    websiteUrl: string;
  };
  sortOrder: number;
};
