import { RouterProvider } from "react-router";
import { PreferencesProvider } from "./preferences/preferences-context";
import { BlogDataProvider } from "./data/blog-context";
import { TeamDataProvider } from "./data/team-context";
import { ProjectsDataProvider } from "./data/projects-context";
import router from "./routes";
import "./index.css";
export default function App() {
  return (
    <PreferencesProvider>
      <TeamDataProvider>
        <ProjectsDataProvider>
          <BlogDataProvider>
            <RouterProvider router={router} />
          </BlogDataProvider>
        </ProjectsDataProvider>
      </TeamDataProvider>
    </PreferencesProvider>
  );
}
