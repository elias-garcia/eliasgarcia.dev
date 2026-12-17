# [eliasgarcia.dev](https://eliasgarcia.dev)

<a href="https://eliasgarcia.dev">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset=".github/readme/home-dark.png">
    <source media="(prefers-color-scheme: light)" srcset=".github/readme/home-light.png">
    <img src=".github/readme/home-light.png" alt="The home page of the site: a photo, a name, a short About and a list of jobs, in one column." width="840">
  </picture>
</a>

The personal site of Elías García: a CV on the home page and a blog. It runs on [Tomo](https://github.com/elias-garcia/tomo), a CV and blog theme for [Astro](https://astro.build) that I built and maintain, installed from npm as [`astro-tomo`](https://www.npmjs.com/package/astro-tomo). This repository holds only what is mine: the content, the images, the logo and the theme's settings. Every page, component and style comes from the theme.

<a href="https://pagespeed.web.dev/analysis?url=https://eliasgarcia.dev">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset=".github/readme/lighthouse-dark.png">
    <source media="(prefers-color-scheme: light)" srcset=".github/readme/lighthouse-light.png">
    <img src=".github/readme/lighthouse-light.png" alt="Lighthouse mobile scores for the site: 100 in Performance, Accessibility, Best practices and SEO. First Contentful Paint 0.9 s, Largest Contentful Paint 1.2 s, Total Blocking Time 0 ms, Cumulative Layout Shift 0, Speed Index 1.3 s." width="840">
  </picture>
</a>

Lighthouse scores 100 on mobile and desktop, and CI runs it on every page on every pull request.

## Requirements

- Node 26
- On Linux, the system libraries Chromium needs to print the CV: on Debian or Ubuntu, `npx playwright install-deps chromium` installs them

`npm install` brings the Chromium itself, through the theme. `npm run check:lighthouse` also needs Google Chrome.

## Getting started

```sh
npm install
npm run dev
```

## Commands

| Command                         | What it does                                                                                           |
| ------------------------------- | ------------------------------------------------------------------------------------------------------ |
| `npm run dev`                   | Starts the dev server, and prints the CV when it starts and each time it restarts                      |
| `npm run build`                 | Type-checks, fetches link previews, prints the CV and builds `dist/`; fails if the CV passes two pages |
| `npm run preview`               | Serves the last build                                                                                  |
| `npm run format`                | Formats with Prettier                                                                                  |
| `npm run check:html`            | Validates the built pages                                                                              |
| `npm run check:lighthouse`      | Runs Lighthouse on every page in Google Chrome; CI runs it on every pull request                       |
| `npm run check:lighthouse:open` | Opens the last Lighthouse report                                                                       |

Before pushing, run `npm run format && npm run build && npm run check:html`.

## Where things live

- `src/content/`: all content.
  - `profile.yaml`: the profile.
  - `work/`, `projects/`: Home's work and projects, one MDX file per entry.
  - `sections/`: my own sections (speaking, teaching and education), each a YAML file and a folder of entries.
  - `writing/`: the blog's posts.
  - `interface/`: the few interface texts I've changed from the theme's.
- `src/assets/`: the avatar, the logo, the entries' images and the link previews' saved data.
- `astro.config.ts`: the site's address and the theme's settings: search off, the indigo accent, Inter and English.

## Editing the content

Tomo's README says how to [edit the profile](https://github.com/elias-garcia/tomo#editing-the-profile), [add a Home entry](https://github.com/elias-garcia/tomo#adding-a-home-entry), [add or change a section](https://github.com/elias-garcia/tomo#adding-renaming-or-removing-a-section), [write a post](https://github.com/elias-garcia/tomo#writing-a-post), [change the interface's text](https://github.com/elias-garcia/tomo#changing-the-interfaces-text) and [replace the logo](https://github.com/elias-garcia/tomo#replacing-the-logo). Two notes for this site:

- The CV is full at two pages: a new entry may need `cv: false`, or something else shortened.
- The profile's `description` repeats About's years of experience, so update both together.
- With the first published post, replace the last sentence of the profile's `description` with "Now I write about AI and software engineering."

A change to how the site looks or works is a change to the theme: it goes to [Tomo](https://github.com/elias-garcia/tomo), and reaches this site with a new version of `astro-tomo`.

## Deploying

Vercel builds and deploys the site from GitHub: a preview for every pull request and every other branch, production for `main`. A push to `main` goes to production without waiting for the checks. Its build image lacks only NSS of the libraries Chromium needs, so `vercel.json`'s install command installs `nss` first. GitHub Actions runs the checks on every pull request and on `main`, and checks the external links once a month.

Page views are counted with Vercel Web Analytics, which the theme turns on when the environment variable `ENABLE_VERCEL_ANALYTICS` is `true` at build time. Set it in the Vercel project's environment variables; `.env.example` lists it for local builds.
