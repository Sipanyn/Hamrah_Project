import { useParams } from "react-router";
import { usePreferences } from "@/preferences/use-preferences";
import { useProjectsData } from "@/data/use-projects-data";
import { pageCopy } from "./project-details.data";
import ProjectHero from "./project-hero";
import InfoSection from "./info-section";
import FeatureList from "./feature-list";
import ContributorList from "./contributor-list";
import ProjectLinks from "./project-links";
import styles from "./project-details.module.css";
import NotFound from "@/pages/not-found/not-found";

const ProjectDetails = (): React.ReactElement => {
  const { slug } = useParams();
  const { locale } = usePreferences();
  const { projects, status } = useProjectsData();
  const copy = pageCopy[locale];
  const project = projects.find((p) => p.slug === slug);

  if (status === "loading")
    return (
      <p className={styles.notFound} role="status">
        {copy.loading}
      </p>
    );
  if (status === "error")
    return (
      <p className={styles.notFound} role="alert">
        {copy.error}
      </p>
    );

  if (!project) return <NotFound />;

  return (
    <article className={styles.page}>
      <ProjectHero
        backLabel={copy.back}
        title={project.headline[locale] || project.title[locale]}
        tagline={project.tagline[locale]}
        tech={project.tech}
        image={project.cover}
      />

      <div className={styles.grid}>
        <div className={styles.main}>
          <InfoSection id="challenge" title={copy.challenge} text={project.challenge[locale]} />
          <InfoSection id="solution" title={copy.solution} text={project.solution[locale]} />
          <FeatureList title={copy.features} items={project.features[locale]} />
        </div>

        <aside className={styles.side}>
          <ContributorList title={copy.contributors} slugs={project.authors} />
          {(project.demoUrl || project.githubUrl) && <ProjectLinks
            title={copy.links}
            demo={{ label: copy.demo, href: project.demoUrl }}
            github={{ label: copy.github, href: project.githubUrl }}
          />}
        </aside>
      </div>
    </article>
  );
};

export default ProjectDetails;
