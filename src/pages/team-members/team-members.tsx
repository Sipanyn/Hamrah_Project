import { useSearchParams } from "react-router";
import MemberCard from "@/components/member-card/member-card";
import { usePreferences } from "@/preferences/preferences-context";
import { useTeamData } from "@/data/team-context";
// import styles from './team-members.module.css';

const TeamMembers = (): React.ReactElement => {
  const [searchParams] = useSearchParams();
  const { locale } = usePreferences();
  const { members, status } = useTeamData();
  const search = searchParams.get("search") ?? "";
  const normalizedSearch = search.trim().toLocaleLowerCase();
  const filtered = members.filter((member) =>
    `${member.name[locale]} ${member.role[locale]}`.toLocaleLowerCase().includes(normalizedSearch),
  );

  return (
    <div style={{ padding: "2rem", maxWidth: "1000px", margin: "0 auto" }}>
      <h1 style={{ fontSize: "2rem", marginBottom: "1rem" }}>Team Members</h1>
      <input
        type="text"
        placeholder="Search members..."
        defaultValue={search}
        style={{
          padding: "0.5rem",
          width: "100%",
          maxWidth: "300px",
          marginBottom: "1.5rem",
        }}
      />
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {status === "loading" && <p role="status">Loading team…</p>}
        {status === "error" && <p role="alert">The team could not be loaded. Please try again later.</p>}
        {status === "ready" && filtered.map((member) => (
          <MemberCard
            key={member.slug}
            name={member.name[locale]}
            role={member.role[locale]}
            image={member.avatar}
            to={`/team/${member.slug}`}
          />
        ))}
      </div>
    </div>
  );
};

export default TeamMembers;
