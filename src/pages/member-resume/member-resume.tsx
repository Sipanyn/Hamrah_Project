import { useParams, Link } from "react-router";
import Avatar from "../../components/avatar/avatar";
import aliAvatar from "../../assets/team/ali-ahmadi.png";
import saraAvatar from "../../assets/team/sara-hosseini.png";
import rezaAvatar from "../../assets/team/reza-karimi.png";
import shayanAvatar from "../../assets/team/shayan-mohammadi.png";
// import styles from './member-resume.module.css';

const MemberResume = (): React.ReactElement => {
  const { slug } = useParams();

  const members: Record<string, { name: string; role: string; bio: string; avatar: string }> = {
    "ali-ahmadi": {
      name: "Ali Ahmadi",
      role: "UI/UX Designer",
      bio: "Passionate about creating intuitive user experiences with a focus on accessibility and visual hierarchy.",
      avatar: aliAvatar,
    },
    "sara-hosseini": {
      name: "Sara Hosseini",
      role: "Frontend Developer",
      bio: "Specializes in React and TypeScript, building scalable web applications with clean code.",
      avatar: saraAvatar,
    },
    "reza-karimi": {
      name: "Reza Karimi",
      role: "Product Manager",
      bio: "Bridges the gap between design, engineering, and business to deliver great products.",
      avatar: rezaAvatar,
    },
    "shayan-mohammadi": {
      name: "Shayan Mohammadi",
      role: "Backend Developer",
      bio: "Builds reliable backend services and scalable systems for the team’s projects.",
      avatar: shayanAvatar,
    },
  };

  const member = members[slug ?? ""];

  if (!member) {
    return (
      <div style={{ padding: "2rem", textAlign: "center" }}>
        <h1>Member not found</h1>
        <Link to="/team">Back to Team</Link>
      </div>
    );
  }

  return (
    <div style={{ padding: "2rem", maxWidth: "800px", margin: "0 auto" }}>
        <Link to="/team" style={{ color: "var(--nova-orange)", textDecoration: "none" }}>
        &larr; Back to Team
      </Link>
      <div
        style={{
          display: "flex",
          gap: "2rem",
          alignItems: "flex-start",
          marginTop: "1.5rem",
        }}
      >
        <div style={{ flex: 1 }}>
          <Avatar image={member.avatar} name={member.name} role={member.role} />
          <p style={{ color: "var(--text-secondary)", lineHeight: "1.6" }}>{member.bio}</p>
        </div>
      </div>
      {slug && (
        <p style={{ marginTop: "2rem", fontSize: "0.85rem", color: "var(--text-muted)" }}>
          Slug: {slug}
        </p>
      )}
    </div>
  );
};

export default MemberResume;
