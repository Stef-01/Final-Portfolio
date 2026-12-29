export interface Role {
  id: string;
  title: string;
  organization: string;
  period: string;
  location?: string;
  summary: string;
  deliverables: string[];
  tags: string[];
  accent: string;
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
    summary:
      "I coordinate the teaching-kitchen manuscript and the precision nutrition work for a community behavior-change program.",
    deliverables: [
      "Teaching-kitchen manuscript in preparation, as lead author",
      "Recruitment, and keeping the curriculum consistent across cohorts",
      "Ways to measure behavior change",
    ],
    tags: ["Precision Nutrition", "Behavior Change", "Community Health"],
    accent: "bg-emerald-500",
    link: "/project/nourish-meal-explorer",
    featured: true,
  },
  {
    id: "han-lab",
    title: "Research Assistant",
    organization: "Han Lab / Stanford School of Medicine",
    period: "Mar 2025 – present",
    location: "USA",
    summary:
      "Machine learning for lung cancer with Prof. Summer Han. I annotate tumor burden in EGFR cases and help turn what the model finds into something a clinician can use.",
    deliverables: [
      "Tumor burden annotation pipeline",
      "Analysis of the EGFR-mutation group",
      "Manuscript drafts",
    ],
    tags: ["Precision Oncology", "Clinical ML", "Annotation"],
    accent: "bg-rose-500",
  },
  {
    id: "microsoft-hfte",
    title: "Student Project Manager",
    organization: "Microsoft / Stanford Medicine HFTE Initiative",
    period: "Jan 2025 – present",
    location: "USA",
    summary:
      "I led a student team on health-systems operations for an oculomics device, and co-wrote a manuscript on what it could do in ophthalmology and primary care.",
    deliverables: [
      "Health-systems operations analysis",
      "Coordinating the student team",
      "Manuscript on how the device could disrupt current care",
    ],
    tags: ["Oculomics", "Health Systems", "Medical Devices"],
    accent: "bg-cyan-500",
    link: "/project/healthcare-from-the-eye",
    featured: true,
  },
  {
    id: "anu-nceph",
    title: "Research Assistant",
    organization: "ANU National Centre for Epidemiology and Population Health",
    period: "Nov 2022 – Jan 2025",
    location: "Australia",
    summary:
      "Preventive chronic-disease care for Aboriginal people, a TB meta-analysis, and research on cancer symptom burden. I also mentored PhD students through to publication.",
    deliverables: [
      "3 peer-reviewed publications",
      "Meta-analysis protocols and PRISMA workflows",
      "PhD students mentored to first-author papers",
    ],
    tags: ["Indigenous Health", "Implementation", "Meta-analysis"],
    accent: "bg-teal-500",
  },
  {
    id: "who-goarn",
    title: "Research Consultant",
    organization: "WHO Global Outbreak Alert and Response Network",
    period: "Jan 2022 – Nov 2022",
    location: "Remote",
    summary:
      "I contributed to GOARN's 2022–26 Strategic Plan and to a WPSAR paper reviewing outbreak-response capacity. I also looked at how machine-learning methods from counterterrorism could help public health surveillance.",
    deliverables: [
      "Contributions to the 2022–26 Strategic Plan",
      "WPSAR paper, published 2024",
      "Review of surveillance analytics",
    ],
    tags: ["Global Health", "Surveillance", "ML"],
    accent: "bg-slate-600",
  },
];

export const industryRoles: Role[] = [
  {
    id: "coethia",
    title: "Partnerships and Strategy Officer",
    organization: "Coethia",
    period: "Ongoing",
    location: "Remote",
    summary: "I work on partnerships and strategy across product, technology, and procurement.",
    deliverables: [
      "Concepts for a digest report, and customer discovery",
      "A medical consensus project with the technical team",
      "Pitch decks for procurement",
    ],
    tags: ["Partnerships", "Strategy", "Product Design"],
    accent: "bg-emerald-500",
    featured: true,
  },
  {
    id: "casa",
    title: "Founder",
    organization: "Casa",
    period: "Ongoing",
    location: "Remote",
    summary: "A consumer AI app that turns a craving or a photo into a cooked meal, with kits from local restaurants.",
    deliverables: [
      "Craving parser and pairing engine",
      "Step-by-step cooking",
      "A skill tree that grows as people cook",
    ],
    tags: ["Consumer AI", "Product", "Vision"],
    accent: "bg-orange-500",
    link: "/project/casa",
    featured: true,
  },
  {
    id: "adcem-seed",
    title: "Product Management and Business Development Intern",
    organization: "Adcem Fidson JV · Stanford Seed",
    period: "Apr – Dec 2025",
    location: "Nigeria",
    summary: "Affordable peritoneal dialysis at home, designed for Nigeria.",
    deliverables: [
      "Financial model and partnership documents",
      "Pilot plan and implementation strategy",
      "Supply-chain planning and audits",
    ],
    tags: ["Global Health", "Med Devices", "Implementation"],
    accent: "bg-yellow-500",
    link: "/project/dialysis-device-gtm",
    featured: true,
  },
  {
    id: "genierx-hsil",
    title: "GenieRX Team Leader, then Director",
    organization: "Harvard HSIL",
    period: "Apr – Jun 2025",
    location: "USA",
    summary: "An LLM assistant that uses a patient's genes to guide prescribing.",
    deliverables: [
      "2nd nationally, 7th of 3,500 globally",
      "A build team of five",
      "Director through the Venture Incubation Program",
    ],
    tags: ["PGx", "Clinical AI", "Venture"],
    accent: "bg-sky-500",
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
    deliverables: [
      "Stakeholder interviews and survey analysis",
      "Workflow review",
      "Recommendations for fewer readmissions",
    ],
    tags: ["Consulting", "Readmissions", "Health Systems"],
    accent: "bg-blue-500",
  },
  {
    id: "aetherai-healthrex",
    title: "Student Project Manager",
    organization: "Aether AI · Stanford HealthREx",
    period: "Jan – Mar 2025",
    location: "USA",
    summary: "Could a clinical AI tool work as a business?",
    deliverables: [
      "What clinicians need from it",
      "Commercial strategy and positioning",
      "Regulatory questions",
    ],
    tags: ["Clinical AI", "Commercial Strategy", "Consulting"],
    accent: "bg-teal-500",
  },
  {
    id: "microsoft-hfte-industry",
    title: "Student Project Manager",
    organization: "Stanford Medicine HFTE · Microsoft",
    period: "Jan 2025 – present",
    location: "USA",
    summary: "How an oculomics device, which reads health from the eye, would run inside real health systems.",
    deliverables: [
      "Operations analysis",
      "Coordinating the student team",
      "Manuscript on how the device could disrupt current care",
    ],
    tags: ["Oculomics", "Health Systems", "Medical Devices"],
    accent: "bg-cyan-500",
    link: "/project/healthcare-from-the-eye",
  },
  {
    id: "stanford-xr",
    title: "Team Lead",
    organization: "Stanford XR Hack the Bay",
    period: "2024",
    location: "USA",
    summary: "Immersive health prototypes, built in 48 hours.",
    deliverables: [
      "1st place, Social Good",
      "3rd place, brain–computer interfaces",
      "Overall finalist",
    ],
    tags: ["XR", "BCI", "Hackathon"],
    accent: "bg-rose-500",
    link: "/project/neuragility-xr-prehab",
  },
  {
    id: "nora",
    title: "Advisor",
    organization: "NORA",
    period: "Ongoing",
    location: "Remote",
    summary: "I advise on product and fundraising while the company is still young.",
    deliverables: [
      "Memos on product and clinical strategy",
      "The fundraising story",
      "Introductions to partners",
    ],
    tags: ["Advisory", "Early Stage", "Consumer"],
    accent: "bg-teal-500",
  },
];

export const educationRoles: Role[] = [
  {
    id: "shcg-faculty-lead",
    title: "Faculty Lead",
    organization: "Stanford Health Consulting Group · NOURISH project",
    period: "Sep – Dec 2026",
    location: "USA",
    summary:
      "I led the NOURISH project in the Stanford Health Consulting Group course. A team of student consultants worked out how to bring NOURISH into Stanford Health Care's clinical workflow and food menu.",
    deliverables: [
      "Coached the student team every week",
      "Background materials, stakeholder context, and access to resources",
      "A final presentation on fitting NOURISH into clinical care and food service",
    ],
    tags: ["Teaching", "Health Consulting", "NOURISH"],
    accent: "bg-emerald-500",
    link: "/project/nourish-meal-explorer",
    featured: true,
  },
  {
    id: "chpr-thesis-mentor",
    title: "Student Thesis Mentor",
    organization: "Stanford CHPR Master's Program · NOURISH CGM study",
    period: "Nov 2026 – present",
    location: "USA",
    summary:
      "I mentor students in Stanford's Community Health and Prevention Research (CHPR) master's program. Their theses build on the NOURISH continuous glucose monitoring (CGM) study.",
    deliverables: [
      "Scoping projects and writing research plans",
      "Help with CGM study methods and data",
      "Reading drafts and giving feedback",
    ],
    tags: ["Thesis Mentoring", "CGM Research", "Precision Nutrition"],
    accent: "bg-teal-500",
  },
  {
    id: "nourish-pfeme-curriculum",
    title: "Residency Curriculum Writer",
    organization: "NOURISH PFEME · Stanford Medicine",
    period: "Ongoing",
    location: "USA",
    summary:
      "I write the residency curriculum for NOURISH PFEME. It turns nutrition and behavior-change principles into something clinicians in training can use.",
    deliverables: [
      "Curriculum for clinician residents",
      "Nutrition and behavior-change content",
      "Teaching-kitchen ideas adapted for clinical education",
    ],
    tags: ["Clinical Education", "Nutrition", "Curriculum Design"],
    accent: "bg-emerald-500",
    link: "/project/nourish-meal-explorer",
    featured: true,
  },
  {
    id: "tlia-entrepreneurship-bootcamp",
    title: "Program Lead",
    organization: "TLIA Entrepreneurship Bootcamp",
    period: "2025",
    location: "Nigeria",
    summary:
      "A hands-on entrepreneurship bootcamp for TLIA's creative savants. Each part of building a venture became an exercise they could test.",
    deliverables: [
      "The curriculum and the order it runs in",
      "Exercises on finding needs, scoring pain points, validation, and pitching",
      "Slides and teaching materials for founders",
    ],
    tags: ["Entrepreneurship Education", "Design Thinking", "Venture Building"],
    accent: "bg-emerald-500",
    featured: true,
  },
  {
    id: "anu-phd-student-teaching",
    title: "PhD Teaching and Research Mentor",
    organization: "ANU National Centre for Epidemiology and Population Health",
    period: "2022 – 2025",
    location: "Australia",
    summary:
      "I taught and mentored PhD students in evidence synthesis, from meta-analysis through to a first-author paper.",
    deliverables: [
      "Research methods teaching",
      "Help with meta-analyses and scoping reviews",
      "Mentoring toward first-author publication",
    ],
    tags: ["PhD Mentoring", "Meta-analysis", "Evidence Synthesis"],
    accent: "bg-teal-500",
  },
];

// Policy & government roles — content taken verbatim-in-spirit from the role
// record (ground truth). Note: the role document does not state exact dates;
// the DSS periods below are inferred from context (the Oct 2022 NDIS budget
// anchors them to ~2021–2022) and should be confirmed. The Parliamentary
// Library year matches the National Internships entry on the home timeline.
export const policyRoles: Role[] = [
  {
    id: "anu-atsi-implementation",
    title: "Research Officer",
    organization: "Australian National University",
    period: "2022 – 2023",
    location: "Australia",
    summary:
      "I studied what helps preventive chronic-disease health checks happen in Aboriginal and Torres Strait Islander primary care.",
    deliverables: [],
    tags: ["Implementation", "Indigenous Health", "Primary Care"],
    accent: "bg-amber-500",
  },
  {
    id: "dss-ndis-outcomes",
    title: "Policy Officer",
    organization: "Department of Social Services, NDIS Outcomes and Research Strategy",
    period: "2022",
    location: "Australia",
    summary:
      "I wrote protocols for policymakers and researchers to work together and helped set up a disability research advisory unit. I also advised on turning research into practice, and sat on procurement panels.",
    deliverables: [],
    tags: ["NDIS", "Research Policy", "Knowledge Translation"],
    accent: "bg-amber-500",
  },
  {
    id: "dss-ndis-financial",
    title: "Policy Officer",
    organization: "Department of Social Services, NDIS Financial Policy and Strategy",
    period: "2022",
    location: "Australia",
    summary:
      "For the October 2022 NDIS budget, I coordinated the compliance of policy proposals with the Office of Best Practice Regulation. I also wrote ministerial briefs and new proposals.",
    deliverables: [],
    tags: ["NDIS", "Budget", "Ministerial Briefs"],
    accent: "bg-orange-500",
  },
  {
    id: "dss-redress",
    title: "Policy Officer",
    organization: "Department of Social Services, National Redress Scheme",
    period: "2021 – 2022",
    location: "Australia",
    summary:
      "I coordinated work between the Commonwealth, states, and territories to expand redress for survivors of institutional child sexual abuse, and wrote briefs for senior executives and Attorneys-General.",
    deliverables: [],
    tags: ["National Redress", "Intergovernmental", "Briefing"],
    accent: "bg-amber-600",
  },
  {
    id: "parliamentary-library",
    title: "Intern",
    organization: "Parliamentary Library, Parliament of Australia",
    period: "2022",
    location: "Australia",
    summary:
      "I did research, social policy analysis, and briefings in the Library's Social Policy Division.",
    deliverables: [],
    tags: ["Parliamentary Research", "Social Policy", "Government"],
    accent: "bg-yellow-500",
  },
];
