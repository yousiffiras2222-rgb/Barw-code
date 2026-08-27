/**
 * Access layer.
 *
 * Everything the UI needs goes through these selectors. When a backend is
 * available, replace the bodies with fetch calls — the return shapes are what
 * the components consume, so no component needs to change.
 *
 * Selectors describing data the journal does not yet publish (usage metrics,
 * citation counts) return an explicit, documented empty state rather than a
 * number. Nothing in this file invents a fact.
 */

import { articles } from './articles.js';
import { issues, sectionOrder, coverTone } from './issues.js';
import { journal, navigation } from './journal.js';

export { journal, navigation, issues, coverTone, sectionOrder, articles };

const bySectionOrder = (a, b) => {
  const ai = sectionOrder.indexOf(a.section);
  const bi = sectionOrder.indexOf(b.section);
  if (ai !== bi) return (ai === -1 ? 99 : ai) - (bi === -1 ? 99 : bi);
  return String(a.pages || '').localeCompare(String(b.pages || ''), undefined, { numeric: true });
};

const byDateDesc = (a, b) => new Date(b.published) - new Date(a.published);

/* ---------------------------------- Issues -------------------------------- */

export function getCurrentIssue() {
  return issues.find((i) => i.current) || issues[0];
}

export function getIssue(id) {
  return issues.find((i) => i.id === id) || null;
}

export function getIssueArticles(issueId) {
  return articles.filter((a) => a.issueId === issueId).sort(bySectionOrder);
}

export function getIssueSections(issueId) {
  const list = getIssueArticles(issueId);
  const map = new Map();
  list.forEach((a) => {
    if (!map.has(a.section)) map.set(a.section, []);
    map.get(a.section).push(a);
  });
  return [...map.entries()].map(([section, items]) => ({ section, items }));
}

export function getVolumes() {
  const map = new Map();
  issues.forEach((issue) => {
    if (!map.has(issue.volume)) map.set(issue.volume, []);
    map.get(issue.volume).push({ ...issue, articleCount: getIssueArticles(issue.id).length });
  });
  return [...map.entries()]
    .map(([volume, list]) => ({
      volume,
      year: list[0].year,
      issues: list.sort((a, b) => b.number - a.number)
    }))
    .sort((a, b) => b.volume - a.volume);
}

export function issueLabel(issue) {
  if (!issue) return '';
  return `Volume ${issue.volume}, Issue ${issue.number}`;
}

/* --------------------------------- Articles ------------------------------- */

export function getArticle(slug) {
  return articles.find((a) => a.slug === slug || a.id === slug) || null;
}

export function getPublishedArticles() {
  return articles.filter((a) => a.status !== 'early-view').sort(byDateDesc);
}

export function getEarlyView() {
  return articles.filter((a) => a.status === 'early-view').sort(byDateDesc);
}

export function getLatest(n = 6) {
  return [...articles].sort(byDateDesc).slice(0, n);
}

/** The item that leads the homepage: the current issue's first listed article. */
export function getLeadArticle() {
  const current = getIssueArticles(getCurrentIssue().id);
  return current[0] || getLatest(1)[0];
}

/**
 * The homepage's three article slots, assembled in one place so they cannot
 * repeat each other.
 *
 * The corpus is small and every list sorts by recency, so a naive "latest six"
 * and a naive "early view" band showed the same records three times over. The
 * bands are given disjoint sources rather than being filtered against each
 * other after the fact: the lead comes from the current issue, "latest" draws
 * on the published back run, and the early-view band is the only place an
 * unassigned article appears. The rule holds at any corpus size.
 */
export function getHomeFeed({ latest = 5, early = 3 } = {}) {
  const lead = getLeadArticle();
  const seen = new Set(lead ? [lead.id] : []);

  const latestList = getPublishedArticles()
    .filter((a) => !seen.has(a.id))
    .slice(0, latest);
  latestList.forEach((a) => seen.add(a.id));

  const earlyList = getEarlyView()
    .filter((a) => !seen.has(a.id))
    .slice(0, early);

  return { lead, latest: latestList, earlyView: earlyList };
}

export function getSiblings(article) {
  if (!article || !article.issueId) return { prev: null, next: null };
  const list = getIssueArticles(article.issueId);
  const i = list.findIndex((a) => a.id === article.id);
  return {
    prev: i > 0 ? list[i - 1] : null,
    next: i > -1 && i < list.length - 1 ? list[i + 1] : null
  };
}

export function getRelated(article, n = 3) {
  if (!article) return [];
  const keys = new Set((article.keywords || []).map((k) => k.toLowerCase()));
  return articles
    .filter((a) => a.id !== article.id)
    .map((a) => ({
      a,
      score:
        (a.section === article.section ? 1 : 0) +
        (a.keywords || []).filter((k) => keys.has(k.toLowerCase())).length * 2
    }))
    .filter((x) => x.score > 0)
    .sort((x, y) => y.score - x.score || new Date(y.a.published) - new Date(x.a.published))
    .slice(0, n)
    .map((x) => x.a);
}

/* ------------------------- Article page apparatus -------------------------- */

/**
 * Corresponding authors, resolved against the article's affiliation list.
 *
 * Author records carry no email address and none is invented here. Where the
 * record has one it is used; otherwise the panel offers the editorial office,
 * which is the address the journal actually publishes for correspondence about
 * a published article.
 */
export function getCorrespondence(article) {
  if (!article) return { authors: [], office: journal.email, hasAuthorEmail: false };
  const authors = (article.authors || [])
    .filter((a) => a.corresponding)
    .map((a) => ({
      name: a.name,
      email: a.email || null,
      affiliations: (a.aff || [])
        .map((n) => (article.affiliations || []).find((x) => String(x.n) === String(n)))
        .filter(Boolean)
        .map((x) => x.text)
    }));
  return {
    authors,
    office: journal.email,
    hasAuthorEmail: authors.some((a) => a.email)
  };
}

/**
 * Publication history.
 *
 * Only dates the record actually carries are returned. A submission date the
 * journal has not published is absent rather than estimated.
 */
export function getArticleHistory(article) {
  if (!article) return [];
  const rows = [];
  if (article.received) rows.push({ term: 'Received', value: article.received });
  if (article.accepted) rows.push({ term: 'Accepted', value: article.accepted });
  if (article.published) {
    rows.push({
      term: article.status === 'early-view' ? 'Published online' : 'Published in issue',
      value: article.published
    });
  }
  // `correctsCitation` is deliberately not a history row: it is set at the head
  // of the article as a flagged notice, where a reader meets it before the
  // abstract rather than after everything else.
  return rows;
}

/**
 * Figures and tables carried by the article body.
 *
 * `inFullText` is false when the record has no JATS body yet. The article
 * still has figures and tables — they are in the PDF of record rather than on
 * this page — and the panel says so instead of rendering an empty list.
 */
export function getArticleExhibits(article) {
  const blocks = (article && article.body) || null;
  if (!blocks) return { items: [], inFullText: false };
  const items = blocks
    .filter((b) => b.type === 'figure' || b.type === 'table')
    .map((b) => ({
      kind: b.type,
      label: b.label,
      caption: b.caption,
      id: exhibitId(b.label)
    }));
  return { items, inFullText: true };
}

/** Stable anchor id for a figure or table, shared by the body and the index. */
export function exhibitId(label) {
  return `exhibit-${String(label || '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')}`;
}

/**
 * Usage metrics.
 *
 * The journal does not publish view or download counts, and this front end
 * will not fabricate them. Returns a documented empty state; wire it to the
 * OJS statistics endpoint and return `{ available: true, views, downloads,
 * since }` to switch the panel on.
 */
export function getArticleMetrics() {
  return { available: false, views: null, downloads: null, since: null };
}

/**
 * Citation count.
 *
 * Same contract as `getArticleMetrics`. Until a Crossref cited-by or OpenAlex
 * query is wired in, the panel hands the reader a direct lookup rather than a
 * number nobody has verified.
 */
export function getCitedBy(article) {
  return {
    available: false,
    count: null,
    lookups: article
      ? [
          {
            label: 'Google Scholar',
            href: `https://scholar.google.com/scholar?q=${encodeURIComponent(article.title)}`
          },
          { label: 'Crossref', href: `https://search.crossref.org/?q=${encodeURIComponent(article.doi)}` },
          {
            label: 'OpenAlex',
            href: `https://openalex.org/works?filter=doi:${encodeURIComponent(article.doi)}`
          }
        ]
      : []
  };
}

/** Licence and reuse terms, stated in words rather than as an abbreviation. */
export function getLicenceTerms(article) {
  return {
    name: (article && article.license) || journal.license,
    fullName: journal.licenseName,
    url: journal.licenseUrl,
    holder: 'The authors retain copyright.',
    terms: [
      'Share — copy and redistribute in any medium or format.',
      'Adapt — remix, transform and build upon the material, for any purpose, including commercially.',
      'Attribute — credit the authors and this journal, link to the licence, and mark any changes.'
    ]
  };
}

/* ---------------------------------- Indexing ------------------------------- */

/**
 * Indexing, as two explicitly typed lists.
 *
 * `listed` holds services that carry the journal's content today; `pending`
 * holds applications that have been made and not granted. Nothing moves
 * between the lists without a decision from the service itself.
 */
export function getIndexing() {
  const { indexing } = journal;
  return {
    listed: indexing.listed.map((i) => ({ ...i, status: 'active' })),
    pending: indexing.pending.map((i) =>
      typeof i === 'string'
        ? { name: i, note: null, status: 'pending' }
        : { ...i, status: 'pending' }
    ),
    pendingNote: indexing.pendingNote
  };
}

/* ---------------------------------- Facets -------------------------------- */

export function getFacets(list = articles) {
  const count = (key) => {
    const m = new Map();
    list.forEach((a) => {
      const v = typeof key === 'function' ? key(a) : a[key];
      if (v === null || v === undefined) return;
      m.set(v, (m.get(v) || 0) + 1);
    });
    return [...m.entries()].map(([value, n]) => ({ value, n }));
  };

  return {
    types: count('type').sort((a, b) => b.n - a.n || String(a.value).localeCompare(String(b.value))),
    sections: count('section').sort((a, b) => sectionOrder.indexOf(a.value) - sectionOrder.indexOf(b.value)),
    years: count('year').sort((a, b) => b.value - a.value),
    volumes: count('volume')
      .filter((v) => v.value)
      .sort((a, b) => b.value - a.value)
  };
}

/**
 * Section counts across the whole run, for the homepage's section links.
 *
 * The homepage previously counted only the current issue, so a link labelled
 * "Reviews 1" led to a page listing every review the journal has published.
 * These counts describe what the reader will actually find on the other side.
 */
export function getSectionCounts() {
  return getFacets().sections;
}
