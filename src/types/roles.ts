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
    id: "pgx-thesis",
    title: "Master's Thesis Researcher",
    organization: "Pharmacogenomics, Stanford School of Medicine",
    period: "2025 – 2026",
    location: "USA",
    summary: "My thesis is on AI that helps clinicians prescribe by a patient's genes. Prof. Palaniappan is my advisor.",
    detail:
      "The thesis is on AI for gene-guided prescribing. In 2025 I was first author on a paper about what clinicians run into when they prescribe this way, and I'm working on a manuscript that compares what a language model writes with physicians' own notes.",
    deliverables: [
      "First-author paper in the Journal of Personalized Medicine, 2025",
      "Manuscript comparing a language model's output with physicians' notes",
      "Three talks in 2025, including Stanford Prevention Research Center grand rounds",
    ],
    tags: ["Pharmacogenomics", "Clinical AI", "LLM Evaluation"],
    link: "/project/pgx-llm-copilot",
    featured: true,
  },
  {
    id: "nourish-lead",
    title: "Lead Research Coordinator",
    organization: "NOURISH / Stanford Prevention Research Center",
    period: "Dec 2025 – present",
    location: "USA",
    summary: "NOURISH is a nutrition program at Stanford Medicine. I'm writing its teaching-kitchen paper as lead author, and I run recruitment.",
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
    summary: "Machine learning for lung cancer. I label how much tumor each patient has.",
    detail:
      "I annotate tumor burden in EGFR cases for Prof. Summer Han's work on machine learning in lung cancer. I also help turn what the model finds into something a clinician can use.",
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
    organization: "Healthcare from the Eye, Microsoft and Stanford Medicine",
    period: "Jan 2025 – present",
    location: "USA",
    summary: "A camera and AI that check the eye for damage from diabetes. I led the student team working out how clinics would use it.",
    detail:
      "Oculomics is when you read signs of health from the eye. I led a student team that looked at how an oculomics device would run in a health system, and I contributed to a manuscript on what it could do in ophthalmology and primary care.",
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
      "My work here was on preventive chronic-disease care for Aboriginal people, a TB meta-analysis, and cancer symptom burden, and I mentored PhD students through to publication.",
    deliverables: [
      "3 peer-reviewed publications",
      "Meta-analysis protocols and PRISMA workflows",
      "PhD students mentored toward first-author papers",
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
      "I worked on GOARN's 2022–26 Strategic Plan and on a WPSAR paper that reviewed how well the network can respond to outbreaks. There was also a question of whether machine-learning methods from counterterrorism could help public health surveillance, and I looked into that.",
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
    summary: "I do customer discovery, work on a medical consensus project, and write pitch decks for buyers.",
    detail: "I work on partnerships and strategy, which takes in product, technology, and procurement.",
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
    summary: "A design for a free app that plans weeknight dinners. Local restaurants would make the kits.",
    detail:
      "You'd give Casa a craving or a photo and it'd take you all the way to a cooked meal, using kits from local restaurants. I founded it, and I've designed the product, the AI, and the business model. It hasn't been built yet.",
    deliverables: [
      "Designs for a craving parser and a pairing engine",
      "Step-by-step cooking screens",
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
      "I was a Stanford Seed intern with the Adcem Fidson joint venture, and we were working out how to make dialysis supplies in Nigeria and how to offer a kind of dialysis patients can do at home, called CR-CAPD. Part of what I did was help plan a pilot at four teaching hospitals.",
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
    organization: "Harvard Health Systems Innovation Lab",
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
      "Stanford Hospital wanted to cut medical readmissions, and I was on the Stanford Health Consulting Group team that looked into how. Before we recommended anything we interviewed people, went through survey results, and reviewed the workflow.",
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
      "I led a student project with Aether AI and Stanford HealthREx on whether a clinical AI tool could work commercially. It covered what clinicians need from the tool, how to position it, and the regulatory questions it would face.",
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
    organization: "Healthcare from the Eye, Microsoft and Stanford Medicine",
    period: "Jan 2025 – present",
    location: "USA",
    summary: "A camera and AI that check the eye for damage from diabetes. My student team worked out how hospitals and clinics would run it.",
    detail:
      "Healthcare from the Eye (HFTE) uses imaging and AI to read signs of health from the eye, which is called oculomics. I led a student team, with Stanford Medicine and Microsoft, that worked out how it would run in real health systems, from workflow to reimbursement.",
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
      "At Stanford XR Hack the Bay in 2024 I led the team that built NeurAgility, which is a prehab prototype that uses XR and a wearable sensor. We won Social Good, placed 3rd in brain–computer interfaces, and were overall finalists.",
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
      "NORA is an early-stage company that I advise on product and clinical strategy, fundraising, and partnerships.",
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
      "In Stanford's Health Consulting Group course I led the NOURISH project, and our student consultants had to work out how it could fit into Stanford Health Care's clinical workflow and its food menu.",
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
    organization: "Stanford Community Health and Prevention Research master's",
    period: "Nov 2026 – present",
    location: "USA",
    summary: "I mentor master's theses that build on the NOURISH glucose-monitoring study.",
    detail:
      "I did the Community Health and Prevention Research (CHPR) master's at Stanford myself, and now I mentor students in it whose theses build on the NOURISH continuous glucose monitoring (CGM) study.",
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
      "NOURISH PFEME has a residency curriculum and I'm the one writing it, so that clinicians in training get nutrition and behavior-change principles in a form they can use.",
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
      "I built and led a hands-on entrepreneurship bootcamp in Nigeria for TLIA's creative savants. They start by mapping what they're curious about, then watch how customers work, score the problems they find, and run quick tests, and by the end they have a thesis they can pitch.",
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
      "I taught PhD students how to do evidence synthesis and mentored them from the meta-analysis through to a first-author paper.",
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
      "I studied what gets in the way of preventive health checks for chronic disease in Aboriginal and Torres Strait Islander primary care, and what helps them happen.",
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
    summary: "I helped set up a disability research advisory unit. I also wrote protocols for how policymakers and researchers work together.",
    detail:
      "I helped set up a disability research advisory unit, and I wrote the protocols for how policymakers and researchers would work together. I was also there to advise on turning research into practice, and I sat on procurement panels.",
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
      "During the October 2022 NDIS budget it was my job to coordinate with the Office of Best Practice Regulation so that our policy proposals complied, and I wrote ministerial briefs and new proposals as well.",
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
    summary: "I worked with the states and territories to help more survivors of institutional child sexual abuse get redress.",
    detail:
      "The scheme gives redress to survivors of institutional child sexual abuse, and we were working to expand it. That meant coordinating between the Commonwealth, states, and territories, and I wrote briefs for senior executives and Attorneys-General.",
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
      "I did research and social policy analysis in the Library's Social Policy Division, and I wrote briefings.",
    deliverables: [
      "Research in the Social Policy Division",
      "Social policy analysis",
      "Briefings for Parliament",
    ],
    tags: ["Parliamentary Research", "Social Policy", "Government"],
  },
];
