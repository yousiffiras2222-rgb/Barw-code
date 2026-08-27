import { journal } from '../data/journal.js';

const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December'
];

const MONTHS_SHORT = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

export function formatDate(iso, style = 'long') {
  if (!iso) return '';
  const d = new Date(iso + (iso.length === 10 ? 'T00:00:00' : ''));
  if (Number.isNaN(d.getTime())) return iso;
  if (style === 'short') return `${d.getDate()} ${MONTHS_SHORT[d.getMonth()]} ${d.getFullYear()}`;
  if (style === 'numeric') return iso;
  return `${d.getDate()} ${MONTHS[d.getMonth()]} ${d.getFullYear()}`;
}

/** "Kakamad FH, Asaad SK, Karim SO, et al." */
export function vancouverAuthors(authors = [], max = 6) {
  const initials = (name) => {
    const parts = name.trim().split(/\s+/);
    const family = parts[parts.length - 1];
    const given = parts
      .slice(0, -1)
      .map((p) => p.replace(/[^A-Za-zÀ-ÿ]/g, '').charAt(0))
      .join('');
    return given ? `${family} ${given}` : family;
  };
  const list = authors.map((a) => initials(a.name));
  if (list.length > max) return `${list.slice(0, max).join(', ')}, et al.`;
  return list.join(', ');
}

/** "Kakamad, Fahmi H." — the order reference managers expect. */
export function familyFirst(name) {
  const parts = String(name).trim().split(/\s+/);
  if (parts.length < 2) return parts[0] || '';
  const family = parts[parts.length - 1];
  return `${family}, ${parts.slice(0, -1).join(' ')}`;
}

/** Display author line, truncated with a real count rather than a bare ellipsis. */
export function authorLine(authors = [], max = 8) {
  if (!authors.length) return '';
  if (authors.length <= max) return authors.map((a) => a.name).join(', ');
  const shown = authors.slice(0, max).map((a) => a.name).join(', ');
  return `${shown} and ${authors.length - max} more`;
}

export function pagesLabel(article) {
  if (!article.pages) return null;
  return article.pages.includes('–') || article.pages.includes('-')
    ? `pp. ${article.pages}`
    : `p. ${article.pages}`;
}

export function citationLine(article) {
  if (!article) return '';
  if (article.status === 'early-view') {
    return `${journal.shortTitle}. ${new Date(article.published).getFullYear()} (early view).`;
  }
  const y = new Date(article.published).getFullYear();
  const loc = article.pages ? `${article.volume}(${article.issue}):${article.pages}` : `${article.volume}(${article.issue})`;
  return `${journal.shortTitle}. ${y};${loc}`;
}

export function doiUrl(doi) {
  return doi ? `https://doi.org/${doi}` : null;
}

/* -------------------------------- Citations -------------------------------- */

export function buildCitation(article, format) {
  if (!article) return '';
  const year = new Date(article.published).getFullYear();
  const loc = article.pages ? `${article.volume}(${article.issue}):${article.pages}` : `${article.volume}(${article.issue})`;
  const early = article.status === 'early-view';

  if (format === 'apa') {
    const names = article.authors
      .map((a) => {
        const parts = a.name.trim().split(/\s+/);
        const family = parts[parts.length - 1];
        const given = parts.slice(0, -1).map((p) => `${p.charAt(0)}.`).join(' ');
        return given ? `${family}, ${given}` : family;
      })
      .join(', ');
    const where = early ? 'Advance online publication' : `${journal.title}, ${loc}`;
    return `${names} (${year}). ${article.title}. ${where}. https://doi.org/${article.doi}`;
  }

  if (format === 'bibtex') {
    const key = `${article.authors[0]?.name.split(/\s+/).pop().toLowerCase() || 'bmj'}${year}`;
    return [
      `@article{${key},`,
      `  title   = {${article.title}},`,
      `  author  = {${article.authors.map((a) => a.name).join(' and ')}},`,
      `  journal = {${journal.title}},`,
      `  year    = {${year}},`,
      ...(early ? [] : [`  volume  = {${article.volume}},`, `  number  = {${article.issue}},`]),
      ...(article.pages ? [`  pages   = {${article.pages.replace('–', '--')}},`] : []),
      `  doi     = {${article.doi}},`,
      `  issn    = {${journal.issn}}`,
      `}`
    ].join('\n');
  }

  if (format === 'ris' || format === 'endnote') {
    return buildExport(article, format).text;
  }

  // Vancouver (default)
  const where = early
    ? `${journal.shortTitle}. ${year}. Epub ahead of issue.`
    : `${journal.shortTitle}. ${year};${loc}.`;
  return `${vancouverAuthors(article.authors)}. ${article.title}. ${where} doi:${article.doi}`;
}

/* --------------------------- Reference-manager export ----------------------
   RIS and EndNote (ENW) are the two formats every reference manager reads, and
   BibTeX covers LaTeX. All three are built from the article record itself, so
   what a reader exports is exactly what the page shows and what the Highwire
   tags in the document head declare. Nothing is fetched and nothing is added.
   -------------------------------------------------------------------------- */

const EXPORTS = {
  ris: { label: 'RIS', extension: 'ris', mime: 'application/x-research-info-systems' },
  bibtex: { label: 'BibTeX', extension: 'bib', mime: 'application/x-bibtex' },
  endnote: { label: 'EndNote', extension: 'enw', mime: 'application/x-endnote-refer' }
};

export const exportFormats = Object.entries(EXPORTS).map(([id, meta]) => ({ id, ...meta }));

/**
 * Builds a downloadable citation file.
 * @returns {{ text: string, filename: string, mime: string, label: string }}
 */
export function buildExport(article, format = 'ris') {
  const meta = EXPORTS[format] || EXPORTS.ris;
  const year = article ? new Date(article.published).getFullYear() : '';
  const early = article && article.status === 'early-view';
  const [firstPage, lastPage] = String((article && article.pages) || '').split(/[–-]/);
  const abstract =
    (article && article.abstract && article.abstract.parts.map((p) => p.text).join(' ')) || '';
  const url = article ? `https://doi.org/${article.doi}` : '';

  const stem = article
    ? `${(article.authors[0]?.name.split(/\s+/).pop() || 'barw').toLowerCase()}-${year}-${
        String(article.doi).split('/').pop() || 'article'
      }`.replace(/[^a-z0-9-]+/gi, '-')
    : 'citation';

  let text;
  if (format === 'bibtex') {
    text = buildCitation(article, 'bibtex');
  } else if (format === 'endnote') {
    const lines = ['%0 Journal Article'];
    article.authors.forEach((a) => lines.push(`%A ${familyFirst(a.name)}`));
    lines.push(`%T ${article.title}`);
    lines.push(`%J ${journal.title}`);
    lines.push(`%D ${year}`);
    if (!early) {
      lines.push(`%V ${article.volume}`);
      lines.push(`%N ${article.issue}`);
      if (article.pages) lines.push(`%P ${article.pages}`);
    } else {
      lines.push('%9 Advance online publication');
    }
    lines.push(`%R ${article.doi}`);
    lines.push(`%@ ${journal.issn}`);
    lines.push(`%U ${url}`);
    lines.push(`%I ${journal.publisher}`);
    (article.keywords || []).forEach((k) => lines.push(`%K ${k}`));
    if (abstract) lines.push(`%X ${abstract}`);
    // %8 is EndNote's full publication date. (%[ is "date accessed", which is
    // a fact about the reader, not about the article.)
    lines.push(`%8 ${article.published}`);
    text = `${lines.join('\n')}\n`;
  } else {
    const lines = ['TY  - JOUR'];
    article.authors.forEach((a) => lines.push(`AU  - ${familyFirst(a.name)}`));
    lines.push(`TI  - ${article.title}`);
    lines.push(`T2  - ${journal.title}`);
    lines.push(`J2  - ${journal.shortTitle}`);
    lines.push(`PY  - ${year}`);
    lines.push(`DA  - ${String(article.published).replace(/-/g, '/')}`);
    if (!early) {
      lines.push(`VL  - ${article.volume}`);
      lines.push(`IS  - ${article.issue}`);
      if (firstPage) lines.push(`SP  - ${firstPage.trim()}`);
      if (lastPage) lines.push(`EP  - ${lastPage.trim()}`);
    } else {
      lines.push('M3  - Advance online publication');
    }
    lines.push(`DO  - ${article.doi}`);
    lines.push(`SN  - ${journal.issn}`);
    lines.push(`UR  - ${url}`);
    lines.push(`PB  - ${journal.publisher}`);
    lines.push(`CY  - ${journal.place}`);
    (article.keywords || []).forEach((k) => lines.push(`KW  - ${k}`));
    if (abstract) lines.push(`AB  - ${abstract}`);
    lines.push(`LA  - en`);
    lines.push('ER  - ');
    text = `${lines.join('\n')}\n`;
  }

  return { text, filename: `${stem}.${meta.extension}`, mime: meta.mime, label: meta.label };
}

/**
 * Hands a built citation file to the browser.
 *
 * Object URLs are revoked on the next frame rather than immediately, because
 * Safari cancels the download if the URL disappears in the same tick.
 */
export function downloadCitation(article, format) {
  const { text, filename, mime } = buildExport(article, format);
  const blob = new Blob([text], { type: `${mime};charset=utf-8` });
  const href = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = href;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(href), 0);
}

/** Strips `[1]`-style markers for use in list snippets. */
export function plainSnippet(article, length = 220) {
  const source =
    (article.abstract && article.abstract.parts.map((p) => p.text).join(' ')) ||
    (article.body && article.body.filter((b) => b.type === 'p').map((b) => b.text).join(' ')) ||
    '';
  const clean = source.replace(/\s*\[[\d,\s–-]+\]/g, '').trim();
  if (!clean) return '';
  if (clean.length <= length) return clean;
  const cut = clean.slice(0, length);
  return `${cut.slice(0, cut.lastIndexOf(' '))}…`;
}
