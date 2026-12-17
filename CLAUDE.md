# CLAUDE.md

The personal site of its author: Home (a CV) and a blog (Writing), built on Tomo, the `astro-tomo` theme. This repository holds only the site's own files: content, images, the logo and the theme's settings. `README.md` says how the project is set up; Tomo's README (https://github.com/elias-garcia/tomo) says how content is added.

## What belongs here

- Content in `src/content/`, images and the logo in `src/assets/`, and the theme's settings and the site's address in `astro.config.ts`.
- The checks (`.github/workflows/`, `lighthouserc.json`, `.htmlvalidate.json`) and the deploy settings (`vercel.json`).
- How the site looks or works is the theme's. A change to it goes to Tomo, never here: no components, styles, pages or scripts in this repository.

## Content

- `src/content/` is the single source of content. The interface's text is the theme's; a file in `src/content/interface/` replaces only the keys it sets.
- Never invent facts, numbers or links about the author or anyone else. Leave a clear TODO where something is missing.
- Never edit the link previews' saved data (`src/assets/link-previews/`) by hand; commit what a build changes in it.
- The CV must fit two pages, and the build fails if it doesn't. Trim content to fit; `cv: false` keeps an entry on the site and off the CV.
- The profile's `description` repeats About's years of experience: update both together.
- Plain English, sentence case, short sentences. A title from a source in another language is translated, and its language noted.
- Straight quotes and apostrophes, as typed: a curly one fails the CV's print.
- One file per photo, at its original size: never a cropped or second copy.
- No mention of read.cv anywhere on the site.

## Verify before finishing

`npm run format && npm run build && npm run check:html`

- The build prints the CV with the Chromium that `npm install` brings.
- Lighthouse and the link checks run in CI only. Run Lighthouse here (`npm run check:lighthouse`, after a build, in Google Chrome) only to look into a failure there.

## Process

- Committing, pushing and deploying always need an explicit ask. Pushing to `main` deploys to production, without waiting for the checks.
- Changes reach `main` through a pull request.
- Conventional commits, one logical change per commit.
- Everything in English.
- New dependencies only when the task needs them. Always install the latest version.
- No secrets in the repo.
- Vercel builds and deploys the site from GitHub; GitHub Actions only runs the checks.
