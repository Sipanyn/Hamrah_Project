import { fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { createMemoryRouter, RouterProvider } from "react-router";
import { describe, expect, it } from "vitest";
import { BlogDataContext } from "@/data/blog-data-context";
import { ProjectsDataContext } from "@/data/projects-data-context";
import { TeamDataContext } from "@/data/team-data-context";
import { PreferencesProvider } from "@/preferences/preferences-provider";
import { CommandPaletteProvider } from "./command-palette-provider";
import CommandPalette from "./command-palette";
import type { Post } from "@/data/blog-types";
import type { Project } from "@/data/project-types";
import type { TeamMember } from "@/data/team-types";

const member: TeamMember = {
  slug: "sipan-younan",
  name: { en: "Sipan Younan", fa: "سیپان یونان" },
  role: { en: "Frontend Developer", fa: "توسعه‌دهنده فرانت‌اند" },
  avatar: "",
  bio: { en: "", fa: "" },
  skills: { en: ["React"], fa: ["React"] },
  socialLinks: { githubUrl: "", linkedinUrl: "", xUrl: "", websiteUrl: "" },
  available: false,
  experiences: [],
  sortOrder: 0,
};

const project: Project = {
  slug: "team-site",
  title: { en: "Team Site", fa: "سایت تیم" },
  mission: { en: "m", fa: "م" },
  category: { en: "Web", fa: "وب" },
  cover: "",
  sortOrder: 0,
  headline: { en: "h", fa: "ع" },
  tagline: { en: "t", fa: "ت" },
  tech: ["React", "TypeScript"],
  challenge: { en: "c", fa: "چ" },
  solution: { en: "s", fa: "ر" },
  features: { en: [], fa: [] },
  demoUrl: "",
  githubUrl: "",
  authors: ["sipan-younan"],
};

const post: Post = {
  slug: "why-vitest",
  author: { slug: "sipan-younan", name: { en: "Sipan Younan", fa: "سیپان" }, role: { en: "Dev", fa: "دِو" }, avatar: "" },
  publishedAt: "2026-12-01T00:00:00+00:00",
  tag: "decision",
  cover: "",
  title: { en: "Why Vitest", fa: "چرا Vitest" },
  seoTitle: { en: "Why Vitest", fa: "چرا Vitest" },
  excerpt: { en: "e", fa: "خ" },
  metaDescription: { en: "m", fa: "م" },
  readingMinutes: 2,
  intro: { en: [], fa: [] },
  sections: { en: [], fa: [] },
};

function Host() {
  return (
    <PreferencesProvider>
      <TeamDataContext.Provider value={{ members: [member], status: "ready" }}>
        <ProjectsDataContext.Provider value={{ projects: [project], status: "ready" }}>
          <BlogDataContext.Provider value={{ posts: [post], status: "ready" }}>
            <CommandPaletteProvider>
              <CommandPalette />
            </CommandPaletteProvider>
          </BlogDataContext.Provider>
        </ProjectsDataContext.Provider>
      </TeamDataContext.Provider>
    </PreferencesProvider>
  );
}

function renderHost() {
  const router = createMemoryRouter(
    [
      { path: "/", element: <Host /> },
      { path: "/team/:slug", element: <div>member-marker</div> },
      { path: "/projects/:slug", element: <div>project-marker</div> },
      { path: "/blog/:slug", element: <div>post-marker</div> },
    ],
    { initialEntries: ["/"] },
  );
  render(<RouterProvider router={router} />);
  return router;
}

const openPalette = () => fireEvent.keyDown(window, { key: "k", ctrlKey: true });

describe("CommandPalette", () => {
  it("stays closed until Ctrl+K is pressed and closes again on the same shortcut", () => {
    renderHost();
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    openPalette();
    expect(screen.getByRole("dialog")).toBeInTheDocument();
    openPalette();
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("lists pages, actions and CMS data as grouped options", () => {
    renderHost();
    openPalette();
    const listbox = screen.getByRole("listbox");
    expect(within(listbox).getByText("Journal")).toBeInTheDocument();
    // The member's name appears as their own option and as the post's author hint.
    expect(within(listbox).getAllByText("Sipan Younan").length).toBeGreaterThanOrEqual(1);
    expect(within(listbox).getByText("Why Vitest")).toBeInTheDocument();
    expect(within(listbox).getByText("Switch to dark mode")).toBeInTheDocument();
  });

  it("filters by query and navigates to a member résumé on Enter", async () => {
    const router = renderHost();
    openPalette();
    const input = screen.getByRole("combobox");
    await userEvent.type(input, "sipan");
    fireEvent.keyDown(input, { key: "Enter" });
    await waitFor(() => expect(router.state.location.pathname).toBe("/team/sipan-younan"));
  });

  it("navigates to a project by its title", async () => {
    const router = renderHost();
    openPalette();
    const input = screen.getByRole("combobox");
    await userEvent.type(input, "team site");
    fireEvent.keyDown(input, { key: "Enter" });
    await waitFor(() => expect(router.state.location.pathname).toBe("/projects/team-site"));
  });

  it("navigates to a post by its title", async () => {
    const router = renderHost();
    openPalette();
    const input = screen.getByRole("combobox");
    await userEvent.type(input, "vitest");
    fireEvent.keyDown(input, { key: "Enter" });
    await waitFor(() => expect(router.state.location.pathname).toBe("/blog/why-vitest"));
  });

  it("switches the theme from the action command and persists it", async () => {
    renderHost();
    openPalette();
    const input = screen.getByRole("combobox");
    await userEvent.type(input, "dark");
    fireEvent.keyDown(input, { key: "Enter" });
    await waitFor(() => expect(document.documentElement.dataset.theme).toBe("dark"));
    expect(JSON.parse(window.localStorage.getItem("nova-preferences") ?? "{}").theme).toBe("dark");
  });

  it("closes on Escape", () => {
    renderHost();
    openPalette();
    fireEvent.keyDown(screen.getByRole("combobox"), { key: "Escape" });
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("shows the empty state for unknown queries", async () => {
    renderHost();
    openPalette();
    await userEvent.type(screen.getByRole("combobox"), "zzzz-nothing");
    expect(screen.getByText("No matching results.")).toBeInTheDocument();
  });
});
