import styles from "./member-social-links.module.css";

export type MemberSocialLinksData = {
  githubUrl: string;
  linkedinUrl: string;
  xUrl: string;
  websiteUrl: string;
};

type MemberSocialLinksProps = {
  title: string;
  links: MemberSocialLinksData;
};

const platforms = [
  { key: "githubUrl", label: "GitHub", icon: "github" },
  { key: "linkedinUrl", label: "LinkedIn", icon: "linkedin" },
  { key: "xUrl", label: "X", icon: "x" },
  { key: "websiteUrl", label: "Website", icon: "website" },
] as const;

function PlatformIcon({ name }: { name: (typeof platforms)[number]["icon"] }) {
  if (name === "github") {
    return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.55.1.76-.24.76-.53v-2.07c-3.1.67-3.76-1.32-3.76-1.32-.5-1.28-1.23-1.62-1.23-1.62-1.01-.69.08-.68.08-.68 1.12.08 1.7 1.15 1.7 1.15.99 1.69 2.59 1.2 3.22.92.1-.72.39-1.2.7-1.48-2.48-.28-5.08-1.24-5.08-5.52 0-1.22.44-2.21 1.15-2.99-.12-.28-.5-1.42.11-2.95 0 0 .94-.3 3.05 1.14a10.6 10.6 0 0 1 5.55 0c2.12-1.44 3.05-1.14 3.05-1.14.61 1.53.23 2.67.11 2.95.72.78 1.15 1.77 1.15 2.99 0 4.29-2.6 5.23-5.09 5.51.4.35.75 1.03.75 2.08V22c0 .3.2.64.77.53A11.1 11.1 0 0 0 12 .9Z" /></svg>;
  }
  if (name === "linkedin") {
    return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.45 20.45h-3.56v-5.58c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.13 1.44-2.13 2.94v5.68H9.35V9h3.42v1.56h.05a3.75 3.75 0 0 1 3.37-1.85c3.6 0 4.26 2.37 4.26 5.45v6.29ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12Zm1.78 13.02H3.56V9h3.56v11.45ZM22.22 0H1.77C.8 0 0 .77 0 1.72v20.56C0 23.23.8 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.72V1.72C24 .77 23.2 0 22.22 0Z" /></svg>;
  }
  if (name === "x") {
    return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M18.9 2H22l-6.8 7.8L23.2 22h-6.3L12 14.9 5.8 22H2.7l7.3-8.4L2.2 2h6.5l4.4 6.5L18.9 2Zm-1.1 18h1.7L7.7 3.9H5.9L17.8 20Z" /></svg>;
  }
  return <svg className={styles.outlineIcon} viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9.25" /><path d="M2.9 12h18.2M12 2.75c2.4 2.5 3.6 5.58 3.6 9.25s-1.2 6.75-3.6 9.25c-2.4-2.5-3.6-5.58-3.6-9.25S9.6 5.25 12 2.75Z" /></svg>;
}

export default function MemberSocialLinks({ title, links }: MemberSocialLinksProps) {
  const availableLinks = platforms.filter(({ key }) => Boolean(links[key].trim()));
  if (availableLinks.length === 0) return null;

  return (
    <nav className={styles.section} aria-label={title}>
      <p className={styles.title}>{title}</p>
      <ul className={styles.list}>
        {availableLinks.map(({ key, label, icon }) => (
          <li key={key}>
            <a className={styles.link} href={links[key]} target="_blank" rel="noreferrer">
              <PlatformIcon name={icon} />
              <span>{label}</span>
              <span className={styles.external} aria-hidden="true">↗</span>
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
