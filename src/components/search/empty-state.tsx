import GlassButton from "@/components/button/glass-button";
import styles from "./empty-state.module.css";

type Props = {
  title: string;
  text: string;
  actionLabel: string;
  onAction: () => void;
};

export default function EmptyState({ title, text, actionLabel, onAction }: Props) {
  return (
    <div className={styles.root} role="status">
      <h2 className={styles.title}>{title}</h2>
      <p className={styles.text}>{text}</p>
      <GlassButton type="button" size="md" onClick={onAction}>
        {actionLabel}
      </GlassButton>
    </div>
  );
}
