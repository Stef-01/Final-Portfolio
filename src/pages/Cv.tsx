import { Fragment } from "react";
import type { ReactNode } from "react";
import { ArrowRight, Printer } from "lucide-react";
import { Link } from "react-router-dom";
import { Authors } from "../components/Authors";
import { PageShell } from "../components/PageShell";
import { EMAIL, LINKEDIN_URL, ORCID_URL, SCHOLAR_URL, STANFORD_PROFILE_URL, UPDATED } from "../lib/contact";
import { SITE } from "../lib/pageMeta";
import { awards, education, press } from "../types/bio";
import { publications, researchPipeline, scholarMetrics } from "../types/publications";
import { communityRoles, educationRoles, industryRoles, policyRoles, projectRoles, researchRoles } from "../types/roles";
import type { Role } from "../types/roles";
import { conferenceTalks, invitedTalks } from "../types/talks";
import { programs } from "../types/timeline";

const Section = ({ title, children }: { title: string; children: ReactNode }) => (
    <section className="cv-section grid gap-x-10 gap-y-4 border-t border-gray-300 py-9 md:grid-cols-[11rem_1fr] md:py-11">
        <h2 className="text-xl font-bold leading-tight tracking-[-0.02em] text-gray-900">{title}</h2>
        <ul className="space-y-5">{children}</ul>
    </section>
);

const Entry = ({ title, place, when, children }: { title: string; place?: string; when?: string; children?: ReactNode }) => (
    <li className="cv-entry">
        <div className="cv-line grid gap-x-6 sm:grid-cols-[1fr_auto] sm:items-baseline">
            <h3 className="font-semibold leading-snug text-gray-900">{title}</h3>
            {when && <p className="whitespace-nowrap tabular-nums text-gray-600">{when}</p>}
        </div>
        {place && <p className="leading-snug text-gray-700">{place}</p>}
        {children && <div className="mt-1 max-w-[62ch] print:max-w-none leading-snug text-gray-600">{children}</div>}
    </li>
);

/** Work I led or shared says so first. My own work speaks for itself. */
const shared = (role: Role) => (role.part === "led" || role.part === "team") && !communityRoles.includes(role);

const roles = (list: Role[]) =>
    list.map((role) => (
        <Entry key={role.id} title={role.title} place={role.organization} when={role.period}>
            {[...(shared(role) ? [role.share] : []), ...role.deliverables].join(". ")}.
        </Entry>
    ));

const contacts = [
    { label: EMAIL, href: `mailto:${EMAIL}` },
    { label: SITE.replace("https://", ""), href: `${SITE}/` },
    { label: "Stanford profile", href: STANFORD_PROFILE_URL },
    { label: "ORCID", href: ORCID_URL },
    { label: "Google Scholar", href: SCHOLAR_URL },
    { label: "LinkedIn", href: LINKEDIN_URL },
];

/** The whole record as one document. Print styles in globals.css turn it into a
 *  plain PDF, so the file people save is always the current version. */
export function Cv(): JSX.Element {
    return (
        <PageShell>
            <div className="px-4 pt-12 md:px-8 md:pt-20">
                <article className="cv mx-auto max-w-5xl">
                    <header className="flex flex-wrap items-start justify-between gap-x-10 gap-y-6 pb-9 md:pb-12">
                        <div>
                            <h1 className="t-h1 font-bold text-gray-900">Stefan Thottunkal</h1>
                            <p className="mt-3 max-w-[52ch] text-lg leading-snug text-gray-700">
                                Medical student at Macquarie University and researcher at Stanford, in precision medicine,
                                clinical AI, and global health. I've also led teams on health products, and I was a policy
                                officer in the Australian government.
                            </p>
                            <ul className="mt-4 flex flex-wrap gap-x-5 text-gray-600">
                                {contacts.map((contact) => (
                                    <li key={contact.href}>
                                        <a
                                            href={contact.href}
                                            className="text-link inline-flex min-h-11 items-center text-gray-900 md:min-h-8"
                                        >
                                            {contact.label}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </div>
                        <div className="flex flex-wrap gap-2.5 print:hidden">
                            <button type="button" onClick={() => window.print()} className="btn btn-ink">
                                <Printer className="h-4 w-4" aria-hidden="true" />
                                Print or save as PDF
                            </button>
                            <Link to="/experience" className="btn btn-white">
                                Skills and roles in detail
                                <ArrowRight className="h-4 w-4" aria-hidden="true" />
                            </Link>
                        </div>
                    </header>

                    <Section title="Education">
                        {education.map((item) => (
                            <Entry
                                key={item.degree}
                                title={item.degree}
                                place={[item.institution, item.detail].filter(Boolean).join(", ")}
                                when={item.period}
                            >
                                {item.note}
                            </Entry>
                        ))}
                    </Section>

                    <Section title="Research">{roles(researchRoles)}</Section>

                    <Section title="Papers">
                        <li className="text-gray-600">
                            {publications.length} papers in peer-reviewed journals, {scholarMetrics.citations} citations, h-index{" "}
                            {scholarMetrics.hIndex} (Google Scholar, {scholarMetrics.verified})
                        </li>
                        {publications.map((paper) => (
                            <li key={paper.id} className="cv-entry max-w-[62ch] print:max-w-none leading-snug text-gray-600">
                                <Authors names={paper.authors} />{" "}
                                <a href={paper.paperUrl} className="text-link py-3 font-medium text-gray-900">
                                    {paper.title}
                                </a>
                                {/[?.]$/.test(paper.title) ? "" : "."} <span className="italic">{paper.journal}</span>, {paper.year}.
                            </li>
                        ))}
                        <li className="pt-3 font-semibold text-gray-900">Not published yet</li>
                        {researchPipeline.map((item) => (
                            <li key={item.title} className="cv-entry max-w-[62ch] print:max-w-none leading-snug text-gray-600">
                                <span className="font-medium text-gray-900">{item.title}.</span> {item.status}, {item.venue}.
                            </li>
                        ))}
                    </Section>

                    <Section title="Policy">{roles(policyRoles)}</Section>
                    <Section title="Industry">{roles([...industryRoles.filter((role) => role.id !== "microsoft-hfte-industry"), ...projectRoles])}</Section>
                    <Section title="Teaching">{roles(educationRoles)}</Section>
                    <Section title="Community">{roles(communityRoles)}</Section>

                    <Section title="Talks">
                        {[...invitedTalks, ...conferenceTalks].map((talk) => (
                            <li key={`${talk.title}-${talk.topic}`} className="cv-entry max-w-[62ch] print:max-w-none leading-snug text-gray-600">
                                <span className="font-medium text-gray-900">{talk.topic}</span>
                                {/[?.]$/.test(talk.topic) ? "" : "."} {[talk.title, talk.venue, talk.date].filter(Boolean).join(", ")}.
                            </li>
                        ))}
                    </Section>

                    <Section title="Awards">
                        {awards.map((award) => (
                            <Entry key={award.title} title={award.title} when={award.period}>
                                {award.detail}
                            </Entry>
                        ))}
                    </Section>

                    <Section title="Programs">
                        <li className="cv-entry max-w-[62ch] print:max-w-none leading-snug text-gray-600">
                            {programs.map((program, index) => (
                                <Fragment key={program.title}>
                                    <span className="font-medium text-gray-900">{program.title}</span>, {program.period}
                                    {index < programs.length - 1 ? "; " : "."}
                                </Fragment>
                            ))}
                        </li>
                    </Section>

                    <Section title="Press">
                        {press.map((item) => (
                            <li key={item.url} className="cv-entry max-w-[62ch] print:max-w-none leading-snug text-gray-600">
                                <a href={item.url} className="text-link py-3 font-medium text-gray-900">
                                    {item.title}
                                </a>
                                . {item.outlet}, {item.date}, {item.about}.
                            </li>
                        ))}
                    </Section>

                    <p className="border-t border-gray-300 pt-5 text-[15px] text-gray-600">Updated {UPDATED}</p>
                </article>
            </div>
        </PageShell>
    );
}
