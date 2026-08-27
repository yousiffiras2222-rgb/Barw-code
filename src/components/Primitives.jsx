import { Link } from 'react-router-dom';
import { journal } from '../data/journal.js';
import { coverTone, issueLabel } from '../data/index.js';

/* --------------------------------- Icons ---------------------------------- */
/* Line icons are used only where a control has no room for a word: search,
   menu, close, chevron. Everything else is labelled in text. */

export function IconSearch({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <circle cx="7" cy="7" r="5" stroke="currentColor" strokeWidth="1.4" />
      <path d="M10.8 10.8 14.5 14.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  );
}

export function IconMenu({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 18 18" fill="none" aria-hidden="true">
      <path d="M1 4.5h16M1 9h16M1 13.5h16" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  );
}

export function IconClose({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 18 18" fill="none" aria-hidden="true">
      <path d="M3 3l12 12M15 3L3 15" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  );
}

export function IconChevron({ size = 9 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 10 10"
      fill="none"
      aria-hidden="true"
      className="navtrigger__chev"
    >
      <path d="M1.5 3.5 5 7l3.5-3.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

export function IconLock({ size = 11 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 12 12" fill="none" aria-hidden="true">
      <rect x="2" y="5.2" width="8" height="5.3" stroke="currentColor" strokeWidth="1.2" />
      <path d="M4 5.2V3.6a2 2 0 0 1 4 0" stroke="currentColor" strokeWidth="1.2" />
    </svg>
  );
}

/* ------------------------------- Issue cover ------------------------------ */
/* The signature element: each issue is drawn as the object it is — a printed
   cover with a spine, a keyline, and the volume line set in the journal's
   serif. One ground colour per volume turns the archive into a run of issues. */

export function IssueCover({ issue, size = 'md', linkTo = true }) {
  if (!issue) return null;
  const style = { '--cover-bg': coverTone[issue.tone] || coverTone.navy };
  const inner = (
    <span className="cover__inner">
      <span className="cover__top">
        <img className="cover__logo" src="/barw-wordmark-white.png" alt="" width="520" height="241" />
        <span className="cover__rule" />
        <span className="cover__issn">ISSN {journal.issn}</span>
      </span>
      <span className="cover__bottom">
        <span className="cover__vol">
          Vol. {issue.volume}
          <br />
          No. {issue.number}
        </span>
        <span className="cover__date">{issue.dateRange}</span>
        {linkTo && <span className="cover__cta">View contents</span>}
      </span>
    </span>
  );

  const className = `cover${size === 'lg' ? ' cover--lg' : ''}`;
  if (!linkTo) {
    return (
      <div className={className} style={style} aria-hidden="true">
        {inner}
      </div>
    );
  }
  return (
    <Link
      to={`/issues/${issue.id}`}
      className={className}
      style={style}
      aria-label={`${issueLabel(issue)}, ${issue.dateRange}`}
    >
      {inner}
    </Link>
  );
}

/* ------------------------------- Breadcrumbs ------------------------------ */
/* An ordered list, because that is what a trail is. The separator is drawn by
   CSS on each item after the first, so no wrapper element has to be smuggled
   out of the accessibility tree with `display: contents`. */

export function Breadcrumbs({ trail = [] }) {
  if (!trail.length) return null;
  return (
    <nav className="crumbs" aria-label="Breadcrumb">
      <ol className="crumbs__list">
        <li>
          <Link to="/">Home</Link>
        </li>
        {trail.map((item, i) => (
          <li key={`${item.label}-${i}`}>
            {item.to && i < trail.length - 1 ? (
              <Link to={item.to}>{item.label}</Link>
            ) : (
              <span aria-current="page">{item.label}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

/* ------------------------------- Page header ------------------------------ */

export function PageHeader({ kicker, title, lede, children }) {
  return (
    <header className="page-head">
      {kicker && <p className="page-head__kicker">{kicker}</p>}
      <h1>{title}</h1>
      {lede && <p className="page-head__lede">{lede}</p>}
      {children}
    </header>
  );
}

export function SectionHead({ title, children, light = false }) {
  return (
    <div className={`section-head${light ? ' section-head--light' : ''}`}>
      <h2>{title}</h2>
      {children}
    </div>
  );
}

export function OpenAccessMark({ children = 'Open access' }) {
  return (
    <span className="oa-mark">
      <IconLock />
      {children}
    </span>
  );
}

/* ------------------------------- ORCID iD --------------------------------- */
/* Renders nothing at all when the record has no iD. An ORCID identifies a
   specific person; it is copied from their own record or it is absent. */

export function OrcidId({ id }) {
  if (!id) return null;
  return (
    <a className="orcid" href={`https://orcid.org/${id}`} rel="noreferrer">
      <span className="vh">ORCID iD: </span>
      <span aria-hidden="true">iD</span>
      <span className="orcid__n">{id}</span>
    </a>
  );
}

/* ----------------------------- At a glance -------------------------------- */
/*
 * The four facts a reader uses to decide whether this journal is worth their
 * attention, and an author uses to decide whether to submit: no charge, a
 * stated decision time, the review model, and the licence. They were scattered
 * across the utility strip, a definition list halfway down the homepage, a
 * band above the footer and a separate page. Here they are one block, set as
 * a printed table of facts, and used wherever that decision is being made.
 */

export function AtAGlance({ facts, title = 'At a glance', tone = 'plain' }) {
  if (!facts || !facts.length) return null;
  return (
    <section className={`glance${tone === 'band' ? ' glance--band' : ''}`} aria-label={title}>
      <h2 className="glance__label">{title}</h2>
      {/* dt precedes dd in the markup, as the spec requires; the cell is a
          flex column that lifts the value above its label visually. */}
      <dl className="glance__grid">
        {facts.map((f) => (
          <div className="glance__cell" key={f.term}>
            <dt className="glance__term">{f.term}</dt>
            <dd className="glance__value">{f.to ? <Link to={f.to}>{f.value}</Link> : f.value}</dd>
            {f.note && <dd className="glance__note">{f.note}</dd>}
          </div>
        ))}
      </dl>
    </section>
  );
}

/* --------------------------- Rail panel heading ---------------------------- */

/* A panel sits inside the apparatus, whose own heading is the h2, so this is
   an h3 — the outline has to describe the nesting or it describes nothing. */
export function PanelHead({ children, id }) {
  return (
    <h3 className="panel__head" id={id}>
      {children}
    </h3>
  );
}
