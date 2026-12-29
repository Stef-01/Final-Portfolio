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
import { Spine, SpineDot } from "./Spine";

interface Entry {
    title: string;
    period: string;
    logo: string;
    text: string;
}

interface Chapter {
    school: string;
    degree?: string;
    period: string;
    logo: string;
    text: string;
    along?: Entry[];
}

const chapters: Chapter[] = [
    {
        school: "Australian National University",
        degree: "Bachelor of Health Science",
        period: "2019–2023",
        logo: imgAustralianNationalUniversity,
        text: "I studied population health and health equity.",
        along: [
            {
                title: "Australian National Internships Program",
                period: "2022",
                logo: imgAustralianNationalUniversity,
                text: "I interned in policy at Parliament and turned evidence into recommendations for the recovery after COVID.",
            },
            {
                title: "180 Degrees Consulting",
                period: "2022",
                logo: img180DegreesConsulting,
                text: "I advised a large education nonprofit on its financial strategy.",
            },
        ],
    },
    {
        school: "Macquarie University",
        degree: "Doctor of Medicine",
        period: "2023–2027",
        logo: imgMacquarieUniversity,
        text: "I'm training as a doctor because I want to work with underserved communities.",
    },
    {
        school: "Stanford University",
        degree: "M.S. in Community Health and Prevention Research",
        period: "2025–2026",
        logo: imgStanfordUniversityLogo,
        text: "My master's focused on precision medicine and health equity.",
        along: [
            {
                title: "Biodesign for Digital Health",
                period: "2025",
                logo: imgStanfordBiodesign,
                text: "The course starts from what people need. We talked to ENT surgeons, hospital teams, children, and parents, and what they told us became PainGone PainGuin.",
            },
            {
                title: "Stanford Seed",
                period: "2025",
                logo: imgStanfordGsbSeed,
                text: "An internship in Nigeria on product management and how to bring a dialysis device to market.",
            },
        ],
    },
    {
        school: "Harvard Health Systems Innovation Lab",
        period: "2025",
        logo: imgHarvardUniversityLogo,
        text: "I went in through the hackathon and stayed for the incubator.",
        along: [
            {
                title: "HSIL competition",
                period: "2025",
                logo: imgHarvardHsil,
                text: "Ten weeks and four rounds. Our team placed 7th of 3,500, which got us into the incubation program.",
            },
            {
                title: "Venture Incubation Program",
                period: "2025",
                logo: imgHarvardUniversityLogo,
                text: "A four-week course taught by venture capitalists and by faculty from Harvard Business School and the T.H. Chan School of Public Health.",
            },
        ],
    },
    {
        school: "Johns Hopkins University",
        period: "2025",
        logo: imgHopkinsUniversityLogo,
        text: "I took part in Hopkins programs on ventures and entrepreneurship.",
        along: [
            {
                title: "Pava Center",
                period: "2025",
                logo: imgHopkinsPavaCenter,
                text: "Entrepreneurship training with a focus on designing health ventures.",
            },
        ],
    },
];

const Logo = ({ src, small = false }: { src: string; small?: boolean }) => (
    <span
        className={`flex shrink-0 overflow-hidden bg-white ${
            small ? "h-14 w-20 rounded-2xl p-2" : "h-20 w-20 rounded-[20px] p-2.5 md:h-24 md:w-24"
        }`}
    >
        <img src={src} alt="" className="h-full w-full object-contain" loading="lazy" decoding="async" />
    </span>
);

export const TimelineSection = () => (
    <section className="px-4 pt-24 md:px-8 md:pt-36">
        <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[1fr_2fr] lg:gap-16">
            <h2 className="t-display self-start font-bold text-gray-900 lg:sticky lg:top-10">How I got here</h2>

            <Spine>
                <ol className="space-y-14 md:space-y-20">
                    {chapters.map((chapter) => (
                        <li key={chapter.school} className="relative pl-9 md:pl-14">
                            <SpineDot className="top-3" />
                            <div className="flex items-start gap-4 md:gap-6">
                                <div className="min-w-0 flex-1">
                                    <h3 className="text-[clamp(1.5rem,1.2rem+1.2vw,2.1rem)] font-bold leading-[1.08] tracking-[-0.03em] text-gray-900">
                                        {chapter.school}
                                    </h3>
                                    <p className="mt-2 text-base font-medium leading-snug text-gray-700">
                                        {[chapter.degree, chapter.period].filter(Boolean).join(", ")}
                                    </p>
                                    <p className="mt-3 max-w-[56ch] text-lg leading-relaxed text-gray-700">
                                        {chapter.text}
                                    </p>
                                </div>
                                <Logo src={chapter.logo} />
                            </div>

                            {chapter.along && (
                                <ul className="mt-7 space-y-6">
                                    {chapter.along.map((entry) => (
                                        <li key={entry.title} className="flex items-start gap-4 md:gap-5">
                                            <Logo src={entry.logo} small />
                                            <div className="min-w-0">
                                                <h4 className="text-lg font-semibold leading-snug text-gray-900">
                                                    {entry.title}{" "}
                                                    <span className="whitespace-nowrap font-normal text-gray-600">
                                                        {entry.period}
                                                    </span>
                                                </h4>
                                                <p className="mt-1 max-w-[56ch] leading-relaxed text-gray-600">
                                                    {entry.text}
                                                </p>
                                            </div>
                                        </li>
                                    ))}
                                </ul>
                            )}
                        </li>
                    ))}
                </ol>
            </Spine>
        </div>
    </section>
);
