import { Outlet, ScrollRestoration, useLocation } from "react-router";
import SiteHeader from "./site-header";
import LandingFooter from "./landing-footer";
import CompactFooter from "./compact-footer";
import { CommandPaletteProvider } from "@/components/command-palette/command-palette-provider";
import CommandPalette from "@/components/command-palette/command-palette";

export default function SiteLayout() {
  const { pathname } = useLocation();
  const isLanding = pathname === "/";
  const isContact = pathname === "/contact";
  return (
    <CommandPaletteProvider>
      <div className="flex min-h-screen flex-col bg-[var(--bg)]">
        <SiteHeader />
        {!isContact && <div aria-hidden="true" className="h-20 shrink-0" />}
        <main className={isContact ? "flex flex-1 flex-col" : "flex-1"}>
          <Outlet />
        </main>
        {isLanding ? (
          <LandingFooter />
        ) : (
          <CompactFooter />
        )}
        <CommandPalette />
        <ScrollRestoration />
      </div>
    </CommandPaletteProvider>
  );
}
