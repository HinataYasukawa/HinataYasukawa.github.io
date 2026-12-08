# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Overview

Personal portfolio site (やまいポートフォリオ) hosted on GitHub Pages as a user site (`HinataYasukawa.github.io`). Built with Next.js (App Router, TypeScript) and exported as static HTML (`output: "export"`). All site content is written in Japanese; keep new copy in Japanese.

## Development

- Requires Node.js (version in `.nvmrc`). `npm install` → `npm run dev` (http://localhost:3000).
- `npm run build` writes the static site to `out/`; `npm run start` serves `out/` for checking the export. `npm run lint` runs ESLint. No tests.
- Deployment: `.github/workflows/nextjs_pages_deploy.yml` builds and deploys `out/` to GitHub Pages on push to `main` (Pages source must be set to "GitHub Actions"). Work happens on `dev`; open PRs into `main`.

## Structure

- `src/app/` — routes only. `layout.tsx` holds the shared `<Header>`/`<Footer>` and the title template (`%s | やまいポートフォリオ`); each `page.tsx` sets its own `metadata.title`. Routes: `/` (ホーム), `/about/` (自己紹介), `/projects/` (作成プロダクト). `not-found.tsx` becomes `404.html` in the export.
- `src/components/` — UI components grouped by area (`layout/`, `projects/`), each with a colocated CSS Module.
- `src/data/` — site content as typed data. Edit these to change content: `site.ts` (title, nav items, social links), `profile.ts` (skills, affiliations), `projects.ts` (project list). Adding a nav item to `navItems` requires a matching `src/app/<route>/page.tsx`.
- `src/app/globals.css` — global styles and CSS variables (`--color-primary` etc.); `#wrapper` gives the sticky-footer flex layout, `#content` the centered 800px column.
- `public/` — static assets served from the site root (`public/images/...` → `/images/...`). `public/.nojekyll` stops GitHub Pages from running Jekyll (which would hide `_next/`).
- Static export constraints: no API routes, server actions, middleware, or runtime data fetching; `next/image` runs with `images.unoptimized`. Internal links use trailing slashes (`trailingSlash: true`).
