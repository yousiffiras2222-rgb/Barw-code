import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { journal, navigation } from '../data/journal.js';
import { IconChevron, IconClose, IconMenu, IconSearch } from './Primitives.jsx';
import { quickSearch } from '../lib/search.js';
import { citationLine } from '../lib/format.js';

/* ------------------------------- Wordmark --------------------------------- */

function Wordmark({ showSub = true, small = false }) {
  return (
    <Link
      to="/"
      className={`wordmark${small ? ' wordmark--sm' : ''}`}
      aria-label="Barw Medical Journal — home"
    >
      <img
        className="wordmark__img"
        src="/barw-logo.png"
        alt="Barw Medical Journal"
        width="560"
        height="262"
      />
      {showSub && (
        <span className="wordmark__sub">
          ISSN {journal.issn} · {journal.place}
        </span>
      )}
    </Link>
  );
}

/* ------------------------------ Utility strip ----------------------------- */

function UtilityStrip() {
  return (
    <div className="utility">
      <div className="container utility__inner">
        <div className="utility__group">
          {navigation.utilityLeft.map((item) =>
            item.to ? (
              <Link key={item.label} className="utility__item" to={item.to}>
                {item.label}
              </Link>
            ) : (
              <span key={item.label} className="utility__item">
                {item.label}
              </span>
            )
          )}
        </div>
        <div className="utility__group">
          {navigation.utilityRight.map((item) => (
            <Link key={item.label} className="utility__item" to={item.to}>
              {item.label}
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ------------------------------ Nav dropdown ------------------------------ */

/**
 * A navigation disclosure that behaves correctly on all three input methods.
 *
 * The trigger is a plain toggle — press it and the panel opens, press it again
 * and the panel closes — which is what every user of every device expects, and
 * what the old "opens only" version refused to do. Hover-to-open is kept for
 * mouse users and is the reason the naive toggle used to misbehave: a tap on a
 * touchscreen synthesises a mouseenter *and* a click, so the panel opened and
 * shut in the same gesture. Filtering the pointer events by `pointerType`
 * removes that collision at the source — touch never hovers, so a tap is only
 * ever a click.
 *
 * The panel is a list of links, so it is a list of links: `role="menu"` is for
 * application menus of commands and would make a screen reader announce these
 * navigation links as menu items that respond to arrow keys.
 */
function NavDropdown({ item }) {
  const [open, setOpen] = useState(false);
  const wrapRef = useRef(null);
  const panelRef = useRef(null);
  const location = useLocation();
  const isActive = location.pathname.startsWith(item.to);
  const panelId = `navpanel-${item.label.replace(/\s+/g, '-').toLowerCase()}`;

  useEffect(() => setOpen(false), [location.pathname]);

  useEffect(() => {
    if (!open) return undefined;
    const onDown = (e) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target)) setOpen(false);
    };
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setOpen(false);
        wrapRef.current?.querySelector('.navtrigger')?.focus();
      }
    };
    // Tabbing out of the last link closes the panel behind you, so keyboard
    // focus never sits inside an invisible group.
    const onFocusOut = (e) => {
      if (wrapRef.current && !wrapRef.current.contains(e.relatedTarget)) setOpen(false);
    };
    const wrap = wrapRef.current;
    document.addEventListener('pointerdown', onDown);
    document.addEventListener('keydown', onKey);
    wrap?.addEventListener('focusout', onFocusOut);
    return () => {
      document.removeEventListener('pointerdown', onDown);
      document.removeEventListener('keydown', onKey);
      wrap?.removeEventListener('focusout', onFocusOut);
    };
  }, [open]);

  return (
    <div
      className="nav-dd"
      ref={wrapRef}
      onPointerEnter={(e) => e.pointerType === 'mouse' && setOpen(true)}
      onPointerLeave={(e) => e.pointerType === 'mouse' && setOpen(false)}
    >
      <button
        type="button"
        className={`navtrigger${isActive ? ' is-active' : ''}`}
        aria-expanded={open}
        /* Only while the panel exists — a control pointing at an id that is
           not in the document is worse than no pointer at all. */
        aria-controls={open ? panelId : undefined}
        onClick={() => setOpen((v) => !v)}
        onKeyDown={(e) => {
          if (e.key === 'ArrowDown') {
            e.preventDefault();
            setOpen(true);
            // Focus lands on the first link after the panel has rendered.
            requestAnimationFrame(() => panelRef.current?.querySelector('a')?.focus());
          }
        }}
      >
        {item.label}
        <IconChevron />
      </button>
      {open && (
        <ul className="navpanel" id={panelId} ref={panelRef}>
          {item.children.map((child) => (
            <li key={child.to}>
              <NavLink to={child.to} className="navpanel__link" end>
                {child.label}
              </NavLink>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

/* --------------------------- Header search field -------------------------- */

function HeaderSearch() {
  const [q, setQ] = useState('');
  const navigate = useNavigate();

  const submit = (e) => {
    e.preventDefault();
    navigate(q.trim() ? `/browse?q=${encodeURIComponent(q.trim())}` : '/browse');
    setQ('');
  };

  return (
    <form className="headsearch" role="search" onSubmit={submit}>
      <label className="vh" htmlFor="site-search">
        Search articles
      </label>
      <input
        id="site-search"
        type="search"
        value={q}
        onChange={(e) => setQ(e.target.value)}
        placeholder="Search articles, authors, DOI"
        autoComplete="off"
      />
      <button type="submit" aria-label="Search">
        <IconSearch />
      </button>
    </form>
  );
}

/* ------------------------------ Search dialog ----------------------------- */

function SearchDialog({ onClose }) {
  const [q, setQ] = useState('');
  const inputRef = useRef(null);
  const navigate = useNavigate();
  const results = quickSearch(q);

  useEffect(() => {
    inputRef.current?.focus();
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  const submit = (e) => {
    e.preventDefault();
    navigate(q.trim() ? `/browse?q=${encodeURIComponent(q.trim())}` : '/browse');
    onClose();
  };

  return (
    <div className="dialog-backdrop" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div className="dialog" role="dialog" aria-modal="true" aria-label="Search the journal">
        <div className="dialog__head">
          <p className="label">Search the journal</p>
          <button type="button" onClick={onClose} aria-label="Close search">
            <IconClose size={16} />
          </button>
        </div>
        <form className="searchfield" role="search" onSubmit={submit}>
          <IconSearch />
          <label className="vh" htmlFor="dialog-search">
            Search articles, authors or DOI
          </label>
          <input
            id="dialog-search"
            ref={inputRef}
            type="search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search articles, authors, DOI"
            autoComplete="off"
          />
        </form>

        {q.trim().length > 1 && results.length === 0 && (
          <p className="mono" style={{ marginTop: '1.25rem' }}>
            No articles match “{q.trim()}”. Try a broader term, or browse all articles.
          </p>
        )}

        {results.length > 0 && (
          <ul className="dialog__results">
            {results.map((a) => (
              <li key={a.id}>
                <Link to={`/articles/${a.slug}`} onClick={onClose}>
                  <span className="dialog__rtitle">{a.title}</span>
                  <span className="dialog__rmeta">
                    {a.type} · {citationLine(a)}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        )}

        {q.trim() && (
          <div style={{ marginTop: '1.5rem' }}>
            <button type="button" className="btn btn--sm" onClick={submit}>
              See all results
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

/* -------------------------------- Drawer ---------------------------------- */

function Drawer({ onClose }) {
  const [openGroup, setOpenGroup] = useState(null);

  useEffect(() => {
    document.body.style.overflow = 'hidden';
    const onKey = (e) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      document.removeEventListener('keydown', onKey);
    };
  }, [onClose]);

  return (
    <div className="drawer" role="dialog" aria-modal="true" aria-label="Site navigation">
      <div className="container drawer__head">
        <Wordmark showSub={false} small />
        <button type="button" className="iconbtn" onClick={onClose} aria-label="Close menu">
          <IconClose />
        </button>
      </div>

      <nav className="container drawer__body">
        {navigation.primary.map((item) =>
          item.children ? (
            <div className="drawer__section" key={item.label}>
              <button
                type="button"
                className="drawer__toggle"
                aria-expanded={openGroup === item.label}
                onClick={() => setOpenGroup((g) => (g === item.label ? null : item.label))}
              >
                {item.label}
                <IconChevron size={12} />
              </button>
              {openGroup === item.label && (
                <ul className="drawer__sub">
                  {item.children.map((child) => (
                    <li key={child.to}>
                      <NavLink to={child.to} onClick={onClose} end>
                        {child.label}
                      </NavLink>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ) : (
            <div className="drawer__section" key={item.to}>
              <NavLink to={item.to} className="drawer__link" onClick={onClose} end>
                {item.label}
              </NavLink>
            </div>
          )
        )}

        <div className="drawer__foot">
          <Link to="/for-authors/submit" className="btn btn--primary" onClick={onClose}>
            Submit a manuscript
          </Link>
        </div>

        <div className="drawer__foot" style={{ paddingTop: '1.5rem' }}>
          {[...navigation.utilityRight, { label: 'Contact', to: '/about/contact' }].map((item) => (
            <Link key={item.label} to={item.to} className="mono" onClick={onClose}>
              {item.label}
            </Link>
          ))}
        </div>
      </nav>
    </div>
  );
}

/* ------------------------------- Site header ------------------------------ */

export default function SiteHeader({ progress = null }) {
  const [stuck, setStuck] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const sentinel = useRef(null);
  const location = useLocation();

  useEffect(() => {
    setDrawerOpen(false);
    setSearchOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const node = sentinel.current;
    if (!node || typeof IntersectionObserver === 'undefined') return undefined;
    const io = new IntersectionObserver(([entry]) => setStuck(!entry.isIntersecting), { threshold: 0 });
    io.observe(node);
    return () => io.disconnect();
  }, []);

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>

      <header>
        <UtilityStrip />

        <div className="masthead">
          <div className="container masthead__inner">
            <Wordmark />
            <div className="masthead__tools">
              <HeaderSearch />
              <Link to="/for-authors/submit" className="btn btn--primary btn--sm">
                Submit a manuscript
              </Link>
            </div>
          </div>
        </div>

        <div ref={sentinel} aria-hidden="true" />

        <nav className="primary-nav" data-stuck={stuck} aria-label="Primary">
          <div className="container primary-nav__inner">
            <div style={{ display: 'flex', alignItems: 'stretch', minWidth: 0 }}>
              <ul className="navlist">
                {navigation.primary.map((item) => (
                  <li key={item.label}>
                    {item.children ? (
                      <NavDropdown item={item} />
                    ) : (
                      <NavLink to={item.to} className="navlink" end>
                        {item.label}
                      </NavLink>
                    )}
                  </li>
                ))}
              </ul>
            </div>
            <div className="primary-nav__cta">
              <button type="button" className="navlink" onClick={() => setSearchOpen(true)}>
                <IconSearch size={14} />
                Search
              </button>
            </div>
          </div>
          {progress !== null && (
            <div
              className="primary-nav__progress"
              style={{ transform: `scaleX(${Math.min(100, Math.max(0, progress)) / 100})` }}
              aria-hidden="true"
            />
          )}
        </nav>

        <div className="mobilebar">
          <div className="container mobilebar__inner">
            <button
              type="button"
              className="iconbtn iconbtn--lead"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open menu"
            >
              <IconMenu />
            </button>
            <Wordmark showSub={false} small />
            <button type="button" className="iconbtn" onClick={() => setSearchOpen(true)} aria-label="Search">
              <IconSearch size={17} />
            </button>
          </div>
          {progress !== null && (
            <div
              className="primary-nav__progress"
              style={{ transform: `scaleX(${Math.min(100, Math.max(0, progress)) / 100})` }}
              aria-hidden="true"
            />
          )}
        </div>
      </header>

      {drawerOpen && <Drawer onClose={() => setDrawerOpen(false)} />}
      {searchOpen && <SearchDialog onClose={() => setSearchOpen(false)} />}
    </>
  );
}
