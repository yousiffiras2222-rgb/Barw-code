import { Link } from 'react-router-dom';
import { AtAGlance, IssueCover, OpenAccessMark, SectionHead } from '../components/Primitives.jsx';
import { ArticleList, ArticleListItem } from '../components/ArticleLists.jsx';
import Reveal from '../components/Reveal.jsx';
import {
  getCurrentIssue,
  getHomeFeed,
  getIssueSections,
  getSectionCounts,
  issueLabel,
  journal
} from '../data/index.js';
import { authorLine, citationLine, formatDate, plainSnippet } from '../lib/format.js';
import { usePageMeta } from '../lib/meta.js';

export default function Home() {
  usePageMeta(null, journal.description);
  const issue = getCurrentIssue();
  const sections = getIssueSections(issue.id);
  // One selector assembles all three article bands, so the lead, the latest
  // list and the early-view band cannot show the same record twice.
  const { lead, latest, earlyView } = getHomeFeed({ latest: 5, early: 3 });
  const sectionCounts = getSectionCounts();
  const issueCount = sections.reduce((n, s) => n + s.items.length, 0);

  return (
    <>
      {/* ---------------------------- Lead ---------------------------- */}
      <section className="container leadblock" aria-labelledby="lead-heading">
        <div>
          {/* One line of apparatus, then the title. The article's own type sits
              with its date below the byline, where the rest of the site puts
              it, rather than stacking a third label above the headline. */}
          <div className="lead__kicker">
            <span className="label label--accent">In this issue</span>
            <span className="micro">
              {issueLabel(issue)} · {issue.dateRange}
            </span>
          </div>

          <h1 className="lead__title" id="lead-heading">
            <Link to={`/articles/${lead.slug}`}>{lead.title}</Link>
          </h1>
          <p className="lead__authors">{authorLine(lead.authors, 6)}</p>
          <p className="lead__dek">{plainSnippet(lead, 240)}</p>
          <Link to={`/articles/${lead.slug}`} className="arrowlink">
            Read the full article
          </Link>

          <div className="lead__meta">
            <span className="artitem__type">{lead.type}</span>
            {lead.openAccess && <OpenAccessMark />}
            <span className="mono">{citationLine(lead)}</span>
            <span className="mono">Published {formatDate(lead.published, 'short')}</span>
          </div>
        </div>

        <aside className="issuepanel" aria-label="Current issue">
          <div className="issuepanel__grid">
            <div className="issuepanel__cover">
              <IssueCover issue={issue} />
            </div>
            <div>
              <p className="label" style={{ marginBottom: '0.5rem' }}>
                Current issue
              </p>
              <p className="issuepanel__vol">{issueLabel(issue)}</p>
              <p className="mono">{issue.dateRange}</p>

              <div className="tally">
                {sections.map((s) => (
                  <div className="tally__row" key={s.section}>
                    <span>{s.section}</span>
                    <span className="tally__n">{s.items.length}</span>
                  </div>
                ))}
              </div>

              <Link to="/current" className="arrowlink">
                Full contents ({issueCount})
              </Link>
            </div>
          </div>
        </aside>
      </section>

      {/* ------------------- What a first-time reader needs ------------------- */}
      <div className="container">
        <AtAGlance facts={journal.headline} title="Publishing with Barw" tone="band" />
      </div>

      {/* ------------------------- Latest + rail ------------------------- */}
      <div className="container homebody">
        <div>
          <SectionHead title="Latest articles">
            <Link to="/browse" className="arrowlink">
              Browse all
            </Link>
          </SectionHead>
          <ArticleList items={latest} />
        </div>

        <aside className="rail" aria-label="Journal information">
          <div className="rail__block">
            <h3>Announcements</h3>
            {journal.announcements.map((a) => (
              <div className="notice" key={a.title} style={{ marginBottom: '1.5rem' }}>
                <p className="notice__date">{formatDate(a.date, 'short')}</p>
                <p>
                  <strong style={{ fontWeight: 600 }}>{a.title}.</strong> {a.body}
                </p>
              </div>
            ))}
          </div>

          <div className="rail__block">
            <h3>Browse by section</h3>
            {/* Counts describe the whole run, which is what the link leads to.
                Counting only the current issue advertised "1" against a section
                holding seven articles. */}
            <ul className="rail__list">
              {sectionCounts.map((s) => (
                <li key={s.value}>
                  <Link to={`/browse?section=${encodeURIComponent(s.value)}`}>
                    <span>{s.value}</span>
                    <span className="rail__count">{s.n}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="rail__block">
            <h3>For authors</h3>
            <ul className="rail__list">
              <li>
                <Link to="/for-authors">Author guidelines</Link>
              </li>
              <li>
                <Link to="/for-authors/submit">Submission process</Link>
              </li>
              <li>
                <Link to="/for-authors/article-types">Article types</Link>
              </li>
              <li>
                <Link to="/about/open-access">Open access & charges</Link>
              </li>
            </ul>
          </div>
        </aside>
      </div>

      {/* ---------------------------- Early view ---------------------------- */}
      {earlyView.length > 0 && (
        <Reveal as="section" className="container band" aria-labelledby="early-heading">
          <div className="section-head">
            <h2 id="early-heading">Early view</h2>
            <Link to="/early-view" className="arrowlink">
              All early view
            </Link>
          </div>
          <p className="lede" style={{ maxWidth: '58ch', marginBottom: '2rem' }}>
            Peer-reviewed and accepted articles, published online with a DOI before they are assigned to an
            issue. An article leaves this band the moment it joins one.
          </p>
          <div className="band__grid">
            {earlyView.map((a, i) => (
              <Reveal className="band__item" key={a.id} delay={i * 70}>
                <ArticleListItem article={a} compact showSnippet={false} />
              </Reveal>
            ))}
          </div>
        </Reveal>
      )}

      {/* ---------------------------- About strip ---------------------------- */}
      <Reveal as="section" className="container aboutstrip" aria-labelledby="about-heading">
        <div className="aboutstrip__copy">
          <h2 id="about-heading" className="label" style={{ marginBottom: '1.25rem' }}>
            About the journal
          </h2>
          <p>{journal.description}</p>
          <p>{journal.scopeStatement}</p>
          <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap', marginTop: '1.5rem' }}>
            <Link to="/about" className="btn btn--ghost btn--sm">
              About the journal
            </Link>
            <Link to="/about/aims-and-scope" className="btn btn--ghost btn--sm">
              Aims & scope
            </Link>
          </div>

          <div style={{ marginTop: '2.5rem' }}>
            <p className="label" style={{ marginBottom: '0.75rem' }}>
              Indexed and catalogued in
            </p>
            <div className="indexrow">
              {journal.indexing.listed.map((i) => (
                <span key={i.name}>{i.name}</span>
              ))}
            </div>
            <p style={{ marginTop: '1rem' }}>
              <Link to="/about/indexing" className="arrowlink">
                Full indexing status
              </Link>
            </p>
          </div>
        </div>

        <div>
          <p className="label" style={{ marginBottom: '1.25rem' }}>
            Key facts
          </p>
          <dl className="deflist">
            {journal.facts.map((f) => (
              <div key={f.term}>
                <dt>{f.term}</dt>
                <dd>{f.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </Reveal>
    </>
  );
}
