/**
 * Editorial prose for the about / guidelines / policy pages.
 *
 * Content is condensed from the corresponding pages of the current journal
 * site. Where a policy on the live site runs to several thousand words, the
 * text here carries the substantive rules and marks the section so the full
 * clause set can be pasted in without touching the components.
 *
 * Block types: p | h2 | h3 | ul | ol | steps | callout | deflist
 */

const P = (text) => ({ type: 'p', text });
const H2 = (text) => ({ type: 'h2', text });
const H3 = (text) => ({ type: 'h3', text });
const UL = (items) => ({ type: 'ul', items });
const OL = (items) => ({ type: 'ol', items });
const CALLOUT = (text) => ({ type: 'callout', text });

export const docPages = {
  /* ============================== ABOUT ============================== */
  about: {
    slug: 'about',
    group: 'about',
    title: 'About the journal',
    kicker: 'About',
    lede:
      'An online, multidisciplinary, open-access medical journal with an extensive and transparent peer-review process, covering clinical and basic science.',
    blocks: [
      H2('Overview'),
      P(
        'The Barw Medical Journal is an online multidisciplinary, open-access medical journal with an extensive and transparent peer-review process that covers a wide range of medical aspects, including clinical and basic science.'
      ),
      P(
        'Barw Medical Journal was published on a quarterly basis — four issues per year — from its inaugural issue in 2023 through the end of 2025. Beginning in 2026, in order to enhance the quality of article assessment and strengthen the peer-review process, the editorial team moved to a biannual publication model, with two issues released each year.'
      ),
      P(
        'Articles published by the journal are permanently and freely accessible. They are released online soon after acceptance, without the need for registration or subscription.'
      ),
      CALLOUT(
        'Authors are not charged for accepted manuscripts. The article processing charge is currently covered by Barw Publishing Group.'
      ),
      H2('Why the journal exists'),
      P(
        'In low- and middle-income countries there is a shortage of scientific output in spite of the highest burden of disease, and research affiliated with these countries forms a small fraction of the literature. Barw Medical Journal is an attempt to support and guide researchers and research institutes from these countries to participate in current scientific communication, and to help close the publishing gap between developing and developed countries.'
      ),
      H2('Quality control'),
      P(
        'To maintain the quality of the journal’s contents, a double-blind, unbiased peer-review process has been established and is followed so that only work adhering to scientific, technical, ethical and standard guidelines is published. Every submission is screened with iThenticate or Turnitin for improper use of previously published material.'
      )
    ]
  },

  'aims-and-scope': {
    slug: 'about/aims-and-scope',
    group: 'about',
    title: 'Aims and scope',
    kicker: 'About',
    lede:
      'The journal publishes across the medical disciplines, with a stated commitment to research output from developing countries.',
    blocks: [
      P(
        'The Barw Medical Journal is an online multidisciplinary, open-access journal with an extensive and transparent peer-review process that covers a wide range of medical aspects. The journal offers a distinct and progressive service to assist scholars in publishing high-quality work across medical disciplines, and to deliver recent and reliable scientific updates to readers.'
      ),
      P(
        'To maintain the quality of its contents, a double-blind, unbiased peer-review process has been established and is followed so that only works adhering to scientific, technical, ethical and standard guidelines are published. Barw Medical Journal focuses especially on the research output from developing countries and encourages authors from these regions of the world to contribute actively and effectively to the construction of medical literature.'
      ),
      H2('Subject areas'),
      UL([
        'Evidence-based medicine.',
        'Public health and healthcare policies.',
        'Diagnosis and management of current diseases.',
        'Biomedicine, including physiology, genetics, molecular biology, pharmacology, pathology and pathophysiology.',
        'Clinical and applied studies such as surgery and innovative techniques, internal medicine, gastroenterology, obstetrics, gynaecology, paediatrics and otorhinolaryngology.'
      ]),
      H2('What the journal accepts'),
      P(
        'Original articles, systematic reviews, meta-analyses, review articles, case reports and case series, editorials, letters to the editor, and brief reports, commentaries, perspectives, short communications and correspondence.'
      )
    ]
  },

  indexing: {
    slug: 'about/indexing',
    group: 'about',
    title: 'Abstracting and indexing',
    kicker: 'About',
    lede: 'Where the journal’s content is currently discoverable, and where inclusion is being sought.',
    blocks: [
      P(
        'Barw Medical Journal is increasingly visible and discoverable through several widely used academic search platforms. Its content is accessible via Google Scholar and Semantic Scholar, enabling researchers to locate published articles and track citations.'
      ),
      P(
        'The journal’s articles are registered through Crossref, so each publication is assigned a Digital Object Identifier and its metadata is systematically recorded. This supports reliable citation, long-term accessibility, and integration with other scholarly platforms. The journal is also indexed or catalogued in OpenAlex, OUCI, The Lens and WorldCat.'
      ),
      { type: 'indexing-lists' },
      P(
        'As a relatively newly established journal, Barw Medical Journal has not yet been indexed in the major selective databases listed above. The editorial team is actively working toward meeting the criteria for inclusion in these services, reflecting a commitment to improving the journal’s quality, visibility and academic standing.'
      )
    ]
  },

  'open-access': {
    slug: 'about/open-access',
    group: 'about',
    title: 'Open access and article processing charges',
    kicker: 'About',
    lede: 'Everything the journal publishes is free to read, and free to publish.',
    blocks: [
      H2('Access'),
      P(
        'Articles published by Barw Medical Journal are permanently and freely accessible. They are released online soon after acceptance, without the need for registration or a subscription.'
      ),
      H2('Charges'),
      P(
        'Authors are not charged for accepted manuscripts. The article processing charge is currently covered by Barw Publishing Group. There is no submission fee, no page charge and no colour figure charge.'
      ),
      H2('Licence'),
      P(
        'Articles are published under a Creative Commons Attribution licence. Readers may copy, redistribute, remix, transform and build upon the material for any purpose, including commercially, provided appropriate credit is given to the authors and the journal, a link to the licence is provided, and any changes are indicated.'
      ),
      H2('Copyright'),
      P(
        'Authors retain copyright in their work. By submitting, authors grant the journal the right to publish and distribute the article under the terms of the licence above.'
      )
    ]
  },

  contact: {
    slug: 'about/contact',
    group: 'about',
    title: 'Contact',
    kicker: 'About',
    lede: 'Who to write to, and what to expect.',
    blocks: [{ type: 'contact' }]
  },

  /* ============================ FOR AUTHORS ============================ */
  'for-authors': {
    slug: 'for-authors',
    group: 'authors',
    title: 'Author guidelines',
    kicker: 'For authors',
    lede:
      'What the journal expects of a manuscript before it enters peer review, and what happens to it afterwards.',
    blocks: [
      P(
        'The Barw Medical Journal publishes a wide variety of scholarly works, including original research in clinical fields, comprehensive review articles, case reports, and research written in English. Authors are required to ensure their manuscripts comply with the journal’s guidelines prior to submission.'
      ),
      P(
        'Before submitting, all authors must agree on the content of the manuscript. Authors are accountable for ensuring that their manuscript adheres to the editorial policies published on this site. The corresponding author submits on behalf of all co-authors.'
      ),
      CALLOUT(
        'Manuscripts should be written in clear and concise English, with all data necessary to ensure the clarity and reproducibility of the study’s results.'
      ),
      H2('Before you submit'),
      P('Perform a final check that the submission is complete and contains the following:'),
      UL([
        'A title page with the names and affiliations of all authors, and one author designated as corresponding author.',
        'The main manuscript file, anonymised for double-blind review.',
        'Tables and figures, each with a caption and cited in the text in order.',
        'A declarations section covering conflicts of interest, ethical approval, patient consent, funding, acknowledgements, author contributions, use of AI, and data availability.',
        'A cover letter.'
      ]),
      H2('Originality screening'),
      P(
        'To guarantee the originality of the work, all manuscripts are screened for improper use of previously published material without proper citation. Barw Medical Journal uses iThenticate or Turnitin to compare submitted manuscripts with existing literature and other relevant sources.'
      ),
      H2('References'),
      P(
        'References follow a numbered style, cited in order of appearance. Include the DOI where one exists. Examples of the required form:'
      ),
      UL([
        'Journal article — Kakamad FH, Abdalla BA, Abdullah HO, Omar SS, Mohammed SH, Ahmed SM, et al. Lists of predatory journals and publishers: a review for future refinement. European Science Editing. 2024;50:e118119. doi:10.3897/ese.2024.e118119',
        'Conference, symposium and forum — Fitria TN. Artificial intelligence (AI) technology in OpenAI ChatGPT application: a review of ChatGPT in writing English essays. ELT Forum: Journal of English Language Teaching. 2023;12(1):44-58.',
        'Web reference — WHO Coronavirus (COVID-19) Dashboard. World Health Organization. 2020. Accessed 16 September 2021. https://covid19.who.int/',
        'Patent — Clarke J, Pines A, McDermott RF, Trabesinger AH. University of California, assignee. SQUID detected NMR and MRI at ultralow fields. European Patent 1474707. 2004.',
        'Data reference — Alyasriy H, Muayed AH. The IQ-OTHNCCD lung cancer dataset. Mendeley Data. 2021;1:2020.'
      ]),
      H2('Abbreviations'),
      UL([
        'Use abbreviations sparingly.',
        'Avoid non-standard abbreviations unless the term is repeated more than four times throughout the manuscript.',
        'Define every abbreviation at first use, in parentheses next to the spelled-out form.'
      ]),
      H2('Proofs'),
      P(
        'Authors can download the final version of the manuscript as a PDF or Microsoft Word file, add comments and suggested edits, and return it to the editorial team. Check the paper title, author information, completeness of the manuscript, correctness of tables and figures, and the citation and reference list.'
      ),
      P(
        'Only crucial and significant changes are allowed at proof stage. Stylistic changes, adding or removing references without an error, and rewriting of sections are not permitted.'
      )
    ]
  },

  'author-submit': {
    slug: 'for-authors/submit',
    group: 'authors',
    title: 'Submission process',
    kicker: 'For authors',
    lede: 'From account registration to the editor’s decision.',
    blocks: [
      P(
        'Barw Medical Journal uses an online submission and tracking system. Authors sign up and submit their manuscripts electronically, according to the submission checklist. Submission is completed by the corresponding author on behalf of all authors.'
      ),
      P(
        'Use the sign-up link to create an account. On registration, a confirmation email is sent containing your username and password — keep this information safe.'
      ),
      { type: 'submit-cta' },
      H2('What happens next'),
      {
        type: 'steps',
        items: [
          {
            title: 'Pre-evaluation',
            text:
              'All submitted manuscripts undergo pre-evaluation by one of the editors, to confirm compliance with the policy, scope and author guidelines of the journal.'
          },
          {
            title: 'Peer review',
            text:
              'Each manuscript is evaluated by several anonymous reviewers. The first round of peer review typically takes 7 to 21 days, depending on reviewer response.'
          },
          {
            title: 'Editorial decision',
            text:
              'The editor considers the reviewers’ evaluations and reports when deciding whether to accept, reject, or request revisions. The decision and the reviewers’ comments are sent to the author.'
          },
          {
            title: 'Revision',
            text:
              'Revised manuscripts are sent back to the reviewers before a final decision is made. Where reviewers disagreed in the first round, the manuscript undergoes a second round with different reviewers.'
          },
          {
            title: 'Final decision and production',
            text:
              'The editor makes the final decision and informs the author. Accepted articles are copy-edited, proofed with the authors, assigned a DOI, and published online ahead of issue assignment.'
          }
        ]
      },
      CALLOUT(
        'Full acceptance at the first round is exceedingly rare. Rejection may follow from a mismatch with the scope of the journal, an improperly prepared manuscript, or insufficient language quality.'
      )
    ]
  },

  'article-types': {
    slug: 'for-authors/article-types',
    group: 'authors',
    title: 'Article types',
    kicker: 'For authors',
    lede: 'What the journal publishes, and what each format requires.',
    blocks: [
      {
        type: 'deflist',
        items: [
          {
            term: 'Original article',
            value:
              'Reports of original clinical or basic research. Structured abstract with Introduction, Methods, Results and Conclusion.'
          },
          {
            term: 'Systematic review',
            value:
              'Conducted and reported in line with PRISMA. State the search strategy, databases, eligibility criteria and screening process.'
          },
          {
            term: 'Meta-analysis',
            value:
              'A systematic review with quantitative synthesis. Report the statistical method and the significance threshold used.'
          },
          {
            term: 'Review article',
            value: 'A comprehensive narrative review of a defined topic, with a clear scope statement.'
          },
          {
            term: 'Case report and case series',
            value:
              'Structured abstract with Introduction, Case presentation and Conclusion. Patient consent for publication is required.'
          },
          {
            term: 'Editorial',
            value:
              'Non-peer-reviewed texts that announce or introduce something related to the journal — a new section, a special issue, a new chief editor, or an opinion on an article. They should be free of unpublished or original data and must carry a clear conflict of interest statement.'
          },
          {
            term: 'Letter to the editor',
            value: 'Short correspondence on a published article or a matter of current interest.'
          },
          {
            term: 'Brief report',
            value:
              'Commentaries, perspectives, short communications and correspondence presenting concise findings or argument.'
          }
        ]
      }
    ]
  },

  /* =========================== FOR REVIEWERS =========================== */
  'for-reviewers': {
    slug: 'for-reviewers',
    group: 'reviewers',
    title: 'Reviewer guidelines',
    kicker: 'For reviewers',
    lede:
      'Peer reviewers are the first line in maintaining the quality and reliability of the journal’s contents.',
    blocks: [
      P(
        'Peer review is a practice aiming to preserve the quality of published science and to prevent misconduct and the sharing of non-evidence-based information and data. All eligible scientific journals must guarantee excellence in scholarly publishing through the implementation of the peer-review process. Peer reviewers are first-line soldiers in maintaining the quality and reliability of the Barw Medical Journal’s contents, which is why the journal adheres closely to this process.'
      ),
      H2('How review works here'),
      P(
        'All submitted manuscripts initially undergo pre-evaluation by one of the editors to confirm the authors’ compliance with the policy, scope and author guidelines of the journal. Review is double-blind: reviewer and author identities are withheld from one another.'
      ),
      P(
        'In the Barw Medical Journal, the first round of peer review typically takes 7 to 21 days, based on the response of the reviewers. Each manuscript is evaluated by several anonymous reviewers. The editor considers the reviewers’ evaluation and report when deciding whether to accept, reject, or request revisions. Revised manuscripts are sent back to the reviewers before a final decision is made. If there was disagreement among the reviewers in the first round, the manuscript undergoes a second round of peer review by different reviewers.'
      ),
      H2('What to comment on'),
      UL([
        'Whether the study question is clearly stated and worth answering.',
        'Whether the methods are adequate and reported in enough detail to be reproduced.',
        'Whether the results follow from the data, and whether the statistics are appropriate.',
        'Whether the conclusions are supported and proportionate.',
        'Whether ethical approval, consent and declarations are present and adequate.',
        'Whether the reporting follows the relevant guideline — PRISMA, CARE, STROBE, CONSORT.'
      ]),
      H2('Confidentiality and conflicts'),
      P(
        'A manuscript under review is a confidential document. Do not share it, use its content, or discuss it with third parties. Decline the invitation if you have a competing interest with the authors, their institution or the subject matter.'
      ),
      H2('Becoming a reviewer'),
      P(
        'If you are not currently a Barw Medical Journal reviewer and would like to be considered, contact the editorial office for more information.'
      ),
      { type: 'reviewer-cta' }
    ]
  },

  /* ============================== POLICIES ============================== */
  'peer-review-policy': {
    slug: 'policies/peer-review',
    group: 'policies',
    title: 'Peer review policy',
    kicker: 'Policies',
    lede: 'Double-blind review, applied to every research submission.',
    blocks: [
      P(
        'Barw Medical Journal operates double-blind peer review. Reviewer and author identities are withheld from one another throughout the process. Editorials are not peer reviewed; this is stated on the article page of every editorial.'
      ),
      P(
        'All submissions are pre-evaluated by an editor for scope, policy compliance and manuscript preparation before being sent out. Each manuscript is then evaluated by several anonymous reviewers, with a first round typically completed within 7 to 21 days.'
      ),
      P(
        'Where reviewers disagree, the manuscript undergoes a second round with different reviewers. The editor makes the final decision and communicates it, with the reviewers’ comments, to the corresponding author.'
      )
    ]
  },

  'publication-ethics': {
    slug: 'policies/publication-ethics',
    group: 'policies',
    title: 'Publication ethics',
    kicker: 'Policies',
    lede: 'COPE and ICMJE, applied to authors, reviewers and editors alike.',
    blocks: [
      P(
        'Barw Medical Journal follows the guidelines established by the Committee on Publication Ethics (COPE) and the International Committee of Medical Journal Editors (ICMJE) recommendations for the conduct, reporting, editing and publication of scholarly work in medical journals. The journal continuously monitors developments in this field and revises its policies as necessary.'
      ),
      H2('Authorship'),
      P(
        'Before submitting, all authors must agree on the content of the manuscript. Every listed author must have contributed substantially to the work and must approve the final version. The contribution of each author is recorded in the declarations of the published article.'
      ),
      H2('Originality'),
      P(
        'All manuscripts are screened for improper use of previously published material without proper citation, using iThenticate or Turnitin.'
      ),
      H2('Ethical approval and consent'),
      P(
        'Studies involving human participants require approval from an appropriate ethics committee, named in the declarations. Case reports and case series require informed consent for publication from the patient or their guardian.'
      ),
      H2('Conflicts of interest and funding'),
      P(
        'All authors must declare financial and non-financial competing interests. The funding source and the role of the funder are stated in the declarations of every published article.'
      )
    ]
  },

  'editorial-and-retraction': {
    slug: 'policies/editorial-and-retraction',
    group: 'policies',
    title: 'Editorial and retraction policy',
    kicker: 'Policies',
    lede: 'How errors in the published record are identified, assessed and corrected.',
    blocks: [
      H2('Notification'),
      P(
        'Once an error is identified, the authors or readers detecting it are encouraged to contact the editorial team of the Barw Medical Journal so that proper action can be taken to maintain the integrity of the scientific record.'
      ),
      H2('Evaluation by the editorial team'),
      P(
        'The editorial team evaluates the reported error to determine its nature and severity, considering whether it affects the overall findings or conclusions of the article.'
      ),
      H2('Consultation with authors'),
      P(
        'The authors of the article are consulted to provide their perspective on the identified error. This step helps clarify the context and implications of the error.'
      ),
      H2('Minor corrections'),
      P(
        'For minor errors that do not affect the scientific validity of the article, the journal issues a correction notice. The original article remains unchanged and readers are directed to the notice for the corrected information.'
      ),
      H2('Retraction'),
      P(
        'Where an error or misconduct undermines the findings or conclusions, the article is retracted. A retraction notice is published, linked bidirectionally with the original article, stating who is retracting the article and why. Retracted articles remain available, clearly marked, so that the record stays complete.'
      )
    ]
  },

  'ai-use': {
    slug: 'policies/use-of-ai',
    group: 'policies',
    title: 'Use of AI in manuscript preparation',
    kicker: 'Policies',
    lede: 'Disclosure is required; authorship is not transferable to a tool.',
    blocks: [
      P(
        'The integration of artificial intelligence tools in manuscript preparation has gained prominence in academic publishing. These tools offer significant advantages; their use also raises important ethical considerations. This section outlines the ethical guidelines for using AI tools in preparing manuscripts submitted to Barw Medical Journal.'
      ),
      H2('Transparency'),
      P(
        'Authors must clearly disclose the use of AI tools in the manuscript preparation process. The disclosure should specify the tools used and the extent of their contribution. For instance, if AI was used to generate portions of the text, this must be stated explicitly in the cover letter and in a section entitled “Use of AI” at the end of the manuscript, immediately before the references.'
      ),
      H2('Responsibility'),
      P(
        'AI tools cannot be listed as authors. The authors remain fully responsible for the accuracy, integrity and originality of everything in the manuscript, including any content produced with the assistance of a tool.'
      ),
      P(
        'Every research article published by the journal carries a “Use of AI” statement in its declarations, whether or not a tool was used.'
      )
    ]
  },

  privacy: {
    slug: 'policies/privacy',
    group: 'policies',
    title: 'Privacy statement',
    kicker: 'Policies',
    lede: 'What the journal collects, and what it does with it.',
    blocks: [
      P(
        'The names and email addresses entered on this site are used exclusively for the stated purposes of this journal. They are not made available for any other purpose or to any other party.'
      ),
      H2('Accounts'),
      P(
        'Account holders are responsible for keeping their details accurate and up to date, for all actions taken under their account, and for reporting any suspected unauthorised use.'
      ),
      P('The following are not permitted:'),
      UL([
        'Registering multiple accounts as a single individual.',
        'Impersonating other individuals.',
        'Sharing, disclosing or reusing passwords.',
        'Allowing others to access your account, or using someone else’s account.',
        'Re-registering after suspension or termination.',
        'Providing false or misleading information during registration.'
      ]),
      H2('The journal reserves the right'),
      UL([
        'To suspend, terminate or block account registrations.',
        'To process personal data in accordance with this policy.'
      ])
    ]
  },

  terms: {
    slug: 'policies/terms',
    group: 'policies',
    title: 'Terms and conditions',
    kicker: 'Policies',
    lede: 'Conditions of use for this website.',
    blocks: [
      H2('Linking'),
      P(
        'You may link to this site as long as the link does not suggest endorsement by Barw Medical Journal and does not harm its reputation. This website may link to third-party websites; Barw Medical Journal is not responsible for the content or availability of those external sites.'
      ),
      H2('Availability'),
      P(
        'Although Barw Medical Journal strives to keep the site available at all times and to preserve data integrity, it is not liable for any data loss, corruption or website downtime. No warranty is given that the site will function without errors or interruptions, that the server is free from viruses or other harmful components, or that the content is fully accurate, complete or suitable for your needs. To the fullest extent permitted by law, all implied warranties are excluded.'
      ),
      H2('Changes'),
      P('Barw Medical Journal may modify these terms at any time without notice. Check this page for updates.')
    ]
  },

  'copyright-licensing': {
    slug: 'policies/copyright',
    group: 'policies',
    title: 'Copyright and licensing',
    kicker: 'Policies',
    lede: 'Authors keep copyright; readers get a Creative Commons licence.',
    blocks: [
      P(
        'Authors retain copyright in the work they publish with Barw Medical Journal. By submitting, authors grant the journal the right to publish and distribute the article under a Creative Commons Attribution licence.'
      ),
      P(
        'Under that licence, readers are free to share and adapt the material for any purpose, including commercially, provided appropriate credit is given to the authors and the journal, a link to the licence is provided, and any changes are indicated.'
      ),
      P(
        'Third-party material reproduced in an article — figures, tables or extended quotations — remains subject to its own licence. Authors are responsible for obtaining permission where required and for stating the source in the caption.'
      )
    ]
  },

  'archiving-preservation': {
    slug: 'policies/archiving',
    group: 'policies',
    title: 'Archiving and preservation',
    kicker: 'Policies',
    lede: 'How the published record stays available.',
    blocks: [
      P(
        'Every article published by Barw Medical Journal is registered through Crossref and assigned a Digital Object Identifier, so that its metadata is systematically recorded and the article remains citable and locatable independently of this website.'
      ),
      P(
        'Article metadata is distributed to OpenAlex, OUCI, The Lens and WorldCat, and full text is discoverable through Google Scholar and Semantic Scholar.'
      ),
      P(
        'Articles are permanently and freely accessible. Withdrawal of an article from the public record occurs only through a published retraction notice, which remains linked to the original article.'
      )
    ]
  }
};

export const policyIndex = [
  'peer-review-policy',
  'publication-ethics',
  'editorial-and-retraction',
  'ai-use',
  'copyright-licensing',
  'archiving-preservation',
  'privacy',
  'terms'
];

export const docNav = {
  about: {
    title: 'About the journal',
    items: [
      { label: 'About the journal', to: '/about' },
      { label: 'Aims & scope', to: '/about/aims-and-scope' },
      { label: 'Editorial team', to: '/about/editorial-team' },
      { label: 'Abstracting & indexing', to: '/about/indexing' },
      { label: 'Open access & charges', to: '/about/open-access' },
      { label: 'Contact', to: '/about/contact' }
    ]
  },
  authors: {
    title: 'For authors',
    items: [
      { label: 'Author guidelines', to: '/for-authors' },
      { label: 'Submission process', to: '/for-authors/submit' },
      { label: 'Article types', to: '/for-authors/article-types' },
      { label: 'Open access & charges', to: '/about/open-access' },
      { label: 'Publication ethics', to: '/policies/publication-ethics' }
    ]
  },
  reviewers: {
    title: 'For reviewers',
    items: [
      { label: 'Reviewer guidelines', to: '/for-reviewers' },
      { label: 'Peer review policy', to: '/policies/peer-review' },
      { label: 'Publication ethics', to: '/policies/publication-ethics' },
      { label: 'Editorial & retraction policy', to: '/policies/editorial-and-retraction' }
    ]
  },
  policies: {
    title: 'Policies',
    items: [
      { label: 'All policies', to: '/policies' },
      { label: 'Peer review', to: '/policies/peer-review' },
      { label: 'Publication ethics', to: '/policies/publication-ethics' },
      { label: 'Editorial & retraction', to: '/policies/editorial-and-retraction' },
      { label: 'Use of AI', to: '/policies/use-of-ai' },
      { label: 'Copyright & licensing', to: '/policies/copyright' },
      { label: 'Archiving & preservation', to: '/policies/archiving' },
      { label: 'Privacy statement', to: '/policies/privacy' },
      { label: 'Terms & conditions', to: '/policies/terms' }
    ]
  }
};

/** Maps a route path to a docPages key. */
export const docRoutes = Object.fromEntries(
  Object.entries(docPages).map(([key, page]) => ['/' + page.slug, key])
);
