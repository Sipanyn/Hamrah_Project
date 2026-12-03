//----Blog Datas-----//

import type { Locale } from "../preferences/preferences-context";
import aliAvatar from "../assets/team/ali-ahmadi.png";
import saraAvatar from "../assets/team/sara-hosseini.png";
import rezaAvatar from "../assets/team/reza-karimi.png";
import shayanAvatar from "../assets/team/shayan-mohammadi.png";

/**
 * Shared journal data.
 *
 * NOTE: the post copy below is PLACEHOLDER text. The brief requires each member
 * to write their own ~250-word post (in Persian or English), so replace the
 * `intro` / `sections` of your post with your own writing.
 *
 * If the team later extracts a shared `src/data/members.ts`, only the `authors`
 * map needs to change: keep the slugs identical to `/team/:slug`.
 */

type Localized<T> = Record<Locale, T>;

export type AuthorSlug =
  | "ali-ahmadi"
  | "sara-hosseini"
  | "reza-karimi"
  | "shayan-mohammadi";

export type TagKey = "decision" | "bugfix" | "teamwork" | "design";

export type Author = {
  slug: AuthorSlug;
  name: Localized<string>;
  role: Localized<string>;
  avatar: string;
};

export type PostSection = {
  heading: string;
  paragraphs: string[];
};

export type Post = {
  slug: string;
  authorSlug: AuthorSlug;
  /** ISO date (UTC). Formatted per locale, Jalali for Persian. */
  publishedAt: string;
  tag: TagKey;
  /** Optional artwork in /public. A gradient shows if the file is missing. */
  cover: string;
  title: Localized<string>;
  excerpt: Localized<string>;
  intro: Localized<string[]>;
  sections: Localized<PostSection[]>;
};

export const authors: Record<AuthorSlug, Author> = {
  "ali-ahmadi": {
    slug: "ali-ahmadi",
    name: { en: "Ali Ahmadi", fa: "علی احمدی" },
    role: { en: "UI/UX Designer", fa: "طراح UI/UX" },
    avatar: aliAvatar,
  },
  "sara-hosseini": {
    slug: "sara-hosseini",
    name: { en: "Sara Hosseini", fa: "سارا حسینی" },
    role: { en: "Frontend Developer", fa: "توسعه‌دهنده فرانت‌اند" },
    avatar: saraAvatar,
  },
  "reza-karimi": {
    slug: "reza-karimi",
    name: { en: "Reza Karimi", fa: "رضا کریمی" },
    role: { en: "Product Manager", fa: "مدیر محصول" },
    avatar: rezaAvatar,
  },
  "shayan-mohammadi": {
    slug: "shayan-mohammadi",
    name: { en: "Shayan Mohammadi", fa: "شایان محمدی" },
    role: { en: "Backend Developer", fa: "توسعه‌دهنده بک‌اند" },
    avatar: shayanAvatar,
  },
};

export const tagLabels: Record<TagKey, Localized<string>> = {
  decision: { en: "Technical decision", fa: "تصمیم فنی" },
  bugfix: { en: "Bug fix", fa: "حل باگ" },
  teamwork: { en: "Team", fa: "تجربه تیمی" },
  design: { en: "Design", fa: "طراحی" },
};

export const posts: Post[] = [
  {
    slug: "why-react-router-v7",
    authorSlug: "sara-hosseini",
    publishedAt: "2026-11-27T00:00:00Z",
    tag: "decision",
    cover: "/images/blog/why-react-router-v7.webp",
    title: {
      en: "Why we picked React Router v7",
      fa: "چرا React Router نسخه ۷ را انتخاب کردیم",
    },
    excerpt: {
      en: "Nested layouts, URL params and shareable search state in one familiar package.",
      fa: "چیدمان تو در تو، پارامترهای آدرس و جستجوی قابل اشتراک، همه در یک بسته آشنا.",
    },
    intro: {
      en: [
        "We needed nested layouts, URL params and search params without extra glue. React Router v7 gave us all three in one familiar package.",
      ],
      fa: [
        "ما به چیدمان تو در تو، پارامترهای آدرس و پارامترهای جستجو نیاز داشتیم، آن هم بدون کد چسبان اضافه. React Router نسخه ۷ هر سه را در یک بسته آشنا به ما داد.",
      ],
    },
    sections: {
      en: [
        {
          heading: "What decided it",
          paragraphs: [
            "Our shared SiteLayout renders an Outlet, so every page inherits the header and footer for free.",
            "Search and filters live in the URL, which means a filtered list is a link you can share.",
          ],
        },
      ],
      fa: [
        {
          heading: "چه چیزی تصمیم را قطعی کرد",
          paragraphs: [
            "چیدمان مشترک سایت یک Outlet رندر می‌کند، پس هر صفحه هدر و فوتر را بدون هیچ کار اضافه‌ای می‌گیرد.",
            "جستجو و فیلترها در آدرس نگه داشته می‌شوند، یعنی یک فهرست فیلترشده خودش یک لینک قابل اشتراک است.",
          ],
        },
      ],
    },
  },
  {
    slug: "reload-404-bug",
    authorSlug: "shayan-mohammadi",
    publishedAt: "2026-11-28T00:00:00Z",
    tag: "bugfix",
    cover: "/images/blog/reload-404-bug.webp",
    title: {
      en: "The bug that turned every reload into a 404",
      fa: "باگی که هر Reload را به ۴۰۴ تبدیل می‌کرد",
    },
    excerpt: {
      en: "Everything worked locally. After deploying, deep links broke. Here is why.",
      fa: "روی سیستم خودمان همه‌چیز کار می‌کرد، اما بعد از انتشار لینک‌های عمیق خراب شدند. دلیلش این بود.",
    },
    intro: {
      en: [
        "Everything worked in development. Then we deployed, reloaded a page like /team/sara-hosseini, and the host answered with a 404 instead of our own page.",
      ],
      fa: [
        "در حالت توسعه همه‌چیز درست کار می‌کرد. بعد از انتشار، صفحه‌ای مثل /team/sara-hosseini را Reload کردیم و به‌جای صفحه خودمان، میزبان پاسخ ۴۰۴ داد.",
      ],
    },
    sections: {
      en: [
        {
          heading: "What was going on",
          paragraphs: [
            "The site is a single-page app, so only index.html really exists on the server. When the browser asks for a deep link, the host looks for a file with that name and finds nothing.",
            "The fix is a catch-all rewrite that serves index.html for every unknown path, so React Router can take over and render the right page, or our own 404.",
          ],
        },
      ],
      fa: [
        {
          heading: "چه اتفاقی می‌افتاد",
          paragraphs: [
            "سایت یک برنامه تک‌صفحه‌ای است، پس روی سرور فقط index.html واقعاً وجود دارد. وقتی مرورگر یک لینک عمیق را می‌خواهد، میزبان دنبال فایلی با همان نام می‌گردد و چیزی پیدا نمی‌کند.",
            "راه‌حل یک قانون بازنویسی فراگیر است که برای هر آدرس ناشناخته index.html را برمی‌گرداند تا React Router کنترل را به دست بگیرد و صفحه درست یا صفحه ۴۰۴ خودمان را نشان دهد.",
          ],
        },
      ],
    },
  },
  {
    slug: "splitting-the-work",
    authorSlug: "reza-karimi",
    publishedAt: "2026-11-29T00:00:00Z",
    tag: "teamwork",
    cover: "/images/blog/splitting-the-work.webp",
    title: {
      en: "How we split the work between four people",
      fa: "چطور کار را بین چهار نفر تقسیم کردیم",
    },
    excerpt: {
      en: "Four people, one site, two weeks: every member owns a visible slice of the product.",
      fa: "چهار نفر، یک سایت، دو هفته: هر عضو مالک یک بخش قابل‌دیدن از محصول است.",
    },
    intro: {
      en: [
        "Four people, one site, two weeks. It only works when everyone owns a visible slice of the product.",
      ],
      fa: [
        "چهار نفر، یک سایت، دو هفته. این روش فقط وقتی جواب می‌دهد که هر نفر مالک یک بخش قابل‌دیدن از محصول باشد.",
      ],
    },
    sections: {
      en: [
        {
          heading: "Splitting by section",
          paragraphs: [
            "We divided the site by section (home, team, projects and journal) instead of by layer. Each person can ship a full page end to end.",
            "Shared pieces like the layout, cards and design tokens went through pull requests so nobody was surprised.",
          ],
        },
      ],
      fa: [
        {
          heading: "تقسیم بر اساس بخش",
          paragraphs: [
            "سایت را بر اساس بخش (خانه، تیم، پروژه‌ها و ژورنال) تقسیم کردیم، نه بر اساس لایه. هر نفر می‌تواند یک صفحه را از ابتدا تا انتها تحویل دهد.",
            "بخش‌های مشترک مثل چیدمان، کارت‌ها و توکن‌های طراحی از مسیر Pull Request رد شدند تا کسی غافلگیر نشود.",
          ],
        },
      ],
    },
  },
  {
    slug: "glass-ui-in-both-themes",
    authorSlug: "ali-ahmadi",
    publishedAt: "2026-11-30T00:00:00Z",
    tag: "design",
    cover: "/images/blog/glass-ui-in-both-themes.webp",
    title: {
      en: "Designing glass that survives both themes",
      fa: "طراحی شیشه‌ای که در هر دو پوسته می‌ماند",
    },
    excerpt: {
      en: "Frosted glass shines on a dark galaxy and can vanish on a light page. One surface, two themes.",
      fa: "شیشه مات روی کهکشان تاریک می‌درخشد و روی صفحه روشن ممکن است گم شود. یک سطح، دو پوسته.",
    },
    intro: {
      en: [
        "Frosted glass looks great on a dark galaxy and can disappear on a light page. We needed one surface that holds up in both.",
      ],
      fa: [
        "شیشه مات روی یک کهکشان تاریک عالی به نظر می‌رسد و روی صفحه روشن ممکن است ناپدید شود. ما سطحی می‌خواستیم که در هر دو حالت دوام بیاورد.",
      ],
    },
    sections: {
      en: [
        {
          heading: "Tokens over hard-coded colors",
          paragraphs: [
            "Every surface reads its fill, edge and shadow from CSS variables, and the dark theme only swaps the values.",
            "That way a new card inherits the look automatically, and the theme toggle never needs component-level logic.",
          ],
        },
      ],
      fa: [
        {
          heading: "توکن به‌جای رنگ ثابت",
          paragraphs: [
            "هر سطح رنگ پس‌زمینه، لبه و سایه‌اش را از متغیرهای CSS می‌خواند و پوسته تاریک فقط مقادیر را عوض می‌کند.",
            "به این ترتیب هر کارت جدید ظاهر را خودکار به ارث می‌برد و دکمه تغییر پوسته به منطق داخل کامپوننت نیاز ندارد.",
          ],
        },
      ],
    },
  },
];

export function getPost(slug: string | undefined): Post | undefined {
  return posts.find((post) => post.slug === slug);
}

/** Newest first. Pass `limit` to take only the latest N. */
export function getLatestPosts(limit?: number): Post[] {
  const sorted = [...posts].sort(
    (a, b) => Date.parse(b.publishedAt) - Date.parse(a.publishedAt),
  );
  return limit === undefined ? sorted : sorted.slice(0, limit);
}

export function getRelatedPosts(slug: string, limit = 3): Post[] {
  return getLatestPosts()
    .filter((post) => post.slug !== slug)
    .slice(0, limit);
}

export function formatDate(iso: string, locale: Locale): string {
  const tag = locale === "fa" ? "fa-IR-u-ca-persian" : "en-US";
  return new Intl.DateTimeFormat(tag, {
    year: "numeric",
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  }).format(new Date(iso));
}

export function getReadingMinutes(post: Post, locale: Locale): number {
  const text = [
    ...post.intro[locale],
    ...post.sections[locale].flatMap((section) => [
      section.heading,
      ...section.paragraphs,
    ]),
  ].join(" ");
  const words = text.split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 200));
}
