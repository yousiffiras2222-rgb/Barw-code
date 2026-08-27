import { useEffect } from 'react';
import { journal } from '../data/journal.js';

const SUFFIX = journal.title;

function setTag(selector, attrs) {
  let el = document.head.querySelector(selector);
  if (!el) {
    el = document.createElement(attrs.tag || 'meta');
    el.dataset.managed = 'true';
    document.head.appendChild(el);
  }
  Object.entries(attrs).forEach(([k, v]) => {
    if (k !== 'tag' && v != null) el.setAttribute(k, v);
  });
  return el;
}

function clearManaged() {
  document.head.querySelectorAll('[data-managed="true"]').forEach((el) => el.remove());
}

/**
 * Sets the document title and description for a route.
 *
 * Every page needs its own title: it is what appears in a browser tab, in
 * history, in a bookmark and in anything the reader pastes into a message.
 */
export function usePageMeta(title, description) {
  useEffect(() => {
    document.title = title ? `${title} — ${SUFFIX}` : SUFFIX;
    if (description) {
      const el = document.head.querySelector('meta[name="description"]');
      if (el) el.setAttribute('content', description);
    }
  }, [title, description]);
}

/**
 * Emits the bibliographic metadata that reference managers and scholarly
 * indexes read from an article page.
 *
 * These are Highwire Press tags — the format Google Scholar, Zotero, Mendeley
 * and EndNote all parse. Without them an article cannot be indexed correctly
 * or captured by a citation manager, which matters directly to a journal
 * seeking inclusion in DOAJ, PubMed and Scopus. Dublin Core terms and a
 * ScholarlyArticle JSON-LD block are included alongside for search engines.
 */
export function useCitationMeta(article) {
  useEffect(() => {
    if (!article) return undefined;

    const pdfUrl = `https://doi.org/${article.doi}`;
    const [firstPage, lastPage] = (article.pages || '').split(/[–-]/);
    const abstract =
      article.abstract?.parts.map((p) => p.text).join(' ').slice(0, 800) || undefined;

    const tags = [
      ['citation_journal_title', journal.title],
      ['citation_journal_abbrev', journal.shortTitle],
      ['citation_publisher', journal.publisher],
      ['citation_issn', journal.issn],
      ['citation_title', article.title],
      ['citation_publication_date', article.published?.replace(/-/g, '/')],
      ['citation_online_date', article.published?.replace(/-/g, '/')],
      ['citation_doi', article.doi],
      ['citation_abstract_html_url', window.location.href],
      ['citation_pdf_url', pdfUrl],
      ['citation_language', 'en'],
      ...(article.status === 'early-view'
        ? []
        : [
            ['citation_volume', String(article.volume)],
            ['citation_issue', String(article.issue)],
            ...(firstPage ? [['citation_firstpage', firstPage.trim()]] : []),
            ...(lastPage ? [['citation_lastpage', lastPage.trim()]] : [])
          ]),
      ...(article.keywords || []).map((k) => ['citation_keywords', k]),
      ['dc.title', article.title],
      ['dc.identifier', `doi:${article.doi}`],
      ['dc.date', article.published],
      ['dc.publisher', journal.publisher],
      ['dc.rights', article.license]
    ];

    // One tag per author, in order — indexes rely on the repetition.
    article.authors.forEach((a) => {
      tags.push(['citation_author', a.name]);
      (a.aff || []).forEach((n) => {
        const aff = (article.affiliations || []).find((x) => String(x.n) === String(n));
        if (aff) tags.push(['citation_author_institution', aff.text]);
      });
    });

    tags.forEach(([name, content]) => {
      if (!content) return;
      const el = document.createElement('meta');
      el.setAttribute('name', name);
      el.setAttribute('content', content);
      el.dataset.managed = 'true';
      document.head.appendChild(el);
    });

    const jsonld = document.createElement('script');
    jsonld.type = 'application/ld+json';
    jsonld.dataset.managed = 'true';
    jsonld.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'ScholarlyArticle',
      headline: article.title,
      name: article.title,
      abstract,
      datePublished: article.published,
      inLanguage: 'en',
      isAccessibleForFree: Boolean(article.openAccess),
      license: journal.licenseUrl,
      keywords: (article.keywords || []).join(', '),
      author: article.authors.map((a) => ({ '@type': 'Person', name: a.name })),
      identifier: [{ '@type': 'PropertyValue', propertyID: 'DOI', value: article.doi }],
      isPartOf: {
        '@type': 'PublicationIssue',
        issueNumber: article.issue,
        isPartOf: {
          '@type': 'PublicationVolume',
          volumeNumber: article.volume,
          isPartOf: {
            '@type': 'Periodical',
            name: journal.title,
            issn: journal.issn,
            publisher: { '@type': 'Organization', name: journal.publisher }
          }
        }
      }
    });
    document.head.appendChild(jsonld);

    const canonical = setTag('link[rel="canonical"]', {
      tag: 'link',
      rel: 'canonical',
      href: window.location.href
    });
    canonical.dataset.managed = 'true';

    return clearManaged;
  }, [article]);
}
