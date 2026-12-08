import { useContext } from "react";
import { TeamDataContext } from "./team-data-context";

export function useTeamData() {
  const context = useContext(TeamDataContext);

  if (!context) {
    throw new Error("useTeamData must be used inside TeamDataProvider");
  }

  return context;
}
