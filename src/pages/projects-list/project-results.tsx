import ProjectCard from "@/components/project-card/project-card";
import projectsPlaceholder from "@/assets/projects/projects-placeholder.webp";
import type { Project } from "@/data/project-types";
import type { TeamMember } from "@/data/team-types";
import styles from "./projects-list.module.css";

type Props = { projects: Project[]; members: TeamMember[]; locale: "en" | "fa" };

export default function ProjectResults({ projects, members, locale }: Props) {
  const ownerNames = (project: Project) => project.authors
    .map((slug) => members.find((member) => member.slug === slug)?.name[locale])
    .filter((name): name is string => Boolean(name)).join(", ");

  return <div className={styles.grid}>
    {projects.map((project) => <ProjectCard
      key={project.slug} mission={project.mission[locale]} title={project.title[locale]}
      owner={ownerNames(project)} to={`/projects/${project.slug}`}
      image={project.cover || projectsPlaceholder} imageFit={project.cover ? "cover" : "contain"}
    />)}
  </div>;
}
