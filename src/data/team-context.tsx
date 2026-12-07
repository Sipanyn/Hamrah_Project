import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import type { TeamMember } from "./team-types";

type TeamDataState = {
  members: TeamMember[];
  status: "loading" | "ready" | "error";
};

const TeamDataContext = createContext<TeamDataState | null>(null);

export function TeamDataProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<TeamDataState>({ members: [], status: "loading" });

  useEffect(() => {
    const controller = new AbortController();

    async function loadMembers() {
      try {
        const response = await fetch("/api/team", { signal: controller.signal });
        if (!response.ok) throw new Error("Team request failed.");

        const payload = (await response.json()) as { members?: TeamMember[] };
        if (!Array.isArray(payload.members)) throw new Error("Invalid team response.");

        setState({ members: payload.members, status: "ready" });
      } catch {
        if (!controller.signal.aborted) setState({ members: [], status: "error" });
      }
    }

    void loadMembers();
    return () => controller.abort();
  }, []);

  return <TeamDataContext.Provider value={state}>{children}</TeamDataContext.Provider>;
}

export function useTeamData() {
  const context = useContext(TeamDataContext);
  if (!context) throw new Error("useTeamData must be used inside TeamDataProvider");
  return context;
}
