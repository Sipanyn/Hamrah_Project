import styles from "./project-details.module.css";

type FeatureListProps = {
  title: string;
  items: string[];
};

export default function FeatureList({
  title,
  items,
}: FeatureListProps): React.ReactElement | null {
  if (items.length === 0) return null;

  return (
    <section aria-labelledby="features-title">
      <h2 id="features-title" className={styles.sectionTitle}>
        {title}
      </h2>
      <ul className={styles.features}>
        {items.map((item) => (
          <li key={item}>
            <svg
              className={styles.check}
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M4 12.5l5 5L20 6.5" />
            </svg>
            {item}
          </li>
        ))}
      </ul>
    </section>
  );
}