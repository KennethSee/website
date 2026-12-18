# Photo, CV and logos

Drop files into this folder with the names below. The site picks them up on the next build; nothing else needs changing.

| File | What it does |
| --- | --- |
| `portrait.jpg` (or `.png`, `.webp`) | Shows your photo beside your name. Any size works; it is resized and cropped to 4:5. |
| `cv.pdf` | Adds a "Download CV (PDF)" link next to the email button. |
| `logos/<name>.svg` (or `.png`, `.webp`) | Fills the square tile beside an entry. |

## Logos

Each entry in `src/data/` has a `logo` name. Save the file under that name in `logos/`. Until a file exists, the tile shows the entry's initials.

| Save as | Entry |
| --- | --- |
| `ffi` | Future of Finance Institute |
| `mas` | Monetary Authority of Singapore |
| `allvue` | Allvue Systems |
| `millennium` | Millennium |
| `ubs` | UBS |
| `cvcd` | Cambodian Volunteers for Community Development Organization |
| `nus` | National University of Singapore |
| `penn` | University of Pennsylvania |
| `northeastern` | Northeastern University |
| `acca` | ACCA |
| `lf-decentralized-trust` | Besu Certified Professional |

Tips:

- Square or near-square marks (a shield, crest or symbol) read best, because the tile is 44 px wide.
- SVG stays sharpest. Tiles keep a white background in dark mode, so use the version made for light backgrounds.
- Logos belong to their owners. Take each file from the organisation's own brand page and check its rules first; some only allow use with permission.
