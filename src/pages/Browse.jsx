import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { PageHeader } from '../components/Primitives.jsx';
import { ArticleList } from '../components/ArticleLists.jsx';
import { IconSearch } from '../components/Primitives.jsx';
import { getFacets } from '../data/index.js';
import { searchArticles } from '../lib/search.js';
import { usePageMeta } from '../lib/meta.js';

const PER_PAGE = 10;

function readList(params, key) {
  const raw = params.get(key);
  return raw ? raw.split(',').filter(Boolean) : [];
}

/**
 * A facet is a real checkbox.
 *
 * The box the reader sees *is* the native input, restyled with
 * `appearance: none`, rather than a decorative span sitting next to a hidden
 * one. That keeps the control keyboard-operable, announced correctly, and
 * checked by the browser rather than by a class, and it means the checked
 * state is expressed by `:checked` — which is always true when the input is
 * checked, unlike the `aria-pressed` attribute the stylesheet used to look for
 * and nothing ever set.
 */
function Facet({ title, options, selected, onToggle }) {
  if (!options.length) return null;
  return (
    <fieldset className="facet">
      <legend className="facet__title">{title}</legend>
      <ul className="facet__list">
        {options.map((opt) => {
          const value = String(opt.value);
          const checked = selected.includes(value);
          return (
            <li key={value}>
              <label className="facet__opt">
                <input
                  type="checkbox"
                  className="facet__box"
                  checked={checked}
                  onChange={() => onToggle(value)}
                />
                <span className="facet__label">{opt.value}</span>
                <span className="facet__n">
                  {opt.n}
                  <span className="vh"> matching articles</span>
                </span>
              </label>
            </li>
          );
        })}
      </ul>
    </fieldset>
  );
}

export default function Browse() {
  usePageMeta(
    'Browse all articles',
    'Search the full run of the journal by title, author, keyword or DOI.'
  );
  const [params, setParams] = useSearchParams();
  const [filtersOpen, setFiltersOpen] = useState(false);

  const q = params.get('q') || '';
  const sort = params.get('sort') || 'newest';
  const types = readList(params, 'type');
  const years = readList(params, 'year');
  const sections = readList(params, 'section');
  const page = Math.max(1, parseInt(params.get('page') || '1', 10));

  const [draft, setDraft] = useState(q);
  useEffect(() => setDraft(q), [q]);

  // Counts describe what the search term has already narrowed to, so a "0" is
  // never offered as a filter. They deliberately ignore the checkbox state:
  // counting against the active facets too would make options vanish as the
  // reader selects them, which is the one thing a facet list must not do.
  const facets = useMemo(() => getFacets(searchArticles({ q })), [q]);

  const results = useMemo(
    () =>
      searchArticles({
        q,
        types,
        sections,
        years: years.map(Number),
        sort
      }),
    [q, types.join(','), sections.join(','), years.join(','), sort]
  );

  const pageCount = Math.max(1, Math.ceil(results.length / PER_PAGE));
  const current = Math.min(page, pageCount);
  const shown = results.slice((current - 1) * PER_PAGE, current * PER_PAGE);

  const update = (mutate) => {
    const next = new URLSearchParams(params);
    mutate(next);
    next.delete('page');
    setParams(next, { replace: false });
  };

  const toggle = (key, value) => {
    update((next) => {
      const list = readList(next, key);
      const out = list.includes(value) ? list.filter((v) => v !== value) : [...list, value];
      if (out.length) next.set(key, out.join(','));
      else next.delete(key);
    });
  };

  const activeChips = [
    ...types.map((v) => ({ key: 'type', value: v })),
    ...sections.map((v) => ({ key: 'section', value: v })),
    ...years.map((v) => ({ key: 'year', value: v }))
  ];

  const submit = (e) => {
    e.preventDefault();
    update((next) => {
      if (draft.trim()) next.set('q', draft.trim());
      else next.delete('q');
    });
  };

  const goto = (n) => {
    const next = new URLSearchParams(params);
    next.set('page', String(n));
    setParams(next);
    window.scrollTo({ top: 0 });
  };

  const filters = (
    <div className="filterpanel">
      <Facet title="Article type" options={facets.types} selected={types} onToggle={(v) => toggle('type', v)} />
      <Facet
        title="Section"
        options={facets.sections}
        selected={sections}
        onToggle={(v) => toggle('section', v)}
      />
      <Facet title="Year" options={facets.years} selected={years} onToggle={(v) => toggle('year', v)} />
    </div>
  );

  return (
    <div className="container">
      <PageHeader
        kicker="Browse"
        title="All articles"
        lede="Search the full run of the journal by title, author, keyword or DOI, and narrow by article type, section or year."
      />

      <form className="searchfield searchfield--page" role="search" onSubmit={submit}>
        <IconSearch />
        <label className="vh" htmlFor="browse-q">
          Search articles
        </label>
        <input
          id="browse-q"
          type="search"
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          placeholder="Search articles, authors, keywords, DOI"
        />
        <button type="submit" className="btn btn--primary btn--sm">
          Search
        </button>
      </form>

      <div className="browse-layout">
        <aside aria-label="Filters">
          <button
            type="button"
            className="filtertoggle"
            aria-expanded={filtersOpen}
            onClick={() => setFiltersOpen((v) => !v)}
          >
            {filtersOpen ? 'Hide filters' : 'Filters'}
            <span className="mono">{activeChips.length ? `${activeChips.length} active` : 'none'}</span>
          </button>
          <div className={`filterpanel-wrap${filtersOpen ? ' is-open' : ''}`}>{filters}</div>
        </aside>

        <div>
          <div className="results-bar">
            <p className="mono">
              {results.length} {results.length === 1 ? 'article' : 'articles'}
              {q ? ` matching “${q}”` : ''}
            </p>
            <label className="select">
              <span className="vh">Sort results</span>
              <select value={sort} onChange={(e) => update((next) => next.set('sort', e.target.value))}>
                <option value="newest">Newest first</option>
                <option value="oldest">Oldest first</option>
                <option value="title">Title A–Z</option>
              </select>
            </label>
          </div>

          {activeChips.length > 0 && (
            <div className="chipbar">
              {activeChips.map((chip) => (
                <button
                  key={`${chip.key}-${chip.value}`}
                  type="button"
                  className="chip"
                  onClick={() => toggle(chip.key, chip.value)}
                >
                  {chip.value}
                  <span aria-hidden="true">×</span>
                  <span className="vh">Remove filter</span>
                </button>
              ))}
              <button
                type="button"
                className="chip chip--clear"
                onClick={() => setParams(q ? new URLSearchParams({ q }) : new URLSearchParams())}
              >
                Clear all
              </button>
            </div>
          )}

          {shown.length ? (
            <ArticleList items={shown} query={q} headingLevel={2} />
          ) : (
            <div className="empty">
              <h2>No articles match these filters</h2>
              <p>Try removing a filter, or search for a broader term such as an author surname or keyword.</p>
            </div>
          )}

          {pageCount > 1 && (
            <nav className="pager" aria-label="Pagination">
              <button type="button" onClick={() => goto(current - 1)} disabled={current === 1}>
                Previous
              </button>
              <span className="mono">
                Page {current} of {pageCount}
              </span>
              <button type="button" onClick={() => goto(current + 1)} disabled={current === pageCount}>
                Next
              </button>
            </nav>
          )}
        </div>
      </div>
    </div>
  );
}
