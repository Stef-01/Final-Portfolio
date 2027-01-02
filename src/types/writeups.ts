export interface WriteupSection {
    title: string;
    body: string[];
}

/** The full account of each project, by project id. It's the text of
 *  /project/<id>/full and of llms-full.txt. The project page itself stays short.
 *  Figures from a deck or a proposal say so, and projections are called projections. */
export const writeups: Record<string, WriteupSection[]> = {
    casa: [
        {
            title: "Where dinner goes wrong",
            body: [
                "It's Tuesday and you need a recipe. You look in the feeds, and the feeds are tuned for clicks. If you find a recipe, there's nothing to tell you if it suits your body or the food you grew up with. You go to the shop and guess at what's in the pantry, and some of what you buy gets thrown out. If you want to make the recipe healthier you need to know how to do that without ruining it, and most people don't. Then you have to cook it, and you're tired, and that's where most people give up and order takeaway.",
                "I designed Casa to take all of that off you except the cooking, and it helps you with that.",
            ],
        },
        {
            title: "What the app does",
            body: [
                "You give Casa a craving, or a photo of something you'd like to eat, and it works out a meal you could make. The recipes are informed by practitioners and adjusted for your culture, your goals, and any health conditions. While you cook, the app takes you through it one step at a time. It keeps track of your pantry, and there's a skill tree that grows as you cook more.",
                "You don't pay for any of that. If it's a night when you don't want to shop or chop you can order a kit that a restaurant nearby has prepared, once or on a subscription.",
            ],
        },
        {
            title: "How it picks a meal",
            body: [
                "Ask people what they like to eat and most of them are vague. A language model takes what they do say and turns it into preferences the system can use. Then it ranks the meals and kits by how likely you are to want them and finish them. There's also a set of agents watching food trends and demand, and they pass on what a restaurant could do something about.",
                "Casa also learns from what you do. If you've ordered the same kit three times it doesn't need a quiz to know you like it, and if you keep skipping fish it can work that out as well. I called the place where all of this is kept the preference graph.",
            ],
        },
        {
            title: "Where the kits come from",
            body: [
                "A restaurant pays for its staff and its kitchen all day, and by the estimate in my pitch deck they're only at full capacity for about four hours of it, around lunch and dinner. Casa kits would be made in the hours between, and if the restaurant's over-ordered something it can go into a kit.",
                "We'd take something that's already on the menu. In a recipe redesign sprint the restaurant works with us to turn it into a kit you could cook at home, and could order again next week if you liked it. They'd get a second income, and Casa could grow through restaurants like them and wouldn't have to pay for a central kitchen.",
            ],
        },
        {
            title: "What restaurants get",
            body: [
                "If the kitchen can't make a meal the same way twice, there's no point recommending the meal. So the restaurant gets a system of its own. It's got the build sheets and the batch plans, it prints the labels, and it shows the restaurant what sold and what's likely to sell next. Under that there's a product studio, and that's where the recipes, the nutrition data, and the packaging are kept the same from one kit to the next.",
            ],
        },
        {
            title: "How it would make money",
            body: [
                "The money would come from kits, pantry items, and sampler boxes of ingredients, and people could get any of those on subscription. Restaurants would pay for the software, or for a premium listing. The pitch deck has a third source down as the high-margin one, and that's helping food brands reformulate a product, with clinicians and our analytics. The advice stays free.",
            ],
        },
        {
            title: "Finding the first users",
            body: [
                "I'd start with clinicians. People trust their own clinician more than an ad. A clinician refers a patient, the care team gets them set up on the app, and if the patient does well, the next clinician has a reason to refer. The general public comes later.",
            ],
        },
        {
            title: "Where it stands",
            body: [
                "Casa is pre-seed and I'm the founder. I've designed all of it, from the app and the AI to the restaurant system and the business model. It hasn't been built yet, and the income and the restaurant numbers are assumptions I still have to test.",
            ],
        },
    ],
    swaad: [
        {
            title: "The advice doesn't fit the food",
            body: [
                "Say you're vegetarian, dinner at home is dal and rice, and a doctor has just told you that you have diabetes and should eat better. The advice you get was written for another food culture. It doesn't say what to do about the dal and rice, or what the shops near you sell, or what any of it costs.",
                "I built SWAAD with members of the Indian community in Logan, for vegetarian families who are managing diabetes and high blood pressure or trying to prevent them.",
            ],
        },
        {
            title: "Finding a meal",
            body: [
                "The meal finder takes six steps. You say what you're craving, which region's food you want, what's in your pantry, how you like it to taste, and which masalas you have, and then you get your matches. Each one tells you why it came up. A card might say that it's vegetarian and diabetic-friendly, that it takes 40 minutes, and that it's a 79% match with your pantry, and then list the three things you'd still have to buy.",
                "Behind that it works out the glycemic load, the fiber, the sodium, and how the meal is put together. I keep all of that off this screen. You just pick from a few dishes you'd be happy to eat.",
            ],
        },
        {
            title: "Learning from games",
            body: [
                "In Nutrient Challenge you get three dishes, say oats upma, moru curry, and vegetable kurma, and a few seconds to pick the one with the lowest carbs. You have three lives.",
                "NutriServe Chef is slower. Customers come in with a request, like Gaurav, who has diabetes, is in a rush, and wants a quick upma. You build his plate from rice, dals, and curries, and as you add things you see the calories, protein, carbs, fat, fiber, and sodium move, along with a curve of what his blood sugar would do over the next three hours. There are ten rounds. The numbers are out in the open here, because in the game they're what you're playing with.",
            ],
        },
        {
            title: "How I built it",
            body: [
                "The first design took four months. I was the product lead, the UX designer, and the public health researcher. I designed it in Figma, and the prototype runs on React and Supabase, with the OpenAI API and Airtable behind it. There's also a produce explorer, because the recipes only use produce a household can find nearby and afford.",
            ],
        },
        {
            title: "Where it stands",
            body: [
                "There's a working prototype, and anyone can open it from the project page. I don't have results on health from it yet. What I want to find out is whether people keep using a health tool when it starts from their own food, their own habits, and their own reasons.",
            ],
        },
    ],
    "nourish-meal-explorer": [
        {
            title: "Start from the dish",
            body: [
                "A lot of nutrition apps start by telling you what to give up. This one asks what you're having. You type in masoor dal, or tap an example like butter chicken or sushi, and it suggests what to put next to it. For the dal it came up with bhindi fry, cabbage thoran, and jeera rice.",
                "The main dish never changes. That was my one rule, because nobody should have to choose between their culture and their health, and it shaped the pairing logic as well as the screen.",
            ],
        },
        {
            title: "What happens on the page",
            body: [
                "Your dish sits in the middle with the sides around it. Tap a side and you get a photo, a few labels, a sentence about it, and a link to the recipe. Each side has a swap button, and when you use it the rest of the plate stays where it was.",
                "Once you've got vegetables, protein, and carbs you can press Evaluate, and it draws your plate as a circle with half of it for vegetables and a quarter each for the other two. It won't judge a plate before that, because the advice only makes sense for a whole meal. You can download the result, copy it, or share it.",
            ],
        },
        {
            title: "Designing for low health literacy",
            body: [
                "I didn't want anyone to have to read a nutrition label. You see photos of food, with a few everyday words, and you decide one thing at a time. If you want to know why it suggested something you can tap and find out, but you don't have to.",
                "I worked the way the Stanford d.school teaches it, so I started with how people really eat and built the smallest version that made sense. Once it worked I could see where people needed more help.",
            ],
        },
        {
            title: "What I built",
            body: [
                "I came up with it, designed it, and wrote all of the code. It's a Next.js and React app in TypeScript, with Tailwind CSS, Framer Motion for the animation, and Fuse.js so it still finds your dish if you misspell it. The pairings come from structured data I set up for the meals and sides.",
                "You can use all of it from a keyboard, the controls are labeled for screen readers, and if you've asked your device for less motion it listens. The code is public on GitHub.",
            ],
        },
        {
            title: "Where it stands",
            body: [
                "I've handed the app over, and you can use it on Stanford Medicine's NOURISH website, where it's called the Nourish Meal Explorer. Theirs asks you for a grain, a vegetable, and a protein, and gives you recipes their dietitian has reviewed. For brown rice, eggplant, and tofu it's eggplant tofu adobo.",
                "My own version is still online, with placeholder recipes, which were enough to test the design with. It hasn't been studied for effects on what people eat or on their health.",
            ],
        },
    ],
    "pgx-llm-copilot": [
        {
            title: "Why genes matter to a prescription",
            body: [
                "Two people can take the same dose of the same drug and one of them does badly on it, because their genes change how they respond. That's what pharmacogenomics is about. For a lot of common medications there's already good evidence, and the Clinical Pharmacogenetics Implementation Consortium (CPIC) publishes guidelines on which gene variants should change a dose or a drug.",
                "The trouble is when you need it. A clinician writing a prescription is short of time. The guidance is spread over guidelines and databases, and it wasn't written to be read in the middle of an appointment.",
            ],
        },
        {
            title: "What GenieRX does",
            body: [
                "You put in the patient's genotype. GenieRX puts the patient's context and the evidence on one screen with a recommended action, and that might be a different dose or a different drug. You can see where it got that from and what you'd be trading off, and you can override it.",
            ],
        },
        {
            title: "The competition",
            body: [
                "Harvard's Health Systems Innovation Lab ran a competition over ten weeks and four rounds in 2025. I led our team of five. We came 2nd in the US and 7th of 3,500 teams worldwide, and that got us into the lab's Venture Incubation Program, a four-week course taught by venture capitalists and by faculty from Harvard Business School and the Harvard T.H. Chan School of Public Health. I directed GenieRX through it.",
            ],
        },
        {
            title: "The research behind it",
            body: [
                "GenieRX draws on research at Stanford into prescribing with CPIC guidelines. In 2025 I was first author on a paper in the Journal of Personalized Medicine about what clinicians run into when they use it. The gene test reports are too long and can miss genes that matter, and they aren't linked to the health record. We said what to fix first: shorter reports, an alert at the moment you prescribe, and a way for clinics to get paid for it. My master's thesis was on AI for gene-guided prescribing, and Prof. Palaniappan was my advisor.",
                "I gave four talks on this in 2025: grand rounds at the Stanford Prevention Research Center, a CPIC webinar for junior investigators, a talk at an online conference on personalized medicine, and a panel at the Stanford CARE Lung Cancer Summit on using pharmacogenomics to manage medications in cancer care.",
            ],
        },
        {
            title: "How well a language model does",
            body: [
                "We've tested the idea at Stanford, in a 2025 paper for an online conference on personalized medicine. I was first of ten authors. We ran GPT-4.5 in Stanford's SecureGPT, gave it the CPIC guidelines to look things up in, and had it write consult notes for made-up patients. An expert wrote a note for each of the same patients, so we had something to compare with.",
                "People scored the model's notes 0.91 on average. We had another language model score them as well, and it was tougher and gave them 0.71. It couldn't account for other drugs changing how your genes behave, which is called phenoconversion, and it had trouble when a drug depends on more than one gene. We're now working with real patient data and writing it up for a journal.",
            ],
        },
    ],
    "neuragility-xr-prehab": [
        {
            title: "Why people stop doing their exercises",
            body: [
                "Prehab is the exercise you do before surgery or before an injury happens, to get stronger first. It's repetitive, and most of it is done alone. You can't tell if you're doing the movement properly, and if anyone does tell you, it's a specialist at your next appointment.",
                "We had 48 hours at Stanford XR Hack the Bay in 2024, and we decided to work on that.",
            ],
        },
        {
            title: "What we built",
            body: [
                "You wear an XR headset and a set of OpenBCI sensors that pick up electrical activity in the muscle. When you move, the signal jumps. In our demo you can watch it go from a nearly flat baseline to a burst on the muscle channels, with circles that grow as the muscle works harder. We focused on the shoulder.",
                "That screen is for proving that it works. The person exercising doesn't have to read it. In the headset they're in a bright cartoon world with things to reach for, and the movement they've been told to practice is how they reach them.",
            ],
        },
        {
            title: "What I did",
            body: [
                "I led the team, and I worked on the concept, the interaction design, and the build. We kept it about prehab and left general fitness out of it, so everything in the scene had to come back to a controlled movement that you'd repeat. That's also why our video shows the person moving next to what they're seeing.",
            ],
        },
        {
            title: "How it went",
            body: [
                "We won Social Good, came 3rd in brain–computer interfaces, and were overall finalists. It's a hackathon prototype. It runs, but nobody has tested it with patients, and I don't know yet if it would get people to do more of their exercises.",
            ],
        },
    ],
    "healthcare-from-the-eye": [
        {
            title: "The problem",
            body: [
                "If you have diabetes it can damage the small blood vessels at the back of the eye, and people go blind from it when they didn't have to. It's called diabetic retinopathy, and you find it by looking at the back of the eye. By the figures in our deck about 40% of US adults over 40 with diabetes have it, and only about half get screened. If you live somewhere rural or underserved you're two to three times less likely to be.",
                "AI can already look at a photo of the back of the eye and pick out who needs a specialist. So we left the AI alone. We worked on the clinic, and on what a clinic would have to change so that you get the scan, get the result, and get treated.",
            ],
        },
        {
            title: "What happens to a scan",
            body: [
                "You sit down at a Topcon fundus camera and it takes two images of each eye, which is about two minutes in the chair. If the software thinks the images are poor they go to retina specialists to read. Otherwise the algorithm looks for anything worse than mild retinopathy, which it sets at level 35 on the ETDRS severity scale, and you're either referred to an ophthalmologist or told to come back in a year.",
                "Normally you'd have to see an eye specialist first. They dilate your pupils, and they photograph your retina or look at it through a slit lamp. With the visit and the documentation that's 30 to 50 minutes, by our deck. The two minutes comes from a UMass evaluation, which also reported a 75% cut in screening time compared with teleretinal imaging.",
            ],
        },
        {
            title: "The revenue model",
            body: [
                "The model is for a clinic that scans 15 to 30 people with diabetes a day, so 4,000 to 8,000 a year. Half have private insurance, and that pays $127.81 a scan. Medicare or Medicaid covers another 20%, at $50, and nobody pays for the other 30%. Leasing the camera costs $1,400 a month and Microsoft's cloud and the algorithm cost $1,000, and then there's staff time.",
                "At 4,000 scans the payments come to about $296,000 a year, and at 8,000 they're about $591,000. Take off $28,800 for the camera and the software and a clinic has $267,000 to $562,000 left, and it still has to pay its staff. No clinic has earned that. It's a projection, and you can go in and change any number in it, which is how we found out which ones need checking first.",
            ],
        },
        {
            title: "The billing code",
            body: [
                "When AI reads the images a clinic bills CPT 92229, and when a person reads them it's 92228. The AI code has a value of zero for physician work, because no physician reads anything, but its practice expense value is 1.34 and the other one's is 0.53. That's what helps to pay for the camera and the software.",
            ],
        },
        {
            title: "What clinics worry about",
            body: [
                "Somebody in the office has to do the scans, on top of the job they've already got. They'd have to learn how to position a patient, and it can take a specialist from IT to get the graded report into the health record. We suggested an incentive for whoever does it, and one manual for every clinic to work from.",
                "Some ophthalmologists worry that it'll take their patients, and some primary care doctors don't think it's worth the money. A better lease would help with that, and so would someone to set up the machine and a page of plain figures on what 92229 pays back. It would help even more if Medicare and Medicaid paid more than they do, and that means asking the government.",
            ],
        },
        {
            title: "Who has to be involved",
            body: [
                "We drew a map of everyone it would touch. Topcon, AEYE Health, and Toku do the imaging and the AI. Stanford Health Care, UTHealth East Texas, and CVS Health see the patients, and Aetna and UnitedHealth Group pay. We put the National Association of Community Health Centers and the American Heart Association on it too, because nobody turns up for a scan they've never heard of. Microsoft's cloud is what connects them all.",
            ],
        },
        {
            title: "My part",
            body: [
                "I was the student project manager, on a team of students. Microsoft and Stanford ran it as a MED 232 project and Topcon was our imaging partner. I led the needs finding, which is where Stanford Biodesign makes you start, and the literature review. The comparison between the specialist route and ours was mine to lead as well, and I directed the map.",
            ],
        },
        {
            title: "What came out of it",
            body: [
                "We handed over the revenue model, an action plan that goes in stages, and a paper on what people get wrong about this technology. I presented it in 2025 at the Stanford Center for Innovation in Global Health Conference. I've also contributed to a manuscript on how it could disrupt ophthalmology and primary care, and I have a study in progress on the behavioral hazards, costs, and benefits of screening for diabetic retinopathy with AI.",
            ],
        },
    ],
    "ent-readmission-platform": [
        {
            title: "The first week home",
            body: [
                "A child has their tonsils or adenoids out and goes home to get better, and then the pain can get worse. It can peak in that first week, when the child has stopped eating and stopped drinking because it hurts. The parents have to get medicine into a child who won't swallow. They may have one sheet of paper from the hospital to go on, and it's up to them to decide if the child has had enough to drink, and if the pain is bad enough to call somebody.",
                "We talked to parents, and they told us about the worrying, once you're home and there's nobody to ask. We talked to children who'd had tonsillitis about what it was like to eat and drink and take their medicine. A 2023 paper that we cite, in Health Literacy Research and Practice, found that between 23% and 78% of people misunderstood their discharge instructions.",
            ],
        },
        {
            title: "What clinicians told us",
            body: [
                "We also talked to ENT surgeons and hospital teams about safety and discharge, and that changed the design. If a parent logs a symptom and nothing happens, you've only moved their worry onto a screen. So a flag in our app says why it's there, and it says what to do next.",
            ],
        },
        {
            title: "The need",
            body: [
                "Our need statement was a way to improve post-op care of pediatric patients recovering from tonsillectomy or adenoidectomy at home, in order to reduce 7-day hospital readmissions by 40%. The 40% is a target. We haven't measured it.",
                "Other tools for this talk to parents and leave the child out, and they tend to wait until something has gone wrong. They're made for pediatrics in general, where we wanted something for ENT, and their instructions are hard to follow.",
            ],
        },
        {
            title: "PainGone and PainGuin",
            body: [
                "PainGone is the parents' app, and it has their child's care plan in it. They log medicine, fluids, food, and a pain score, and it reminds them when something's due. They can ask it a question, or get back to the care team from it.",
                "PainGuin is a penguin, on the screen and as a soft toy, and it belongs to the child. It feels worse when the child doesn't eat or drink, and better when they do. A child who won't drink because a grown-up said so might drink because the penguin's thirsty.",
            ],
        },
        {
            title: "How the week would run",
            body: [
                "On discharge day the parent scans a QR code, installs the app, and gets a plan made for their child. Every day after that they log the fluids, the pain, and the medicine, and the child looks after the penguin. If it starts to look like dehydration, or pain that isn't under control, the app says so early and tells them what to do. It doesn't diagnose anything.",
            ],
        },
        {
            title: "Who would pay",
            body: [
                "When a child comes back to the hospital soon after surgery, that can fall inside the surgical global period, and then nobody pays the hospital for it. Our deck puts that at about $7,500 a time. So we think a hospital would buy this, out of a department's operating budget or a quality-improvement grant, once we'd done a pilot with the Stanford CHARIOT program. Insurers might come in from about year three, through agreements with them or through the billing codes for remote patient monitoring.",
            ],
        },
        {
            title: "The course",
            body: [
                "I was a team member and the service designer on Team 6, Hospital at Home, in Biodesign for Digital Health (BIOE 273 / MED 273). It's a ten-week course at the Stanford Mussallem Center for Biodesign, and you have to apply to get in. They make you find a need before you think about technology, and after that every idea gets held up against it. We had instructors, need coaches, and mentors, and more than 50 people from industry we could call.",
            ],
        },
        {
            title: "Where it stands",
            body: [
                "It's a concept. PainGone PainGuin hasn't been launched or clinically validated, so I can't tell you that it's safe or that it keeps children out of the hospital. Before a pilot there'd have to be a finished app, clinical governance, a plan for data and ethics review, and clear rules for when to escalate.",
            ],
        },
    ],
    "dialysis-device-gtm": [
        {
            title: "The need",
            body: [
                "About 25 million Nigerians live with kidney disease, by the estimate in the venture's proposal, and end-stage kidney disease is behind 8–12% of all medical admissions and 42% of the kidney ones. Across the whole of Africa about 20 people in every million get dialysis.",
                "There are fewer than 250 dialysis centers in Nigeria and most of them are in cities. If you do live near one, hemodialysis there can cost several times the national monthly minimum wage.",
            ],
        },
        {
            title: "Why it costs so much",
            body: [
                "Nigeria imports its dialysis products finished, so you pay for the freight, and for whatever the currency has done since the order went in, and for the middlemen. The patient ends up paying for all of it.",
                "The proposal puts the country's market for medicines and medical supplies at around $2 billion, and local manufacturers meet about 25% of the demand. Suppliers are scattered, some products are counterfeit, and there aren't enough trained people.",
            ],
        },
        {
            title: "The venture",
            body: [
                "Adcem Fidson is a joint venture. Adcem knows dialysis and already has a network of kidney-care centers to sell to, so it does the training, the marketing, the distribution, and the sourcing, and brings in the technology. Fidson makes pharmaceuticals, and it already has the factory and the people to run it.",
                "Right now Adcem imports finished goods and sells them on to dialysis centers. The plan is that it would only import raw materials and parts, and that the dialyzers, catheters, bicarbonate powders, fistula needles, and bloodlines would be made in Nigeria. Whatever that saves is meant to go to patients.",
            ],
        },
        {
            title: "Dialysis at home",
            body: [
                "The other half is dialysis at home, a kind of peritoneal dialysis called CR-CAPD. The patient has a catheter in the abdomen and changes a bag of fluid four times a day. There's no machine.",
                "Selling the bags isn't enough. The hospital has to coordinate the catheter, and then somebody has to sit down with the patient and teach them the exchanges, the hygiene, and which symptoms to report, with materials in a local language. We planned for monitoring after that, and for support they could call at any hour.",
            ],
        },
        {
            title: "The study we planned",
            body: [
                "The plan is for a feasibility study at four teaching hospitals, in Lagos, Enugu, and Kano, with 24–32 patients to start with, over 20–26 weeks. We'd be looking for peritonitis and other infections, and at fluid balance, hospital stays, survival, and quality of life. We'd ask patients and staff how hard it is to use. We'd also want to know what it costs next to hemodialysis, and how much of that patients pay themselves.",
                "Each hospital would get its equipment and teaching materials before the first patient, and its nephrologists and nurses would come to hands-on workshops.",
            ],
        },
        {
            title: "What I did",
            body: [
                "I was a Stanford Seed intern with the venture from April to December 2025, and spent some of that in Nigeria. My job was product management and business development. I worked on the financial models, and on the partnership documents that say which company does what, and I helped plan the pilot. I also worked on audits and the supply chain and coordinated with the clinical advisors.",
            ],
        },
        {
            title: "Where it stands",
            body: [
                "It's still a plan. The study hasn't started and nobody has been enrolled, so every clinical and commercial figure here is a target or an estimate. If the study goes ahead, the venture would have something to publish and to show nephrologists, policymakers, and insurers. After that would come outreach in the community, and then other places.",
            ],
        },
    ],
};
