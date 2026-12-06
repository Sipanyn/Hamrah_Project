import CompactFooter from "./compact-footer";
import { usePreferences } from "@/preferences/preferences-context";
import Contact from "@/components/contact/contact";

export default function LandingFooter() {
  const { direction } = usePreferences();

  return (
    <footer dir={direction} className="text-(--text)">
      <Contact />
      <CompactFooter />
    </footer>
  );
}
