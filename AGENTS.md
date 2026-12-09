# AGENTS.md — contribution rules for AI coding agents

Guidance for AI agents (and humans) changing code in this repository. Read it
before your first edit and keep every change consistent with the conventions
below. The project language for docs and code is English; user-facing text is
bilingual English/Persian.

## What this project is

NOVA is the public portfolio of the Hamrah team: a bilingual (English/Persian)
single-page app built with React 19, TypeScript, Vite 8, React Router 7, and
Tailwind CSS v4. All content (team members, projects, blog posts) comes from a
Hygraph CMS through small serverless handlers in `api/` that run on Vercel and
are also served locally by `vite dev`. The résumé PDF endpoint renders pages
headlessly with `puppeteer-core` + `@sparticuz/chromium`.

## Commands

| Command | What it does |
| --- | --- |
| `npm ci` | Install exactly the locked dependencies (Node 22+). |
| `npm run dev` | Vite dev server; also executes the real `api/*` handlers locally via the `localApi()` middleware in `vite.config.ts`. |
| `npm run lint` | `oxlint` — must finish with zero warnings and zero errors. |
| `npm test` | `vitest run` — unit tests (`.test.ts(x)` in `src/` and `api/`); must pass. |
| `npm run build` | `tsc -b && vite build` — must succeed; type errors fail the build. |
| `npm run preview` | Serve the production build locally. |

`npm run dev` needs a local `.env` (copy `.env.example`): `HYGRAPH_ENDPOINT`
(required), `HYGRAPH_POSTS_TOKEN` (required for `/api/projects` unless that
model is publicly readable), `HYGRAPH_CONTACT_TOKEN` (required for
`/api/contact`), optional `SITE_URL`. Never commit `.env`, never move CMS
tokens into client-side code, and never hardcode a second copy of the
endpoint in a handler — read it from `process.env` like `api/team.ts` does.

## Architecture

- `src/routes.tsx` + `src/App.tsx` + `src/main.tsx` — routing and app shell
  (React Router). One folder per route under `src/pages/`: `home`,
  `team-members`, `member-resume`, `projects-list`, `project-details`,
  `blog-posts`, `blog-post-details`, `contact-us`, `not-found`. A page folder
  holds the page component, co-located `*.module.css`, and `*.copy.ts` with
  the bilingual copy.
- `src/components/*` — shared UI with the same co-location pattern
  (`component.tsx` + `component.module.css` + optional `*.copy.ts`).
  Primitives (button, input, surface, avatar, brand, …) never fetch data.
- `src/data/` — the CMS data layer. Each source follows one pattern:
  - `*-types.ts` — shared types,
  - `*-data-context.ts` — pure React context (no components exported),
  - `*-provider.tsx` — provider component (fetch + normalization + state),
  - `use-*-data.ts` — the consumer hook.
  Consumers import the hook, never the context object. Do not export
  components from context files (oxlint `react/only-export-components`).
- `src/preferences/` — locale and theme preferences, same pattern plus
  `preferences-storage.ts` for persistence.
- `api/` — Vercel serverless functions (`team`, `projects`, `blog`,
  `contact`, `member-pdf`) with shared helpers in `api/_lib/` (GraphQL
  queries, per-locale fetch, normalization, input validation, PDF
  rendering). Handlers validate the method, read secrets from
  `process.env`, and return resource-shaped JSON (`{ members }`,
  `{ projects }`, `{ posts }`) or `{ error }` with a proper status code.
  Fetching runs for both locales (`en` / `fa_IR`) and the results are merged
  per slug — keep that behavior intact in every handler.
- `src/config/links.ts` — single source of truth for external URLs. Do not
  hardcode links inside components; a link that goes nowhere must not ship.

## Conventions (enforced in review)

1. **Imports:** use the `@/` alias (`tsconfig.app.json` paths + Vite alias)
   for cross-folder imports. Long relative chains like `../../components` are
   not accepted.
2. **File naming:** kebab-case for all files (`member-resume.tsx`, not
   `MemberResume.tsx`).
3. **TypeScript:** `strict`, `noUncheckedIndexedAccess`,
   `exactOptionalPropertyTypes`, and `verbatimModuleSyntax` are on — use
   `import type` for type-only imports, no `any`, no non-null assertions
   where a real check will do.
4. **Bilingual copy:** every user-facing string lives in a `*.copy.ts` /
   `pageCopy` object with `en` and `fa` keys. Never hardcode English or
   Persian strings inside components; a new string must exist in both
   locales. Remember RTL: prefer logical CSS properties (`margin-inline`,
   `padding-inline`) over physical ones (`margin-left`).
5. **Styling:** CSS Modules per component plus Tailwind v4 utilities and the
   theme variables. Layouts stay fluid: grids use `minmax(0, 1fr)`,
   typography uses `clamp()`, and every page must render without horizontal
   overflow at **320px** width in both LTR and RTL.
6. **Serverless API:** only `api/*` talks to Hygraph. Keep handlers small,
   validate input (see `api/_lib/contact-input.ts`), log useful diagnostics
   without tokens, and do not add client-side fallback data that hides an
   API failure.
7. **No dead code:** unused assets, components, `.gitkeep` files, or
   dependencies are removed, not commented out.
8. **React patterns:** adjust state during render or via events, not with
   `useEffect` mirrors of props (oxlint flags these); skeletons and loading
   states reuse the existing components (`src/pages/team-members/skeleton.tsx`)
   instead of ad-hoc divs.

## Before you commit

1. `npm run lint` → zero warnings, zero errors.
2. `npm test` → all unit tests green.
3. `npm run build` → green.
4. Smoke-test both locales (EN and FA/RTL) on every page you touched.
5. If you changed layout or CSS, verify no horizontal overflow at 320px.
6. Update `README.md` when routes, env vars, or project structure change,
   and keep `AI-USAGE.md` honest about what AI contributed.

## Testing

Unit tests live next to the code they cover (`*.test.ts` / `*.test.tsx`) and
run with Vitest + Testing Library in jsdom (`vite.config.ts` holds the `test`
config, `src/test/setup.ts` loads jest-dom matchers). Cover pure helpers and
hooks (search normalization, data merging, URL filters, preferences) and
keyboard-driven components such as the command palette. New behavior needs a
test; a bug fix needs a test that first reproduces the bug.

## Where the data comes from

Team members, projects, and posts are fetched at runtime from Hygraph. If a
record looks wrong (names, links, images, dates), fix it in the CMS — not in
the code. The repo contains no content data on purpose.
