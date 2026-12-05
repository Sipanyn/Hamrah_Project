import { Link } from "react-router";
import { usePreferences } from "../../preferences/preferences-context";
import { authors, type AuthorSlug } from "../../data/posts";
import styles from "./project-details.module.css";

type ContributorListProps = {
  title: string;
  slugs: AuthorSlug[];
};

export default function ContributorList({
  title,
  slugs,
}: ContributorListProps): React.ReactElement {
  const { locale } = usePreferences();

  return (
    <section aria-labelledby="contributors-title">
      <h2 id="contributors-title" className={styles.sectionTitle}>
        {title}
      </h2>
      <ul className={styles.avatars}>
        {slugs.map((slug) => {
          const name = authors[slug].name[locale];
          return (
            <li key={slug}>
              <Link to={`/team/${slug}`} title={name} aria-label={name}>
                <img className={styles.avatar} src={authors[slug].avatar} alt="" />
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}