export const education = [
  {
    degree: "M.S. in Community Health and Prevention Research",
    institution: "Stanford University",
    period: "2025–2026",
    detail: "GPA 4.075/4.3, QUAD Fellow",
    note: "My thesis is on AI for gene-guided prescribing. Prof. Palaniappan is my advisor.",
  },
  {
    degree: "Doctor of Medicine",
    institution: "Macquarie University",
    period: "2023–2027",
    note: "I took a year out of it for the Stanford master's.",
  },
  {
    degree: "Bachelor of Health Science with First Class Honours",
    institution: "Australian National University",
    period: "2019–2023",
    detail: "GPA 6.92/7.0",
  },
];

export interface Award {
  title: string;
  period: string;
  detail?: string;
}

export const awards: Award[] = [
  {
    title: "IIE QUAD Fellowship",
    period: "2025–2026",
    detail: "It took me to Stanford for the master's.",
  },
  {
    title: "MQ Equity Merit Scholarship",
    period: "2023",
    detail: "One of two recipients in the Macquarie MD.",
  },
  {
    title: "Robert Menzies College Academic Scholarship",
    period: "2023",
  },
  {
    title: "ANU Chancellor’s Letter of Commendation",
    period: "2020 and 2022",
  },
  {
    title: "ANU Plus Award",
    period: "2022",
    detail: "For 100 hours of volunteering.",
  },
];

export const press = [
  {
    outlet: "Healio",
    date: "May 7, 2026",
    title: "AI copilot in development guides healthy cooking step-by-step",
    about: "on NOURISH, the Stanford nutrition program I coordinate research for",
    url: "https://www.healio.com/news/primary-care/20260507/ai-copilot-in-development-guides-healthy-cooking-stepbystep",
  },
];

/** What search engines are told I know about. The Bio page shows subjects.ts. */
export const expertise = [
  "Health systems design",
  "Pharmacogenomics",
  "AI in healthcare",
  "LLM decision support",
  "Implementation science",
  "Indigenous health",
  "Public health policy",
  "Precision medicine",
  "Precision nutrition",
  "Digital health",
  "Biosecurity",
  "Medical device regulation",
  "Systematic reviews",
  "Qualitative research",
];

/** For event pages and introductions. It uses the name and no pronouns. */
export const thirdPersonBio = [
  "Stefan Thottunkal is a medical student at Macquarie University and a researcher at Stanford University who works on precision medicine, clinical AI, and global health. At Stanford, Stefan works on helping clinicians prescribe with a patient's genes in mind, which is called pharmacogenomics, and also on lung cancer with the Han Lab and precision nutrition with NOURISH. Stefan has ten peer-reviewed papers, which had been cited 91 times by June 2026. They cover a lot of subjects, from tumor burden in lung cancer and AI diagnostics to medical device regulation, tuberculosis, childhood diarrhea, cancer pain, and preventive health checks for Aboriginal and Torres Strait Islander people. A first-author paper from 2025, in the Journal of Personalized Medicine, sets out what clinicians run into when they use pharmacogenomics, and what to fix first.",
  "Stefan worked for the Australian government before Stanford, starting as an intern at the Parliamentary Library and going on to be a policy officer at the Department of Social Services, on the National Disability Insurance Scheme and the National Redress Scheme. The World Health Organization's Global Outbreak Alert and Response Network has a Strategic Plan for 2022–26, and Stefan contributed to that as well.",
  "In 2025 Stefan led a team of five at Harvard's Health Systems Innovation Lab, and GenieRX, the AI assistant for gene-guided prescribing they built there, came 2nd in the US and 7th of 3,500 teams worldwide. Stefan also founded a cooking app called Casa, and went to Nigeria with Stanford Seed to work on home dialysis. Stefan's first degree was a Bachelor of Health Science at the Australian National University, with First Class Honours, and a QUAD Fellowship took Stefan to Stanford for the M.S. in Community Health and Prevention Research.",
];
