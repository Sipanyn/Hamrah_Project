type Project = {
  mission: string;
  title: string;
  owner: string;
  to: string;
  image?: string;
};

type LocaleLabels = {
  eyebrowIndex: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  description: string;
  viewAll: string;
  previous: string;
  next: string;
  projects: Project[];
};

export const labels: Record<"en" | "fa", LocaleLabels> = {
  en: {
    eyebrowIndex: "02",
    eyebrow: "OUR MISSION",
    title: "Four projects.",
    subtitle: "Infinite Possibilities.",
    description: "From ideas to impact — explore our creations.",
    viewAll: "View All Projects",
    previous: "Previous project",
    next: "Next project",
    projects: [
      { mission: "MISSION 004", title: "Martify", owner: "Nova Team", to: "/projects" },
      { mission: "MISSION 001", title: "SuperMart", owner: "Nova Team", to: "/projects" },
      { mission: "MISSION 002", title: "ShopSphere", owner: "Nova Team", to: "/projects" },
      { mission: "MISSION 003", title: "Nova Studio", owner: "Nova Team", to: "/projects" },
    ],
  },
  fa: {
    eyebrowIndex: "۰۲",
    eyebrow: "مأموریت ما",
    title: "چهار پروژه.",
    subtitle: "بی‌نهایت امکان.",
    description: "از ایده تا تأثیر؛ پروژه‌های ما را کشف کنید.",
    viewAll: "مشاهده همه پروژه‌ها",
    previous: "پروژه قبلی",
    next: "پروژه بعدی",
    projects: [
      { mission: "مأموریت ۰۰۴", title: "Martify", owner: "تیم نوا", to: "/projects" },
      { mission: "مأموریت ۰۰۱", title: "SuperMart", owner: "تیم نوا", to: "/projects" },
      { mission: "مأموریت ۰۰۲", title: "ShopSphere", owner: "تیم نوا", to: "/projects" },
      { mission: "مأموریت ۰۰۳", title: "Nova Studio", owner: "تیم نوا", to: "/projects" },
    ],
  },
};