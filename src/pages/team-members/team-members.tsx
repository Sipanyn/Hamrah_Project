import { useSearchParams } from "react-router";
import MemberCard from "../../components/member-card/member-card";
import aliAvatar from "../../assets/team/portraits/ali-ahmadi.webp";
import saraAvatar from "../../assets/team/portraits/sara-hosseini.webp";
import rezaAvatar from "../../assets/team/portraits/reza-karimi.webp";
import shayanAvatar from "../../assets/team/portraits/shayan-mohammadi.webp";
// import styles from './team-members.module.css';

const members = [
  {
    id: 1,
    name: "Elaheh Ghelichi",
    slug: "ali-ahmadi",
    role: "UI/UX Designer",
    avatar: aliAvatar,
  },
  {
    id: 2,
    name: "Sipan Younan",
    slug: "sara-hosseini",
    role: "Frontend Developer",
    avatar: saraAvatar,
  },
  {
    id: 3,
    name: "Yasamin Elmi",
    slug: "reza-karimi",
    role: "Product Manager",
    avatar: rezaAvatar,
  },
  {
    id: 4,
    name: "Zahra Golabi",
    slug: "shayan-mohammadi",
    role: "Backend Developer",
    avatar: shayanAvatar,
  },
];

const TeamMembers = (): React.ReactElement => {
  const [searchParams] = useSearchParams();
  const search = searchParams.get("search") ?? "";
  const filtered = members.filter((m) =>
    m.name.toLowerCase().includes(search.toLowerCase()),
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
        {filtered.map((member) => (
          <MemberCard
            key={member.id}
            name={member.name}
            role={member.role}
            image={member.avatar}
            to={`/team/${member.slug}`}
          />
        ))}
      </div>
    </div>
  );
};

export default TeamMembers;
