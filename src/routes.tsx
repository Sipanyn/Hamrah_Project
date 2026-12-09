import type { ComponentType } from "react";
import { createBrowserRouter } from "react-router";
import SiteLayout from "@/components/layout/site-layout";


const page =
  (load: () => Promise<{ default: ComponentType }>) => () =>
    load().then((m) => ({ Component: m.default }));

const router = createBrowserRouter([
  {
    element: <SiteLayout />,
    children: [
      { path: "/", lazy: page(() => import("@/pages/home/home")) },
      { path: "/about", lazy: page(() => import("@/pages/about-nova/about-nova")) },
      { path: "/team", lazy: page(() => import("@/pages/team-members/team-members")) },
      { path: "/team/:slug", lazy: page(() => import("@/pages/member-resume/member-resume")) },
      { path: "/projects", lazy: page(() => import("@/pages/projects-list/projects-list")) },
      { path: "/projects/:slug", lazy: page(() => import("@/pages/project-details/project-details")) },
      { path: "/blog", lazy: page(() => import("@/pages/blog-posts/blog-posts")) },
      { path: "/blog/:slug", lazy: page(() => import("@/pages/blog-post-details/blog-post-details")) },
      { path: "/contact", lazy: page(() => import("@/pages/contact-us/contact-us")) },
      { path: "*", lazy: page(() => import("@/pages/not-found/not-found")) },
    ],
  },
]);

export default router;
