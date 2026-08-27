import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Breadcrumbs, IssueCover, OpenAccessMark, PanelHead } from '../components/Primitives.jsx';
import {
  Abstract,
  ArticleBody,
  CiteBlock,
  Declarations,
  References
} from '../components/ArticleBody.jsx';
import { ArticleList } from '../components/ArticleLists.jsx';
import {
  getArticle,
  getArticleExhibits,
  getArticleHistory,
  getArticleMetrics,
  getCitedBy,
  getCorrespondence,
  getIssue,
  getLicenceTerms,
  getRelated,
  getSiblings,
  issueLabel,
  journal
} from '../data/index.js';
import { citationLine, formatDate, pagesLabel, plainSnippet } from '../lib/format.js';
import { useCitationMeta, usePageMeta } from '../lib/meta.js';
import NotFound from './NotFound.jsx';

const slugify = (s) =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');

/* ------------------------------ Author list -------------------------------- */

function Authors({ authors, affiliations }) {
  const [showAff, setShowAff] = useState(false);
  const hasAff = affiliations && affiliations.length > 0;

  return (
    <>
      <p className="authors">
        {authors.map((a, i) => (
          <span key={a.name}>
            <span className="authors__name">
              {a.name}
              {hasAff && a.aff && <sup>{a.aff.join(',')}</sup>}
              {a.corresponding && (
                <sup className="authors__corr" title="Corresponding author">
                  *
                </sup>
              )}
            </span>
            {i < authors.length - 1 ? ', ' : ''}
          </span>
        ))}
      </p>

      {hasAff && (
        <>
          <button
            type="button"
            className="disclosure"
            aria-expanded={showAff}
            onClick={() => setShowAff((v) => !v)}
          >
            {showAff ? 'Hide affiliations' : `Show affiliations (${affiliations.length})`}
          </button>
          {showAff && (
            <ul className="affiliations">
              {affiliations.map((aff) => (
                <li key={aff.n}>
                  <span className="affiliations__n">{aff.n}</span>
                  <span>{aff.text}</span>
                </li>
              ))}
              {authors.some((a) => a.corresponding) && (
                <li>
                  <span className="affiliations__n">*</span>
                  <span>
                    Corresponding author:{' '}
                    {authors
                      .filter((a) => a.corresponding)
                      .map((a) => a.name)
                      .join(', ')}
                  </span>
                </li>
              )}
            </ul>
          )}
        </>
      )}
    </>
  );
}

/* ------------------------------ Reading rail ------------------------------- */

function ReadingRail({ items, current, article }) {
  return (
    <aside className="readrail" aria-label="On this page">
      <p className="readrail__title">On this page</p>
      <ul className="readrail__list">
        {items.map((item) => (
          <li key={item.id}>
            <a href={`#${item.id}`} className={current === item.id ? 'is-current' : undefined}>
              {item.label}
            </a>
          </li>
        ))}
      </ul>

      <p className="readrail__title">Article</p>
      <div className="readrail__actions">
        <a href={`https://doi.org/${article.doi}`} rel="noreferrer">
          Download PDF
        </a>
        <a href={`https://doi.org/${article.doi}`} rel="noreferrer">
          Download XML
        </a>
        <a href="#cite">Cite and export</a>
      </div>
    </aside>
  );
}

/* --------------------------- Article apparatus ----------------------------- */
/*
 * Everything a researcher reaches for that is not the prose: where to write,
 * what may be reused and on what terms, what the figures are, when the record
 * changed, and who has cited it. On desks it occupies the right-hand column
 * that used to be empty; under 1200px it becomes a section below the article.
 *
 * Two panels describe data the journal does not publish. Neither invents a
 * number: they say what is not measured here and hand the reader the query
 * that answers it elsewhere.
 */

function MetricsPanel() {
  const metrics = getArticleMetrics();
  if (metrics.available) {
    return (
      <section className="panel">
        <PanelHead>Usage</PanelHead>
        <dl className="panel__figures">
          <div>
            <dt>Views</dt>
            <dd>{metrics.views}</dd>
          </div>
          <div>
            <dt>Downloads</dt>
            <dd>{metrics.downloads}</dd>
          </div>
        </dl>
        {metrics.since && <p className="panel__note">Counted since {formatDate(metrics.since, 'short')}.</p>}
      </section>
    );
  }
  return (
    <section className="panel">
      <PanelHead>Usage</PanelHead>
      <p className="panel__note">
        The journal does not publish view or download counts, so none are shown here.
      </p>
    </section>
  );
}

function CitedByPanel({ article }) {
  const cited = getCitedBy(article);
  return (
    <section className="panel">
      <PanelHead>Cited by</PanelHead>
      {cited.available ? (
        <p className="panel__figure">{cited.count}</p>
      ) : (
        <>
          <p className="panel__note">
            Citations to this article are counted by the services that index it, not by this site.
          </p>
          <ul className="panel__links">
            {cited.lookups.map((l) => (
              <li key={l.label}>
                <a href={l.href} rel="noreferrer" target="_blank">
                  Look up in {l.label}
                  <span className="vh"> (opens in a new tab)</span>
                </a>
              </li>
            ))}
          </ul>
        </>
      )}
    </section>
  );
}

function ExhibitsPanel({ article }) {
  const { items, inFullText } = getArticleExhibits(article);
  if (!inFullText) {
    return (
      <section className="panel">
        <PanelHead>Figures and tables</PanelHead>
        <p className="panel__note">
          The figures and tables for this article are in the PDF of record. They will be listed here when the
          full text is migrated.
        </p>
      </section>
    );
  }
  if (!items.length) return null;
  return (
    <section className="panel">
      <PanelHead>Figures and tables</PanelHead>
      <ol className="panel__exhibits">
        {items.map((x) => (
          <li key={x.id}>
            <a href={`#${x.id}`}>
              <span className="panel__exlabel">{x.label}</span>
              <span className="panel__excap">{x.caption}</span>
            </a>
          </li>
        ))}
      </ol>
    </section>
  );
}

function CorrespondencePanel({ article }) {
  const { authors, office, hasAuthorEmail } = getCorrespondence(article);
  if (!authors.length) return null;
  return (
    <section className="panel">
      <PanelHead>Correspondence</PanelHead>
      <ul className="panel__people">
        {authors.map((a) => (
          <li key={a.name}>
            <p className="panel__name">{a.name}</p>
            {a.affiliations.map((aff) => (
              <p className="panel__aff" key={aff}>
                {aff}
              </p>
            ))}
            {a.email && (
              <p className="panel__mail">
                <a href={`mailto:${a.email}`}>{a.email}</a>
              </p>
            )}
          </li>
        ))}
      </ul>
      {!hasAuthorEmail && (
        <p className="panel__note">
          The journal does not publish author addresses. Write to the editorial office at{' '}
          <a href={`mailto:${office}?subject=${encodeURIComponent(article.title)}`}>{office}</a> and
          correspondence will be forwarded.
        </p>
      )}
    </section>
  );
}

function HistoryPanel({ article }) {
  const rows = getArticleHistory(article);
  if (!rows.length) return null;
  return (
    <section className="panel">
      <PanelHead>Version and history</PanelHead>
      <dl className="panel__dl">
        {rows.map((r) => (
          <div key={r.term}>
            <dt>{r.term}</dt>
            <dd>{formatDate(r.value, 'short')}</dd>
          </div>
        ))}
      </dl>
      <p className="panel__note">
        This is version 1, the version of record. Any correction is published as a separate, linked notice;
        the original article is never replaced or withdrawn.
      </p>
    </section>
  );
}

function LicencePanel({ article }) {
  const licence = getLicenceTerms(article);
  return (
    <section className="panel">
      <PanelHead>Licence and reuse</PanelHead>
      <p className="panel__name">
        <a href={licence.url} rel="license noreferrer">
          {licence.fullName}
        </a>
      </p>
      <ul className="panel__terms">
        {licence.terms.map((t) => (
          <li key={t}>{t}</li>
        ))}
      </ul>
      <p className="panel__note">{licence.holder} No permission request is needed for any of the above.</p>
    </section>
  );
}

function ArticleApparatus({ article }) {
  return (
    <aside className="apparatus" aria-labelledby="about-this-article" id="about-this-article-panel">
      <h2 className="apparatus__head" id="about-this-article">
        About this article
      </h2>
      <ExhibitsPanel article={article} />
      <CorrespondencePanel article={article} />
      <HistoryPanel article={article} />
      <LicencePanel article={article} />
      <CitedByPanel article={article} />
      <MetricsPanel />
    </aside>
  );
}

/* -------------------------- Abstract-only record --------------------------- */
/**
 * Fourteen of the twenty records carry no JATS body yet. That is a migration
 * state, not a failure, and the page says so in those terms: it names what the
 * reader has in front of them, what is in the file, and why the two differ.
 * The file links are the primary action here rather than one of four equal
 * buttons in a row.
 */
function VersionOfRecord({ article, issue }) {
  return (
    <section className="vor" id="version-of-record">
      <h2 className="vor__head">The full text is in the PDF of record</h2>
      <p className="vor__lede">
        This article was published as a typeset PDF and JATS XML. The abstract above is the version of
        record’s own summary; the complete text, its figures, its tables and its reference list are in the
        files below. The citation, the metadata and the exports on this page all describe that same version
        of record.
      </p>
      <div className="vor__actions">
        <a className="btn btn--primary" href={`https://doi.org/${article.doi}`} rel="noreferrer">
          Read the PDF
        </a>
        <a className="btn" href={`https://doi.org/${article.doi}`} rel="noreferrer">
          JATS XML
        </a>
      </div>
      <dl className="vor__facts">
        <div>
          <dt>Citable now</dt>
          <dd>{citationLine(article)}</dd>
        </div>
        <div>
          <dt>Permanent link</dt>
          <dd>
            <a href={`https://doi.org/${article.doi}`} rel="noreferrer">
              doi.org/{article.doi}
            </a>
          </dd>
        </div>
        <div>
          <dt>Where it sits</dt>
          <dd>
            {issue ? (
              <Link to={`/issues/${issue.id}`}>
                {issueLabel(issue)}
                {article.pages ? `, ${pagesLabel(article)}` : ''}
              </Link>
            ) : (
              'Early view — awaiting issue assignment'
            )}
          </dd>
        </div>
      </dl>
    </section>
  );
}

/* --------------------------------- Page ------------------------------------ */

export default function Article({ onProgress }) {
  const { slug } = useParams();
  const article = getArticle(slug);
  const bodyRef = useRef(null);
  const [current, setCurrent] = useState(null);

  const toc = useMemo(() => {
    if (!article) return [];
    const items = [];
    if (article.abstract) items.push({ id: 'abstract', label: 'Abstract' });
    const hasBody = article.body && article.body.length > 0;
    (article.body || [])
      .filter((b) => b.type === 'h2')
      .forEach((b) => items.push({ id: slugify(b.text), label: b.text }));
    // A record without a body still has sections; the rail lists the ones it
    // actually has rather than collapsing to two entries and reading broken.
    if (!hasBody) items.push({ id: 'version-of-record', label: 'Full text (PDF)' });
    if (article.declarations) items.push({ id: 'declarations', label: 'Declarations' });
    if (article.references && article.references.length) items.push({ id: 'references', label: 'References' });
    items.push({ id: 'cite', label: 'Cite and export' });
    items.push({ id: 'about-this-article', label: 'About this article' });
    return items;
  }, [article]);

  // Scroll to top on article change, and drive the header progress hairline.
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  useEffect(() => {
    if (!onProgress) return undefined;
    const onScroll = () => {
      const el = bodyRef.current;
      if (!el) return;
      const start = el.offsetTop;
      const end = start + el.offsetHeight - window.innerHeight;
      const pct = end <= start ? 0 : ((window.scrollY - start) / (end - start)) * 100;
      onProgress(Math.min(100, Math.max(0, pct)));
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      onProgress(null);
    };
  }, [onProgress, slug]);

  // Highlight the section currently in view.
  useEffect(() => {
    if (!toc.length || typeof IntersectionObserver === 'undefined') return undefined;
    const nodes = toc.map((t) => document.getElementById(t.id)).filter(Boolean);
    if (!nodes.length) return undefined;
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setCurrent(visible[0].target.id);
      },
      { rootMargin: '-15% 0px -70% 0px', threshold: 0 }
    );
    nodes.forEach((n) => io.observe(n));
    return () => io.disconnect();
  }, [toc, slug]);

  usePageMeta(
    article ? article.title : 'Article not found',
    article ? plainSnippet(article, 300) : undefined
  );
  useCitationMeta(article);

  if (!article) return <NotFound />;

  const issue = article.issueId ? getIssue(article.issueId) : null;
  const { prev, next } = getSiblings(article);
  const related = getRelated(article, 3);
  const early = article.status === 'early-view';
  const hasBody = article.body && article.body.length > 0;
  const hasRefs = Boolean(article.references && article.references.length);

  return (
    <div className="container reading">
      <Breadcrumbs
        trail={[
          early
            ? { label: 'Early view', to: '/early-view' }
            : { label: issue ? issueLabel(issue) : 'Archive', to: issue ? `/issues/${issue.id}` : '/archive' },
          { label: article.type }
        ]}
      />

      <div className="article-layout">
        <ReadingRail items={toc} current={current} article={article} />

        <div className="article-main">
          <article className="sheet" ref={bodyRef}>
            <p className="folio">
              <span>{citationLine(article)}</span>
              <span>{early ? 'Early view' : `${issue ? issue.dateRange : ''}`}</span>
            </p>

            <header className="arthead">
              <p className={`arthead__type${early ? ' arthead__type--flag' : ''}`}>
                {early ? `Early view · ${article.type}` : article.type}
              </p>
              <h1 className="arthead__title">{article.title}</h1>

              <Authors authors={article.authors} affiliations={article.affiliations} />

              {article.correctsCitation && (
                <aside className="artnote" style={{ marginTop: 0 }}>
                  <p className="artnote__label">This notice corrects</p>
                  <p>{article.correctsCitation}</p>
                </aside>
              )}

              <dl className="metastrip">
                <div>
                  <dt>Published</dt>
                  <dd>{formatDate(article.published, 'short')}</dd>
                </div>
                {article.accepted && (
                  <div>
                    <dt>Accepted</dt>
                    <dd>{formatDate(article.accepted, 'short')}</dd>
                  </div>
                )}
                <div>
                  <dt>{early ? 'Status' : 'Volume'}</dt>
                  <dd>
                    {early ? (
                      'Ahead of issue'
                    ) : (
                      <>
                        {article.volume}({article.issue})
                        {article.pages ? ` · ${pagesLabel(article)}` : ''}
                      </>
                    )}
                  </dd>
                </div>
                <div>
                  <dt>DOI</dt>
                  <dd>
                    <a href={`https://doi.org/${article.doi}`} rel="noreferrer">
                      {article.doi}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt>Licence</dt>
                  <dd>
                    <a href={journal.licenseUrl} rel="license noreferrer">
                      {article.license}
                    </a>
                  </dd>
                </div>
              </dl>

              <div className="artactions">
                <a className="btn btn--sm" href={`https://doi.org/${article.doi}`} rel="noreferrer">
                  PDF
                </a>
                <a className="btn btn--sm" href={`https://doi.org/${article.doi}`} rel="noreferrer">
                  XML
                </a>
                <a className="btn btn--sm" href="#cite">
                  Cite
                </a>
                {article.openAccess && (
                  <span style={{ alignSelf: 'center', marginLeft: '0.5rem' }}>
                    <OpenAccessMark />
                  </span>
                )}
                {article.peerReviewed === false && (
                  <span className="micro" style={{ alignSelf: 'center', marginLeft: '0.5rem' }}>
                    Not peer reviewed
                  </span>
                )}
              </div>
            </header>

            <Abstract abstract={article.abstract} keywords={article.keywords} />

            {hasBody ? (
              <ArticleBody blocks={article.body} hasRefs={hasRefs} doi={article.doi} />
            ) : (
              <VersionOfRecord article={article} issue={issue} />
            )}

            <Declarations items={article.declarations} />
            <References items={article.references} />
            <CiteBlock article={article} />

            {(prev || next) && (
              <nav className="artnav" aria-label="Other articles in this issue">
                <div>
                  {prev && (
                    <Link to={`/articles/${prev.slug}`}>
                      <p className="artnav__dir">Previous in issue</p>
                      <p className="artnav__title">{prev.title}</p>
                    </Link>
                  )}
                </div>
                <div className="artnav__next">
                  {next && (
                    <Link to={`/articles/${next.slug}`}>
                      <p className="artnav__dir">Next in issue</p>
                      <p className="artnav__title">{next.title}</p>
                    </Link>
                  )}
                </div>
              </nav>
            )}
          </article>

          {/* ---------------------- Issue + related ---------------------- */}
          <div className="article-foot">
            {issue && (
              <section aria-labelledby="in-issue">
                <div className="section-head">
                  <h2 id="in-issue">Published in</h2>
                  <Link to={`/issues/${issue.id}`} className="arrowlink">
                    Issue contents
                  </Link>
                </div>
                <div className="article-foot__issue">
                  <div className="article-foot__cover">
                    <IssueCover issue={issue} />
                  </div>
                  <div>
                    <p className="article-foot__vol">{issueLabel(issue)}</p>
                    <p className="mono">{issue.dateRange}</p>
                    <p className="mono">ISSN {journal.issn}</p>
                  </div>
                </div>
              </section>
            )}

            {related.length > 0 && (
              <section aria-labelledby="related">
                <div className="section-head">
                  <h2 id="related">Related articles</h2>
                </div>
                <ArticleList items={related} compact showSnippet={false} />
              </section>
            )}
          </div>
        </div>

        <ArticleApparatus article={article} />
      </div>
    </div>
  );
}
