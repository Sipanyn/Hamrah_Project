import type { ButtonHTMLAttributes } from "react";
import GlassButton from "./glass-button";
import styles from "./search-button.module.css";

type SearchButtonProps = Omit<
  ButtonHTMLAttributes<HTMLButtonElement>,
  "children" | "aria-label"
> & {
  label: string;
};

export default function SearchButton({
  label,
  type = "submit",
  className = "",
  ...buttonProps
}: SearchButtonProps) {
  return (
    <GlassButton
      {...buttonProps}
      type={type}
      aria-label={label}
      title={label}
      size="sm"
      className={`${styles.button} ${className}`}
    >
      <svg
        aria-hidden="true"
        className={styles.icon}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <circle cx="10.8" cy="10.8" r="6.3" />
        <path d="m15.4 15.4 4.2 4.2" />
      </svg>
    </GlassButton>
  );
}
