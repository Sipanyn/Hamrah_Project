import { Link } from "react-router";
import { usePreferences } from "@/preferences/preferences-context";
import { useTeamData } from "@/data/team-context";
import styles from "./project-details.module.css";

type ContributorListProps = {
  title: string;
  slugs: string[];
};

export default function ContributorList({
  title,
  slugs,
}: ContributorListProps): React.ReactElement {
  const { locale } = usePreferences();
  const { members } = useTeamData();
  const membersBySlug = new Map(members.map((member) => [member.slug, member]));

  return (
    <section aria-labelledby="contributors-title">
      <h2 id="contributors-title" className={styles.sectionTitle}>
        {title}
      </h2>
      <ul className={styles.avatars}>
        {slugs.map((slug) => {
          const member = membersBySlug.get(slug);
          if (!member) return null;
          const name = member.name[locale];
          return (
            <li key={slug}>
              <Link to={`/team/${slug}`} title={name} aria-label={name}>
                <img className={styles.avatar} src={member.avatar} alt="" />
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
