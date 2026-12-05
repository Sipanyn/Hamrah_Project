import type { InputHTMLAttributes, ReactNode } from "react";
import styles from "./input-field.module.css";

type TextInputProps = InputHTMLAttributes<HTMLInputElement> & {
  icon?: ReactNode;
  className?: string;
};

export default function TextInput({
  icon,
  className = "",
  disabled = false,
  ...inputProps
}: TextInputProps) {
  return (
    <div className={`${styles.field} ${disabled ? styles.disabled : ""} ${className}`}>
      {icon && <span className={styles.icon} aria-hidden="true">{icon}</span>}
      <input
        {...inputProps}
        className={styles.control}
        disabled={disabled}
      />
    </div>
  );
}
