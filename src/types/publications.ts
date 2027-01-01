export type PublicationTopic =
  | "AI & precision medicine"
  | "Global health"
  | "Implementation"
  | "Policy & systems";

/** How many people in 100, drawn as dots. */
export interface Share {
  value: number;
  label: string;
}

export interface Publication {
  id: string;
  year: number;
  title: string;
  authors: string;
  authorRole: "Sole author" | "First author" | "Co-author" | "Co-author, equal contribution with G. Cyphers";
  journal: string;
  /** What it found, in plain words. Checked against the published abstract. */
  summary: string;
  /** Set when the paper isn't a study, so nobody takes it for one. */
  kind?: "commentary";
  /** Set on the papers the home page shows. */
  headline?: {
    finding: string;
    shares?: Share[];
  };
  topic: PublicationTopic;
  paperUrl: string;
  doi?: string;
  documentUrl?: string;
  documentLabel?: string;
  /** Left out when Google Scholar had no count yet. */
  citations?: number;
}

export const googleScholarUrl =
  "https://scholar.google.com/citations?user=9Nxhv58AAAAJ&hl=en";

/** From the Google Scholar profile. The number of papers is the list below. */
export const scholarMetrics = {
  citations: 91,
  hIndex: 3,
  i10Index: 3,
  verified: "June 2026",
};

export const publications: Publication[] = [
  {
    id: "tumor-burden-egfr",
    year: 2026,
    title:
      "Evaluating Tumor Burden as a Predictive Biomarker for Epidermal Growth Factor Receptor Targeted Kinase Inhibitor Therapy in Advanced Non–Small Cell Lung Cancer",
    authors: "Terashima R., Fan J., Gunturkun F., et al., including Thottunkal S.",
    authorRole: "Co-author",
    journal: "JCO Precision Oncology, 10(4), e2500884",
    summary:
      "In 312 Stanford patients, the ones who started with less tumor lived longer: 60% were alive at three years, against 42%. The next question is if they can stay on one drug and skip a harsher combination.",
    headline: {
      finding: "In one kind of lung cancer, people lived longer if they started with less tumor.",
      shares: [
        { value: 60, label: "alive at three years, with less tumor" },
        { value: 42, label: "with more" },
      ],
    },
    topic: "AI & precision medicine",
    paperUrl: "https://ascopubs.org/doi/10.1200/PO-25-00884",
    doi: "10.1200/PO-25-00884",
    documentUrl: "https://pmc.ncbi.nlm.nih.gov/articles/PMC13086115/",
    documentLabel: "Read full text",
    citations: 1,
  },
  {
    id: "ai-viral-weapons",
    year: 2026,
    title:
      "Artificial Intelligence Enabled Viral Weapons of Mass Destruction, A Critical Perspective on The Current Landscape of Nucleic Screening, AI Agents, and Implementing the National Artificial Intelligence Action Plan",
    authors: "Thottunkal S.",
    authorRole: "Sole author",
    journal: "Global Biosecurity, 8",
    summary:
      "AI is making it easier to design a virus, and no enforced rule makes the companies that sell DNA check who's buying. I set out what a screening policy could look like in the US.",
    kind: "commentary",
    topic: "Policy & systems",
    paperUrl: "https://doi.org/10.31646/gbio.376",
    doi: "10.31646/gbio.376",
  },
  {
    id: "pharmacogenomics-clinicians",
    year: 2025,
    title:
      "Clinician Experiences at the Frontier of Pharmacogenomics and Future Directions",
    authors:
      "Thottunkal S., Spahn C., Wang B., Rohatgi N., Hong J., Khandelwal A., Palaniappan L.",
    authorRole: "First author",
    journal: "Journal of Personalized Medicine, 15(7), 294",
    summary:
      "What clinicians run into when they prescribe with a patient's genes in mind. The test reports are too long, they can miss genes that matter, and they aren't linked to the health record. We set out what to fix first.",
    kind: "commentary",
    headline: {
      finding: "Gene tests can guide a prescription, but the reports are too long and they aren't linked to the health record.",
    },
    topic: "AI & precision medicine",
    paperUrl: "https://doi.org/10.3390/jpm15070294",
    doi: "10.3390/jpm15070294",
    documentUrl: "https://pmc.ncbi.nlm.nih.gov/articles/PMC12300132/",
    documentLabel: "Read full text",
    citations: 10,
  },
  {
    id: "childhood-diarrhoea-lmics",
    year: 2025,
    title:
      "Childhood Diarrhoea Attributed to Enteropathogenic Bacteria in Low- and Middle-Income Countries: A Systematic Review and Meta-Analysis",
    authors:
      "Sayeed M. A., Colquhoun S., Thottunkal S., McLure A., Richardson A., Lal A., Rahaman M. R.",
    authorRole: "Co-author",
    journal: "Journal of Global Health, 15, 04350",
    summary:
      "Across 84 studies in low- and middle-income countries, E. coli turned up in 23% of samples from young children with diarrhea. That's more than Shigella, Campylobacter, or Salmonella.",
    topic: "Global health",
    paperUrl: "https://jogh.org/2025/jogh-15-04350/",
    doi: "10.7189/jogh.15.04350",
    documentUrl: "https://jogh.org/wp-content/uploads/2025/11/jogh-15-04350n.pdf",
    documentLabel: "View PDF",
    citations: 3,
  },
  {
    id: "medical-device-regulation",
    year: 2025,
    title:
      "Regulatory Stringency and Impacts on Equity and Innovation in Medical Devices: Insights from the EU MDR 2017 and Considerations for the FDA",
    authors: "Thottunkal S.",
    authorRole: "Sole author",
    journal: "Journal of Regulatory Science, 13(1)",
    summary:
      "Uses the EU's medical device rules to ask how regulators can protect patients without holding back innovation or fair access.",
    topic: "Policy & systems",
    paperUrl: "https://doi.org/10.21423/JRS.REGSCI.131307",
    doi: "10.21423/JRS.REGSCI.131307",
    citations: 1,
  },
  {
    id: "ai-biomedical-diagnostics",
    year: 2025,
    title:
      "Artificial Intelligence in Biomedical Diagnostics: Recent Advances and Transitions to Liable Regulation",
    authors: "Yu H., Thottunkal S., Yahya B. N., Wang Y., Zhang T., Kharbach M.",
    authorRole: "Co-author",
    journal: "MIT Science Policy Review, 6",
    summary:
      "Reviews progress in AI diagnostics and the policy changes needed to keep it accountable.",
    topic: "AI & precision medicine",
    paperUrl: "https://doi.org/10.38105/spr.608ii2mk00",
    doi: "10.38105/spr.608ii2mk00",
    citations: 1,
  },
  {
    id: "indigenous-health-checks",
    year: 2025,
    title:
      "What Influences the Implementation of Health Checks in the Prevention and Early Detection of Chronic Diseases Among Aboriginal and Torres Strait Islander People in Australian Primary Health Care? Findings from an Evidence Mapping Review",
    authors:
      "Yadav U. N., Thottunkal S., Agostino J., Sinka V., Wyber R., Hammond B., et al.",
    authorRole: "Co-author",
    journal: "Health Research Policy and Systems, 23, 70",
    summary:
      "What helps these checks happen: strong clinic leaders, Indigenous partners and staff, and a ride to the clinic. What gets in the way: too few staff, too little room, and patients' fear of stigma.",
    topic: "Implementation",
    paperUrl: "https://doi.org/10.1186/s12961-025-01325-9",
    doi: "10.1186/s12961-025-01325-9",
    citations: 1,
  },
  {
    id: "goarn-capacity-review",
    year: 2024,
    title:
      "Stronger Together: A Bi-Regional Operational Capacity Review of the Global Outbreak Alert and Response Network",
    authors:
      "Parry A., Campbell S., Thottunkal S., Mandal P. P., Salmon S.",
    authorRole: "Co-author",
    journal:
      "Western Pacific Surveillance and Response Journal, 15(5 special edition)",
    summary:
      "Reviews how ready outbreak-response networks are across WHO's South-East Asia and Western Pacific regions.",
    topic: "Policy & systems",
    paperUrl:
      "https://ojs.wpro.who.int/ojs/index.php/wpsar/article/view/1109/1197",
    documentUrl:
      "https://ojs.wpro.who.int/ojs/index.php/wpsar/article/view/1109/1197",
    documentLabel: "Read full text",
    citations: 1,
  },
  {
    id: "extrapulmonary-tb-africa",
    year: 2024,
    title:
      "Prevalence of Extra-Pulmonary Tuberculosis in Africa: A Systematic Review and Meta-Analysis",
    authors:
      "Hailu S., Hurst C., Cyphers G., Thottunkal S., Harley D., Viney K., Irwin A., Dean J., Nourse C.",
    authorRole: "Co-author, equal contribution with G. Cyphers",
    journal: "Tropical Medicine & International Health, 29(4), 257–265",
    summary:
      "About one in four people with TB in Africa has it outside the lungs. We pooled 68 studies of 271,073 people. In East Africa it's closer to one in three.",
    headline: {
      finding: "One in four people with TB in Africa has it outside the lungs.",
      shares: [{ value: 26, label: "people with TB in Africa have it outside the lungs" }],
    },
    topic: "Global health",
    paperUrl: "https://doi.org/10.1111/tmi.13970",
    doi: "10.1111/tmi.13970",
    documentUrl:
      "https://ris.cdu.edu.au/ws/portalfiles/portal/96590259/Tropical_Med_Int_Health_2024_Hailu_Prevalence_of_extra_pulmonary_tuberculosis_in_Africa_A_systematic_review_and.pdf",
    documentLabel: "View PDF",
    citations: 26,
  },
  {
    id: "cancer-pain-daily-living",
    year: 2023,
    title:
      "Pain and Its Interference with Daily Living in Relation to Cancer: A Comparative Population-Based Study of 16,053 Cancer Survivors and 106,345 People Without Cancer",
    authors:
      "Joshy G., Khalatbari-Soltani S., Soga K., Butow P., Laidsaar-Powell R., Koczwara B., et al., including Thottunkal S.",
    authorRole: "Co-author",
    journal: "BMC Cancer, 23, 774",
    summary:
      "16% of cancer survivors have pain that gets in the way of daily life, against 13% of people without cancer. For breast, prostate, and bowel cancer it's about the same as for everyone else.",
    headline: {
      finding: "After cancer, slightly more people have pain that gets in the way of daily life.",
      shares: [
        { value: 16, label: "cancer survivors" },
        { value: 13, label: "people without cancer" },
      ],
    },
    topic: "Global health",
    paperUrl: "https://doi.org/10.1186/s12885-023-11214-5",
    doi: "10.1186/s12885-023-11214-5",
    citations: 44,
  },
  {
    id: "ecigarette-young-adults",
    year: 2021,
    title:
      "Perceptions of, Factors Underlying, and Reasons for E-Cigarette Use Among Australia’s Young Adults",
    authors: "Thottunkal S.",
    authorRole: "Sole author",
    journal: "ANU Undergraduate Research Journal, 11(1), 125–132",
    summary:
      "Looks at what young Australian adults think of e-cigarettes and why they use them.",
    topic: "Implementation",
    paperUrl:
      "https://studentjournals.anu.edu.au/index.php/aurj/article/view/647",
    documentUrl:
      "https://studentjournals.anu.edu.au/index.php/aurj/article/download/647/255",
    documentLabel: "View PDF",
    citations: 3,
  },
];

export const researchPipeline: Array<{ status: string; title: string; venue: string; url?: string }> = [
  {
    status: "Manuscript",
    title: "Comparing LLM Output to Physician Notes for Pharmacogenomics",
    venue: "Journal of Personalized Medicine",
    // The conference version, from 2025.
    url: "https://sciforum.net/paper/view/24984",
  },
  {
    status: "Study in progress",
    title:
      "Behavioral Hazards, Externalities, and Cost–Benefit Dynamics of AI-Assisted Diabetic Retinopathy Screening",
    venue: "Microsoft Healthcare from the Eye",
  },
];

/** The home page's four, first-author paper first. */
export const headlinePapers = ["pharmacogenomics-clinicians", "tumor-burden-egfr", "extrapulmonary-tb-africa", "cancer-pain-daily-living"].flatMap(
  (id) => publications.filter((paper) => paper.id === id),
);
