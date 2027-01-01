import imgStanfordUniversityLogo from "../assets/timeline-upgraded/7d22c5d9d743209fb003efffa0626fbc9d36609d.webp";
import imgMacquarieUniversity from "../assets/timeline-upgraded/411b1a99a326f193cf4b7d0fa45bcf19453522d4.webp";
import imgAustralianNationalUniversity from "../assets/timeline-upgraded/e715f2d2de7d97eda7b4f77cf9e9c7b55072d228.webp";

export interface TimelineEntry {
    title: string;
    period: string;
    detail: string;
}

export interface TimelineChapter {
    school: string;
    degree?: string;
    period: string;
    logo: string;
    text?: string;
    /** Shorter programs from the same years. The Bio page lists them. */
    along?: TimelineEntry[];
}

export const chapters: TimelineChapter[] = [
    {
        school: "Stanford University",
        degree: "M.S. in Community Health and Prevention Research",
        period: "2025–2026",
        logo: imgStanfordUniversityLogo,
        text: "GPA 4.075/4.3. I was one of 100 QUAD Fellows chosen worldwide.",
        along: [
            {
                title: "Biodesign for Digital Health",
                period: "2025",
                detail: "Stanford Biodesign for Digital Health (BIOE 273 / MED 273) starts from what people need. We talked to ENT surgeons, hospital teams, children, and parents, and what they told us became PainGone PainGuin.",
            },
            {
                title: "Stanford Seed",
                period: "2025",
                detail: "I interned in Nigeria on product management and on how to bring a dialysis device to market, with the Adcem Fidson joint venture.",
            },
            {
                title: "Harvard Health Systems Innovation Lab",
                period: "2025",
                detail: "The competition ran for ten weeks and four rounds. My team placed 2nd in the US and 7th of 3,500 teams worldwide with GenieRX, which got us into the Venture Incubation Program. That was a four-week course taught by venture capitalists and by faculty from Harvard Business School and the Harvard T.H. Chan School of Public Health.",
            },
            {
                title: "Johns Hopkins Pava Center",
                period: "2025",
                detail: "I took part in Johns Hopkins programs on ventures and entrepreneurship, including training at the Pava Center on designing health ventures.",
            },
        ],
    },
    {
        school: "Macquarie University",
        degree: "Doctor of Medicine",
        period: "2023–2027",
        logo: imgMacquarieUniversity,
        text: "I'm one of two students on the Equity Merit Scholarship.",
    },
    {
        school: "Australian National University",
        degree: "Bachelor of Health Science",
        period: "2019–2023",
        logo: imgAustralianNationalUniversity,
        text: "First Class Honours and a GPA of 6.92/7.0.",
        along: [
            {
                title: "Australian National Internships Program",
                period: "2021",
                detail: "I interned at the Parliament of Australia, in the Parliamentary Library's Social Policy Division, and wrote recommendations for the recovery after COVID.",
            },
            {
                title: "180 Degrees Consulting",
                period: "2022",
                detail: "I advised a large education nonprofit on its financial strategy.",
            },
        ],
    },
];

/** The programs alongside the degrees, for the full record on the Bio page. */
export const programs = chapters.flatMap((chapter) => chapter.along ?? []);
