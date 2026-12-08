import styles from "./empty-state.module.css";

type Props = {
  text: string;
  tone?: "status" | "alert";
};

export default function StatusMessage({ text, tone = "status" }: Props) {
  return (
    <div className={styles.root} role={tone}>
      <p className={styles.text}>{text}</p>
    </div>
  );
}
