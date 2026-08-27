/**
 * Article records.
 *
 * Titles, author lists, abstracts, DOIs, page ranges and full text are taken
 * from articles published by Barw Medical Journal. Where the live site exposed
 * an abstract but not a full text, `body` is null and the article page renders
 * its "full text of record" state instead of inventing content.
 *
 * Shape notes for whoever wires the backend:
 *   abstract   — either { kind: 'structured', parts: [{ heading, text }] }
 *                or     { kind: 'plain', parts: [{ text }] }
 *   body       — an array of blocks: h2 | h3 | p | list | table | figure | note
 *   references — array of citation strings, or null when not yet imported
 *
 * `p` blocks may contain `[n]` markers; the renderer turns them into links to
 * the matching reference when a reference list is present.
 */

const OA = { openAccess: true, license: 'CC BY 4.0' };

export const articles = [
  /* ===================== Volume 4, Issue 1 (2026) ===================== */
  {
    id: 'first-rib-resection-ntos-systematic-review',
    slug: 'first-rib-resection-ntos-systematic-review',
    title: 'First Rib Resection for Neurogenic Thoracic Outlet Syndrome: A Systematic Review',
    type: 'Systematic Review',
    typeSlug: 'systematic-review',
    section: 'Reviews',
    issueId: '4-1',
    volume: 4,
    issue: 1,
    year: 2026,
    pages: '1–14',
    published: '2026-06-30',
    doi: '10.58742/bmj.v4i1.246',
    ...OA,
    authors: [
      { name: 'Fahmi H. Kakamad', aff: [1], corresponding: true },
      { name: 'Saywan K. Asaad', aff: [1] },
      { name: 'Sanaa O. Karim', aff: [2] },
      { name: 'Abdullah K. Ghafour', aff: [2] },
      { name: 'Hiwa S. Namiq', aff: [1] },
      { name: 'Hawkar A. Nasralla', aff: [2] },
      { name: 'Lawand A. Sharif', aff: [1] },
      { name: 'Choman S. Omer', aff: [2] },
      { name: 'Azad S. Hattam', aff: [1] },
      { name: 'Shakew S. Mohammed', aff: [2] },
      { name: 'Omed M. Hussein', aff: [1] },
      { name: 'Huzaifa Hamid Ahmed', aff: [2] },
      { name: 'Harun Amanj Ahmed', aff: [1] }
    ],
    affiliations: [
      { n: 1, text: 'College of Medicine, University of Sulaimani, Madam Mitterrand Street, Sulaymaniyah, Iraq' },
      { n: 2, text: 'Smart Health Tower, Madam Mitterrand Street, Sulaymaniyah, Iraq' }
    ],
    keywords: ['Thoracic outlet syndrome', 'First rib resection', 'Brachial plexus', 'Recurrence', 'Systematic review'],
    abstract: {
      kind: 'structured',
      parts: [
        {
          heading: 'Introduction',
          text: 'Neurogenic thoracic outlet syndrome (NTOS) is the most common subtype of thoracic outlet syndrome and results from compression of the brachial plexus within the thoracic outlet. First rib resection (FRR) is considered the cornerstone of surgical management in patients with refractory symptoms, although postoperative outcomes remain variably reported. This systematic review aimed to evaluate the outcomes, complications, and recurrence rates of FRR in the management of NTOS.'
        },
        {
          heading: 'Methods',
          text: 'A systematic review was conducted using Google Scholar, supplemented by artificial intelligence-assisted searches. Original studies reporting postoperative outcomes following FRR for NTOS were included.'
        }
      ]
    },
    body: null,
    references: null
  },
  {
    id: 'blatem-esbl-klebsiella-pneumoniae',
    slug: 'blatem-esbl-klebsiella-pneumoniae',
    title:
      'Phenotypic and Molecular Characterization of the blaTEM Gene in Extended-Spectrum Beta-Lactamase-Producing Klebsiella pneumoniae',
    type: 'Original Article',
    typeSlug: 'original-article',
    section: 'Original Articles',
    issueId: '4-1',
    volume: 4,
    issue: 1,
    year: 2026,
    pages: '15–23',
    published: '2026-06-30',
    doi: '10.58742/bmj.v4i1.238',
    ...OA,
    authors: [
      { name: 'Marwan Arkan Ghafoor', aff: [1], corresponding: true },
      { name: 'Kasya Aswad Othman', aff: [1] },
      { name: 'Lanja Jalal Mahmood', aff: [1] },
      { name: 'Laali Khan Hamad Jabbar', aff: [1] },
      { name: 'Kashma Aswad Othman', aff: [1] },
      { name: 'Khalid Wali Mustafa', aff: [2] },
      { name: 'Sanaa Yaseen Issa', aff: [2] },
      { name: 'Banan Muayad Ihsan', aff: [2] },
      { name: 'Hiwa O. Abdullah', aff: [3] }
    ],
    affiliations: [
      { n: 1, text: 'Department of Medical Microbiology, College of Science, University of Sulaimani, Sulaymaniyah, Iraq' },
      { n: 2, text: 'Central Public Health Laboratory, Sulaymaniyah, Iraq' },
      { n: 3, text: 'Smart Health Tower, Madam Mitterrand Street, Sulaymaniyah, Iraq' }
    ],
    keywords: ['Klebsiella pneumoniae', 'Extended-spectrum beta-lactamase', 'blaTEM', 'Antibiotic resistance'],
    abstract: {
      kind: 'plain',
      parts: [
        {
          text: 'There has been a notable rise in antibiotic resistance among enterobacteria. This issue is primarily attributed to the emergence of extended-spectrum beta-lactamases (ESBLs), which present a significant concern for public health.'
        }
      ]
    },
    body: null,
    references: null
  },
  {
    id: 'torsades-de-pointes-ondansetron-case-report',
    slug: 'torsades-de-pointes-ondansetron-case-report',
    title: 'Torsades de Pointes Following Ondansetron Administration: A Case Report with Literature Review',
    type: 'Case Report',
    typeSlug: 'case-report',
    section: 'Case Reports',
    issueId: '4-1',
    volume: 4,
    issue: 1,
    year: 2026,
    pages: '24–30',
    published: '2026-06-30',
    doi: '10.58742/bmj.v4i1.241',
    ...OA,
    authors: [
      { name: 'Swara H. Abdullah', aff: [1], corresponding: true },
      { name: 'Shaho F. Ahmed', aff: [1] },
      { name: 'Soran H. Tahir', aff: [2] },
      { name: 'Dana H. B. Mohammed Saeed', aff: [1] },
      { name: 'Farman J. Ahmed', aff: [1] },
      { name: 'Aso N. Qadir', aff: [1] },
      { name: 'Karokh F. HamaHussein', aff: [1] },
      { name: 'Las Hussain', aff: [1] },
      { name: 'Omar N. Mohammed', aff: [2] },
      { name: 'Payam K. Hama', aff: [2] }
    ],
    affiliations: [
      { n: 1, text: 'Smart Health Tower, Madam Mitterrand Street, Sulaymaniyah, Iraq' },
      { n: 2, text: 'College of Medicine, University of Sulaimani, Madam Mitterrand Street, Sulaymaniyah, Iraq' }
    ],
    keywords: ['Torsades de pointes', 'Ondansetron', 'QT prolongation', 'Adverse drug reaction'],
    abstract: null,
    body: null,
    references: null
  },
  {
    id: 'nursing-knowledge-large-language-models',
    slug: 'nursing-knowledge-large-language-models',
    title:
      'Assessment of Nursing Skill and Knowledge of ChatGPT, Gemini, Microsoft Copilot, and Llama: A Comparative Study',
    type: 'Original Article',
    typeSlug: 'original-article',
    section: 'Original Articles',
    issueId: '4-1',
    volume: 4,
    issue: 1,
    year: 2026,
    pages: '31–39',
    published: '2026-06-30',
    doi: '10.58742/bmj.v4i1.229',
    ...OA,
    authors: [
      { name: 'D. S. Hiwa', aff: [1], corresponding: true },
      { name: 'S. S. Abdalla', aff: [1] },
      { name: 'Aso S. Muhialdeen', aff: [2] },
      { name: 'H. M. Hamasalih', aff: [1] },
      { name: 'Sanaa O. Karim', aff: [2] }
    ],
    affiliations: [
      { n: 1, text: 'College of Nursing, University of Sulaimani, Sulaymaniyah, Iraq' },
      { n: 2, text: 'Smart Health Tower, Madam Mitterrand Street, Sulaymaniyah, Iraq' }
    ],
    keywords: ['Artificial intelligence', 'Large language models', 'Nursing education', 'ChatGPT'],
    abstract: null,
    body: null,
    references: null
  },
  {
    id: 'corrigendum-renaming-the-problem',
    slug: 'corrigendum-renaming-the-problem',
    title:
      'Corrigendum to: “Renaming the problem: why ‘non-recommended journals’ is preferable to ‘predatory’ in academic publishing”',
    type: 'Correction',
    typeSlug: 'correction',
    section: 'Corrections',
    issueId: '4-1',
    volume: 4,
    issue: 1,
    year: 2026,
    pages: '40',
    published: '2026-04-01',
    doi: '10.58742/bmj.v4i1.225',
    ...OA,
    authors: [{ name: 'Editorial Office', aff: [1] }],
    affiliations: [{ n: 1, text: 'Barw Medical Journal, Barw Publishing Group, Sulaymaniyah, Iraq' }],
    keywords: [],
    correctsCitation:
      '“Renaming the problem: Why ‘non-recommended journals’ is preferable to ‘predatory’ in academic publishing”. Barw Medical Journal. 2025;3(5):33-41.',
    abstract: null,
    body: [
      {
        type: 'note',
        label: 'Correction notice',
        paras: [
          'Following correspondence received after publication, reference 28 of the original article cited a record that has since been deleted as a duplicate. The reference was not retracted.',
          'That reference has been replaced by the original record: Kakamad FH, Mohammed SH, Najar KA, Qadr GA, Ahmed JO, Mohammed KK, et al. Kscien’s list; a new strategy to discourage predatory journals and publishers. International Journal of Surgery Open. 2019;23:54-56.',
          'These corrections do not affect the scientific content or conclusions of the article. The original article remains unchanged, and readers are advised to consult this notice for the corrected information.'
        ]
      }
    ],
    references: null
  },

  /* ===================== Volume 3, Issue 4 (2025) ===================== */
  {
    id: 'giant-sacrococcygeal-teratoma-systematic-review',
    slug: 'giant-sacrococcygeal-teratoma-systematic-review',
    title: 'Giant Sacrococcygeal Teratoma in Infant: Systematic Review',
    type: 'Systematic Review',
    typeSlug: 'systematic-review',
    section: 'Reviews',
    issueId: '3-4',
    volume: 3,
    issue: 4,
    year: 2025,
    pages: '1–12',
    published: '2025-10-05',
    doi: '10.58742/bmj.v3i4.208',
    ...OA,
    authors: [
      { name: 'Gauri Shankar Shah', aff: [1], corresponding: true },
      { name: 'Satoshi Ieiri', aff: [2] },
      { name: 'Wirya N. Sabir', aff: [3] },
      { name: 'Bilal A. Mohammed', aff: [3] },
      { name: 'Shwan Fakhrulddin', aff: [3] }
    ],
    affiliations: [
      { n: 1, text: 'Department of Paediatrics and Adolescent Medicine, B. P. Koirala Institute of Health Sciences, Dharan, Nepal' },
      { n: 2, text: 'Department of Paediatric Surgery, Kagoshima University, Kagoshima, Japan' },
      { n: 3, text: 'Smart Health Tower, Madam Mitterrand Street, Sulaymaniyah, Iraq' }
    ],
    keywords: ['Sacrococcygeal teratoma', 'Infant', 'Coccygectomy', 'Antenatal diagnosis'],
    abstract: {
      kind: 'structured',
      parts: [
        {
          heading: 'Introduction',
          text: 'Sacrococcygeal teratoma (SCT) is a rare embryonal tumor that occurs in the sacrococcygeal region, with an incidence of about 1 in 35,000 to 40,000 live births. This study presents a systematic review of giant SCT greater than 10 cm.'
        },
        {
          heading: 'Methods',
          text: 'A systematic review of published studies regarding giant SCT in infants was conducted. The studies included met the following criteria: 1) the teratoma was situated in the sacrococcygeal region; 2) all case reports involved infants with a teratoma larger than 10 cm, and 3) the size of the teratoma was verified to exceed 10 cm through diagnostic methods.'
        },
        {
          heading: 'Results',
          text: 'The current study included 31 studies that met the inclusion criteria. The studies included patients aged 6.1 to 9.3 months, with a median age of 7.6 months, predominantly female (72.7%). Diagnoses were primarily made in the first and second trimesters (39%) or after birth (33.3%), with cesarean delivery being the most common method (66.7%). Tumors weighed between 1.5 and 5 kg, with an average diameter of 15.6 cm. Surgical resection was performed in 93.9% of cases. The most common complication was respiratory failure (30.3%), and histopathology revealed that 39.4% of tumors were immature teratomas, while 33.3% were mature teratomas. The overall survival rate was 66.7%, with 18.2% of survivors experiencing tumor recurrence.'
        },
        {
          heading: 'Conclusion',
          text: 'Routine ultrasound and MRI are essential for the antenatal diagnosis of SCT. Due to the high risk of morbidity with larger tumors, cesarean delivery is advised for tumors over 10 cm. Coccygectomy is the most effective approach to prevent recurrence, highlighting the importance of timely surgical intervention and ongoing follow-up.'
        }
      ]
    },
    body: null,
    references: null
  },
  {
    id: 'microwave-ablation-nsclc-systematic-review',
    slug: 'microwave-ablation-nsclc-systematic-review',
    title:
      'Microwave Ablation with or Without Chemotherapy in Management of Non-Small Cell Lung Cancer: A Systematic Review',
    type: 'Systematic Review',
    typeSlug: 'systematic-review',
    section: 'Reviews',
    issueId: '3-4',
    volume: 3,
    issue: 4,
    year: 2025,
    pages: '13–26',
    published: '2025-10-05',
    doi: '10.58742/bmj.v3i4.205',
    ...OA,
    authors: [
      { name: 'Fahmi H. Kakamad', aff: [1], corresponding: true },
      { name: 'Rebaz M. Ali', aff: [2] },
      { name: 'Soran H. Tahir', aff: [1] },
      { name: 'Ameer M. Salih', aff: [2] },
      { name: 'Berun A. Abdalla', aff: [2] },
      { name: 'Lana R. A. Pshtiwan', aff: [2] }
    ],
    affiliations: [
      { n: 1, text: 'College of Medicine, University of Sulaimani, Madam Mitterrand Street, Sulaymaniyah, Iraq' },
      { n: 2, text: 'Smart Health Tower, Madam Mitterrand Street, Sulaymaniyah, Iraq' }
    ],
    keywords: ['Microwave ablation', 'Non-small cell lung cancer', 'Chemotherapy', 'Minimally invasive'],
    abstract: {
      kind: 'structured',
      parts: [
        {
          heading: 'Introduction',
          text: 'Microwave ablation (MWA) has emerged as a minimally invasive treatment for patients with inoperable non-small cell lung cancer (NSCLC). However, whether it is more effective as a standalone treatment or in combination with chemotherapy warrants further investigation. This systematic review assesses the efficacy and safety of MWA as a standalone treatment and in combination with chemotherapy in managing NSCLC.'
        },
        {
          heading: 'Methods',
          text: 'Studies were included if MWA was used either as a standalone treatment or combined with chemotherapy for managing NSCLC, regardless of whether chemotherapy was administered before or after MWA.'
        },
        {
          heading: 'Results',
          text: 'The patient cohort included 928 patients. In 63.8% of the cases, MWA was used alone, and in 36.2% with chemotherapy. Complications from MWA alone were higher (59.29% vs. 32.74%). The tumor stage in 52.36% of the cases who underwent MWA alone was stage I; however, it was the IV stage in 82.44% of the cases who underwent MWA combined with chemotherapy. Patients treated with MWA alone experienced higher local progression (26% vs. 18.5%), distant recurrence (51.5% vs. 38.5%), and both local and distant recurrence (10.8% vs. 2.6%). The median overall survival was higher in the MWA alone group (24.9 to 69.6 months vs. 21.3 to 23.90 months).'
        },
        {
          heading: 'Conclusion',
          text: 'MWA combined with chemotherapy may represent a more effective option, with a slightly similar treatment response, reducing the risk of recurrence and minimizing complications.'
        }
      ]
    },
    body: null,
    references: null
  },

  /* ===================== Volume 3, Issue 3 (2025) ===================== */
  {
    id: 'varicose-veins-evla-multimodal-analgesia',
    slug: 'varicose-veins-evla-multimodal-analgesia',
    title:
      'Management of Lower Limb Varicose Veins Using Endovenous Laser Ablation, Micro-Phlebectomy, and Sclerotherapy Using Multimodal Analgesia',
    type: 'Original Article',
    typeSlug: 'original-article',
    section: 'Original Articles',
    issueId: '3-3',
    volume: 3,
    issue: 3,
    year: 2025,
    pages: '20–25',
    published: '2025-06-02',
    doi: '10.58742/bmj.v3i3.193',
    ...OA,
    authors: [
      { name: 'Fahmi H. Kakamad', aff: [1], corresponding: true },
      { name: 'Fuad E. Fuad', aff: [2] },
      { name: 'Soran H. Tahir', aff: [1] },
      { name: 'Ayoob A. Mohammed', aff: [1] },
      { name: 'Rezheen J. Rashid', aff: [3] },
      { name: 'Hiwa O. Abdullah', aff: [3] },
      { name: 'Dana H. Mohammed Saeed', aff: [3] },
      { name: 'Kanaw A. Salih', aff: [3] },
      { name: 'Nsren S. Sabr', aff: [3] },
      { name: 'Farman J. Ahmed', aff: [3] },
      { name: 'Bzhwen Y. Abdulla', aff: [3] },
      { name: 'Pavel M. Kareem', aff: [3] },
      { name: 'Marwan N. Hassan', aff: [3] },
      { name: 'Shno J. Jabbar', aff: [3] },
      { name: 'Berun A. Abdalla', aff: [3] },
      { name: 'Bander A. Abdalla', aff: [3] },
      { name: 'Amr M. Mahmood', aff: [3] }
    ],
    affiliations: [
      { n: 1, text: 'College of Medicine, University of Sulaimani, Madam Mitterrand Street, Sulaymaniyah, Iraq' },
      { n: 2, text: 'Department of Anesthesiology, Shar Hospital, Malik Mahmud Ring Road, Sulaymaniyah, Iraq' },
      { n: 3, text: 'Smart Health Tower, Madam Mitterrand Street, Sulaymaniyah, Iraq' }
    ],
    keywords: ['Varicose veins', 'Endovenous laser ablation', 'Micro-phlebectomy', 'Sclerotherapy', 'Multimodal analgesia'],
    abstract: null,
    body: null,
    references: null
  },
  {
    id: 'phrenic-nerve-block-post-tod-cough',
    slug: 'phrenic-nerve-block-post-tod-cough',
    title:
      'Phrenic Nerve Block for Management of Post-Thoracic Outlet Decompression Cough: A Case Report and Literature Review',
    type: 'Case Report',
    typeSlug: 'case-report',
    section: 'Case Reports',
    issueId: '3-3',
    volume: 3,
    issue: 3,
    year: 2025,
    pages: '26–32',
    published: '2025-06-02',
    doi: '10.58742/bmj.v3i3.198',
    ...OA,
    authors: [
      { name: 'Fahmi H. Kakamad', aff: [1], corresponding: true },
      { name: 'Soran H. Tahir', aff: [1] },
      { name: 'Nsren S. Sabr', aff: [2] },
      { name: 'Rezheen J. Rashid', aff: [2] },
      { name: 'Saywan K. Asaad', aff: [1] }
    ],
    affiliations: [
      { n: 1, text: 'College of Medicine, University of Sulaimani, Madam Mitterrand Street, Sulaymaniyah, Iraq' },
      { n: 2, text: 'Smart Health Tower, Madam Mitterrand Street, Sulaymaniyah, Iraq' }
    ],
    keywords: ['Thoracic outlet syndrome', 'Phrenic nerve block', 'Intractable cough', 'Bupivacaine'],
    abstract: {
      kind: 'structured',
      parts: [
        {
          heading: 'Introduction',
          text: 'Thoracic outlet syndrome is a group of disorders arising from compressive forces on the neurovascular bundle in that region due to different etiologies. This study aims to present a case with an intractable cough as a complication of the surgery and its management.'
        },
        {
          heading: 'Case presentation',
          text: 'A 41-year-old woman had a 15-year history of bilateral upper limb pain and numbness. The pain worsened over the last two months. Tests and imaging confirmed thoracic outlet syndrome. Physiotherapy had no effect. She underwent thoracic outlet decompression (TOD) under general anesthesia via a supraclavicular incision. Post-surgery, she developed uncontrollable cough that did not respond to medication. Two days after the operation, a bupivacaine (5%) injection near the phrenic nerve resolved the cough.'
        },
        {
          heading: 'Literature review',
          text: 'The literature review identified several cases of TOD complications, including right phrenic nerve paralysis resolving in 3–6 months, unilateral right diaphragm dysfunction, and lung herniation successfully treated with thoracoscopic reduction. These cases underscore the diverse presentations and outcomes of TOD complications, highlighting the importance of early diagnosis and tailored management strategies.'
        },
        {
          heading: 'Conclusion',
          text: 'A possible complication of surgical decompression for thoracic outlet syndrome is an intractable cough that can be relieved by the injection of local anesthesia into the area of the phrenic nerve.'
        }
      ]
    },
    body: null,
    references: null
  },

  /* ===================== Volume 3, Issue 2 (2025) ===================== */
  {
    id: 'public-private-partnerships-health-equity',
    slug: 'public-private-partnerships-health-equity',
    title: 'Public-Private Partnerships: A Pathway to Health Equity in Developing Countries',
    type: 'Editorial',
    typeSlug: 'editorial',
    section: 'Editorial',
    issueId: '3-2',
    volume: 3,
    issue: 2,
    year: 2025,
    pages: '1–3',
    published: '2025-04-10',
    doi: '10.58742/bmj.v3i2.186',
    ...OA,
    authors: [{ name: 'Dahat A. Hussein', aff: [1], corresponding: true }],
    affiliations: [{ n: 1, text: 'Smart Health Tower, Madam Mitterrand Street, Sulaymaniyah, Iraq' }],
    keywords: ['Public-private partnership', 'Health equity', 'Health systems', 'Developing countries'],
    abstract: null,
    peerReviewed: false,
    body: [
      {
        type: 'p',
        text: 'In the face of mounting healthcare challenges, developing countries grapple with resource constraints, underfunded health systems, and a growing burden of infectious and non-communicable diseases. The question is no longer whether healthcare systems can sustain themselves under these pressures — the evidence says they cannot — but how they can adapt and evolve to meet these needs. One promising approach lies in establishing and strengthening public-private partnerships (PPPs).'
      },
      {
        type: 'p',
        text: 'PPPs are collaborations in which governments and private entities work together to achieve common health goals, leveraging the strengths of both sectors. The public sector offers reach, regulatory frameworks, and an understanding of population health needs, while the private sector contributes innovation, efficiency, and financial resources. Together, they can address healthcare access, quality, and affordability gaps.'
      },
      {
        type: 'p',
        text: 'In many developing countries, healthcare access remains unequal. Rural and underserved populations often lack essential services, while urban areas face overcrowded and overburdened public hospitals. By pooling resources and expertise, PPPs can deliver sustainable solutions: building health facilities in remote areas, funding community health programmes, or providing technology and training to public hospitals.'
      },
      {
        type: 'p',
        text: 'Initiatives like the African Access Initiative have brought affordable medicines and diagnostic tools to low-income countries by fostering collaborations between governments and pharmaceutical companies. In India, PPPs have been instrumental in building state-of-the-art hospitals in rural areas; the Karnataka state government’s partnership with private hospitals expanded tertiary healthcare access to previously underserved populations. In Kenya, PPPs have focused on improving maternal and child health outcomes through community-based education programmes. In 2010 the Kurdistan Regional Government asked the RAND Corporation to support reform of the healthcare system in the Kurdistan Region of Iraq, with the goal of establishing a system that could efficiently provide high-quality services to all individuals, supported by public-private partnerships.'
      },
      { type: 'h2', text: 'The risks are real' },
      {
        type: 'p',
        text: 'Despite their promise, PPPs are not without challenges. Critics argue that these arrangements can lead to the privatisation of public health assets or create inequities in service delivery. Poorly regulated partnerships may prioritise profitability over the needs of vulnerable populations, leaving rural or low-income communities underserved. Transparency, accountability, and robust legal frameworks are essential to mitigate these risks. Governments must ensure that PPP agreements prioritise public health outcomes with clear success metrics and oversight mechanisms.'
      },
      { type: 'h2', text: 'A cornerstone, not a stopgap' },
      {
        type: 'p',
        text: 'As the global health landscape evolves, developing countries have an opportunity to harness PPPs as a tool for resilience and equity. By fostering inclusive partnerships that align public and private incentives, countries can mobilise resources, improve service delivery, and ensure sustainable healthcare financing.'
      },
      {
        type: 'p',
        text: 'The need for innovation and collaboration in healthcare has never been more urgent. Governments, private entities, and civil society must work together to create partnerships that prioritise the well-being of all citizens, particularly the most vulnerable. With the right frameworks, public-private partnerships can move beyond being a stopgap solution and become a cornerstone of sustainable health systems.'
      },
      {
        type: 'p',
        text: 'Let us embrace the potential of PPPs and work toward a future where healthcare is a right, not a privilege, for everyone, everywhere.'
      }
    ],
    declarations: [
      { term: 'Conflicts of interest', value: 'The author has no conflicts of interest to disclose.' },
      { term: 'Ethical approval', value: 'Not applicable.' },
      { term: 'Source of funding', value: 'The present study received no financial support.' },
      { term: 'Acknowledgements', value: 'None to be declared.' },
      {
        term: 'Use of AI',
        value:
          'AI was not used in the drafting of the manuscript, the production of graphical elements, or the collection and analysis of data.'
      }
    ],
    references: null
  },
  {
    id: 'desmoid-type-fibromatosis-breast-case-series',
    slug: 'desmoid-type-fibromatosis-breast-case-series',
    title: 'Desmoid-Type Fibromatosis of the Breast: A Case Series',
    type: 'Case Series',
    typeSlug: 'case-series',
    section: 'Original Articles',
    issueId: '3-2',
    volume: 3,
    issue: 2,
    year: 2025,
    pages: '4–13',
    published: '2025-04-10',
    doi: '10.58742/bmj.v3i2.187',
    ...OA,
    featured: true,
    authors: [
      { name: 'Ari M. Abdullah', aff: [1] },
      { name: 'Zuhair D. Hammood', aff: [2] },
      { name: 'Lana R. A. Pshtiwan', aff: [1] },
      { name: 'Rawa M. Ali', aff: [1] },
      { name: 'Abdulwahid M. Salih', aff: [3], corresponding: true },
      { name: 'Hadeel A. Yasseen', aff: [1] },
      { name: 'Hawkar A. Nasralla', aff: [1] },
      { name: 'Marwan N. Hassan', aff: [1] },
      { name: 'Sanaa O. Karim', aff: [1] },
      { name: 'Fahmi H. Kakamad', aff: [3] },
      { name: 'Hiwa A. Salih', aff: [1] }
    ],
    affiliations: [
      { n: 1, text: 'Smart Health Tower, Madam Mitterrand Street, Sulaymaniyah, Iraq' },
      { n: 2, text: 'Department of Surgery, College of Medicine, University of Kirkuk, Kirkuk, Iraq' },
      { n: 3, text: 'College of Medicine, University of Sulaimani, Madam Mitterrand Street, Sulaymaniyah, Iraq' }
    ],
    keywords: ['Desmoid-type fibromatosis', 'Breast', 'Wide local excision', 'Case series', 'β-catenin'],
    abstract: {
      kind: 'structured',
      parts: [
        {
          heading: 'Introduction',
          text: 'Desmoid-type fibromatosis (DTF), also called aggressive fibromatosis, is a rare, benign, locally aggressive condition. Mammary DTF originates from fibroblasts and myofibroblasts within the breast tissue, representing 0.2% of all breast tumors. This study aims to present and discuss the clinical presentation and management of seven cases of breast DTF.'
        },
        {
          heading: 'Methods',
          text: 'This single-center case series was conducted at the breast clinic of Smart Health Tower in Sulaymaniyah, Iraq. It included all patients diagnosed as breast DTF by histopathological examination, with those lacking complete data excluded. The patients were treated and managed between January 2021 and August 2024.'
        },
        {
          heading: 'Results',
          text: 'This study involved seven female patients with a mean age of 35.29 ± 14.29 years. Clinically, six of them (85.71%) presented with a non-tender palpable breast mass, while one patient (14.28%) reported breast pain. Ultrasound revealed hypoechoic lesions in all cases. The average size of the masses was 29.43 ± 17.26 mm. All patients underwent wide local excision of the breast mass. Histopathological examination confirmed the diagnosis of DTF in all cases.'
        },
        {
          heading: 'Conclusion',
          text: 'Diagnosing a desmoid tumor of the breast can be difficult, as it can mimic breast carcinoma. Wide local excision is often the preferred treatment to prevent future recurrences.'
        }
      ]
    },
    body: [
      { type: 'h2', text: 'Introduction' },
      {
        type: 'p',
        text: 'Desmoid-type fibromatosis (DTF), also known as aggressive fibromatosis, is a rare benign condition that can develop in various body parts, the most common being the extremities, abdominal wall, and intra-abdominal cavity. Mammary DTF arises from fibroblasts and myofibroblasts within the breast tissue. It accounts for 0.2% of all breast tumors. Although it does not metastasise, it is known for its local aggressiveness and high recurrence rate.'
      },
      {
        type: 'p',
        text: 'The term “desmoid” was introduced by Mueller in 1838, deriving from the Greek word “desmos”, which refers to its tendon-like consistency. However, MacFarlane first described the disease in 1832.'
      },
      {
        type: 'p',
        text: 'DTF may occur sporadically or develop following surgical trauma, the implantation of silicone breast implants, or in association with Gardner’s syndrome. While most cases of breast fibromatosis are reported in females, it can also occur in males. It commonly affects individuals between 15 and 60 years of age, with the highest incidence occurring in the third and fourth decades of life.'
      },
      {
        type: 'p',
        text: 'Unpredictable and invasive growth patterns characterise DTF. The tumor often proliferates during the early stages and may also accelerate due to pregnancy or hormonal changes. After this initial growth phase, many patients experience an extended period where the tumor remains stable.'
      },
      {
        type: 'p',
        text: 'Due to their rarity, desmoid tumors present a diagnostic and therapeutic challenge, as they often initially resemble breast carcinoma and have a high tendency for recurrence. This study aims to describe and discuss the presentation and management of seven cases of breast DTF.'
      },

      { type: 'h2', text: 'Methods' },
      { type: 'h3', text: 'Study design and setting' },
      {
        type: 'p',
        text: 'This single-center case series was conducted at the breast clinic of Smart Health Tower (Sulaymaniyah, Iraq). The patients were treated and managed between January 2021 and August 2024.'
      },
      { type: 'h3', text: 'Participants' },
      {
        type: 'p',
        text: 'The study included all patients with confirmed breast DTF based on histopathological examination, while those with incomplete data were excluded.'
      },
      { type: 'h3', text: 'Data collection' },
      {
        type: 'p',
        text: 'Data were collected from the hospital’s registry, including demographic details, clinical presentation, physical examination, medical history, breast ultrasound and mammography findings, core needle biopsy (CNB) and fine needle aspiration cytology (FNAC) results, histopathological examination (HPE), tumor size, magnetic resonance imaging (MRI) and computed tomography (CT) scan findings, types of surgeries performed, postoperative complications, follow-up duration, and recurrence.'
      },
      { type: 'h3', text: 'Intervention' },
      {
        type: 'p',
        text: 'All patients underwent surgery under general anesthesia in the supine position following skin preparation and disinfection. The procedures involved elliptical, radial, and semicircular incisions over the breast where the mass was suspected. After the skin was incised, a wide local excision (WLE) of the mass was performed. In one case, the mass extended into the chest wall muscles and involved two ribs, which were also excised. The long thoracic and thoracodorsal nerves were preserved in all cases. Lymph nodes from levels I, II, and III were removed. Hemostasis was achieved, a Redivac drain was inserted for each patient, and a chest tube drain was placed for one patient. The surgical site was then closed in layers.'
      },
      { type: 'h3', text: 'Data analysis' },
      {
        type: 'p',
        text: 'The data were collected using an Excel spreadsheet (Microsoft Excel 2021). They were analysed with Statistical Package for the Social Sciences (SPSS) software version 27.0 and presented as mean, range, frequencies, and percentages.'
      },

      { type: 'h2', text: 'Results' },
      {
        type: 'p',
        text: 'This study included seven female patients with an average age of 35.29 ± 14.29 years, ranging from 18 to 61 years. All of the patients were unemployed, and five of them were married (71.43%). Five patients’ medical histories were unremarkable (71.43%), while two patients (28.57%) had hypothyroidism. Three patients (42.86%) had previously undergone different types of breast surgeries. None of the patients had a family history of breast cancer.'
      },
      {
        type: 'p',
        text: 'Among the clinical presentations, six patients (85.71%) had a non-tender palpable breast mass, while one patient (14.28%) experienced breast pain. Ultrasound showed hypoechoic lesions in all patients, with BI-RADS 4 or 5 in four patients (57.14%). The average mass size was 29.43 ± 17.26 mm, ranging from 15 mm to 70 mm. In three cases, MRI was used, revealing either heterogeneous or homogeneous masses. In one case, a CT scan detected a mass in the chest wall with muscle invasion. A CNB was performed in five patients (71.43%), and FNAC of the axillary lymph node, which indicated benign lymphoid tissue, was performed in one patient.'
      },
      {
        type: 'p',
        text: 'Mammography was performed in only one case, showing scattered fibro-glandular density and benign calcification. All patients underwent WLE of the breast mass. In one case, surgery required rib excision due to chest wall invasion in a recurrent desmoid tumor. HPE in all cases, along with immunohistochemistry in five cases, confirmed the diagnosis of DTF, with no evidence of lymph node metastasis. The mean follow-up period was 1.51 ± 0.98 years, ranging from 0.7 to 3 years, with no reported recurrences.'
      },
      {
        type: 'figure',
        label: 'Figure 1',
        caption:
          'Histopathological appearance of desmoid-type fibromatosis: spindle cells with variable collagen fiber deposition, with nuclear β-catenin expression on immunohistochemistry.',
        placeholder: 'Figure image supplied by the article record'
      },
      {
        type: 'table',
        label: 'Table 1',
        caption: 'Demographic, radiological, operative and follow-up data for the seven patients.',
        head: [
          'Case',
          'Age / sex',
          'Medical history',
          'Presentation',
          'Mass size (US), BI-RADS',
          'HPE of CNB',
          'Operation',
          'Follow-up',
          'Recurrence'
        ],
        rows: [
          [
            '1st',
            '45 / F',
            'Hypothyroidism',
            'Rt breast mass',
            '16 × 26 mm, U2',
            'Fibromatosis',
            'Rt breast mass WLE with removal of two ribs, clear margins, after recurrence at two years',
            '2.9 yr',
            'No'
          ],
          [
            '2nd',
            '61 / F',
            'DM, HTN, IHD',
            'Rt breast mass',
            '15 × 9 mm, U5 A3',
            'Fibromatosis',
            'Rt breast mass WLE',
            '3 yr',
            'No'
          ],
          [
            '3rd',
            '37 / F',
            'Negative',
            'Rt breast pain',
            '42 × 12 mm, U3',
            'Spindle cell neoplasm',
            'Rt breast mass WLE',
            '1 yr',
            'No'
          ],
          [
            '4th',
            '34 / F',
            'Negative',
            'Lt breast mass',
            '70 × 40 mm, U4',
            'Low-grade spindle cell neoplasm, recurrent DTF',
            'Lt breast mass WLE after recurrence at two years',
            '1 yr',
            'No'
          ],
          ['5th', '29 / F', 'Negative', 'Lt breast mass', '20 × 10 mm, U3', 'N/A', 'Lt breast mass WLE', '1 yr', 'No'],
          ['6th', '24 / F', 'Negative', 'Rt breast mass', '50 × 20 mm, U4a', 'N/A', 'Rt breast mass WLE', '1 yr', 'No'],
          [
            '7th',
            '18 / F',
            'Hypothyroidism',
            'Rt breast mass',
            '70 × 40 mm, U4a',
            'Low-grade spindle cell neoplasm',
            'Rt breast mass WLE',
            '7 mo',
            'No'
          ]
        ],
        note:
          'US: ultrasound; BI-RADS: Breast Imaging Reporting and Data System; HPE: histopathological examination; CNB: core needle biopsy; WLE: wide local excision; DM: diabetes mellitus; HTN: hypertension; IHD: ischaemic heart disease; Rt: right; Lt: left.'
      },

      { type: 'h2', text: 'Discussion' },
      {
        type: 'p',
        text: 'DTF is an intermediate soft tissue tumor marked by clonal fibroblastic proliferation originating in the deep soft tissues. It tends to infiltrate surrounding tissues and has a high local recurrence rate but cannot metastasise. Tumors can originate primarily from breast tissue or secondarily from the pectoralis major muscle. The condition typically affects individuals aged 15 to 60 years, with the highest prevalence in the third and fourth decades, and is approximately twice as common in women as in men. In this study the average age was 35.29 ± 14.29 years and all patients were female.'
      },
      {
        type: 'p',
        text: 'The exact cause of DTF remains unclear. Associations with Gardner syndrome, prior trauma, and surgery have been documented. While silicone implants are mentioned in the literature as a potential cause, intraoperative trauma is considered more likely to be the primary factor.'
      },
      {
        type: 'p',
        text: 'Clinically, DTF of the breast presents with a wide range of manifestations. It is commonly described as a suspicious, mobile, firm, and painless nodule, although skin and nipple retraction have also been reported. In the current study, 85.71% of patients exhibited a painless breast mass, while one patient reported breast pain instead.'
      },
      {
        type: 'p',
        text: 'Relying solely on imaging is often inadequate, and DTF is frequently misclassified as BI-RADS 4 or 5. On ultrasound, desmoid tumors typically appear as hypoechogenic, ill-defined masses. Mammographically they present as spiculated masses and, rarely, may show calcified deposits. MRI is the most effective technique for assessing tumor extent, particularly when the chest wall is involved, where desmoid tumors may appear hypointense or isointense on T1-weighted images and hyperintense on T2-weighted images.'
      },
      {
        type: 'p',
        text: 'A definitive diagnosis is only possible through histopathological examination. Macroscopically the tumor appears as a greyish-white, firm, irregular nodular mass; microscopically it is characterised by spindle cells with varying amounts of collagen fiber deposition. Desmoid tumors must be distinguished from scar tissue, fibrosarcoma, and fibromatosis-like metaplastic spindle cell tumors.'
      },
      {
        type: 'p',
        text: 'Immunohistochemical analysis can aid diagnosis. β-catenin is a key marker, showing nuclear expression in sporadic and familial cases in up to 80% of patients. Mutations in the β-catenin gene (CTNNB1) are found in most cases of sporadic DTF, leading to accumulation of this oncoprotein in the nucleus and activation of the Wnt signalling pathway. Nuclear β-catenin staining is not specific to breast desmoid fibromatosis: it is also observed in spindle cell carcinomas, in 23% of metaplastic breast carcinomas, and in up to 93% of benign phyllodes tumors.'
      },
      {
        type: 'p',
        text: 'Treatment remains controversial given the low incidence of the disease. Surgery, radiotherapy, chemotherapy, and hormonal therapy may all be employed, with radical surgical excision generally considered the treatment of choice. Complete excision may be avoided in carefully selected patients when surgery would result in poor functional or cosmetic outcomes, such as superficial or subareolar lesions requiring removal of the nipple-areolar complex. Mastectomy may be recommended for multiple recurrences, large tumors, or difficulty obtaining a histological diagnosis. This study chose comprehensive WLE as a preventive measure against future recurrence.'
      },
      {
        type: 'p',
        text: 'Breast DTF recurrence is common, with a prevalence of 18–29% over three to six years, and there is a risk of involvement of thoracic muscles and ribs. For unresectable tumors or those requiring extensive procedures such as major chest wall resection, radiotherapy may be considered. In this study no recurrences were observed during a mean follow-up of 1.51 ± 0.98 years — a limitation, as this may not be long enough to identify potential recurrences.'
      },

      { type: 'h2', text: 'Conclusion' },
      {
        type: 'p',
        text: 'Diagnosing a desmoid tumor of the breast can be difficult, as it can mimic breast carcinoma. Wide local excision is often the preferred treatment to prevent future recurrences.'
      }
    ],
    declarations: [
      { term: 'Conflicts of interest', value: 'The authors have no conflicts of interest to disclose.' },
      {
        term: 'Ethical approval',
        value:
          'The study’s ethical approval was obtained from the scientific committee of the Kscien Organization for Scientific Research.'
      },
      { term: 'Patient consent', value: 'Verbal informed consent was obtained from patients for publication.' },
      { term: 'Source of funding', value: 'Smart Health Tower.' },
      {
        term: 'Role of funder',
        value:
          'The funder remained independent, refraining from involvement in data collection, analysis, or result formulation, ensuring unbiased research free from external influence.'
      },
      { term: 'Acknowledgements', value: 'None to be declared.' },
      {
        term: 'Use of AI',
        value:
          'AI was not used in the drafting of the manuscript, the production of graphical elements, or the collection and analysis of data.'
      },
      { term: 'Data availability', value: 'Not applicable.' }
    ],
    references: null
  },

  /* ===================== Volume 3, Issue 1 (2025) ===================== */
  {
    id: 'edoxaban-cancer-associated-vte-meta-analysis',
    slug: 'edoxaban-cancer-associated-vte-meta-analysis',
    title: 'Edoxaban and Cancer-Associated Venous Thromboembolism: A Meta-analysis of Clinical Trials',
    type: 'Meta-Analysis',
    typeSlug: 'meta-analysis',
    section: 'Original Articles',
    issueId: '3-1',
    volume: 3,
    issue: 1,
    year: 2025,
    pages: '1–15',
    published: '2025-01-20',
    doi: '10.58742/bmj.v3i1.176',
    ...OA,
    authors: [
      { name: 'Fahmi H. Kakamad', aff: [1], corresponding: true },
      { name: 'Sami S. Omar', aff: [2] },
      { name: 'Farman J. Ahmed', aff: [2] },
      { name: 'Dana H. Mohammed Saeed', aff: [2] },
      { name: 'Rebaz M. Ali', aff: [2] },
      { name: 'Marwan N. Hassan', aff: [2] }
    ],
    affiliations: [
      { n: 1, text: 'College of Medicine, University of Sulaimani, Madam Mitterrand Street, Sulaymaniyah, Iraq' },
      { n: 2, text: 'Smart Health Tower, Madam Mitterrand Street, Sulaymaniyah, Iraq' }
    ],
    keywords: ['Edoxaban', 'Venous thromboembolism', 'Cancer-associated thrombosis', 'Direct oral anticoagulants', 'Meta-analysis'],
    abstract: {
      kind: 'structured',
      parts: [
        {
          heading: 'Introduction',
          text: 'Cancer patients face a venous thromboembolism (VTE) risk that is up to 50 times higher compared to individuals without cancer. In 2010, direct oral anticoagulants (DOACs) such as apixaban, rivaroxaban, and edoxaban were introduced, consequently becoming the controversial oral anticoagulants for VTE therapy. This study is a meta-analysis of randomized clinical trials (RCTs) evaluating the use of edoxaban for treating VTE in cancer patients over different treatment durations.'
        },
        {
          heading: 'Methods',
          text: 'Using Google Scholar, a systematic search for RCTs on edoxaban for cancer-associated VTE was performed. The data extracted covered patient numbers, age, gender, BMI, cancer type, edoxaban dosage, treatment duration, comorbidities, major bleeding, recurrent VTE incidence, and deaths. Statistical significance was set at 0.05.'
        },
        {
          heading: 'Results',
          text: 'Out of 52 studies, nine with 3,190 cases met the inclusion criteria. The mean age was 66.68 years, with 1,604 females (50.28%). Major bleeding occurred in 192 patients (7.66%) in the 6- or 12-month group and 57 (8.35%) in the 3-month group (p = 0.573). Recurrent VTE was observed in 145 patients (5.78%) in the 6- or 12-month group and 95 (13.91%) in the 3-month group (p < 0.001). Deaths from any cause totalled 548 (21.86%) in the 6- or 12-month group and 165 (24.16%) in the 3-month group (p = 0.110).'
        },
        {
          heading: 'Conclusion',
          text: 'Cancer patients receiving edoxaban for six or 12 months experience a lower recurrence rate of VTE compared to those on a 3-month treatment. The incidence of major bleeding appears to be similar between the two treatment durations.'
        }
      ]
    },
    body: [
      { type: 'h2', text: 'Introduction' },
      {
        type: 'p',
        text: 'Venous thromboembolism (VTE), which includes deep vein thrombosis (DVT) and pulmonary embolism (PE), frequently occurs in cancer patients. Those with VTE who have cancer are at a higher risk of experiencing recurrent thromboembolism. Patients with cancer face a risk of VTE that is up to 50 times greater compared to those without cancer, and the annual incidence of VTE in cancer patients varies between 3% and 15%.'
      },
      {
        type: 'p',
        text: 'Risk factors for developing cancer-associated thrombosis extend beyond large pelvic masses that compress the iliac veins. They also include comorbidities, immobilisation, chemotherapy, targeted therapies such as bevacizumab, surgeries like lymphadenectomy, and the presence of intravenous catheters. These factors can contribute to a prothrombotic or hypercoagulable state.'
      },
      {
        type: 'p',
        text: 'Low-molecular-weight heparin (LMWH), unfractionated heparin, and vitamin K antagonists have all been used in the treatment of cancer-associated thrombosis, with major guidelines recommending LMWH. Nonetheless, the effectiveness of LMWH beyond six months is not well established, and its use can be challenging due to the need for daily subcutaneous injections. Direct oral anticoagulants have minimal interactions with food or other medications, enabling fixed dosing without regular coagulation monitoring.'
      },
      {
        type: 'p',
        text: 'The optimal duration of anticoagulation therapy is determined by weighing the risk of recurrent VTE if treatment is discontinued against the risk of bleeding if it is continued. Patient preference, life expectancy, and cost should also be considered. This study is a meta-analysis of RCTs assessing the use of edoxaban for VTE in cancer patients across various treatment durations.'
      },

      { type: 'h2', text: 'Methods' },
      { type: 'h3', text: 'Study design' },
      {
        type: 'p',
        text: 'This meta-analysis was conducted strictly following the guidelines set by the Preferred Reporting Items for Systematic Reviews and Meta-Analyses (PRISMA).'
      },
      { type: 'h3', text: 'Data sources and search strategy' },
      {
        type: 'p',
        text: 'A search was conducted using Google Scholar to identify all published randomised studies on edoxaban treatment for cancer-associated VTE, using the keywords (Edoxaban OR Lixiana OR cancer OR tumor OR malignancy OR malignant OR cancerous OR tumorous AND thromboembolism OR embolism OR thrombosis).'
      },
      { type: 'h3', text: 'Eligibility criteria' },
      {
        type: 'p',
        text: 'Only RCTs were included. Studies were excluded if they were non-English, abstracts only, or did not meet the inclusion criteria. All references included in this study were assessed for eligibility.'
      },
      { type: 'h3', text: 'Statistical analyses' },
      {
        type: 'p',
        text: 'The data were first used in a qualitative synthesis and then quantitatively re-analysed using the chi-square test and Fisher’s exact test with SPSS version 27.0. The level of statistical significance was set at 0.05.'
      },

      { type: 'h2', text: 'Results' },
      {
        type: 'p',
        text: 'A total of 52 studies were found in the search. Sixteen were directly excluded due to duplication, non-English language, or being pre-prints. The remaining 36 studies were screened by title and abstract, with none removed at that stage. All 36 underwent full-text screening, where 27 were excluded for various reasons. Nine studies comprising 3,190 cases met the inclusion criteria.'
      },
      {
        type: 'p',
        text: 'The mean age of the patients was 66.68 ± 10.70 years, with a predominance of females, accounting for 1,604 (50.28%) of the total population. Among the comorbidities, hypertension was the most common, affecting 535 patients (16.77%), followed by diabetes in 208 patients (6.52%). A history of major bleeding or recurrent VTE was reported in 210 patients (6.58%). Gastrointestinal tract cancer was the most frequently reported cancer type, affecting 273 patients (8.56%).'
      },
      {
        type: 'table',
        label: 'Table 1',
        caption: 'Baseline characteristics of the pooled population (n = 3,190).',
        head: ['Variable', 'Frequency / percentage'],
        rows: [
          ['Number of patients', '3,190 (100%)'],
          ['Age (mean of means) ± SD', '66.68 ± 10.70'],
          ['BMI (mean of means) ± SD', '22.73 ± 3.67'],
          ['Female', '1,604 (50.28%)'],
          ['Male', '1,109 (34.77%)'],
          ['Sex not reported', '477 (14.95%)'],
          ['Hypertension', '535 (16.77%)'],
          ['Diabetes mellitus', '208 (6.52%)'],
          ['History of VTE', '164 (5.14%)'],
          ['History of major bleeding', '46 (1.44%)'],
          ['Gastrointestinal tract cancer', '273 (8.56%)'],
          ['Edoxaban 60 mg', '1,812 (56.80%)'],
          ['Edoxaban 30 mg', '1,377 (43.17%)']
        ],
        note: 'SD: standard deviation; BMI: body mass index; VTE: venous thromboembolism.'
      },
      {
        type: 'p',
        text: 'Regarding dosage, the standard dose of 60 mg/day was administered to 1,812 patients (56.80%), while a reduced dose of 30 mg/day was given to 1,377 patients (43.17%). The studies used three different treatment durations: three, six, or 12 months. A total of 2,507 patients (78.59%) received edoxaban for either six or 12 months, and 683 patients (21.41%) received edoxaban for three months.'
      },
      {
        type: 'table',
        label: 'Table 2',
        caption: 'Outcomes by treatment duration.',
        head: ['Outcome', '6 or 12-month treatment', '3-month treatment', 'p-value'],
        rows: [
          ['Major bleeding', '192 (7.66%)', '57 (8.35%)', '0.573'],
          ['Recurrent VTE', '145 (5.78%)', '95 (13.90%)', '<0.001'],
          ['Death from any cause', '548 (21.86%)', '165 (24.16%)', '0.110']
        ],
        note: 'VTE: venous thromboembolism.'
      },

      { type: 'h2', text: 'Discussion' },
      {
        type: 'p',
        text: 'The high incidence and recurrence of VTE in cancer patients is well documented. The pathogenesis of cancer-associated coagulopathy is complex: tumor cells can trigger blood coagulation through the production of procoagulant factors, fibrinolytic activities, and pro-aggregating effects. The hemostatic side effects of oncological treatments — cytotoxic drugs, hormone therapy, anti-angiogenic therapy, radiotherapy, and surgery — also contribute.'
      },
      {
        type: 'p',
        text: 'LMWH has been the preferred anticoagulant for cancer-associated thrombosis following evidence from major RCTs demonstrating superiority over vitamin K antagonists. More recently, several large RCTs have compared DOACs and LMWH, demonstrating that DOACs are non-inferior for treating VTE in patients with cancer-associated thrombosis. Trials including Hokusai VTE Cancer, Caravaggio, and SELECT-D indicate VTE recurrence rates with DOACs of 4% to 8% and major bleeding rates of 3% to 7%. In line with those studies, the present review found an overall recurrence rate of 7.52% and major bleeding of 7.80%.'
      },
      {
        type: 'p',
        text: 'The ONCO DVT study demonstrated the potential benefits of extended anticoagulation with edoxaban for patients with cancer-associated isolated distal DVT, particularly in reducing thrombotic risk. However, concerns have been raised about increased bleeding risk with prolonged anticoagulation, so individual risk assessment and tailored treatment strategies remain crucial.'
      },

      { type: 'h2', text: 'Conclusion' },
      {
        type: 'p',
        text: 'Cancer patients receiving edoxaban for six or 12 months experience a lower recurrence rate of VTE compared to those on a three-month treatment. The incidence of major bleeding appears to be similar between the two treatment durations.'
      }
    ],
    declarations: [
      { term: 'Conflicts of interest', value: 'The authors have no conflicts of interest to disclose.' },
      { term: 'Ethical approval', value: 'Not applicable, as systematic reviews do not require ethical approval.' },
      { term: 'Patient consent', value: 'Not applicable.' },
      { term: 'Funding', value: 'The present study received no financial support.' },
      { term: 'Acknowledgements', value: 'None to be declared.' },
      {
        term: 'Use of AI',
        value:
          'AI was not used in the drafting of the manuscript, the production of graphical elements, or the collection and analysis of data.'
      },
      { term: 'Data availability', value: 'Not applicable.' }
    ],
    references: null
  },

  /* ===================== Volume 2 (2024) ===================== */
  {
    id: 'predatory-publishing-lists-review',
    slug: 'predatory-publishing-lists-review',
    title: 'Predatory Publishing Lists: A Review on the Ongoing Battle Against Fraudulent Actions',
    type: 'Review Article',
    typeSlug: 'review-article',
    section: 'Reviews',
    issueId: '2-4',
    volume: 2,
    issue: 4,
    year: 2024,
    pages: '1–11',
    published: '2024-10-15',
    doi: '10.58742/bmj.v2i4.152',
    ...OA,
    authors: [
      { name: 'Hiwa O. Abdullah', aff: [1], corresponding: true },
      { name: 'Berun A. Abdalla', aff: [1] },
      { name: 'Fahmi H. Kakamad', aff: [2] },
      { name: 'Jaafar O. Ahmed', aff: [1] },
      { name: 'Hiwa O. Baba', aff: [1] }
    ],
    affiliations: [
      { n: 1, text: 'Smart Health Tower, Madam Mitterrand Street, Sulaymaniyah, Iraq' },
      { n: 2, text: 'College of Medicine, University of Sulaimani, Madam Mitterrand Street, Sulaymaniyah, Iraq' }
    ],
    keywords: ['Predatory journals', 'Non-recommended journals', 'Open access publishing', 'Research integrity'],
    abstract: {
      kind: 'plain',
      parts: [
        {
          text: 'The rapid growth of open access publishing has significantly improved the accessibility and dissemination of scientific knowledge. However, this expansion has also contributed to the emergence of journals and publishers that exploit researchers by offering rapid publication without maintaining proper peer-review standards. Such practices threaten the credibility of scholarly communication and may lead to the dissemination of low-quality or unreliable research. In response to this challenge, several initiatives have developed lists and monitoring systems to help researchers identify potentially non-recommended journals.'
        }
      ]
    },
    body: [
      { type: 'h2', text: 'Terminology' },
      {
        type: 'p',
        text: 'At the 2025 EASE conference, Kakamad et al. introduced and supported the term “non-recommended journals” as an alternative to the widely used but controversial term “predatory journals”. The authors argued that while “predatory” suggests malicious intent and deliberate academic misconduct, the term often provokes legal challenges and emotional backlash. “Non-recommended” is a neutral, cautious descriptor that avoids passing moral judgment while still guiding researchers away from journals that exhibit low editorial standards, questionable practices, or a lack of rigorous peer review. By doing so, the term encourages wider institutional and individual participation in curbing the spread of poor-quality publishing without the threat of litigation or reputational damage.'
      }
    ],
    references: [
      'Stojanovski J, Marušić A. Does small equal predatory? Analysis of publication charges and transparency of editorial policies in Croatian open access journals. Biochemia Medica. 2017;27(2):292-9. doi:10.11613/bm.2017.032',
      'Kakamad FH, Abdalla BA, Abdullah HO, Omar SS, Mohammed SH, Ahmed SM, et al. Lists of predatory journals and publishers: a review for future refinement. European Science Editing. 2024;50:e118119. doi:10.3897/ese.2024.e118119',
      'Grudniewicz A, Moher D, Cobey KD, Bryson GL, Cukier S, Allen K, et al. Predatory journals: no definition, no defence. Nature. 2019;576:210–2. doi:10.1038/d41586-019-03759-y',
      'Balehegn M. Increased publication in predatory journals by developing countries’ institutions: what it entails? And what can be done? International Information & Library Review. 2017;49(2):97–100. doi:10.1080/10572317.2016.1278188',
      'Eriksson S, Helgesson G. Time to stop talking about ‘predatory journals’. Learned Publishing. 2018;31(2):181–183.',
      'Kakamad FH, Mohammed SH, Najar KA, Qadr GA, Ahmed JO, Mohammed KK, et al. Kscien’s list; a new strategy to discourage predatory journals and publishers. International Journal of Surgery Open. 2019;23:54-56. doi:10.1016/j.ijso.2019.11.001'
    ]
  },
  {
    id: 'global-framework-for-scientific-events',
    slug: 'global-framework-for-scientific-events',
    title: 'Global Framework for Scientific Event: A 32-Country and 118-Expert Collaborative Effort',
    type: 'Original Article',
    typeSlug: 'original-article',
    section: 'Original Articles',
    issueId: '2-3',
    volume: 2,
    issue: 3,
    year: 2024,
    pages: '29–39',
    published: '2024-07-18',
    doi: '10.58742/bmj.v2i3.118',
    ...OA,
    authors: [
      { name: 'Fahmi H. Kakamad', aff: [1], corresponding: true },
      { name: 'Fattah H. Fattah', aff: [1] },
      { name: 'Abdulwahid M. Salih', aff: [1] },
      { name: 'Berun A. Abdalla', aff: [2] },
      { name: 'Shvan H. Mohammed', aff: [3] },
      { name: 'Walid R. Rashed', aff: [4] },
      { name: 'Ayman M. Mustafa', aff: [2] },
      { name: 'Hiwa O. Abdullah', aff: [2] },
      { name: 'Rawezh Q. Salih', aff: [2] },
      { name: 'Marwan N. Hassan', aff: [2] }
    ],
    affiliations: [
      { n: 1, text: 'College of Medicine, University of Sulaimani, Madam Mitterrand Street, Sulaymaniyah, Iraq' },
      { n: 2, text: 'Smart Health Tower, Madam Mitterrand Street, Sulaymaniyah, Iraq' },
      { n: 3, text: 'Kscien Organization for Scientific Research, Sulaymaniyah, Iraq' },
      { n: 4, text: 'International collaborating institutions — see the article of record for the full list' }
    ],
    keywords: ['Scientific events', 'Conference', 'Terminology', 'Consensus', 'Research communication'],
    abstract: {
      kind: 'plain',
      parts: [
        {
          text: 'Scientific events significantly impact academic research by fostering knowledge dissemination. This study surveyed 118 scholars from 32 different countries to validate definitions for distinct types of scientific event. Responses were collected and analysed using SPSS version 27.0; descriptive statistics including frequency distributions and percentages were calculated to summarise the level of agreement with each statement. The definitions for the ten distinct types of events exhibited robust validity, achieving a validity index exceeding 0.78. The study categorised events into 11 different types, beginning with the conference (congress), defined as a scholarly gathering where researchers present unpublished work.'
        }
      ]
    },
    body: null,
    references: null
  },
  {
    id: 'covid-19-ocular-manifestation-cross-sectional',
    slug: 'covid-19-ocular-manifestation-cross-sectional',
    title: 'COVID-19 Ocular Manifestation: A Cross-Sectional Study',
    type: 'Original Article',
    typeSlug: 'original-article',
    section: 'Original Articles',
    issueId: '2-1',
    volume: 2,
    issue: 1,
    year: 2024,
    pages: '1–8',
    published: '2024-02-15',
    doi: '10.58742/bmj.v2i1.75',
    ...OA,
    authors: [
      { name: 'Hussein Ali Ramadhan', aff: [1], corresponding: true },
      { name: 'Abdullah A. Qadir', aff: [1] },
      { name: 'Roza E. Mirdan', aff: [1] },
      { name: 'Harem K. Ahmed', aff: [2] },
      { name: 'Imad J. Habibullah', aff: [2] },
      { name: 'Karukh K. Mohammed', aff: [2] }
    ],
    affiliations: [
      { n: 1, text: 'Department of Ophthalmology, Shar Hospital, Sulaymaniyah, Iraq' },
      { n: 2, text: 'Smart Health Tower, Madam Mitterrand Street, Sulaymaniyah, Iraq' }
    ],
    keywords: ['COVID-19', 'SARS-CoV-2', 'Conjunctivitis', 'Ocular manifestations'],
    abstract: null,
    body: null,
    references: null
  },

  /* ===================== Volume 1 (2023) ===================== */
  {
    id: 'barw-medical-journal-why',
    slug: 'barw-medical-journal-why',
    title: 'Barw Medical Journal, why?!',
    type: 'Editorial',
    typeSlug: 'editorial',
    section: 'Editorial',
    issueId: '1-1',
    volume: 1,
    issue: 1,
    year: 2023,
    pages: '1–2',
    published: '2023-01-16',
    doi: '10.58742/bmj.v1i1.10',
    ...OA,
    peerReviewed: false,
    authors: [{ name: 'Eid M. Thyo', aff: [1], corresponding: true }],
    affiliations: [
      {
        n: 1,
        text: 'Department of Nutrition and Dietetics, Science and Tech International Myanmar University, Yangon, Myanmar'
      }
    ],
    keywords: ['Scientific publishing', 'Developing countries', 'Open access', 'Editorial'],
    abstract: null,
    body: [
      {
        type: 'p',
        text: 'In low and middle-income (developing) countries, there is a huge shortage of scientific output in spite of the highest burden of disease. Research affiliated with developing countries forms a small fraction of the literature. This may be due to a lack of resources on one hand, and little attention paid to written communication from these countries on the other.'
      },
      {
        type: 'p',
        text: 'Hydatid disease and pilonidal sinus are two of the most obvious examples of conditions that have almost vanished in western countries and continue to be prevalent and to evolve in low-income populations. When a disease persists over time, it is widely accepted that its trend changes — from epidemiology to diagnosis and management — so it needs continuous assessment and study.'
      },
      {
        type: 'p',
        text: 'Richard Smith, a former editor of the British Medical Journal, once stated that editors of high-ranking journals, mostly affiliated with developed countries, decline articles from developing countries because of the limited interest of their readers and the low volume of submissions from these countries.'
      },
      {
        type: 'p',
        text: 'Barw Medical Journal is a modern attempt to support and guide researchers and research institutes from low and middle-income countries to participate in the evolution of current scientific communication, and to fill the publishing gap found in the literature between developing and developed countries. The editors of Barw Medical Journal will do their best to alter the current reputation of developing countries from the scientific perspective to the highest possible standard.'
      }
    ],
    declarations: [
      { term: 'Conflicts of interest', value: 'The author has no conflicts of interest to disclose.' },
      { term: 'Ethical approval', value: 'Not applicable.' },
      { term: 'Patient consent', value: 'Not applicable.' },
      { term: 'Funding sources', value: 'Not applicable.' },
      { term: 'Acknowledgements', value: 'None to be declared.' },
      { term: 'Authors’ contributions', value: 'The manuscript has a single author.' }
    ],
    references: null
  },
  {
    id: 'kscien-list-second-version',
    slug: 'kscien-list-second-version',
    title: 'Kscien’s List; A New Strategy to Discourage Predatory Journals and Publishers (Second Version)',
    type: 'Original Article',
    typeSlug: 'original-article',
    section: 'Original Articles',
    issueId: '1-1',
    volume: 1,
    issue: 1,
    year: 2023,
    pages: '3–12',
    published: '2023-01-16',
    doi: '10.58742/bmj.v1i1.14',
    ...OA,
    authors: [
      { name: 'Aso S. Muhialdeen', aff: [1], corresponding: true },
      { name: 'Jaafar Omer Ahmed', aff: [1] },
      { name: 'Hiwa O. Baba', aff: [1] },
      { name: 'Ismael Y. Abdullah', aff: [1] },
      { name: 'Hemn Ali Hassan', aff: [1] },
      { name: 'Kayhan A. Najar', aff: [2] }
    ],
    affiliations: [
      { n: 1, text: 'Smart Health Tower, Madam Mitterrand Street, Sulaymaniyah, Iraq' },
      { n: 2, text: 'Kscien Organization for Scientific Research, Sulaymaniyah, Iraq' }
    ],
    keywords: ['Kscien list', 'Predatory publishing', 'Research integrity', 'Journal evaluation'],
    abstract: null,
    body: null,
    references: null
  },

  /* ===================== Early View (not yet in an issue) ===================== */
  {
    id: 'trochlear-osteonecrosis-adolescent-case-report',
    slug: 'trochlear-osteonecrosis-adolescent-case-report',
    title: 'Asymptomatic Osteonecrosis of the Trochlea in an Adolescent: A Case Report',
    type: 'Case Report',
    typeSlug: 'case-report',
    section: 'Case Reports',
    issueId: null,
    status: 'early-view',
    volume: null,
    issue: null,
    year: 2026,
    pages: null,
    published: '2026-08-04',
    accepted: '2026-07-22',
    doi: '10.58742/bmj.v4i2.251',
    ...OA,
    authors: [
      { name: 'Abdullah K. Ghafour', aff: [1], corresponding: true },
      { name: 'Soran S. Raoof', aff: [1] },
      { name: 'Soran H. Tahir', aff: [2] },
      { name: 'Rezheen J. Rashid', aff: [1] },
      { name: 'Dyari Q. Hamad', aff: [1] },
      { name: 'Pshdar H. Ahmed', aff: [1] }
    ],
    affiliations: [
      { n: 1, text: 'Smart Health Tower, Madam Mitterrand Street, Sulaymaniyah, Iraq' },
      { n: 2, text: 'College of Medicine, University of Sulaimani, Madam Mitterrand Street, Sulaymaniyah, Iraq' }
    ],
    keywords: ['Osteonecrosis', 'Trochlea', 'Hegemann disease', 'Adolescent', 'Elbow'],
    abstract: {
      kind: 'structured',
      parts: [
        {
          heading: 'Introduction',
          text: 'Osteonecrosis, also known as avascular necrosis, aseptic necrosis, or ischemic necrosis, results from a temporary or permanent halt in blood flow to a portion of bone. This lack of blood supply can eventually cause the affected bone to collapse. Osteonecrosis around the elbow is not frequently observed; its occurrence in the trochlea, known as Hegemann’s disease, is even rarer. Incidence rates of trochlear osteonecrosis have been reported to vary from 0.27% to less than 0.001% across different studies.'
        },
        {
          heading: 'Case presentation',
          text: 'A 14-year-old male presented with severe right shoulder pain and swelling, along with mild right lateral-sided elbow pain due to a fall to the ground. The radiograph of the right shoulder revealed a proximal humeral metaphyseal greenstick fracture. Additionally, the radiograph of the right elbow incidentally revealed osteonecrosis of the distal humeral trochlea. The affected shoulder was immobilised and conservative management was selected for treating the trochlear osteonecrosis.'
        },
        {
          heading: 'Conclusion',
          text: 'Trochlear avascular necrosis is a rare condition that might cause mild discomfort or even be asymptomatic, potentially being diagnosed incidentally through radiographs. Typically, it can be managed with conservative treatment methods.'
        }
      ]
    },
    body: null,
    references: null
  },
  {
    id: 'hiv-covid-cross-reactivity-systematic-review',
    slug: 'hiv-covid-cross-reactivity-systematic-review',
    title:
      'The Hidden Problem of Cross-Reactivity: Challenges in HIV Testing During the COVID-19 Era — A Systematic Review',
    type: 'Systematic Review',
    typeSlug: 'systematic-review',
    section: 'Reviews',
    issueId: null,
    status: 'early-view',
    volume: null,
    issue: null,
    year: 2026,
    pages: null,
    published: '2026-07-28',
    accepted: '2026-07-14',
    doi: '10.58742/bmj.v4i2.249',
    ...OA,
    authors: [
      { name: 'Berun A. Abdalla', aff: [1], corresponding: true },
      { name: 'Meer M. Abdulkarim', aff: [1] },
      { name: 'Shvan H. Mohammed', aff: [2] },
      { name: 'Rewas Ali Azeez', aff: [1] },
      { name: 'Talar Sabir Hameed', aff: [1] }
    ],
    affiliations: [
      { n: 1, text: 'Smart Health Tower, Madam Mitterrand Street, Sulaymaniyah, Iraq' },
      { n: 2, text: 'Kscien Organization for Scientific Research, Sulaymaniyah, Iraq' }
    ],
    keywords: ['HIV', 'SARS-CoV-2', 'Cross-reactivity', 'False-positive', 'Serology'],
    abstract: {
      kind: 'structured',
      parts: [
        {
          heading: 'Introduction',
          text: 'Human immunodeficiency virus (HIV) and severe acute respiratory syndrome coronavirus 2 (SARS-CoV-2) surface glycoproteins, including shared epitope motifs, show similarities. This may lead to false-positive HIV results due to cross-reactivity between the two viruses. This study presents a systematic review of the published studies on their cross-reactivity.'
        },
        {
          heading: 'Methods',
          text: 'A systematic review of the published studies of HIV and SARS-CoV-2 cross-reactivity was conducted. Studies were included if they were in English, if the title included the required keywords, if false-positive results were achieved and confirmed, and if they investigated the possibility of cross-reactivity between HIV and SARS-CoV-2.'
        },
        {
          heading: 'Results',
          text: 'A total of 11 studies and 466,140 patients were analysed. Of the specified sexes, 363,786 (82.1%) of the participants were males. A total of 707 false-positive HIV results were recorded, of which 122 (17.3%) had detectable COVID-19 antibodies. The remaining 585 (82.7%) false positives were either healthy patients or patients recovered from COVID-19 with no detectable COVID-19 antibodies. Twenty-five distinct tests were used as initial and confirmatory tests for both COVID-19 and HIV.'
        },
        {
          heading: 'Conclusion',
          text: 'COVID-19 should be considered a potential cause of false-positive results in HIV tests, due to the cross-reactivity between the antibodies or antigens from both viruses.'
        }
      ]
    },
    body: null,
    references: null
  },
  {
    id: 'differential-diagnosis-neurogenic-tos-review',
    slug: 'differential-diagnosis-neurogenic-tos-review',
    title: 'Differential Diagnosis of Neurogenic Thoracic Outlet Syndrome: A Review',
    type: 'Review Article',
    typeSlug: 'review-article',
    section: 'Reviews',
    issueId: null,
    status: 'early-view',
    volume: null,
    issue: null,
    year: 2026,
    pages: null,
    published: '2026-07-11',
    accepted: '2026-06-29',
    doi: '10.58742/bmj.v4i2.247',
    ...OA,
    authors: [
      { name: 'Fahmi H. Kakamad', aff: [1], corresponding: true },
      { name: 'Saywan K. Asaad', aff: [1] },
      { name: 'Abdullah K. Ghafour', aff: [2] },
      { name: 'Nsren S. Sabr', aff: [2] },
      { name: 'Hiwa S. Namiq', aff: [1] },
      { name: 'Lawen J. Anwar', aff: [2] }
    ],
    affiliations: [
      { n: 1, text: 'College of Medicine, University of Sulaimani, Madam Mitterrand Street, Sulaymaniyah, Iraq' },
      { n: 2, text: 'Smart Health Tower, Madam Mitterrand Street, Sulaymaniyah, Iraq' }
    ],
    keywords: ['Thoracic outlet syndrome', 'Differential diagnosis', 'Brachial plexus', 'Neurogenic'],
    abstract: {
      kind: 'plain',
      parts: [
        {
          text: 'Thoracic outlet syndrome (TOS) is a complex and often overlooked condition caused by the compression of neurovascular structures as they pass through the thoracic outlet. This compression can result in pain, numbness, tingling, muscle weakness, and vascular complications, with severe cases leading to thrombosis or embolism.'
        },
        {
          text: 'TOS is classified into three types based on the affected structure: neurogenic, venous, and arterial. Neurogenic TOS is the most prevalent, accounting for over 90% of cases, and is more commonly seen in females. Venous TOS represents 3–5% of cases, while arterial TOS is the rarest, comprising only 1%. Diagnosing TOS is challenging due to its symptom overlap with various musculoskeletal and neurological disorders, often leading to misdiagnosis. The absence of universally accepted diagnostic criteria further complicates identification.'
        },
        {
          text: 'Neurogenic TOS, in particular, is difficult to distinguish from other conditions with similar presentations. This study provides a comprehensive review of the differential diagnosis of neurogenic TOS, comparing it with musculoskeletal and neurological disorders that share overlapping clinical features.'
        }
      ]
    },
    body: null,
    references: null
  }
];
