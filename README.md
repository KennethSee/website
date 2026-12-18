# Kenneth See: personal website

A small site with five tabs (About, Work, Experience, Publications, Engage), built with [Astro](https://astro.build) and published with GitHub Pages. Every tab is a plain HTML page, and there is no tracking.

## Change what the site says

All wording lives in `src/data/`. Edit a file, save, commit and push.

| Tab | Edit |
| --- | --- |
| About: name, opening sentence, email, profile links | `src/data/profile.ts` |
| Work: themes, projects and their outputs | `src/data/work.ts` |
| Experience: employment, education, credentials | `src/data/experience.ts` |
| Publications | `src/data/publications.ts` |
| Engage | `src/data/engage.ts` |

Each file starts with a note on its fields. An entry is one block between `{` and `}`: copy a block, paste it where it belongs in the order, and edit the text between the quotes.

The About tab fills itself in from the other files. Your current role is the first entry in `employment`, "Previously" lists the next two, and "Focus" lists the themes in `work.ts`.

## Photo, CV and logos

Drop these files into `src/assets/`:

| File | What it does |
| --- | --- |
| `portrait.jpg` (or `.png`, `.webp`) | Puts your photo in the middle of the rosette on the About tab, in place of your initials. |
| `cv.pdf` | Adds a "Download CV" button to the Experience tab. |
| `logos/<name>.svg` (or `.png`, `.webp`) | Fills a logo tile. The names are listed in `src/assets/logos/README.md`. |

## Preview on your computer

Needs Node.js 24. With nvm: `nvm install` once in this folder, then `nvm use`.

```sh
npm install     # first time, and after package.json changes
npm run dev     # then open http://localhost:4321
```

## Publish

Commit and push to `main`. The workflow in `.github/workflows/deploy.yml` builds and publishes the site; progress shows under the **Actions** tab. Once only: on GitHub, open **Settings > Pages** and set **Source** to **GitHub Actions**.

| Repository name | Address |
| --- | --- |
| `website` | `https://kennethsee.github.io/website/` |
| `KennethSee.github.io` | `https://kennethsee.github.io/` |

## How it is put together

| Path | What it is |
| --- | --- |
| `src/pages/` | One file per tab, plus the 404 page |
| `src/layouts/Base.astro` | Page head, the tab bar and the footer |
| `src/components/` | Logo tiles, the rosette, output rows, publication entries, icons |
| `src/lib/guilloche.ts` | Draws the rosette (the banknote-style line pattern) |
| `src/styles/global.css` | All styling. Colours, fonts and widths are set at the top |
| `public/og.png` | The image shown when the link is shared |

Switching tabs animates in browsers that support it (Chrome, Edge, Safari): the page cross-fades and the underline slides to the new tab. Other browsers load the page normally.

Dependency versions are pinned in `package.json`, so the site keeps building as it is.
