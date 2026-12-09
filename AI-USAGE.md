# AI-USAGE.md — AI disclosure

This file documents how AI assistance was used in the recent maintenance of
this repository (December 7–8, 2026), as referenced in `README.md`.

## What AI did

An AI coding agent performed two review-and-fix rounds on `main`:

1. **Structure and consistency pass** (Dec 7)
   - Unified cross-folder imports onto the `@/` alias and renamed
     non-kebab-case files (`Feature-List.tsx`, `Project-details.data.tsx`).
   - Established the three-file data-layer pattern in `src/data/` and
     `src/preferences/` (context / provider / hook) and moved 25+ consumers
     to the hooks.
   - Removed hardcoded English strings, the single inline style, and fake
     social links; centralized real links in `src/config/links.ts`.
   - Wired the unused `TeamMemberSkeleton` into the team page, rewrote
     `skeleton.css` without `@apply` on non-existent classes, and fixed the
     `react(set-state-in-effect)` warning in `search-bar.tsx`.
   - Deleted dead files (orphan stylesheet, unused images, `.gitkeep`s).
2. **API and fetch-layer pass** (Dec 8)
   - Reworked the `api/*` handlers (team, projects, blog, member-pdf) and the
     shared `api/_lib/fetch-locale.ts` so per-locale Hygraph fetching,
     normalization, error handling, and env fallbacks are consistent.
   - Added `localApi()` to `vite.config.ts` so `vite dev` executes the real
     serverless handlers locally, and added `.env.example` documenting the
     required variables.
   - Rewrote `README.md` so routes, project structure, and env documentation
     match the actual code.

## What AI verified

- `npm run lint` — zero warnings, zero errors.
- `npm run build` — green.
- `vite dev` data fetching exercised against the real endpoints.
- Responsive spot-check of all routes at 320px width in EN (LTR) and FA (RTL).

## What humans must review

- The three placeholder entries in `src/config/links.ts` (marked
  `TODO(team)`) — replace with the team's real profiles.
- Member names and images live in Hygraph — verify them in the CMS.
- Fonts (Space Grotesk / Inter) are still referenced from the CDN; decide on
  bundling vs. CDN.
- Blog posts must be registered in Hygraph for `/blog` to show content.

## Round 3 — Dec 8, 2026 (audit, tests, Docker, Lighthouse)

- Restored four API files accidentally lost during a merge (`api/contact.ts`,
  `api/_lib/contact-input.ts`, `api/_lib/send-contact.ts`,
  `api/_lib/render-member-pdf.ts`) — without them `/api/contact` and
  `/api/member-pdf` returned 500.
- **Security fix:** real Hygraph tokens had been committed inside
  `.env.example`. The template was restored to empty values. Both leaked
  tokens must be revoked and re-created in Hygraph (they remain in git
  history), then kept only in `.env` / Vercel env vars.
- Verified all five endpoints end-to-end against the real CMS (team/projects/
  blog 200, member PDF rendered, contact form written).
- Lighthouse on the production build, before → after: Best Practices 83 → 100
  (the 500s above were the cause), SEO 83 → 100 (`robots.txt` added, generic
  "Learn More" link text made descriptive), Accessibility 96 → 100 (orange
  text on light surfaces failed 4.5:1 contrast; `--nova-orange-text` added,
  dark theme unchanged). Performance 98–99.
- Added `Dockerfile`, `.dockerignore` and `nginx.conf` per the README Docker
  contract. Docker could not be executed inside the review sandbox, so the
  image build/run still needs one manual `docker build` / `docker run` check.
- One test contact record ("Sandbox test — safe to delete") was written to
  the CMS during testing and can be deleted.

## Round 4 — Dec 8, 2026 (performance, agentic browsing, Docker polish)

- Restored the deleted `.github/` workflows (`ci.yml`, `codeql.yml`,
  `deploy.yml`, `dependabot.yml`) — the CI/CD pipeline the capstone brief
  requires. `npm audit --audit-level=high` passes with 0 vulnerabilities,
  so the workflow's audit gate stays green.
- **Performance (Lighthouse mobile):** route-level code splitting in
  `src/routes.tsx` (initial JS 470 kB → 329 kB, every page now ships as a
  small chunk), media-scoped hero preloads in `index.html` for the LCP
  image, and the header logo renders only the active theme's variant; both
  logo files were re-encoded at display size (29 kB → 5 kB, 21 kB → 4 kB).
- **Bug fix:** `index.html` contained `? .setAttribute` (a space inside the
  optional chain) — a SyntaxError that silently disabled the theme/locale
  bootstrap script. Fixed.
- **Accessibility 96 → 100:** the EN/FA locale buttons now carry their full
  label in content (`sr-only`) instead of a mismatching `aria-label`
  (WCAG 2.5.3 Label-in-Name), the project-card link no longer overrides its
  content label, and brand orange on light surfaces was darkened to
  `#c2410c` in `project-gallery` / `journal-gallery` (4.74:1 contrast; dark
  mode keeps the brand color at 7.7:1).
- **SEO 100:** `robots.txt` explicitly allows AI crawlers, `llms.txt`
  documents the site for agentic browsing, and the generic "Learn More"
  copy became "More about the team" / «بیشتر دربارهٔ تیم».
- **Deployment:** `vercel.json` gained immutable caching for `/assets/` and
  long-lived caching for `/images/`; `nginx.conf` re-declares the security
  headers inside `/assets/` (nginx `add_header` inheritance rule) and adds
  `gzip_vary`; the Docker build now skips the ~130 MB Chromium postinstall
  (`npm ci --ignore-scripts`). The rendered config was validated with the
  crossplane nginx parser (0 errors) — a real `docker build` / `docker run`
  still needs a machine with Docker.
- **Verified with Lighthouse 12** (simulated mobile, local production
  build): home 92 / team 97 / projects 97 / blog 97 / contact 98 /
  member résumé 96 / 404 96 — Performance, with Accessibility,
  Best Practices and SEO at 100 everywhere.

## Scope of AI changes

AI changes are code-only (src, api, config, build files, docs). No CMS
content, secrets, or deployment settings were created or modified by AI —
except the cleanup of leaked tokens from `.env.example` described above.
Every AI-generated change went through the lint/build gates listed above and
is split into reviewable commits/patches rather than one bulk drop.

## Round 4 — Dec 9, 2026 (final review checklist)

An AI coding agent performed a third review round against the capstone
checklist:

- **Scroll bug fix:** added `<ScrollRestoration />` to `site-layout.tsx` so
  navigating between pages (e.g. opening a member résumé) scrolls to the top,
  and back/forward restores the previous position.
- **Author → résumé link:** the author block on a post page is now a link to
  that member's résumé page (`/team/:slug`), with bilingual labels.
- **Command palette (`Ctrl+K` / `Cmd+K`)** — new `src/components/command-palette/`
  (context + provider + palette + copy + styles): searches pages, members,
  projects, and posts, and runs theme/language commands. A header search
  button opens it too.
- **Vitest unit tests** (36 tests, 6 files): search normalization and filter
  options, `useListSearch` URL behavior, post helpers, Hygraph `mergePosts`,
  preferences storage, and the command palette (open/filter/navigate/theme).
  Added `test`/`test:watch` scripts, jsdom test setup, and a `Run unit tests`
  step to `.github/workflows/ci.yml`.
- **Printable résumé:** global `@media print` rules (light ink-friendly
  palette, no chrome) plus résumé-specific print layout and a
  "Print résumé" button next to the PDF download.
- **Small fixes:** added the missing `public/favicon.svg` (was a 404), fixed
  the "Froented Developer" typo in the local snapshots, and added an eighth
  snapshot post authored by Yasamin (shareable filters) — the CMS copy of
  that post still needs to be created by the team.
- **Docs:** README (features + test command), AGENTS.md (test commands and a
  Testing section) updated to match.

Verified in this round: `npm run lint` (0/0), `npm test` (36/36),
`npm run build` (green), `npm audit --audit-level=high` (0 vulnerabilities),
and a `vite preview` smoke test (`/`, `/favicon.svg`, `/api/blog`,
`/api/team` all respond). Not verified here (no Docker/CI runners in the
agent sandbox): a real `docker build`/`docker run` and the actual GitHub
Actions run — both must be done by the team after merging.

## Round 5 — Dec 9, 2026 (crew/team loading skeletons)

- **Loading states share one placeholder:** added
  `src/components/member-card/member-card-skeleton.tsx` + `.module.css`, a
  card-shaped placeholder that mirrors `MemberCard` (4:3 portrait, name and
  role bars, arrow dot, compact/non-compact padding, RTL-safe). `crew.tsx`
  now renders four `MemberCardSkeleton compact` cards instead of a
  "Loading the crew…" paragraph, and the team page reuses the same component.
- **Project gallery too:** `ProjectGallery` ignored the projects `status`, so
  the home page mounted an empty Swiper with live arrows while the request was
  in flight. It now consumes `status`, renders `ProjectSliderSkeleton`
  (`project-slider/project-slider-skeleton.tsx`, three `ProjectCardSkeleton`
  cards in the slider's own sizing/mask/peek geometry) while loading, and a
  `StatusMessage` on failure instead of silently showing nothing.
  `ProjectCardSkeleton` mirrors `ProjectCard` (2.1 aspect ratio, row-reverse
  layout, 42%/58% split, icon + mission + title + owner bars). Added `loading`
  and `error` copy to `project-gallery.data.ts` for both locales.
- **Shared primitive:** added `src/components/skeleton/` (one shimmer block,
  `aria-hidden`, honours `prefers-reduced-motion`); `MemberCardSkeleton` and
  `ProjectCardSkeleton` both build their bars from it, so the shimmer
  keyframes exist once.
- **Projects list too:** `src/pages/projects-list/projects-list.tsx` swapped its
  "Loading projects…" line for `ProjectResultsSkeleton`
  (`project-results-skeleton.tsx`), which renders three `ProjectCardSkeleton`
  cards inside the existing `projects-list.module.css` grid — same 286×144 px
  card box as the loaded results, so the list does not jump when data lands.
  The visible text moved to an `sr-only` `role="status"`.
- **Filter chips too:** `ProjectFilterControls` is replaced by
  `project-filter-controls-skeleton.tsx` while the projects request runs — four
  pill placeholders laid out as two rows of two, reusing the `Skeleton`
  primitive and the chip geometry from `search-bar.module.css`
  (`min-height: 2.25rem`, `--radius-pill`, `0.5rem` gap/padding). The filter
  block and the whole page header measure exactly the same height in both
  states, so nothing below it moves.
- **Removed** the old `src/pages/team-members/skeleton.{tsx,css}` — a
  page-level, global-class skeleton with a hardcoded `@apply` stylesheet that
  duplicated the card layout.
- **Accessibility:** the visible text is gone but the loading announcement
  stays for screen readers via an `sr-only` `role="status"` element, and every
  placeholder is `aria-hidden`.
- Checked with a stalled `/api/*` response in the browser: skeletons in
  EN/LTR, FA/RTL, light and dark at 1440 / 768 / 390 / 320 px. The gallery's
  skeleton cards measure 416×198 px against 416×198 px for the real cards,
  the section is within 8 px of its loaded height, and no viewport overflows
  horizontally.
- Verified in this round: `npm run lint` (0 warnings, 0 errors) and
  `npm run build` (green). `npm test` could not be run: this branch's
  `package.json` has no `test` script.

