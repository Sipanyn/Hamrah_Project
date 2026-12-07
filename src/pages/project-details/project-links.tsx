import GlassButton from "@/components/button/glass-button";
import styles from "./project-details.module.css";

type ProjectLinksProps = {
  title: string;
  demo: { label: string; href: string };
  github: { label: string; href: string };
};

export default function ProjectLinks({
  title,
  demo,
  github,
}: ProjectLinksProps): React.ReactElement {
  return (
    <section aria-labelledby="links-title">
      <h2 id="links-title" className={styles.sectionTitle}>
        {title}
      </h2>
      <div className={styles.links}>
        {[demo, github].filter(({ href }) => Boolean(href)).map(({ label, href }) => (
          <GlassButton key={label} to={href} target="_blank" rel="noreferrer" size="lg">
            {label}
            <span className={styles.external} aria-hidden="true">↗</span>
          </GlassButton>
        ))}
      </div>
    </section>
  );
}
