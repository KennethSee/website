# Kenneth See: personal website

A small site with three tabs (Home, Projects, Bio), built with [Astro](https://astro.build) and published with GitHub Pages. Every tab is a plain HTML page, and there is no tracking.

- **Home** tells your story in one column: who you are in one sentence, your story as a chart of work and learning over the years with numbered chapters underneath, your areas of expertise, and selected work as cards.
- **Projects** groups your work by theme, with the papers, software and reports from each project.
- **Bio** has your biography in a short and a long version, each with a Copy button and a word count, your photo and CV to download, and your career, education and credentials. It is the page to send an event or course organiser.

## Change what the site says

All wording lives in `src/data/`. Edit a file, save, commit and push.

| What | Edit |
| --- | --- |
| Name, opening sentence, email, profile links, both bios, photo credit | `src/data/profile.ts` |
| "The story so far" on Home: the chapters, and the bars and points on the chart | `src/data/story.ts` |
| Themes, projects, and the papers, software and reports from each | `src/data/projects.ts` |
| Career, education, credentials | `src/data/experience.ts` |
| Talks, panels, guest lectures and courses | `src/data/talks.ts` |

Each file starts with a note on its fields. An entry is one block between `{` and `}`: copy a block, paste it where it belongs in the order, and edit the text between the quotes.

Some parts fill themselves in:

- "Areas of expertise" on Home lists the themes in `projects.ts`.
- "Selected work" on Home shows every output in `projects.ts` that has a `featured` entry (a short name and one plain sentence). Remove `featured` from an output and its card goes.
- An "Also:" line appears under the timeline if you fill in `also` in `profile.ts`.
- "Talks and teaching" appears on Home as soon as `talks.ts` has one entry, and stays hidden while it is empty.
- Google Scholar and ORCID links appear on Home and in the footer once you fill in their addresses in `profile.ts`.
- On the Projects tab, your name is shown in bold wherever it appears in a list of authors. For work published under an organisation's name, such as the SAFR white paper, `role` and `note` take the place of the authors.

Your email address is kept in two parts in `profile.ts` (`name` and `domain`, either side of the @). The built pages carry only a scrambled form of it, and a short script turns it back into a normal, clickable address with a Copy button when the page opens. Most address-harvesting bots read pages without running scripts, so they never see it. Visitors with scripts turned off see LinkedIn and GitHub but no email address.

The bios are written in the third person so an organiser can paste them as they are. Keep the short one to about 50 words and the long one to about 150; the Bio tab shows each one's word count.

## Photo, CV and logos

Drop these files into `src/assets/`:

| File | What it does |
| --- | --- |
| `portrait.jpg` (or `.png`, `.webp`) | Your photo. It appears in the guilloché frame on Home (cropped to a circle, centred slightly above the middle), on the Bio tab with a "Download photo" button that gives organisers the full-size file, and in the image shown when the link is shared. Use a head-and-shoulders photo, at least 1200 pixels wide. |
| `cv.pdf` | Adds a "Download CV" button to the Bio tab. |
| `logos/<name>.png` (or `.svg`, `.jpg`, `.webp`) | Shows that organisation's logo. The names are listed in `src/assets/logos/README.md`. |

Logo backgrounds and margins are removed when the site is built, so the logos sit directly on the page. To show every logo in the page's ink colour rather than its own colours, set `logoStyle` to `'ink'` in `src/data/experience.ts`.

The image shown when the link is shared is made when the site is built, from `src/assets/share/`. Its lettering (your name, "PhD, FCCA", the line about your work and your role) is part of those two pictures, so it does not change when you edit `profile.ts`.

## Preview on your computer

Needs Node.js 24. With nvm: `nvm install` once in this folder, then `nvm use`.

```sh
npm install     # first time, and after package.json changes
npm run dev     # then open http://localhost:4321
```

If you added or removed a page while `npm run dev` was running, stop it (Ctrl+C) and start it again.

## Publish

Commit and push to `main`. The workflow in `.github/workflows/deploy.yml` builds and publishes the site; progress shows under the **Actions** tab. Once only: on GitHub, open **Settings > Pages** and set **Source** to **GitHub Actions**.

| Repository name | Address |
| --- | --- |
| `website` | `https://kennethsee.github.io/website/` |
| `KennethSee.github.io` | `https://kennethsee.github.io/` |

Old addresses (`/work/`, `/publications/`, `/engage/`, `/experience/`) send visitors to the page that now has their content.

## How it is put together

| Path | What it is |
| --- | --- |
| `src/pages/` | One file per tab, the 404 page, and the share image (`og.png.ts`) |
| `src/layouts/Base.astro` | Page head, the tab bar, the footer, and the script behind the Copy buttons |
| `src/components/` | Logos, the photo frame, project outputs, Copy button, icons |
| `src/lib/logos.ts`, `src/pages/logos/` | Remove each logo's background and margins, and make the logo images, when the site is built |
| `src/lib/guilloche.ts` | Draws the guilloché frame (the banknote-style line work) round your photo |
| `src/styles/global.css` | All styling. Colours, fonts and widths are set at the top |

The design follows the ui-ux-pro-max guidance for an academic's page: Crimson Pro headings with Atkinson Hyperlegible Next body text, institutional navy with one gold accent, square corners and hairline borders. Both typefaces are served from this site, not from a font service.

Switching tabs animates in browsers that support it (Chrome, Edge, Safari): the page cross-fades and the underline slides to the new tab. Other browsers load the page normally.

Dependency versions are pinned in `package.json`, so the site keeps building as it is.
