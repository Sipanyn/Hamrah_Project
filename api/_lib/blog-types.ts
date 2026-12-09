
import type {
  Author,
  Post,
  PostSection,
  TagKey,
} from "../../src/data/blog-types.js";

export type RichTextNode = {
  type?: string;
  text?: string;
  children?: RichTextNode[];
};

export type HygraphAuthor = {
  slug?: string | null;
  name?: string | null;
  role?: string | null;
  avatar?: {
    url?: string | null;
  } | null;
};

export type HygraphPost = {
  slug?: string | null;
  title?: string | null;
  seoTitle?: string | null;
  excerpt?: string | null;
  metaDescription?: string | null;
  readingMinutes?: number | null;
  body?: {
    raw?: RichTextNode | null;
  } | null;
  cover?: {
    url?: string | null;
  } | null;
  published_date?: string | null;
  tag?: string | null;
  author?: HygraphAuthor | null;
};

export type BlogGraphQLResponse = {
  data?: {
    posts?: HygraphPost[] | null;
  };
  errors?: Array<{
    message?: string;
    extensions?: {
      code?: string;
    };
  }>;
};

export type {
  Author,
  Post,
  PostSection,
  TagKey,
};
