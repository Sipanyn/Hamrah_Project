import GlassButton from "../button/glass-button";
import ScrollDownIndicator from "../scroll-indicator/scroll-down-indicator";
import { usePreferences } from "../../preferences/preferences-context";
import styles from "./hero.module.css";

const labels = {
  en: {
    heading: "NOVA — Four minds. One universe.",
    mission: "Explore Our Mission",
  },
  fa: {
    heading: "نوا — چهار ذهن، یک کیهان.",
    mission: "مأموریت ما را کشف کنید",
  },
} as const;

type HeroProps = {
  /** Destination of the mission button. Defaults to the About section. */
  missionTo?: string;
};

export default function Hero({ missionTo = "/#about" }: HeroProps) {
  const { locale, direction } = usePreferences();
  const t = labels[locale];

  return (
    <section className={styles.hero} aria-labelledby="hero-title">
      {/* The artwork already carries the NOVA wordmark and tagline. Expose
          them once to assistive tech instead of repainting over the image. */}
      <h1 id="hero-title" className={styles.srOnly}>
        {t.heading}
      </h1>

      <div className={styles.mission}>
        <GlassButton
          to={missionTo}
          size="md"
          className={`${styles.missionButton} font-medium no-underline`}
        >
          {t.mission}
          <span aria-hidden="true">{direction === "rtl" ? "←" : "→"}</span>
        </GlassButton>
      </div>

      <div className={styles.scroll}>
        <ScrollDownIndicator />
      </div>
    </section>
  );
}
