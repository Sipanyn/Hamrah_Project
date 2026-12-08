export const copy = {
  en: {
    title: "Projects", placeholder: "Search projects...", searchLabel: "Search projects",
    memberFilterLabel: "Filter projects by team member", tagFilterLabel: "Filter projects by technology",
    all: "All", emptyTitle: "No projects found.",
    emptyText: "Try a different word, or clear the filters.", clear: "Clear filters",
    loading: "Loading projects…", error: "Projects could not be loaded. Please try again later.",
    count: (n: number) => `${n} ${n === 1 ? "project" : "projects"} found`,
  },
  fa: {
    title: "پروژه‌ها", placeholder: "جستجو در پروژه‌ها...", searchLabel: "جستجو در پروژه‌ها",
    memberFilterLabel: "فیلتر پروژه‌ها بر اساس عضو تیم", tagFilterLabel: "فیلتر پروژه‌ها بر اساس فناوری",
    all: "همه", emptyTitle: "پروژه‌ای پیدا نشد.",
    emptyText: "کلمهٔ دیگری امتحان کن یا فیلترها را پاک کن.", clear: "پاک کردن فیلترها",
    loading: "در حال بارگذاری پروژه‌ها…", error: "بارگذاری پروژه‌ها ممکن نشد. لطفاً بعداً دوباره تلاش کن.",
    count: (n: number) => `${n.toLocaleString("fa-IR")} پروژه پیدا شد`,
  },
} as const;
