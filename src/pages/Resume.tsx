import type { ReactNode } from "react";
import { ArrowUpRight, Mail } from "lucide-react";
import { PageIntro, PageShell } from "../components/PageShell";
import { Tags } from "../components/Tags";
import { EMAIL, LINKEDIN_URL, SCHOLAR_URL } from "../lib/contact";

const education: Array<{
  degree: string;
  institution: string;
  period: string;
  detail?: string;
  note: string;
}> = [
  {
    degree: "M.S. in Community Health and Prevention Research",
    institution: "Stanford University",
    period: "2025–2026",
    detail: "GPA 4.075/4.3, QUAD Fellow 2025–2026",
    note: "My thesis looks at AI methods for gene-guided prescribing in clinical practice. Prof. Palaniappan is my advisor.",
  },
  {
    degree: "Doctor of Medicine",
    institution: "Macquarie University",
    period: "2023–2027",
    note: "I took a year off from medical school for the Stanford master’s degree.",
  },
  {
    degree: "Bachelor of Health Science with First Class Honours",
    institution: "Australian National University",
    period: "2019–2023",
    detail: "GPA 6.92/7.0",
    note: "I studied population health, research methods, and health systems.",
  },
];

const researchAreas = [
  "AI methods for gene-guided prescribing in clinical practice",
  "How health systems deliver care to Indigenous Australians",
  "Running oculomics devices in clinics, with Microsoft and Stanford Medicine HFTE",
  "Medical device regulation, and what it does to innovation and equity",
  "AI for biosecurity and for detecting synthetic bioweapons",
];

const awards = [
  {
    title: "IIE QUAD Fellowship",
    period: "2024",
    detail: "One of 100 scholars chosen worldwide.",
  },
  {
    title: "MQ Equity Merit Scholarship",
    period: "2023",
    detail: "One of two students in the Macquarie MD to receive it.",
  },
  {
    title: "Robert Menzies College Academic Scholarship",
    period: "2023",
    detail: "An academic scholarship for my university results.",
  },
  {
    title: "ANU Chancellor’s Letter of Commendation",
    period: "2020 and 2022",
    detail: "For my academic results at ANU.",
  },
  {
    title: "ANU Plus Award",
    period: "2022",
    detail: "For 100 hours of volunteering and a program of reflection on community service.",
  },
];

const expertise = [
  "Health systems design",
  "Pharmacogenomics",
  "AI in healthcare",
  "Implementation science",
  "Indigenous health",
  "Public health policy",
  "Precision medicine",
  "Digital health",
  "Biosecurity",
  "Medical device regulation",
  "Systematic reviews",
  "Qualitative research",
];

/** One line of the record: when on the left, what on the right. */
const Row = ({ when, children }: { when: string; children: ReactNode }) => (
  <li className="grid gap-2 py-6 md:grid-cols-[9rem_1fr] md:gap-8 md:py-7">
    <p className="text-base tabular-nums text-gray-600 md:pt-1">{when}</p>
    <div>{children}</div>
  </li>
);

const Section = ({ title, children }: { title: string; children: ReactNode }) => (
  <section className="grid gap-5 lg:grid-cols-[1fr_2.4fr] lg:gap-16">
    <h2 className="t-h2 self-start font-bold text-gray-900 lg:sticky lg:top-10 lg:pt-6">{title}</h2>
    {children}
  </section>
);

const rows = "divide-y divide-gray-300 border-y border-gray-300";

export function Resume(): JSX.Element {
  return (
    <PageShell title="Bio">
      <PageIntro
        title="Stefan Thottunkal"
        description="I’m a researcher and medical student. I’ve worked in government, and I build health products. Most of my work is in precision medicine, implementation science, public policy, and new ventures."
      >
        <div className="mt-8 flex flex-wrap gap-2.5">
          <a href={`mailto:${EMAIL}`} className="btn btn-ink">
            <Mail className="h-4 w-4" aria-hidden="true" />
            Write an email
          </a>
          <a href={SCHOLAR_URL} target="_blank" rel="noreferrer" className="btn btn-white">
            Google Scholar
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
          <a href={LINKEDIN_URL} target="_blank" rel="noreferrer" className="btn btn-white">
            LinkedIn
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </PageIntro>

      <div className="px-4 pt-20 md:px-8 md:pt-28">
        <div className="mx-auto max-w-6xl space-y-20 md:space-y-28">
          <Section title="Education">
            <ul className={rows}>
              {education.map((item) => (
                <Row key={item.degree} when={item.period}>
                  <h3 className="text-xl font-bold leading-tight tracking-[-0.02em] text-gray-900 md:text-2xl">
                    {item.degree}
                  </h3>
                  <p className="mt-1.5 leading-relaxed text-gray-600">
                    <span className="font-medium text-gray-900">{item.institution}</span>
                    {item.detail ? `, ${item.detail}` : ""}
                  </p>
                  <p className="mt-2 max-w-[62ch] leading-relaxed text-gray-700">{item.note}</p>
                </Row>
              ))}
            </ul>
          </Section>

          <Section title="Current research">
            <ul className={rows}>
              {researchAreas.map((area) => (
                <li key={area} className="max-w-none py-4 text-lg leading-snug text-gray-900 md:py-5 md:text-xl">
                  {area}
                </li>
              ))}
            </ul>
          </Section>

          <Section title="Awards and fellowships">
            <ul className={rows}>
              {awards.map((award) => (
                <Row key={award.title} when={award.period}>
                  <h3 className="text-xl font-bold leading-tight tracking-[-0.02em] text-gray-900">{award.title}</h3>
                  <p className="mt-1.5 max-w-[62ch] leading-relaxed text-gray-700">{award.detail}</p>
                </Row>
              ))}
            </ul>
          </Section>

          <Section title="Methods and subjects">
            <Tags tags={expertise} className="lg:pt-7" />
          </Section>
        </div>
      </div>
    </PageShell>
  );
}
