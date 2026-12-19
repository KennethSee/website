# Logos

Save each organisation's official logo here under the name below (`.png`, `.jpg`, `.svg` or `.webp`). It appears on the Bio tab (and on Home, for the organisations named there) on the next build. Until then a small square with initials stands in.

| Save as | Organisation |
| --- | --- |
| `ffi` | Future of Finance Institute |
| `mas` | Monetary Authority of Singapore |
| `allvue` | Allvue Systems |
| `millennium` | Millennium |
| `ubs` | UBS |
| `cvcd` | Cambodian Volunteers for Community Development |
| `nus` | National University of Singapore |
| `upenn` | University of Pennsylvania |
| `northeastern` | Northeastern University |
| `acca` | ACCA |
| `linux-foundation` | The Linux Foundation (Besu Certified Professional) |

How logos are prepared when the site is built (your files here are never changed):

- White, light grey or checkerboard backgrounds and empty margins are removed, so each logo sits directly on the page.
- A logo that is a solid coloured block (MAS, Millennium, ACCA) keeps its block.
- Logos of different shapes are sized to look balanced: wide wordmarks are drawn wider and shorter.
- In dark mode every logo switches to one light colour, so dark lettering stays readable. To use one colour in light mode too, set `logoStyle` to `'ink'` in `src/data/experience.ts`.

A square mark (crest, shield or symbol) on a plain background still gives the cleanest result.

Check each organisation's rules on using its logo first. MAS's website terms ask for written permission, and ACCA limits its logo to members who hold a practising certificate.
