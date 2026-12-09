# NOVA — Hamrah Project

A bilingual (English/Persian) team portfolio built with React, TypeScript,
Vite, React Router, Tailwind CSS, and Hygraph-backed API routes.

live URL:https://hamrah-project.vercel.app/

## Features

- Home, team, member résumé, projects, project details, blog, contact, and 404 pages.
- Shared CMS data providers for team members, projects, and posts.
- Shareable project search and member/technology filters (`q`, `member`, `tag`).
- English/Persian locale switching, RTL/LTR layout, and persistent theme.
- Command palette with `Ctrl+K` / `Cmd+K` (also from the header search button):
  jump to any page, member, project, or post; switch theme and language.
- Clean printable résumé (`Print résumé` button or browser print) alongside the
  PDF download.
- Unit tests with Vitest + Testing Library.

## Local development

```bash
npm ci
npm run dev
npm run lint
npm test
npm run build
```

`npm run dev` also serves the `/api/*` routes locally (the same handlers that
run on Vercel), so data fetching works out of the box. Copy `.env.example`
to `.env` and fill it in:

- `HYGRAPH_ENDPOINT` — the Hygraph content endpoint.
- `HYGRAPH_POSTS_TOKEN` — optional; required for `/api/projects` unless that
  model has public read permission in Hygraph.
- `HYGRAPH_CONTACT_TOKEN` — required for the contact form.
- `SITE_URL` — optional; the resume PDF generator falls back to the request origin.

The same variables must be set in the Vercel project environment for
production and server-generated résumé PDFs.

## Docker

Build with `docker build -t nova-team .` and run with
`docker run --rm -p 8080:80 -e API_ORIGIN=https://YOUR-VERCEL-DOMAIN .`.
The container serves the Vite build and proxies `/api/*` to the deployed
Vercel API. Set `API_ORIGIN` to the Vercel origin without a trailing slash. CMS secrets stay in Vercel and are not copied into the image.

## Quality gates

GitHub Actions runs dependency installation, security audit, lint, unit tests,
and build on every push and pull request to `main`.
See `AGENTS.md` for contribution rules and `AI-USAGE.md` for the AI disclosure.
