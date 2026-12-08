import { createContext } from "react";
import type { Post } from "./posts";

export type BlogDataState = {
  posts: Post[];
  status: "loading" | "ready" | "error";
};

export const BlogDataContext = createContext<BlogDataState | null>(null);
