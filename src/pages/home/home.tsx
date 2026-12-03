import AboutNova from "../../components/about-nova/about-nova";
import Crew from "../../components/crew/crew";
import Hero from "../../components/hero/hero";
import ProjectGallery from "../../components/project-gallery/project-gallery";
// import styles from './home.module.css';
import JournalGallery from "../../components/journal-gallery/journal-gallery";

const Home = (): React.ReactElement => {
  return (
    <>
      <Hero />
      <Crew />
      <div style={{ marginTop: "3rem" }}>
        <ProjectGallery />
      </div>
      <AboutNova />
      <JournalGallery /> 
    </>
  );
};

export default Home;
