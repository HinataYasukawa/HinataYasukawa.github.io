# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Overview

Personal portfolio site (やまいポートフォリオ) hosted on GitHub Pages as a user site (`HinataYasukawa.github.io`). Built with Next.js (App Router, TypeScript) and exported as static HTML (`output: "export"`). All site content is written in Japanese; keep new copy in Japanese.

## Development

- Requires Node.js (version in `.nvmrc`). `npm install` → `npm run dev` (http://localhost:3000).
- `npm run build` writes the static site to `out/`; `npm run start` serves `out/` for checking the export. `npm run lint` runs ESLint. No tests.
- Deployment: `.github/workflows/nextjs_pages_deploy.yml` builds and deploys `out/` to GitHub Pages on push to `main` (Pages source must be set to "GitHub Actions"). Work happens on `dev`; open PRs into `main`. Workflow files and job names follow `<tech>_<purpose>` (e.g. `typescript_lint_check`, `nextjs_pages_deploy`).

## Structure

- `src/app/` — routes only. `layout.tsx` holds the shared `<Header>`/`<Footer>` and the title template (`%s | やまいポートフォリオ`); each `page.tsx` sets its own `metadata.title`. Routes: `/` (ホーム), `/about/` (自己紹介), `/projects/` (作成プロダクト). `not-found.tsx` becomes `404.html` in the export.
- `src/components/` — UI components grouped by area (`layout/`, `projects/`), each with a colocated CSS Module.
- `src/data/` — site content as typed data. Edit these to change content: `site.ts` (title, nav items, social links), `profile.ts` (skills, affiliations), `projects.ts` (project list). Adding a nav item to `navItems` requires a matching `src/app/<route>/page.tsx`.
- `src/app/globals.css` — global styles and CSS variables (`--color-primary` etc.); `#wrapper` gives the sticky-footer flex layout, `#content` the centered 800px column.
- `public/` — static assets served from the site root (`public/images/...` → `/images/...`). `public/.nojekyll` stops GitHub Pages from running Jekyll (which would hide `_next/`).
- Static export constraints: no API routes, server actions, middleware, or runtime data fetching; `next/image` runs with `images.unoptimized`. Internal links use trailing slashes (`trailingSlash: true`).

## Software factory (autonomous workflow)

Claude Code runs this repo autonomously via `/factory`. The main runner is the `claude_factory_run` GitHub Actions workflow (scheduled; Claude authenticates with the subscription OAuth token `CLAUDE_CODE_OAUTH_TOKEN`, git/gh use the PAT `FACTORY_GH_TOKEN` so that PRs trigger `typescript_ci`). `scripts/factory/run.sh` is a backup runner for running it locally. The pipeline is: issue → feature branch → PR into `dev` → review → auto-merge → release PR `dev` → `main`. Commands live in `.claude/commands/` (`/factory`, `/issue`, `/implement`, `/review`, `/merge`, `/release`); the independent reviewer is `.claude/agents/reviewer.md`.

Conventions every step must follow:

- **Settings**: `AUTO_RELEASE=true` — set to `false` to stop `/factory` from merging `dev` into `main` (production deploy). `MAX_OPEN_FACTORY_ISSUES=3` — `/issue` does not create new issues beyond this many open `factory` issues.
- **Labels**: `factory` = queued for the factory (Claude-created or added by a human); `factory:in-progress` = being worked on; `factory:blocked` = failed and needs a human (never auto-retried). `/factory` creates missing labels.
- **Branches**: `feature/<issue number>-<short-english-kebab-slug>` cut from the latest `origin/dev`, e.g. `feature/12-add-skill-icons`. One issue per branch, one branch per PR.
- **Commits**: `<type>: <日本語の要約>` with type in `add` / `update` / `fix` / `refactor` / `docs` / `chore`, ending with the Co-Authored-By trailer.
- **PRs into `dev`**: title `#<issue> <日本語の要約>`, body has 概要 / 変更内容 / 確認方法 and a `Closes #<issue>` line. Label `factory`. Squash-merge, delete the branch.
- **Release PRs `dev` → `main`**: title and body are overwritten by `github_pr_summary`; merge with a merge commit (never squash, so `dev` and `main` don't diverge).
- **Quality gate**: `npm run lint` and `npm run build` must pass locally before pushing, and the `typescript_lint_check` / `nextjs_build_check` checks must pass on the PR before merging. The `reviewer` agent's verdict must be `APPROVE` (it is posted as a PR comment, since GitHub doesn't allow approving your own PR).
- **Scope limits**: only change this repo's site and its tooling. Never touch `.github/workflows/`, `.claude/`, `scripts/factory/` or `package.json` dependencies from a factory issue — label such issues `factory:blocked` for a human. Never force-push, never push directly to `dev` or `main`, never merge a PR whose checks failed.
- **On failure**: comment on the issue explaining what failed, add `factory:blocked`, remove `factory:in-progress`, return to `dev`, and stop.
