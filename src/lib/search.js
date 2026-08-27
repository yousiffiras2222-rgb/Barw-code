import { articles } from '../data/articles.js';
import { plainSnippet } from './format.js';

const normalise = (s) => (s || '').toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g, '');

function haystack(a) {
  return normalise(
    [
      a.title,
      a.type,
      a.section,
      a.doi,
      (a.keywords || []).join(' '),
      a.authors.map((x) => x.name).join(' '),
      a.affiliations ? a.affiliations.map((x) => x.text).join(' ') : '',
      plainSnippet(a, 4000)
    ].join(' ')
  );
}

const INDEX = new Map(articles.map((a) => [a.id, haystack(a)]));

/**
 * Filters and ranks articles.
 * @param {{ q?: string, types?: string[], years?: number[], sections?: string[], sort?: string }} params
 */
export function searchArticles(params = {}) {
  const { q = '', types = [], years = [], sections = [], sort = 'newest' } = params;
  const terms = normalise(q).split(/\s+/).filter(Boolean);

  let results = articles.filter((a) => {
    if (types.length && !types.includes(a.type)) return false;
    if (sections.length && !sections.includes(a.section)) return false;
    if (years.length && !years.includes(a.year)) return false;
    if (!terms.length) return true;
    const hay = INDEX.get(a.id);
    return terms.every((t) => hay.includes(t));
  });

  if (terms.length) {
    results = results
      .map((a) => {
        const title = normalise(a.title);
        const score =
          terms.reduce((n, t) => n + (title.includes(t) ? 3 : 0), 0) +
          terms.reduce((n, t) => n + ((a.keywords || []).some((k) => normalise(k).includes(t)) ? 2 : 0), 0);
        return { a, score };
      })
      .sort((x, y) => y.score - x.score || new Date(y.a.published) - new Date(x.a.published))
      .map((x) => x.a);
  }

  if (sort === 'oldest') results = [...results].sort((a, b) => new Date(a.published) - new Date(b.published));
  else if (sort === 'title') results = [...results].sort((a, b) => a.title.localeCompare(b.title));
  else if (!terms.length || sort === 'newest')
    results = [...results].sort((a, b) => new Date(b.published) - new Date(a.published));

  return results;
}

/** Quick lookup used by the header search dialog. */
export function quickSearch(q, limit = 6) {
  if (!q || q.trim().length < 2) return [];
  return searchArticles({ q }).slice(0, limit);
}

/**
 * Splits text into parts so matched terms can be wrapped in <mark>.
 * Returns [{ text, match }].
 */
export function highlightParts(text, q) {
  const terms = (q || '').trim().split(/\s+/).filter((t) => t.length > 1);
  if (!terms.length || !text) return [{ text, match: false }];
  const escaped = terms.map((t) => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
  // The splitter carries /g and therefore carries lastIndex; testing a part
  // with it would advance that state and mark matches at random. The exact
  // test uses its own stateless expression.
  const splitter = new RegExp(`(${escaped.join('|')})`, 'gi');
  const exact = new RegExp(`^(?:${escaped.join('|')})$`, 'i');
  return text
    .split(splitter)
    .filter((part) => part !== '')
    .map((part) => ({ text: part, match: exact.test(part) }));
}
