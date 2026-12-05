import { RouterProvider } from "react-router";
import { PreferencesProvider } from "./preferences/preferences-context";
import { BlogDataProvider } from "./data/blog-context";
import router from "./routes";
import "./index.css";
export default function App() {
  return (
    <PreferencesProvider>
      <BlogDataProvider>
        <RouterProvider router={router} />
      </BlogDataProvider>
    </PreferencesProvider>
  );
}
