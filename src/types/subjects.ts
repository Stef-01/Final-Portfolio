export interface Subject {
    name: string;
    /** What I've done in it: papers, roles, talks, and projects, all from the other pages. */
    record: string;
}

export const subjects: Subject[] = [
    {
        name: "Pharmacogenomics and clinical AI",
        record: "In 2025 I was first author on a paper in the Journal of Personalized Medicine on what clinicians run into when they prescribe with a patient's genes in mind. My Stanford master's thesis is on AI for gene-guided prescribing. I also led the team behind GenieRX, an AI assistant for it that came 2nd in the US and 7th of 3,500 teams at Harvard's Health Systems Innovation Lab. I've spoken about the work at Stanford Prevention Research Center Grand Rounds, in a CPIC webinar, and at the Stanford CARE Lung Cancer Summit.",
    },
    {
        name: "Precision oncology",
        record: "I annotate tumor burden in EGFR-mutated lung cancer for Prof. Summer Han's machine-learning group at Stanford. I'm also a co-author on a 2026 paper in JCO Precision Oncology on how the amount of tumor a patient starts with helps predict survival on EGFR-targeted drugs.",
    },
    {
        name: "AI diagnostics and oculomics",
        record: "I led a student team with Stanford Medicine and Microsoft on Healthcare from the Eye, which screens people with diabetes from an image of the retina, and we worked out how a primary care clinic could run it and pay for it. I co-wrote a 2025 review of AI diagnostics in MIT Science Policy Review. I have a study in progress on the behavioral hazards, costs, and benefits of AI-assisted screening for diabetic retinopathy.",
    },
    {
        name: "Medical device regulation",
        record: "I'm the sole author of a 2025 paper in the Journal of Regulatory Science on the EU's Medical Device Regulation of 2017. It asks what stricter rules do to innovation and to fair access, and what the FDA could take from that.",
    },
    {
        name: "Precision nutrition",
        record: "I'm the lead research coordinator for NOURISH at the Stanford Prevention Research Center, and I'm writing its teaching-kitchen paper as lead author. I also write the nutrition curriculum it uses for residents, mentor master's students whose theses build on its continuous glucose monitoring study, and coded its Meal Pairer. On my own I founded Casa, a cooking app, and built SWAAD, a meal planner for Indian vegetarian families managing diabetes.",
    },
    {
        name: "Indigenous health and implementation science",
        record: "At the Australian National University I worked on preventive health checks in Aboriginal and Torres Strait Islander primary care, and on what helps them happen. I've got a realist review and a 2025 paper in Health Research Policy and Systems from it, and I've talked about it at the CEI Evidence and Implementation Summit in 2023 and the Lowitja conference in 2025.",
    },
    {
        name: "Global health and outbreak response",
        record: "WHO has a network it calls on when there's an outbreak, the Global Outbreak Alert and Response Network. I was a research consultant to it. I worked on its 2022–26 Strategic Plan and co-wrote a 2024 review of how ready it is across two WHO regions. In 2025 I went to Nigeria with Stanford Seed to help plan home dialysis, including a pilot at four teaching hospitals.",
    },
    {
        name: "Epidemiology and evidence synthesis",
        record: "I'm a co-author on two meta-analyses, one on tuberculosis outside the lungs in Africa and one on bacterial diarrhea in children in low- and middle-income countries. I also worked on a study that compared pain in 16,053 cancer survivors and 106,345 people without cancer. From 2022 to 2025 I taught PhD students at the Australian National University how to do meta-analyses and scoping reviews.",
    },
    {
        name: "Disability and social policy",
        record: "I was a policy officer at Australia's Department of Social Services. On the National Disability Insurance Scheme I helped set up a research advisory unit and coordinated compliance for proposals in the October 2022 budget. On the National Redress Scheme I worked with the states and territories on redress for survivors of institutional child sexual abuse. Before that I interned at the Parliamentary Library.",
    },
    {
        name: "Biosecurity",
        record: "I have a manuscript under submission on AI-enabled synthetic bioweapons and nucleic-acid screening. In 2025 I co-presented on detecting AI-engineered biothreats at TETHICON at Stanford, and I spoke at the QUAD Fellowship Summit on using topic modeling from counterterrorism to watch for infectious disease.",
    },
    {
        name: "Health ventures",
        record: "I've founded, helped build, or advised nine ventures and projects. Casa is mine. I led the team on GenieRX, and I worked with teams on home dialysis with Adcem Fidson in Nigeria and on PainGone PainGuin, a Stanford Biodesign app for the week after a child's tonsil surgery. NeurAgility, which we built in 48 hours, won Social Good at Stanford XR Hack the Bay. I also built and led an entrepreneurship bootcamp in Nigeria.",
    },
];
