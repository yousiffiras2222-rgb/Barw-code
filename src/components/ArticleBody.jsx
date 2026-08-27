import { useEffect, useState } from 'react';
import { buildCitation, downloadCitation, exportFormats } from '../lib/format.js';
import { exhibitId } from '../data/index.js';

/* ------------------------------- Abstract --------------------------------- */

export function Abstract({ abstract, keywords }) {
  if (!abstract) return null;
  const structured = abstract.kind === 'structured';

  return (
    <section className="abstract" aria-labelledby="abstract-heading" id="abstract">
      <h2 className="abstract__label" id="abstract-heading">
        Abstract
      </h2>
      {abstract.parts.map((part, i) => (
        <p key={i}>
          {structured && part.heading && <span className="abstract__runin">{part.heading}</span>}
          {part.text}
        </p>
      ))}
      {keywords && keywords.length > 0 && (
        <p className="keywords">
          <strong>Keywords</strong>
          {keywords.join(' · ')}
        </p>
      )}
    </section>
  );
}

/* ------------------------------ Body blocks -------------------------------- */

const slug = (s) =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');

function Paragraph({ text, hasRefs }) {
  if (!hasRefs) return <p>{text}</p>;
  // Turn "[3]" and "[3,4]" into links to the reference list.
  const parts = text.split(/(\[[\d,\s–-]+\])/g);
  return (
    <p>
      {parts.map((part, i) => {
        const m = part.match(/^\[([\d,\s–-]+)\]$/);
        if (!m) return <span key={i}>{part}</span>;
        const first = m[1].split(/[,\s–-]+/).filter(Boolean)[0];
        return (
          <a key={i} className="ref-call" href={`#ref-${first}`}>
            {part}
          </a>
        );
      })}
    </p>
  );
}

function DataTable({ block }) {
  return (
    <figure className="breakout" id={exhibitId(block.label)}>
      <figcaption className="tblcap">
        <strong>{block.label}.</strong> {block.caption}
      </figcaption>
      <div className="tblscroll" tabIndex={0} role="region" aria-label={`${block.label}: ${block.caption}`}>
        <table className="dtable">
          <thead>
            <tr>
              {block.head.map((h, i) => (
                <th key={i} scope="col">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {block.rows.map((row, r) => (
              <tr key={r}>
                {row.map((cell, c) =>
                  c === 0 ? (
                    <th key={c} scope="row">
                      {cell}
                    </th>
                  ) : (
                    <td key={c}>{cell}</td>
                  )
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {block.note && <p className="tblnote">{block.note}</p>}
    </figure>
  );
}

/**
 * A figure whose image has not been migrated with the record.
 *
 * The old frame was an empty grey box with a line of grey text in it, which is
 * exactly what a broken <img> looks like — the reader's first reading is that
 * the site failed. This states what it is instead: a ruled slot carrying the
 * figure's own number, the reason the image is not on the page, and the file
 * that does have it. Nothing here pretends to be an image.
 */
function FigureBlock({ block, doi }) {
  return (
    <figure className="breakout" id={exhibitId(block.label)}>
      <div className="figslot">
        <p className="figslot__label">{block.label}</p>
        <p className="figslot__note">
          {block.placeholder || 'The image for this figure is published in the PDF of record.'}
        </p>
        {doi && (
          <a className="figslot__link" href={`https://doi.org/${doi}`} rel="noreferrer">
            Open the PDF
          </a>
        )}
      </div>
      <figcaption className="figcap" style={{ marginTop: '0.6rem', marginBottom: 0 }}>
        <strong>{block.label}.</strong> {block.caption}
      </figcaption>
    </figure>
  );
}

export function ArticleBody({ blocks, hasRefs, doi }) {
  if (!blocks || !blocks.length) return null;

  return (
    <div className="artbody">
      {blocks.map((block, i) => {
        switch (block.type) {
          case 'h2':
            return (
              <h2 key={i} id={slug(block.text)}>
                {block.text}
              </h2>
            );
          case 'h3':
            return <h3 key={i}>{block.text}</h3>;
          case 'p':
            return <Paragraph key={i} text={block.text} hasRefs={hasRefs} />;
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
          case 'table':
            return <DataTable key={i} block={block} />;
          case 'figure':
            return <FigureBlock key={i} block={block} doi={doi} />;
          case 'note':
            return (
              <aside className="artnote" key={i}>
                <p className="artnote__label">{block.label}</p>
                {block.paras.map((p, j) => (
                  <p key={j}>{p}</p>
                ))}
              </aside>
            );
          default:
            return null;
        }
      })}
    </div>
  );
}

/* ----------------------------- Declarations -------------------------------- */

export function Declarations({ items }) {
  if (!items || !items.length) return null;
  return (
    <section className="declarations" id="declarations">
      <h2>Declarations</h2>
      <dl>
        {items.map((d) => (
          <div key={d.term}>
            <dt>{d.term}</dt>
            <dd>{d.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

/* ------------------------------ References --------------------------------- */

export function References({ items }) {
  if (!items || !items.length) return null;
  return (
    <section className="references" id="references">
      <h2>References</h2>
      <ol className="reflist">
        {items.map((ref, i) => (
          <li key={i} id={`ref-${i + 1}`}>
            <span>{ref}</span>
          </li>
        ))}
      </ol>
    </section>
  );
}

/* ------------------------------ Cite block --------------------------------- */

const FORMATS = [
  { id: 'vancouver', label: 'Vancouver' },
  { id: 'apa', label: 'APA' },
  { id: 'bibtex', label: 'BibTeX' }
];

export function CiteBlock({ article }) {
  const [format, setFormat] = useState('vancouver');
  const [copied, setCopied] = useState(false);
  const text = buildCitation(article, format);

  useEffect(() => {
    if (!copied) return undefined;
    const t = setTimeout(() => setCopied(false), 2200);
    return () => clearTimeout(t);
  }, [copied]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section className="citebox" id="cite" aria-labelledby="cite-heading">
      {/* The reading rail links here, so the section has a heading to arrive
          at — and the block no longer opens on three unlabelled tabs. */}
      <h2 className="citebox__title" id="cite-heading">
        Cite this article
      </h2>
      <div className="citebox__head">
        <div className="tabs" role="tablist" aria-label="Citation format">
          {FORMATS.map((f) => (
            <button
              key={f.id}
              type="button"
              role="tab"
              className="tab"
              aria-selected={format === f.id}
              onClick={() => setFormat(f.id)}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>
      <div className="citebox__body">
        <p className="citebox__text">{text}</p>
      </div>
      <div className="citebox__foot">
        {copied && <span className="copied">Copied</span>}
        <button type="button" className="btn btn--ghost btn--sm" onClick={copy}>
          Copy citation
        </button>
      </div>

      {/* Every reference manager reads one of these three. The files are built
          from the article record in the browser, so what downloads is exactly
          what this page and its Highwire tags declare. */}
      <div className="citebox__export">
        <p className="citebox__exportlabel">Export to a reference manager</p>
        <div className="citebox__exportbtns">
          {exportFormats.map((f) => (
            <button
              key={f.id}
              type="button"
              className="btn btn--ghost btn--sm"
              onClick={() => downloadCitation(article, f.id)}
            >
              {f.label}
              <span className="vh"> — download .{f.extension} file</span>
            </button>
          ))}
        </div>
        <p className="citebox__exportnote">
          RIS opens in Zotero, Mendeley and RefWorks; .enw in EndNote; .bib in LaTeX.
        </p>
      </div>
    </section>
  );
}
