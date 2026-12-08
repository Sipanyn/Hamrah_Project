import { RouterProvider } from "react-router";
import { PreferencesProvider } from "@/preferences/preferences-provider";
import { TeamDataProvider } from "@/data/team-provider";
import { ProjectsDataProvider } from "@/data/projects-provider";
import { BlogDataProvider } from "@/data/blog-provider";
import router from "@/routes";
import "@/index.css";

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
