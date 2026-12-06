import { useParams } from "react-router";
import { usePreferences } from "@/preferences/preferences-context";
import { projects } from "@/pages/projects-list/projects";
import { pageCopy } from "./Project-details.data";
import ProjectHero from "./project-hero";
import InfoSection from "./info-section";
import FeatureList from "./Feature-List";
import ContributorList from "./contributor-list";
import ProjectLinks from "./project-links";
import styles from "./project-details.module.css";
import NotFound from "@/pages/not-found/not-found";

const ProjectDetails = (): React.ReactElement => {
  const { id } = useParams();
  const { locale } = usePreferences();
  const copy = pageCopy[locale];
  const project = projects.find((p) => String(p.id) === id);

  if (!project) return <NotFound />;

  return (
    <article className={styles.page}>
      <ProjectHero
        backLabel={copy.back}
        title={project.headline[locale]}
        tagline={project.tagline[locale]}
        tech={project.tech}
      />

      <div className={styles.grid}>
        <div className={styles.main}>
          <InfoSection id="challenge" title={copy.challenge} text={project.challenge[locale]} />
          <InfoSection id="solution" title={copy.solution} text={project.solution[locale]} />
          <FeatureList title={copy.features} items={project.features[locale]} />
        </div>

        <aside className={styles.side}>
          <ContributorList title={copy.contributors} slugs={project.contributors} />
          <ProjectLinks
            title={copy.links}
            demo={{ label: copy.demo, href: project.links.demo }}
            github={{ label: copy.github, href: project.links.github }}
          />
        </aside>
      </div>
    </article>
  );
};

export default ProjectDetails;