import { Link, useLocation } from 'react-router-dom';
import { Breadcrumbs, PageHeader } from '../components/Primitives.jsx';
import { docNav, docPages, docRoutes, policyIndex } from '../data/pages.js';
import { getIndexing, journal } from '../data/index.js';
import { usePageMeta } from '../lib/meta.js';
import NotFound from './NotFound.jsx';

/** Anchor ids for prose headings. Exported so that anything generating an id
 *  the contents rail will link to uses the same function, not a copy of it. */
export const slugify = (s) =>
  String(s)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');

/* ------------------------------- Doc nav ---------------------------------- */

function DocNav({ group }) {
  const nav = docNav[group];
  const { pathname } = useLocation();
  if (!nav) return null;

  return (
    <nav className="docnav" aria-label={nav.title}>
      <p className="docnav__title">{nav.title}</p>
      <ul>
        {nav.items.map((item) => (
          <li key={item.to}>
            <Link to={item.to} aria-current={pathname === item.to ? 'page' : undefined}>
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

/* ----------------------------- Special blocks ------------------------------ */

/**
 * Indexing status.
 *
 * The two lists are not equals and are no longer set as though they were. What
 * the journal has is the page's main statement: seven services, each with the
 * descriptor the record actually carries — the component read `i.kind`, a
 * field that does not exist, so every one of them rendered blank. What the
 * journal has applied for follows as a smaller, plainly-worded note, with the
 * status carried once by the heading rather than shouted in ochre against
 * every line. The pending list stays visible and stays honest; it simply stops
 * being the loudest thing on a page about what the journal has achieved.
 */
function IndexingLists() {
  const { listed, pending, pendingNote } = getIndexing();
  return (
    <div className="indexing">
      <section className="indexing__active">
        <h2 className="indexing__head">
          Indexed and discoverable in
          <span className="indexing__count">{listed.length} services</span>
        </h2>
        <ul className="indexlist">
          {listed.map((i) => (
            <li key={i.name}>
              <span className="indexlist__name">{i.name}</span>
              <span className="indexlist__note">{i.note}</span>
            </li>
          ))}
        </ul>
        <p className="indexing__foot">
          Every article carries a registered DOI, and its metadata is deposited with Crossref on publication.
          That deposit is what makes the article findable in the services above, and citable from anywhere,
          independently of this website.
        </p>
      </section>

      <section className="indexing__pending">
        <h2 className="indexing__subhead">Applications in progress</h2>
        <p className="indexing__note">{pendingNote}</p>
        <ul className="indexlist indexlist--pending">
          {pending.map((i) => (
            <li key={i.name}>
              <span className="indexlist__name">{i.name}</span>
              <span className="indexlist__note">{i.note}</span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}

function ContactBlock() {
  return (
    <div className="contact-grid">
      <div className="contact-block">
        <h2>Editorial office</h2>
        <p>
          {journal.publisher}
          <br />
          {journal.place}
        </p>
        <p>
          <a href={`mailto:${journal.email}`}>{journal.email}</a>
        </p>
      </div>
      <div className="contact-block">
        <h2>Submissions</h2>
        <p>
          Manuscripts are handled through the journal’s submission system. Read the guidelines before you
          begin.
        </p>
        <p>
          <Link to="/for-authors/submit" className="arrowlink">
            Submission process
          </Link>
        </p>
      </div>
      <div className="contact-block">
        <h2>Reviewers</h2>
        <p>
          To join the reviewer panel, send your CV and areas of expertise to the editorial office with
          “Reviewer” in the subject line.
        </p>
        <p>
          <Link to="/for-reviewers" className="arrowlink">
            Reviewer guidelines
          </Link>
        </p>
      </div>
      <div className="contact-block">
        <h2>Corrections and concerns</h2>
        <p>
          Notify the editorial office of any error in a published article. Concerns about research or
          publication integrity are handled under the journal’s ethics policy.
        </p>
        <p>
          <Link to="/policies/publication-ethics" className="arrowlink">
            Publication ethics
          </Link>
        </p>
      </div>
    </div>
  );
}

function SubmitCta() {
  return (
    <div className="callout callout--action">
      <p>
        Submissions are made through the journal’s manuscript system, which is currently hosted on the
        journal’s Open Journal Systems platform.
      </p>
      <p style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap', marginTop: '1rem' }}>
        <a className="btn btn--primary btn--sm" href={journal.legacyUrl} rel="noreferrer">
          Go to the submission system
        </a>
        <Link className="btn btn--ghost btn--sm" to="/for-authors">
          Author guidelines
        </Link>
      </p>
    </div>
  );
}

function ReviewerCta() {
  return (
    <div className="callout callout--action">
      <p>
        The journal is expanding its reviewer panel across all covered specialties. Send a CV and a short
        statement of your areas of expertise to the editorial office.
      </p>
      <p style={{ marginTop: '1rem' }}>
        <a className="btn btn--primary btn--sm" href={`mailto:${journal.email}?subject=Reviewer`}>
          Email the editorial office
        </a>
      </p>
    </div>
  );
}

/* ------------------------------ Prose renderer ----------------------------- */

export function Prose({ blocks }) {
  return (
    <div className="prose">
      {blocks.map((block, i) => {
        switch (block.type) {
          case 'h2':
            return (
              <h2 key={i} id={slugify(block.text)}>
                {block.text}
              </h2>
            );
          case 'h3':
            return <h3 key={i}>{block.text}</h3>;
          case 'p':
            return <p key={i}>{block.text}</p>;
          case 'ul':
            return (
              <ul key={i}>
                {block.items.map((item, j) => (
                  <li key={j}>{item}</li>
                ))}
              </ul>
            );
          case 'ol':
            return (
              <ol key={i}>
                {block.items.map((item, j) => (
                  <li key={j}>{item}</li>
                ))}
              </ol>
            );
          case 'callout':
            return (
              <div className="callout" key={i}>
                <p>{block.text}</p>
              </div>
            );
          case 'steps':
            return (
              <ol className="steps" key={i}>
                {block.items.map((item, j) => (
                  <li key={j}>
                    <h3>{item.title}</h3>
                    <p>{item.text}</p>
                  </li>
                ))}
              </ol>
            );
          case 'deflist':
            return (
              <dl className="deflist deflist--prose" key={i}>
                {block.items.map((item, j) => (
                  <div key={j}>
                    <dt>{item.term}</dt>
                    <dd>{item.value}</dd>
                  </div>
                ))}
              </dl>
            );
          case 'indexing-lists':
            return <IndexingLists key={i} />;
          case 'contact':
            return <ContactBlock key={i} />;
          case 'submit-cta':
            return <SubmitCta key={i} />;
          case 'reviewer-cta':
            return <ReviewerCta key={i} />;
          default:
            return null;
        }
      })}
    </div>
  );
}

/* ------------------------------ Contents rail ------------------------------ */
/**
 * A prose page is set to a 40rem measure, which left roughly a third of the
 * grid empty at desk widths. The surplus now carries the page's own contents —
 * the thing a reader of a policy or a guideline actually reaches for — and a
 * short set of onward links. The rail is omitted entirely on pages with fewer
 * than three headings, where it would be furniture rather than help.
 */
export function PageContents({ blocks, children }) {
  const heads = (blocks || []).filter((b) => b.type === 'h2');
  if (heads.length < 3 && !children) return null;
  // Two direct children at most, so that where the rail lays itself out in two
  // columns the contents and the facts are the two columns — rather than the
  // heading, the list and the facts being three unrelated cells.
  return (
    <aside className="pagerail" aria-label="On this page">
      {heads.length >= 3 && (
        <div className="pagerail__toc">
          <p className="pagerail__title">On this page</p>
          <ul className="pagerail__list">
            {heads.map((h) => (
              <li key={h.text}>
                <a href={`#${slugify(h.text)}`}>{h.text}</a>
              </li>
            ))}
          </ul>
        </div>
      )}
      {children}
    </aside>
  );
}

/** The three facts every policy and guideline page is read against. */
function DocFacts() {
  return (
    <div className="pagerail__facts">
      <p className="pagerail__title">The journal in short</p>
      <dl>
        <div>
          <dt>Peer review</dt>
          <dd>Double-blind, 7–21 days to a first decision</dd>
        </div>
        <div>
          <dt>Author charges</dt>
          <dd>None — covered by {journal.publisher}</dd>
        </div>
        <div>
          <dt>Licence</dt>
          <dd>
            <a href={journal.licenseUrl} rel="license noreferrer">
              {journal.license}
            </a>
            , authors keep copyright
          </dd>
        </div>
        <div>
          <dt>Standards</dt>
          <dd>COPE and ICMJE; iThenticate on every submission</dd>
        </div>
      </dl>
      <p className="pagerail__more">
        <Link to="/about/indexing" className="arrowlink">
          Indexing status
        </Link>
      </p>
    </div>
  );
}

/* --------------------------------- Page ----------------------------------- */

export default function DocPage() {
  const { pathname } = useLocation();
  const key = docRoutes[pathname];
  const page = key ? docPages[key] : null;

  usePageMeta(page ? page.title : 'Page not found', page ? page.lede : undefined);

  if (!page) return <NotFound />;

  const crumbTop = {
    about: { label: 'About', to: '/about' },
    authors: { label: 'For authors', to: '/for-authors' },
    reviewers: { label: 'For reviewers', to: '/for-reviewers' },
    policies: { label: 'Policies', to: '/policies' }
  }[page.group];

  const trail =
    crumbTop && crumbTop.to !== pathname
      ? [crumbTop, { label: page.title }]
      : [{ label: page.title }];

  return (
    <div className="container reading">
      <Breadcrumbs trail={trail} />
      <div className="doc-layout">
        <DocNav group={page.group} />
        <div className="doc-main">
          <PageHeader kicker={page.kicker} title={page.title} lede={page.lede} />
          <Prose blocks={page.blocks} />
        </div>
        <PageContents blocks={page.blocks}>
          <DocFacts />
        </PageContents>
      </div>
    </div>
  );
}

/* ----------------------------- Policies index ------------------------------ */

export function PoliciesIndex() {
  usePageMeta(
    'Editorial and publishing policies',
    'Barw Medical Journal follows COPE guidelines and ICMJE recommendations.'
  );
  return (
    <div className="container reading">
      <Breadcrumbs trail={[{ label: 'Policies' }]} />
      <div className="doc-layout">
        <DocNav group="policies" />
        <div className="doc-main">
          <PageHeader
            kicker="Policies"
            title="Editorial and publishing policies"
            lede="Barw Medical Journal follows the guidelines of the Committee on Publication Ethics (COPE) and the recommendations of the International Committee of Medical Journal Editors (ICMJE)."
          />
          <ul className="policylist">
            {policyIndex.map((k) => {
              const p = docPages[k];
              if (!p) return null;
              return (
                <li key={k}>
                  <h2>
                    <Link to={`/${p.slug}`}>{p.title}</Link>
                  </h2>
                  <p>{p.lede}</p>
                </li>
              );
            })}
          </ul>
        </div>
        <PageContents>
          <DocFacts />
        </PageContents>
      </div>
    </div>
  );
}
