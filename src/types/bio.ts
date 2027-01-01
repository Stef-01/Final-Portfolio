export const education = [
  {
    degree: "M.S. in Community Health and Prevention Research",
    institution: "Stanford University",
    period: "2025–2026",
    detail: "GPA 4.075/4.3, Quad Fellow",
    note: "My thesis was on AI for gene-guided prescribing, and Prof. Latha Palaniappan was my advisor.",
  },
  {
    degree: "Doctor of Medicine",
    institution: "Macquarie University",
    period: "2023–2027",
    note: "It's in progress. I paused it for the Stanford master's.",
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
  url?: string;
}

export const awards: Award[] = [
  {
    title: "IIE Quad Fellowship",
    period: "2025–2026",
    detail: "I was chosen in the 2024 round, and it took me to Stanford for the master's.",
    url: "https://www.quadfellowship.org/2024-fellows/stefan-thottunkal",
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

/** A story by its outlet, for pages that quote one. */
export const pressByOutlet = (outlet: string) => {
  const story = press.find((item) => item.outlet === outlet);
  if (!story) throw new Error(`No story from ${outlet}`);
  return story;
};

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
  "Stefan Thottunkal is a medical student at Macquarie University and a researcher at Stanford University, working on precision medicine, clinical AI, and global health. The Stanford research is on helping clinicians prescribe with a patient's genes in mind, which is called pharmacogenomics, and also on lung cancer with the Han Lab and precision nutrition with NOURISH. There are eleven papers in peer-reviewed journals so far, and they had been cited 91 times by June 2026. They cover a lot of subjects, from tumor burden in lung cancer and AI diagnostics to medical device regulation, tuberculosis, childhood diarrhea, cancer pain, biosecurity, and preventive health checks for Aboriginal and Torres Strait Islander people. A first-author paper from 2025, in the Journal of Personalized Medicine, sets out what clinicians run into when they use pharmacogenomics, and what to fix first.",
  "Stefan worked for the Australian government before Stanford, first as an intern at the Parliamentary Library and then as a policy officer at the Department of Social Services, on the National Disability Insurance Scheme and the National Redress Scheme. There was work for the World Health Organization as well, on the 2022–26 Strategic Plan of its Global Outbreak Alert and Response Network.",
  "In 2025 Stefan led a team of five at Harvard's Health Systems Innovation Lab. They built GenieRX, an AI assistant for gene-guided prescribing, and it came 2nd in the US and 7th of 3,500 teams worldwide. Stefan also founded Casa, which is a design for a cooking app, and went to Nigeria with Stanford Seed to work on home dialysis. Stefan has a Bachelor of Health Science with First Class Honours from the Australian National University, and an M.S. in Community Health and Prevention Research from Stanford, which was completed in 2026 on a Quad Fellowship.",
];
