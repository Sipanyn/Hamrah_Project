import { NavLink } from "react-router";
import { labels, navLinkClass } from "./site-header.copy";

type Props = { locale: "en" | "fa"; mobile?: boolean; onNavigate?: () => void };

export default function SiteNavLinks({ locale, mobile = false, onNavigate }: Props) {
  const t = labels[locale];
  const links: { to: string; label: string; end?: boolean }[] = [
    { to: "/", label: t.home, end: true }, { to: "/team", label: t.team },
    { to: "/projects", label: t.projects }, { to: "/blog", label: t.journal },
    { to: "/contact", label: t.contact },
  ];
  return <>
    {links.map((link) => <NavLink key={link.to} to={link.to} end={link.end ?? false}
      className={navLinkClass} onClick={mobile ? onNavigate : undefined}>{link.label}</NavLink>)}
  </>;
}
