# Kenneth See: personal website

A one-page site built with [Astro](https://astro.build) and published with GitHub Pages. No database, no tracking, no JavaScript on the page.

## Change what the site says

All the wording lives in `src/data/`. Edit a file, save, commit and push.

| To change | Edit |
| --- | --- |
| Name, opening statement, introduction, email, profile links | `src/data/profile.ts` |
| What I work on | `src/data/focus.ts` |
| Experience | `src/data/experience.ts` |
| Education and qualifications | `src/data/education.ts` |
| Publications | `src/data/publications.ts` |
| Teaching, talks and topics | `src/data/teaching.ts` |

Each file starts with a note on its fields. An entry is one block between `{` and `}`: copy a block, paste it where it belongs in the order, and edit the text between the quotes. Fields left as `''` are not shown.

## Photo, CV and logos

Drop them into `src/assets/` using the file names listed in [`src/assets/README.md`](src/assets/README.md).

## Preview on your computer

Needs Node.js 24. With nvm, run `nvm install` once in this folder, then `nvm use`; both read the version from `.nvmrc`.

```sh
npm install     # first time only
npm run dev     # then open http://localhost:4321
```

`npm run build` followed by `npm run preview` shows exactly what will be published.

## Publish

1. Commit and push to `main`.
2. Once only: on GitHub, open **Settings > Pages** and set **Source** to **GitHub Actions**.

After that, every push to `main` rebuilds and publishes the site in about a minute. Progress shows under the **Actions** tab.

The address follows the repository name, with no settings to change here:

| Repository name | Address |
| --- | --- |
| `website` | `https://kennethsee.github.io/website/` |
| `KennethSee.github.io` | `https://kennethsee.github.io/` |

A custom domain set under **Settings > Pages** is picked up the same way.

## How it is put together

| Path | What it is |
| --- | --- |
| `src/pages/index.astro` | Arranges the sections of the page |
| `src/components/` | The building blocks: a section row, an entry, an employer, a publication, a logo tile |
| `src/layouts/Base.astro` | Page head, header links, footer |
| `src/styles/global.css` | All styling. Colours, fonts and column widths are set at the top |
| `public/og.png` | The preview image shown when the link is shared. Replace it with any 1200 x 630 image |
| `.github/workflows/deploy.yml` | Builds and publishes on every push |

Dependency versions are pinned in `package.json`, so the site keeps building as it is. There is nothing to upgrade unless a build fails.
