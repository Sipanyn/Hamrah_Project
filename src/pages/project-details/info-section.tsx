import styles from "./project-details.module.css";

type InfoSectionProps = {
  id: string;
  title: string;
  text: string;
};

export default function InfoSection({
  id,
  title,
  text,
}: InfoSectionProps): React.ReactElement {
  return (
    <section aria-labelledby={`${id}-title`}>
      <h2 id={`${id}-title`} className={styles.sectionTitle}>
        {title}
      </h2>
      <p className={styles.text}>{text}</p>
    </section>
  );
}