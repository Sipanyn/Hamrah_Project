import { useEffect, useState, type ReactNode } from "react";
import {
  BlogDataContext,
  type BlogDataState,
} from "./blog-data-context";
import type { Post } from "./posts";

export function BlogDataProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<BlogDataState>({ posts: [], status: "loading" });

  useEffect(() => {
    const controller = new AbortController();

    async function loadPosts() {
      try {
        const response = await fetch("/api/blog", { signal: controller.signal });
        if (!response.ok) throw new Error("Blog request failed.");

        const payload = (await response.json()) as { posts?: Post[] };
        if (!Array.isArray(payload.posts)) throw new Error("Invalid blog response.");

        setState({ posts: payload.posts, status: "ready" });
      } catch {
        if (!controller.signal.aborted) setState({ posts: [], status: "error" });
      }
    }

    void loadPosts();
    return () => controller.abort();
  }, []);

  return (
    <BlogDataContext.Provider value={state}>{children}</BlogDataContext.Provider>
  );
}
