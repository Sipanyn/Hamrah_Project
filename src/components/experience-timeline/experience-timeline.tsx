import styles from "./experience-timeline.module.css";

type ExperienceTimelineProps = {
  title: string;
  entries: Array<{
    period: string;
    company: string;
    role: string;
  }>;
  className?: string;
};

export default function ExperienceTimeline({
  title,
  entries,
  className = "",
}: ExperienceTimelineProps) {
  return (
    <section className={`${styles.section} ${className}`}>
      <h2 className={styles.title}>{title}</h2>
      <ol className={styles.list}>
        {entries.map((entry, index) => (
          <li className={styles.entry} key={`${entry.company}-${entry.period}-${index}`}>
            <span className={styles.marker} aria-hidden="true" />
            <p className={styles.period}>{entry.period}</p>
            <div className={styles.details}>
              <h3 className={styles.company}>{entry.company}</h3>
              <p className={styles.role}>{entry.role}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
