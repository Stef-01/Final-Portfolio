/** Whose work it was. The experience pages sort and draw everything by it. */
export type Part = "led" | "own" | "team" | "advised";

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
  part: Part;
  /** Who else was on it and what was mine, in a sentence or two. */
  ownership: string;
  /** The same thing in a few words, for lists. */
  share: string;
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
    summary: "My thesis was on AI that helps clinicians prescribe by a patient's genes. Prof. Palaniappan was my advisor.",
    detail:
      "The thesis was on AI for gene-guided prescribing. In 2025 I was first author on a paper about what clinicians run into when they prescribe this way, and I'm working on a manuscript that compares what a language model writes with physicians' own notes.",
    deliverables: [
      "First-author paper in the Journal of Personalized Medicine, 2025",
      "Manuscript comparing a language model's output with physicians' notes",
      "Four talks in 2025, including Stanford Prevention Research Center grand rounds",
    ],
    tags: ["Pharmacogenomics", "Clinical AI", "LLM Evaluation"],
    part: "own",
    share: "My own thesis",
    ownership: "The thesis was mine, with Prof. Latha Palaniappan as my advisor. I was first of seven authors on the 2025 paper.",
    link: "/project/pgx-llm-copilot",
    featured: true,
  },
  {
    id: "nourish-lead",
    title: "Lead Research Coordinator",
    organization: "NOURISH / Stanford Prevention Research Center",
    period: "Dec 2025 – present",
    location: "USA",
    summary: "NOURISH is a nutrition program at Stanford Medicine. I lead parts of its AI research, and I'm lead author on its teaching-kitchen paper.",
    detail:
      "I coordinate the teaching-kitchen manuscript and the precision nutrition work for a community behavior-change program. I help with recruitment and keep the curriculum the same from one group to the next. On the AI side we're designing a copilot that helps people while they cook, and Healio wrote about it in 2026.",
    deliverables: [
      "Teaching-kitchen manuscript in preparation",
      "Help with recruitment, and keeping the curriculum consistent across cohorts",
      "Ways to measure behavior change",
      "Design of an AI cooking copilot",
    ],
    tags: ["Precision Nutrition", "Behavior Change", "Community Health"],
    part: "led",
    share: "Lead author, shared coordination",
    ownership:
      "I'm lead author on the teaching-kitchen paper. Recruitment is shared with the other coordinators, and I report to the Stanford investigators who run the study.",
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
      "I annotate tumor burden in EGFR cases for Prof. Summer Han's work on machine learning in lung cancer. For our 2026 paper we went through 592 radiology reports by hand and marked up 1,807 tumors in 312 patients. I also help turn what the model finds into something a clinician can use.",
    deliverables: [
      "Tumor burden annotation pipeline",
      "Analysis of the EGFR-mutation group",
      "Manuscript drafts",
    ],
    tags: ["Precision Oncology", "Clinical ML", "Annotation"],
    part: "team",
    share: "One of the research team",
    ownership:
      "I do annotation and analysis for Prof. Summer Han's group. I was one of 24 authors on the 2026 paper.",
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
    part: "led",
    share: "Led the student team",
    ownership: "I led the students, and with them the needs finding, the literature review, and the comparison of workflows. Microsoft and Stanford ran the whole project.",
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
    part: "team",
    share: "Co-author",
    ownership: "I co-wrote all three papers. On the tuberculosis one, another author and I contributed equally.",
  },
  {
    id: "who-goarn",
    title: "Research Consultant",
    organization: "WHO Global Outbreak Alert and Response Network",
    period: "Jan 2022 – Nov 2022",
    location: "Remote",
    summary: "I worked on the network's 2022–26 Strategic Plan, and on a review of how well it can respond to outbreaks.",
    detail:
      "I worked on GOARN's 2022–26 Strategic Plan and on a WPSAR paper that reviewed how well the network can respond to outbreaks. There was also a question of whether machine-learning methods from counterterrorism could help public health surveillance, and I looked into that.",
    deliverables: [
      "Contributions to the 2022–26 Strategic Plan",
      "WPSAR paper, published 2024",
      "Review of surveillance analytics",
    ],
    tags: ["Global Health", "Surveillance", "ML"],
    part: "team",
    share: "Drafted sections of the plan",
    ownership:
      "I drafted parts of the plan and reported to the network's secretariat in Geneva. There were five of us on the paper, and I was third.",
  },
];

export const industryRoles: Role[] = [
  {
    id: "coethia",
    title: "Partnerships and Strategy Officer",
    organization: "Coethia",
    period: "Ongoing",
    location: "Remote",
    summary: "Coethia puts fact-checked health information on social media. I do customer discovery, partnerships, and pitch decks for buyers.",
    detail: "Coethia is a public benefit corporation that a former FDA commissioner, Robert Califf, set up with a Stanford professor and students from my master's program. Health professionals and students check what's said about health online, and turn the evidence into posts people will read. I work on partnerships and strategy, which takes in product, technology, and procurement.",
    deliverables: [
      "Mock-ups of the Coethia Digest reports for partners, and customer discovery",
      "A medical consensus project with the technical team",
      "Pitch decks for procurement",
    ],
    tags: ["Partnerships", "Strategy", "Health Misinformation"],
    part: "team",
    share: "One of the team",
    ownership: "I do the partnerships and strategy. The medical consensus work I share with the technical team.",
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
    part: "own",
    share: "My own project",
    ownership: "I've done all of it so far, from the product and the AI to the restaurant side and the business model.",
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
    part: "team",
    share: "One of the team",
    ownership:
      "I was an intern on the venture's team, and worked on each of these with them and their clinical advisors.",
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
    part: "led",
    share: "Led the team of five",
    ownership: "I led the team, and worked on the prompts, the guideline logic, and how it fits the way a clinician prescribes.",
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
    part: "team",
    share: "One of a student team",
    ownership: "There was a team of us, all students, and we worked for Quality in Hospital Medicine in the Department of Medicine.",
  },
  {
    id: "aetherai-healthrex",
    title: "Student Project Manager",
    organization: "Aether AI · Stanford HealthREx",
    period: "Jan – Mar 2025",
    location: "USA",
    summary: "Could a clinical AI tool work as a business? I led the student team that looked into it.",
    detail:
      "This was with Aether AI and Stanford HealthREx. My student team looked at whether a clinical AI tool could work as a business. We asked what clinicians need from it, how to position it, and which rules it would have to meet.",
    deliverables: [
      "What clinicians need from it",
      "Commercial strategy and positioning",
      "Regulatory questions",
    ],
    tags: ["Clinical AI", "Commercial Strategy", "Consulting"],
    part: "led",
    share: "Led the student team",
    ownership: "I led the student team.",
  },
  {
    id: "microsoft-hfte-industry",
    title: "Student Project Manager",
    organization: "Healthcare from the Eye, Microsoft and Stanford Medicine",
    period: "Jan 2025 – present",
    location: "USA",
    summary: "A camera and AI that check the eye for damage from diabetes. My student team worked out how hospitals and clinics would run it.",
    detail:
      "You can read signs of health from a picture of the eye, and that's called oculomics. Healthcare from the Eye (HFTE) does it with AI. I led a student team, with Stanford Medicine and Microsoft, and we worked out how it would run in a real clinic and who would pay for it.",
    deliverables: [
      "Operations analysis",
      "Coordinating the student team",
      "Manuscript on how the device could disrupt current care",
    ],
    tags: ["Oculomics", "Health Systems", "Medical Devices"],
    part: "led",
    share: "Led the student team",
    ownership: "I led the student team, and directed the map of everyone the device would touch. Microsoft and Stanford ran the project, and Topcon was the imaging partner.",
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
    part: "led",
    share: "Led the hackathon team",
    ownership: "I led the team, and worked on the concept, the interaction design, and the build.",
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
    part: "advised",
    share: "Advisor to the founders",
    ownership: "I advise the founders. The company is theirs.",
  },
];

/** Projects with a page of their own. The Industry page shows them as projects,
 *  and the lists of every role need them as roles. */
export const projectRoles: Role[] = [
  {
    id: "meal-pairer",
    title: "Creator and Developer",
    organization: "NOURISH Meal Pairer, Stanford Medicine",
    period: "",
    location: "USA",
    summary: "An app that helps you balance the meal you're having. It's live on Stanford Medicine's site.",
    detail:
      "You name the dish you're having and the app suggests what to put next to it. I came up with it, designed it, wrote all of the code, and handed over a working version. Stanford Medicine has launched it as the Nourish Meal Explorer.",
    deliverables: [
      "An app that's live on Stanford Medicine's NOURISH site, and the source code of my original",
      "The pairing logic and the screens",
      "Keyboard and screen-reader support",
    ],
    tags: ["Product Engineering", "Nutrition", "Accessibility"],
    part: "own",
    share: "Designed and coded it",
    ownership: "The idea, the design, and the code I handed over are mine. The recipes on Stanford's site come from NOURISH and its dietitian.",
    link: "/project/nourish-meal-explorer",
  },
  {
    id: "swaad-lead",
    title: "Product Lead and Designer",
    organization: "SWAAD",
    period: "Ongoing",
    summary: "A prototype meal planner for Indian vegetarian families managing diabetes.",
    detail:
      "SWAAD is my own venture, and I've worked on it with members of the Indian community in Logan. It has a meal finder and two learning games, and anyone can try the prototype.",
    deliverables: [
      "A working prototype, designed in Figma",
      "A meal finder with six steps",
      "Two games that teach nutrition",
    ],
    tags: ["Nutrition", "Community Health", "UX Design"],
    part: "led",
    share: "Led the design",
    ownership: "I led it, and did the product design, the UX design, and the public health research.",
    link: "/project/swaad",
  },
  {
    id: "biodesign-service-designer",
    title: "Service Designer",
    organization: "Stanford Biodesign for Digital Health",
    period: "2025",
    location: "USA",
    summary: "An idea for the first week home after a child has their tonsils out.",
    detail:
      "Our team interviewed ENT surgeons, hospital staff, children, and parents, and designed an app for the parents and a penguin for the child. It's a concept, and it hasn't been clinically validated.",
    deliverables: [
      "Interviews and a need statement",
      "A map of recovery at home",
      "A plan for testing it in stages",
    ],
    tags: ["Service Design", "Digital Health", "Stanford Biodesign"],
    part: "team",
    share: "One of a student team",
    ownership: "I did the service design, as one of a student team.",
    link: "/project/ent-readmission-platform",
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
      "Stanford has a Health Consulting Group course, and I led the NOURISH project in it. The students had to work out how NOURISH could fit into the way Stanford Health Care's clinics run, and onto its food menu.",
    deliverables: [
      "Coached the student team every week",
      "Background materials, stakeholder context, and access to resources",
      "A final presentation on fitting NOURISH into clinical care and food service",
    ],
    tags: ["Teaching", "Health Consulting", "NOURISH"],
    part: "led",
    share: "Led the project",
    ownership: "I led the project and coached the team. The students did the consulting.",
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
      "I did this master's myself, in Community Health and Prevention Research (CHPR). Now I mentor students in it whose theses build on NOURISH's continuous glucose monitoring (CGM) study.",
    deliverables: [
      "Scoping projects and writing research plans",
      "Help with CGM study methods and data",
      "Reading drafts and giving feedback",
    ],
    tags: ["Thesis Mentoring", "CGM Research", "Precision Nutrition"],
    part: "advised",
    share: "Mentor",
    ownership: "I mentor the students. The theses are theirs.",
  },
  {
    id: "nourish-pfeme-curriculum",
    title: "Residency Curriculum Writer",
    organization: "NOURISH PFEME · Stanford Medicine",
    period: "Ongoing",
    location: "USA",
    summary: "A course that teaches family medicine residents how to talk to patients about food. I help design it, write it, and test it.",
    detail:
      "Most doctors don't get taught much about nutrition. This is a clinical skills curriculum for family medicine residents, on how to counsel a patient about diet. I write the content and lead on the design and the evaluation, with the rest of NOURISH.",
    deliverables: [
      "A clinical skills curriculum for family medicine residents",
      "Nutrition and behavior-change content",
      "Teaching-kitchen ideas adapted for clinical education",
    ],
    tags: ["Clinical Education", "Nutrition", "Curriculum Design"],
    part: "led",
    share: "Writer and design lead",
    ownership: "I lead this work for NOURISH, and design it with the rest of the team.",
    link: "/project/nourish-meal-explorer",
    featured: true,
  },
  {
    id: "tlia-entrepreneurship-bootcamp",
    title: "Program Lead",
    organization: "The Learning Innovation Academy (TLIA)",
    period: "2025",
    location: "Nigeria",
    summary: "A bootcamp on starting a company. You start with what you're curious about and you end with a pitch.",
    detail:
      "The Learning Innovation Academy works with gifted and neurodiverse young people in Nigeria, and I built and led an entrepreneurship bootcamp for them. First they map what they're curious about. Then they go and watch how customers work, score the problems they find, and run quick tests. By the end they have something they can pitch.",
    deliverables: [
      "The curriculum and the order it runs in",
      "Exercises on finding needs, scoring pain points, validation, and pitching",
      "Slides and teaching materials for founders",
    ],
    tags: ["Entrepreneurship Education", "Design Thinking", "Venture Building"],
    part: "led",
    share: "Designed and led it",
    ownership: "I designed the curriculum and led the bootcamp.",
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
      "Mostly that meant a meta-analysis or a scoping review. We went from the protocol to the PRISMA steps to the analysis, and I kept mentoring them until they had a first-author paper.",
    deliverables: [
      "Research methods teaching",
      "Help with meta-analyses and scoping reviews",
      "Mentoring toward first-author publication",
    ],
    tags: ["PhD Mentoring", "Meta-analysis", "Evidence Synthesis"],
    part: "own",
    share: "Teacher and mentor",
    ownership:
      "I taught and mentored them, and they wrote their own papers.",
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
    summary: "Why do preventive health checks happen in some Aboriginal and Torres Strait Islander clinics and not others? We looked at what helps.",
    detail:
      "I studied what gets in the way of preventive health checks for chronic disease in Aboriginal and Torres Strait Islander primary care, and what helps them happen.",
    deliverables: [
      "Realist review of what helps or stops preventive health checks",
      "Paper in Health Research Policy and Systems, 2025",
      "Posters at the CEI Summit (2023) and the Lowitja conference (2025)",
    ],
    tags: ["Implementation", "Indigenous Health", "Primary Care"],
    part: "team",
    share: "Second of 15 authors",
    ownership: "I was second of 15 authors on the paper.",
  },
  {
    id: "dss-ndis-outcomes",
    title: "Policy Officer",
    organization: "Department of Social Services, NDIS Outcomes and Research Strategy",
    period: "2022",
    location: "Australia",
    summary: "I helped set up a disability research advisory unit. I also wrote protocols for how policymakers and researchers work together.",
    detail:
      "The department was setting up a unit to advise it on disability research, and I helped with that. I wrote the protocols for how policymakers and researchers would work together. I also advised on turning research into practice, and sat on procurement panels.",
    deliverables: [
      "Protocols for partnerships between policymakers and researchers",
      "Support for a new disability research advisory unit",
      "Advice on knowledge translation, and seats on procurement panels",
    ],
    tags: ["NDIS", "Research Policy", "Knowledge Translation"],
    part: "own",
    share: "Wrote the protocols",
    ownership: "I wrote the protocols. Setting up the advisory unit was a team effort that I supported.",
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
      "Coordinated regulatory compliance with the Office of Best Practice Regulation",
      "Work on the October 2022 NDIS budget",
      "Ministerial briefs and new policy proposals",
    ],
    tags: ["NDIS", "Budget", "Ministerial Briefs"],
    part: "own",
    share: "Wrote briefs, ran compliance",
    ownership:
      "I wrote briefs and coordinated compliance. The budget was the whole department's work.",
  },
  {
    id: "dss-redress",
    title: "Policy Officer",
    organization: "Department of Social Services, National Redress Scheme",
    period: "2021 – 2022",
    location: "Australia",
    summary: "I worked with the states and territories to help more survivors of institutional child sexual abuse get redress.",
    detail:
      "The scheme gives redress to people who were sexually abused as children in institutions. We were working to expand it, and that meant a lot of coordinating between the Commonwealth, the states, and the territories. I wrote briefs for senior executives and Attorneys-General.",
    deliverables: [
      "Work across the Commonwealth, states, and territories",
      "Expanding redress for survivors of institutional child sexual abuse",
      "Briefs for senior executives and Attorneys-General",
    ],
    tags: ["National Redress", "Intergovernmental", "Briefing"],
    part: "team",
    share: "Wrote briefs, in a team",
    ownership: "The briefs were mine. Widening the scheme was the work of a team across every government involved.",
  },
  {
    id: "parliamentary-library",
    title: "Intern",
    organization: "Parliamentary Library, Parliament of Australia",
    period: "2021",
    location: "Australia",
    summary: "I wrote briefings on social policy for Parliament.",
    detail:
      "Members of Parliament can ask the Library for research. I was in its Social Policy Division, where I did research and analysis and wrote briefings.",
    deliverables: [
      "Research in the Social Policy Division",
      "Social policy analysis",
      "Briefings for Parliament",
    ],
    tags: ["Parliamentary Research", "Social Policy", "Government"],
    part: "own",
    share: "My own research, as an intern",
    ownership: "I was an intern, and I did my own research and writing.",
  },
];

// From Stefan's own role record. Most of these have no date on it, so none is shown.
export const communityRoles: Role[] = [
  {
    id: "stanford-anz-club",
    title: "Founding Executive and Treasurer",
    organization: "Australia and New Zealand Club at Stanford",
    period: "",
    location: "USA",
    summary: "I was on the founding executive of a club for Australians, New Zealanders, and their friends at Stanford.",
    detail: "I was on the club's founding executive and looked after its money.",
    deliverables: ["Helped start the club", "Looked after its money"],
    tags: ["Leadership", "Budgets"],
    part: "team",
    share: "Kept the accounts",
    ownership: "The accounts were mine. Starting the club was a group effort.",
  },
  {
    id: "hackathon-mentor",
    title: "Mentor",
    organization: "SCPKU Hackathon",
    period: "",
    summary: "I've mentored hackathon teams, including teams in India.",
    detail: "I mentored at the hackathon of the Stanford Center at Peking University (SCPKU), and I've mentored hackathon teams in India.",
    deliverables: ["Coaching student teams"],
    tags: ["Mentoring", "Hackathons"],
    part: "advised",
    share: "Mentor",
    ownership: "I mentored. The teams did the building.",
  },
  {
    id: "anu-bipoc-treasurer",
    title: "Treasurer",
    organization: "ANU BIPOC Department",
    period: "",
    location: "Australia",
    summary: "I was treasurer of a student department at the Australian National University.",
    detail: "I looked after the department's money.",
    deliverables: ["Looked after the department's money"],
    tags: ["Leadership", "Budgets"],
    part: "own",
    share: "Kept the accounts",
    ownership: "The accounts were mine.",
  },
  {
    id: "consulting-180",
    title: "Consultant",
    organization: "180 Degrees Consulting",
    period: "2022",
    location: "Australia",
    summary: "I advised a large education nonprofit on its financial strategy.",
    detail: "180 Degrees Consulting is a student group that consults for nonprofits. I advised a large education nonprofit on its financial strategy.",
    deliverables: ["Financial strategy for an education nonprofit"],
    tags: ["Consulting", "Nonprofit", "Finance"],
    part: "team",
    share: "One of a student team",
    ownership: "I was one of a student team.",
  },
  {
    id: "baxter-nursing-assistant",
    title: "Nursing Assistant",
    organization: "Baxter International, Belconnen Community Health",
    period: "",
    location: "Australia",
    summary: "I was a nursing assistant at a community health center in Canberra.",
    detail: "I was a nursing assistant at a community health center in Canberra.",
    deliverables: ["Patient care"],
    tags: ["Patient Care", "Community Health"],
    part: "team",
    share: "One of the care team",
    ownership: "I was one of the care team.",
  },
];

/** Every role once. Healthcare from the Eye is on two pages, so one copy is left out. */
export const roleGroups = [
  { title: "Research", roles: researchRoles },
  { title: "Industry", roles: [...industryRoles.filter((role) => role.id !== "microsoft-hfte-industry"), ...projectRoles] },
  { title: "Policy", roles: policyRoles },
  { title: "Teaching", roles: educationRoles },
  { title: "Community and earlier work", roles: communityRoles },
];
