/**
 * Volumes and issues.
 *
 * Volume/issue/year mapping follows citations published by the journal
 * (e.g. "Barw Medical Journal. 2025;3(3):20-5"). Issue date ranges are
 * modelled from the stated publication schedule — quarterly 2023–2025,
 * biannual from 2026. Replace with OJS issue records when wiring the backend.
 *
 * `tone` selects the cover ground. One ground per volume gives the archive
 * the look of a run of bound issues rather than a grid of identical tiles.
 */

export const issues = [
  {
    id: '4-1',
    volume: 4,
    number: 1,
    year: 2026,
    dateRange: 'January – June 2026',
    published: '2026-06-30',
    tone: 'brand',
    current: true
  },
  { id: '3-5', volume: 3, number: 5, year: 2025, dateRange: 'December 2025', published: '2025-12-08', tone: 'navy' },
  { id: '3-4', volume: 3, number: 4, year: 2025, dateRange: 'October – November 2025', published: '2025-10-05', tone: 'navy' },
  { id: '3-3', volume: 3, number: 3, year: 2025, dateRange: 'July – September 2025', published: '2025-07-02', tone: 'navy' },
  { id: '3-2', volume: 3, number: 2, year: 2025, dateRange: 'April – June 2025', published: '2025-04-10', tone: 'navy' },
  { id: '3-1', volume: 3, number: 1, year: 2025, dateRange: 'January – March 2025', published: '2025-01-20', tone: 'navy' },
  { id: '2-4', volume: 2, number: 4, year: 2024, dateRange: 'October – December 2024', published: '2024-10-15', tone: 'deep' },
  { id: '2-3', volume: 2, number: 3, year: 2024, dateRange: 'July – September 2024', published: '2024-07-18', tone: 'deep' },
  { id: '2-2', volume: 2, number: 2, year: 2024, dateRange: 'April – June 2024', published: '2024-04-22', tone: 'deep' },
  { id: '2-1', volume: 2, number: 1, year: 2024, dateRange: 'January – March 2024', published: '2024-02-15', tone: 'deep' },
  { id: '1-4', volume: 1, number: 4, year: 2023, dateRange: 'October – December 2023', published: '2023-10-12', tone: 'char' },
  { id: '1-3', volume: 1, number: 3, year: 2023, dateRange: 'July – September 2023', published: '2023-07-14', tone: 'char' },
  { id: '1-2', volume: 1, number: 2, year: 2023, dateRange: 'April – June 2023', published: '2023-04-18', tone: 'char' },
  { id: '1-1', volume: 1, number: 1, year: 2023, dateRange: 'January – March 2023', published: '2023-01-16', tone: 'char', inaugural: true }
];

/**
 * Cover grounds, one per volume. The ladder is cut from the identity blue and
 * darkens with age, so the archive reads as a single run rather than four
 * unrelated colours. Volume 1 takes the charcoal from the journal's mark.
 */
export const coverTone = {
  brand: 'var(--cover-brand)',
  navy: 'var(--cover-navy)',
  deep: 'var(--cover-deep)',
  char: 'var(--cover-char)'
};

/** Order in which sections appear on a contents page. */
export const sectionOrder = [
  'Editorial',
  'Original Articles',
  'Reviews',
  'Case Reports',
  'Correspondence',
  'Corrections'
];
