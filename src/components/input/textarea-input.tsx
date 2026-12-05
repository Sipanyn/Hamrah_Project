import type { ReactNode, TextareaHTMLAttributes } from "react";
import styles from "./input-field.module.css";

type TextareaInputProps = TextareaHTMLAttributes<HTMLTextAreaElement> & {
  icon?: ReactNode;
  className?: string;
};

export default function TextareaInput({
  icon,
  className = "",
  disabled = false,
  ...textareaProps
}: TextareaInputProps) {
  return (
    <div className={`${styles.field} ${styles.multiline} ${disabled ? styles.disabled : ""} ${className}`}>
      {icon && <span className={styles.icon} aria-hidden="true">{icon}</span>}
      <textarea
        {...textareaProps}
        className={`${styles.control} ${styles.textarea}`}
        disabled={disabled}
      />
    </div>
  );
}
