import { useContext } from "react";
import { ProjectsDataContext } from "./projects-data-context";

export function useProjectsData() {
  const context = useContext(ProjectsDataContext);

  if (!context) {
    throw new Error(
      "useProjectsData must be used inside ProjectsDataProvider",
    );
  }

  return context;
}
