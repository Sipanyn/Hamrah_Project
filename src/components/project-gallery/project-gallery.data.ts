type LocaleLabels = {
  eyebrowIndex: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  description: string;
  viewAll: string;
  previous: string;
  next: string;
  loading: string;
  error: string;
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
    loading: "Loading projects…",
    error: "The projects could not be loaded. Please try again later.",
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
    loading: "در حال بارگذاری پروژه‌ها…",
    error: "بارگذاری پروژه‌ها ممکن نشد. لطفاً بعداً دوباره تلاش کنید.",
  },
};
