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
        subtitle: "A free app that plans your weeknight dinners. Local restaurants make the kits.",
        brief: {
            role: "Founder and product lead",
            when: "2026, ongoing",
            with: "My own venture, pre-seed",
            result: "A full design for the app, its AI, the restaurant system, and the business model.",
            points: [
                { title: "Dinner is the hard part", text: "After work you still have to choose, shop, and cook. Casa takes the first two off you." },
                { title: "It gets to know your tastes", text: "What you order, and what you skip, shapes the next suggestion." },
                { title: "Restaurants have the time", text: "They'd use the slow hours between lunch and dinner, so Casa doesn't need a kitchen of its own." },
            ],
        },
        description: "Casa is a free app, an AI layer, and a restaurant operating system that run as one service. It learns what a household likes and suggests meals people will really cook. Restaurants get the planning software they need to make kits on a regular schedule.",
        image: casaPitchCover,
        heroFit: "contain",
        heroAspect: "16/9",
        tags: ["Culinary Medicine", "AI Product Strategy", "Marketplace Design"],
        role: "Founder and product lead; also designed the business model",
        client: "Pre-seed venture concept",
        duration: "2026 · ongoing",
        tools: ["Service blueprinting", "Consumer journey mapping", "Preference graph design", "AI and ML product architecture", "Recommendation systems", "Restaurant workflow design", "Marketplace business modeling", "Clinician referral pathway"],
        outcome: "A full product design: the app, the AI layer, how restaurants run it, and how the marketplace earns money.",
        stats: [
            { label: "For households", value: "Meal planning, pantry help, guided cooking" },
            { label: "The AI", value: "Preferences, ranking, trends, forecasting" },
            { label: "Supply", value: "Kits made in restaurants' quiet hours" },
            { label: "How it earns", value: "Meal kits, B2B services, restaurant software" },
        ],
        highlights: [
            { title: "Start where dinner goes wrong", text: "Good intentions usually give out around dinnertime. People are tired, they still have to shop and cook, and they aren't sure what counts as healthy. Casa starts there." },
            { title: "One service with three parts", text: "The app, the restaurant system, and the product studio all run on the same AI layer, so they don't drift into separate products." },
            { title: "Both sides learn", text: "Every order or skipped meal teaches Casa what a household wants. Restaurants see the same signals as steadier demand." },
        ],
        sections: [
            {
                title: "The gap between meaning to eat well and dinner",
                body: [
                    "People don't lack recipes. On a weeknight they still have to find one they trust, decide if it suits their goals and their culture, check what's in the cupboard, shop, and then cook it while tired.",
                    "Casa treats all of that as one problem. It takes away the decisions nobody needs to make and leaves people in charge of the rest.",
                ],
                media: { src: casaIntentToDinnerGap, alt: "Casa journey map showing five points where eating well at home breaks down", caption: "The pitch deck names five points where dinner falls apart, from finding a recipe to cooking it tired.", fit: "contain", aspect: "16/9" },
            },
            {
                title: "Making culinary medicine usable",
                body: [
                    "The app has recipes informed by practitioners, step-by-step cooking help, and a pantry tracker. There are also kits prepared by restaurants. People pick what suits the night: learn a dish, save a shopping trip, or order a matched kit.",
                    "Health guidance and meal planning stay free. People only pay when they want someone else to do the prep.",
                ],
                media: { src: casaSolutionPillars, alt: "Casa solution architecture showing health-optimized recipes, guided cooking, smart pantry, and meal kits", caption: "What people get: trusted recipes, help with cooking, a smart pantry, and meal kits.", fit: "contain", aspect: "16/9" },
            },
            {
                title: "Understand, match, deliver",
                body: [
                    "There are three steps. Casa first learns about a household's diet, tastes, routine, and meal plans. An AI agent then ranks meals and restaurant kits against that. After that people either cook with guidance or get the kit, once or on a subscription.",
                    "None of this needs technical language on screen. If the AI is working, people just see a better suggestion and know what to do next.",
                ],
                media: { src: casaUnderstandMatchDeliver, alt: "Casa experience flow from understanding a user to matching meals and delivering meal kits", caption: "Three steps for the user: understand, match, and deliver.", fit: "contain", aspect: "16/9" },
            },
            {
                title: "What sits behind the app",
                body: [
                    "The app is the part people see. Behind it, the restaurant system handles build sheets, batch plans, labels, and analytics. A product studio keeps recipes, nutrition data, and packaging consistent.",
                    "I mapped these parts together because they depend on each other. There's no point recommending a meal that a kitchen can't make the same way twice.",
                ],
                media: { src: casaProductStack, alt: "Casa product stack showing the consumer app, AI intelligence layer, restaurant OS, and product studio", caption: "The four layers, from the app down to the systems that make and pack the kits.", fit: "contain", aspect: "16/9" },
            },
            {
                title: "How the AI learns",
                body: [
                    "A language model turns loose descriptions of taste into structured preferences. Ranking models then put the kits someone is likely to want, and finish, at the top. Agents watch demand and food trends and pass what they find to restaurants.",
                    "All of it feeds one preference graph: meal plans, orders, subscriptions, repeat kits, and recipe redesign sprints. Each order or skip can improve the next suggestion.",
                ],
                media: { src: casaAiIntelligenceLoop, alt: "Casa AI intelligence loop connecting meal planning, personalization, trend signals, orders, and restaurant recipe redesign", caption: "How signals from households and restaurants feed into the next round of suggestions.", fit: "contain", aspect: "16/9" },
            },
            {
                title: "Adding supply without building kitchens",
                body: [
                    "Restaurants already have the staff, equipment, and ingredients. They're busiest at lunch and dinner, which leaves hours in between when the kitchen is underused.",
                    "Casa would use some of those hours to make kits. Restaurants get a possible second income, and Casa can grow through local partners instead of paying for a central kitchen.",
                ],
                media: { src: casaRestaurantCapacity, alt: "Casa capacity model showing meal-kit preparation between restaurant lunch and dinner peaks", caption: "Kit prep fits into the quiet hours between lunch and dinner.", fit: "contain", aspect: "16/9" },
            },
        ],
        caseStudy: {
            question: "How can culinary medicine work on a busy weeknight, using kitchens that already exist?",
            framing: "Tired households and underused restaurant kitchens looked like two halves of one problem. So I designed for both: personal guidance and a simple path through the app on one side, and on the other the software local kitchens need to keep up with it.",
            processHeading: "From a bad weeknight to a business model",
            processSummary: "I started with the household problem and worked out to a service with two sides. Then I checked whether the product, the deliveries, and the numbers could hold each other up.",
            steps: [
                {
                    title: "Find where dinner breaks down",
                    rationale: "Finding a recipe, trusting it, shopping, and cooking are usually treated as separate tasks. At home they feel like one long slog.",
                    execution: "I mapped the whole evening and looked for the moment when good intentions turn into an expensive takeaway with who knows what in it.",
                },
                {
                    title: "Turn it into three steps",
                    rationale: "Culinary medicine is out of reach if people have to read the nutrition evidence, adapt it, and cook it by themselves.",
                    execution: "I built the app around understand, match, and deliver. Help ranges from free guidance up to a kit a restaurant has already prepared.",
                },
                {
                    title: "Let it learn from real choices",
                    rationale: "A sign-up quiz goes stale. Suggestions have to improve from what people choose, skip, order, and finish.",
                    execution: "I mapped how a language model reads preferences, how kits get ranked, how agents spot trends, and how the preference graph ties household behavior to restaurant decisions.",
                },
                {
                    title: "Make sure kitchens can deliver",
                    rationale: "The promise falls over if a restaurant can't standardize, forecast, batch, and label the food, or see how it sold.",
                    execution: "I designed the four layers (app, AI, restaurant system, and product studio), then fitted kit production into the quiet hours.",
                },
                {
                    title: "Keep the guidance free",
                    rationale: "Charging for basic advice would shut people out. It would also cost Casa the preference data it needs to match meals well.",
                    execution: "The app stays free. Income could come from regular kits, services for suppliers and brands, and restaurant software. Clinician referrals are the first way in, because people trust them.",
                },
            ],
        },
        media: [
            { src: casaTwoSidedProblem, alt: "Casa two-sided problem frame comparing household dinner friction with restaurant operating friction", short: "Two needs that fit: easier dinners and steadier demand.", caption: "Two needs that fit together: households want dinner to be easier, and restaurants want demand they can count on.", fit: "contain", aspect: "16/9" },
            { src: casaAiInputs, alt: "Casa AI model connecting household signals, restaurant capacity, trend intelligence, and creator content", short: "What the AI listens to.", caption: "The AI draws on household habits, restaurant capacity, food trends, and creator content.", fit: "contain", aspect: "16/9" },
            { src: casaBusinessModel, alt: "Casa business model showing meal-kit subscriptions, brand consulting, and restaurant software", short: "Guidance is free. Kits and services pay for it.", caption: "Guidance is free. Money comes from kits and from services for restaurants and brands.", fit: "contain", aspect: "16/9" },
            { src: casaGoToMarket, alt: "Casa go-to-market loop connecting clinician referral, app onboarding, and patient use", short: "Clinicians refer the first users.", caption: "The first plan for finding customers: start with clinicians, who can refer the people who need it, then open it up to everyone else.", fit: "contain", aspect: "16/9" },
        ],
        mediaHeading: "How the product, the AI, and the market fit together",
    },
    {
        id: "swaad",
        title: "SWAAD",
        subtitle: "Meal plans for Indian vegetarian families managing diabetes, made from food they already cook.",
        brief: {
            role: "Product lead, designer, and researcher",
            when: "Ongoing",
            with: "Members of the Indian community in Logan",
            result: "A working prototype with a meal planner, games, and a produce explorer.",
            points: [
                { title: "Most diet advice assumes Western food", text: "SWAAD starts with what these families already buy and cook." },
                { title: "You learn as you go", text: "You pick things up from the meals, the swaps, and the games." },
                { title: "It does the counting", text: "SWAAD works out the glycemic load, fiber, and sodium. You just pick from a few options." },
            ],
        },
        description: "SWAAD connects local produce with meals that suit people managing diabetes, and it teaches through play.",
        image: "https://images.unsplash.com/photo-1490645935967-10de6ba17061?q=80&w=2070&auto=format&fit=crop",
        tags: ["Health Tech", "Nutrition", "Community Health"],
        role: "Product lead, UX designer, and public health researcher",
        client: "My own venture, built with members of the Indian community in Logan",
        duration: "Ongoing; the first design took 4 months",
        tools: ["Figma", "React", "Supabase", "OpenAI API", "Airtable"],
        outcome: "A concept and working prototype that pair meal planning for this community with interactive lessons on chronic disease.",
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
            { title: "Starts with real kitchens", text: "It begins with how families shop, cook, and talk about health, and leaves generic Western diet advice aside." },
            { title: "You learn by using it", text: "There's no separate lesson section. People pick things up from the meals they choose, the swaps they make, and the games." },
            { title: "Local and affordable", text: "Produce, prices, and recipes are matched to what a household can really buy. Abstract health targets stay in the background." },
        ],
        sections: [
            {
                title: "The problem",
                body: [
                    "People with diabetes or hypertension get told to “eat better” all the time. The advice is often generic, culturally distant, and no help with what's sold or affordable nearby.",
                    "In Indian vegetarian households in Logan, food choices depend on family habits, what's in the shops, time, money, and the comfort of familiar dishes. Few nutrition apps take any of that seriously.",
                ],
            },
            {
                title: "What SWAAD does",
                body: [
                    "SWAAD puts produce, recipes, and short interactive lessons in one app that feels at home in the culture. The aim is better choices without anyone feeling judged or treated like a patient.",
                    "Underneath, it looks at glycemic load, fiber quality, sodium, and how a meal is put together. People don't see those terms. They see simple choices.",
                ],
            },
            {
                title: "Why it matters",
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
        subtitle: "Tell it what you're having, and it suggests sides to balance the plate.",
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
        description: "I built this from start to finish: the idea, the AI-assisted pairing, the interaction design, accessibility, and the code. It currently runs on placeholder recipes while the NOURISH team prepares a reviewed library for launch.",
        image: nourishGeneratedPairing,
        heroFit: "contain",
        heroAspect: "8/5",
        tags: ["AI Meal Pairing", "Nutrition Education", "Product Engineering"],
        role: "Creator, UX/UI designer, and lead developer",
        client: "NOURISH · Stanford Medicine",
        duration: "In development; release planned in the coming months",
        tools: ["Human-centered design", "Nutrition research synthesis", "Low-health-literacy design", "Next.js", "React", "TypeScript", "Tailwind CSS", "Framer Motion", "Fuse.js", "Accessible interaction design"],
        outcome: "I came up with the concept, built the working version, and handed it over. A technical specialist is now embedding it in the Stanford Medicine NOURISH site.",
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
            { title: "Keep the dish people came for", text: "The main dish stays put and everything else is built around it. People shouldn't have to choose between their culture and their health." },
            { title: "Less to decode", text: "Example searches, food photos, and short labels do the job that nutrient tables usually do. Sides can be swapped in place, and extra detail opens only if you ask for it." },
            { title: "Judge the whole plate", text: "Nothing is assessed until the vegetables, protein, and carbohydrates are all there. That makes the advice easier to explain, and easier to follow." },
        ],
        sections: [
            {
                title: "The problem",
                body: [
                    "Many nutrition apps open with restrictions, a generic meal plan, or swaps nobody recognizes. That puts people off straight away if they want practical help and still want to eat the food that matters to them.",
                    "So the question changes from “What should I stop eating?” to “What can I add to the meal I already know?” It's a small, concrete task, and it doesn't feel like a lecture.",
                ],
            },
            {
                title: "Designing for every level of health literacy",
                body: [
                    "I used a human-centered process in the style of the Stanford d.school. I started with how people really eat, narrowed it to one decision, and prototyped the smallest version that made sense. Then I used the working app to find where people needed more explanation or more control.",
                    "The app asks people to recognize things, not remember them. There's one decision at a time, in everyday words, with pictures of the plate. The nutrition reasoning is there for anyone who wants it, but you don't have to read a dashboard before you can act.",
                ],
            },
            {
                title: "How it works",
                body: [
                    "You start with a dish you know. The app suggests sides that belong with it, and you can look into any of them or swap one out. The rest of the plate stays as it was.",
                    "Once the plate is complete, a simple view shows the balance of vegetables, protein, and carbohydrates. You can download the result, copy it, or share it.",
                ],
            },
            {
                title: "What I built",
                body: [
                    "The idea was mine, and so were the information architecture, the pairing flow, the responsive interface, and the content model for meals and sides. I wrote the whole application too.",
                    "It's built with Next.js, React, TypeScript, Tailwind CSS, Framer Motion, Fuse.js, and structured pairing data. Cards and dialogs work from the keyboard, you can always see what's in focus, and controls are labeled for screen readers. It adapts to any screen size and respects reduced-motion settings.",
                ],
            },
            {
                title: "Where it stands",
                body: [
                    "The app works, but the recipes and supporting data are placeholders for testing the interaction, the content layout, and the pairings. Before release the NOURISH team will replace them with reviewed recipes and program content.",
                    "A technical specialist is doing the behind-the-scenes work of embedding it in the Stanford Medicine NOURISH website. My part was the concept, the design, and the code. There's no evidence yet on clinical validation, health outcomes, or how many people will use it.",
                ],
            },
        ],
        caseStudy: {
            question: "Can AI improve a familiar meal without strange substitutions or nutrition expertise?",
            framing: "My answer was to leave the main dish alone, offer sides people can change their minds about, and talk about balance only once the whole plate is visible. That one rule shaped the code, the layout, the pairing logic, and the accessibility work.",
            processHeading: "From a familiar meal to a plate you can explain",
            processSummary: "At each stage I turned a nutrition principle into a product decision, then into working software. This covers the reasoning and what I did myself.",
            steps: [
                {
                    title: "Start with the meal people already choose",
                    rationale: "Food is part of who people are. Opening with a replacement makes things harder before any help has arrived.",
                    execution: "The first thing you see is a search box with familiar examples. The dish you pick stays the most prominent thing on screen from then on.",
                },
                {
                    title: "Turn “eat healthier” into one decision",
                    rationale: "“Eat healthier” is hard to act on. Picking sides is specific, easy to undo, and far simpler than rebuilding a whole diet.",
                    execution: "I gave the product one job: take a familiar main and find sides that make the plate more balanced and still go together.",
                },
                {
                    title: "Explain things at the moment of choice",
                    rationale: "People need enough information to trust a suggestion or turn it down. Too much gets in the way, and it's worst for people who know less about nutrition.",
                    execution: "I built dish details with short categories, plain-language notes, a link to the recipe, and a swap button that leaves the other dishes alone.",
                },
                {
                    title: "Look at the whole plate",
                    rationale: "A meal is good or bad as a whole. Vegetables, protein, and carbohydrates mean more together than as three separate scores.",
                    execution: "I designed and built the plate-balance view, its three-part legend, the written explanation, and the step from pairing to checking.",
                },
                {
                    title: "Make it ready to hand over",
                    rationale: "A good-looking prototype still has to work on a phone and from a keyboard. It also needs realistic content and a way into the institution that will run it.",
                    execution: "I finished the responsive app with accessible controls, reduced-motion support, and shareable results. Then I set up the repository and deployment and handed it over for Stanford Medicine to embed.",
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
        subtitle: "An AI assistant that helps clinicians prescribe by a patient's genes. 2nd in the US at Harvard HSIL.",
        brief: {
            role: "GenieRX team leader, then director",
            when: "April–June 2025",
            with: "Harvard HSIL and Stanford Medicine",
            result: "2nd in the US and 7th of 3,500 teams worldwide, then Harvard's Venture Incubation Program.",
            points: [
                { title: "The evidence is scattered", text: "Guidance on genes and drugs exists, but it's hard to use against the clock." },
                { title: "It all fits on one screen", text: "You see the patient, the evidence, and what GenieRX suggests, side by side." },
                { title: "The clinician decides", text: "Each suggestion shows where it came from, so a clinician can check it or ignore it." },
            ],
        },
        description: "It turns a patient's genotype into safer prescribing for common medications. Five of us built it at the Harvard HSIL hackathon and then took it through the lab's Venture Incubation Program. It rests on Stanford research into prescribing with CPIC guidelines.",
        image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?q=80&w=2070&auto=format&fit=crop",
        tags: ["Pharmacogenomics", "Clinical Decision Support", "LLM"],
        role: "GenieRX team leader, later director (Harvard HSIL); researcher in pharmacogenomic decision support (Stanford Medicine)",
        client: "Harvard Health Systems Innovation Lab · Stanford Medicine",
        duration: "Hackathon and venture incubation; Stanford research ongoing",
        tools: ["LLM prompting", "CPIC guideline logic", "Clinical workflow mapping", "Figma"],
        outcome: "I led a team of five to 2nd nationally and 7th of 3,500 teams worldwide, then directed GenieRX through the HSIL Venture Incubation Program. The clinical workflow draws on Stanford research into prescribing with CPIC guidelines.",
        stats: [
            { label: "Recognition", value: "2nd in the US, 7th of 3,500 teams worldwide" },
            { label: "Team", value: "Five people" },
            { label: "Field", value: "Pharmacogenomics, or gene-guided prescribing" },
            { label: "Built on", value: "CPIC guidelines and Stanford research on LLM decision support" },
        ],
        highlights: [
            { title: "The gap", text: "Pharmacogenomic guidance exists. It's scattered, though, and hard to use when you're prescribing against the clock." },
            { title: "2nd in the US", text: "The judges at Harvard HSIL placed us 2nd nationally and 7th of 3,500 teams worldwide. That got us into the Venture Incubation Program." },
            { title: "Built on research", text: "It comes out of Stanford work on prescribing with CPIC guidelines and getting pharmacogenomics into everyday clinic work." },
        ],
        sections: [
            {
                title: "The problem",
                body: [
                    "Clinicians prescribe quickly, and the pharmacogenomic evidence they need is spread over guidelines and databases.",
                    "GenieRX starts from the genotype and ends at a prescribing action. It doesn't stop at answering a question.",
                ],
            },
            {
                title: "How it works",
                body: [
                    "One screen shows the patient's context, the pharmacogenomic evidence, and a recommended action.",
                    "Every recommendation shows its source and where the trade-offs in dose or drug choice are. The clinician can trust it or override it.",
                ],
            },
            {
                title: "Why it matters",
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
        subtitle: "A headset and a wearable muscle sensor that coach people through prehab. We won Social Good at Stanford XR.",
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
        description: "Sensors show people which muscles are working, and an XR world turns repetitive exercise into a task with a goal. It's still a hackathon prototype and hasn't been clinically validated.",
        image: neuragilityHero,
        heroFit: "contain",
        heroAspect: "16/9",
        tags: ["XR", "Social Good", "Biofeedback"],
        role: "XR concept, interaction design, and prototype build",
        client: "Stanford XR Hack the Bay",
        duration: "48-hour hackathon, 2024",
        tools: ["XR prototyping", "Wearable biosignal feedback", "Movement-based interaction design", "Rapid prototyping"],
        outcome: "Won the Social Good category at Stanford XR Hack the Bay.",
        stats: [
            { label: "Recognition", value: "Social Good winner, Stanford XR Hack the Bay" },
            { label: "What it is", value: "A wearable sensor plus an XR exercise" },
            { label: "Aim", value: "Prehab that's clearer, more fun, and easier to repeat" },
            { label: "Images below", value: "Stills from our submitted demo video" },
        ],
        highlights: [
            { title: "Signals you can see", text: "People see their own muscle activation and movement. It isn't hidden in the equipment." },
            { title: "Exercise with a goal", text: "The XR world gives repetitive prehab targets to reach and progress to see." },
            { title: "What it isn't", text: "This is a winning hackathon concept with a working demo. We don't claim it's been clinically validated or deployed." },
        ],
        sections: [
            {
                title: "The problem",
                body: [
                    "Prehab is hard to keep up. Feedback comes late, means little, or needs a specialist to explain it.",
                    "NeurAgility shows people their own movement and muscle activation, then turns that signal into an XR task. It should feel like getting somewhere, not like doing what you're told.",
                ],
            },
            {
                title: "How it works",
                body: [
                    "A wearable picks up the signal and drives the XR world. The signal view proves that movement is being measured, and the scene gives it a purpose.",
                    "Nobody has to read raw biosignals. The prototype turns them into a training loop with a goal you can see.",
                ],
            },
            {
                title: "Why it works",
                body: [
                    "It answers a clinical need with signals people can trust and a reason to keep going. The headset isn't the point.",
                    "The XR part supports precise movement practice, so it sits closer to a care workflow than to a game.",
                ],
            },
        ],
        caseStudy: {
            question: "Can XR make prehab clearer and more motivating, without asking people to read biosignal data?",
            framing: "There are two views. One is the evidence, which shows what the body is doing. The other is the task, which turns movement into action. Keeping them apart makes the prototype believable as health tech and still easy to follow.",
            processHeading: "From movement data to something you can feel",
            processSummary: "We began with why people give up on prehab. Then we worked through capturing the signal, making the feedback readable, and building a demo that runs.",
            steps: [
                {
                    title: "Treat prehab as a feedback problem",
                    rationale: "People stop when they can't tell if they're doing a movement well or why repeating it matters.",
                    execution: "We built NeurAgility for precision prehab, not general fitness. Its main promise is clearer feedback and guided repetition.",
                },
                {
                    title: "Show the muscle working",
                    rationale: "In a health prototype, people have to see that their real movement is being sensed. A live signal helps them believe it.",
                    execution: "Our demo shows the wearable setup and how the signal changes between baseline and activation.",
                },
                {
                    title: "Turn the signal into a task",
                    rationale: "Raw data helps experts. Everyone else needs a goal, cues in the scene, and feedback that matches the movement they're making.",
                    execution: "We built the demo around the step from a technical readout to training inside a 3D world.",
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
                { title: "The AI was the easy part", text: "AI can already grade a scan. The trouble is that rural and under-resourced patients still miss out on getting one." },
                { title: "Scan people at their usual clinic", text: "The scan takes two minutes. We mapped everything that has to happen after it." },
                { title: "Someone has to pay for it", text: "At 4,000–8,000 patients, our model projects $275,000 to $571,000 a year. That still has to be tested." },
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
            { title: "The rollout, not the algorithm", text: "Accuracy wasn't the hardest question. We asked what has to change for people, workflows, data, and incentives before AI screening works in routine care." },
            { title: "Who gains and who does the work", text: "Patients, primary care teams, eye specialists, health systems, payers, Microsoft, and Topcon each get something different out of it. They each take on different work too." },
            { title: "From research to decisions", text: "What we learned became a revised care pathway, cost scenarios, priorities for adoption, and a staged action plan." },
        ],
        sections: [
            {
                title: "The need",
                body: [
                    "Diabetic retinopathy causes a lot of preventable blindness. Our research still found a lasting gap in screening, and much lower access for rural and underserved people. Whether AI could detect the disease wasn't the problem. The open question was whether the health system could reach people early enough and get them treated.",
                    "Healthcare from the Eye (HFTE) joins non-invasive retinal imaging with AI that sorts patients by risk, and it keeps patients involved. So the product is more than a camera in a clinic. It runs through cloud infrastructure, graded results, the electronic health record, consultation, referral, and follow-up.",
                ],
            },
            {
                title: "Working the Biodesign way",
                body: [
                    "I led the team through the three Stanford Biodesign phases: identify, invent, and implement. To find the need we talked with stakeholders and reviewed the literature. Screening concepts made us look at who benefits and who carries the load. The last phase turned that into operating and business decisions.",
                    "Proving that it works isn't enough. Even an FDA-cleared tool has to fit the clinic's routine, win over staff, connect to the health record, protect data, and leave room for follow-up appointments. Practices and payers also need a good reason to take part.",
                ],
            },
            {
                title: "A new screening pathway",
                body: [
                    "We compared the usual route, which depends on a specialist, with one where the images are taken and graded during a primary care visit. Our deck cites a UMass evaluation that reported a two-minute screening process and a 75% cut in screening time compared with teleretinal imaging.",
                    "Speed was only part of it. The new pathway also had to cover image-quality checks, grading by the algorithm, direct export to the health record, and a physician consultation. Then it splits: urgent referral when disease is found, or follow-up at twelve months for lower-risk results.",
                ],
            },
            {
                title: "Everyone who has to move",
                body: [
                    "The stakeholder map showed who depends on whom. Topcon and other imaging partners supply the oculomics side, and Microsoft supplies the cloud that connects it. Primary care and eye clinics do the triage and treatment. Payers decide whether it's affordable, and community and patient groups affect whether people hear about it and turn up.",
                    "Three barriers stood out, and each needed its own answer. For workflow, that meant standard procedures and training. For adoption, easier leasing and patient education. For reimbursement, we made the case that screening brings people into the right care and doesn't threaten later income.",
                ],
            },
            {
                title: "A business case, not a promise",
                body: [
                    "The revenue model is a way to test scenarios. It doesn't report real results. It covers opportunistic screening, with stated assumptions about eligible patients per day, payer mix, reimbursement, equipment leasing, cloud and algorithm costs, and staff time.",
                    "On those assumptions, annual profit came out at roughly $275,000 to $571,000 for 4,000–8,000 patients screened. The point was to make the discussion concrete and show which assumptions need checking. It's not money anyone has earned.",
                ],
            },
            {
                title: "What we delivered",
                body: [
                    "There were three pieces. An awareness paper explains HFTE and clears up misconceptions. The revenue model tests whether it can pay for itself. The action plan covers workflow, subsidized access, work with payers, data stewardship, and future diagnostic partnerships.",
                    "The same analysis fed into a manuscript on how HFTE could disrupt ophthalmology and primary care.",
                ],
            },
        ],
        caseStudy: {
            question: "How does a two-minute retinal scan become care that people can depend on?",
            framing: "The hard part was outside the algorithm. The scan had to fit the working day in primary care, put results in the health record, and trigger the right referral or follow-up. People's incentives had to line up, and someone had to pay for it.",
            processHeading: "From an unmet need to a rollout plan",
            processSummary: "We followed identify, invent, and implement. Each phase removed some doubt and left us with something the team could use in the next one.",
            steps: [
                {
                    title: "Treat screening as an access problem",
                    rationale: "A good test doesn't save anyone's sight if people never get screened, or if a positive result never leads to treatment.",
                    execution: "I led the needs finding and literature review. It covered screening gaps, rural access, fragmented care, and every step from the scan to follow-up.",
                },
                {
                    title: "Map who's involved and why",
                    rationale: "Primary care, ophthalmology, payers, technology partners, and patients each see different benefits, costs, and workloads.",
                    execution: "I directed the stakeholder map and turned interviews and research into questions about value, burden, ownership, and who depends on whom.",
                },
                {
                    title: "Build the service around a fast scan",
                    rationale: "A fast scan only helps if image quality, grading, the health record, consultation, referral, and follow-up all connect.",
                    execution: "I led the comparison between the specialist route and the primary care route. Then I defined the handoffs, the possible results, when to escalate, and what follow-up each one needs.",
                },
                {
                    title: "Put the assumptions on the table",
                    rationale: "Practices and payers want to see how patient volume, reimbursement, equipment, software, and staffing affect each other before they commit.",
                    execution: "We built the revenue model so that payer mix, patient numbers, leasing, cloud, algorithm, and staff costs are all visible and can be changed.",
                },
                {
                    title: "Turn it into a staged plan",
                    rationale: "Workflow, adoption, and reimbursement can't be fixed as one big scaling problem. Each needs its own owner, its own evidence, and its place in the order.",
                    execution: "We produced the awareness paper, the action plan, and the list of priorities, and the systems analysis went into the manuscript.",
                },
            ],
        },
        media: [
            { src: hfteNeed, alt: "Presentation slide explaining diabetic-retinopathy screening need, retinal damage, screening rates, and rural access disparities", caption: "Where the case starts: people lose sight they could have kept, because screening reaches them too late.", fit: "contain", aspect: "16/9" },
            { src: hfteBiodesignFramework, alt: "Stanford Biodesign framework showing identify, invent, and implement phases from needs finding through business planning", caption: "The Biodesign phases took us from needs finding to a practical plan.", fit: "contain", aspect: "16/9" },
            { src: hfteStakeholderEcosystem, alt: "Healthcare from the Eye ecosystem map grouping technology, health-care, payer, and patient-engagement partners", short: "Everyone who has to move together.", caption: "HFTE only works if several organizations move together, so we mapped all of them.", fit: "contain", aspect: "16/9" },
            { src: hfteWorkflowComparison, alt: "Presentation slide comparing a 30-to-50-minute specialist workflow with a two-minute Healthcare from the Eye pathway", short: "The specialist route and ours.", caption: "The new pathway puts screening in primary care and keeps the consultation, referral, and follow-up steps.", fit: "contain", aspect: "16/9" },
            { src: hfteScalingChallenges, alt: "Three-column analysis of workflow implementation, adoption, and reimbursement barriers with proposed responses", short: "What slows it down, and our answers.", caption: "Three linked problems: workflow, adoption, and reimbursement.", fit: "contain", aspect: "16/9" },
            { src: hfteRevenueModel, alt: "Scenario revenue model showing patient volume, payer mix, equipment, cloud, algorithm, and staff-cost assumptions", short: "Every assumption can be changed.", caption: "Each assumption is on show, so anyone can change the numbers and see what happens.", fit: "contain", aspect: "16/9" },
            { src: hfteDeliverables, alt: "Presentation slide showing the three project deliverables: revenue model, HFTE awareness paper, and strategic action plan", caption: "The three things we handed over.", fit: "contain", aspect: "16/9" },
        ],
        mediaHeading: "From the project deck",
    },
    {
        id: "ent-readmission-platform",
        title: "PainGone PainGuin",
        subtitle: "An app for parents and a penguin for the child, for the first week home after tonsil surgery.",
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
        description: "We built this concept in Stanford's Biodesign for Digital Health program. Parents get guidance and watch for risks. The child gets a companion that encourages drinking, eating, taking medicine, and managing pain through the first seven days at home.",
        image: entPainGonePainGuinConcept,
        heroFit: "contain",
        heroAspect: "16/9",
        tags: ["Pediatric ENT", "Digital Health", "Stanford Biodesign"],
        role: "Team member and service designer",
        client: "Stanford Biodesign for Digital Health · Team 6, Hospital at Home",
        duration: "10-week program",
        tools: ["Clinical and end-user interviews", "Biodesign needs finding", "Need-statement development", "Literature synthesis", "Stakeholder mapping", "Concept generation and screening", "Care-pathway mapping", "Behavioral design", "Risk-escalation design", "Business-model assumptions", "Pilot planning"],
        outcome: "We worked with ENT surgeons, hospital teams, children, and parents using Stanford's Biodesign process. It gave us the app and companion concept, a home-recovery workflow, a map of what each group gains, and a staged plan for validating it.",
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
            { title: "Taught in class, tested in the field", text: "The course mixed Biodesign teaching and expert mentors with a real health problem. We kept going back and forth between the method, what people told us, and what to build." },
            { title: "Everyone in the recovery had a say", text: "ENT surgeons and hospital teams explained the clinical side and how the work really runs. Children who'd had tonsillitis, and their parents, showed us how hard and uncertain care at home can be." },
            { title: "Targets aren't results", text: "Fewer readmissions, catching dehydration, better adherence, savings, and ROI are all design targets or assumptions here. None of them has been achieved yet." },
        ],
        sections: [
            {
                title: "About the program",
                body: [
                    "Biodesign for Digital Health (BIOE 273 / MED 273) is a small, application-only course run by the Stanford Mussallem Center for Biodesign. Over ten weeks, students from different fields work on one project. They have experienced instructors, need coaches, mentors, and more than 50 digital health and industry experts to draw on.",
                    "Stanford Biodesign has been refining its method since 2000. Teams start with an important need that nobody has met, before they think about technology. They come up with responses, screen them, and plan a rollout that can survive clinical, operational, regulatory, payment, and business limits.",
                ],
            },
            {
                title: "From the classroom to the field",
                body: [
                    "The method has three phases, Identify, Invent, and Implement, and you repeat steps inside each one. We used it straight away on a real pediatric ENT problem. First we observed and researched recovery and narrowed down the need. Then we compared concepts and checked whether the best one could fit real care.",
                    "We interviewed ENT surgeons and worked with hospital teams. We also talked with children who'd had tonsillitis and parents looking after it at home. Clinicians told us about safety, escalation, and discharge. Families told us what it's like to manage fluids, food, medicine, pain, and worry once you've left the hospital.",
                ],
            },
            {
                title: "The gap after discharge",
                body: [
                    "Going home after tonsil or adenoid surgery is a fragile time. Parents may leave with a paper instruction sheet and still not know how much their child should drink, if the pain is normal, when medicine is due, or when to call for help.",
                    "The first seven days are the hardest. Pain can peak while appetite and drinking drop off, and children may refuse food, fluids, or medicine. An app that only informs parents would solve half the problem.",
                ],
            },
            {
                title: "What the interviews changed",
                body: [
                    "The interviews moved us away from generic discharge education. Parents did need clearer information. But the day also hung on whether a child in pain would drink, eat, and take medicine, so the design had to help with both.",
                    "Clinicians made us think about escalation. If you log a symptom and nothing happens, you've just moved the worry onto a screen. So daily tracking leads to risk flags that explain themselves, a next step, and a way back to the care team.",
                ],
            },
            {
                title: "The concept",
                body: [
                    "PainGone is for parents. It holds a personal care plan, medicine and pain tracking, fluid and food logs, symptom check-ins, reminders, and risk flags. Parents can ask questions there and reach the care team. PainGuin is for the child: a companion that feels better or worse depending on what the child does to recover.",
                    "It makes a dry instruction feel real. Drinking water or eating becomes looking after PainGuin. Parents keep the full picture, so they can spot a pattern and act on it.",
                ],
            },
            {
                title: "How the week would run",
                body: [
                    "At discharge, the parent scans a QR code, installs the app, and gets a plan made for their child. At home they log fluids, pain, medicine, food, and symptoms while the child plays with PainGuin. The app sends reminders and flags patterns linked to dehydration or pain that isn't under control.",
                    "It's meant to nudge parents before things get serious and make clear when to call. This is a proposed support workflow. It doesn't diagnose anything by itself, and it hasn't been validated as a monitoring system.",
                ],
            },
            {
                title: "What it had to do, and who would pay",
                body: [
                    "We wrote must-have criteria for readmissions, catching dehydration, parents' understanding, adherence, cost, and safety. We used them to screen concepts and as targets for later testing. The project didn't produce any clinical data against them.",
                    "We looked at three groups together: families, ENT departments and hospitals, and insurers. We sketched a B2B software model and national savings scenarios to see if it was plausible. Every price, saving, and ROI figure in the deck is a projection from assumptions.",
                ],
            },
            {
                title: "What comes next",
                body: [
                    "The first step would be an early Stanford CHARIOT pilot on feasibility, usability, safety, parents' understanding, how children respond, and fit with the clinic. It would need a finished MVP, clinical governance, a data and IRB plan, and clear rules for escalation before anyone could claim it works.",
                    "Hospital purchasing, quality-improvement funding, reimbursement, insurers, and other procedures come after that, and only if the pilot supports it. We finished with a plan for validation. We didn't launch it or show a clinical effect.",
                ],
            },
        ],
        caseStudy: {
            question: "How can we help parents know what to do, and get a child in pain to drink, eat, and take medicine, during the riskiest week at home?",
            framing: "Putting the discharge sheet on a phone wouldn't have been enough. Understanding, the child's behavior, daily checks, and escalation had to fit in one easy routine. Then we had to say what evidence it would need before anyone used it.",
            processHeading: "From class to a concept we could test",
            processSummary: "We used Identify, Invent, and Implement as a working method. Here's how the teaching turned into interviews, design decisions, prototypes, and a plan for evidence.",
            steps: [
                {
                    title: "See recovery from every side",
                    rationale: "You can't define the need from the hospital's side alone. The work changes once the child and parent go home.",
                    execution: "We interviewed ENT surgeons, worked with hospital teams, and talked with parents and with children who'd had tonsillitis. With a literature review alongside, we mapped the problems with pain, fluids, food, medicine, understanding, and escalation.",
                },
                {
                    title: "Narrow down the need",
                    rationale: "Observations aren't useful until they name a population, a problem, an outcome, and fair criteria for choosing between ideas.",
                    execution: "We settled on the seven days at home and tested the need against what stakeholders cared about, parents' understanding, the child's cooperation, spotting risk, cost, adherence, and safety.",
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
                    rationale: "Claims about readmissions, safety, detection, adherence, or cost need prospective evidence and clinical governance before anything is deployed.",
                    execution: "We outlined an MVP and a Stanford CHARIOT pilot, IRB and data planning, hospital partners, routes to purchase, and a later look at reimbursement.",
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
        subtitle: "A plan to make dialysis supplies in Nigeria so that people can have treatment at home.",
        brief: {
            role: "Product and business development intern",
            when: "April–December 2025",
            with: "Adcem Fidson joint venture, Stanford Seed",
            result: "We have a pilot plan, financial models, partnership documents, and a supply-chain strategy.",
            status: "In planning. The pilot hasn't started.",
            points: [
                { title: "There aren't enough centers", text: "Nigeria has fewer than 250 dialysis centers, and most of them are in cities." },
                { title: "Make the supplies in Nigeria", text: "Only the inputs would be imported. That cuts freight, currency, and middleman costs." },
                { title: "Supplies alone aren't enough", text: "The plan covers training, infection prevention, and 24/7 support." },
            ],
        },
        description: "As a Stanford Seed intern I supported product management and business development for the Adcem Fidson joint venture. The work covered manufacturing costs, a home-therapy model called CR-CAPD, clinical rollout, study design, and how to scale.",
        image: adcemLocalManufacturing,
        heroFit: "contain",
        heroAspect: "16/9",
        tags: ["Dialysis Access", "Venture Strategy", "Local Manufacturing"],
        role: "Product Management and Business Development Intern",
        client: "Adcem Fidson joint venture · Stanford Seed",
        duration: "April–December 2025",
        tools: ["Product management", "Business development", "Renal-care pathway design", "Financial modeling", "Partnership design", "Pilot planning", "Supply-chain strategy", "Clinical advisory coordination", "Implementation strategy"],
        outcome: "I helped turn the idea into pilot plans, financial models, partnership documents, audits, and a supply-chain strategy for a proposed dialysis manufacturing and home-CAPD program in Nigeria.",
        stats: [
            { label: "The partners", value: "Adcem's network and technology, Fidson's factory" },
            { label: "Main therapy", value: "CR-CAPD, peritoneal dialysis at home" },
            { label: "Planned study", value: "20–26 weeks, 24–32 patients, four hospitals" },
            { label: "My work", value: "Pilot, finances, partnerships, audits, and supply chain" },
        ],
        highlights: [
            { title: "Make it locally", text: "The main idea was to stop importing finished dialysis products. Import the inputs instead, and move production to a Nigerian manufacturing line." },
            { title: "The care is part of the product", text: "Home CAPD only works if catheter placement, staff preparation, patient training, infection prevention, and ongoing support are planned together." },
            { title: "Test it, then grow", text: "The proposed study would test the clinical, operational, patient, and cost assumptions before anyone expands it." },
        ],
        sections: [
            {
                title: "The access problem",
                body: [
                    "The proposal describes a large gap in kidney care in Nigeria. Chronic kidney disease is common, and there are fewer than 250 dialysis centers, concentrated in cities. Hemodialysis at a center can cost several times the national monthly minimum wage.",
                    "Imports make it worse. Finished products carry freight, currency, and middleman costs, and local pharmaceutical manufacturing meets only a minority of the country's demand. So the business problem and the public health problem are tied together.",
                ],
            },
            {
                title: "Why a joint venture",
                body: [
                    "Adcem brings dialysis expertise, technology transfer, raw-material sourcing, training, marketing, distribution, and an established kidney-care network. Fidson brings a Nigerian factory, the production staff, and a pharmaceutical line that's already running.",
                    "Dialysis consumables made in Nigeria would replace imported ones. That changes what they cost, and Adcem's existing relationships give them a clear route to buyers.",
                ],
            },
            {
                title: "More than a bag set",
                body: [
                    "CR-CAPD is built around continuous ambulatory peritoneal dialysis at home. The proposal combines the bag set, transfer set, catheter pathway, and supporting consumables with a practical plan for using them.",
                    "The plan for patients included catheter placement coordinated by a hospital, one-on-one training, infection-prevention protocols, four exchanges a day, monitoring and reporting, learning materials in local languages, and 24/7 support. So the product is a supported service as well as hardware.",
                ],
            },
            {
                title: "The planned study",
                body: [
                    "The proposal sets out a 20–26 week feasibility study at four teaching hospitals in Lagos, Enugu, and Kano, starting with 24–32 patients. Those are planned figures, not completed enrollment or results.",
                    "It would measure peritonitis and other infections, fluid balance, hospitalizations, survival, quality of life, feedback from patients and providers, ease of use, and satisfaction. It would also compare costs with hemodialysis and track what patients pay themselves. That gives clinical, operational, and business decisions something to stand on.",
                ],
            },
            {
                title: "Getting hospitals and patients ready",
                body: [
                    "Before the first patient, nephrologists and nurses at each hospital would have hands-on workshops on peritoneal dialysis protocols, infection prevention, and coaching patients. Equipment and teaching materials would be supplied, so every site starts from the same standard.",
                    "Patients would learn the basics of CAPD first. After that comes practice with bag exchanges, hygiene, tracking symptoms, and reporting, with support continuing afterwards. Adoption depends on skills here, and marketing can't replace that.",
                ],
            },
            {
                title: "What I did, and what's next",
                body: [
                    "I worked on financial models, partnership documents, the pilot and implementation plans, coordination with clinical advisors, audits, and supply-chain planning.",
                    "The study is meant to support a clinical publication, talks with nephrology leaders and policymakers, insurance advocacy, community outreach, and repeating the model elsewhere. What exists today is strategy and planning. The pilot and its projected clinical and commercial results are still ahead.",
                ],
            },
        ],
        caseStudy: {
            question: "How can a joint venture make dialysis easier to reach, and show that doing it at home is safe and can last?",
            framing: "A product catalog wouldn't have been enough. It took local manufacturing, governance for the venture, prepared hospitals, trained patients, clinical support, steady supply, and a plan for collecting the evidence to scale.",
            processHeading: "From a market problem to a care model",
            processSummary: "Cost, delivery, and proof were handled as one problem. Each phase below gives the reasoning and the documents I helped produce.",
            steps: [
                {
                    title: "Find out why people can't get dialysis",
                    rationale: "Demand isn't the whole story. Imports, clinics clustered in cities, the running cost of consumables, and limited local production decide whether treatment is within reach.",
                    execution: "I pulled the proposal's evidence into one problem statement covering clinical need, treatment costs, supply risk, and manufacturing capacity.",
                },
                {
                    title: "Decide who does what",
                    rationale: "A joint venture can't run until it's clear who handles technology transfer, production, quality, sourcing, training, purchase commitments, and distribution.",
                    execution: "I supported the partnership documents, financial models, governance planning, and the split between Adcem's dialysis work and Fidson's manufacturing.",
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
                    rationale: "Clinical findings, factory readiness, payer interest, professional support, and community trust all move at different speeds. Each needs its own evidence.",
                    execution: "I linked what the pilot should show to publication, contact with nephrologists, insurance advocacy, outreach, supply planning, and decisions about repeating it elsewhere.",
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
