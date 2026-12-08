import { useContext } from "react";
import { BlogDataContext } from "./blog-data-context";

export function useBlogData() {
  const context = useContext(BlogDataContext);

  if (!context) {
    throw new Error("useBlogData must be used inside BlogDataProvider");
  }

  return context;
}
