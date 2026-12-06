# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Overview

Personal portfolio site (やまいポートフォリオ) hosted on GitHub Pages as a user site (`HinataYasukawa.github.io`). Plain static HTML + CSS — no build step, package manager, framework, linter, or tests. All site content is written in Japanese; keep new copy in Japanese.

## Development

- Preview locally by opening `index.html` in a browser, or serve the directory: `python3 -m http.server`.
- Deployment is by GitHub Pages from `main`. Work happens on `dev`; open PRs into `main`.

## Structure

- `index.html` (ホーム), `introduction.html` (自己紹介), `product.html` (作成プロダクト) are full standalone pages that each duplicate the same `<header>`/`<nav>` and `<footer>` markup. When adding a page or changing navigation/footer, update the copy in **every** page.
- `website01.css` is the single shared stylesheet. Layout relies on `#wrapper` (flex column for a sticky footer), `#content` (centered, max 800px), `.navbar`, and `#footer-bar` — new pages should use the same wrapper/IDs.
- `product.html` lists projects as `<article>` blocks (h3 + description + optional screenshot image stored in the repo root, e.g. `Qdog.png`, `inPreai.png`).
- `404.html` uses Jekyll front matter (`permalink: /404.html`) so GitHub Pages serves it as the custom 404; it is intentionally a bare fragment without the shared layout.
