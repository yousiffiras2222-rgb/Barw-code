# public/fonts

The journal's three typefaces, served from this origin.

The site previously linked them from `fonts.googleapis.com` in the document
head. That put a third-party host on the critical rendering path of every page
— a DNS lookup, a TLS handshake and two round trips before a word could be set
— and announced every reader to that host on every visit. Both matter to a
journal whose stated purpose is serving researchers in low- and middle-income
countries, and whose own privacy policy promises not to pass readers to third
parties.

## Getting the files

```bash
npm run fonts
```

This runs `scripts/fetch-fonts.mjs`, which fetches the same woff2 subsets the
site used to link, writes them here, and regenerates `src/styles/fonts.css` to
match exactly what it wrote. It needs no dependencies beyond Node 18.

`npm run dev` and `npm run build` both run it first with `--if-missing`, so a
fresh clone is never left without its typefaces and a repeat build never waits
on the network.

## If the files are absent

Every `@font-face` rule fails and the system stacks declared in
`src/styles/tokens.css` take over — Charter or Times for the editorial face,
Helvetica or Arial for the interface, the platform's mono for identifiers. The
site is plainer. It is not broken, and nothing shifts.

## Licences

All three families are under the SIL Open Font License 1.1, which permits
redistribution, including bundled with a website:

- **Source Serif 4** — Adobe, OFL 1.1
- **Archivo** — Omnibus-Type, OFL 1.1
- **IBM Plex Mono** — IBM, OFL 1.1

Committing the `.woff2` files to this repository is permitted and is the
recommended arrangement: it removes the build's dependency on Google entirely.
`scripts/fetch-fonts.mjs` exists to produce them, not because they must be
fetched on every install.

## Which subsets, and why

By `unicode-range`, so the browser fetches only what a page actually sets:

| Subset | Fetched when the page contains | Example on this site |
| --- | --- | --- |
| `latin` | Any ordinary English text | every page |
| `latin-ext` | Accented Latin outside Latin-1 | Niğde, Türkiye, in the editorial board |
| `greek` | Greek letters | β-catenin, in an article's keywords |

Cyrillic and Vietnamese are deliberately not fetched: no page on this site can
reach them. Add them to `wanted` in the script if that changes.
