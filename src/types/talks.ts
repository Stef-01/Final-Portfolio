export interface Talk {
    title: string;
    venue?: string;
    /** My part in it, as a sentence without the full stop. */
    role?: string;
    topic: string;
    collaborators?: string;
    location?: string;
    date: string;
    /** File name inside src/assets/talks/. The page shows a button only when
     *  that file is really there. */
    file?: string;
}

export const conferenceTalks: Talk[] = [
    {
        title: "1st International Online Conference on Personalized Medicine",
        role: "I presented. It was picked for an oral talk",
        topic: "Comparing LLM Output to Physician Notes for Pharmacogenomics",
        collaborators:
            "Thottunkal S., Larghero G. D., Spahn C., Wang B., Rohatgi N., Lopez I., Hong J., Khandelwal A., Veeravagu A., Palaniappan L.",
        location: "Online",
        date: "2025",
    },
    {
        title: "TETHICON",
        venue: "Stanford McCoy Family Center for Ethics in Society",
        role: "I co-presented",
        topic: "Detecting AI-Engineered Biothreats with Dynamic Threat Modelling",
        collaborators: "Mathew E., Thottunkal S., Saravanan V., Nguyen T.",
        location: "Stanford, CA",
        date: "2025",
        file: "TETHICON_AI_Biothreats_Presentation.pdf",
    },
    {
        title: "Lowitja Indigenous Health and Wellbeing Conference",
        role: "I presented the poster",
        topic: "What influences the implementation of health checks in the prevention and early detection of chronic diseases among Aboriginal and Torres Strait Islander people in Australian primary health care?",
        collaborators: "Yadav U., Thottunkal S., Agostino J.",
        location: "Australia",
        date: "2025",
        file: "Lowitja_Indigenous_Health_Poster.pdf",
    },
    {
        title: "Stanford Center for Innovation in Global Health Conference",
        venue: "Stanford University",
        role: "I presented",
        topic: "Microsoft Healthcare from the Eye: A New Paradigm in Oculomics",
        collaborators: "Thottunkal S., Chang K., Nag A., Fan J.",
        location: "Stanford, CA",
        date: "2025",
        file: "Healthcare_Eye_Oculomics_Presentation.mp4",
    },
    {
        title: "AMSA Global Health Conference",
        role: "I presented",
        topic: "A Scoping Review of Syndemic Factors Impacting Marginalized Communities with NCDs",
        collaborators:
            "Thottunkal S., Pathak N., Thottunkal J., Philip P. V., Ji J., Mallam M., Dandekar T., Yang S., Madan M., Yadav U. N.",
        location: "Australia",
        date: "2024",
        file: "AMSA_Syndemic_NCDs_Presentation.pdf",
    },
    {
        title: "CEI Evidence and Implementation Summit",
        role: "I presented the poster",
        topic: "Implementation of Preventive Chronic Disease Health Checks for Indigenous Australians: A Realist Review",
        collaborators: "Yadav U., Thottunkal S., Agostino J.",
        location: "Australia",
        date: "2023",
        file: "CEI_Realist_Review_Poster.pdf",
    },
];

export const invitedTalks: Talk[] = [
    {
        title: "Stanford Prevention Research Center Grand Rounds",
        venue: "Stanford Medicine",
        topic: "Development and Evaluation of an LLM Pharmacogenomics Tool to Integrate PGx in Everyday Clinical Decision Making",
        date: "2025",
        file: "Stanford_PGx_LLM_Grand_Rounds.pdf",
    },
    {
        title: "CPIC Junior Investigators Webinar",
        topic: "Development of a Pharmacogenomics LLM Model",
        date: "2025",
        file: "CPIC_PGx_LLM_Webinar.mp4",
    },
    {
        title: "Stanford CARE Lung Cancer Summit",
        venue: "Stanford University",
        role: "I was on the panel, as a junior investigator",
        topic: "Pharmacogenomics Applications for Medication Management in Precision Oncology",
        date: "2025",
        file: "CARE_Lung_Cancer_PGx_Presentation.pdf",
    },
    {
        title: "Quad Fellowship Summit",
        topic: "Repurposing ML Topic-Modelling Techniques from Counterterrorism for Infectious-Disease Surveillance",
        collaborators: "Thottunkal S., Vigil B., Matsumoto S.",
        date: "2025",
        file: "QUAD_ML_Surveillance_Presentation.pdf",
    },
];
