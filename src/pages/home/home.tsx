import Hero from "../../components/hero/hero";
import ProjectGallery from "../../components/project-gallery/project-gallery";
// import styles from './home.module.css';

const Home = (): React.ReactElement => {
  return (
    <>
      <Hero />
      <div style={{ marginTop: "3rem" }}>
        <ProjectGallery />
      </div>
    </>
  );
};

export default Home;
