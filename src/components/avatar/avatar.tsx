import styles from "./avatar.module.css";

type AvatarProps = {
  image: string;
  name: string;
  role: string;
  className?: string;
};

export default function Avatar({ image, name, role, className = "" }: AvatarProps) {
  return (
    <div className={`${styles.profile} ${className}`}>
      <img className={styles.image} src={image} alt={name} />
      <div className={styles.details}>
        <p className={styles.name}>{name}</p>
        <p className={styles.role}>{role}</p>
      </div>
    </div>
  );
}
