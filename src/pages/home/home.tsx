import AboutNova from "@/components/about-nova/about-nova";
import Crew from "@/components/crew/crew";
import Hero from "@/components/hero/hero";
import ProjectGallery from "@/components/project-gallery/project-gallery";
import JournalGallery from "@/components/journal-gallery/journal-gallery";
import styles from "./home.module.css";

const Home = (): React.ReactElement => {
  return (
    <>
      <Hero />
      <Crew />
      <div className={styles.galleryGap}>
        <ProjectGallery />
      </div>
      <AboutNova />
      <JournalGallery />
    </>
  );
};

export default Home;
