import { pressByOutlet } from "./bio";
import { publications } from "./publications";
import { communityRoles, educationRoles, industryRoles, policyRoles, projectRoles, researchRoles } from "./roles";
import type { Part, Role } from "./roles";

/** One thing I did, and whose work it was. */
export interface Task {
    /** What I did, in a line. People see this first. */
    text: string;
    /** The specifics, behind "Details". */
    detail: string;
    part: Part;
    /** My title at the time. */
    role?: string;
    where: string;
    when?: string;
    /** How far the thing got: a design, a prototype, a working app. */
    stage?: string;
    link?: { label: string; to: string };
}

export interface Skill {
    /** The address: /experience/<id>. */
    id: string;
    name: string;
    /** The title search engines show. */
    searchTitle: string;
    description: string;
    /** One sentence under the title. */
    line: string;
    /** How much I've done, in plain facts from the tasks below. */
    level: string;
    tasks: Task[];
    methods: string[];
    /** The kinds of role it fits, written to be joined into one line. */
    jobs: string[];
}

const allRoles: Role[] = [...researchRoles, ...industryRoles, ...projectRoles, ...policyRoles, ...educationRoles, ...communityRoles];

/** Where and when come from the role record, so they can't drift apart. */
const at = (id: string): Pick<Task, "role" | "where" | "when"> => {
    const role = allRoles.find((entry) => entry.id === id);
    if (!role) throw new Error(`No role with the id ${id}`);
    return { role: role.title, where: role.organization, when: role.period || undefined };
};

const paper = (id: string): Pick<Task, "where" | "when" | "link"> => {
    const entry = publications.find((item) => item.id === id);
    if (!entry) throw new Error(`No paper with the id ${id}`);
    return {
        where: entry.journal.split(",")[0],
        when: String(entry.year),
        link: { label: "Read the paper", to: entry.paperUrl },
    };
};

const project = (id: string, label: string) => ({ link: { label, to: `/project/${id}` } });

export const skills: Skill[] = [
    {
        id: "product-management",
        name: "Product management",
        searchTitle: "Product management in health and AI",
        description:
            "Stefan Thottunkal's product work, task by task: leading the team on an AI prescribing assistant, coding a meal app for Stanford, and planning home dialysis in Nigeria.",
        line: "I find out what patients and clinicians need, and design health products around it.",
        level: "I've led student, hackathon, and community teams up to a prototype, interned in product management, and designed and coded an app that's now live at Stanford Medicine.",
        tasks: [
            {
                text: "Led a team of five on an AI prescribing assistant that came 7th of 3,500 teams.",
                detail: "GenieRX puts a patient's genes, the evidence, and a suggestion on one screen. We mapped how a clinician prescribes, designed the screens in Figma, and built the prompts around the CPIC guidelines on genes and drugs. The competition ran for ten weeks and four rounds.",
                part: "led",
                ...at("genierx-hsil"),
                stage: "Tested on made-up cases",
                ...project("pgx-llm-copilot", "See GenieRX"),
            },
            {
                text: "Ran the student team working out how a clinic could check eyes with AI.",
                detail: "I led the needs finding, the literature review, and the comparison with the specialist route, and I directed the map of everyone it would touch. We handed over a revenue model, an action plan in stages, and a paper on what people get wrong about the technology.",
                part: "led",
                ...at("microsoft-hfte"),
                stage: "A plan",
                ...project("healthcare-from-the-eye", "See Healthcare from the Eye"),
            },
            {
                text: "Led a student team's user research on a clinical AI tool.",
                detail: "We interviewed patients and clinicians about what they needed from it. Then we worked on how to position it, how it could be sold, and which rules it would have to meet.",
                part: "led",
                ...at("aetherai-healthrex"),
            },
            {
                text: "Led the design of a meal planner for Indian vegetarian families managing diabetes.",
                detail: "I was product lead, UX designer, and public health researcher on SWAAD, and I worked on it with members of the Indian community in Logan. The first design took four months in Figma. The prototype runs on React, Supabase, the OpenAI API, and Airtable, and it has a meal finder with six steps and two learning games.",
                part: "led",
                ...at("swaad-lead"),
                stage: "A prototype",
                ...project("swaad", "See SWAAD"),
            },
            {
                text: "Led a 48-hour build of a headset and muscle sensor for exercise before surgery.",
                detail: "We kept it to one use, prehab for the shoulder, so everything in the scene comes back to a movement you'd repeat. I worked on the concept, the interaction design, and the build. It won Social Good and came 3rd in brain–computer interfaces.",
                part: "led",
                ...at("stanford-xr"),
                stage: "A prototype",
                ...project("neuragility-xr-prehab", "See NeurAgility"),
            },
            {
                text: "Designed and coded a meal app that Stanford Medicine has launched.",
                detail: "The idea, the pairing logic, the screens, the accessibility work, and the code are all mine. It's built in Next.js, React, and TypeScript. I started from how people eat, built the smallest version that made sense, and then used it to find where people need more help. I handed it over, and it's now on the NOURISH site as the Nourish Meal Explorer.",
                part: "own",
                ...at("meal-pairer"),
                stage: "Live on Stanford's site",
                ...project("nourish-meal-explorer", "See Meal Pairer"),
            },
            {
                text: "Designed a dinner app, from the first screen to the business model.",
                detail: "For Casa I mapped a household's whole evening to find where people give up. Then I designed the app, a preference graph that learns what people like, the software a restaurant would run, and how it would all make money. It hasn't been built yet.",
                part: "own",
                ...at("casa"),
                stage: "A design, not built yet",
                ...project("casa", "See Casa"),
            },
            {
                text: "Worked as a product management intern on home dialysis in Nigeria.",
                detail: "I helped plan a pilot at four teaching hospitals, with the training, the supplies, and the support a patient would need at home. I also coordinated with the clinical advisors.",
                part: "team",
                ...at("adcem-seed"),
                stage: "A pilot plan",
                ...project("dialysis-device-gtm", "See the dialysis plan"),
            },
            {
                text: "Did the service design for an app that helps children recover from tonsil surgery.",
                detail: "Our student team interviewed ENT surgeons, hospital staff, children, and parents, and wrote a need statement before we designed anything. I worked on the steps from discharge to day seven, and on what the app should do when a parent logs something worrying.",
                part: "team",
                ...at("biodesign-service-designer"),
                stage: "A concept",
                ...project("ent-readmission-platform", "See PainGone PainGuin"),
            },
            {
                text: "I do customer discovery and mock-ups for a health information company.",
                detail: "I make mock-ups and interactive concepts of the Coethia Digest reports, so that partners have something to react to.",
                part: "team",
                ...at("coethia"),
                link: { label: "Visit Coethia", to: "https://www.coethia.com/" },
            },
            {
                text: "I advise an early-stage company on its product.",
                detail: "I write memos for NORA's founders on where the product and the clinical side should go.",
                part: "advised",
                ...at("nora"),
            },
        ],
        methods: [
            "Customer and clinician interviews",
            "Needs finding (Stanford Biodesign)",
            "Service blueprints",
            "Journey mapping",
            "Stakeholder mapping",
            "AI product design",
            "Figma",
            "React and TypeScript prototypes",
            "Accessible design",
            "Pilot planning",
        ],
        jobs: ["Product manager", "product lead on an AI or health team"],
    },
    {
        id: "health-policy",
        name: "Health and social policy",
        searchTitle: "Policy officer in Australia: health and social policy",
        description:
            "Stefan Thottunkal's policy work, task by task: ministerial briefs and budget proposals in the Australian government, WHO's outbreak network, and papers on regulating medical devices and AI.",
        line: "I've written for ministers, Attorneys-General, and Parliament in Australia, and for the World Health Organization.",
        level: "I was a policy officer in the Australian government, and I'm the only author of two policy papers.",
        tasks: [
            {
                text: "Wrote the protocols for how policymakers and researchers work together on disability.",
                detail: "This was in the outcomes and research team for the National Disability Insurance Scheme. I also advised on turning research into practice, and I sat on procurement panels.",
                part: "own",
                ...at("dss-ndis-outcomes"),
            },
            {
                text: "Wrote ministerial briefs and new policy proposals.",
                detail: "I was in the financial policy team for the National Disability Insurance Scheme, in the run-up to the October 2022 budget.",
                part: "own",
                ...at("dss-ndis-financial"),
            },
            {
                text: "Coordinated compliance for our proposals in the October 2022 budget.",
                detail: "I worked with the Office of Best Practice Regulation on compliance, and took its feedback back to our team.",
                part: "own",
                ...at("dss-ndis-financial"),
            },
            {
                text: "Wrote briefs for senior executives and Attorneys-General on redress for abuse survivors.",
                detail: "The briefs took complicated policy advice and put it in a form people could decide on.",
                part: "own",
                ...at("dss-redress"),
            },
            {
                text: "Researched social policy and wrote briefings for Parliament.",
                detail: "I was in the Parliamentary Library's Social Policy Division, through the Australian National Internships Program. I wrote recommendations for the recovery after COVID.",
                part: "own",
                ...at("parliamentary-library"),
            },
            {
                text: "Wrote a paper on Europe's medical device rules, and what the FDA could take from them.",
                detail: "It asks what stricter rules do to innovation and to who can get a device. I'm the only author.",
                part: "own",
                ...paper("medical-device-regulation"),
            },
            {
                text: "Wrote a biosecurity paper on AI, made-to-order DNA, and who should check the buyers.",
                detail: "It covers the screening tools we have, how someone could get around them, and what the US AI Action Plan could ask for. I'm the only author.",
                part: "own",
                ...paper("ai-viral-weapons"),
            },
            {
                text: "Worked with the states and territories to get redress to more abuse survivors.",
                detail: "I was in the National Redress Scheme's External Engagement Team. The scheme is for survivors of child sexual abuse in institutions.",
                part: "team",
                ...at("dss-redress"),
            },
            {
                text: "Helped set up a disability research advisory unit.",
                detail: "The unit was for the National Disability Insurance Scheme, and I supported the team that was establishing it.",
                part: "team",
                ...at("dss-ndis-outcomes"),
            },
            {
                text: "Drafted parts of the 2022–26 plan for WHO's outbreak network.",
                detail: "The Global Outbreak Alert and Response Network sends people and help when there's an outbreak. I drafted sections of its Strategic Plan and reported to its secretariat in Geneva.",
                part: "team",
                ...at("who-goarn"),
            },
            {
                text: "Co-wrote a review on how to regulate AI that diagnoses disease.",
                detail: "I was second of six authors. We went through recent progress and the policy changes that would keep it accountable.",
                part: "team",
                ...paper("ai-biomedical-diagnostics"),
            },
        ],
        methods: [
            "Ministerial briefs",
            "New policy proposals",
            "Regulatory compliance",
            "Work across governments",
            "Procurement panels",
            "Knowledge translation",
            "Strategic planning",
            "Policy research",
        ],
        jobs: ["Policy officer", "health policy analyst"],
    },
    {
        id: "strategy-consulting",
        name: "Strategy and consulting",
        searchTitle: "Health strategy, consulting, and startups",
        description:
            "Stefan Thottunkal's strategy work, task by task: revenue models, hospital consulting at Stanford, pitch decks, partnerships, and advising health startups.",
        line: "I work out if a health idea can pay for itself, who has to agree to it, and how to pitch it.",
        level: "I've led student teams on three health projects, and worked in teams for a hospital, a dialysis venture, and a health information company.",
        tasks: [
            {
                text: "Led the revenue model for AI eye checks in primary care.",
                detail: "The model is for a clinic that scans 15 to 30 people with diabetes a day. It takes in who pays, the billing codes (CPT 92229 and 92228), the camera lease, and the cloud. At the end a clinic has $267,000 to $562,000 a year before it pays staff. That's a projection, and no clinic has earned it yet.",
                part: "led",
                ...at("microsoft-hfte"),
                ...project("healthcare-from-the-eye", "See the numbers"),
            },
            {
                text: "Led a student project on whether a clinical AI tool could work as a business.",
                detail: "It covered what people need from the tool, the market, how to position it, and regulation.",
                part: "led",
                ...at("aetherai-healthrex"),
            },
            {
                text: "Directed GenieRX through Harvard's Venture Incubation Program.",
                detail: "It was a four-week course taught by venture capitalists and by faculty from Harvard Business School and the Harvard T.H. Chan School of Public Health.",
                part: "led",
                ...at("genierx-hsil"),
                ...project("pgx-llm-copilot", "See GenieRX"),
            },
            {
                text: "Coached student consultants on bringing NOURISH into Stanford's clinics and menus.",
                detail: "I met the team every week, gave them the background and the contacts they needed, and worked with them up to the final presentation.",
                part: "led",
                ...at("shcg-faculty-lead"),
            },
            {
                text: "Wrote the business model and pitch for Casa.",
                detail: "The money would come from meal kits, pantry items, software for restaurants, and work with food brands, and the first users would come through clinicians. These are assumptions I still have to test.",
                part: "own",
                ...at("casa"),
                ...project("casa", "See Casa"),
            },
            {
                text: "Worked on cutting medical readmissions at Stanford Hospital.",
                detail: "We interviewed frontline staff and leaders, went through survey results, reviewed the workflow, and then made our recommendations to Quality in Hospital Medicine.",
                part: "team",
                ...at("stanford-hospital-consulting"),
            },
            {
                text: "Worked on the financial models and partnership documents for a dialysis venture.",
                detail: "The documents say which company does what. I also worked on audits and on the supply chain, where the plan is to make the supplies in Nigeria and import only the raw materials.",
                part: "team",
                ...at("adcem-seed"),
                ...project("dialysis-device-gtm", "See the dialysis plan"),
            },
            {
                text: "I work on partnerships and write pitch decks for a health information company.",
                detail: "The decks are for organizations that might buy from Coethia, and I write the content that goes with them.",
                part: "team",
                ...at("coethia"),
                link: { label: "Visit Coethia", to: "https://www.coethia.com/" },
            },
            {
                text: "Advised a large education nonprofit on its finances.",
                detail: "I was a consultant on the financial strategy.",
                part: "team",
                ...at("consulting-180"),
            },
            {
                text: "I advise an early-stage company on fundraising and partners.",
                detail: "I help NORA's founders with the story they tell investors, introduce them to healthcare partners, and help scope the work that comes from it.",
                part: "advised",
                ...at("nora"),
            },
        ],
        methods: [
            "Revenue and financial models",
            "Reimbursement and billing codes",
            "Market and needs analysis",
            "Stakeholder interviews",
            "Survey analysis",
            "Workflow review",
            "Pitch decks",
            "Partnership documents",
            "Supply-chain planning",
            "Fundraising",
        ],
        jobs: ["Healthcare consultant", "strategy and partnerships lead"],
    },
    {
        id: "clinical-ai",
        name: "Clinical AI and precision medicine",
        searchTitle: "Clinical AI and precision medicine",
        description:
            "Stefan Thottunkal's clinical AI work, task by task: testing language models against experts, gene-guided prescribing, lung cancer data, and AI eye checks.",
        line: "I design AI for clinicians, test it against experts, and write up where it fails.",
        level: "I was first author on a paper and a conference paper on gene-guided prescribing, and led the team of five on an AI assistant for it.",
        tasks: [
            {
                text: "Led the test of a language model against an expert on gene-guided prescribing.",
                detail: "We ran GPT-4.5 in Stanford's SecureGPT, let it look things up in the CPIC guidelines, and had it write consult notes for made-up patients. An expert wrote notes for the same ones. People scored the model's notes 0.91 on average, and an AI judge gave them 0.71. It couldn't account for other drugs changing how your genes behave. I was first of ten authors.",
                part: "led",
                where: "1st International Online Conference on Personalized Medicine",
                when: "2025",
                link: { label: "Read the conference paper", to: "https://sciforum.net/paper/view/24984" },
            },
            {
                text: "Led a paper on what clinicians run into when they prescribe by a patient's genes.",
                detail: "The reports are too long, they can miss genes that matter, and they aren't linked to the health record. We said what to fix first. I was first of seven authors.",
                part: "led",
                ...paper("pharmacogenomics-clinicians"),
            },
            {
                text: "Led the team behind GenieRX, an AI prescribing assistant.",
                detail: "I worked on the prompts, the guideline logic, and the clinical workflow. A clinician can see where each suggestion came from and override it. So far we've only tested the idea on made-up cases.",
                part: "led",
                ...at("genierx-hsil"),
                ...project("pgx-llm-copilot", "See GenieRX"),
            },
            {
                text: "I lead parts of the AI research at Stanford's nutrition program.",
                detail: "We're working on a cooking copilot that helps you step by step while you're at the stove. There was a story about it in Healio in May 2026.",
                part: "led",
                ...at("nourish-lead"),
                link: { label: "Read the Healio story", to: pressByOutlet("Healio").url },
            },
            {
                text: "Led the plan for getting AI eye checks into primary care.",
                detail: "The AI can already grade a scan. We worked on what happens around it, like who takes the picture, how the result gets into the health record, and when a person is referred.",
                part: "led",
                ...at("microsoft-hfte"),
                ...project("healthcare-from-the-eye", "See Healthcare from the Eye"),
            },
            {
                text: "Wrote my master's thesis on AI for gene-guided prescribing.",
                detail: "Prof. Latha Palaniappan was my advisor. I presented the work at Stanford Prevention Research Center grand rounds.",
                part: "own",
                ...at("pgx-thesis"),
            },
            {
                text: "Designed a recommendation engine that learns what a household will cook.",
                detail: "In Casa, a language model turns what people say they like into preferences, and a preference graph learns from what they order and skip. It's a design, and it hasn't been built yet.",
                part: "own",
                ...at("casa"),
                ...project("casa", "See Casa"),
            },
            {
                text: "I mark up tumors in scan reports for lung cancer research.",
                detail: "For our 2026 paper we went through 592 radiology reports by hand and marked up 1,807 tumors in 312 patients. I've also worked on the analysis of patients with an EGFR mutation and on manuscript drafts. I was one of 24 authors.",
                part: "team",
                ...at("han-lab"),
                link: { label: "Read the paper", to: "https://ascopubs.org/doi/10.1200/PO-25-00884" },
            },
            {
                text: "Co-wrote a review of AI that diagnoses disease.",
                detail: "There were six of us, and I was second author. We went through the recent advances, and who should be liable when the AI gets it wrong.",
                part: "team",
                ...paper("ai-biomedical-diagnostics"),
            },
        ],
        methods: [
            "Testing LLMs against experts",
            "Human and AI scoring",
            "Retrieval from clinical guidelines",
            "Prompt design",
            "CPIC guidelines",
            "Decision-support design",
            "Annotating radiology reports",
            "Clinical workflow mapping",
        ],
        jobs: ["Clinical AI researcher", "AI evaluation lead"],
    },
    {
        id: "epidemiology",
        name: "Epidemiology and evidence reviews",
        searchTitle: "Epidemiology and evidence synthesis",
        description:
            "Stefan Thottunkal's research methods, task by task: meta-analyses, realist and scoping reviews, a 120,000-person cancer pain study, and teaching PhD students.",
        line: `I've worked on ${publications.length} papers, from meta-analyses to a study of 120,000 people, and I've taught the methods too.`,
        level: "I'm a co-author on two meta-analyses, and I've taught PhD students how to do them.",
        tasks: [
            {
                text: "I'm lead author on a teaching-kitchen study, and I coordinate the research.",
                detail: "I help with recruitment, keep the curriculum the same from one group to the next, work on how to measure behavior change, and report to the investigators. The paper is in preparation.",
                part: "led",
                ...at("nourish-lead"),
            },
            {
                text: "Led a scoping review of what drives chronic disease in marginalized communities.",
                detail: "I was first of ten authors, and I presented it at the AMSA Global Health Conference.",
                part: "led",
                where: "AMSA Global Health Conference",
                when: "2024",
                link: { label: "See my talks", to: "/presentations" },
            },
            {
                text: "Taught PhD students to do meta-analyses and scoping reviews.",
                detail: "I took them through the protocol, the PRISMA steps, and the analysis, and up to a first-author paper.",
                part: "own",
                ...at("anu-phd-student-teaching"),
            },
            {
                text: "Studied why young Australians use e-cigarettes.",
                detail: "I did this as an undergraduate, and I'm the only author.",
                part: "own",
                ...paper("ecigarette-young-adults"),
            },
            {
                text: "Worked on a meta-analysis of tuberculosis outside the lungs in Africa.",
                detail: "We pooled 68 studies of 271,073 people. I was fourth of nine authors and contributed equally with the third.",
                part: "team",
                ...paper("extrapulmonary-tb-africa"),
            },
            {
                text: "Worked on a meta-analysis of bacterial diarrhea in young children.",
                detail: "It covers 84 studies in low- and middle-income countries. I was third of seven authors.",
                part: "team",
                ...paper("childhood-diarrhoea-lmics"),
            },
            {
                text: "Worked on a study of pain after cancer in more than 120,000 people.",
                detail: "It compares 16,053 cancer survivors with 106,345 people who haven't had cancer. I was one of 16 authors.",
                part: "team",
                ...paper("cancer-pain-daily-living"),
            },
            {
                text: "Reviewed what helps health checks happen in Indigenous primary care.",
                detail: "It started as a realist review and was published as an evidence map. I was second of 15 authors, and I presented it at two conferences.",
                part: "team",
                ...paper("indigenous-health-checks"),
            },
        ],
        methods: [
            "Meta-analysis",
            "Systematic and scoping reviews",
            "Realist reviews",
            "PRISMA",
            "Cohort data",
            "Qualitative research",
            "Study recruitment",
            "Research protocols",
        ],
        jobs: ["Research coordinator", "evidence synthesis researcher"],
    },
    {
        id: "global-health",
        name: "Global health and implementation",
        searchTitle: "Global health and implementation science",
        description:
            "Stefan Thottunkal's global health work, task by task: home dialysis in Nigeria, WHO's outbreak network, and health checks in Aboriginal and Torres Strait Islander primary care.",
        line: "I work on getting care to people who are usually the last to get it.",
        level: "I've led a bootcamp in Nigeria, and worked in teams on home dialysis, outbreaks, and Indigenous primary care.",
        tasks: [
            {
                text: "Led a bootcamp for new founders in Nigeria.",
                detail: "I designed all of it. Students map what they're curious about and go and watch how customers work. They score the problems they find, run quick tests, and finish with a pitch.",
                part: "led",
                ...at("tlia-entrepreneurship-bootcamp"),
                link: { label: "See the curriculum", to: "/education" },
            },
            {
                text: "Led a project on bringing culturally tailored food into Stanford's clinics and menus.",
                detail: "It was part of Stanford's Health Consulting Group course. I coached the students every week while they worked out how NOURISH could fit in the clinics and the hospital's food service.",
                part: "led",
                ...at("shcg-faculty-lead"),
            },
            {
                text: "Led a meal planner made with the Indian community in Logan.",
                detail: "SWAAD starts with the food you already eat and can buy nearby. The prototype works, but I don't have health results from it yet.",
                part: "led",
                ...at("swaad-lead"),
                ...project("swaad", "See SWAAD"),
            },
            {
                text: "Helped design a study of home dialysis at four Nigerian teaching hospitals.",
                detail: "The plan is for 24 to 32 patients in Lagos, Enugu, and Kano, followed for 20 to 26 weeks. We'd look at infections, survival, quality of life, and cost. It hasn't started.",
                part: "team",
                ...at("adcem-seed"),
                ...project("dialysis-device-gtm", "See the dialysis plan"),
            },
            {
                text: "Studied what helps health checks happen in Aboriginal and Torres Strait Islander primary care.",
                detail: "What helps is strong clinic leaders, Indigenous partners and staff, and a ride to the clinic. What gets in the way is too few staff, too little room, and a fear of stigma.",
                part: "team",
                ...at("anu-atsi-implementation"),
                link: { label: "Read the paper", to: "https://doi.org/10.1186/s12961-025-01325-9" },
            },
            {
                text: "Reviewed how ready outbreak teams are in two WHO regions.",
                detail: "We looked at South-East Asia and the Western Pacific. I was third of five authors.",
                part: "team",
                ...at("who-goarn"),
                link: {
                    label: "Read the paper",
                    to: "https://ojs.wpro.who.int/ojs/index.php/wpsar/article/view/1109/1197",
                },
            },
            {
                text: "Mentored hackathon teams, including in India.",
                detail: "I mentored at the hackathon of the Stanford Center at Peking University as well.",
                part: "advised",
                ...at("hackathon-mentor"),
            },
        ],
        methods: [
            "Implementation science",
            "Feasibility and pilot studies",
            "Community co-design",
            "Training and rollout plans",
            "Local supply chains",
            "Outbreak readiness",
            "Evidence mapping",
        ],
        jobs: ["Global health project manager", "implementation researcher"],
    },
    {
        id: "medical-devices",
        name: "Medical devices and regulation",
        searchTitle: "Medical devices and regulation",
        description:
            "Stefan Thottunkal's medical device work, task by task: EU and FDA rules, an AI eye camera, home dialysis supplies, and Stanford Biodesign.",
        line: "I look at the rules a device has to pass, who'd pay for it, and who'd have to run it.",
        level: "I've led one student team and one hackathon team on devices, and I'm the only author of a paper on device rules.",
        tasks: [
            {
                text: "Led the plan for putting an AI eye camera in primary care clinics.",
                detail: "A camera can have FDA clearance and still not fit how a clinic runs. We went through who takes the picture, the IT, the lease, and the billing code for a scan that AI reads.",
                part: "led",
                ...at("microsoft-hfte"),
                ...project("healthcare-from-the-eye", "See Healthcare from the Eye"),
            },
            {
                text: "Led the build of a headset that responds to your muscles.",
                detail: "OpenBCI sensors pick up electrical activity in the shoulder and drive an XR scene. It's a hackathon prototype, and it hasn't been tested with patients.",
                part: "led",
                ...at("stanford-xr"),
                ...project("neuragility-xr-prehab", "See NeurAgility"),
            },
            {
                text: "Led the look at what rules a clinical AI tool would have to meet.",
                detail: "It was one part of a student project on whether the tool could work commercially.",
                part: "led",
                ...at("aetherai-healthrex"),
            },
            {
                text: "Wrote a paper on Europe's 2017 device rules and the FDA.",
                detail: "It asks how a regulator can protect patients and still leave room for new devices and fair access. I'm the only author.",
                part: "own",
                ...paper("medical-device-regulation"),
            },
            {
                text: "Worked on making dialysis supplies in Nigeria.",
                detail: "That means dialyzers, catheters, bicarbonate powders, fistula needles, and bloodlines. I worked on what it would cost, the supply chain, and the home version of the therapy.",
                part: "team",
                ...at("adcem-seed"),
                ...project("dialysis-device-gtm", "See the dialysis plan"),
            },
            {
                text: "Took a need from interviews to a concept in Stanford Biodesign.",
                detail: "It's a ten-week course you have to apply for. We found the need, screened ideas against it, mapped who gains, and planned how to test the one we kept.",
                part: "team",
                ...at("biodesign-service-designer"),
                ...project("ent-readmission-platform", "See PainGone PainGuin"),
            },
        ],
        methods: [
            "EU Medical Device Regulation 2017",
            "FDA policy",
            "Stanford Biodesign",
            "Reimbursement and CPT codes",
            "Local manufacturing",
            "Validation plans",
            "Wearable sensors",
        ],
        jobs: ["Digital health product manager", "medical device policy researcher"],
    },
    {
        id: "teaching",
        name: "Teaching and mentoring",
        searchTitle: "Teaching, mentoring, and curriculum design",
        description:
            "Stefan Thottunkal's teaching, task by task: a curriculum for family medicine residents, thesis mentoring at Stanford, PhD research methods, and a founders' bootcamp.",
        line: "I've taught PhD students, coached student consultants, and built courses for new doctors and new founders.",
        level: "I've led a course project at Stanford and a bootcamp in Nigeria, and taught PhD students in Australia.",
        tasks: [
            {
                text: "I write a nutrition counseling course for family medicine residents, and lead the design.",
                detail: "I write the content and lead on the design and the evaluation, with the rest of NOURISH. It teaches residents how to talk to a patient about diet.",
                part: "led",
                ...at("nourish-pfeme-curriculum"),
            },
            {
                text: "Led a student consulting project at Stanford.",
                detail: "I coached the team every week, and gave them background, contacts, and resources.",
                part: "led",
                ...at("shcg-faculty-lead"),
            },
            {
                text: "Designed and led an entrepreneurship bootcamp in Nigeria.",
                detail: "I made the curriculum, the exercises, and the slides, and taught it.",
                part: "led",
                ...at("tlia-entrepreneurship-bootcamp"),
                link: { label: "See the curriculum", to: "/education" },
            },
            {
                text: "I mentor master's students on their theses.",
                detail: "Their theses build on NOURISH's glucose-monitoring study. I help them scope the project and plan the research, then with the methods and data, and I read their drafts.",
                part: "advised",
                ...at("chpr-thesis-mentor"),
            },
            {
                text: "Taught PhD students to combine studies and get published.",
                detail: "I taught research methods and mentored students up to a first-author paper.",
                part: "own",
                ...at("anu-phd-student-teaching"),
            },
            {
                text: "Mentored hackathon teams, including in India.",
                detail: "I mentored at the hackathon of the Stanford Center at Peking University as well.",
                part: "advised",
                ...at("hackathon-mentor"),
            },
        ],
        methods: [
            "Curriculum design",
            "Research methods teaching",
            "Thesis mentoring",
            "Team coaching",
            "Design thinking",
            "Teaching materials",
            "Course evaluation",
        ],
        jobs: ["Curriculum designer", "research mentor"],
    },
];

/** How each part is named, in the order the pages show them. */
export const parts: Array<{ part: Part; label: string; title: string }> = [
    { part: "led", label: "I led it", title: "As the lead" },
    { part: "own", label: "My own work", title: "My own work" },
    { part: "team", label: "In a team", title: "In a team" },
    { part: "advised", label: "As an advisor", title: "As an advisor or mentor" },
];

export const partLabel = (part: Part) => parts.find((entry) => entry.part === part)?.label ?? "";

/** Led, or my own work: the filled dots. */
export const isMine = (part: Part) => part === "led" || part === "own";

export const countsOf = ({ tasks }: Skill) => {
    const mine = tasks.filter((task) => isMine(task.part)).length;
    return { mine, shared: tasks.length - mine };
};

/** "Led 5, did 2 myself, 4 with others": the record in one line. */
export const tally = ({ tasks }: Skill) => {
    const count = (test: (part: Part) => boolean) => tasks.filter((task) => test(task.part)).length;
    const led = count((part) => part === "led");
    const own = count((part) => part === "own");
    const shared = count((part) => !isMine(part));
    return [led && `led ${led}`, own && `did ${own} myself`, shared && `${shared} with others`]
        .filter(Boolean)
        .join(", ")
        .replace(/^./, (first) => first.toUpperCase());
};
