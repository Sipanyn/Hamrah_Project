import { usePreferences } from "@/preferences/preferences-context";
import GlassButton from "@/components/button/glass-button";
import styles from "./about-nova.module.css";

const copy = {
  en: {
    eyebrow: "ABOUT NOVA",
    title: "Four minds. One universe.",
    intro:
      "NOVA is an independent creative team bringing design, technology, and thoughtful ideas together to make digital experiences that feel clear, useful, and human.",
    missionLabel: "OUR MISSION",
    missionTitle: "Make good ideas matter.",
    mission:
      "We turn ambitious ideas into purposeful digital products. By combining careful design with solid engineering, we make technology easier to understand, more enjoyable to use, and ready to grow.",
    approachLabel: "HOW WE WORK",
    approachTitle: "Different perspectives, shared direction.",
    approach:
      "Each of us brings a different strength and point of view. We ask questions, share what we know, and work side by side from the first sketch to the final detail. That mix helps us build work that is considered, cohesive, and made to last.",
    values: [
      { title: "Curiosity", text: "We stay open, keep learning, and look beyond the obvious." },
      { title: "Craft", text: "We care about the details and the experience as a whole." },
      { title: "Collaboration", text: "We make better work by listening and building together." },
    ],
    team: "Meet the crew",
    projects: "Explore our projects",
  },
  fa: {
    eyebrow: "دربارهٔ نووا",
    title: "چهار ذهن، یک جهان.",
    intro:
      "نووا یک تیم خلاق و مستقل است که طراحی، فناوری و ایده‌های سنجیده را کنار هم می‌آورد تا تجربه‌های دیجیتالی روشن، کاربردی و انسانی بسازد.",
    missionLabel: "مأموریت ما",
    missionTitle: "ایده‌های خوب را به نتیجه برسانیم.",
    mission:
      "ما ایده‌های بلندپروازانه را به محصولات دیجیتالی هدفمند تبدیل می‌کنیم. با ترکیب طراحی دقیق و مهندسی قابل‌اعتماد، فناوری را قابل‌فهم‌تر، استفاده از آن را لذت‌بخش‌تر و مسیر رشدش را هموارتر می‌کنیم.",
    approachLabel: "روش کار ما",
    approachTitle: "نگاه‌های متفاوت، مسیر مشترک.",
    approach:
      "هرکدام از ما توانایی‌ها و دیدگاه متفاوتی داریم. سؤال می‌پرسیم، دانسته‌هایمان را به اشتراک می‌گذاریم و از اولین طرح تا آخرین جزئیات کنار هم کار می‌کنیم. همین ترکیب کمک می‌کند محصولی منسجم، سنجیده و ماندگار بسازیم.",
    values: [
      { title: "کنجکاوی", text: "با ذهنی باز یاد می‌گیریم و فراتر از راه‌حل‌های معمول می‌رویم." },
      { title: "کیفیت", text: "هم به جزئیات اهمیت می‌دهیم و هم به تجربه‌ای که در نهایت ساخته می‌شود." },
      { title: "همکاری", text: "با شنیدن دیدگاه‌های هم و ساختن در کنار هم، نتیجهٔ بهتری می‌گیریم." },
    ],
    team: "آشنایی با اعضای تیم",
    projects: "دیدن پروژه‌های ما",
  },
} as const;

export default function AboutNovaPage(): React.ReactElement {
  const { locale, direction } = usePreferences();
  const t = copy[locale];

  return (
    <div className={styles.page} dir={direction}>
      <header className={styles.hero}>
        <p className={`${styles.eyebrow} ${locale === "en" ? "latin-metadata" : ""}`}>
          {t.eyebrow}
        </p>
        <h1 className={styles.title}>{t.title}</h1>
        <p className={styles.intro}>{t.intro}</p>
      </header>

      <section className={styles.mission} aria-labelledby="about-mission-title">
        <div className={styles.sectionLabel}>
          <span className={styles.dot} aria-hidden="true" />
          {t.missionLabel}
        </div>
        <div className={styles.missionContent}>
          <h2 id="about-mission-title">{t.missionTitle}</h2>
          <p>{t.mission}</p>
        </div>
      </section>

      <section className={styles.approach} aria-labelledby="about-approach-title">
        <div className={styles.approachCopy}>
          <p className={styles.sectionLabel}>{t.approachLabel}</p>
          <h2 id="about-approach-title">{t.approachTitle}</h2>
          <p className={styles.body}>{t.approach}</p>
        </div>
        <div className={styles.values}>
          {t.values.map((value, index) => (
            <article className={styles.value} key={value.title}>
              <span className={styles.valueIndex}>{String(index + 1).padStart(2, "0")}</span>
              <div>
                <h3>{value.title}</h3>
                <p>{value.text}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <nav className={styles.actions} aria-label={locale === "fa" ? "لینک‌های بیشتر" : "Discover more"}>
        <GlassButton to="/team" size="md">{t.team}</GlassButton>
        <GlassButton to="/projects" size="md">{t.projects}</GlassButton>
      </nav>
    </div>
  );
}
