import { createContext } from "react";
import type { Project } from "./project-types";

export type ProjectsDataState = {
  projects: Project[];
  status: "loading" | "ready" | "error";
};

export const ProjectsDataContext =
  createContext<ProjectsDataState | null>(null);
