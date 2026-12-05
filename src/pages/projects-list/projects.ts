import type { Locale } from "../../preferences/preferences-context";
import type { AuthorSlug } from "../../data/posts";

type Localized<T> = Record<Locale, T>;

export type Project = {
  // --- used by the list card ---
  id: number;
  mission: string;
  title: string;
  owner: string;
  category: string;
  // --- used by the details page (/projects/:id) ---
  headline: Localized<string>;
  tagline: Localized<string>;
  tech: string[];
  challenge: Localized<string>;
  solution: Localized<string>;
  features: Localized<string[]>;
  /** Slugs match the `authors` map in data/posts and `/team/:slug`. */
  contributors: AuthorSlug[];
  links: { demo: string; github: string };
};

// TODO: replace the placeholder text of projects 2-4 with their real content.
const comingSoon: Localized<string> = {
  en: "Details coming soon.",
  fa: "جزئیات به‌زودی اضافه می‌شود.",
};

export const projects: Project[] = [
  {
    id: 1,
    mission: "Mission 001",
    title: "SuperMart",
    owner: "Project by Member Name",
    category: "Retail",
    headline: { en: "Supermarket Analytics", fa: "تحلیل‌گر سوپرمارکت" },
    tagline: {
      en: "Intelligent insights for smarter retail decisions.",
      fa: "بینش هوشمند برای تصمیم‌های بهتر در خرده‌فروشی.",
    },
    tech: ["React", "TypeScript", "Python", "Machine Learning"],
    challenge: {
      en: "Help retailers understand customer behavior and optimize their operations in real-time.",
      fa: "کمک به خرده‌فروشان برای درک رفتار مشتریان و بهینه‌سازی عملیات به‌صورت لحظه‌ای.",
    },
    solution: {
      en: "An advanced analytics dashboard powered by ML and sophisticated data processing.",
      fa: "یک داشبورد تحلیلی پیشرفته مبتنی بر یادگیری ماشین و پردازش داده‌ی پیچیده.",
    },
    features: {
      en: ["Real-time analytics", "Predictive insights", "Interactive dashboard"],
      fa: ["تحلیل لحظه‌ای", "پیش‌بینی هوشمند", "داشبورد تعاملی"],
    },
    contributors: ["ali-ahmadi", "sara-hosseini", "reza-karimi", "shayan-mohammadi"],
    links: { demo: "https://example.com", github: "https://github.com" }, // TODO: real links
  },
  {
    id: 2,
    mission: "Mission 002",
    title: "MegaMart",
    owner: "Project by Member Name",
    category: "Retail",
    headline: { en: "MegaMart", fa: "MegaMart" },
    tagline: comingSoon,
    tech: [],
    challenge: comingSoon,
    solution: comingSoon,
    features: { en: [], fa: [] },
    contributors: ["reza-karimi"],
    links: { demo: "https://example.com", github: "https://github.com" },
  },
  {
    id: 3,
    mission: "Mission 003",
    title: "ShopSphere",
    owner: "Project by Member Name",
    category: "E-commerce",
    headline: { en: "ShopSphere", fa: "ShopSphere" },
    tagline: comingSoon,
    tech: [],
    challenge: comingSoon,
    solution: comingSoon,
    features: { en: [], fa: [] },
    contributors: ["shayan-mohammadi"],
    links: { demo: "https://example.com", github: "https://github.com" },
  },
  {
    id: 4,
    mission: "Mission 004",
    title: "Martify",
    owner: "Project by Member Name",
    category: "Platform",
    headline: { en: "Martify", fa: "Martify" },
    tagline: comingSoon,
    tech: [],
    challenge: comingSoon,
    solution: comingSoon,
    features: { en: [], fa: [] },
    contributors: ["ali-ahmadi"],
    links: { demo: "https://example.com", github: "https://github.com" },
  },
];