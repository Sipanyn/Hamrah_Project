import { Link } from "react-router";
import type { CSSProperties } from "react";
import GlassSurface from "@/components/surface/glass-surface";
import AvailableBadge from "@/components/available-badge/available-badge";
import styles from "./member-card.module.css";

type MemberCardProps = {
  name: string;
  role: string;
  image: string;
  to: string;
  className?: string | undefined;
  style?: CSSProperties | undefined;
  compact?: boolean;
  available?: boolean;
  locale: "en" | "fa";
};

export default function MemberCard({
  name,
  role,
  image,
  to,
  className = "",
  style,
  compact = false,
  available = false,
  locale,
}: MemberCardProps) {
  return (
    <Link
      to={to}
      style={style}
      className={`group block rounded-card text-text no-underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-nova-orange focus-visible:outline-offset-4 ${className}`}
    >
      <GlassSurface interactive className="rounded-card">
        <div
          className={`${styles.availabilityRow} ${available ? "" : styles.availabilityRowEmpty}`}
          aria-hidden={!available}
        >
          <AvailableBadge locale={locale} className={styles.availabilityBadge ?? ""} />
        </div>
        <div className={styles.portrait}>
          <img
            src={image}
            alt={name}
            className={`${styles.portraitImage} aspect-[4/3] w-full object-cover object-top`}
          />
        </div>
        <div
          className={`${styles.details} ${compact ? styles.compactDetails : "p-4"}`}
        >
          <div className="flex items-end justify-between gap-3">
            <div className="min-w-0">
              <h2
                className={`truncate font-medium text-text ${compact ? styles.compactName : "text-sm"}`}
              >
                {name}
              </h2>
              <p className="mt-1 text-meta text-text-secondary">{role}</p>
            </div>
            <span
              aria-hidden="true"
              className={`inline-block shrink-0 leading-none text-text-secondary transition-transform group-hover:-translate-y-0.5 rtl:-scale-x-100 ${compact ? styles.compactArrow : "text-base"}`}
            >
              ↗
            </span>
          </div>
        </div>
      </GlassSurface>
    </Link>
  );
}
