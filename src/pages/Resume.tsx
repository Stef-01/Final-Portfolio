import type { ReactNode } from "react";
import { ArrowRight, ArrowUpRight, ChevronDown, FileText, Mail } from "lucide-react";
import { Link } from "react-router-dom";
import headshot from "../assets/stefan-headshot.webp";
import { PageIntro, PageShell } from "../components/PageShell";
import { More } from "../components/More";
import { awards, education, press, thirdPersonBio } from "../types/bio";
import { subjects } from "../types/subjects";
import { programs } from "../types/timeline";
import { EMAIL, LINKEDIN_URL, SCHOLAR_URL, STANFORD_PROFILE_URL } from "../lib/contact";

/** One line of the record: when on the left, what on the right. */
const Row = ({ when, children }: { when: string; children: ReactNode }) => (
  <li className="grid gap-2 py-6 md:grid-cols-[9rem_1fr] md:gap-8 md:py-7">
    <p className="text-base tabular-nums text-gray-600 md:pt-1">{when}</p>
    <div>{children}</div>
  </li>
);

const Section = ({ title, children }: { title: string; children: ReactNode }) => (
  <section className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:gap-x-16">
    <h2 className="t-h2 self-start font-bold text-gray-900 lg:row-span-2 lg:sticky lg:top-20 lg:pt-6">{title}</h2>
    {children}
  </section>
);

const rows = "divide-y divide-gray-300 border-y border-gray-300";

export function Resume(): JSX.Element {
  return (
    <PageShell>
      <PageIntro
        title="Stefan Thottunkal"
        picture={
          <img
            src={headshot}
            alt="Portrait of Stefan Thottunkal"
            width={1084}
            height={1280}
            decoding="async"
            className="aspect-[4/3] w-full rounded-[28px] object-cover object-[50%_28%]"
          />
        }
        description="I'm a medical student at Macquarie University and a researcher at Stanford. I work on gene-guided prescribing, lung cancer, and nutrition, and I work with health startups too. Before that I was a policy officer in the Australian government."
      >
        <div className="mt-8 flex flex-wrap gap-2.5">
          <Link to="/cv" className="btn btn-ink">
            <FileText className="h-4 w-4" aria-hidden="true" />
            See my CV
          </Link>
          <Link to="/experience" className="btn btn-white">
            Skills and roles
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
          <a href={`mailto:${EMAIL}`} className="btn btn-white">
            <Mail className="h-4 w-4" aria-hidden="true" />
            Write an email
          </a>
          <a href={STANFORD_PROFILE_URL} target="_blank" rel="noreferrer" className="btn btn-white">
            Stanford profile
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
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
                  {item.note && <p className="mt-2 max-w-[62ch] leading-relaxed text-gray-700">{item.note}</p>}
                </Row>
              ))}
            </ul>
            <More label="Programs and training" className="lg:col-start-2">
              <ul className="space-y-6">
                {programs.map((program) => (
                  <li key={program.title}>
                    <h3 className="text-lg font-semibold leading-snug text-gray-900">
                      {program.title}{" "}
                      <span className="font-normal text-gray-600">{program.period}</span>
                    </h3>
                    <p className="mt-1 max-w-[62ch] leading-relaxed text-gray-700">{program.detail}</p>
                  </li>
                ))}
              </ul>
            </More>
          </Section>

          <Section title="Work by subject">
            <ul className={rows}>
              {subjects.map((subject) => (
                <li key={subject.name}>
                  <details className="group/subject">
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-4 text-lg font-medium leading-snug text-gray-900 md:py-5 md:text-xl [&::-webkit-details-marker]:hidden">
                      <h3>{subject.name}</h3>
                      <ChevronDown
                        className="h-5 w-5 shrink-0 text-gray-600 transition-transform duration-300 group-open/subject:rotate-180"
                        aria-hidden="true"
                      />
                    </summary>
                    <p className="max-w-[62ch] pb-6 leading-relaxed text-gray-700">{subject.record}</p>
                  </details>
                </li>
              ))}
            </ul>
          </Section>

          <Section title="Awards and fellowships">
            <ul className={rows}>
              {awards.map((award) => (
                <Row key={award.title} when={award.period}>
                  <h3 className="text-xl font-bold leading-tight tracking-[-0.02em] text-gray-900">
                    {award.url ? (
                      <a href={award.url} target="_blank" rel="noreferrer" className="text-link">
                        {award.title}
                      </a>
                    ) : (
                      award.title
                    )}
                  </h3>
                  {award.detail && (
                    <p className="mt-1.5 max-w-[62ch] leading-relaxed text-gray-700">{award.detail}</p>
                  )}
                </Row>
              ))}
            </ul>
          </Section>

          <Section title="In the press">
            <ul className={rows}>
              {press.map((item) => (
                <Row key={item.url} when={item.outlet}>
                  <h3 className="text-xl font-bold leading-tight tracking-[-0.02em] text-gray-900">
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noreferrer"
                      className="underline decoration-gray-300 decoration-2 underline-offset-4 transition-colors hover:decoration-gray-900"
                    >
                      {item.title}
                    </a>
                  </h3>
                  <p className="mt-1.5 leading-relaxed text-gray-700">
                    {item.date}, {item.about}.
                  </p>
                </Row>
              ))}
            </ul>
          </Section>

          <Section title="Bio for events">
            <div className="lg:pt-4">
              <More label="Read the bio">
                <div className="space-y-4">
                  {thirdPersonBio.map((paragraph) => (
                    <p key={paragraph} className="max-w-[62ch] text-lg leading-relaxed text-gray-700">
                      {paragraph}
                    </p>
                  ))}
                </div>
              </More>
            </div>
          </Section>
        </div>
      </div>
    </PageShell>
  );
}
