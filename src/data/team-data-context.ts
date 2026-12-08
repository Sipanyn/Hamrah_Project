import { createContext } from "react";
import type { TeamMember } from "./team-types";

export type TeamDataState = {
  members: TeamMember[];
  status: "loading" | "ready" | "error";
};

export const TeamDataContext = createContext<TeamDataState | null>(null);
