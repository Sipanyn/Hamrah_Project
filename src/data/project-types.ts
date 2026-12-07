import type { Localized } from "./blog-types";

export type Project = {
  slug: string;
  title: Localized<string>;
  mission: Localized<string>;
  category: Localized<string>;
  cover: string;
  sortOrder: number;
  headline: Localized<string>;
  tagline: Localized<string>;
  tech: string[];
  challenge: Localized<string>;
  solution: Localized<string>;
  features: Localized<string[]>;
  demoUrl: string;
  githubUrl: string;
  authors: string[];
};
