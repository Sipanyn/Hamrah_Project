import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import type { Post } from "./posts";

type BlogDataState = {
  posts: Post[];
  status: "loading" | "ready" | "error";
};

const BlogDataContext = createContext<BlogDataState | null>(null);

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
        if (!controller.signal.aborted) {
          setState({ posts: [], status: "error" });
        }
      }
    }

    void loadPosts();
    return () => controller.abort();
  }, []);

  return <BlogDataContext.Provider value={state}>{children}</BlogDataContext.Provider>;
}

export function useBlogData() {
  const context = useContext(BlogDataContext);
  if (!context) throw new Error("useBlogData must be used inside BlogDataProvider");
  return context;
}
