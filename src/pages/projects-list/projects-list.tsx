import { useSearchParams } from "react-router";
import ProjectCard from "../../components/project-card/project-card";
import projectsPlaceholder from "../../assets/projects/projects-placeholder.webp";
// import styles from './projects-list.module.css';

const projects = [
  {
    id: 1,
    mission: "Mission 001",
    title: "SuperMart",
    owner: "Project by Member Name",
    category: "Retail",
  },
  {
    id: 2,
    mission: "Mission 002",
    title: "MegaMart",
    owner: "Project by Member Name",
    category: "Retail",
  },
  {
    id: 3,
    mission: "Mission 003",
    title: "ShopSphere",
    owner: "Project by Member Name",
    category: "E-commerce",
  },
  {
    id: 4,
    mission: "Mission 004",
    title: "Martify",
    owner: "Project by Member Name",
    category: "Platform",
  },
];

const ProjectsList = (): React.ReactElement => {
  const [searchParams] = useSearchParams();
  const search = searchParams.get("search") ?? "";
  const filter = searchParams.get("filter") ?? "";

  const filtered = projects.filter(
    (p) =>
      p.title.toLowerCase().includes(search.toLowerCase()) &&
      (!filter || p.category.toLowerCase() === filter.toLowerCase()),
  );

  return (
      <div style={{ padding: "2rem", maxWidth: "1200px", margin: "0 auto" }}>
      <h1 style={{ fontSize: "2rem", marginBottom: "1rem" }}>Projects</h1>

      <div
        style={{
          display: "flex",
          gap: "1rem",
          marginBottom: "1.5rem",
          flexWrap: "wrap",
        }}
      >
        <input
          type="text"
          placeholder="Search projects..."
          defaultValue={search}
          style={{ padding: "0.5rem", flex: 1, minWidth: "200px" }}
        />
        <select defaultValue={filter} style={{ padding: "0.5rem" }}>
          <option value="">All Categories</option>
          <option value="Retail">Retail</option>
          <option value="E-commerce">E-commerce</option>
          <option value="Platform">Platform</option>
        </select>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
          gap: "1.5rem",
        }}
      >
        {filtered.map((project) => (
          <ProjectCard
            key={project.id}
            mission={project.mission}
            title={project.title}
            owner={project.owner}
            to={`/projects/${project.id}`}
            image={projectsPlaceholder}
            imageFit="contain"
          />
        ))}
      </div>

      {filtered.length === 0 && (
        <p style={{ textAlign: "center", color: "var(--text-secondary)", marginTop: "2rem" }}>
          No projects found.
        </p>
      )}
    </div>
  );
};

export default ProjectsList;
