import ExperienceTimeline from "@/components/experience-timeline/experience-timeline";
import ProjectCard from "@/components/project-card/project-card";
import SkillPill from "@/components/skill-pill/skill-pill";
import projectsPlaceholder from "@/assets/projects/projects-placeholder.webp";
import type { TeamMember } from "@/data/team-types";
import type { Project } from "@/data/project-types";
import type { Locale } from "@/data/blog-types";
import styles from "./member-resume.module.css";

type Copy = { skills: string; experience: string; projects: string; projectsLoading: string; projectsError: string; noProjects: string };
type Props = { member: TeamMember; projects: Project[]; status: string; locale: Locale; copy: Copy };

export default function MemberResumeDetails({ member, projects, status, locale, copy }: Props) {
  const memberProjects = projects.filter((project) => project.authors.includes(member.slug));
  return <>
    <section className={styles.skills} aria-labelledby="skills-title">
      <h2 id="skills-title" className={styles.sectionTitle}>{copy.skills}</h2>
      <div className={styles.skillList} role="list">
        {member.skills[locale].map((skill) => <SkillPill key={skill} label={skill} role="listitem" />)}
      </div>
    </section>
    <div className={styles.detailsGrid}>
      <ExperienceTimeline title={copy.experience} entries={member.experiences.map((entry) => ({
        period: entry.period[locale], company: entry.company[locale], role: entry.role[locale],
      }))} />
      <section className={styles.projectSection} aria-labelledby="projects-title">
        <h2 id="projects-title" className={styles.sectionTitle}>{copy.projects}</h2>
        {status === "loading" && <p role="status">{copy.projectsLoading}</p>}
        {status === "error" && <p role="alert">{copy.projectsError}</p>}
        {status === "ready" && memberProjects.map((project) => <ProjectCard key={project.slug}
          mission={project.mission[locale]} title={project.title[locale]} to={`/projects/${project.slug}`}
          image={project.cover || projectsPlaceholder} imageFit={project.cover ? "cover" : "contain"} />)}
        {status === "ready" && memberProjects.length === 0 && <p>{copy.noProjects}</p>}
      </section>
    </div>
  </>;
}
