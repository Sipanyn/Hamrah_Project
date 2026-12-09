import { useEffect, useState, type ReactNode } from "react";
import {
  ProjectsDataContext,
  type ProjectsDataState,
} from "./projects-data-context";
import type { Project } from "./project-types";

export function ProjectsDataProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<ProjectsDataState>({
    projects: [],
    status: "loading",
  });

  useEffect(() => {
    const controller = new AbortController();

    async function loadProjects() {
      try {
        const response = await fetch("/api/projects", { signal: controller.signal });
        if (!response.ok) throw new Error("Projects request failed.");

        const payload = (await response.json()) as { projects?: Project[] };
        if (!Array.isArray(payload.projects)) throw new Error("Invalid projects response.");

        setState({ projects: payload.projects, status: "ready" });
      } catch {
        if (!controller.signal.aborted) setState({ projects: [], status: "error" });
      }
    }

    void loadProjects();
    return () => controller.abort();
  }, []);

  return (
    <ProjectsDataContext.Provider value={state}>
      {children}
    </ProjectsDataContext.Provider>
  );
}
