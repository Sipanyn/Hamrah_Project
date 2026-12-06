import GlassButton from "@/components/button/glass-button";
import MemberCard from "@/components/member-card/member-card";
import { ArrowIcon } from "@/components/project-gallery/arrow-icon";
import { usePreferences, type Locale } from "@/preferences/preferences-context";
import aliAvatar from "@/assets/team/ali-ahmadi.png";
import saraAvatar from "@/assets/team/sara-hosseini.png";
import rezaAvatar from "@/assets/team/reza-karimi.png";
import shayanAvatar from "@/assets/team/shayan-mohammadi.png";
import styles from "./crew.module.css";

const copy = {
  en: {
    index: "01",
    eyebrow: "THE CREW",
    headingFirst: "A team of dreamers",
    headingSecond: "in the same galaxy.",
    description: "Four minds, different paths, one shared vision.",
    cta: "Meet the Crew",
  },
  fa: {
    index: "۰۱",
    eyebrow: "تیم ما",
    headingFirst: "تیمی از رویاپردازان",
    headingSecond: "در کهکشانی واحد.",
    description: "چهار ذهن، مسیرهای متفاوت، یک چشمانداز مشترک.",
    cta: "با تیم آشنا شوید",
  },
} as const;

type Member = {
  name: string;
  role: string;
  image: string;
  to: string;
};

const members: Record<Locale, Member[]> = {
  en: [
    {
      name: "Elaheh Ghelichi",
      role: "Full-Stack Dev",
      image: saraAvatar,
      to: "/team/sara-hosseini",
    },
    {
      name: "Sipan Younan",
      role: "Product Designer",
      image: rezaAvatar,
      to: "/team/reza-karimi",
    },
    {
      name: "Yasamin Elmi",
      role: "Frontend Dev",
      image: aliAvatar,
      to: "/team/ali-ahmadi",
    },
    {
      name: "Zahra Golabi",
      role: "Backend Dev",
      image: shayanAvatar,
      to: "/team/shayan-mohammadi",
    },
  ],
  fa: [
    {
      name: "الهه قلیچی",
      role: "توسعهدهنده تمامپشته",
      image: saraAvatar,
      to: "/team/sara-hosseini",
    },
    {
      name: "سیپان یونان",
      role: "طراح محصول",
      image: rezaAvatar,
      to: "/team/reza-karimi",
    },
    {
      name: "یاسمین علمی",
      role: "توسعهدهنده فرانتاند",
      image: aliAvatar,
      to: "/team/ali-ahmadi",
    },
    {
      name: "زهرا گلابی",
      role: "توسعهدهنده بکاند",
      image: shayanAvatar,
      to: "/team/shayan-mohammadi",
    },
  ],
};

const Crew = (): React.ReactElement => {
  const { locale, direction } = usePreferences();
  const t = copy[locale];
  const crew = members[locale];

  return (
    <section
      id="crew"
      dir={direction}
      aria-labelledby="crew-heading"
      className={styles.crew}
    >
      <div className={styles.inner}>
        <div className={styles.intro}>
          <p
            className={`${styles.eyebrow} ${locale === "en" ? "latin-metadata" : ""}`}
          >
            <span className={styles.index}>{t.index}</span>
            <span className={styles.dash} aria-hidden="true">
              —
            </span>
            {t.eyebrow}
          </p>
          <h2 id="crew-heading" className={styles.heading}>
            {t.headingFirst}
            <br />
            {t.headingSecond}
          </h2>
          <p className={styles.description}>{t.description}</p>
          <div className={styles.actions}>
            <GlassButton
              to="/team"
              size="md"
              className={`${styles.cta} no-underline`}
            >
              {t.cta}
              <ArrowIcon pointing={direction === "rtl" ? "left" : "right"} />
            </GlassButton>
          </div>
        </div>

        <div className={styles.grid}>
          {crew.map((member) => (
            <MemberCard key={member.to} {...member} compact />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Crew;
