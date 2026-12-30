import swaadBranding from "../assets/swaad-branding.png";
import swaadGame from "../assets/swaad-game.png";
import swaadMealExplorer from "../assets/swaad-recipe-finder.png";
import swaadNutriserve from "../assets/swaad-nutriserve.png";
import hfteBiodesignFramework from "../assets/hfte/hfte-biodesign-framework.png";
import hfteDeliverables from "../assets/hfte/hfte-deliverables.png";
import hfteDeviceWorkflow from "../assets/hfte/hfte-device-and-diagnostic-workflow.png";
import hfteNeed from "../assets/hfte/hfte-diabetic-retinopathy-need.png";
import hfteRevenueModel from "../assets/hfte/hfte-revenue-model.png";
import hfteScalingChallenges from "../assets/hfte/hfte-scaling-challenges.png";
import hfteStakeholderEcosystem from "../assets/hfte/hfte-stakeholder-ecosystem.png";
import hfteWorkflowComparison from "../assets/hfte/hfte-workflow-comparison.png";
import adcemDialysisMarket from "../assets/adcem/adcem-dialysis-market-context.png";
import adcemLocalManufacturing from "../assets/adcem/adcem-local-manufacturing-model.png";
import adcemMarketPainPoints from "../assets/adcem/adcem-market-pain-points.png";
import entDischargeResearch from "../assets/ent/ent-discharge-research.png";
import entGapAnalysis from "../assets/ent/ent-gap-analysis.png";
import entNeedStatement from "../assets/ent/ent-need-statement.png";
import entPainGonePainGuinConcept from "../assets/ent/ent-paingone-painguin-concept.png";
import entPathToPayment from "../assets/ent/ent-path-to-payment.png";
import entProductWorkflow from "../assets/ent/ent-product-workflow.png";
import entValueProposition from "../assets/ent/ent-value-proposition.png";
import stanfordBiodesignClassroom from "../assets/ent/stanford-biodesign-digital-health-classroom.jpg";
import stanfordBiodesignProcess from "../assets/ent/stanford-biodesign-process.png";
import nourishDishDetail from "../assets/nourish/nourish-dish-detail.jpg";
import nourishGeneratedPairing from "../assets/nourish/nourish-generated-pairing.jpg";
import nourishMealDiscovery from "../assets/nourish/nourish-meal-discovery.jpg";
import nourishMobileDiscovery from "../assets/nourish/nourish-mobile-discovery.jpg";
import nourishPlateBalance from "../assets/nourish/nourish-plate-balance.jpg";
import nourishShareablePlate from "../assets/nourish/nourish-shareable-plate.jpg";
import neuragilityHero from "../assets/neuragility/neuragility-hero.webp";
import neuragilityMovementDemo from "../assets/neuragility/neuragility-movement-demo.webp";
import neuragilityShoulderContext from "../assets/neuragility/neuragility-shoulder-context.webp";
import neuragilitySignalActivation from "../assets/neuragility/neuragility-signal-activation.webp";
import neuragilitySignalBaseline from "../assets/neuragility/neuragility-signal-baseline.webp";
import neuragilityWearable from "../assets/neuragility/neuragility-wearable.webp";
import neuragilityXrTraining from "../assets/neuragility/neuragility-xr-training.webp";
import casaAiInputs from "../assets/casa/casa-ai-inputs.png";
import casaAiIntelligenceLoop from "../assets/casa/casa-ai-intelligence-loop.png";
import casaBusinessModel from "../assets/casa/casa-business-model.png";
import casaGoToMarket from "../assets/casa/casa-go-to-market.png";
import casaIntentToDinnerGap from "../assets/casa/casa-intent-to-dinner-gap.png";
import casaPitchCover from "../assets/casa/casa-pitch-cover.png";
import casaProductStack from "../assets/casa/casa-product-stack.png";
import casaRestaurantCapacity from "../assets/casa/casa-restaurant-capacity.png";
import casaSolutionPillars from "../assets/casa/casa-solution-pillars.png";
import casaTwoSidedProblem from "../assets/casa/casa-two-sided-problem.png";
import casaUnderstandMatchDeliver from "../assets/casa/casa-understand-match-deliver.png";

export interface ProjectStat {
    label: string;
    value: string;
}

export interface ProjectHighlight {
    title: string;
    text: string;
}

export interface ProjectSection {
    title: string;
    /** What the page shows. Keep it to a few short, concrete lines. */
    story: string[];
    /** The full account, for the project's plain-text file and llms-full.txt. */
    body: string[];
    media?: ProjectMedia;
}

export interface ProjectMedia {
    src: string;
    alt: string;
    caption: string;
    /** A few words. Set it to show the picture up front; without it the
     *  picture only appears in the full case study. */
    short?: string;
    fit?: "cover" | "contain";
    aspect?: "4/3" | "16/9" | "8/5" | "9/16";
}

export interface ProjectVideo {
    src: string;
    poster?: string;
    title: string;
    caption: string;
}

export interface ProjectCaseStudyStep {
    title: string;
    rationale: string;
    execution: string;
}

export interface ProjectCaseStudy {
    question: string;
    framing: string;
    processHeading: string;
    processSummary: string;
    steps: ProjectCaseStudyStep[];
}

export interface ProjectPopout {
    url: string;
    heading: string;
    description: string;
    ctaLabel: string;
    collapsedLabel: string;
    accessibleLabel: string;
}

export interface ProjectLink {
    label: string;
    url: string;
}

/** What the page shows first. Keep each line under about 20 words: the rest of
 *  the record below is the full case study, one click away. */
export interface ProjectBrief {
    role: string;
    when: string;
    with: string;
    result: string;
    status?: string;
    points: ProjectHighlight[];
}

export interface Project {
    id: string;
    title: string;
    subtitle: string;
    brief: ProjectBrief;
    description: string;
    image: string;
    heroFit?: "cover" | "contain";
    heroAspect?: "16/9" | "8/5";
    tags: string[];
    role: string;
    client: string;
    duration: string;
    tools: string[];
    outcome: string;
    stats: ProjectStat[];
    highlights: ProjectHighlight[];
    sections: ProjectSection[];
    media: ProjectMedia[];
    mediaHeading?: string;
    video?: ProjectVideo;
    caseStudy?: ProjectCaseStudy;
    links?: ProjectLink[];
    popout?: ProjectPopout;
}

export const projects: Project[] = [
    {
        id: "casa",
        title: "Casa",
        subtitle: "A free app that plans weeknight dinners, with kits made by local restaurants.",
        brief: {
            role: "Founder and product lead",
            when: "2026, ongoing",
            with: "My own venture, pre-seed",
            result: "A full design, from the app and its AI to the restaurant side and how it makes money.",
            points: [
                { title: "Dinner is the hard part", text: "After work you still have to choose, shop, and cook. Casa takes the first two off you." },
                { title: "It gets to know your tastes", text: "Skip a meal and it learns from that too." },
                { title: "Restaurants have the time", text: "It's quiet between lunch and dinner. That's when they'd make the kits." },
            ],
        },
        description: "Casa is a free app, an AI layer, and a restaurant operating system working together as one service. It learns what a household likes and suggests meals people will really cook. Restaurants get the planning software they need to make kits on a regular schedule.",
        image: casaPitchCover,
        heroFit: "contain",
        heroAspect: "16/9",
        tags: ["Culinary Medicine", "AI Product Strategy", "Marketplace Design"],
        role: "Founder and product lead; also designed the business model",
        client: "Pre-seed venture concept",
        duration: "2026 · ongoing",
        tools: ["Service blueprinting", "Consumer journey mapping", "Preference graph design", "AI and ML product architecture", "Recommendation systems", "Restaurant workflow design", "Marketplace business modeling", "Clinician referral pathway"],
        outcome: "I did the full product design: the app, the AI layer, how restaurants run it, and how the marketplace earns money.",
        stats: [
            { label: "For households", value: "They plan meals, track the pantry, and get help cooking" },
            { label: "The AI", value: "It works out what you like and what's selling" },
            { label: "Supply", value: "Restaurants make the kits when they're quiet" },
            { label: "How it earns", value: "Meal kits, B2B services, restaurant software" },
        ],
        highlights: [
            { title: "Start where dinner goes wrong", text: "People usually mean to eat well until dinnertime comes around and they're tired, with the shopping and cooking still to do and no clear idea of what counts as healthy. That's the moment I designed Casa for." },
            { title: "Three parts that share one brain", text: "The app, the restaurant system, and the product studio all sit on the same AI layer, because I didn't want them drifting into three separate products." },
            { title: "Both sides learn", text: "When someone orders a meal or skips one, Casa gets a better idea of what that household wants, and restaurants see the same signals as steadier demand." },
        ],
        sections: [
            {
                title: "What goes wrong at dinner",
                story: [
                    "It's dinnertime, you're tired, and you still have to find a recipe you trust, check the cupboard, go to the shop, and cook.",
                    "I mapped that whole evening because I wanted to find the point where people give up and order takeaway.",
                ],
                body: [
                    "People don't lack recipes. On a weeknight they still have to find one they trust, decide if it suits their goals and their culture, check what's in the cupboard, shop, and then cook it while tired.",
                    "Casa treats all of that as one problem. It takes away the decisions nobody needs to make and leaves people in charge of the rest.",
                ],
                media: { src: casaIntentToDinnerGap, alt: "Casa journey map showing five points where eating well at home breaks down", caption: "From the pitch deck.", fit: "contain", aspect: "16/9" },
            },
            {
                title: "Free recipes, and help cooking them",
                story: [
                    "The recipes are free, and practitioners had a hand in them. The app helps you step by step while you cook, and it keeps track of your pantry.",
                ],
                body: [
                    "Inside the app there are recipes informed by practitioners, step-by-step help while you cook, a pantry tracker, and kits prepared by restaurants. Some nights you might want to learn a dish, and on others you'd rather skip the shopping trip or order a kit that's been matched to you.",
                    "I kept health guidance and meal planning free, so people only pay when they want someone else to do the prep.",
                ],
                media: { src: casaSolutionPillars, alt: "Casa solution architecture showing health-optimized recipes, guided cooking, smart pantry, and meal kits", caption: "What you get with the app.", fit: "contain", aspect: "16/9" },
            },
            {
                title: "Picking a dinner for you",
                story: [
                    "Say you're vegetarian and you get home late on Tuesdays. Casa learns that, and an AI agent goes looking for a meal or a restaurant kit that fits.",
                ],
                body: [
                    "There are three steps. First Casa learns about a household's diet, tastes, routine, and meal plans, and then an AI agent ranks meals and restaurant kits against what it knows. After that, people either cook with guidance or get the kit, once or on a subscription.",
                    "I didn't want any of this to need technical language on screen. If the AI is doing its job, people just get a better suggestion and know what to do next.",
                ],
                media: { src: casaUnderstandMatchDeliver, alt: "Casa experience flow from understanding a user to matching meals and delivering meal kits", caption: "How a suggestion gets made.", fit: "contain", aspect: "16/9" },
            },
            {
                title: "What sits behind the app",
                story: [],
                body: [
                    "Most of Casa sits behind the app that people see. There's a restaurant system for the build sheets, batch plans, labels, and analytics, and I added a product studio so that recipes, nutrition data, and packaging stay consistent.",
                    "I mapped all of these parts together, since each depends on the others. There's no point recommending a meal, for example, if the kitchen can't make it the same way twice.",
                ],
                media: { src: casaProductStack, alt: "Casa product stack showing the consumer app, AI intelligence layer, restaurant OS, and product studio", caption: "The app, the AI, the restaurant system, and the product studio.", fit: "contain", aspect: "16/9" },
            },
            {
                title: "How the AI learns",
                story: [],
                body: [
                    "People tend to be vague about what they like to eat, so I have a language model turn what they say into structured preferences. From there it's up to ranking models to put the kits someone is likely to want, and finish, at the top. Agents keep an eye on demand and food trends too, and restaurants hear about what they find. It all goes into one preference graph, from meal plans and orders to subscriptions, repeat kits, and recipe redesign sprints. If you order something or skip it, that can improve what Casa suggests to you next.",
                ],
                media: { src: casaAiIntelligenceLoop, alt: "Casa AI intelligence loop connecting meal planning, personalization, trend signals, orders, and restaurant recipe redesign", caption: "What the AI picks up from orders and from restaurants, and what it does with that.", fit: "contain", aspect: "16/9" },
            },
            {
                title: "Who makes the kits",
                story: [
                    "Restaurants are busiest at lunch and dinner. In between, the staff are there and the kitchen's mostly free.",
                    "Casa would have its kits made in those hours. The restaurant could earn a second income, and Casa wouldn't have to pay for a central kitchen.",
                ],
                body: [
                    "Restaurants already have the staff, the equipment, and the ingredients, and they're busiest at lunch and dinner, so there are hours in between when the kitchen is underused.",
                    "Casa would use some of those hours to make kits. Restaurants would get a possible second income out of it, and Casa could grow through local partners without having to pay for a central kitchen.",
                ],
                media: { src: casaRestaurantCapacity, alt: "Casa capacity model showing meal-kit preparation between restaurant lunch and dinner peaks", caption: "The hours between lunch and dinner.", fit: "contain", aspect: "16/9" },
            },
        ],
        caseStudy: {
            question: "How can culinary medicine work on a busy weeknight, using kitchens that already exist?",
            framing: "By dinnertime people at home are tired, and there are restaurants nearby with kitchens that aren't busy for part of the day. I thought one could help the other. Casa gives households guidance that suits them and an app that's simple to get through, and it gives local kitchens the software to keep up.",
            processHeading: "From a bad weeknight to a business model",
            processSummary: "I began with the household and worked outward from there to the kitchens. Once I had both sides I went back through it all to see if the product, the deliveries, and the numbers could hold each other up.",
            steps: [
                {
                    title: "Find where dinner breaks down",
                    rationale: "Finding a recipe, trusting it, shopping, and cooking are usually treated as separate tasks, but when you're the one at home doing them it feels like one long slog.",
                    execution: "I mapped out the whole evening because I wanted to find the moment when good intentions turn into an expensive takeaway with who knows what in it.",
                },
                {
                    title: "Turn it into three steps",
                    rationale: "Culinary medicine is out of reach if people have to read the nutrition evidence, adapt it, and cook it by themselves.",
                    execution: "I built the app around understand, match, and deliver. Help ranges from free guidance up to a kit a restaurant has already prepared.",
                },
                {
                    title: "Let it learn from real choices",
                    rationale: "People's answers to a sign-up quiz go stale pretty quickly, so the suggestions have to improve from what they choose, skip, order, and finish.",
                    execution: "I mapped how a language model reads preferences, how kits get ranked, and how agents spot trends, and then how the preference graph ties what households do to what restaurants decide.",
                },
                {
                    title: "Make sure kitchens can deliver",
                    rationale: "The promise falls over if a restaurant can't standardize, forecast, batch, and label the food, or see how it sold.",
                    execution: "I designed the four layers (app, AI, restaurant system, and product studio), then fitted kit production into the quiet hours.",
                },
                {
                    title: "Keep the guidance free",
                    rationale: "If Casa charged for basic advice it would shut people out, and then it wouldn't have the preference data it needs to match meals well.",
                    execution: "I kept the app free, and the income could come from regular kits, services for suppliers and brands, and restaurant software. Clinician referrals would be the first way in, since people trust their clinicians.",
                },
            ],
        },
        media: [
            { src: casaTwoSidedProblem, alt: "Casa two-sided problem frame comparing household dinner friction with restaurant operating friction", short: "What's hard at home, and what's hard in the restaurant.", caption: "Two needs that fit together: households want dinner to be easier, and restaurants want demand they can count on.", fit: "contain", aspect: "16/9" },
            { src: casaAiInputs, alt: "Casa AI model connecting household signals, restaurant capacity, trend intelligence, and creator content", short: "What the AI listens to.", caption: "The AI draws on household habits, restaurant capacity, food trends, and creator content.", fit: "contain", aspect: "16/9" },
            { src: casaBusinessModel, alt: "Casa business model showing meal-kit subscriptions, brand consulting, and restaurant software", short: "How Casa would make money.", caption: "Guidance is free. Money comes from kits and from services for restaurants and brands.", fit: "contain", aspect: "16/9" },
            { src: casaGoToMarket, alt: "Casa go-to-market loop connecting clinician referral, app onboarding, and patient use", short: "The first users would come from clinicians.", caption: "The first plan for finding customers: start with clinicians, who can refer the people who need it, then open it up to everyone else.", fit: "contain", aspect: "16/9" },
        ],
        mediaHeading: "How the product, the AI, and the market fit together",
    },
    {
        id: "swaad",
        title: "SWAAD",
        subtitle: "Meal plans for Indian vegetarian families managing diabetes.",
        brief: {
            role: "Product lead and designer",
            when: "Ongoing",
            with: "Members of the Indian community in Logan",
            result: "A working prototype you can try, with games and a meal planner.",
            points: [
                { title: "It starts with their own food", text: "You keep cooking what you already cook." },
                { title: "You learn as you go", text: "You pick things up from the meals, the swaps, and the games." },
                { title: "It does the counting", text: "It works out the glycemic load, fiber, and sodium, so all you do is pick from a few options." },
            ],
        },
        description: "SWAAD connects local produce with meals that suit people managing diabetes, and it teaches people as they play.",
        image: "https://images.unsplash.com/photo-1490645935967-10de6ba17061?q=80&w=2070&auto=format&fit=crop",
        tags: ["Health Tech", "Nutrition", "Community Health"],
        role: "Product lead, UX designer, and public health researcher",
        client: "My own venture, built with members of the Indian community in Logan",
        duration: "Ongoing; the first design took 4 months",
        tools: ["Figma", "React", "Supabase", "OpenAI API", "Airtable"],
        outcome: "So far I have a concept and a working prototype that pair meal planning for this community with interactive lessons on chronic disease.",
        popout: {
            url: "https://bud-hub-29-10.vercel.app/",
            heading: "Try SWAAD yourself",
            description: "This is the working prototype, so you can click through it.",
            ctaLabel: "Open SWAAD",
            collapsedLabel: "Try SWAAD",
            accessibleLabel: "SWAAD live prototype",
        },
        stats: [
            { label: "Focus", value: "Diabetes and hypertension prevention" },
            { label: "Audience", value: "Indian vegetarian communities in Logan" },
            { label: "Format", value: "Meal planner, games, and a produce explorer" },
            { label: "Approach", value: "Behavior change designed for one culture" },
        ],
        highlights: [
            { title: "Starts with real kitchens", text: "Generic Western diet advice isn't much use to these families, so I started from how they shop and cook and how they talk about health." },
            { title: "Learning by doing", text: "I didn't add a lesson section, because you'll pick things up anyway from choosing a meal, making a swap, or playing one of the games." },
            { title: "Local food at local prices", text: "The recipes only use produce a household can really buy, at prices they can pay, and if there's a health target behind a suggestion it stays in the background." },
        ],
        sections: [
            {
                title: "The problem",
                story: [
                    "If you have diabetes you get told to “eat better” all the time. The advice is generic, and it often comes from a different food culture.",
                    "What you eat at home depends on family habits, what's in the shops, time, money, and the comfort of dishes you know. Few nutrition apps take any of that seriously.",
                ],
                body: [
                    "If you have diabetes or hypertension you get told to “eat better” all the time. Often the advice is generic, comes from a different food culture, and doesn't help with what's sold or affordable nearby.",
                    "In Indian vegetarian households in Logan, what people eat depends on family habits, what's in the shops, time, money, and the comfort of familiar dishes. Few nutrition apps take any of that seriously.",
                ],
            },
            {
                title: "What SWAAD does",
                story: [
                    "Pick a meal, swap an ingredient, or play one of the games. You learn while you're doing it. I left out a lesson section.",
                ],
                body: [
                    "I wanted produce, recipes, and short interactive lessons to be in one app, and I wanted that app to feel at home in the culture. The aim is that people make better choices and don't feel judged or treated like patients while they do it.",
                    "It still works out glycemic load, fiber quality, sodium, and how a meal is put together, but I don't show people those terms, only simple choices.",
                ],
            },
            {
                title: "Why it matters",
                story: [
                    "I don't think you can expect people to just comply. They use an app when it respects their culture, their reasons, and their habits, and SWAAD is how I'm testing that.",
                ],
                body: [
                    "It takes public health evidence and what I learned from the community and makes something serious that's still fun to use.",
                    "It also tests something I believe about digital health: people use it when it respects their culture, their reasons, and their habits. Expecting them to just comply doesn't work.",
                ],
            },
        ],
        media: [
            { src: swaadBranding, alt: "SWAAD branding", short: "Made to feel warm and familiar.", caption: "The branding is meant to make metabolic health feel warm and familiar." },
            { src: swaadMealExplorer, alt: "SWAAD recipe flow", short: "Find a meal by taste, pantry, or health goal.", caption: "Finding a meal by taste, what's in the pantry, and health goals." },
            { src: swaadNutriserve, alt: "SWAAD educational game", short: "A serving game that teaches nutrition.", caption: "A serving game that teaches nutrition as you play." },
            { src: swaadGame, alt: "SWAAD game screen", short: "Everyday trade-offs, made playable.", caption: "The game shows the trade-offs in everyday food choices so they stick." },
        ],
        mediaHeading: "Screens",
    },
    {
        id: "nourish-meal-explorer",
        title: "NOURISH Meal Pairer AI",
        subtitle: "Suggests sides that balance the meal you're having.",
        brief: {
            role: "Concept, design, and code",
            when: "In development",
            with: "NOURISH, Stanford Medicine",
            result: "A working app, now being embedded in the Stanford Medicine NOURISH site.",
            status: "For now the recipes are placeholders, because the team's reviewed library isn't ready yet.",
            points: [
                { title: "You don't have to give up your dish", text: "The app leaves the main alone and works on what goes next to it." },
                { title: "One choice at a time", text: "You see photos and short labels, and you can swap any side you don't like." },
                { title: "It looks at the whole plate", text: "It won't judge a plate until the vegetables, protein, and carbs are all on it." },
            ],
        },
        description: "I built this from start to finish, including the idea, the AI-assisted pairing, the interaction design, the accessibility work, and the code. For now it runs on placeholder recipes while the NOURISH team gets a reviewed library ready for launch.",
        image: nourishGeneratedPairing,
        heroFit: "contain",
        heroAspect: "8/5",
        tags: ["AI Meal Pairing", "Nutrition Education", "Product Engineering"],
        role: "Creator, UX/UI designer, and lead developer",
        client: "NOURISH · Stanford Medicine",
        duration: "In development; release planned in the coming months",
        tools: ["Human-centered design", "Nutrition research synthesis", "Low-health-literacy design", "Next.js", "React", "TypeScript", "Tailwind CSS", "Framer Motion", "Fuse.js", "Accessible interaction design"],
        outcome: "I handed over the working version, and a technical specialist is embedding it in the Stanford Medicine NOURISH site now.",
        links: [
            { label: "Try it live", url: "https://nourish-meal-explorer.vercel.app/" },
            { label: "Source code", url: "https://github.com/Stef-01/nourish-meal-explorer" },
        ],
        popout: {
            url: "https://nourish-meal-explorer.vercel.app/",
            heading: "Build a plate",
            description: "Pick a main dish, add sides, see how the plate balances, and share it. The recipes are still placeholders.",
            ctaLabel: "Open Meal Pairer",
            collapsedLabel: "Try Meal Pairer",
            accessibleLabel: "NOURISH Meal Pairer live version",
        },
        stats: [
            { label: "My part", value: "From the first idea to handoff" },
            { label: "How it goes", value: "Pick a meal, add sides, swap, check, share" },
            { label: "Priority", value: "Clear at any level of health literacy" },
            { label: "Status", value: "Works now; reviewed recipes still to come" },
        ],
        highlights: [
            { title: "Keep the dish people came for", text: "Nobody should have to choose between their culture and their health, so the app never touches the main dish and builds everything else around it." },
            { title: "Less to decode", text: "Where you'd usually get a nutrient table there are example searches, food photos, and short labels, and the extra detail stays closed until you ask for it. If you don't like a side you can change it right there." },
            { title: "Judge the whole plate", text: "A half-finished plate doesn't get assessed. The advice is easier to explain, and to follow, once the vegetables, protein, and carbohydrates are all there." },
        ],
        sections: [
            {
                title: "The problem",
                story: [
                    "You open a nutrition app and it gives you a list of restrictions, or a swap you don't recognize. It's easy to give up there.",
                    "I'd rather ask “What can I add to the meal I already know?” than “What should I stop eating?”",
                ],
                body: [
                    "When you open a lot of nutrition apps you're met with restrictions, a generic meal plan, or swaps you don't recognize. If you came for practical help and still want to eat the food that matters to you, it's easy to give up at that point.",
                    "I'd rather ask “What can I add to the meal I already know?” than “What should I stop eating?” It's a small thing you can do right now, and nobody's lecturing you.",
                ],
            },
            {
                title: "Designing for every level of health literacy",
                story: [
                    "The first thing you see is a search box with familiar examples. You only have to recognize a dish.",
                    "Then it's one decision at a time, in everyday words, with pictures of the plate. The nutrition reasoning is there if you open it.",
                    "Once I had a working app I could see where people needed more explanation, or more control.",
                ],
                body: [
                    "I used a human-centered process in the style of the Stanford d.school, so I started with how people really eat, narrowed it to one decision, and then prototyped the smallest version that made sense. When I had a working app I could see where people needed more explanation or more control. The app asks you to recognize things, because that's easier than having to remember them, and it gives you one decision at a time, in everyday words, with pictures of the plate. The nutrition reasoning is there if you want it, though you don't have to read a dashboard before you can act.",
                ],
            },
            {
                title: "How it works",
                story: [
                    "You pick a dish and the app suggests sides that belong with it. Swap one, and the rest of the plate stays as it was.",
                    "It doesn't mention balance until the vegetables, protein, and carbohydrates are all there. Then you can download the plate, copy it, or share it.",
                ],
                body: [
                    "You start with a dish you know, and the app suggests sides that belong with it. You can look into any of them or swap one out, and the rest of the plate stays as it was.",
                    "When the plate is complete you get a simple view of how the vegetables, protein, and carbohydrates balance out, which you can download, copy, or share.",
                ],
            },
            {
                title: "What I built",
                story: [
                    "I did all of it, from the idea and the pairing flow to the interface and the code.",
                    "It's built with Next.js, React, TypeScript, Tailwind CSS, Framer Motion, and Fuse.js. It works from a keyboard and with a screen reader, and if you've asked your device for reduced motion it respects that.",
                ],
                body: [
                    "The idea was mine, and I also did the information architecture, the pairing flow, the responsive interface, and the content model for meals and sides, and wrote the whole application.",
                    "It's built with Next.js, React, TypeScript, Tailwind CSS, Framer Motion, Fuse.js, and structured pairing data. Cards and dialogs work from the keyboard, you can always see what's in focus, and the controls have labels for screen readers. It adapts to any screen size, and if you've asked your device for reduced motion it respects that.",
                ],
            },
            {
                title: "Where it stands",
                story: [
                    "The app works. The recipes in it are placeholders, and the NOURISH team will replace them with reviewed ones before release.",
                    "A technical specialist is embedding it in the Stanford Medicine NOURISH website now. There's no evidence on health outcomes yet, and we don't know how many people will use it.",
                ],
                body: [
                    "The app works, though for now the recipes and the data behind it are placeholders, which was enough to test the interaction, the content layout, and the pairings. The NOURISH team will replace those with reviewed recipes and program content before release.",
                    "I did the concept, the design, and the code, and a technical specialist is now embedding it in the Stanford Medicine NOURISH website. There's no evidence yet on clinical validation or health outcomes, and we don't know how many people will use it.",
                ],
            },
        ],
        caseStudy: {
            question: "Can AI improve a familiar meal without strange substitutions or nutrition expertise?",
            framing: "I thought it could, as long as it left the main dish alone. So the app offers sides, which people can swap if they change their minds, and it doesn't bring up balance until the whole plate is there to look at. That rule shaped the pairing logic and the code but also the layout and the accessibility work.",
            processHeading: "From a familiar meal to a plate you can explain",
            processSummary: "Every stage had a nutrition principle that I had to turn into a product decision and then into working software. I've written down the reasoning below, and what I did myself.",
            steps: [
                {
                    title: "Start with the meal people already choose",
                    rationale: "Food is part of who people are. Opening with a replacement makes things harder before any help has arrived.",
                    execution: "The first thing you see is a search box with familiar examples. The dish you pick stays the most prominent thing on screen from then on.",
                },
                {
                    title: "Turn “eat healthier” into one decision",
                    rationale: "“Eat healthier” is hard to act on, but picking sides is specific and easy to undo, and it's far simpler than rebuilding a whole diet.",
                    execution: "I gave the product one job, which is to take a main you know and find sides that make the plate more balanced and still go together.",
                },
                {
                    title: "Explain things at the moment of choice",
                    rationale: "People need enough information to trust a suggestion or turn it down. Too much gets in the way, and it's worst for people who know less about nutrition.",
                    execution: "I built dish details with short categories, plain-language notes, a link to the recipe, and a swap button that leaves the other dishes alone.",
                },
                {
                    title: "Look at the whole plate",
                    rationale: "A meal is good or bad as a whole, so vegetables, protein, and carbohydrates mean more together than they do as three separate scores.",
                    execution: "I designed and built the plate-balance view with its three-part legend and written explanation, and the step that takes you there from the pairing.",
                },
                {
                    title: "Make it ready to hand over",
                    rationale: "Even a good-looking prototype has to work on a phone and from a keyboard. It also needs realistic content and a way into the institution that's going to run it.",
                    execution: "I finished the responsive app, with accessible controls, reduced-motion support, and results you can share. Then I set up the repository and the deployment and handed it over for Stanford Medicine to embed.",
                },
            ],
        },
        media: [
            { src: nourishMealDiscovery, alt: "NOURISH Meal Pairer search interface with a familiar-meal prompt and example dishes", short: "Start with a meal you know.", caption: "You start with a meal you know. The examples save you from having to think one up.", fit: "contain", aspect: "8/5" },
            { src: nourishDishDetail, alt: "Dish-detail dialog showing a side dish, compact nutrition categories, a recipe link, and a swap action", short: "Swap a side without leaving the page.", caption: "Details and the swap button appear where you're making the choice, so you never leave the page.", fit: "contain", aspect: "8/5" },
            { src: nourishPlateBalance, alt: "Whole-plate evaluation showing the main dish and sides across vegetables, protein, and carbohydrate categories", short: "See the balance of the whole plate.", caption: "The finished plate, sorted into vegetables, protein, and carbohydrates.", fit: "contain", aspect: "8/5" },
            { src: nourishShareablePlate, alt: "Share dialog offering download, copy, and share actions for the completed meal pairing", short: "Save it or share it.", caption: "Download, copy, or share the result.", fit: "contain", aspect: "8/5" },
            { src: nourishMobileDiscovery, alt: "Mobile NOURISH Meal Pairer search screen with a touch-friendly meal field and example dishes", caption: "The same search on a phone, sized for thumbs.", fit: "contain", aspect: "9/16" },
        ],
        mediaHeading: "Screens",
    },
    {
        id: "pgx-llm-copilot",
        title: "Pharmacogenomics LLM Copilot",
        subtitle: "An AI assistant for prescribing by a patient's genes.",
        brief: {
            role: "GenieRX team leader, and later director",
            when: "April–June 2025",
            with: "Harvard HSIL and Stanford Medicine",
            result: "We came 2nd in the US and 7th worldwide, out of 3,500 teams. Then we got into Harvard's Venture Incubation Program.",
            points: [
                { title: "Good evidence, hard to find in time", text: "There's plenty of guidance on genes and drugs, and it's hard to use when you're short on time." },
                { title: "It all fits on one screen", text: "You see the patient on one side, with the evidence and GenieRX's suggestion next to them." },
                { title: "The clinician has the last word", text: "If you don't agree with a suggestion, you can see where it came from and ignore it." },
            ],
        },
        description: "GenieRX takes a patient's genotype and turns it into safer prescribing for common medications. I led the team of five that built it at the Harvard HSIL hackathon.",
        image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?q=80&w=2070&auto=format&fit=crop",
        tags: ["Pharmacogenomics", "Clinical Decision Support", "LLM"],
        role: "GenieRX team leader, later director (Harvard HSIL); researcher in pharmacogenomic decision support (Stanford Medicine)",
        client: "Harvard Health Systems Innovation Lab · Stanford Medicine",
        duration: "Hackathon and venture incubation; Stanford research ongoing",
        tools: ["LLM prompting", "CPIC guideline logic", "Clinical workflow mapping", "Figma"],
        outcome: "We came 2nd nationally and 7th of 3,500 teams worldwide, and after that I directed GenieRX through the lab's Venture Incubation Program. The clinical workflow draws on Stanford research into prescribing with CPIC guidelines.",
        stats: [
            { label: "Recognition", value: "2nd in the US, 7th of 3,500 teams worldwide" },
            { label: "Team", value: "Five people" },
            { label: "Field", value: "Pharmacogenomics, or gene-guided prescribing" },
            { label: "Built on", value: "CPIC guidelines and Stanford research on LLM decision support" },
        ],
        highlights: [
            { title: "Hard to use in the moment", text: "There's already good guidance on pharmacogenomics, but it's scattered and hard to use when you're prescribing against the clock." },
            { title: "2nd in the US", text: "We came 2nd nationally and 7th of 3,500 teams worldwide at Harvard HSIL, which got us into the Venture Incubation Program." },
            { title: "Built on research", text: "It comes out of Stanford work on prescribing with CPIC guidelines and on getting pharmacogenomics into everyday clinic work." },
        ],
        sections: [
            {
                title: "The problem",
                story: [
                    "A clinician has a prescription to write and not much time. There's good evidence on how this patient's genes affect the drug. It's spread over guidelines and databases.",
                ],
                body: [
                    "Clinicians prescribe quickly, and the pharmacogenomic evidence they need is spread over guidelines and databases.",
                    "GenieRX starts from the genotype and ends at a prescribing action. It doesn't stop at answering a question.",
                ],
            },
            {
                title: "How it works",
                story: [
                    "GenieRX starts from the patient's genotype. The context, the evidence, and a recommended action are all on one screen.",
                    "The clinician can check where it came from and what it trades off in dose or drug choice, and override it if they don't agree.",
                ],
                body: [
                    "On one screen the clinician can see the patient's context, the pharmacogenomic evidence, and a recommended action.",
                    "They can also see where each recommendation came from and what they'd be trading off in dose or drug choice, and if they don't agree they can override it.",
                ],
            },
            {
                title: "Why it matters",
                story: [
                    "I led the team of five that built it at a Harvard hackathon. Stanford research on how CPIC guidelines play out in practice sits behind it.",
                ],
                body: [
                    "Pharmacogenomics only makes prescribing safer if the guidance is there when the prescription gets written. GenieRX puts it there.",
                    "The build held up in competition, and Stanford research on how CPIC guidelines play out in practice sits behind it.",
                ],
            },
        ],
        media: [
            { src: "https://images.unsplash.com/photo-1471864190281-a93a3070b6de?q=80&w=1600&auto=format&fit=crop", alt: "Assorted prescription medications", caption: "Gene-guided prescribing applies to common medications in many drug classes." },
            { src: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?q=80&w=1600&auto=format&fit=crop", alt: "Prescription blister packs", caption: "CPIC guidelines link particular gene variants to a change in dose or drug." },
            { src: "https://images.unsplash.com/photo-1587854692152-cbe660dbde88?q=80&w=1600&auto=format&fit=crop", alt: "Medication capsules from a prescription bottle", caption: "GenieRX brings that guidance up as the prescription is being written." },
        ],
        mediaHeading: "Where it applies",
    },
    {
        id: "neuragility-xr-prehab",
        title: "NeurAgility XR Prehab",
        subtitle: "A headset and a muscle sensor that coach people through prehab.",
        brief: {
            role: "Team lead: concept, interaction design, and build",
            when: "48 hours, 2024",
            with: "Stanford XR Hack the Bay",
            result: "We took 1st in Social Good and 3rd in brain–computer interfaces, and we were overall finalists.",
            status: "A hackathon prototype. It hasn't been clinically validated.",
            points: [
                { title: "See the muscle work", text: "The sensor picks up muscle activity and shows it to you as you move." },
                { title: "Exercise gets a target", text: "In XR there's always something to reach for." },
                { title: "No charts to read", text: "The scene shows you what to do next, so you never have to read a biosignal chart." },
            ],
        },
        description: "Sensors show people which muscles are working, and an XR world turns repetitive exercise into a task with a goal. It's still a hackathon prototype and nobody has validated it clinically yet.",
        image: neuragilityHero,
        heroFit: "contain",
        heroAspect: "16/9",
        tags: ["XR", "Social Good", "Biofeedback"],
        role: "XR concept, interaction design, and prototype build",
        client: "Stanford XR Hack the Bay",
        duration: "48-hour hackathon, 2024",
        tools: ["XR prototyping", "Wearable biosignal feedback", "Movement-based interaction design", "Rapid prototyping"],
        outcome: "We won the Social Good category at Stanford XR Hack the Bay with it.",
        stats: [
            { label: "Recognition", value: "Social Good winner, Stanford XR Hack the Bay" },
            { label: "What it is", value: "A wearable sensor plus an XR exercise" },
            { label: "Aim", value: "Prehab that's clearer, more fun, and easier to repeat" },
            { label: "Images below", value: "Stills from our submitted demo video" },
        ],
        highlights: [
            { title: "You see your own signal", text: "Most equipment hides the signal, but here people can see their own muscle activation and movement." },
            { title: "Exercise with a goal", text: "The XR world gives repetitive prehab targets to reach and progress to see." },
            { title: "What it isn't", text: "We won a hackathon with this concept and the demo works, but we don't claim it's been clinically validated or deployed." },
        ],
        sections: [
            {
                title: "The problem",
                story: [
                    "You're doing the same prehab exercise again, and you can't tell if you're doing it well. The feedback comes late, or it takes a specialist to explain it. People stop.",
                ],
                body: [
                    "It's hard to keep up with prehab when the feedback comes late, doesn't mean much to you, or needs a specialist to explain it.",
                    "NeurAgility shows people their own movement and muscle activation and then turns that signal into something to do in XR. It should feel like you're getting somewhere.",
                ],
            },
            {
                title: "How it works",
                story: [
                    "You put on the sensor and move. It picks up your muscle activity, and that signal drives the XR world.",
                    "One view shows that the sensor is reading you. The other gives you something to reach for. Nobody has to read a biosignal chart.",
                ],
                body: [
                    "The wearable picks up the signal, and that's what drives the XR world. There's a view of the signal to prove that movement is being measured, and then a scene that gives the movement a purpose.",
                    "I don't think anyone should have to read raw biosignals to do their prehab, so the prototype turns them into a training loop with a goal you can see.",
                ],
            },
            {
                title: "Why it works",
                story: [
                    "The headset isn't really the point. People need to trust the signal, and they need a reason to keep going.",
                    "We built it in 48 hours. It won Social Good at Stanford XR Hack the Bay, and it hasn't been clinically validated.",
                ],
                body: [
                    "The headset isn't really the point. What matters is that people can trust the signals and have a reason to keep going, because that's the clinical need.",
                    "It's closer to a care workflow than to a game, since we used XR to support precise movement practice.",
                ],
            },
        ],
        caseStudy: {
            question: "Can XR make prehab clearer and more motivating, without asking people to read biosignal data?",
            framing: "There are two views, one for the evidence of what your body is doing and one for the task that turns movement into action. That makes the prototype believable as health tech, and it's still easy to follow.",
            processHeading: "From movement data to something you can feel",
            processSummary: "We began with why people give up on prehab. Capturing the signal came after that, then making the feedback readable, and last of all a demo that runs.",
            steps: [
                {
                    title: "Treat prehab as a feedback problem",
                    rationale: "People stop when they can't tell if they're doing a movement well, or why it matters that they repeat it.",
                    execution: "So we built NeurAgility for precision prehab and left general fitness alone. Its main promise is clearer feedback and guided repetition.",
                },
                {
                    title: "Show the muscle working",
                    rationale: "People need to see that a health prototype is sensing their real movement, and a live signal helps them believe it.",
                    execution: "Our demo shows the wearable setup and how the signal changes when you go from baseline to activation.",
                },
                {
                    title: "Turn the signal into a task",
                    rationale: "If you're not an expert, raw data doesn't help much, and you need a goal, cues in the scene, and feedback that matches the movement you're making.",
                    execution: "So the demo is built around the step from a technical readout to training inside a 3D world.",
                },
                {
                    title: "Make it play without losing the point",
                    rationale: "It had to be fun and still be about prehab, control, and practice you can repeat.",
                    execution: "We picked footage that shows the person moving next to the XR world, so the game always ties back to real practice.",
                },
                {
                    title: "Finish a working demo",
                    rationale: "The prototype had to show it was useful and possible. A technical trick wasn't enough.",
                    execution: "The demo won Social Good. It makes prehab clearer and more motivating, and it makes no claim about clinical results.",
                },
            ],
        },
        media: [
            { src: neuragilityHero, alt: "NeurAgility title frame reading Precision Prehab Made Easy", caption: "The title card from our demo: precision prehab made easy.", fit: "contain", aspect: "16/9" },
            { src: neuragilityWearable, alt: "Person wearing an XR headset and biosignal setup during the NeurAgility demo", short: "Headset and muscle sensor, worn together.", caption: "The headset and the biosignal sensors, worn together.", fit: "cover", aspect: "16/9" },
            { src: neuragilitySignalBaseline, alt: "Baseline biosignal dashboard from the NeurAgility demo", caption: "The signal at baseline.", fit: "contain", aspect: "16/9" },
            { src: neuragilitySignalActivation, alt: "Biosignal dashboard showing activation during the NeurAgility demo", short: "The signal when a muscle fires.", caption: "The same screen once the muscle activates.", fit: "contain", aspect: "16/9" },
            { src: neuragilityShoulderContext, alt: "Shoulder anatomy and digital interface visual from the NeurAgility demo", caption: "The prototype focuses on shoulder movement and prehab.", fit: "cover", aspect: "16/9" },
            { src: neuragilityXrTraining, alt: "First-person XR environment with movement targets in the NeurAgility prototype", short: "Exercise as targets in space.", caption: "Inside the headset, exercise becomes a set of targets in space.", fit: "cover", aspect: "16/9" },
            { src: neuragilityMovementDemo, alt: "Split-screen NeurAgility demo showing XR environment beside the person performing movement", short: "The movement and the XR world, side by side.", caption: "The clearest moment in the demo: the person moves in the room while the XR world shows the training task.", fit: "cover", aspect: "16/9" },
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
        id: "healthcare-from-the-eye",
        title: "Healthcare from the Eye",
        subtitle: "Getting AI eye scans for people with diabetes into primary care clinics.",
        brief: {
            role: "Student project manager",
            when: "2025",
            with: "Microsoft and Stanford Medicine",
            result: "We wrote a revenue model, an awareness paper, and a staged action plan.",
            points: [
                { title: "The AI was the easy part", text: "AI can already grade a scan. Rural and under-resourced patients still miss out on getting one." },
                { title: "Scan people at their usual clinic", text: "The scan takes two minutes. Then there's everything that has to happen after it." },
                { title: "Someone has to pay for it", text: "At 4,000–8,000 patients, our model projects a profit of $275,000 to $571,000 a year. That still has to be tested." },
            ],
        },
        description: "I was student project manager on a Microsoft and Stanford MED 232 project. I led a team from finding the need through workflow design, stakeholder strategy, reimbursement analysis, and a business model built on scenarios.",
        image: hfteDeviceWorkflow,
        heroFit: "contain",
        heroAspect: "16/9",
        tags: ["Health Systems", "AI Screening", "Stanford Biodesign"],
        role: "Student project manager and health systems lead",
        client: "Microsoft and Stanford MED 232, with Topcon as an imaging partner",
        duration: "2025",
        tools: ["Stanford Biodesign", "Stakeholder interviews", "Literature synthesis", "Workflow mapping", "Business modeling", "Reimbursement analysis", "Strategic planning", "Manuscript development"],
        outcome: "A scenario revenue model, an awareness paper, and a staged action plan. I also contributed to a manuscript on HFTE's potential to disrupt current care.",
        stats: [
            { label: "Who it's for", value: "People in rural and under-resourced areas who miss out on diabetic retinopathy screening" },
            { label: "Pathway", value: "Scan in primary care, AI grading, health record, then referral or follow-up" },
            { label: "What slows it down", value: "Workflow, adoption, and reimbursement" },
            { label: "What we delivered", value: "A revenue model, an awareness paper, and an action plan" },
        ],
        highlights: [
            { title: "The scan is the easy part", text: "Even if the scan is accurate, a clinic might still not use it. We asked what would have to change with the people, the workflows, the data, and the incentives." },
            { title: "Everyone has different work to do", text: "We looked at what patients would get out of it, and also primary care teams, eye specialists, health systems, payers, Microsoft, and Topcon, and what work each of them would have to take on." },
            { title: "What we did with it", text: "The care pathway changed because of what we learned. We also worked out cost scenarios, and the staged action plan sets out what to do first." },
        ],
        sections: [
            {
                title: "The need",
                story: [
                    "Diabetic retinopathy can blind people, and a lot of that could be prevented. AI can already detect it from a picture of the retina.",
                    "People still have to get the picture taken. In rural and underserved places, a lot of them don't.",
                ],
                body: [
                    "A lot of the blindness diabetic retinopathy causes could be prevented. Our research still found a lasting gap in screening, and much lower access for rural and underserved people. AI can detect the disease, so that wasn't what worried us. What we wanted to know was whether the health system could reach people early enough and get them treated. Healthcare from the Eye, or HFTE, takes a non-invasive image of the retina and uses AI to sort patients by risk, and it keeps patients involved along the way. There's a camera in the clinic, but there's also cloud infrastructure, graded results, the electronic health record, consultation, referral, and follow-up.",
                ],
            },
            {
                title: "Working the Biodesign way",
                story: [
                    "I led the team from finding the need to the business case. We talked with stakeholders, read the literature, and asked who benefits and who carries the load.",
                    "The scan can have FDA clearance and still not fit the clinic's routine. Staff have to want it, it has to connect to the health record, and someone needs time for the follow-up.",
                ],
                body: [
                    "Stanford Biodesign has three phases, identify, invent, and implement, and I led the team through all of them. To find the need we talked with stakeholders and read the literature, and once we had screening concepts we had to look at who benefits and who carries the load. In the last phase we turned all of that into operating and business decisions. It isn't enough to prove that a tool works. Even with FDA clearance it still has to fit the clinic's routine, win over staff, connect to the health record, protect data, and leave room for follow-up appointments, and practices and payers need a good reason to take part.",
                ],
            },
            {
                title: "A new screening pathway",
                story: [
                    "You go to your usual clinic and someone takes an image of your retina. A UMass evaluation we cite put the screening at two minutes.",
                    "The algorithm grades it and the result goes in your health record. If it finds disease you get an urgent referral, and if you're lower risk you come back in twelve months.",
                ],
                body: [
                    "The usual route depends on a specialist, so we compared it with one where the images are taken and graded during a primary care visit. In our deck we cite a UMass evaluation, which reported a two-minute screening process and a 75% cut in screening time compared with teleretinal imaging.",
                    "Speed was only part of it, because the new pathway also had to cover image-quality checks, grading by the algorithm, direct export to the health record, and a physician consultation. After that it splits, and people either get an urgent referral because disease was found or come back for follow-up at twelve months if they're lower risk.",
                ],
            },
            {
                title: "Everyone who has to move",
                story: [
                    "Topcon and other partners have the imaging. Microsoft has the cloud. The clinics do the triage and treatment. It's the payers who decide if any of it is affordable.",
                    "Workflow, adoption, and reimbursement kept getting in the way.",
                ],
                body: [
                    "There were a lot of groups involved, so we drew a map of who depends on whom. Topcon and the other imaging partners supply the oculomics side and Microsoft has the cloud that connects it, but patients still get their triage and treatment from primary care and eye clinics. It's payers who decide whether any of it is affordable. And if community and patient groups aren't involved, people may never hear about it or turn up. There were three barriers we kept running into. The first was workflow, and for that clinics would need standard procedures and training. Easier leasing and patient education could help with the second one, adoption. That left reimbursement, and our case was that screening brings people into the right care and doesn't threaten later income.",
                ],
            },
            {
                title: "The business case",
                story: [
                    "Our model says screening 4,000–8,000 patients would bring in $275,000 to $571,000 a year in profit. That's on our assumptions, and nobody has earned it.",
                    "You can change any of the assumptions. That's how we found out which ones need checking.",
                ],
                body: [
                    "The revenue model is a way to try out scenarios, and it isn't a set of results. It covers opportunistic screening, and we had to make assumptions about eligible patients per day, payer mix, and reimbursement, and about the cost of equipment leasing, cloud and algorithm, and staff time.",
                    "On those assumptions, screening 4,000–8,000 patients would bring in an annual profit of roughly $275,000 to $571,000. That's not money anyone has earned, but it's a lot easier to have the discussion with a number in front of you, and it showed us which assumptions need checking.",
                ],
            },
            {
                title: "What we delivered",
                story: [
                    "We wrote an awareness paper, the revenue model, and a staged action plan. I also contributed to a manuscript on how this could disrupt ophthalmology and primary care.",
                ],
                body: [
                    "We wrote an awareness paper to explain HFTE, because there are misconceptions about it that we wanted to clear up. Then there's the revenue model, which tests whether it can pay for itself. The last piece is an action plan, and it goes through workflow, subsidized access, work with payers, data stewardship, and future diagnostic partnerships. I contributed to a manuscript as well, which uses the same analysis to look at how HFTE could disrupt ophthalmology and primary care.",
                ],
            },
        ],
        caseStudy: {
            question: "How does a two-minute retinal scan become care that people can depend on?",
            framing: "Most of what was hard about this had nothing to do with the algorithm. A scan had to fit the working day in primary care, put its results in the health record, and trigger the right referral or follow-up. On top of that, people's incentives had to line up and someone had to pay for it.",
            processHeading: "From an unmet need to a rollout plan",
            processSummary: "We followed identify, invent, and implement, and each phase removed some doubt and left us with something to use in the next one.",
            steps: [
                {
                    title: "Treat screening as an access problem",
                    rationale: "A good test won't save anyone's sight if they never get screened, or if they test positive and then don't get treated.",
                    execution: "I led the needs finding and literature review, which covered screening gaps, rural access, fragmented care, and every step from the scan to follow-up.",
                },
                {
                    title: "Map who's involved and why",
                    rationale: "The benefits, costs, and workload look different depending on whether you're in primary care, ophthalmology, a payer, a technology partner, or a patient.",
                    execution: "I directed the stakeholder map and used our interviews and research to ask about value, burden, ownership, and who depends on whom.",
                },
                {
                    title: "Build the service around a fast scan",
                    rationale: "It doesn't help to have a fast scan if image quality, grading, the health record, consultation, referral, and follow-up don't connect.",
                    execution: "I led the comparison between the specialist route and the primary care route, and then defined the handoffs, the possible results, when to escalate, and what follow-up each one needs.",
                },
                {
                    title: "Put the assumptions on the table",
                    rationale: "Practices and payers won't commit until they can see how patient volume, reimbursement, equipment, software, and staffing affect each other.",
                    execution: "So we built the revenue model with payer mix, patient numbers, leasing, cloud, algorithm, and staff costs all visible, and you can change any of them.",
                },
                {
                    title: "Turn it into a staged plan",
                    rationale: "If you treat workflow, adoption, and reimbursement as one big scaling problem you won't fix any of them, because each needs its own owner, its own evidence, and its place in the order.",
                    execution: "So we wrote an awareness paper, an action plan, and a list of priorities, and the systems analysis went into the manuscript.",
                },
            ],
        },
        media: [
            { src: hfteNeed, alt: "Presentation slide explaining diabetic-retinopathy screening need, retinal damage, screening rates, and rural access disparities", caption: "Where the case starts: people lose sight they could have kept, because screening reaches them too late.", fit: "contain", aspect: "16/9" },
            { src: hfteBiodesignFramework, alt: "Stanford Biodesign framework showing identify, invent, and implement phases from needs finding through business planning", caption: "The Biodesign phases took us from needs finding to a practical plan.", fit: "contain", aspect: "16/9" },
            { src: hfteStakeholderEcosystem, alt: "Healthcare from the Eye ecosystem map grouping technology, health-care, payer, and patient-engagement partners", short: "Everyone who has to move together.", caption: "HFTE only works if several organizations move together, so we mapped all of them.", fit: "contain", aspect: "16/9" },
            { src: hfteWorkflowComparison, alt: "Presentation slide comparing a 30-to-50-minute specialist workflow with a two-minute Healthcare from the Eye pathway", short: "The specialist route, and our route.", caption: "The new pathway puts screening in primary care and keeps the consultation, referral, and follow-up steps.", fit: "contain", aspect: "16/9" },
            { src: hfteScalingChallenges, alt: "Three-column analysis of workflow implementation, adoption, and reimbursement barriers with proposed responses", short: "What slows it down, and our answers.", caption: "Three linked problems: workflow, adoption, and reimbursement.", fit: "contain", aspect: "16/9" },
            { src: hfteRevenueModel, alt: "Scenario revenue model showing patient volume, payer mix, equipment, cloud, algorithm, and staff-cost assumptions", short: "Every assumption can be changed.", caption: "Each assumption is on show, so anyone can change the numbers and see what happens.", fit: "contain", aspect: "16/9" },
            { src: hfteDeliverables, alt: "Presentation slide showing the three project deliverables: revenue model, HFTE awareness paper, and strategic action plan", caption: "The three things we handed over.", fit: "contain", aspect: "16/9" },
        ],
        mediaHeading: "From the project deck",
    },
    {
        id: "ent-readmission-platform",
        title: "PainGone PainGuin",
        subtitle: "An app for the first week home after a child's tonsil surgery.",
        brief: {
            role: "Team member and service designer",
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
        image: entPainGonePainGuinConcept,
        heroFit: "contain",
        heroAspect: "16/9",
        tags: ["Pediatric ENT", "Digital Health", "Stanford Biodesign"],
        role: "Team member and service designer",
        client: "Stanford Biodesign for Digital Health · Team 6, Hospital at Home",
        duration: "10-week program",
        tools: ["Clinical and end-user interviews", "Biodesign needs finding", "Need-statement development", "Literature synthesis", "Stakeholder mapping", "Concept generation and screening", "Care-pathway mapping", "Behavioral design", "Risk-escalation design", "Business-model assumptions", "Pilot planning"],
        outcome: "By the end we had the app and companion concept, a home-recovery workflow, a map of what each group gains, and a staged plan for validating it.",
        links: [
            { label: "Stanford Biodesign process", url: "https://biodesign.stanford.edu/about-us/process.html" },
            { label: "Digital Health course", url: "https://biodesign.stanford.edu/programs/stanford-courses/biodesign-for-digital-health.html" },
        ],
        stats: [
            { label: "Program", value: "BIOE 273 / MED 273, by application" },
            { label: "When it helps", value: "The first seven days at home" },
            { label: "Who it's for", value: "Parents and children, each with their own side" },
            { label: "Status", value: "A concept and a proposed pilot, not yet clinically validated" },
        ],
        highlights: [
            { title: "Taught in class, tested in the field", text: "We had Biodesign teaching and expert mentors, but we also had a real health problem to work on, so we kept going back and forth between the method, what people told us, and what to build." },
            { title: "Everyone in the recovery had a say", text: "ENT surgeons and hospital teams told us about the clinical side and how the work really runs. Children who'd had tonsillitis, and their parents, told us how hard and uncertain care at home can be." },
            { title: "Targets aren't results", text: "We'd like to see fewer readmissions, dehydration caught, better adherence, savings, and ROI, but for now those are all design targets or assumptions and we haven't achieved any of them." },
        ],
        sections: [
            {
                title: "About the program",
                story: [
                    "Biodesign for Digital Health is a ten-week Stanford course you have to apply for. You find a need before you think about technology.",
                    "We had instructors, need coaches, mentors, and more than 50 industry experts to draw on.",
                ],
                body: [
                    "Biodesign for Digital Health (BIOE 273 / MED 273) is a small, application-only course run by the Stanford Mussallem Center for Biodesign. Students from different fields spend ten weeks working on one project. They have experienced instructors, need coaches, mentors, and more than 50 digital health and industry experts to draw on.",
                    "Stanford Biodesign has been refining its method since 2000, and it makes you find an important need that nobody has met before you think about technology. After that you come up with responses and screen them, and you plan a rollout that can survive clinical, operational, regulatory, payment, and business limits.",
                ],
            },
            {
                title: "From the classroom to the field",
                story: [
                    "We interviewed ENT surgeons and worked with hospital teams. They talked about safety, escalation, and discharge.",
                    "Children who'd had tonsillitis talked to us too, and so did their parents. They told us about fluids, food, medicine, and pain, and how much you worry once you've left the hospital.",
                ],
                body: [
                    "You go through Identify, Invent, and Implement in the Biodesign method, though it isn't a straight line and you repeat steps inside each phase. We had a real pediatric ENT problem to try it on, so we observed and researched recovery until we'd narrowed down the need, and then we compared concepts and checked whether the best one could fit real care. We interviewed ENT surgeons and worked with hospital teams, who talked about safety, escalation, and discharge. Children who'd had tonsillitis, and the parents looking after them at home, told us what it's like to manage fluids, food, medicine, and pain, and how much you worry once you've left the hospital.",
                ],
            },
            {
                title: "The gap after discharge",
                story: [
                    "A child comes home after tonsil surgery and won't drink. The parents have a sheet of paper. They may not know how much is enough, if the pain is normal, or when to call.",
                    "Pain can peak in that first week, just as the child stops eating.",
                ],
                body: [
                    "The days after tonsil or adenoid surgery are a fragile time. Parents may leave with a paper instruction sheet and still not know how much their child should drink, if the pain is normal, when medicine is due, or when to call for help.",
                    "The first seven days are the hardest, because pain can peak while appetite and drinking drop off, and children may refuse food, fluids, or medicine. So an app that only informs parents would solve half the problem.",
                ],
            },
            {
                title: "What the interviews changed",
                story: [
                    "Clearer instructions would help the parents. They'd still have a child in pain who won't take the medicine. So we designed for both.",
                    "It was the clinicians who brought up escalation. If you log a symptom and nothing happens, you've only moved the worry onto a screen.",
                ],
                body: [
                    "We learned from the interviews that generic discharge education wasn't going to be enough. Clearer information would help parents, but they also had to get a child in pain to drink, eat, and take medicine, so we designed for both. It was the clinicians who brought up escalation, because if you log a symptom and nothing happens you've only moved the worry onto a screen. So when a parent tracks the day in our design, any risk flag explains itself, and there's always a next step and a way back to the care team.",
                ],
            },
            {
                title: "The concept",
                story: [
                    "PainGone is for the parent. It has the child's care plan and keeps track of medicine, pain, fluids, and food.",
                    "PainGuin is for the child. It's a penguin, and it feels better when the child drinks, eats, or takes medicine.",
                ],
                body: [
                    "Parents get an app called PainGone, which has their child's personal care plan in it along with medicine and pain tracking, fluid and food logs, symptom check-ins, reminders, and risk flags. Parents can ask questions there too, or reach the care team. PainGuin is for the child, and it's a companion that feels better or worse depending on what the child does to recover.",
                    "“Drink your water” is a dry instruction, but it feels real to a child when drinking or eating is how you look after PainGuin. Parents can still see the full picture, so if there's a pattern they can spot it and act on it.",
                ],
            },
            {
                title: "How the week would run",
                story: [
                    "You scan a QR code at discharge and get a plan for your child. At home you log the day, and your child plays with the penguin.",
                    "If the log points to dehydration, or to pain that isn't under control, PainGone flags it and tells you what to do next. It doesn't diagnose anything.",
                ],
                body: [
                    "When the child is discharged, the parent scans a QR code, installs the app, and gets a plan made for their child. Once they're home they log fluids, pain, medicine, food, and symptoms, and the child plays with PainGuin. The app reminds them what's due and flags patterns linked to dehydration or pain that isn't under control.",
                    "We want it to nudge parents before things get serious and to make clear when they should call. I should be clear that this is a proposed support workflow. It doesn't diagnose anything by itself and it hasn't been validated as a monitoring system.",
                ],
            },
            {
                title: "What it had to do, and who would pay",
                story: [
                    "Before we chose a concept we wrote down what it had to do about readmissions, dehydration, cost, and safety.",
                    "Families, hospitals, and insurers all have a stake in it. Every price and saving in our deck is a projection.",
                ],
                body: [
                    "Before we chose a concept we wrote down what it must do for readmissions, catching dehydration, parents' understanding, adherence, cost, and safety. Those criteria helped us screen concepts, and they're also targets for later testing, since the project didn't produce any clinical data against them. Families, ENT departments and hospitals, and insurers all have a stake in this, so we looked at the three groups together. We also sketched out a B2B software model and some national savings scenarios to see if the whole thing was plausible. If you see a price, a saving, or an ROI figure in the deck, it's a projection from assumptions.",
                ],
            },
            {
                title: "What comes next",
                story: [
                    "The first step would be a pilot with Stanford CHARIOT. We still don't know if this is feasible, usable, and safe.",
                    "It hasn't been launched, and we haven't shown that it works.",
                ],
                body: [
                    "The first step would be an early Stanford CHARIOT pilot, because we still don't know if this is feasible, usable, and safe, or whether it fits the clinic. We'd also be looking at what parents understand and how children respond. Before anyone could claim it works there'd have to be a finished MVP, clinical governance, a data and IRB plan, and clear rules for escalation. If the pilot supports it, then it's worth looking at hospital purchasing, quality-improvement funding, reimbursement, insurers, and other procedures. We finished with a plan for validation, so it hasn't been launched and we haven't shown a clinical effect.",
                ],
            },
        ],
        caseStudy: {
            question: "How can we help parents know what to do, and get a child in pain to drink, eat, and take medicine, during the riskiest week at home?",
            framing: "We could have just put the discharge sheet on a phone, but I don't think it would have helped much. Parents have to understand what to do, the child has to go along with it, and someone has to check every day and know when to escalate, so all of that had to fit in one easy routine. We also had to say what evidence it would need before anyone used it.",
            processHeading: "From class to a concept we could test",
            processSummary: "Identify, Invent, and Implement was how we worked, and the steps below show how the teaching turned into interviews, design decisions, prototypes, and a plan for evidence.",
            steps: [
                {
                    title: "See recovery from every side",
                    rationale: "You can't define the need from the hospital's side alone. The work changes once the child and parent go home.",
                    execution: "We interviewed ENT surgeons, worked with hospital teams, and talked with parents and with children who'd had tonsillitis. With a literature review alongside, we mapped the problems with pain, fluids, food, medicine, understanding, and escalation.",
                },
                {
                    title: "Narrow down the need",
                    rationale: "You can collect a lot of observations, but they aren't useful until you've named a population, a problem, an outcome, and fair criteria for choosing between ideas.",
                    execution: "We decided to focus on the seven days at home, and then tested that need against what stakeholders cared about, parents' understanding, the child's cooperation, spotting risk, cost, adherence, and safety.",
                },
                {
                    title: "Compare ideas against the need",
                    rationale: "Biodesign has teams judge ideas against the need, so an early favorite doesn't end up rewriting the problem.",
                    execution: "We compared parent-only, reactive, and generic pediatric approaches. The one we picked was specific to ENT and had two sides, for parents' decisions and for children's behavior.",
                },
                {
                    title: "Prototype the app and the companion",
                    rationale: "It had to work as care. Children and stressed adults both needed to understand it.",
                    execution: "We developed PainGone for plans, logs, reminders, questions, flags, and contacting the care team, and paired it with PainGuin. Then we mapped discharge, the daily routine, alerts, and escalation.",
                },
                {
                    title: "Plan how to prove it",
                    rationale: "If we're going to claim anything about readmissions, safety, detection, adherence, or cost, we need prospective evidence and clinical governance before anything is deployed.",
                    execution: "So we outlined an MVP and a Stanford CHARIOT pilot, and planned for IRB and data, hospital partners, routes to purchase, and a later look at reimbursement.",
                },
            ],
        },
        media: [
            { src: stanfordBiodesignProcess, alt: "Official Stanford Biodesign innovation-process framework showing the iterative Identify, Invent, and Implement phases", caption: "Stanford's own diagram of the process: identify the need, invent against clear criteria, and plan the rollout. Source: Stanford Mussallem Center for Biodesign.", fit: "contain", aspect: "16/9" },
            { src: stanfordBiodesignClassroom, alt: "Stanford Biodesign for Digital Health classroom with a student team presenting a mobile-health concept", caption: "The course mixes teaching, expert critique, and team projects. This is an official Stanford photo of the class, not our team.", fit: "cover", aspect: "16/9" },
            { src: entDischargeResearch, alt: "Research slide showing pediatric ENT anatomy and evidence that caregivers can misunderstand post-operative instructions about hydration, pain, and when to seek help", caption: "Discharge instructions exist. We looked at whether families can understand them and act on them at home.", fit: "contain", aspect: "16/9" },
            { src: entNeedStatement, alt: "Stanford Biodesign need statement for improving home recovery after pediatric tonsillectomy or adenoidectomy", short: "The need we designed for. 40% is a target.", caption: "The 40% cut in readmissions was a target we designed toward. It isn't a result.", fit: "contain", aspect: "16/9" },
            { src: entProductWorkflow, alt: "Four-stage PainGone PainGuin workflow from discharge setup through daily tracking, child engagement, and caregiver alerts", short: "The first week, in four stages.", caption: "The first week in four stages: setup at discharge, daily tracking, the child's companion, and alerts for parents.", fit: "contain", aspect: "16/9" },
            { src: entGapAnalysis, alt: "Gap analysis comparing parent-only, reactive, and generic pediatric tools with the proposed two-sided ENT-specific system", short: "What other tools leave out.", caption: "How it differs from other approaches: it works on the child's behavior, acts early, is specific to ENT, and helps parents understand instructions.", fit: "contain", aspect: "16/9" },
            { src: entValueProposition, alt: "Stakeholder value proposition for pediatric ENT departments, children and caregivers, and insurers", caption: "What families, hospitals, and insurers might each gain.", fit: "contain", aspect: "16/9" },
            { src: entPathToPayment, alt: "Proposed path from a Stanford CHARIOT pilot to hospital purchasing and later reimbursement or insurer partnerships", short: "Evidence first, then payment.", caption: "Evidence comes first. Purchasing and reimbursement are later possibilities.", fit: "contain", aspect: "16/9" },
        ],
        mediaHeading: "From the project deck",
    },
    {
        id: "dialysis-device-gtm",
        title: "Adcem Fidson Dialysis Access",
        subtitle: "A plan to make home dialysis supplies in Nigeria.",
        brief: {
            role: "Product and business development intern",
            when: "April–December 2025",
            with: "Adcem Fidson joint venture, Stanford Seed",
            result: "We have a pilot plan, financial models, partnership documents, and a supply-chain strategy.",
            status: "In planning. The pilot hasn't started.",
            points: [
                { title: "There aren't enough centers", text: "Nigeria has fewer than 250 dialysis centers, and most of them are in cities." },
                { title: "Make the supplies in Nigeria", text: "They'd import only the inputs. That cuts freight, currency, and middleman costs." },
                { title: "Supplies alone aren't enough", text: "The plan has training, infection prevention, and 24/7 support in it too." },
            ],
        },
        description: "I was a Stanford Seed intern with the Adcem Fidson joint venture, and I supported product management and business development. They want to make dialysis products in Nigeria and offer CAPD at home. I worked on manufacturing costs, a home-therapy model called CR-CAPD, clinical rollout, study design, and how to scale.",
        image: adcemLocalManufacturing,
        heroFit: "contain",
        heroAspect: "16/9",
        tags: ["Dialysis Access", "Venture Strategy", "Local Manufacturing"],
        role: "Product Management and Business Development Intern",
        client: "Adcem Fidson joint venture · Stanford Seed",
        duration: "April–December 2025",
        tools: ["Product management", "Business development", "Renal-care pathway design", "Financial modeling", "Partnership design", "Pilot planning", "Supply-chain strategy", "Clinical advisory coordination", "Implementation strategy"],
        outcome: "By the end I'd helped turn the idea into pilot plans, financial models, partnership documents, audits, and a supply-chain strategy.",
        stats: [
            { label: "The partners", value: "Adcem's network and technology, Fidson's factory" },
            { label: "Main therapy", value: "CR-CAPD, peritoneal dialysis at home" },
            { label: "Planned study", value: "20–26 weeks, 24–32 patients, four hospitals" },
            { label: "My work", value: "Pilot, finances, partnerships, audits, and supply chain" },
        ],
        highlights: [
            { title: "Make it locally", text: "Nigeria imports finished dialysis products, and the main idea was to import the inputs instead and move production to a Nigerian manufacturing line." },
            { title: "You can't just sell the bags", text: "If you're going to do CAPD at home you need a catheter put in, staff who are prepared, training, infection prevention, and support that keeps going, and someone has to plan all of that together." },
            { title: "Test it, then grow", text: "There's a proposed study to test the clinical, operational, patient, and cost assumptions before anyone expands it." },
        ],
        sections: [
            {
                title: "The access problem",
                story: [
                    "Nigeria has fewer than 250 dialysis centers, and most of them are in cities. Hemodialysis at one can cost several times the monthly minimum wage.",
                    "The supplies are imported. You pay for freight, currency, and middlemen on every finished product.",
                ],
                body: [
                    "The proposal describes a large gap in kidney care in Nigeria. Chronic kidney disease is common there, but there are fewer than 250 dialysis centers and they're concentrated in cities. Hemodialysis at one of those centers can cost several times the national monthly minimum wage.",
                    "Imports make it worse. You pay for freight, currency, and middlemen on every finished product, and local pharmaceutical manufacturing meets only a minority of the country's demand. You can't really separate the business problem from the public health problem here.",
                ],
            },
            {
                title: "Why a joint venture",
                story: [
                    "Adcem knows dialysis. It has the kidney-care network, the training, and a route to buyers. Fidson has a pharmaceutical line running in a Nigerian factory.",
                    "Between them they could make the consumables in Nigeria and replace the imported ones.",
                ],
                body: [
                    "Adcem has an established kidney-care network and the dialysis expertise to go with it, so it covers training, marketing, and distribution, and it brings the technology transfer and raw-material sourcing as well. Fidson already has a pharmaceutical line running in a Nigerian factory, along with the people who work on it. If the consumables are made in Nigeria they'd replace imported ones, and that changes what they cost, and Adcem's existing relationships already give them a clear route to buyers.",
                ],
            },
            {
                title: "More than a bag set",
                story: [
                    "Dialysis at home means four exchanges a day, done by the patient or whoever looks after them.",
                    "So the plan covers the catheter, one-on-one training, infection prevention, learning materials in local languages, and support at any hour.",
                ],
                body: [
                    "CR-CAPD is built around continuous ambulatory peritoneal dialysis at home. In the proposal, the bag set, transfer set, catheter pathway, and supporting consumables come with a practical plan for using them.",
                    "For patients, we planned catheter placement coordinated by a hospital, one-on-one training, infection-prevention protocols, four exchanges a day, monitoring and reporting, learning materials in local languages, and 24/7 support. That makes the product a supported service as well as hardware.",
                ],
            },
            {
                title: "The planned study",
                story: [
                    "The study would start with 24–32 patients at four teaching hospitals in Lagos, Enugu, and Kano, and run for 20–26 weeks. That's the plan. It hasn't started.",
                    "It would measure infections, hospitalizations, survival, and quality of life, and compare the cost with hemodialysis.",
                ],
                body: [
                    "We proposed a feasibility study of 20–26 weeks at four teaching hospitals in Lagos, Enugu, and Kano, and it would start with 24–32 patients. That's only the plan, so none of these figures are enrollment or results. We'd want it to measure peritonitis and other infections, fluid balance, hospitalizations, survival, and quality of life, and it would ask patients and providers how easy it is to use and how satisfied they are. Costs would be compared with hemodialysis, and it would track what patients pay themselves, so that clinical, operational, and business decisions have something to stand on.",
                ],
            },
            {
                title: "Getting hospitals and patients ready",
                story: [
                    "Every hospital would have to be ready before its first patient. Nephrologists and nurses would get hands-on workshops first.",
                    "Patients would start with the basics, then practice bag exchanges and hygiene. If they don't have those skills they won't take it up, however good the marketing is.",
                ],
                body: [
                    "Every hospital would have to be ready before its first patient. That means hands-on workshops for the nephrologists and nurses, on peritoneal dialysis protocols and infection prevention, and on how to coach patients. Equipment and teaching materials would be supplied, so every site starts from the same standard. CAPD takes some learning. Patients would start with the basics, then practice bag exchanges and hygiene, and learn how to track symptoms and report them, with support continuing afterwards. If people don't have those skills they won't take it up, however good the marketing is.",
                ],
            },
            {
                title: "What I did, and what's next",
                story: [
                    "I worked on the financial models, the partnership documents, the pilot plan, audits, and the supply chain, and I coordinated with clinical advisors.",
                    "Until someone runs the pilot, all of our results are projections.",
                ],
                body: [
                    "I worked on the financial models and partnership documents, and on planning the pilot and how to implement it. There were also audits and supply-chain planning, and I coordinated with clinical advisors. Nobody has run the pilot yet, so this is still strategy and planning and the clinical and commercial results are only projected. If the study goes ahead, it's meant to give the venture a clinical publication, and something to take to nephrology leaders, policymakers, and insurers. After that we'd want community outreach, and to repeat the model elsewhere.",
                ],
            },
        ],
        caseStudy: {
            question: "How can a joint venture make dialysis easier to reach, and show that doing it at home is safe and can last?",
            framing: "A product catalog wouldn't have been enough. Someone had to make the products locally, govern the venture, prepare the hospitals, train the patients, provide clinical support, and keep supply steady, and there had to be a plan for collecting the evidence to scale.",
            processHeading: "From a market problem to a care model",
            processSummary: "We handled cost, delivery, and proof as one problem. For each phase I've written down the reasoning and the documents I helped produce.",
            steps: [
                {
                    title: "Find out why people can't get dialysis",
                    rationale: "You can have plenty of demand and still have people who can't get dialysis. The products are imported, there isn't much local production, the clinics are clustered in cities, and you have to keep paying for consumables.",
                    execution: "I took the evidence from the proposal and wrote one problem statement that covers clinical need, treatment costs, supply risk, and manufacturing capacity.",
                },
                {
                    title: "Decide who does what",
                    rationale: "With two companies involved, you have to know who does what before anything can start. That goes for technology transfer, production, and quality, and for sourcing, training, purchase commitments, and distribution as well.",
                    execution: "I helped with the partnership documents, the financial models, and the governance planning, and with working out the split between Adcem's dialysis work and Fidson's manufacturing.",
                },
                {
                    title: "Plan a service, not a bag set",
                    rationale: "Dialysis at home hands technical work to patients and caregivers. Catheters, training, hygiene, monitoring, and support all become part of the product.",
                    execution: "I mapped the proposed route for patients and hospitals: catheter placement, four exchanges a day, staff workshops, infection prevention, reporting, and 24/7 support.",
                },
                {
                    title: "Learn as much as possible from the study",
                    rationale: "Before it expands, the venture needs evidence on safety, usability, how ready each site is, patient experience, cost, and whether it can run day to day.",
                    execution: "I supported the design of the 20–26 week pilot at four hospitals and its plan for measuring infection, fluid balance, hospitalization, survival, quality of life, feedback, and spending.",
                },
                {
                    title: "Link the results to the next decision",
                    rationale: "Good clinical findings don't mean the factory is ready or that payers are interested, and it takes a while to get professional support and community trust.",
                    execution: "They all need their own evidence, which is why I linked the things the pilot should show to the step each one leads to, from publication and contact with nephrologists through to insurance advocacy, outreach, supply planning, and whether to repeat it elsewhere.",
                },
            ],
        },
        media: [
            { src: adcemDialysisMarket, alt: "Joint-venture proposal slide summarizing chronic kidney disease and dialysis demand estimates in Nigeria and across Africa", short: "The need in Nigeria and across Africa.", caption: "Estimates of dialysis need in Nigeria and across Africa, from the proposal.", fit: "contain", aspect: "16/9" },
            { src: adcemMarketPainPoints, alt: "Four-part analysis of Nigeria's fragmented medical-supply market, import reliance, limited local production, and sector complexity", short: "Four problems in the supply market.", caption: "Four problems in the market: scattered suppliers, reliance on imports, little local production, and a complicated sector.", fit: "contain", aspect: "16/9" },
            { src: adcemLocalManufacturing, alt: "Current-state and future-state model showing the shift from imported finished dialysis goods to local Nigerian manufacturing", caption: "The plan on one slide: import the inputs, manufacture locally, and pass the savings on to patients.", fit: "contain", aspect: "16/9" },
        ],
        mediaHeading: "From the proposal",
    },
];
