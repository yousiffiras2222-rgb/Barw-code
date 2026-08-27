import { Link, useParams } from 'react-router-dom';
import { Breadcrumbs, IssueCover, PageHeader } from '../components/Primitives.jsx';
import Reveal from '../components/Reveal.jsx';
import { ArticleList, IssueContents } from '../components/ArticleLists.jsx';
import {
  getCurrentIssue,
  getEarlyView,
  getIssue,
  getIssueSections,
  getVolumes,
  issueLabel,
  journal
} from '../data/index.js';
import { formatDate } from '../lib/format.js';
import { usePageMeta } from '../lib/meta.js';
import NotFound from './NotFound.jsx';

/* ------------------------------- Issue view -------------------------------- */

function IssueView({ issue, isCurrent }) {
  usePageMeta(
    `${issueLabel(issue)} (${issue.dateRange})`,
    `Table of contents for ${issueLabel(issue)} of ${journal.title}, ${issue.dateRange}.`
  );
  const sections = getIssueSections(issue.id);
  const count = sections.reduce((n, s) => n + s.items.length, 0);

  return (
    <div className="container">
      <Breadcrumbs
        trail={[{ label: 'Archive', to: '/archive' }, { label: issueLabel(issue) }]}
      />

      <header className="issuehead">
        <IssueCover issue={issue} linkTo={false} />
        <div>
          <p className="page-head__kicker">{isCurrent ? 'Current issue' : 'Archive'}</p>
          <h1>{issueLabel(issue)}</h1>
          <p className="lede" style={{ marginBottom: '1.25rem' }}>
            {issue.dateRange}
            {issue.inaugural ? ' · Inaugural issue' : ''}
          </p>
          <dl className="deflist" style={{ maxWidth: '30rem' }}>
            <div>
              <dt>Published</dt>
              <dd>{formatDate(issue.published)}</dd>
            </div>
            <div>
              <dt>Articles</dt>
              <dd>{count > 0 ? count : 'Contents being migrated'}</dd>
            </div>
            <div>
              <dt>ISSN</dt>
              <dd>{journal.issn} (online)</dd>
            </div>
          </dl>
        </div>
      </header>

      {count > 0 ? (
        <IssueContents sections={sections} />
      ) : (
        <div className="empty">
          <h2>Contents for this issue are being migrated</h2>
          <p>
            The articles in {issueLabel(issue)} are published and citable, and remain available on the
            journal’s current platform while metadata is transferred.
          </p>
          <p style={{ marginTop: '1.25rem' }}>
            <a className="btn btn--sm" href={journal.legacyUrl} rel="noreferrer">
              View on the current site
            </a>
          </p>
        </div>
      )}
    </div>
  );
}

/* ------------------------------ Current issue ------------------------------ */

export function CurrentIssue() {
  const issue = getCurrentIssue();
  return <IssueView issue={issue} isCurrent />;
}

/* --------------------------------- Issue ---------------------------------- */

export function Issue() {
  const { id } = useParams();
  const issue = getIssue(id);
  if (!issue) return <NotFound />;
  return <IssueView issue={issue} isCurrent={Boolean(issue.current)} />;
}

/* -------------------------------- Archive ---------------------------------- */

export function Archive() {
  usePageMeta(
    'Archive',
    `Every issue of ${journal.title} since 2023. All content is open access.`
  );
  const volumes = getVolumes();

  return (
    <div className="container">
      <PageHeader
        kicker="Archive"
        title="Every issue since 2023"
        lede="Barw Medical Journal published quarterly from its inaugural issue in 2023 through 2025, and biannually from 2026. All content is open access."
      />

      <div className="archive-layout">
        <nav className="yearnav" aria-label="Jump to volume">
          <p className="docnav__title">Volumes</p>
          <ul>
            {volumes.map((v) => (
              <li key={v.volume}>
                <a href={`#volume-${v.volume}`}>
                  {v.year} · Vol. {v.volume}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          {volumes.map((v) => (
            <Reveal as="section" className="volume" id={`volume-${v.volume}`} key={v.volume}>
              <div className="volume__head">
                <h2 className="volume__year">{v.year}</h2>
                <p className="volume__label">
                  Volume {v.volume} · {v.issues.length} {v.issues.length === 1 ? 'issue' : 'issues'}
                </p>
              </div>

              <div className="shelf">
                {v.issues.map((issue, i) => (
                  <Reveal key={issue.id} delay={Math.min(i, 5) * 70}>
                    <IssueCover issue={issue} />
                    <div className="shelf__caption">
                      <p className="shelf__issue">
                        Issue {issue.number}
                        {issue.current ? ' — current' : ''}
                      </p>
                      <p className="shelf__dates">{issue.dateRange}</p>
                      {issue.articleCount > 0 && (
                        <span className="shelf__count">
                          {issue.articleCount} {issue.articleCount === 1 ? 'article' : 'articles'}
                        </span>
                      )}
                    </div>
                  </Reveal>
                ))}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ------------------------------- Early view -------------------------------- */

export function EarlyView() {
  usePageMeta(
    'Early view',
    'Peer-reviewed articles published online with a DOI ahead of issue assignment.'
  );
  const items = getEarlyView();

  return (
    <div className="container container--narrow">
      <PageHeader
        kicker="Early view"
        title="Accepted and published ahead of issue"
        lede="These articles have completed peer review and copy-editing. They carry a DOI and are citable now; page numbers are assigned when the article appears in an issue."
      />

      {items.length ? (
        <ArticleList items={items} headingLevel={2} />
      ) : (
        <div className="empty">
          <h2>No articles are in early view</h2>
          <p>
            Everything accepted has been assigned to an issue. See the{' '}
            <Link to="/current">current issue</Link> for the most recent research.
          </p>
        </div>
      )}
    </div>
  );
}
