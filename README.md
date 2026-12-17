# [eliasgarcia.dev](https://eliasgarcia.dev)

<a href="https://eliasgarcia.dev">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset=".github/readme/home-dark.png">
    <source media="(prefers-color-scheme: light)" srcset=".github/readme/home-light.png">
    <img src=".github/readme/home-light.png" alt="The home page of the site: a photo, a name, a short About and a list of jobs, in one column." width="840">
  </picture>
</a>

The personal site of Elías García: a CV on the home page and a blog. It runs on [Tomo](https://github.com/elias-garcia/tomo), a CV and blog theme for [Astro](https://astro.build) that I built and maintain, installed from npm as [`astro-tomo`](https://www.npmjs.com/package/astro-tomo). This repository holds only what is mine: the content, the images, the logo and the theme's settings.

## Getting started

Requires Node 26. `npm install` brings the Chromium that prints the CV; on Linux it also needs some system libraries, which `npx playwright install-deps chromium` installs on Debian or Ubuntu.

```sh
npm install
npm run dev
```

| Command              | What it does                                                                                           |
| -------------------- | ------------------------------------------------------------------------------------------------------ |
| `npm run dev`        | Starts the dev server, and prints the CV when it starts and each time it restarts                      |
| `npm run build`      | Type-checks, fetches link previews, prints the CV and builds `dist/`; fails if the CV passes two pages |
| `npm run preview`    | Serves the last build                                                                                  |
| `npm run format`     | Formats with Prettier                                                                                  |
| `npm run check:html` | Validates the built pages                                                                              |

Before pushing, run `npm run format && npm run build && npm run check:html`.

## Where things live

- `src/content/`: all content.
  - `profile.yaml`: the profile.
  - `work/`, `projects/`: Home's work and projects, one MDX file per entry.
  - `sections/`: my own sections, each a YAML file and a folder of entries.
  - `writing/`: the blog's posts.
  - `interface/`: the interface texts that replace the theme's.
- `src/assets/`: the avatar, the logo, the entries' images and the link previews' saved data.
- `astro.config.ts`: the site's address and the theme's settings.

Tomo's README says how to [edit the profile](https://github.com/elias-garcia/tomo#editing-the-profile), [add a Home entry](https://github.com/elias-garcia/tomo#adding-a-home-entry), [add or change a section](https://github.com/elias-garcia/tomo#adding-renaming-or-removing-a-section), [write a post](https://github.com/elias-garcia/tomo#writing-a-post), [change the interface's text](https://github.com/elias-garcia/tomo#changing-the-interfaces-text) and [replace the logo](https://github.com/elias-garcia/tomo#replacing-the-logo).

## Updating the theme

How the site looks and works is the theme's: a change to it goes to [Tomo](https://github.com/elias-garcia/tomo), and reaches this site with a new version of `astro-tomo`. To take one, run `npm install astro-tomo@latest` in a pull request of its own and check its Vercel preview before merging.

## Deploying

- **Vercel** builds and deploys from GitHub: a preview for every pull request and branch, production for every push to `main`, without waiting for the checks. `vercel.json` installs `nss`, the one library Chromium needs that Vercel's build image lacks.
- **GitHub Actions** checks formatting, the build and the HTML on every pull request and on `main`, and the links to other sites once a month. Links between the site's own pages are left to the theme.
- **Analytics:** Vercel Web Analytics counts page views when `ENABLE_VERCEL_ANALYTICS` is `true` at build time. It's set in the Vercel project; `.env.example` lists it for local builds.
