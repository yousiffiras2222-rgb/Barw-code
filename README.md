# Barw Medical Journal — website

A front-end rebuild of the Barw Medical Journal site (ISSN 2960-1959), published by
Barw Publishing Group, Sulaymaniyah, Kurdistan Region, Iraq.

This is a working front end, not a mockup. All content is served from plain JavaScript
modules in `src/data/`, behind a small selector layer, so the presentation can be wired
to OJS or any other backend without touching the components.

---

## Running it

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build to dist/
npm run preview  # serve the production build
```

Requires Node 18 or newer.

**StackBlitz** — import the repository and it runs as-is; the dev server handles
client-side routing.

**GitHub Pages** — the app uses `BrowserRouter`, so the host must return `index.html`
for unknown paths. Netlify and Vercel are covered by `public/_redirects`. For GitHub
Pages, copy `dist/index.html` to `dist/404.html` after building. Alternatively, switch
to `HashRouter` in `src/main.jsx`.

---

## Structure

```
scripts/
  fetch-fonts.mjs   downloads the self-hosted typefaces (see "Typefaces")
src/
  data/           content and the access layer
    journal.js      journal facts, navigation, announcements, indexing
    issues.js       issue records, cover tones, section order
    articles.js     article records (metadata, abstracts, bodies, references)
    editorial.js    editorial team
    pages.js        prose for about / author / reviewer / policy pages
    index.js        selectors — the only thing components import
  lib/
    format.js       dates, author lines, Vancouver / APA / BibTeX citations
    search.js       search index, ranking, term highlighting
  components/     header, footer, article rendering, lists, primitives
  pages/          one file per route group
  styles/         tokens, base, chrome, components, article, pages
```

### Wiring up a backend

Every component reads through `src/data/index.js`. Replace the bodies of those
selectors with API calls and keep the return shapes, and nothing else needs to change:

| Selector | Returns |
| --- | --- |
| `getCurrentIssue()` | the issue flagged `current` |
| `getIssue(id)` | one issue by `"volume-number"` id, e.g. `"3-2"` |
| `getIssueSections(issueId)` | `[{ section, items }]` ordered by `sectionOrder` |
| `getArticle(slug)` | one article record |
| `getEarlyView()` | accepted articles with no issue assignment |
| `getSiblings(article)` | previous / next within the issue |
| `getRelated(article, n)` | scored by shared section and keywords |
| `getFacets(list)` | counts by type, section, year, volume |
| `getSectionCounts()` | section counts across the whole run |
| `getVolumes()` | issues grouped by volume, newest first |
| `getHomeFeed({latest, early})` | the homepage's three article bands, mutually exclusive |
| `getCorrespondence(a)` | corresponding authors, resolved against affiliations |
| `getArticleHistory(a)` | the dates the record actually carries |
| `getArticleExhibits(a)` | figures and tables, with `inFullText` |
| `getLicenceTerms(a)` | licence, in words |
| `getIndexing()` | indexing as two explicitly typed lists |
| `getArticleMetrics()` | **documented empty state** — see below |
| `getCitedBy(a)` | **documented empty state** — see below |

#### Selectors that return an empty state on purpose

`getArticleMetrics()` and `getCitedBy()` describe things the journal does not
publish: view counts, download counts, citation counts. They return
`{ available: false, … }`, and the panels that read them say what is not
measured here rather than showing a number nobody has audited. `getCitedBy`
additionally hands the reader a Google Scholar, Crossref and OpenAlex lookup
built from the article's own DOI, which answers the question honestly.

Return `{ available: true, … }` from either one — wired to the OJS statistics
endpoint, or to Crossref Event Data — and the panel switches to figures with no
change to any component.

`searchArticles({ q, types, sections, years, sort })` in `src/lib/search.js` is
client-side. Swap it for a server query when the corpus outgrows the browser.

### Article record shape

`body` is an array of blocks: `h2`, `h3`, `p`, `ul`, `ol`, `table`, `figure`, `note`.
Reference markers written as `[3]` in paragraph text are linked to the reference list
automatically.

Articles with `body: null` — fourteen of the twenty at the time of writing — render the
**version-of-record** panel instead. That is a migration state, not a failure, and it is
set as a statement rather than an apology: it names what the reader has in front of them
(a full abstract, the citation, the metadata, the exports), says the typeset text and its
figures are in the PDF, and makes the two files the primary action. The reading rail
lists the sections such a record actually has, so it never collapses to two entries and
reads broken.

---

## Design notes

White ground throughout, hairline rules instead of cards, and a single identity colour —
the blue from the journal's mark, **#1D3186**. Ink is neutral-cool so it sits with the
blue rather than against it.

- **Issue covers** are drawn in CSS at A4 proportions, with a spine, an inner keyline and
  the journal's logotype knocked out in white. The ground colour steps down the blue with
  each older volume, ending at the mark's charcoal for volume 1, so the archive reads as a
  single run and recency carries meaning.
- **Contents pages** are set as a printed table of contents: section heads, serif titles,
  page ranges ranged right.
- **Article pages** carry a running folio, a structured abstract with run-in small-caps
  sub-headings, text held to a 68-character measure, and tables and figures that break
  out wider than the text column.

### The three-column frame

Every inner page — article, browse, archive, policy, about — is built on one grid:
a navigation rail, a column held to the reading measure, and a rail of apparatus.
The widths are tokens (`--rail`, `--rail-apparatus`, `--rail-contents`, `--rail-gap`),
so a reader moving between pages keeps the same column edge rather than meeting a
different composition on each one.

```
1232px of content at the container cap
= 224 (rail) + 40 + 664 (text) + 40 + 264 (apparatus)
```

The measure is never widened to fill space. The surplus is spent on content instead:

| Page | Right-hand column carries |
| --- | --- |
| Article | figures and tables index, correspondence, version history, licence and reuse, cited-by lookups, usage |
| Policy / about | the page's own contents, and the four facts those pages are read against |
| Browse / archive | nothing — the **row** takes two columns instead (see below) |

Article rows (`.artitem`) split into an entry and a bibliographic apparatus wherever
the list is wide enough. The switch is a **container query** on `.artlist`, not a media
query, so the same row runs one column in the homepage's narrow column and two in the
browse page's wide one without either page knowing about the other. One column is the
default, so a row used outside a list is still correct.

Below 1200px the apparatus stops being a column and becomes a section under the article,
two panels wide where there is room. It is never hidden — only moved.
- **Tables** follow scientific convention: rules above and below, no vertical gridlines,
  tabular figures, footnotes beneath.
- Type is Source Serif 4 (editorial), Archivo (interface), IBM Plex Mono (identifiers).
  Weights sit a little above the usual defaults — body at 430, labels at 500–620 —
  because 400 reads thin on white.

### Typefaces

The three families are **self-hosted**, not loaded from the Google Fonts CDN. A
third-party host on the critical rendering path costs a DNS lookup, a TLS handshake and
two round trips before a word can be set, which matters most to exactly the readership
this journal says it exists to serve; and it announces every reader to that host on
every visit, on a site whose own privacy policy promises otherwise.

```bash
npm run fonts     # fetch the woff2 subsets and regenerate src/styles/fonts.css
```

`npm run dev` and `npm run build` run this first with `--if-missing`, so a fresh clone
is never without its typefaces and a repeat build never waits on the network. Subsetting
is by `unicode-range`: a page of English fetches `latin` alone, and reaches for
`latin-ext` (Niğde, Türkiye) or `greek` (β-catenin) only when a page needs it. **Commit
the `.woff2` files** — all three are OFL 1.1, redistribution is permitted, and it removes
the build's dependency on Google entirely. See `public/fonts/README.md`.

If the files are absent every `@font-face` simply fails and the system stacks in
`tokens.css` take over. The site is plainer, never broken.

### Specificity architecture

Element defaults inside `.prose` and `.artbody` are written through `:where()` — so
`:where(.prose) ul` rather than `.prose ul`. Written plainly they carry specificity
(0,1,1), which outranks *any* single-class component selector, and every component
rendered inside a prose block silently lost to them: `.indexlist { padding: 0 }` was
overruled by `.prose ul { padding-left: 1.35em }`, giving the list a 23.63px indent that
pushed each item's rule out of line with the heading rule above it.

`:where()` contributes nothing to specificity, so these drop to (0,0,1): an element
default that any component class outranks, whatever order the files load in. **Add new
prose or body element defaults the same way**, or the trap comes back for the next
component. Components own their own boxes — `.callout` is defined on its own rather than
only as a descendant of `.prose`, so it works anywhere.

### Logo assets

`public/` holds three files derived from the supplied artwork: `barw-logo.png` (the full
lockup, used in the masthead), `barw-wordmark-white.png` (the logotype knocked out in
white, used on the covers and the footer) and `barw-mark.png` (the blue panel alone).
Replacing these with vector SVGs is worth doing when the original artwork is available —
nothing in the CSS depends on the raster format.

### Motion

One vocabulary: a short rise paired with a fade, using transform and opacity only so
nothing triggers layout. Sections and list rows reveal once as they enter the viewport
and are never animated again; reading surfaces are left alone while someone is reading.
Every animation collapses under `prefers-reduced-motion`. Reveals are keyed to a class
the script adds on mount and carry a failsafe timer, so content is visible even if the
observer never fires.

The route-level entrance is `.page > :not(.reading)`. Article, policy and about pages
carry `.reading` on their route wrapper and are exempt: someone landing on an article
from a search result starts reading immediately, and moving the text they came for is
the one place this vocabulary does not belong. `Reveal` exists precisely so that motion
is opt-in per element — **put `.reading` on any new route that is read rather than
browsed.**

### Scholarly metadata

Article pages emit Highwire Press citation tags (`citation_title`, `citation_author`,
`citation_doi`, `citation_firstpage` and the rest), Dublin Core terms, and a
`ScholarlyArticle` JSON-LD block. These are what Google Scholar, Zotero, Mendeley and
EndNote read; without them an article cannot be indexed or captured correctly, which
matters directly to a journal seeking DOAJ, PubMed and Scopus inclusion. The tags are
built from the article record in `src/lib/meta.js` and removed on navigation, so nothing
leaks between routes. Every route also sets its own document title.

The Cite block additionally builds **RIS, BibTeX and EndNote** files in the browser
(`buildExport` / `downloadCitation` in `src/lib/format.js`). Between them those three
cover every reference manager a researcher is likely to have open. They are generated
from the article record, so what a reader exports is exactly what the page shows and what
the Highwire tags declare — there is no second source of truth to drift.

### Indexing, and how it is stated

`journal.indexing` holds two explicitly typed lists, read through `getIndexing()`.
`listed` is what carries the journal's content today; `pending` is applications made and
not granted. **Nothing moves between them without a decision from the service itself.**

The page sets them as what they are, and not as equals: what the journal has is the
statement — full width, ink rule, serif names, a real descriptor against each — and what
it has applied for follows as a quieter block whose status is carried once, by its
heading. Pending entries are not coloured. An application in progress is an ordinary
fact about a journal founded in 2023, not a warning, and the transparency is a strength
to be set as one.

(The component previously read `i.kind`, a field that does not exist on these records, so
every active entry rendered a blank descriptor while a hard-coded "NOT YET INDEXED" ran
in ochre down the pending column. The page argued against the journal.)

### Printing

`src/styles/print.css` treats a printed article as an offprint: the masthead becomes a
letterhead, navigation and controls are dropped, the folio repeats the citation, tables
and figures are kept whole across page breaks, and external link targets are written out
so a printed copy stays useful. Worth re-checking after any change to the article layout.

### Deliberate departures

A few things a generic UI audit flags that are correct for a journal and are kept on
purpose: uppercase navigation and running heads; the section kicker above a page title;
data tables whose top and bottom rules are the frame, with no inset; and wider measures
on author lists, citation strings and table keys, which are scanned rather than read line
after line. The article body itself is held to roughly 68 characters.

One thing that was *not* deliberate, despite a comment saying so: the primary-nav
dropdown used to open on click and never close on click, on the reasoning that hover
already opened it. That reasoning was sound for a mouse and wrong for everything else.
The trigger is now an ordinary toggle; hover-to-open is kept and no longer collides with
it, because the pointer handlers filter on `pointerType` — a tap synthesises both a
mouseenter and a click, which is what made the naive toggle misbehave. Touch never
hovers, so a tap is only ever a click.

---

## Verify before launch

Content was assembled from the journal's public pages and indexed metadata. The
following must be confirmed against journal records before this goes live. Items marked
in the data files with `verify: true` correspond to this list.

**Brand**
- [ ] The logo files in `public/` are still PNG. The original vector artwork was not
      available in this repository, and auto-tracing a raster lockup produces a file
      that is worse than the bitmap and permanently wrong at the letterforms — so the
      PNGs were left in place. Drop in the real `.svg` when the artwork is found;
      nothing in the CSS depends on the raster format. (`favicon.svg` is a hand-drawn
      approximation of the mark, not the artwork.)
- [ ] Confirm #1D3186 is the official blue.

**Journal information**
- [ ] Licence — the site states CC BY 4.0 throughout (`src/data/journal.js`). Confirm this
      is the licence actually applied, and that it is uniform across the back run.
- [ ] Contact address — `editor@barwmedical.com` is a placeholder. Replace with the real
      editorial office address.

**Editorial team** (`src/data/editorial.js`)
- [ ] **ORCID iDs.** Every entry carries an `orcid` field and every one is `null`. The
      page renders an iD wherever one is filled in and says nothing where one is not.
      An ORCID identifies a specific human being: it must be copied from that person's
      own record, never guessed or reconstructed. Both DOAJ and PubMed look for board
      iDs, so collecting them is worth doing before either application is assessed.
- [ ] Editor-in-Chief role assignment.
- [ ] Five board members whose name-to-affiliation pairing was inferred from published
      author affiliations rather than the editorial team page.
- [ ] The listing as a whole should be replaced with the authoritative export from OJS
      (About → Editorial Team).

**Issues and articles**
- [ ] Issues 3(5), 2(2), 1(2), 1(3) and 1(4) have no article records yet; their pages
      render a "contents being migrated" state. Import the metadata to complete them.
- [ ] Issue date ranges for volume 3 were reconstructed and should be checked against
      the published issues.
- [ ] Page ranges are real where they were recoverable and realistic placeholders
      elsewhere. Verify against the PDFs.
- [ ] Reference lists — only one article carries a real reference list. The rest should
      be imported from the article XML.
- [ ] PDF and XML links currently resolve to `https://doi.org/…`. Point them at the
      actual file endpoints.

**Indexing** (`src/data/journal.js`)
- [ ] Confirm the current indexing status. The site lists Crossref, Google Scholar,
      Semantic Scholar, OpenAlex, OUCI, The Lens and WorldCat as active, and DOAJ,
      PubMed, Scopus and Web of Science as applications in progress. Nothing should
      claim inclusion that has not been granted.

**Policies** (`src/data/pages.js`)
- [ ] Policy pages carry the substantive rules in condensed form. Where the live site has
      longer clause sets, paste the full text into the corresponding `blocks` array.

---

## Not included

Authentication, the submission system, and the reader's account area. Registration,
log-in and "go to the submission system" links point at the journal's existing OJS
installation.

Interface text is English only, and the layout is left-to-right. Kurdish and Arabic
would need an RTL pass over the layout rules and a matching typeface.
