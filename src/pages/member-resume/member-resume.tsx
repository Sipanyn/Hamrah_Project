import { Link, useParams } from "react-router";
import GlassButton from "../../components/button/glass-button";
import ExperienceTimeline from "../../components/experience-timeline/experience-timeline";
import ProjectCard from "../../components/project-card/project-card";
import SkillPill from "../../components/skill-pill/skill-pill";
import { usePreferences } from "../../preferences/preferences-context";
import aliPortrait from "../../assets/team/portraits/ali-ahmadi.webp";
import saraPortrait from "../../assets/team/portraits/sara-hosseini.webp";
import rezaPortrait from "../../assets/team/portraits/reza-karimi.webp";
import shayanPortrait from "../../assets/team/portraits/shayan-mohammadi.webp";
import projectPreview from "/images/hero/hero.webp";
import styles from "./member-resume.module.css";
import NotFound from "../not-found/not-found";

type LocalizedText = { en: string; fa: string };

type CrewMember = {
  name: string;
  role: LocalizedText;
  bio: LocalizedText;
  portrait: string;
  cv: string | null;
  skills: string[];
  experience: Array<{
    period: LocalizedText;
    company: LocalizedText;
    role: LocalizedText;
  }>;
  project: {
    id: number;
    mission: LocalizedText;
    title: string;
  };
};

const members: Record<string, CrewMember> = {
  "ali-ahmadi": {
    name: "Ali Ahmadi",
    role: { en: "UI/UX Designer", fa: "طراح رابط و تجربه کاربری" },
    bio: {
      en: "Passionate about creating intuitive user experiences with a focus on accessibility and visual hierarchy.",
      fa: "علاقه‌مند به طراحی تجربه‌های کاربری ساده و قابل‌دسترس با تمرکز بر سلسله‌مراتب بصری.",
    },
    portrait: aliPortrait,
    cv: null,
    skills: ["Figma", "UI/UX", "Prototyping", "Design Systems"],
    experience: [
      {
        period: { en: "2024 — Present", fa: "۱۴۰۳ — اکنون" },
        company: { en: "NOVA Team", fa: "تیم نوا" },
        role: { en: "UI/UX Designer", fa: "طراح رابط و تجربه کاربری" },
      },
    ],
    project: {
      id: 4,
      mission: { en: "Mission 004", fa: "مأموریت ۰۰۴" },
      title: "Martify",
    },
  },
  "sara-hosseini": {
    name: "Sara Hosseini",
    role: { en: "Frontend Developer", fa: "توسعه‌دهنده فرانت‌اند" },
    bio: {
      en: "Passionate about building beautiful, performant, and accessible web experiences.",
      fa: "علاقه‌مند به ساخت تجربه‌های وب زیبا، سریع و قابل‌دسترس.",
    },
    portrait: saraPortrait,
    cv: "/documents/sara-hosseini-cv.pdf",
    skills: ["React", "TypeScript", "Next.js", "Tailwind CSS", "UI/UX"],
    experience: [
      {
        period: { en: "2024 — Present", fa: "۱۴۰۳ — اکنون" },
        company: { en: "NOVA Team", fa: "تیم نوا" },
        role: { en: "Frontend Developer", fa: "توسعه‌دهنده فرانت‌اند" },
      },
      {
        period: { en: "2022 — 2024", fa: "۱۴۰۱ — ۱۴۰۳" },
        company: { en: "Digital Studio", fa: "استودیوی دیجیتال" },
        role: { en: "Frontend Developer", fa: "توسعه‌دهنده فرانت‌اند" },
      },
    ],
    project: {
      id: 1,
      mission: { en: "Mission 001", fa: "مأموریت ۰۰۱" },
      title: "SuperMart",
    },
  },
  "reza-karimi": {
    name: "Reza Karimi",
    role: { en: "Product Manager", fa: "مدیر محصول" },
    bio: {
      en: "Bridges the gap between design, engineering, and business to deliver thoughtful products.",
      fa: "پیونددهنده‌ی طراحی، مهندسی و کسب‌وکار برای ساخت محصولاتی هدفمند.",
    },
    portrait: rezaPortrait,
    cv: null,
    skills: ["Product Strategy", "Agile", "Research", "Analytics"],
    experience: [
      {
        period: { en: "2024 — Present", fa: "۱۴۰۳ — اکنون" },
        company: { en: "NOVA Team", fa: "تیم نوا" },
        role: { en: "Product Manager", fa: "مدیر محصول" },
      },
    ],
    project: {
      id: 2,
      mission: { en: "Mission 002", fa: "مأموریت ۰۰۲" },
      title: "MegaMart",
    },
  },
  "shayan-mohammadi": {
    name: "Shayan Mohammadi",
    role: { en: "Backend Developer", fa: "توسعه‌دهنده بک‌اند" },
    bio: {
      en: "Builds reliable backend services and scalable systems for the team’s projects.",
      fa: "سرویس‌های بک‌اند قابل‌اعتماد و سامانه‌های مقیاس‌پذیر برای پروژه‌های تیم می‌سازد.",
    },
    portrait: shayanPortrait,
    cv: null,
    skills: ["Node.js", "TypeScript", "APIs", "Databases"],
    experience: [
      {
        period: { en: "2024 — Present", fa: "۱۴۰۳ — اکنون" },
        company: { en: "NOVA Team", fa: "تیم نوا" },
        role: { en: "Backend Developer", fa: "توسعه‌دهنده بک‌اند" },
      },
    ],
    project: {
      id: 3,
      mission: { en: "Mission 003", fa: "مأموریت ۰۰۳" },
      title: "ShopSphere",
    },
  },
};

const pageCopy = {
  en: {
    eyebrow: "TEAM MEMBER",
    skills: "Skills",
    experience: "Experience",
    projects: "Projects",
    back: "Back to the crew",
    resume: "Download CV",
    resumeComingSoon: "CV coming soon",
    notFound: "Crew member not found",
  },
  fa: {
    eyebrow: "عضو تیم",
    skills: "مهارت‌ها",
    experience: "سوابق کاری",
    projects: "پروژه‌ها",
    back: "بازگشت به اعضای تیم",
    resume: "دانلود رزومه",
    resumeComingSoon: "رزومه به‌زودی",
    notFound: "عضو تیم پیدا نشد",
  },
};

export default function MemberResume(): React.ReactElement {
  const { slug } = useParams();
  const { locale } = usePreferences();
  const member = members[slug ?? ""];
  const copy = pageCopy[locale];

  if (!member) {
    return <NotFound />;
  }

  return (
    <article className={styles.page}>
      <Link to="/team" className={styles.backLink}>
        <span aria-hidden="true">↖</span>
        {copy.back}
      </Link>

      <section className={styles.hero} aria-labelledby="member-name">
        <div className={styles.intro}>
          <p className={styles.eyebrow}>{copy.eyebrow}</p>
          <h1 id="member-name" className={styles.name}>
            {member.name}
          </h1>
          <p className={styles.role}>{member.role[locale]}</p>
          <p className={styles.bio}>{member.bio[locale]}</p>
          {member.cv ? (
            <a
              className="glass-button inline-flex items-center justify-center gap-2 rounded-full px-4 py-2 text-sm leading-none text-[var(--text)]"
              href={member.cv}
              target="_blank"
              rel="noreferrer"
            >
              <span className="glass-button__content">
                {copy.resume}
                <span aria-hidden="true">↓</span>
              </span>
            </a>
          ) : (
            <GlassButton type="button" size="md" disabled>
              {copy.resumeComingSoon}
              <span aria-hidden="true">↓</span>
            </GlassButton>
          )}
        </div>
        <div className={styles.portraitWrap}>
          <img
            className={styles.portrait}
            src={member.portrait}
            alt={member.name}
          />
        </div>
      </section>

      <section className={styles.skills} aria-labelledby="skills-title">
        <h2 id="skills-title" className={styles.sectionTitle}>
          {copy.skills}
        </h2>
        <div className={styles.skillList} role="list">
          {member.skills.map((skill) => (
            <SkillPill key={skill} label={skill} role="listitem" />
          ))}
        </div>
      </section>

      <div className={styles.detailsGrid}>
        <ExperienceTimeline
          title={copy.experience}
          entries={member.experience.map((entry) => ({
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
          <ProjectCard
            mission={member.project.mission[locale]}
            title={member.project.title}
            to={`/projects/${member.project.id}`}
            image={projectPreview}
          />
        </section>
      </div>
    </article>
  );
}
