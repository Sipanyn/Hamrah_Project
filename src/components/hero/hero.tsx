
import GlassButton from "@/components/button/glass-button";
import ScrollDownIndicator from "@/components/scroll-indicator/scroll-down-indicator";
import { usePreferences } from "@/preferences/use-preferences";
import styles from "./hero.module.css";

const labels = {
  en: {
    heading: "NOVA — Four minds. One universe.",
    mission: "Explore Our Mission",
  },
  fa: {
    heading: "نوا — چهار ذهن، یک جهان.",
    mission: "مأموریت ما را کشف کنید",
  },
} as const;

type HeroProps = {
  missionTo?: string;
};

export default function Hero({ missionTo = "/#about" }: HeroProps) {
  const { locale } = usePreferences();
  const t = labels[locale];

  return (
    <section className={styles.hero} aria-labelledby="hero-title">
      <h1 id="hero-title" className={styles.srOnly}>
        {t.heading}
      </h1>

      <div className={styles.content}>
        <div className={styles.mission}>
          <GlassButton
            to={missionTo}
            size="md"
            className={`${styles.missionButton}`}
          >
            {t.mission}
          </GlassButton>
        </div>

        <div className={styles.scroll}>
          <ScrollDownIndicator />
        </div>
      </div>
    </section>
  );
}
