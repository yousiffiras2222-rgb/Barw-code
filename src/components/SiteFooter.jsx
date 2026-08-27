import { Link } from 'react-router-dom';
import { journal, navigation } from '../data/journal.js';

export function SubmitBand() {
  return (
    <section className="submit-band">
      <div className="container submit-band__inner">
        <div>
          <h2>Submit your work to Barw Medical Journal</h2>
          <p className="lede" style={{ maxWidth: '40ch' }}>
            Double-blind review, a first decision typically within 7 to 21 days, and no charge to authors.
          </p>
        </div>
        <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
          <Link to="/for-authors/submit" className="btn btn--primary">
            Submit a manuscript
          </Link>
          <Link to="/for-authors" className="btn">
            Author guidelines
          </Link>
        </div>
      </div>
    </section>
  );
}

export default function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <img
              className="footer-brand__img"
              src="/barw-wordmark-white.png"
              alt="Barw Medical Journal"
              width="520"
              height="241"
            />
            <p className="footer-brand__meta">
              ISSN {journal.issn} (online)
              <br />
              Published by {journal.publisher}
              <br />
              {journal.place}
            </p>
          </div>

          {navigation.footer.map((col) => (
            <div className="footer-col" key={col.title}>
              <h3>{col.title}</h3>
              <ul>
                {col.links.map((link) => (
                  <li key={link.to + link.label}>
                    <Link to={link.to}>{link.label}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="footer-bottom">
          <p>
            © {year} Barw Medical Journal. Articles are open access under{' '}
            <a href={journal.licenseUrl} rel="license noreferrer">
              CC BY 4.0
            </a>
            .
          </p>
          <p>
            <Link to="/policies/privacy">Privacy</Link> · <Link to="/policies/terms">Terms</Link> ·{' '}
            <Link to="/about/contact">Contact</Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
