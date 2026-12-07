import { useSearchParams } from "react-router";
import ProjectCard from "@/components/project-card/project-card";
import projectsPlaceholder from "@/assets/projects/projects-placeholder.webp";
import { usePreferences } from "@/preferences/preferences-context";
import { useTeamData } from "@/data/team-context";
import { useProjectsData } from "@/data/projects-context";
// import styles from './projects-list.module.css';

const ProjectsList = (): React.ReactElement => {
  const [searchParams] = useSearchParams();
  const { locale } = usePreferences();
  const { members } = useTeamData();
  const { projects, status } = useProjectsData();
  const search = searchParams.get("search") ?? "";
  const filter = searchParams.get("filter") ?? "";

  const filtered = projects.filter(
      (p) =>
      p.title[locale].toLowerCase().includes(search.toLowerCase()) &&
      (!filter || p.category[locale].toLowerCase() === filter.toLowerCase()),
  );

  return (
      <div style={{ padding: "2rem", maxWidth: "1200px", margin: "0 auto" }}>
      <h1 style={{ fontSize: "2rem", marginBottom: "1rem" }}>Projects</h1>

      <div style={{ display: "flex", gap: "1rem", marginBottom: "1.5rem", flexWrap: "wrap" }}>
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

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: "1.5rem" }}>
        {status === "loading" && <p role="status">Loading projects…</p>}
        {status === "error" && <p role="alert">Projects could not be loaded. Please try again later.</p>}
        {status === "ready" && filtered.map((project) => (
          <ProjectCard
            key={project.slug}
            mission={project.mission[locale]}
            title={project.title[locale]}
            owner={project.authors
              .map((slug) => members.find((member) => member.slug === slug)?.name[locale])
              .filter((name): name is string => Boolean(name))
              .join(", ")}
            to={`/projects/${project.slug}`}
            image={project.cover || projectsPlaceholder}
            imageFit={project.cover ? "cover" : "contain"}
          />
        ))}
      </div>

      {status === "ready" && filtered.length === 0 && (
        <p style={{ textAlign: "center", color: "var(--text-secondary)", marginTop: "2rem" }}>
          No projects found.
        </p>
      )}
    </div>
  );
};

export default ProjectsList;
