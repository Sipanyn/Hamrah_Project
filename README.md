# NOVA — Hamrah Project

> **Four minds. One universe.** — an independent creative team.

`Hamrah_Project` is the repository name; the application it builds is **NOVA**, a bilingual (English / Persian), themeable single-page site with a shared layout, client-side routing, and page scaffolds for team, projects, and journal content.

---

## Table of contents

- [Tech stack](#tech-stack)
- [Features](#features)
- [Routes](#routes)
- [Project structure](#project-structure)
- [Getting started](#getting-started)
- [Scripts](#scripts)
- [Theming and localization](#theming-and-localization)
- [Continuous integration](#continuous-integration)
- [Deployment](#deployment)
- [Current status and known gaps](#current-status-and-known-gaps)
- [License](#license)

---

## Tech stack

Versions below are the exact versions installed by `package-lock.json` (lockfile v3); `package.json` uses the ranges shown in parentheses.

| Category | Package | Version | Purpose |
|---|---|---|---|
| UI | `react` | 19.3.1 (`^19.3.1`) | Component library |
| UI | `react-dom` | 19.3.1 (`^19.3.1`) | DOM rendering |
| Routing | `react-router` | 7.18.7 (`^7.18.7`) | Data router (`createBrowserRouter`), `Outlet`, route definitions (v7) |
| Styling | `tailwindcss` | 4.3.5 (`^4.3.5`) | Utility-first CSS, v4 CSS-first configuration |
| Styling | `@tailwindcss/vite` | 4.3.5 (`^4.3.5`) | Tailwind Vite plugin (no `tailwind.config.*` / PostCSS config needed) |
| Build | `vite` | 8.3.8 (`^8.3.6`) | Dev server with HMR and production bundler |
| Build | `@vitejs/plugin-react` | 6.3.0 (`^6.1.2`) | React Fast Refresh / JSX transform |
| Language | `typescript` | 7.0.2 (`~7.0.2`) | Static type checking (`tsc -b`) |
| Lint | `oxlint` | 1.95.0 (`^1.90.0`) | Fast linting with React, TypeScript, and oxc plugins |
| Types | `@types/react`, `@types/react-dom`, `@types/node` | 19.3.0, 19.3.0, 24.19.2 | TypeScript declarations |

TypeScript is configured in project references: `tsconfig.json` → `tsconfig.app.json` (browser code, strict mode, `noUncheckedIndexedAccess`, `exactOptionalPropertyTypes`) and `tsconfig.node.json` (Vite config, Node types). Both target ES2023.

---

## Features

- **Client-side routing** with React Router's browser router and a shared layout (`Navbar` + footer via `<Outlet />`).
- **English / Persian (FA) switching** with automatic LTR ↔ RTL document direction.
- **Light / dark theme** stored in `localStorage`, applied before React mounts to avoid a flash of the wrong theme.
- **Responsive navigation** — pill-shaped blurred navbar with an active-link underline, a mobile menu, EN/FA switch, and theme toggle.
- **Two footer variants** — an elaborate landing footer with a "contact" CTA section, and a compact footer for inner pages.
- **CSS-variable theming** plus Tailwind v4 theme tokens (`@theme`) and custom `dark` / `light` variants driven by `[data-theme]`.
- **Local Dana font** in 8 registered weights plus 2 variable font files for Persian typography; `font-display: swap`.
- **Accessibility details**: labelled navigation/controls, `aria-pressed` on locale buttons, `aria-expanded` on the mobile menu, `prefers-reduced-motion` support.
- **CI pipeline** running lint and build on every push and pull request to `main`.

> **Note:** the page bodies are still scaffolds, not finished content. See [Current status and known gaps](#current-status-and-known-gaps).

---

## Routes

All routes render inside `SiteLayout` (`src/components/layout/site-layout.tsx`). The landing page (`/`) uses `LandingFooter`; every other route uses `CompactFooter`.

| Path | Page component | Description |
|---|---|---|
| `/` | `pages/home/home.tsx` | Welcome / landing page with team and project links |
| `/team` | `pages/team-members/team-members.tsx` | Member grid driven by a local `members` array; supports `?search=` |
| `/team/:slug` | `pages/member-resume/member-resume.tsx` | Member résumé from a local lookup by slug |
| `/projects` | `pages/projects-list/projects-list.tsx` | Project grid; supports `?search=` and `?filter=` |
| `/projects/:id` | `pages/project-details/project-details.tsx` | Project detail from a local lookup by ID |
| `/blog` | `pages/blog-posts/blog-posts.tsx` | Journal post list |
| `/blog/:slug` | `pages/blog-post-details/blog-post-details.tsx` | Journal post detail from a local lookup by slug |
| `*` | `pages/not-found/not-found.tsx` | 404 page |

---

## Project structure

```text
Hamrah_Project/
├── .github/
│   └── workflows/
│       └── ci.yml                 # npm ci → npm run lint → npm run build
├── public/                        # Static files served from the site root
│   ├── favicon.svg                # Linked from index.html
│   ├── icons.svg
│   └── images/
│       ├── Nova-logo-dark.png     # Brand logo (light theme)
│       └── Nova-logo-light.png    # Brand logo (dark theme)
├── src/
│   ├── assets/
│   │   ├── fonts/
│   │   │   ├── Dana-*.ttf         # 8 weights (Thin → Black) + 2 variable files
│   │   │   ├── README.md
│   │   │   └── style.css          # @font-face declarations (weights 100–900)
│   │   ├── hero.png               # Unused Vite starter asset
│   │   ├── react.svg              # Unused Vite starter asset
│   │   └── vite.svg               # Unused Vite starter asset
│   ├── components/
│   │   ├── README.md              # Notes on the parallel component work areas
│   │   ├── layout/
│   │   │   ├── compact-footer.tsx # Footer for inner pages + social links
│   │   │   ├── landing-footer.tsx # Landing page CTA/contact + footer
│   │   │   ├── navbar.tsx         # Nav, EN/FA switch, theme toggle, mobile menu
│   │   │   └── site-layout.tsx    # Shared shell: navbar, main/Outlet, footer
│   │   ├── shared/
│   │   │   └── brand-logo.tsx     # Theme-aware logo link
│   │   └── home/ journal/ projects/ team/ shared/
│   │       └── .gitkeep           # Reserved folders for component work
│   ├── pages/
│   │   ├── home/                  # home.tsx + home.module.css (placeholder)
│   │   ├── team-members/
│   │   ├── member-resume/
│   │   ├── projects-list/
│   │   ├── project-details/
│   │   ├── blog-posts/
│   │   ├── blog-post-details/
│   │   └── not-found/
│   ├── preferences/
│   │   └── preferences-context.tsx # Locale/theme context, RTL, localStorage
│   ├── App.css                    # Unused Vite starter CSS (not imported)
│   ├── App.tsx                    # PreferencesProvider + RouterProvider
│   ├── index.css                  # Tailwind import, theme tokens, global styles
│   ├── main.tsx                   # React root entry point (StrictMode)
│   └── routes.tsx                 # Route table (createBrowserRouter)
├── index.html                     # HTML shell + pre-hydration theme/locale script
├── package.json
├── package-lock.json
├── tsconfig.json                  # Project references
├── tsconfig.app.json
├── tsconfig.node.json
├── vite.config.ts                 # react() + tailwindcss() plugins
├── .oxlintrc.json                 # oxlint rules
├── .gitignore
└── README.md
```

`node_modules/` and `dist/` are generated and git-ignored.

---

## Getting started

### Prerequisites

- **Node.js** `^20.19.0` or `>=22.12.0` (required by Vite 8 / oxlint; CI uses Node 22)
- **npm** (bundled with Node; npm 11 was used locally)

### Installation

```bash
git clone <repository-url> Hamrah_Project
cd Hamrah_Project
npm install        # or: npm ci   (uses package-lock.json exactly, as CI does)
```

### Development

```bash
npm run dev
```

Open <http://localhost:5173> (Vite's default port). Changes hot-reload automatically.

### Production build and preview

```bash
npm run build      # tsc -b && vite build  →  output in dist/
npm run preview    # serve dist/ locally
```

### Linting

```bash
npm run lint
```

---

## Scripts

| Script | Command | Description |
|---|---|---|
| `npm run dev` | `vite` | Start the dev server with HMR |
| `npm run build` | `tsc -b && vite build` | Type-check both TS projects, then build for production |
| `npm run preview` | `vite preview` | Preview the production build |
| `npm run lint` | `oxlint` | Lint with the rules in `.oxlintrc.json` |

---

## Theming and localization

**Preferences state** lives in `src/preferences/preferences-context.tsx` and exposes `locale` (`en` | `fa`), `theme` (`light` | `dark`), `direction` (`ltr` | `rtl`), `setLocale`, `toggleLocale`, and `toggleTheme` through `usePreferences()`.

- Preferences are persisted under the `localStorage` key **`nova-preferences`** as `{ "locale": "en", "theme": "light" }`.
- `index.html` contains a small inline script that reads this key *before* React mounts and sets `lang`, `dir`, `data-theme`, the `dark` class, and `<meta name="theme-color">` to prevent a theme flash. `PreferencesProvider` keeps those attributes in sync afterwards.
- Theme colors are CSS custom properties in `src/index.css` (`:root` and `:root[data-theme="dark"]`), surfaced to Tailwind through `@theme` (for example `--color-nova-orange`, `--color-cosmic-blue`, `bg-[var(--bg)]`, `dark:` / `light:` variants).
- UI strings for the navbar and both footers live in local `labels` / `copy` objects keyed by locale. There is no external i18n library yet.
- Persian text uses the bundled **Dana** font; the stack also references **Space Grotesk** and **Inter** for Latin text (see known gaps).

To add a translated string, add it to the relevant `labels` / `copy` object in `navbar.tsx`, `compact-footer.tsx`, or `landing-footer.tsx` for both `en` and `fa`.

---

## Continuous integration

`.github/workflows/ci.yml` runs on pushes and pull requests targeting `main`:

1. Checkout (`actions/checkout@v7`)
2. Setup Node.js 22 with npm cache (`actions/setup-node@v7`)
3. `npm ci`
4. `npm run lint`
5. `npm run build`

---

## Deployment

`npm run build` produces a static site in `dist/`. Because the app uses `createBrowserRouter`, the host must rewrite unknown paths (e.g. `/team/ali-ahmadi`) to `index.html` so React Router can handle them. Vite's `preview` already does this locally. For static hosts such as Netlify or Vercel, add a catch-all SPA rewrite rule.

---

## Current status and known gaps

This repository is an active work-in-progress. The application shell is implemented, but content pages are placeholders:

- Route pages use inline styles and hard-coded local arrays/maps; their `*.module.css` files are empty and their imports are commented out.
- Page copy is English-only; only the navbar and footers have EN/FA strings.
- The search input and category `<select>` on `/team` and `/projects` read initial values from the query string via `useSearchParams`, but do not yet update the URL when changed.
- Social links point to generic homepages (`github.com`, `x.com`, `linkedin.com`, `youtube.com`), and the landing "Get in touch" button targets the `#contact` anchor on that page.
- Latin fonts `Space Grotesk` and `Inter` are referenced in `src/index.css` but are not bundled or loaded from a CDN, so browsers fall back to system fonts; only Dana is bundled locally.
- `src/App.css` and `src/assets/hero.png`, `react.svg`, `vite.svg`, plus `public/icons.svg`, are leftover Vite starter files that are not referenced by the app.
- `npm run lint` currently reports one warning: `react(only-export-components)` in `src/preferences/preferences-context.tsx`, because the `usePreferences` hook is exported from a file that also exports a component. `npm run build` passes.

---

## License

Private project (`"private": true` in `package.json`). No license file or license field is currently defined.
