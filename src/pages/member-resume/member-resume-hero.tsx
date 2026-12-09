import { Link } from "react-router";
import GlassButton from "@/components/button/glass-button";
import MemberSocialLinks from "@/components/member-social-links/member-social-links";
import AvailableBadge from "@/components/available-badge/available-badge";
import type { TeamMember } from "@/data/team-types";
import type { Locale } from "@/data/blog-types";
import styles from "./member-resume.module.css";

type Copy = {
  eyebrow: string;
  resume: string;
  print: string;
  downloading: string;
  back: string;
  socialLinks: string;
};

type Props = {
  member: TeamMember;
  locale: Locale;
  copy: Copy;
  isPrint: boolean;
  downloading: boolean;
  onDownload: () => void;
};

export default function MemberResumeHero({
  member,
  locale,
  copy,
  isPrint,
  downloading,
  onDownload,
}: Props) {
  return (
    <>
      {!isPrint && (
        <Link to="/team" className={styles.backLink}>
          {copy.back}
        </Link>
      )}

      <section className={styles.hero} aria-labelledby="member-name">
        <div className={styles.intro}>
          <p className={styles.eyebrow}>{copy.eyebrow}</p>
          <h1 id="member-name" className={styles.name}>
            {member.name[locale]}
          </h1>
          <p className={styles.role}>{member.role[locale]}</p>

          {member.bio[locale] && (
            <p className={styles.bio}>{member.bio[locale]}</p>
          )}

          <MemberSocialLinks
            title={copy.socialLinks}
            links={member.socialLinks}
          />

          <div className="mt-4 flex flex-wrap items-center gap-3">
            {!isPrint && (
              <>
                <GlassButton
                  type="button"
                  size="md"
                  onClick={onDownload}
                  disabled={downloading}
                >
                  {downloading ? copy.downloading : copy.resume}
                </GlassButton>
                <GlassButton
                  type="button"
                  size="md"
                  onClick={() => window.print()}
                >
                  {copy.print}
                </GlassButton>
              </>
            )}

            {member.available && <AvailableBadge locale={locale} />}
          </div>
        </div>

        <div className={styles.portraitWrap}>
          <img
            className={styles.portrait}
            src={member.avatar}
            alt={member.name[locale]}
          />
        </div>
      </section>
    </>
  );
}
