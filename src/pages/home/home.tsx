import Hero from "../../components/hero/hero";
import GlassButton from "../../components/button/glass-button";
import ScrollDownIndicator from "../../components/scroll-indicator/scroll-down-indicator";
import ProjectGallery from "../../components/project-gallery/project-gallery";
// import styles from './home.module.css';

const Home = (): React.ReactElement => {
  return <Hero />;
  return (
    <div style={{ padding: "2rem", textAlign: "center" }}>
      <h1 style={{ fontSize: "2.5rem", marginBottom: "1rem" }}>
        Welcome to Nova
      </h1>
      <p
        style={{
          fontSize: "1.1rem",
          color: "var(--text-secondary)",
          maxWidth: "600px",
          margin: "0 auto 2rem",
        }}
      >
        Discover amazing furniture and interior design pieces crafted with care.
      </p>
      <div
        style={{
          display: "flex",
          gap: "1rem",
          justifyContent: "center",
          flexWrap: "wrap",
        }}
      >
        <GlassButton to="/team" size="md" className="font-medium no-underline">
          Meet the Team <span aria-hidden="true">→</span>
        </GlassButton>
        <GlassButton
          to="/projects"
          size="md"
          className="font-medium no-underline"
        >
          View Projects <span aria-hidden="true">→</span>
        </GlassButton>
      </div>
      <div style={{ marginTop: "3rem" }}>
        <ProjectGallery />
      </div>
      <div style={{ marginTop: "2.25rem" }}>
        <ScrollDownIndicator />
      </div>
    </div>
  );
};

export default Home;
