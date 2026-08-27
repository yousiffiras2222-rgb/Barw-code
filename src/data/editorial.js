/**
 * Editorial team.
 *
 * ─────────────────────────────────────────────────────────────────────────────
 *  BEFORE LAUNCH: replace this file with the authoritative listing exported
 *  from the journal's editorial management system (OJS → About → Editorial
 *  Team). Entries carrying `verify: true` are drawn from the public editorial
 *  team page and from author affiliations published by the journal, but the
 *  role assignment or the name↔affiliation pairing has not been confirmed.
 *
 *  `orcid` is the bare identifier — "0000-0002-1825-0097", no URL prefix. It
 *  is null on every entry because the journal does not publish iDs for its
 *  board, and an ORCID iD is a claim about a specific human being: it must be
 *  copied from the person's own record, never guessed or reconstructed. The
 *  page renders the iD wherever one is filled in and says nothing where one is
 *  not. DOAJ and PubMed both look for board iDs, so collecting them is worth
 *  doing before either application is assessed.
 * ─────────────────────────────────────────────────────────────────────────────
 */

export const editorialGroups = [
  {
    id: 'leadership',
    title: 'Editorial leadership',
    note: 'Editorial decisions rest with the editors, who act independently of the publisher.',
    people: [
      {
        name: 'Fahmi H. Kakamad',
        role: 'Editor-in-Chief',
        affiliation: 'College of Medicine, University of Sulaimani',
        country: 'Iraq',
        orcid: null,
        verify: true
      }
    ]
  },
  {
    id: 'board',
    title: 'International editorial board',
    note: null,
    people: [
      {
        name: 'Frederick M. Tiesenga',
        affiliation:
          'Chairman of Surgery and Director of Bariatric Surgery, Department of Surgery, Community First Medical Center, Chicago',
        country: 'United States',
        orcid: null
      },
      {
        name: 'Eid M. Thyo',
        affiliation:
          'Department of Nutrition and Dietetics, Science and Tech International Myanmar University, Yangon',
        country: 'Myanmar',
        orcid: null
      },
      {
        name: 'Rawezh Q. Salih',
        affiliation: 'Smart Health Tower, Sulaymaniyah',
        country: 'Iraq',
        orcid: null
      },
      {
        name: 'Ayman M. Mustafa',
        affiliation: 'Smart Health Tower, Sulaymaniyah',
        country: 'Iraq',
        orcid: null
      },
      {
        name: 'Karthik N. Rao',
        affiliation:
          'Department of Precision Medicine in Medical, Surgical and Critical Care Area, University of Palermo',
        country: 'Italy',
        orcid: null,
        verify: true
      },
      {
        name: 'A. R. Saravanakumar',
        affiliation: 'School of Information Technology in Education, South China Normal University, Guangzhou',
        country: 'China',
        orcid: null,
        verify: true
      },
      {
        name: 'Manzoor V. Babu',
        affiliation:
          'Operating Department Practice, College of Health and Life Sciences, London South Bank University',
        country: 'United Kingdom',
        orcid: null,
        verify: true
      },
      {
        name: 'P. Paramashivaiah',
        affiliation:
          'Department of Medical Biology, Faculty of Medicine, Niğde Ömer Halisdemir University',
        country: 'Türkiye',
        orcid: null,
        verify: true
      },
      {
        name: 'Vemma Mae R. Guinto',
        affiliation:
          'Toxicology and Protein Analysis Laboratory, Institute of Biological Sciences, University of Malaya, Kuala Lumpur',
        country: 'Malaysia',
        orcid: null,
        verify: true
      }
    ]
  },
  {
    id: 'office',
    title: 'Editorial office',
    note: 'The editorial office handles submissions, correspondence and production.',
    people: [
      {
        name: 'Barw Medical Journal editorial office',
        role: 'Submissions and correspondence',
        affiliation: 'Barw Publishing Group, Sulaymaniyah, Kurdistan Region',
        country: 'Iraq'
      }
    ]
  }
];

export const editorialStatement = [
  'Barw Medical Journal follows the guidelines established by the Committee on Publication Ethics (COPE) and the International Committee of Medical Journal Editors (ICMJE) recommendations for the conduct, reporting, editing and publication of scholarly work in medical journals.',
  'The journal focuses especially on research output from developing countries and encourages authors from these regions to contribute actively to the construction of medical literature.'
];
