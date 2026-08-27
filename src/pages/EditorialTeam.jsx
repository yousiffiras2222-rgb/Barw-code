import { Link } from 'react-router-dom';
import { Breadcrumbs, OrcidId, PageHeader } from '../components/Primitives.jsx';
import { PageContents, slugify } from './DocPage.jsx';
import { docNav } from '../data/pages.js';
import { editorialGroups, editorialStatement } from '../data/editorial.js';
import { journal } from '../data/index.js';
import { usePageMeta } from '../lib/meta.js';

function DocNav() {
  const nav = docNav.about;
  return (
    <nav className="docnav" aria-label={nav.title}>
      <p className="docnav__title">{nav.title}</p>
      <ul>
        {nav.items.map((item) => (
          <li key={item.to}>
            <Link to={item.to} aria-current={item.to === '/about/editorial-team' ? 'page' : undefined}>
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default function EditorialTeam() {
  usePageMeta('Editorial team', 'The editors and international editorial board of Barw Medical Journal.');
  const groupHeads = editorialGroups.map((g) => ({ type: 'h2', text: g.title }));

  return (
    <div className="container reading">
      <Breadcrumbs trail={[{ label: 'About', to: '/about' }, { label: 'Editorial team' }]} />

      <div className="doc-layout">
        <DocNav />
        <div className="doc-main">
          <PageHeader
            kicker="About"
            title="Editorial team"
            lede="Editorial decisions are made by the editors and reviewers, independently of the publisher."
          />

          {/*
            The page used to set its prose at 640px, its people grid at about
            1000px and its closing line back at 640px — three measures in one
            scroll. The standfirst is now a two-part block that occupies the
            same width the board grid does, so the column edge holds from the
            top of the page to the bottom.
          */}
          <section className="teamlead">
            <div className="teamlead__copy">
              {editorialStatement.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
            <dl className="teamlead__facts">
              <div>
                <dt>Independence</dt>
                <dd>
                  The publisher takes no part in the assessment of a manuscript or in the decision to publish
                  it.
                </dd>
              </div>
              <div>
                <dt>Standards</dt>
                <dd>
                  <Link to="/policies/publication-ethics">COPE</Link> guidelines and ICMJE recommendations,
                  applied to every submission.
                </dd>
              </div>
              <div>
                <dt>Review model</dt>
                <dd>
                  <Link to="/policies/peer-review">Double-blind</Link>, with a first decision typically inside
                  7 to 21 days.
                </dd>
              </div>
            </dl>
          </section>

          {editorialGroups.map((group) => (
            <section
              className="teamgroup"
              key={group.id}
              id={slugify(group.title)}
            >
              <div className="section-head">
                <h2>{group.title}</h2>
                <span className="mono">
                  {group.people.length} {group.people.length === 1 ? 'member' : 'members'}
                </span>
              </div>
              {group.note && <p className="teamgroup__note">{group.note}</p>}
              <ul className="people">
                {group.people.map((person) => (
                  <li key={person.name}>
                    <p className="person__name">{person.name}</p>
                    {person.role && <p className="person__role">{person.role}</p>}
                    <p className="person__aff">{person.affiliation}</p>
                    <p className="person__country">{person.country}</p>
                    {/* Renders only where the record carries a real iD. */}
                    <OrcidId id={person.orcid} />
                  </li>
                ))}
              </ul>
            </section>
          ))}

          <div className="callout" style={{ marginTop: '3rem', maxWidth: 'none' }}>
            <p>
              To propose a correction to this listing, to supply an ORCID iD for publication alongside your
              entry, or to join the reviewer panel, write to{' '}
              <a href={`mailto:${journal.email}`}>{journal.email}</a>.
            </p>
          </div>
        </div>

        <PageContents blocks={groupHeads} />
      </div>
    </div>
  );
}
