import { Link } from 'react-router-dom';
import { OpenAccessMark } from './Primitives.jsx';
import Reveal from './Reveal.jsx';
import { authorLine, citationLine, formatDate, pagesLabel, plainSnippet } from '../lib/format.js';
import { highlightParts } from '../lib/search.js';

function Highlighted({ text, query }) {
  if (!query) return text;
  return highlightParts(text, query).map((part, i) =>
    part.match ? <mark key={i}>{part.text}</mark> : <span key={i}>{part.text}</span>
  );
}

/**
 * The default article row.
 *
 * The entry itself is held to a scanning measure; the bibliographic apparatus
 * — citation line, DOI, the two file links — sits in a second column ranged to
 * the right of it. Wherever the list has the width for two columns it takes
 * them, which is what closes the empty right-hand third of the browse and
 * archive pages; wherever it does not, the apparatus falls back under the
 * entry. The switch is a container query on the list, so the same row works in
 * the homepage's narrow column and in the browse page's wide one without
 * either of them having to know about the other.
 */
export function ArticleListItem({
  article,
  query = '',
  compact = false,
  showSnippet = true,
  headingLevel = 3
}) {
  const early = article.status === 'early-view';
  const snippet = showSnippet ? plainSnippet(article, compact ? 130 : 210) : '';
  // The list sits under a section heading on some pages and directly under the
  // page title on others, so the level is set by the caller.
  const Heading = `h${headingLevel}`;

  return (
    <article className={`artitem${compact ? ' artitem--compact' : ''}`}>
      <div className="artitem__entry">
        <div className="artitem__top">
          <span className={`artitem__type${early ? ' artitem__type--flag' : ''}`}>
            {early ? `Early view · ${article.type}` : article.type}
          </span>
          <span className="artitem__date">{formatDate(article.published, 'short')}</span>
          {article.openAccess && <OpenAccessMark />}
        </div>

        <Heading className="artitem__title">
          <Link to={`/articles/${article.slug}`}>
            <Highlighted text={article.title} query={query} />
          </Link>
        </Heading>

        <p className="artitem__authors">
          <Highlighted text={authorLine(article.authors, compact ? 4 : 8)} query={query} />
        </p>

        {snippet && !compact && <p className="artitem__snippet">{snippet}</p>}
      </div>

      <div className="artitem__apparatus">
        <p className="artitem__cite">{citationLine(article)}</p>
        {article.pages && <p className="artitem__pages">{pagesLabel(article)}</p>}
        <p className="artitem__doi">
          <a href={`https://doi.org/${article.doi}`} rel="noreferrer">
            doi:{article.doi}
          </a>
        </p>
        <p className="artitem__files">
          <Link to={`/articles/${article.slug}`}>Full text</Link>
          <a href={`https://doi.org/${article.doi}`} rel="noreferrer">
            PDF
          </a>
        </p>
      </div>
    </article>
  );
}

export function ArticleList({
  items,
  query = '',
  compact = false,
  showSnippet = true,
  headingLevel = 3,
  reveal = true
}) {
  return (
    <ul className="artlist">
      {items.map((a, i) => {
        const row = (
          <ArticleListItem
            article={a}
            query={query}
            compact={compact}
            showSnippet={showSnippet}
            headingLevel={headingLevel}
          />
        );
        return (
          <li key={a.id}>
            {reveal ? <Reveal delay={Math.min(i, 5) * 55}>{row}</Reveal> : row}
          </li>
        );
      })}
    </ul>
  );
}

/**
 * The contents page: section heading, then the entry on the left and its
 * apparatus on the right, as a printed table of contents sets it.
 *
 * The folio used to range to the container edge on its own, leaving half the
 * row unbridged at desk widths. It now sits at the head of a real second
 * column — folio, then the two file links — so the eye is carried across the
 * row by content rather than by leader dots or by nothing at all.
 */
export function IssueContents({ sections }) {
  return (
    <div className="contents">
      {sections.map(({ section, items }) => (
        <Reveal as="section" className="contents__section" key={section}>
          <h2 className="contents__title">{section}</h2>
          <ul className="contents__list">
            {items.map((a) => (
              <li className="contents__row" key={a.id}>
                <div className="contents__main">
                  <h3 className="contents__heading">
                    <Link to={`/articles/${a.slug}`}>{a.title}</Link>
                  </h3>
                  <p className="contents__authors">{authorLine(a.authors, 10)}</p>
                  <p className="contents__type">{a.type}</p>
                </div>
                <div className="contents__apparatus">
                  <p className="contents__pages">{a.pages || '—'}</p>
                  <div className="contents__links">
                    <Link to={`/articles/${a.slug}`}>Full text</Link>
                    <a href={`https://doi.org/${a.doi}`} rel="noreferrer">
                      PDF
                    </a>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </Reveal>
      ))}
    </div>
  );
}
