import { useState } from "react";
import styles from "./post-cover.module.css";

type PostCoverProps = {
  src: string;
  className?: string | undefined;
};

/** Decorative cover. Falls back to a space-colored gradient if the image fails. */
export default function PostCover({ src, className = "" }: PostCoverProps) {
  const [failed, setFailed] = useState(false);

  return (
    <div aria-hidden="true" className={`${styles.cover} ${className}`}>
      {!failed && (
        <img
          className={styles.image}
          src={src}
          alt=""
          loading="lazy"
          onError={() => setFailed(true)}
        />
      )}
    </div>
  );
}
