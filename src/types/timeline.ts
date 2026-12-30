import imgHopkinsPavaCenter from "../assets/timeline-upgraded/0ab6195dd58e68fba2b601597ac6a3d1c5449c8a.webp";
import imgHopkinsUniversityLogo from "../assets/timeline-upgraded/6d51fda445708898195c8f6705d9db08b82e8e01.webp";
import imgHarvardHsil from "../assets/timeline-upgraded/c424d2a70339b3c6e290118404ad877891b9dc29.webp";
import imgHarvardUniversityLogo from "../assets/timeline-upgraded/f70deb69cfd730589dc5541e5370747c548d6b36.webp";
import imgStanfordBiodesign from "../assets/timeline-upgraded/6e58278c27d2c792ae3c6b2e1b3f3ad2db623558.webp";
import imgStanfordGsbSeed from "../assets/timeline-upgraded/bb87ecb6f87fccb4c80834639eeac42bb0a44b0c.webp";
import imgStanfordUniversityLogo from "../assets/timeline-upgraded/7d22c5d9d743209fb003efffa0626fbc9d36609d.webp";
import imgMacquarieUniversity from "../assets/timeline-upgraded/411b1a99a326f193cf4b7d0fa45bcf19453522d4.webp";
import img180DegreesConsulting from "../assets/timeline-upgraded/e2bbbcd40f3401f8765c0558110ec847a0fd5a02.webp";
import imgAustralianNationalUniversity from "../assets/timeline-upgraded/e715f2d2de7d97eda7b4f77cf9e9c7b55072d228.webp";

export interface TimelineEntry {
    title: string;
    period: string;
    logo: string;
    /** A few words for the home page. Leave it out and the entry only shows on the Bio page. */
    text?: string;
    /** The full account, for the Bio page. */
    detail: string;
}

export interface TimelineChapter {
    school: string;
    degree?: string;
    period: string;
    logo: string;
    text?: string;
    along?: TimelineEntry[];
}

export const chapters: TimelineChapter[] = [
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
                logo: imgAustralianNationalUniversity,
                text: "I interned at Parliament, on the recovery after COVID.",
                detail: "I interned in policy at the Parliament of Australia, in the Parliamentary Library's Social Policy Division. I turned evidence into recommendations for the recovery after COVID.",
            },
            {
                title: "180 Degrees Consulting",
                period: "2022",
                logo: img180DegreesConsulting,
                detail: "I advised a large education nonprofit on its financial strategy.",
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
        school: "Stanford University",
        degree: "M.S. in Community Health and Prevention Research",
        period: "2025–2026",
        logo: imgStanfordUniversityLogo,
        text: "GPA 4.075/4.3. I was one of 100 QUAD Fellows chosen worldwide.",
        along: [
            {
                title: "Biodesign for Digital Health",
                period: "2025",
                logo: imgStanfordBiodesign,
                text: "Surgeons and families helped us design PainGone PainGuin.",
                detail: "Stanford Biodesign for Digital Health (BIOE 273 / MED 273) starts from what people need. We talked to ENT surgeons, hospital teams, children, and parents, and what they told us became PainGone PainGuin.",
            },
            {
                title: "Stanford Seed",
                period: "2025",
                logo: imgStanfordGsbSeed,
                text: "I spent time in Nigeria working on home dialysis.",
                detail: "I interned in Nigeria on product management and on how to bring a dialysis device to market, with the Adcem Fidson joint venture.",
            },
        ],
    },
    {
        school: "Harvard Health Systems Innovation Lab",
        period: "2025",
        logo: imgHarvardHsil,
        text: "My team came 7th of 3,500 worldwide and joined the Venture Incubation Program.",
        along: [
            {
                title: "HSIL competition",
                period: "2025",
                logo: imgHarvardHsil,
                detail: "The competition ran for ten weeks and four rounds. My team placed 2nd in the US and 7th of 3,500 teams worldwide with GenieRX, which got us into the incubation program.",
            },
            {
                title: "Venture Incubation Program",
                period: "2025",
                logo: imgHarvardUniversityLogo,
                detail: "A four-week course taught by venture capitalists and by faculty from Harvard Business School and the Harvard T.H. Chan School of Public Health.",
            },
        ],
    },
    {
        school: "Johns Hopkins University",
        period: "2025",
        logo: imgHopkinsUniversityLogo,
        text: "I trained in health venture design at the Pava Center.",
        along: [
            {
                title: "Pava Center",
                period: "2025",
                logo: imgHopkinsPavaCenter,
                detail: "I took part in Johns Hopkins programs on ventures and entrepreneurship, including training at the Pava Center on designing health ventures.",
            },
        ],
    },
];

/** The programs alongside the degrees, for the full record on the Bio page. */
export const programs = chapters.flatMap((chapter) =>
    (chapter.along ?? []).map((entry) => ({ ...entry, school: chapter.school })),
);
