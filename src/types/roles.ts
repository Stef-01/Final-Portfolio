export interface Role {
  id: string;
  title: string;
  organization: string;
  period: string;
  location?: string;
  /** One line, about 20 words at most. This is what people see first. */
  summary: string;
  /** The full account, shown when the reader opens "What I did". */
  detail: string;
  deliverables: string[];
  tags: string[];
  link?: string;
  featured?: boolean;
}

export const researchRoles: Role[] = [
  {
    id: "nourish-lead",
    title: "Lead Research Coordinator",
    organization: "NOURISH / Stanford Prevention Research Center",
    period: "Dec 2025 – present",
    location: "USA",
    summary: "I'm writing our teaching-kitchen paper as lead author. I also run recruitment.",
    detail:
      "I coordinate the teaching-kitchen manuscript and the precision nutrition work for a community behavior-change program.",
    deliverables: [
      "Teaching-kitchen manuscript in preparation, as lead author",
      "Recruitment, and keeping the curriculum consistent across cohorts",
      "Ways to measure behavior change",
    ],
    tags: ["Precision Nutrition", "Behavior Change", "Community Health"],
    link: "/project/nourish-meal-explorer",
    featured: true,
  },
  {
    id: "han-lab",
    title: "Research Assistant",
    organization: "Han Lab / Stanford School of Medicine",
    period: "Mar 2025 – present",
    location: "USA",
    summary: "Machine learning for lung cancer. I annotate tumor burden in EGFR cases.",
    detail:
      "Machine learning for lung cancer with Prof. Summer Han. I annotate tumor burden in EGFR cases and help turn what the model finds into something a clinician can use.",
    deliverables: [
      "Tumor burden annotation pipeline",
      "Analysis of the EGFR-mutation group",
      "Manuscript drafts",
    ],
    tags: ["Precision Oncology", "Clinical ML", "Annotation"],
  },
  {
    id: "microsoft-hfte",
    title: "Student Project Manager",
    organization: "Microsoft / Stanford Medicine HFTE Initiative",
    period: "Jan 2025 – present",
    location: "USA",
    summary: "This device reads signs of health from the eye. I led the student team working out how clinics would use it.",
    detail:
      "Oculomics means reading signs of health from the eye. I led a student team on how an oculomics device would run in a health system, and co-wrote a manuscript on what it could do in ophthalmology and primary care.",
    deliverables: [
      "Health-systems operations analysis",
      "Coordinating the student team",
      "Manuscript on how the device could disrupt current care",
    ],
    tags: ["Oculomics", "Health Systems", "Medical Devices"],
    link: "/project/healthcare-from-the-eye",
    featured: true,
  },
  {
    id: "anu-nceph",
    title: "Research Assistant",
    organization: "ANU National Centre for Epidemiology and Population Health",
    period: "Nov 2022 – Jan 2025",
    location: "Australia",
    summary: "This work led to three papers, on Indigenous health, tuberculosis, and cancer. I also mentored PhD students.",
    detail:
      "I worked on preventive chronic-disease care for Aboriginal people, a TB meta-analysis, and research on cancer symptom burden. I also mentored PhD students through to publication.",
    deliverables: [
      "3 peer-reviewed publications",
      "Meta-analysis protocols and PRISMA workflows",
      "PhD students mentored to first-author papers",
    ],
    tags: ["Indigenous Health", "Implementation", "Meta-analysis"],
  },
  {
    id: "who-goarn",
    title: "Research Consultant",
    organization: "WHO Global Outbreak Alert and Response Network",
    period: "Jan 2022 – Nov 2022",
    location: "Remote",
    summary: "I worked on the network's 2022–26 Strategic Plan and co-wrote a review of how well it can respond to outbreaks.",
    detail:
      "I worked on GOARN's 2022–26 Strategic Plan and on a WPSAR paper that reviewed how well the network can respond to outbreaks. I also looked at how machine-learning methods from counterterrorism could help public health surveillance.",
    deliverables: [
      "Contributions to the 2022–26 Strategic Plan",
      "WPSAR paper, published 2024",
      "Review of surveillance analytics",
    ],
    tags: ["Global Health", "Surveillance", "ML"],
  },
];

export const industryRoles: Role[] = [
  {
    id: "coethia",
    title: "Partnerships and Strategy Officer",
    organization: "Coethia",
    period: "Ongoing",
    location: "Remote",
    summary: "I do customer discovery, work on a medical consensus project, and write pitch decks for procurement.",
    detail: "I work on partnerships and strategy across product, technology, and procurement.",
    deliverables: [
      "Concepts for a digest report, and customer discovery",
      "A medical consensus project with the technical team",
      "Pitch decks for procurement",
    ],
    tags: ["Partnerships", "Strategy", "Product Design"],
    featured: true,
  },
  {
    id: "casa",
    title: "Founder",
    organization: "Casa",
    period: "Ongoing",
    location: "Remote",
    summary: "An AI app that turns a craving or a photo into a cooked meal.",
    detail:
      "With Casa you start from a craving or a photo and end up with a cooked meal, using kits from local restaurants. I founded it and designed the product, the AI, and the business model.",
    deliverables: [
      "Craving parser and pairing engine",
      "Step-by-step cooking",
      "A skill tree that grows as people cook",
    ],
    tags: ["Consumer AI", "Product", "Vision"],
    link: "/project/casa",
    featured: true,
  },
  {
    id: "adcem-seed",
    title: "Product Management and Business Development Intern",
    organization: "Adcem Fidson JV · Stanford Seed",
    period: "Apr – Dec 2025",
    location: "Nigeria",
    summary: "I helped plan home dialysis that people in Nigeria could afford.",
    detail:
      "I was a Stanford Seed intern with the Adcem Fidson joint venture. We were working out how to make dialysis supplies in Nigeria, and how to offer CR-CAPD, a kind of peritoneal dialysis patients can do at home. I helped plan a pilot at four teaching hospitals.",
    deliverables: [
      "Financial model and partnership documents",
      "Pilot plan and implementation strategy",
      "Supply-chain planning and audits",
    ],
    tags: ["Global Health", "Med Devices", "Implementation"],
    link: "/project/dialysis-device-gtm",
    featured: true,
  },
  {
    id: "genierx-hsil",
    title: "GenieRX Team Leader, then Director",
    organization: "Harvard HSIL",
    period: "Apr – Jun 2025",
    location: "USA",
    summary: "An AI assistant for gene-guided prescribing. 2nd in the US and 7th of 3,500 teams worldwide.",
    detail:
      "GenieRX is an LLM assistant that helps clinicians prescribe with a patient's genes in mind. I led a team of five to 2nd in the US and 7th of 3,500 teams worldwide at Harvard's Health Systems Innovation Lab, then directed the project through its Venture Incubation Program.",
    deliverables: [
      "2nd in the US, 7th of 3,500 teams worldwide",
      "A build team of five",
      "Director through the Venture Incubation Program",
    ],
    tags: ["PGx", "Clinical AI", "Venture"],
    link: "/project/pgx-llm-copilot",
    featured: true,
  },
  {
    id: "stanford-hospital-consulting",
    title: "Student Consultant",
    organization: "Stanford Health Consulting Group",
    period: "Mar – Jun 2025",
    location: "USA",
    summary: "How to cut medical readmissions at Stanford Hospital.",
    detail:
      "I was on a Stanford Health Consulting Group team looking at how Stanford Hospital could cut medical readmissions. We interviewed people, went through survey results, and reviewed the workflow before we recommended anything.",
    deliverables: [
      "Stakeholder interviews and survey analysis",
      "Workflow review",
      "Recommendations for fewer readmissions",
    ],
    tags: ["Consulting", "Readmissions", "Health Systems"],
  },
  {
    id: "aetherai-healthrex",
    title: "Student Project Manager",
    organization: "Aether AI · Stanford HealthREx",
    period: "Jan – Mar 2025",
    location: "USA",
    summary: "Could a clinical AI tool work as a business? I led the student team that looked into it.",
    detail:
      "With Aether AI and Stanford HealthREx, I led a student project on whether a clinical AI tool could work commercially. It covered what clinicians need from the tool, how to position it, and the regulatory questions it would face.",
    deliverables: [
      "What clinicians need from it",
      "Commercial strategy and positioning",
      "Regulatory questions",
    ],
    tags: ["Clinical AI", "Commercial Strategy", "Consulting"],
  },
  {
    id: "microsoft-hfte-industry",
    title: "Student Project Manager",
    organization: "Stanford Medicine HFTE · Microsoft",
    period: "Jan 2025 – present",
    location: "USA",
    summary: "The device reads signs of health from the eye. My student team worked out how hospitals and clinics would run it.",
    detail:
      "Healthcare from the Eye (HFTE) uses oculomics: imaging and AI that read signs of health from the eye. I led a student team, with Stanford Medicine and Microsoft, that worked out how it would run in real health systems, from workflow to reimbursement.",
    deliverables: [
      "Operations analysis",
      "Coordinating the student team",
      "Manuscript on how the device could disrupt current care",
    ],
    tags: ["Oculomics", "Health Systems", "Medical Devices"],
    link: "/project/healthcare-from-the-eye",
  },
  {
    id: "stanford-xr",
    title: "Team Lead",
    organization: "Stanford XR Hack the Bay",
    period: "2024",
    location: "USA",
    summary: "We had 48 hours to build a health prototype. It took 1st in Social Good and 3rd in brain–computer interfaces.",
    detail:
      "I led the team that built NeurAgility, an XR and wearable-sensor prototype for prehab, at Stanford XR Hack the Bay in 2024. We won Social Good, placed 3rd in brain–computer interfaces, and were overall finalists.",
    deliverables: [
      "1st place, Social Good",
      "3rd place, brain–computer interfaces",
      "Overall finalist",
    ],
    tags: ["XR", "BCI", "Hackathon"],
    link: "/project/neuragility-xr-prehab",
  },
  {
    id: "nora",
    title: "Advisor",
    organization: "NORA",
    period: "Ongoing",
    location: "Remote",
    summary: "I advise an early-stage company on product and fundraising.",
    detail:
      "NORA is an early-stage company. I advise them on product and clinical strategy, fundraising, and partnerships.",
    deliverables: [
      "Memos on product and clinical strategy",
      "The fundraising story",
      "Introductions to partners",
    ],
    tags: ["Advisory", "Early Stage", "Consumer"],
  },
];

export const educationRoles: Role[] = [
  {
    id: "shcg-faculty-lead",
    title: "Faculty Lead",
    organization: "Stanford Health Consulting Group · NOURISH project",
    period: "Sep – Dec 2026",
    location: "USA",
    summary: "I coached a student team on bringing NOURISH into Stanford Health Care's clinics and menus.",
    detail:
      "I led the NOURISH project in Stanford's Health Consulting Group course. Our student consultants had to work out how NOURISH could fit into Stanford Health Care's clinical workflow and its food menu.",
    deliverables: [
      "Coached the student team every week",
      "Background materials, stakeholder context, and access to resources",
      "A final presentation on fitting NOURISH into clinical care and food service",
    ],
    tags: ["Teaching", "Health Consulting", "NOURISH"],
    link: "/project/nourish-meal-explorer",
    featured: true,
  },
  {
    id: "chpr-thesis-mentor",
    title: "Student Thesis Mentor",
    organization: "Stanford CHPR Master's Program · NOURISH CGM study",
    period: "Nov 2026 – present",
    location: "USA",
    summary: "I mentor master's theses that build on the NOURISH glucose-monitoring study.",
    detail:
      "I mentor students in Stanford's Community Health and Prevention Research (CHPR) master's program, which I did myself. Their theses build on the NOURISH continuous glucose monitoring (CGM) study.",
    deliverables: [
      "Scoping projects and writing research plans",
      "Help with CGM study methods and data",
      "Reading drafts and giving feedback",
    ],
    tags: ["Thesis Mentoring", "CGM Research", "Precision Nutrition"],
  },
  {
    id: "nourish-pfeme-curriculum",
    title: "Residency Curriculum Writer",
    organization: "NOURISH PFEME · Stanford Medicine",
    period: "Ongoing",
    location: "USA",
    summary: "I write the nutrition curriculum that NOURISH uses for clinicians in training.",
    detail:
      "I write the residency curriculum for NOURISH PFEME. It turns nutrition and behavior-change principles into something clinicians in training can use.",
    deliverables: [
      "Curriculum for clinician residents",
      "Nutrition and behavior-change content",
      "Teaching-kitchen ideas adapted for clinical education",
    ],
    tags: ["Clinical Education", "Nutrition", "Curriculum Design"],
    link: "/project/nourish-meal-explorer",
    featured: true,
  },
  {
    id: "tlia-entrepreneurship-bootcamp",
    title: "Program Lead",
    organization: "TLIA Entrepreneurship Bootcamp",
    period: "2025",
    location: "Nigeria",
    summary: "Students went from what they're curious about to a pitch, one exercise at a time.",
    detail:
      "I led a hands-on entrepreneurship bootcamp for TLIA's creative savants in Nigeria, and I built it in stages. Students start by mapping what they're curious about, and by the end they have a thesis they can pitch. On the way they watch how customers work, score the problems they find, and run quick tests.",
    deliverables: [
      "The curriculum and the order it runs in",
      "Exercises on finding needs, scoring pain points, validation, and pitching",
      "Slides and teaching materials for founders",
    ],
    tags: ["Entrepreneurship Education", "Design Thinking", "Venture Building"],
    featured: true,
  },
  {
    id: "anu-phd-student-teaching",
    title: "PhD Teaching and Research Mentor",
    organization: "ANU National Centre for Epidemiology and Population Health",
    period: "2022 – 2025",
    location: "Australia",
    summary: "I taught PhD students how to do evidence synthesis, up to a first-author paper.",
    detail:
      "I taught and mentored PhD students in evidence synthesis, from meta-analysis through to a first-author paper.",
    deliverables: [
      "Research methods teaching",
      "Help with meta-analyses and scoping reviews",
      "Mentoring toward first-author publication",
    ],
    tags: ["PhD Mentoring", "Meta-analysis", "Evidence Synthesis"],
  },
];

// Policy and government roles. Stefan confirmed the dates, including 2021 for
// the Parliamentary Library internship.
export const policyRoles: Role[] = [
  {
    id: "anu-atsi-implementation",
    title: "Research Officer",
    organization: "Australian National University",
    period: "2022 – 2023",
    location: "Australia",
    summary: "What helps preventive health checks happen in Aboriginal and Torres Strait Islander primary care.",
    detail:
      "I studied why preventive health checks for chronic disease do or don't happen in Aboriginal and Torres Strait Islander primary care.",
    deliverables: [
      "Realist review of what helps or stops preventive health checks",
      "Paper in Health Research Policy and Systems, 2025",
      "Talks at the CEI Summit (2023) and the Lowitja conference (2025)",
    ],
    tags: ["Implementation", "Indigenous Health", "Primary Care"],
  },
  {
    id: "dss-ndis-outcomes",
    title: "Policy Officer",
    organization: "Department of Social Services, NDIS Outcomes and Research Strategy",
    period: "2022",
    location: "Australia",
    summary: "I helped set up a disability research advisory unit and wrote protocols for how policymakers and researchers work together.",
    detail:
      "I wrote protocols for policymakers and researchers to work together and helped set up a disability research advisory unit. I also advised on turning research into practice, and sat on procurement panels.",
    deliverables: [
      "Protocols for partnerships between policymakers and researchers",
      "Support for a new disability research advisory unit",
      "Advice on knowledge translation, and seats on procurement panels",
    ],
    tags: ["NDIS", "Research Policy", "Knowledge Translation"],
  },
  {
    id: "dss-ndis-financial",
    title: "Policy Officer",
    organization: "Department of Social Services, NDIS Financial Policy and Strategy",
    period: "2022",
    location: "Australia",
    summary: "I coordinated compliance for policy proposals in the October 2022 NDIS budget and wrote ministerial briefs.",
    detail:
      "For the October 2022 NDIS budget, I coordinated the compliance of policy proposals with the Office of Best Practice Regulation. I also wrote ministerial briefs and new proposals.",
    deliverables: [
      "Compliance with the Office of Best Practice Regulation",
      "Work on the October 2022 NDIS budget",
      "Ministerial briefs and new policy proposals",
    ],
    tags: ["NDIS", "Budget", "Ministerial Briefs"],
  },
  {
    id: "dss-redress",
    title: "Policy Officer",
    organization: "Department of Social Services, National Redress Scheme",
    period: "2021 – 2022",
    location: "Australia",
    summary: "I worked with the states and territories so that more survivors of institutional child sexual abuse could get redress.",
    detail:
      "The aim was to expand redress for survivors of institutional child sexual abuse. I coordinated the work between the Commonwealth, states, and territories, and wrote briefs for senior executives and Attorneys-General.",
    deliverables: [
      "Work across the Commonwealth, states, and territories",
      "Expanding redress for survivors of institutional child sexual abuse",
      "Briefs for senior executives and Attorneys-General",
    ],
    tags: ["National Redress", "Intergovernmental", "Briefing"],
  },
  {
    id: "parliamentary-library",
    title: "Intern",
    organization: "Parliamentary Library, Parliament of Australia",
    period: "2021",
    location: "Australia",
    summary: "Social policy research and briefings for Parliament.",
    detail:
      "I did research, social policy analysis, and briefings in the Library's Social Policy Division.",
    deliverables: [
      "Research in the Social Policy Division",
      "Social policy analysis",
      "Briefings for Parliament",
    ],
    tags: ["Parliamentary Research", "Social Policy", "Government"],
  },
];
