/**
 * Journal-level facts.
 *
 * Every string in this file is taken from the live Barw Medical Journal site
 * (barwmedical.com). Nothing here is invented. Items that could not be verified
 * are marked `VERIFY` in a comment — confirm them with the editorial office
 * before launch.
 */

export const journal = {
  title: 'Barw Medical Journal',
  shortTitle: 'Barw Med J',
  abbreviation: 'Barw Med J',
  issn: '2960-1959',
  issnType: 'Online',
  publisher: 'Barw Publishing Group',
  publisherShort: 'BPG',
  place: 'Sulaymaniyah, Kurdistan Region, Iraq',
  founded: 2023,
  doiPrefix: '10.58742',
  // VERIFY: licence is stated per-article on the live site; CC BY 4.0 is the
  // licence carried by the articles inspected.
  license: 'CC BY 4.0',
  licenseName: 'Creative Commons Attribution 4.0 International',
  licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
  email: 'editor@barwmedical.com', // VERIFY: address published on the Contact page
  legacyUrl: 'https://www.barwmedical.com/index.php/BMJ',

  tagline:
    'An open-access, peer-reviewed medical journal publishing clinical and basic science, with a particular commitment to research from low- and middle-income countries.',

  description:
    'The Barw Medical Journal is an online multidisciplinary, open-access medical journal with an extensive and transparent peer-review process that covers a wide range of medical aspects, including clinical and basic science.',

  scopeStatement:
    'Barw Medical Journal focuses especially on the research output from developing countries and encourages authors from these regions of the world to contribute actively and effectively to the construction of medical literature.',

  frequencyNote:
    'Published quarterly from the inaugural issue in 2023 through the end of 2025. From 2026 the journal publishes biannually — two issues each year — to strengthen article assessment and the peer-review process.',

  /**
   * The four facts a first-time reader — or a prospective author — needs
   * before anything else. Rendered large, above the fold, by <AtAGlance>.
   * Each one is also stated in full in `facts` below.
   */
  headline: [
    { value: 'No charge', term: 'To authors', note: 'No submission, page or colour fee', to: '/about/open-access' },
    { value: '7–21 days', term: 'To first decision', note: 'Typical first review round', to: '/for-reviewers' },
    { value: 'Double-blind', term: 'Peer review', note: 'Authors and reviewers both blinded', to: '/policies/peer-review' },
    { value: 'CC BY 4.0', term: 'Licence', note: 'Authors keep copyright', to: '/about/open-access' }
  ],

  facts: [
    { term: 'ISSN', value: '2960-1959 (online)' },
    { term: 'Publisher', value: 'Barw Publishing Group' },
    { term: 'Frequency', value: 'Biannual, from 2026 (quarterly 2023–2025)' },
    { term: 'Peer review', value: 'Double-blind; first round typically 7–21 days' },
    { term: 'Article processing charge', value: 'None — currently covered by Barw Publishing Group' },
    { term: 'Access', value: 'Fully open access, no registration or subscription' },
    { term: 'Licence', value: 'Creative Commons Attribution (CC BY 4.0)' },
    { term: 'Similarity screening', value: 'iThenticate / Turnitin on every submission' },
    { term: 'Guidelines followed', value: 'COPE and ICMJE recommendations' }
  ],

  subjectAreas: [
    'Evidence-based medicine',
    'Public health and healthcare policy',
    'Diagnosis and management of current diseases',
    'Biomedicine — physiology, genetics, molecular biology, pharmacology, pathology, pathophysiology',
    'Clinical and applied studies — surgery and innovative techniques, internal medicine, gastroenterology, obstetrics, gynaecology, paediatrics, otorhinolaryngology'
  ],

  articleTypes: [
    'Original Article',
    'Systematic Review',
    'Meta-Analysis',
    'Review Article',
    'Case Report',
    'Case Series',
    'Editorial',
    'Letter to the Editor',
    'Brief Report'
  ],

  indexing: {
    listed: [
      { name: 'Crossref', note: 'DOI registration and metadata deposit' },
      { name: 'Google Scholar', note: 'Full-text discovery and citation tracking' },
      { name: 'Semantic Scholar', note: 'Full-text discovery' },
      { name: 'OpenAlex', note: 'Open scholarly catalogue' },
      { name: 'OUCI', note: 'Open Ukrainian Citation Index' },
      { name: 'The Lens', note: 'Scholarly and patent literature' },
      { name: 'WorldCat', note: 'Library catalogue' }
    ],
    /**
     * Applications made and not yet granted. `note` describes what the
     * service is, in the same voice as an active entry — the status is
     * carried by the list, not smuggled into the descriptor. Nothing moves
     * into `listed` without a decision from the service itself.
     */
    pending: [
      { name: 'Directory of Open Access Journals (DOAJ)', note: 'Open-access quality register' },
      { name: 'PubMed', note: 'Biomedical literature index' },
      { name: 'Scopus', note: 'Selective abstract and citation database' },
      { name: 'Web of Science', note: 'Selective citation index' }
    ],
    pendingNote:
      'Barw Medical Journal was founded in 2023, and the major selective databases require a publication history before they will assess a title. Applications to the services below have been made. None has yet been granted.'
  },

  announcements: [
    {
      date: '2026-01-05',
      title: 'The journal moves to biannual publication',
      body:
        'From 2026 the journal publishes two issues a year rather than four. The change gives each manuscript a longer assessment window and strengthens the peer-review process.'
    },
    {
      date: '2025-11-25',
      title: '“Non-recommended journals” proposed in place of “predatory”',
      body:
        'A review published in the journal argues for a neutral term that guides researchers away from journals with low editorial standards without implying malicious intent.'
    }
  ]
};

export const navigation = {
  primary: [
    { label: 'Current Issue', to: '/current' },
    { label: 'Early View', to: '/early-view' },
    { label: 'Archive', to: '/archive' },
    { label: 'Browse', to: '/browse' },
    {
      label: 'For Authors',
      to: '/for-authors',
      children: [
        { label: 'Author guidelines', to: '/for-authors' },
        { label: 'Submission process', to: '/for-authors/submit' },
        { label: 'Article types', to: '/for-authors/article-types' },
        { label: 'Open access & charges', to: '/about/open-access' }
      ]
    },
    { label: 'For Reviewers', to: '/for-reviewers' },
    {
      label: 'About',
      to: '/about',
      children: [
        { label: 'About the journal', to: '/about' },
        { label: 'Aims & scope', to: '/about/aims-and-scope' },
        { label: 'Editorial team', to: '/about/editorial-team' },
        { label: 'Abstracting & indexing', to: '/about/indexing' },
        { label: 'Policies', to: '/policies' },
        { label: 'Contact', to: '/about/contact' }
      ]
    }
  ],
  utilityLeft: [
    { label: `ISSN 2960-1959`, to: null },
    { label: 'Open access · CC BY 4.0', to: '/about/open-access' },
    { label: 'No author charges', to: '/about/open-access' },
    { label: 'Double-blind peer review', to: '/for-reviewers' }
  ],
  utilityRight: [
    { label: 'Barw Publishing Group', to: '/about' },
    { label: 'Register', to: '/for-authors/submit' },
    { label: 'Log in', to: '/for-authors/submit' }
  ],
  footer: [
    {
      title: 'Journal',
      links: [
        { label: 'Current issue', to: '/current' },
        { label: 'Early view', to: '/early-view' },
        { label: 'Archive', to: '/archive' },
        { label: 'Browse all articles', to: '/browse' }
      ]
    },
    {
      title: 'Authors & reviewers',
      links: [
        { label: 'Author guidelines', to: '/for-authors' },
        { label: 'Submission process', to: '/for-authors/submit' },
        { label: 'Article types', to: '/for-authors/article-types' },
        { label: 'Reviewer guidelines', to: '/for-reviewers' }
      ]
    },
    {
      title: 'About',
      links: [
        { label: 'About the journal', to: '/about' },
        { label: 'Aims & scope', to: '/about/aims-and-scope' },
        { label: 'Editorial team', to: '/about/editorial-team' },
        { label: 'Abstracting & indexing', to: '/about/indexing' },
        { label: 'Contact', to: '/about/contact' }
      ]
    }
  ]
};
