import casaCover from "../assets/covers/casa.svg";
import dialysisCover from "../assets/covers/dialysis.svg";
import eyeCover from "../assets/covers/eye.svg";
import neuragilityCover from "../assets/covers/neuragility.svg";
import nourishCover from "../assets/covers/nourish.svg";
import penguinCover from "../assets/covers/penguin.svg";
import pgxCover from "../assets/covers/pgx.svg";
import swaadCover from "../assets/covers/swaad.svg";
import swaadBranding from "../assets/swaad-branding.webp";
import swaadGame from "../assets/swaad-game.webp";
import swaadMealExplorer from "../assets/swaad-recipe-finder.webp";
import swaadNutriserve from "../assets/swaad-nutriserve.webp";
import hfteDeviceWorkflow from "../assets/hfte/hfte-device-and-diagnostic-workflow.webp";
import hfteNeed from "../assets/hfte/hfte-diabetic-retinopathy-need.webp";
import entDischargeResearch from "../assets/ent/ent-discharge-research.webp";
import entGapAnalysis from "../assets/ent/ent-gap-analysis.webp";
import entNeedStatement from "../assets/ent/ent-need-statement.webp";
import entPainGonePainGuinConcept from "../assets/ent/ent-paingone-painguin-concept.webp";
import entPathToPayment from "../assets/ent/ent-path-to-payment.webp";
import entProductWorkflow from "../assets/ent/ent-product-workflow.webp";
import entValueProposition from "../assets/ent/ent-value-proposition.webp";
import stanfordBiodesignClassroom from "../assets/ent/stanford-biodesign-digital-health-classroom.webp";
import stanfordBiodesignProcess from "../assets/ent/stanford-biodesign-process.webp";
import nourishDishDetail from "../assets/nourish/nourish-dish-detail.webp";
import nourishGeneratedPairing from "../assets/nourish/nourish-generated-pairing.webp";
import nourishMealDiscovery from "../assets/nourish/nourish-meal-discovery.webp";
import nourishMobileDiscovery from "../assets/nourish/nourish-mobile-discovery.webp";
import nourishPlateBalance from "../assets/nourish/nourish-plate-balance.webp";
import nourishShareablePlate from "../assets/nourish/nourish-shareable-plate.webp";
import neuragilityHero from "../assets/neuragility/neuragility-hero.webp";
import neuragilityMovementDemo from "../assets/neuragility/neuragility-movement-demo.webp";
import neuragilityShoulderContext from "../assets/neuragility/neuragility-shoulder-context.webp";
import neuragilitySignalActivation from "../assets/neuragility/neuragility-signal-activation.webp";
import neuragilitySignalBaseline from "../assets/neuragility/neuragility-signal-baseline.webp";
import neuragilityWearable from "../assets/neuragility/neuragility-wearable.webp";
import neuragilityXrTraining from "../assets/neuragility/neuragility-xr-training.webp";
import casaAiInputs from "../assets/casa/casa-ai-inputs.webp";
import casaAiIntelligenceLoop from "../assets/casa/casa-ai-intelligence-loop.webp";
import casaBusinessModel from "../assets/casa/casa-business-model.webp";
import casaGoToMarket from "../assets/casa/casa-go-to-market.png";
import casaIntentToDinnerGap from "../assets/casa/casa-intent-to-dinner-gap.png";
import casaProductStack from "../assets/casa/casa-product-stack.png";
import casaRestaurantCapacity from "../assets/casa/casa-restaurant-capacity.png";
import casaSolutionPillars from "../assets/casa/casa-solution-pillars.webp";
import casaTwoSidedProblem from "../assets/casa/casa-two-sided-problem.webp";
import casaUnderstandMatchDeliver from "../assets/casa/casa-understand-match-deliver.png";

export interface ProjectPoint {
    title: string;
    text: string;
}

export interface ProjectSection {
    title: string;
    /** A few short, concrete lines. The full account is in writeups.ts. Leave
     *  it empty and only the picture shows, at the end of the case study. */
    story: string[];
    media?: ProjectMedia;
}

export interface ProjectMedia {
    src: string;
    alt: string;
    caption: string;
    /** Shows the picture before the case study is opened. */
    upFront?: boolean;
    fit?: "cover" | "contain";
    aspect?: "4/3" | "16/9" | "8/5" | "9/16";
}

export interface ProjectVideo {
    src: string;
    poster?: string;
    title: string;
    caption: string;
}

export interface ProjectLink {
    label: string;
    url: string;
    /** Label for the small button that follows the reader down the page, for something live they can try. */
    follows?: string;
}

/** Two ways of doing the same thing, step by step. */
export interface ProjectRoutes {
    kind: "routes";
    title: string;
    routes: Array<{ name: string; steps: string[]; end?: string }>;
    note?: string;
}

/** Labels and amounts, one to a line. The last line can be the total. */
export interface ProjectLedger {
    kind: "ledger";
    title: string;
    rows: Array<{ label: string; value: string; total?: boolean }>;
    note?: string;
}

export type ProjectFigure = ProjectRoutes | ProjectLedger;

/** What the page shows first. Keep each line under about 20 words: the rest of
 *  the record below is the case study, one click away. */
export interface ProjectBrief {
    role: string;
    /** What I did myself, in one or two sentences. */
    did: string;
    when: string;
    with: string;
    result: string;
    status?: string;
    points: ProjectPoint[];
}

export interface Project {
    id: string;
    title: string;
    subtitle: string;
    brief: ProjectBrief;
    description: string;
    /** The project's drawing, from scripts/covers.mjs. */
    cover: string;
    tags: string[];
    role: string;
    client: string;
    tools: string[];
    outcome: string;
    sections: ProjectSection[];
    /** Drawn by the site, ahead of the pictures. */
    figures?: ProjectFigure[];
    media: ProjectMedia[];
    mediaHeading?: string;
    video?: ProjectVideo;
    links?: ProjectLink[];
}

export const projects: Project[] = [
    {
        id: "pgx-llm-copilot",
        title: "GenieRX",
        subtitle: "An AI assistant for prescribing by a patient's genes, built for a Harvard competition.",
        brief: {
            role: "Team leader, then director",
            did: "I led our team of five through the competition, then directed GenieRX in the incubation program.",
            when: "April–June 2025",
            with: "Harvard Health Systems Innovation Lab, Stanford Medicine",
            result: "2nd in the US and 7th of 3,500 teams worldwide, then a place in Harvard's Venture Incubation Program.",
            status: "So far we've only tested the idea on made-up cases.",
            points: [
                { title: "Good evidence, hard to find in time", text: "There's plenty of guidance on genes and drugs. Nobody has time to read it in the middle of an appointment." },
                { title: "Everything on one screen", text: "We designed it to show the patient on one side, with the evidence and a suggestion next to them." },
                { title: "The clinician has the last word", text: "If you don't agree with a suggestion, you can see where it came from and ignore it." },
            ],
        },
        description: "GenieRX takes a patient's genotype and turns it into safer prescribing for common medications. I led the team of five that built it at the Harvard HSIL hackathon.",
        cover: pgxCover,
        tags: ["Pharmacogenomics", "Clinical Decision Support", "LLM"],
        role: "GenieRX team leader, later director (Harvard HSIL); researcher in pharmacogenomic decision support (Stanford Medicine)",
        client: "Harvard Health Systems Innovation Lab · Stanford Medicine",
        tools: ["LLM prompting", "CPIC guideline logic", "Clinical workflow mapping", "Figma"],
        outcome: "We came 2nd nationally and 7th of 3,500 teams worldwide, and after that I directed GenieRX through the lab's Venture Incubation Program. The clinical workflow draws on Stanford research into prescribing with CPIC guidelines.",
        links: [
            { label: "Read my paper", url: "https://doi.org/10.3390/jpm15070294" },
            { label: "Conference paper", url: "https://sciforum.net/paper/view/24984" },
        ],
        sections: [
            {
                title: "Why genes matter",
                story: [
                    "Two people can take the same dose of the same drug and one of them does badly on it, because of their genes. There are guidelines on what to do about that for a lot of common drugs, but it's hard to go and find them with a patient in front of you.",
                ],
            },
            {
                title: "How it works",
                story: [
                    "You put in the patient's genotype. GenieRX puts the patient's context and the evidence on one screen with a recommended action, and that might be a different dose or a different drug. You can see where it got that from and what you'd be trading off, and you can override it.",
                ],
            },
            {
                title: "The competition",
                story: [
                    "It ran for ten weeks and four rounds. Coming 7th got us into a four-week course taught by venture capitalists and by faculty from Harvard's business and public health schools.",
                ],
            },
            {
                title: "The research behind it",
                story: [
                    "In 2025 I was first author on a paper about what clinicians run into when they prescribe this way. The gene test reports are too long and they aren't linked to the health record, and they can miss genes that matter.",
                ],
            },
            {
                title: "Does it work?",
                story: [
                    "At Stanford we gave GPT-4.5 the prescribing guidelines and a set of made-up cases, and compared its notes with an expert's. People scored the notes 0.91 on average. An AI judge was tougher and gave them 0.71.",
                    "It still had trouble when a drug depends on more than one gene. We're working with real patient data now.",
                ],
            },
        ],
        media: [],
    },
    {
        id: "healthcare-from-the-eye",
        title: "Healthcare from the Eye",
        subtitle: "A student project on getting AI eye scans for people with diabetes into primary care clinics.",
        brief: {
            role: "Student project manager",
            did: "I led the needs finding, the literature review, and the comparison with the specialist route.",
            when: "Since January 2025",
            with: "Microsoft and Stanford Medicine",
            result: "A model of what a clinic would earn, a paper on what people get wrong about the technology, and a step-by-step plan.",
            status: "It started as a project for a Stanford course, MED 232. No clinic has tested the model yet.",
            points: [
                { title: "The AI was the easy part", text: "AI can already grade a scan. Rural and under-resourced patients still miss out on getting one." },
                { title: "Scan people at their usual clinic", text: "The scan takes two minutes. It's what happens after it that we worked on." },
                { title: "Someone has to pay for it", text: "At 4,000–8,000 scans a year, our model leaves a clinic $267,000 to $562,000 before it pays staff. That still has to be tested." },
            ],
        },
        description: "I was student project manager on a Microsoft and Stanford MED 232 project. I led a team from finding the need through workflow design, stakeholder strategy, reimbursement analysis, and a business model built on scenarios.",
        cover: eyeCover,
        tags: ["Health Systems", "AI Screening", "Stanford Biodesign"],
        role: "Student project manager and health systems lead",
        client: "Microsoft and Stanford MED 232, with Topcon as an imaging partner",
        tools: ["Stanford Biodesign", "Stakeholder interviews", "Literature synthesis", "Workflow mapping", "Business modeling", "Reimbursement analysis", "Strategic planning", "Manuscript development"],
        outcome: "A scenario revenue model, an awareness paper, and a staged action plan. I also contributed to a manuscript on HFTE's potential to disrupt current care.",
        sections: [
            {
                title: "The need",
                story: [
                    "Diabetic retinopathy can blind people who didn't have to go blind. By the figures in our deck about 40% of US adults over 40 with diabetes have it, and only about half get screened.",
                    "AI can already find it in a picture of the retina. But if you live somewhere rural or underserved, you're two to three times less likely to have the picture taken.",
                ],
            },
            {
                title: "Fitting it into a clinic",
                story: [
                    "A scan can have FDA clearance and still not fit how a clinic runs. The staff have to want it, and it has to get into the health record.",
                ],
            },
            {
                title: "A new screening pathway",
                story: [
                    "You go to your usual clinic and someone takes an image of your retina. A UMass evaluation we cite put the screening at two minutes.",
                    "The algorithm grades it and the result goes in your health record. If it finds disease you get an urgent referral, and if you're lower risk you come back in twelve months.",
                ],
            },
            {
                title: "Who has to be involved",
                story: [
                    "Topcon has the camera and Microsoft has the cloud. The clinics see the patients, and it's the payers who decide if any of it is affordable.",
                ],
            },
            {
                title: "The business case",
                story: [
                    "We modeled a clinic that scans 15 to 30 people with diabetes a day. Half have private insurance, which pays $127.81 a scan, and nobody pays for 30% of them. The camera lease is $1,400 a month.",
                    "You can change any of the numbers. That's how we found out which ones need checking.",
                ],
            },
            {
                title: "Where it went",
                story: [
                    "I presented it in 2025 at the Stanford Center for Innovation in Global Health Conference. I also contributed to a manuscript on how it could disrupt ophthalmology and primary care.",
                ],
            },
        ],
        figures: [
            {
                kind: "routes",
                title: "Getting your eyes checked",
                routes: [
                    { name: "With an eye specialist", steps: ["Specialist visit", "Pupils dilated", "Photo or slit lamp", "Grading", "Paperwork"], end: "30–50 minutes" },
                    { name: "At your usual clinic", steps: ["Referral in the building", "One scan, graded and written up by the software"], end: "2 minutes" },
                ],
                note: "The 30–50 minutes is from our deck. The two minutes comes from a UMass evaluation.",
            },
            {
                kind: "ledger",
                title: "What a clinic would earn and spend",
                rows: [
                    { label: "Private insurance, half of patients", value: "$127.81 a scan" },
                    { label: "Medicare or Medicaid, 20%", value: "$50 a scan" },
                    { label: "Nobody pays, 30%", value: "$0" },
                    { label: "Leasing the camera", value: "$1,400 a month" },
                    { label: "Cloud and AI", value: "$1,000 a month" },
                    { label: "What's left, before paying staff", value: "$267,000–$562,000 a year", total: true },
                ],
                note: "A projection for a clinic that scans 15–30 people with diabetes a day, or 4,000–8,000 a year.",
            },
        ],
        media: [
            { src: hfteDeviceWorkflow, alt: "Presentation slide showing the Healthcare from the Eye device beside the steps from scan to diagnosis", upFront: true, caption: "The device, and the steps from scan to diagnosis.", fit: "contain", aspect: "16/9" },
            { src: hfteNeed, alt: "Presentation slide explaining diabetic-retinopathy screening need, retinal damage, screening rates, and rural access disparities", upFront: true, caption: "The need, as we put it in the deck.", fit: "contain", aspect: "16/9" },
        ],
        mediaHeading: "From the project deck",
    },
    {
        id: "nourish-meal-explorer",
        title: "NOURISH Meal Pairer",
        subtitle: "An app that suggests sides to balance the meal you're having. It's live at Stanford Medicine.",
        brief: {
            role: "Creator and developer",
            did: "I came up with it, designed it, and wrote all of the code.",
            when: "Live now",
            with: "NOURISH, Stanford Medicine",
            result: "You can use it on the NOURISH website, where it's called the Nourish Meal Explorer.",
            status: "Stanford's version uses recipes a dietitian has approved. The screens below are from my original, which has placeholder recipes.",
            points: [
                { title: "You don't have to give up your dish", text: "The app leaves the main alone and works on what goes next to it." },
                { title: "One choice at a time", text: "You see photos and short labels, and you can swap any side you don't like." },
                { title: "It looks at the whole plate", text: "It won't judge a plate until the vegetables, protein, and carbs are all on it." },
            ],
        },
        description: "I built this from start to finish, including the idea, the pairing, the interaction design, the accessibility work, and the code. Stanford Medicine has since launched it as the Nourish Meal Explorer, with recipes a dietitian has approved. My original is still online too, with placeholder recipes.",
        cover: nourishCover,
        tags: ["Meal Pairing", "Nutrition Education", "Product Engineering"],
        role: "Creator, UX/UI designer, and lead developer",
        client: "NOURISH · Stanford Medicine",
        tools: ["Human-centered design", "Nutrition research synthesis", "Low-health-literacy design", "Next.js", "React", "TypeScript", "Tailwind CSS", "Framer Motion", "Fuse.js", "Accessible interaction design"],
        outcome: "I handed over the working version, and it's now live on Stanford Medicine's NOURISH site as the Nourish Meal Explorer.",
        links: [
            { label: "Use it at Stanford", url: "https://med.stanford.edu/nourish-project/education/nourish-meal-explorer.html" },
            { label: "Try my original", url: "https://nourish-meal-explorer.vercel.app/", follows: "Try Meal Pairer" },
            { label: "Source code", url: "https://github.com/Stef-01/nourish-meal-explorer" },
        ],
        sections: [
            {
                title: "The problem",
                story: [
                    "You open a nutrition app and it gives you a list of restrictions, or a swap you don't recognize. It's easy to give up there.",
                    "I'd rather ask “What can I add to the meal I already know?” than “What should I stop eating?”",
                ],
            },
            {
                title: "Designing for every level of health literacy",
                story: [
                    "The first thing you see is a search box with familiar examples. You only have to recognize a dish.",
                    "Then it's one decision at a time, in everyday words, with pictures of the plate. The nutrition reasoning is there if you open it.",
                    "Once I had a working app I could see where people needed more explanation, or more control.",
                ],
            },
            {
                title: "How it works",
                story: [
                    "You pick a dish and the app suggests sides that belong with it. Swap one, and the rest of the plate stays as it was.",
                    "It doesn't mention balance until the vegetables, protein, and carbohydrates are all there. Then you can download the plate, copy it, or share it.",
                ],
            },
            {
                title: "What I built",
                story: [
                    "It's built with Next.js, React, TypeScript, Tailwind CSS, Framer Motion, and Fuse.js. It works from a keyboard and with a screen reader, and if you've asked your device for reduced motion it respects that.",
                ],
            },
            {
                title: "What Stanford launched",
                story: [
                    "On Stanford's site you pick a grain, a vegetable, and a protein, and it finds you recipes from a library their dietitian has reviewed. If nothing matches all three it shows you the closest ones, and tells you which ingredients they share.",
                ],
            },
            {
                title: "What we don't know yet",
                story: [
                    "There's no evidence on health outcomes yet.",
                ],
            },
        ],
        media: [
            { src: nourishGeneratedPairing, alt: "NOURISH Meal Pairer showing a main dish with suggested sides that complete the plate", upFront: true, caption: "The dish you named, with sides that balance it.", fit: "contain", aspect: "8/5" },
            { src: nourishMealDiscovery, alt: "NOURISH Meal Pairer search interface with a familiar-meal prompt and example dishes", upFront: true, caption: "Start with a meal you know.", fit: "contain", aspect: "8/5" },
            { src: nourishDishDetail, alt: "Dish-detail dialog showing a side dish, compact nutrition categories, a recipe link, and a swap action", caption: "Swap a side without leaving the page.", fit: "contain", aspect: "8/5" },
            { src: nourishPlateBalance, alt: "Whole-plate evaluation showing the main dish and sides across vegetables, protein, and carbohydrate categories", upFront: true, caption: "See the balance of the whole plate.", fit: "contain", aspect: "8/5" },
            { src: nourishShareablePlate, alt: "Share dialog offering download, copy, and share actions for the completed meal pairing", upFront: true, caption: "Save it or share it.", fit: "contain", aspect: "8/5" },
            { src: nourishMobileDiscovery, alt: "Mobile NOURISH Meal Pairer search screen with a touch-friendly meal field and example dishes", caption: "The same search on a phone, sized for thumbs.", fit: "contain", aspect: "9/16" },
        ],
        mediaHeading: "Screens",
    },
    {
        id: "neuragility-xr-prehab",
        title: "NeurAgility XR Prehab",
        subtitle: "A prototype headset and muscle sensor that coach people through exercises before surgery.",
        brief: {
            role: "Team lead",
            did: "I led the team, and worked on the concept, the interaction design, and the build.",
            when: "48 hours, 2024",
            with: "Stanford XR Hack the Bay",
            result: "We took 1st in Social Good and 3rd in brain–computer interfaces, and we were overall finalists.",
            status: "A hackathon prototype. It hasn't been clinically validated.",
            points: [
                { title: "See the muscle work", text: "The sensor picks up muscle activity and shows it to you as you move." },
                { title: "Exercise gets a target", text: "In XR there's always something to reach for." },
                { title: "No charts to read", text: "The scene shows you what to do next, so you never have to read a chart of your muscles." },
            ],
        },
        description: "Sensors show people which muscles are working, and an XR world turns repetitive exercise into a task with a goal. It's still a hackathon prototype and nobody has validated it clinically yet.",
        cover: neuragilityCover,
        tags: ["XR", "Social Good", "Biofeedback"],
        role: "XR concept, interaction design, and prototype build",
        client: "Stanford XR Hack the Bay",
        tools: ["XR prototyping", "Wearable biosignal feedback", "Movement-based interaction design", "Rapid prototyping"],
        outcome: "We won the Social Good category at Stanford XR Hack the Bay with it.",
        sections: [
            {
                title: "The problem",
                story: [
                    "You're doing the same prehab exercise again, and you can't tell if you're doing it well. The feedback comes late, or it takes a specialist to explain it. People stop.",
                ],
            },
            {
                title: "How it works",
                story: [
                    "You put on the sensor and move. It picks up your muscle activity, and that signal drives the XR world.",
                    "One view shows that the sensor is reading you. The other gives you something to reach for. Nobody has to read a biosignal chart.",
                ],
            },
            {
                title: "Why it works",
                story: [
                    "The headset isn't really the point. People need to trust the signal, and they need a reason to keep going.",
                ],
            },
        ],
        media: [
            { src: neuragilityWearable, alt: "Person wearing an XR headset and biosignal setup during the NeurAgility demo", upFront: true, caption: "Headset and muscle sensor, worn together.", fit: "cover", aspect: "16/9" },
            { src: neuragilitySignalBaseline, alt: "Baseline biosignal dashboard from the NeurAgility demo", caption: "The signal at baseline.", fit: "contain", aspect: "16/9" },
            { src: neuragilitySignalActivation, alt: "Biosignal dashboard showing activation during the NeurAgility demo", upFront: true, caption: "The signal when a muscle fires.", fit: "contain", aspect: "16/9" },
            { src: neuragilityShoulderContext, alt: "Shoulder anatomy and digital interface visual from the NeurAgility demo", caption: "The prototype focuses on shoulder movement and prehab.", fit: "cover", aspect: "16/9" },
            { src: neuragilityXrTraining, alt: "First-person XR environment with movement targets in the NeurAgility prototype", upFront: true, caption: "In the headset, you reach for targets.", fit: "cover", aspect: "16/9" },
            { src: neuragilityMovementDemo, alt: "Split-screen NeurAgility demo showing XR environment beside the person performing movement", upFront: true, caption: "The movement and the XR world, side by side.", fit: "cover", aspect: "16/9" },
        ],
        mediaHeading: "From the demo",
        video: {
            src: "/videos/neuragility-demo.mp4",
            poster: neuragilityHero,
            title: "NeurAgility demo video",
            caption: "Our full submission: the idea, the sensor, and the XR world.",
        },
    },
    {
        id: "ent-readmission-platform",
        title: "PainGone PainGuin",
        subtitle: "An idea for the first week home after a child has their tonsils out. It's an app and a penguin.",
        brief: {
            role: "Service designer",
            did: "I did the service design, as one of a student team.",
            when: "10 weeks, 2025",
            with: "Stanford Biodesign for Digital Health",
            result: "Designs for the app and the penguin, a map of recovery at home, and a plan for testing them.",
            status: "A concept. It hasn't been clinically validated.",
            points: [
                { title: "The first week is rough", text: "Pain can peak just when a child won't eat or drink, and a paper sheet may be all the parents have to go on." },
                { title: "Parents get a plan", text: "PainGone keeps track of fluids, pain, and medicine, and tells parents when to call." },
                { title: "Kids get a penguin", text: "When the child drinks, eats, or takes medicine, PainGuin feels better too." },
            ],
        },
        description: "This concept came out of Stanford's Biodesign for Digital Health program, where we worked with ENT surgeons, hospital teams, children, and parents. Parents get guidance and watch for risks, and the child gets a companion that encourages drinking, eating, taking medicine, and managing pain through the first seven days at home.",
        cover: penguinCover,
        tags: ["Pediatric ENT", "Digital Health", "Stanford Biodesign"],
        role: "Team member and service designer",
        client: "Stanford Biodesign for Digital Health · Team 6, Hospital at Home",
        tools: ["Clinical and end-user interviews", "Biodesign needs finding", "Need-statement development", "Literature synthesis", "Stakeholder mapping", "Concept generation and screening", "Care-pathway mapping", "Behavioral design", "Risk-escalation design", "Business-model assumptions", "Pilot planning"],
        outcome: "By the end we had the app and companion concept, a home-recovery workflow, a map of what each group gains, and a staged plan for validating it.",
        links: [
            { label: "Stanford Biodesign process", url: "https://biodesign.stanford.edu/about-us/process.html" },
            { label: "Digital Health course", url: "https://biodesign.stanford.edu/programs/stanford-courses/biodesign-for-digital-health.html" },
        ],
        sections: [
            {
                title: "About the program",
                story: [
                    "Biodesign for Digital Health is a ten-week Stanford course you have to apply for. You find a need before you think about technology.",
                    "We had instructors, need coaches, mentors, and more than 50 industry experts to draw on.",
                ],
            },
            {
                title: "From the classroom to the field",
                story: [
                    "We interviewed ENT surgeons and worked with hospital teams. They talked about safety, escalation, and discharge.",
                    "We talked to children who'd had tonsillitis about what it was like to eat and drink and take their medicine. Their parents told us how much you worry once you've left the hospital.",
                ],
            },
            {
                title: "The gap after discharge",
                story: [
                    "A child comes home after tonsil surgery and won't drink. The parents have a sheet of paper, and it may not tell them how much is enough, if this much pain is normal, or when to call.",
                ],
            },
            {
                title: "What the interviews changed",
                story: [
                    "Clearer instructions would help the parents. They'd still have a child in pain who won't take the medicine. So we designed for both.",
                    "The clinicians changed one thing about the design. If you log a symptom and nothing happens, you've only moved the worry onto a screen.",
                ],
            },
            {
                title: "The concept",
                story: [
                    "PainGone is for the parent. It has the child's care plan and keeps track of medicine, pain, fluids, and food.",
                    "PainGuin is for the child. It's a penguin, and it feels better when the child drinks, eats, or takes medicine.",
                ],
            },
            {
                title: "How the week would run",
                story: [
                    "You scan a QR code at discharge and get a plan for your child. At home you log the day, and your child plays with the penguin.",
                    "If the log points to dehydration, or to pain that isn't under control, PainGone flags it and tells you what to do next. It doesn't diagnose anything.",
                ],
            },
            {
                title: "What it had to do, and who would pay",
                story: [
                    "We'd start with hospitals. If a child comes back in, it can cost them about $7,500, and they may not get paid for it. That's our deck's estimate.",
                ],
            },
            {
                title: "What comes next",
                story: [
                    "The first step would be a pilot with Stanford CHARIOT. We still don't know if this is feasible, usable, and safe.",
                ],
            },
        ],
        media: [
            { src: entPainGonePainGuinConcept, alt: "The PainGone PainGuin concept: a parent app that tracks medicine, pain, symptoms, and fluids, a penguin app for the child, and a soft toy", upFront: true, caption: "The parents' app, the penguin on the screen, and the soft toy.", fit: "contain", aspect: "16/9" },
            { src: stanfordBiodesignProcess, alt: "Official Stanford Biodesign innovation-process framework showing the iterative Identify, Invent, and Implement phases", caption: "Stanford's own diagram of the process: identify the need, invent against clear criteria, and plan the rollout. Source: Stanford Mussallem Center for Biodesign.", fit: "contain", aspect: "16/9" },
            { src: stanfordBiodesignClassroom, alt: "Stanford Biodesign for Digital Health classroom with a student team presenting a mobile-health concept", caption: "The course mixes teaching, expert critique, and team projects. This is an official Stanford photo of the class, not our team.", fit: "cover", aspect: "16/9" },
            { src: entDischargeResearch, alt: "Research slide showing pediatric ENT anatomy and evidence that caregivers can misunderstand post-operative instructions about hydration, pain, and when to seek help", caption: "Discharge instructions exist. We looked at whether families can understand them and act on them at home.", fit: "contain", aspect: "16/9" },
            { src: entNeedStatement, alt: "Stanford Biodesign need statement for improving home recovery after pediatric tonsillectomy or adenoidectomy", upFront: true, caption: "The need we designed for. 40% is a target.", fit: "contain", aspect: "16/9" },
            { src: entProductWorkflow, alt: "Four-stage PainGone PainGuin workflow from discharge setup through daily tracking, child engagement, and caregiver alerts", upFront: true, caption: "The first week, in four stages.", fit: "contain", aspect: "16/9" },
            { src: entGapAnalysis, alt: "Gap analysis comparing parent-only, reactive, and generic pediatric tools with the proposed two-sided ENT-specific system", caption: "What other tools leave out.", fit: "contain", aspect: "16/9" },
            { src: entValueProposition, alt: "Stakeholder value proposition for pediatric ENT departments, children and caregivers, and insurers", caption: "What families, hospitals, and insurers might each gain.", fit: "contain", aspect: "16/9" },
            { src: entPathToPayment, alt: "Proposed path from a Stanford CHARIOT pilot to hospital purchasing and later reimbursement or insurer partnerships", upFront: true, caption: "Evidence first, then payment.", fit: "contain", aspect: "16/9" },
        ],
        mediaHeading: "From the project deck",
    },
    {
        id: "dialysis-device-gtm",
        title: "Adcem Fidson Dialysis Access",
        subtitle: "A plan to make dialysis supplies in Nigeria, and to support people doing dialysis at home.",
        brief: {
            role: "Product and business development intern",
            did: "I worked on the financial models, the partnership documents, the pilot plan, and the supply chain.",
            when: "April–December 2025",
            with: "Adcem Fidson joint venture, Stanford Seed",
            result: "A pilot plan, financial models, partnership documents, and a supply-chain strategy.",
            status: "In planning. The pilot hasn't started.",
            points: [
                { title: "There aren't enough centers", text: "Nigeria has fewer than 250 dialysis centers, and most of them are in cities." },
                { title: "Make the supplies in Nigeria", text: "They'd import only the inputs. That cuts freight, currency, and middleman costs." },
                { title: "Supplies alone aren't enough", text: "The plan has training, infection prevention, and 24/7 support in it too." },
            ],
        },
        description: "I was a Stanford Seed intern with the Adcem Fidson joint venture, and I supported product management and business development. They want to make dialysis products in Nigeria and offer CAPD at home. I worked on manufacturing costs, a home-therapy model called CR-CAPD, clinical rollout, study design, and how to scale.",
        cover: dialysisCover,
        tags: ["Dialysis Access", "Venture Strategy", "Local Manufacturing"],
        role: "Product Management and Business Development Intern",
        client: "Adcem Fidson joint venture · Stanford Seed",
        tools: ["Product management", "Business development", "Renal-care pathway design", "Financial modeling", "Partnership design", "Pilot planning", "Supply-chain strategy", "Clinical advisory coordination", "Implementation strategy"],
        outcome: "By the end I'd helped turn the idea into pilot plans, financial models, partnership documents, audits, and a supply-chain strategy.",
        sections: [
            {
                title: "The access problem",
                story: [
                    "Nigeria has fewer than 250 dialysis centers, and most of them are in cities. Hemodialysis at one can cost several times the monthly minimum wage.",
                    "The supplies are imported. You pay for freight, currency, and middlemen on every finished product.",
                ],
            },
            {
                title: "Why a joint venture",
                story: [
                    "Adcem knows dialysis. It has the kidney-care network, the training, and a route to buyers. Fidson has a pharmaceutical line running in a Nigerian factory.",
                    "Between them they could make the consumables in Nigeria and replace the imported ones.",
                ],
            },
            {
                title: "More than a bag set",
                story: [
                    "Dialysis at home means four exchanges a day, done by the patient or whoever looks after them.",
                    "So the plan covers the catheter, one-on-one training, infection prevention, learning materials in local languages, and support at any hour.",
                ],
            },
            {
                title: "The planned study",
                story: [
                    "The study would start with 24–32 patients at four teaching hospitals in Lagos, Enugu, and Kano, and run for 20–26 weeks.",
                    "It would measure infections, hospitalizations, survival, and quality of life, and compare the cost with hemodialysis.",
                ],
            },
            {
                title: "Getting hospitals and patients ready",
                story: [
                    "Every hospital would have to be ready before its first patient. Nephrologists and nurses would get hands-on workshops first.",
                    "Patients would start with the basics, then practice bag exchanges and hygiene. If they don't have those skills they won't take it up, however good the marketing is.",
                ],
            },
            {
                title: "What I did, and what's next",
                story: [
                    "I worked on the financial models, the partnership documents, the pilot plan, audits, and the supply chain, and I coordinated with clinical advisors.",
                    "Until someone runs the pilot, all of our results are projections.",
                ],
            },
        ],
        figures: [
            {
                kind: "routes",
                title: "Where dialysis supplies come from",
                routes: [
                    { name: "Now", steps: ["Finished goods are imported", "Adcem sells them to dialysis centers"], end: "Patients pay for the import" },
                    { name: "The plan", steps: ["Only raw materials and parts are imported", "The goods are made in Nigeria"], end: "The savings go to patients" },
                ],
            },
            {
                kind: "ledger",
                title: "The need",
                rows: [
                    { label: "Nigerians living with kidney disease", value: "About 25 million" },
                    { label: "Dialysis centers in Nigeria", value: "Fewer than 250" },
                    { label: "People who get dialysis, across Africa", value: "20 in every million" },
                    { label: "Kidney admissions where the kidneys had failed", value: "42%" },
                ],
                note: "Estimates from the venture's proposal.",
            },
        ],
        media: [
        ],
        mediaHeading: "From the proposal",
    },
    {
        id: "casa",
        title: "Casa",
        subtitle: "A design for a free app that plans weeknight dinners. Local restaurants would make the kits.",
        brief: {
            role: "Founder",
            did: "I designed all of it: the app, the AI, the restaurant side, and the business model.",
            when: "2026, ongoing",
            with: "My own venture, pre-seed",
            result: "A full design and a pitch deck.",
            status: "It hasn't been built yet.",
            points: [
                { title: "Dinner is the hard part", text: "After work you still have to choose, shop, and cook. Casa takes the first two off you." },
                { title: "It gets to know your tastes", text: "Skip a meal and it learns from that too." },
                { title: "Restaurants have the time", text: "It's quiet between lunch and dinner. That's when they'd make the kits." },
            ],
        },
        description: "Casa is a free app, an AI layer, and a restaurant operating system working together as one service. It learns what a household likes and suggests meals people will really cook. Restaurants get the planning software they need to make kits on a regular schedule.",
        cover: casaCover,
        tags: ["Culinary Medicine", "AI Product Strategy", "Marketplace Design"],
        role: "Founder and product lead; also designed the business model",
        client: "Pre-seed venture concept",
        tools: ["Service blueprinting", "Consumer journey mapping", "Preference graph design", "AI and ML product architecture", "Recommendation systems", "Restaurant workflow design", "Marketplace business modeling", "Clinician referral pathway"],
        outcome: "I did the full product design: the app, the AI layer, how restaurants run it, and how the marketplace earns money.",
        sections: [
            {
                title: "What goes wrong at dinner",
                story: [
                    "It's dinnertime, you're tired, and you still have to find a recipe you trust, check the cupboard, go to the shop, and cook.",
                    "I mapped that whole evening because I wanted to find the point where people give up and order takeaway.",
                ],
                media: { src: casaIntentToDinnerGap, alt: "Casa journey map showing five points where eating well at home breaks down", caption: "From the pitch deck.", fit: "contain", aspect: "16/9" },
            },
            {
                title: "Free recipes, and help cooking them",
                story: [
                    "You don't pay for recipes. The app takes you through each one a step at a time while you cook, and it keeps track of what's in your pantry.",
                ],
                media: { src: casaSolutionPillars, alt: "Casa solution architecture showing health-optimized recipes, guided cooking, smart pantry, and meal kits", caption: "What you get with the app.", fit: "contain", aspect: "16/9" },
            },
            {
                title: "Picking a dinner for you",
                story: [
                    "Say you're vegetarian and you get home late on Tuesdays. Casa learns that, and an AI agent goes looking for a meal or a restaurant kit that fits.",
                ],
                media: { src: casaUnderstandMatchDeliver, alt: "Casa experience flow from understanding a user to matching meals and delivering meal kits", caption: "How a suggestion gets made.", fit: "contain", aspect: "16/9" },
            },
            {
                title: "What sits behind the app",
                story: [],
                media: { src: casaProductStack, alt: "Casa product stack showing the consumer app, AI intelligence layer, restaurant OS, and product studio", caption: "The app, the AI, the restaurant system, and the product studio.", fit: "contain", aspect: "16/9" },
            },
            {
                title: "How the AI learns",
                story: [],
                media: { src: casaAiIntelligenceLoop, alt: "Casa AI intelligence loop connecting meal planning, personalization, trend signals, orders, and restaurant recipe redesign", caption: "What the AI learns from orders and from restaurants.", fit: "contain", aspect: "16/9" },
            },
            {
                title: "Who makes the kits",
                story: [
                    "Restaurants are busiest at lunch and dinner. In between, the staff are there and the kitchen's mostly free.",
                    "Casa would have its kits made in those hours. The restaurant could earn a second income, and Casa wouldn't have to pay for a central kitchen.",
                ],
                media: { src: casaRestaurantCapacity, alt: "Casa capacity model showing meal-kit preparation between restaurant lunch and dinner peaks", caption: "The hours between lunch and dinner.", fit: "contain", aspect: "16/9" },
            },
        ],
        media: [
            { src: casaTwoSidedProblem, alt: "Casa two-sided problem frame comparing household dinner friction with restaurant operating friction", upFront: true, caption: "What's hard at home, and what's hard in the restaurant.", fit: "contain", aspect: "16/9" },
            { src: casaAiInputs, alt: "Casa AI model connecting household signals, restaurant capacity, trend intelligence, and creator content", upFront: true, caption: "What the AI draws on: homes, kitchens, trends, and creators.", fit: "contain", aspect: "16/9" },
            { src: casaBusinessModel, alt: "Casa business model showing meal-kit subscriptions, brand consulting, and restaurant software", upFront: true, caption: "The advice is free. Kits and services for restaurants and brands would pay for it.", fit: "contain", aspect: "16/9" },
            { src: casaGoToMarket, alt: "Casa go-to-market loop connecting clinician referral, app onboarding, and patient use", upFront: true, caption: "The first users would come from clinicians.", fit: "contain", aspect: "16/9" },
        ],
        mediaHeading: "How the product, the AI, and the market fit together",
    },
    {
        id: "swaad",
        title: "SWAAD",
        subtitle: "A prototype meal planner for Indian vegetarian families managing diabetes.",
        brief: {
            role: "Product lead and designer",
            did: "I led it, designed it in Figma, and did the public health research.",
            when: "Ongoing",
            with: "Members of the Indian community in Logan",
            result: "A working prototype with a meal finder and two games. You can try it.",
            status: "I don't have health results from it yet.",
            points: [
                { title: "It starts with their own food", text: "You don't have to give up dal and rice." },
                { title: "You learn as you go", text: "You don't sit through lessons. You swap an ingredient or play a game, and you learn from that." },
                { title: "It does the counting", text: "It works out how much a meal should raise your blood sugar, and adds up the fiber and sodium. You just pick a meal." },
            ],
        },
        description: "SWAAD connects local produce with meals that suit people managing diabetes, and it teaches people as they play.",
        cover: swaadCover,
        tags: ["Health Tech", "Nutrition", "Community Health"],
        role: "Product lead, UX designer, and public health researcher",
        client: "My own venture, built with members of the Indian community in Logan",
        tools: ["Figma", "React", "Supabase", "OpenAI API", "Airtable"],
        outcome: "So far I have a concept and a working prototype that pair meal planning for this community with interactive lessons on chronic disease.",
        links: [{ label: "Try the prototype", url: "https://bud-hub-29-10.vercel.app/", follows: "Try SWAAD" }],
        sections: [
            {
                title: "The problem",
                story: [
                    "If you have diabetes you get told to “eat better” all the time. The advice is generic, and it often comes from a different food culture.",
                    "What you eat at home depends on what your family likes, what's in the shops, and how much time and money you've got. Few nutrition apps take any of that seriously.",
                ],
            },
            {
                title: "What SWAAD does",
                story: [
                    "Pick a meal, swap an ingredient, or play one of the games. You learn while you're doing it. I left out a lesson section.",
                ],
            },
            {
                title: "Why it matters",
                story: [
                    "I don't think people use an app because they've been told to. They use it when it fits how they already eat, and SWAAD is how I'm testing that.",
                ],
            },
        ],
        media: [
            { src: swaadBranding, alt: "SWAAD branding", upFront: true, caption: "Logo and stickers.", aspect: "8/5" },
            { src: swaadMealExplorer, alt: "SWAAD recipe flow", upFront: true, caption: "You start with what you're craving, and it finds a meal.", aspect: "8/5" },
            { src: swaadNutriserve, alt: "SWAAD educational game", upFront: true, caption: "NutriServe Chef. Gaurav has diabetes and he's in a rush. What goes on his plate?", fit: "contain", aspect: "16/9" },
            { src: swaadGame, alt: "SWAAD game screen", upFront: true, caption: "Nutrient Challenge: pick the dish with the lowest carbs.", fit: "contain", aspect: "16/9" },
        ],
        mediaHeading: "Screens",
    },
];
