/**
 * Fetches the journal's three typefaces so they can be served from this
 * origin instead of from a third-party CDN.
 *
 * The site used to link Google Fonts from the document head, which put another
 * host on the critical rendering path of every page and announced every reader
 * to that host. This moves the same files behind this origin: the request to
 * Google happens once, here, at install or build time — never in a reader's
 * browser.
 *
 * What it does:
 *   1. Asks the Google Fonts CSS2 API for the exact families, weights and
 *      styles this site uses, with a modern browser's user agent so the reply
 *      is woff2 rather than a legacy format.
 *   2. Takes the per-subset @font-face blocks out of the reply — the subsetting
 *      is Google's own splitter, so a page of English never downloads the Greek
 *      or Cyrillic ranges.
 *   3. Downloads each woff2 into public/fonts/ under a deterministic name.
 *   4. Rewrites src/styles/fonts.css to point at what it actually wrote, so
 *      the stylesheet and the files on disk can never drift apart.
 *
 * No dependencies: Node 18's built-in fetch and node:fs are enough.
 *
 * Usage:
 *   node scripts/fetch-fonts.mjs              fetch and rewrite
 *   node scripts/fetch-fonts.mjs --if-missing do nothing if fonts are present
 *
 * The --if-missing form is what `predev` and `prebuild` run, so a normal
 * install is never left without typefaces and a normal build never waits on
 * the network twice.
 */

import { mkdir, readdir, writeFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const fontDir = join(root, 'public', 'fonts');
const cssOut = join(root, 'src', 'styles', 'fonts.css');

/* The families and axes the stylesheet actually uses. Source Serif 4 carries
   an optical-size axis because the article title and homepage lead both set
   one; Archivo is weight-only; IBM Plex Mono is not variable, so the two
   weights the site uses are requested as static instances. */
const REQUEST =
  'https://fonts.googleapis.com/css2' +
  '?family=Archivo:ital,wght@0,100..900;1,100..900' +
  '&family=IBM+Plex+Mono:wght@400;500' +
  '&family=Source+Serif+4:ital,opsz,wght@0,8..60,200..900;1,8..60,200..900' +
  '&display=swap';

// Without a browser UA the API replies with TTF for compatibility.
const UA =
  'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) ' +
  'Chrome/126.0.0.0 Safari/537.36';

const slug = (s) =>
  s
    .toLowerCase()
    .replace(/['"]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');

/** Splits the reply into blocks, keeping the `/* subset *\/` comment above each. */
function parseFaces(css) {
  const faces = [];
  const re = /\/\*\s*([a-z0-9-]+)\s*\*\/\s*@font-face\s*\{([^}]*)\}/gi;
  let m;
  while ((m = re.exec(css)) !== null) {
    const [, subset, body] = m;
    const field = (name) => {
      const hit = new RegExp(`${name}\\s*:\\s*([^;]+);`, 'i').exec(body);
      return hit ? hit[1].trim() : null;
    };
    const srcField = field('src');
    const url = srcField && /url\(([^)]+)\)/.exec(srcField);
    if (!url) continue;
    faces.push({
      subset,
      family: (field('font-family') || '').replace(/^['"]|['"]$/g, ''),
      style: field('font-style') || 'normal',
      weight: field('font-weight') || '400',
      unicodeRange: field('unicode-range'),
      url: url[1].replace(/['"]/g, '')
    });
  }
  return faces;
}

/** Deterministic, human-readable, and stable across runs. */
function filenameFor(face) {
  const weight = /\s/.test(face.weight) ? 'var' : face.weight;
  return `${slug(face.family)}-${weight}-${slug(face.style)}-${face.subset}.woff2`;
}

async function main() {
  const ifMissing = process.argv.includes('--if-missing');

  if (ifMissing && existsSync(fontDir)) {
    const present = (await readdir(fontDir)).filter((f) => f.endsWith('.woff2'));
    if (present.length > 0) {
      console.log(`fonts: ${present.length} files already in public/fonts — nothing to do.`);
      return;
    }
  }

  console.log('fonts: asking Google Fonts for the woff2 subsets…');
  const res = await fetch(REQUEST, { headers: { 'User-Agent': UA } });
  if (!res.ok) throw new Error(`CSS request failed: ${res.status} ${res.statusText}`);
  const css = await res.text();

  const faces = parseFaces(css);
  if (!faces.length) throw new Error('No @font-face blocks found in the reply.');

  // Only the ranges this journal's text can actually reach. Cyrillic and
  // Vietnamese are downloaded by no page on this site.
  const wanted = new Set(['latin', 'latin-ext', 'greek']);
  const keep = faces.filter((f) => wanted.has(f.subset));

  await mkdir(fontDir, { recursive: true });

  let bytes = 0;
  const written = [];
  for (const face of keep) {
    const name = filenameFor(face);
    const bin = await fetch(face.url, { headers: { 'User-Agent': UA } });
    if (!bin.ok) throw new Error(`Download failed for ${name}: ${bin.status}`);
    const buf = Buffer.from(await bin.arrayBuffer());
    await writeFile(join(fontDir, name), buf);
    bytes += buf.length;
    written.push({ ...face, name, size: buf.length });
    console.log(`  ${name}  ${(buf.length / 1024).toFixed(1)} KB`);
  }

  const header = `/* ==========================================================================
   Typefaces — self-hosted
   --------------------------------------------------------------------------
   GENERATED by scripts/fetch-fonts.mjs. Do not edit by hand: run
   \`npm run fonts\` to refresh both these rules and the files they point at.

   The three families are served from this origin rather than from the Google
   Fonts CDN, so no third party sits on the critical rendering path and no
   reader is announced to one. Subsetting is by unicode-range: a page of
   English fetches \`latin\` alone, and reaches for \`latin-ext\` or \`greek\` only
   when a name or a term needs it.

   If these files are ever missing, every rule below fails and the system
   stacks declared in tokens.css take over. The site is plainer, never broken.

   Generated ${new Date().toISOString().slice(0, 10)} · ${written.length} files · ${(bytes / 1024).toFixed(0)} KB total
   ========================================================================== */
`;

  const blocks = written.map(
    (f) => `
/* ${f.family} · ${f.style} · ${f.subset} */
@font-face {
  font-family: '${f.family}';
  font-style: ${f.style};
  font-weight: ${f.weight};
  font-display: swap;
  src: url('/fonts/${f.name}') format('woff2');
  unicode-range: ${f.unicodeRange};
}`
  );

  await writeFile(cssOut, `${header}${blocks.join('\n')}\n`, 'utf8');
  console.log(
    `fonts: wrote ${written.length} files (${(bytes / 1024).toFixed(0)} KB) and rewrote src/styles/fonts.css`
  );
}

main().catch((err) => {
  console.error(`\nfonts: ${err.message}`);
  console.error(
    'The build continues. Until the files are present the site falls back to the\n' +
      'system stacks in tokens.css — plainer typography, nothing broken.\n'
  );
  // Never fail a build over this: a developer offline should still get a
  // working site.
  process.exit(0);
});
