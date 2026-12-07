import { useState } from "react";
import { Link, useParams, useSearchParams } from "react-router";
import GlassButton from "@/components/button/glass-button";
import ExperienceTimeline from "@/components/experience-timeline/experience-timeline";
import ProjectCard from "@/components/project-card/project-card";
import SkillPill from "@/components/skill-pill/skill-pill";
import MemberSocialLinks from "@/components/member-social-links/member-social-links";
import AvailableBadge from "@/components/available-badge/available-badge";
import { usePreferences } from "@/preferences/preferences-context";
import { useTeamData } from "@/data/team-context";
import { useProjectsData } from "@/data/projects-context";
import projectsPlaceholder from "@/assets/projects/projects-placeholder.webp";
import styles from "./member-resume.module.css";
import NotFound from "../not-found/not-found";

const pageCopy = {
  en: {
    eyebrow: "TEAM MEMBER",
    skills: "Skills",
    experience: "Experience",
    projects: "Projects",
    socialLinks: "Find me online",
    back: "Back to the crew",
    resume: "Download CV",
    resumeComingSoon: "CV coming soon",
    notFound: "Crew member not found",
    loading: "Loading team member...",
    error: "The team member could not be loaded. Please try again later.",
    downloading: "Preparing CV...",
    pdfError: "Could not generate the CV. Please try again.",
  },
  fa: {
    eyebrow: "عضو تیم",
    skills: "مهارت‌ها",
    experience: "سوابق کاری",
    projects: "پروژه‌ها",
    socialLinks: "شبکه‌های اجتماعی",
    back: "بازگشت به اعضای تیم",
    resume: "دانلود رزومه",
    resumeComingSoon: "رزومه به‌زودی",
    notFound: "عضو تیم پیدا نشد",
    loading: "در حال بارگذاری اطلاعات عضو تیم...",
    error: "بارگذاری اطلاعات عضو تیم ممکن نشد. لطفاً بعداً دوباره تلاش کن.",
    downloading: "در حال آماده‌سازی رزومه...",
    pdfError: "ساخت رزومه ممکن نشد. لطفاً دوباره تلاش کن.",
  },
};

export default function MemberResume(): React.ReactElement {
  const { slug } = useParams();
  const { locale, theme } = usePreferences();
  const { members, status } = useTeamData();
  const { projects, status: projectsStatus } = useProjectsData();
  const [searchParams] = useSearchParams(); // moved up
  const [downloading, setDownloading] = useState(false); // moved up

  const member = members.find((candidate) => candidate.slug === slug);
  const copy = pageCopy[locale];
  const isPrint = searchParams.get("print") === "1";

  async function handleDownload() {
    if (!member) return;
    setDownloading(true);
    try {
      const res = await fetch(
        `/api/member-pdf?slug=${member.slug}&locale=${locale}&theme=${theme}`,
      );
      if (!res.ok) throw new Error("PDF failed");
      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `${member.slug}-cv.pdf`;
      a.click();
      URL.revokeObjectURL(url);
    } catch {
      alert(copy.pdfError);
    } finally {
      setDownloading(false);
    }
  }

  if (status === "loading") {
    return (
      <p className={styles.notFound} role="status">
        {copy.loading}
      </p>
    );
  }

  if (status === "error") {
    return (
      <p className={styles.notFound} role="alert">
        {copy.error}
      </p>
    );
  }

  if (!member) {
    return <NotFound />;
  }

  const memberProjects = projects.filter((project) =>
    project.authors.includes(member.slug),
  );
  const ready = status === "ready" && projectsStatus === "ready";

  return (
    <article className={styles.page} data-pdf-ready={ready ? "true" : "false"}>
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
          <MemberSocialLinks title={copy.socialLinks} links={member.socialLinks} />
          <div className="mt-4 flex flex-wrap items-center gap-3">
            {!isPrint && (
              <GlassButton
                type="button"
                size="md"
                onClick={handleDownload}
                disabled={downloading}
              >
                {downloading ? copy.downloading : copy.resume}
              </GlassButton>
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

      <section className={styles.skills} aria-labelledby="skills-title">
        <h2 id="skills-title" className={styles.sectionTitle}>
          {copy.skills}
        </h2>
        <div className={styles.skillList} role="list">
          {member.skills[locale].map((skill) => (
            <SkillPill key={skill} label={skill} role="listitem" />
          ))}
        </div>
      </section>

      <div className={styles.detailsGrid}>
        <ExperienceTimeline
          title={copy.experience}
          entries={member.experiences.map((entry) => ({
            period: entry.period[locale],
            company: entry.company[locale],
            role: entry.role[locale],
          }))}
        />
        <section
          className={styles.projectSection}
          aria-labelledby="projects-title"
        >
          <h2 id="projects-title" className={styles.sectionTitle}>
            {copy.projects}
          </h2>
          {projectsStatus === "loading" && (
            <p role="status">Loading projects…</p>
          )}
          {projectsStatus === "error" && (
            <p role="alert">Projects could not be loaded.</p>
          )}
          {projectsStatus === "ready" &&
            memberProjects.map((project) => (
              <ProjectCard
                key={project.slug}
                mission={project.mission[locale]}
                title={project.title[locale]}
                to={`/projects/${project.slug}`}
                image={project.cover || projectsPlaceholder}
                imageFit={project.cover ? "cover" : "contain"}
              />
            ))}
          {projectsStatus === "ready" && memberProjects.length === 0 && (
            <p>
              {locale === "fa" ? "پروژه‌ای ثبت نشده است." : "No projects yet."}
            </p>
          )}
        </section>
      </div>
    </article>
  );
}
