import { Link } from 'react-router-dom';
import { usePageMeta } from '../lib/meta.js';

export default function NotFound() {
  usePageMeta('Page not found');
  return (
    <div className="container notfound">
      <p className="page-head__kicker">Error 404</p>
      <h1>This page could not be found</h1>
      <p className="lede">
        The address may have changed, or the article may be catalogued under a different identifier. Every
        article published by the journal is permanently resolvable through its DOI.
      </p>
      <div className="notfound__actions">
        <Link to="/browse" className="btn btn--primary btn--sm">
          Search all articles
        </Link>
        <Link to="/current" className="btn btn--sm">
          Current issue
        </Link>
        <Link to="/archive" className="btn btn--sm">
          Archive
        </Link>
      </div>
    </div>
  );
}
